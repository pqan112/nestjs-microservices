import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common'
import { ERROR_CODE } from '@common/constants/enum/error-code.enum'
import { InvoiceRepo } from '../repos/invoice.repo'
import { SendInvoiceTcpRequest, UpdateInvoiceTcpRequest } from '@common/interfaces/tcp/invoice'
import { INVOICE_STATUS } from '@common/constants/enum/invoice.enum'
import { CreateInvoiceRequestDto } from '@common/interfaces/gateway/invoice'
import { toResponse } from '@common/schemas/mongo.mapper'
import { invoiceRequestMapping } from '../mappers'
import { ClientKafka } from '@nestjs/microservices'
import { QUEUE_SERVICES, QUEUE_TOPICS } from '@common/constants/enum/queue.enum'
import { InvoiceSentEvent } from '@common/interfaces/common'
import { SAGA_TYPE } from '@common/constants/enum/saga.enum'
import { SagaOrchestrationService } from '@common/saga-orchestration/saga-orchestration.service'
import { SendInvoiceSagaSteps } from '../sagas/send-invoice-saga-steps.service'

@Injectable()
export class InvoiceService implements OnModuleInit {
  constructor(
    private readonly invoiceRepo: InvoiceRepo,
    @Inject(QUEUE_SERVICES.MAIL_SERVICE) private readonly mailClient: ClientKafka,
    private readonly sendInvoiceSagaSteps: SendInvoiceSagaSteps,
    private readonly sagaOrchestrationService: SagaOrchestrationService
  ) {}

  async onModuleInit() {
    await this.mailClient.connect()
  }

  async create(params: CreateInvoiceRequestDto) {
    const data = invoiceRequestMapping(params)
    return toResponse(await this.invoiceRepo.create(data))
  }

  async findAll() {
    const invoices = await this.invoiceRepo.findAll()
    return invoices.map(toResponse)
  }

  async update({ id, ...dto }: UpdateInvoiceTcpRequest) {
    const invoice = await this.invoiceRepo.update(id, dto)
    if (!invoice) {
      throw new NotFoundException(ERROR_CODE.INVOICE_NOT_FOUND)
    }
    return toResponse(invoice)
  }

  async markPaid(invoiceId: string) {
    const invoice = await this.invoiceRepo.update(invoiceId, { status: INVOICE_STATUS.PAID })
    if (!invoice) {
      throw new NotFoundException(ERROR_CODE.INVOICE_NOT_FOUND)
    }
    return toResponse(invoice)
  }

  async send({ invoiceId, userId }: SendInvoiceTcpRequest, processId: string) {
    const invoice = await this.invoiceRepo.findById(invoiceId)
    if (!invoice) {
      throw new NotFoundException(ERROR_CODE.INVOICE_NOT_FOUND)
    }
    if (invoice.status !== INVOICE_STATUS.CREATED) {
      throw new BadRequestException(ERROR_CODE.INVOICE_CAN_NOT_BE_SENT)
    }

    const { fileUrl, paymentUrl } = await this.sagaOrchestrationService.execute(
      SAGA_TYPE.SEND_INVOICE,
      this.sendInvoiceSagaSteps.getSteps(invoice),
      { invoiceId, userId, processId }
    )

    this.mailClient.emit<void, InvoiceSentEvent>(QUEUE_TOPICS.INVOICE_SENT, {
      invoiceId,
      clientName: invoice.client.name,
      clientEmail: invoice.client.email,
      fileUrl,
      paymentUrl,
    })

    return paymentUrl
  }
}
