import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common'
import { firstValueFrom } from 'rxjs'
import { ERROR_CODE } from '@common/constants/enum/error-code.enum'
import { InvoiceRepo } from '../repos/invoice.repo'
import { SendInvoiceTcpRequest, UpdateInvoiceTcpRequest } from '@common/interfaces/tcp/invoice'
import type { UploadFileTcpRequest } from '@common/interfaces/tcp/media'
import { TcpClient } from '@common/interfaces/tcp/common/tcp-client.interface'
import { TCP_SERVICES } from '@common/constants/enum/tcp-service.enum'
import { TCP_REQUEST_MESSAGE } from '@common/constants/enum/tcp-request-message.enum'
import { INVOICE_STATUS } from '@common/constants/enum/invoice.enum'
import { Invoice } from '@common/schemas/invoice.schema'
import { CreateInvoiceRequestDto } from '@common/interfaces/gateway/invoice'
import { toResponse } from '@common/schemas/mongo.mapper'
import { createCheckoutSessionMapping, invoiceRequestMapping } from '../mappers'
import { StripeService } from '../../payment/services/stripe.service'
import { ClientKafka } from '@nestjs/microservices'
import { QUEUE_SERVICES, QUEUE_TOPICS } from '@common/constants/enum/queue.enum'
import { InvoiceSentEvent } from '@common/interfaces/common'

@Injectable()
export class InvoiceService implements OnModuleInit {
  constructor(
    private readonly invoiceRepo: InvoiceRepo,
    @Inject(TCP_SERVICES.PDF_GENERATOR_SERVICE) private readonly pdfGeneratorClient: TcpClient,
    @Inject(TCP_SERVICES.MEDIA_SERVICE) private readonly mediaClient: TcpClient,
    @Inject(QUEUE_SERVICES.MAIL_SERVICE) private readonly mailClient: ClientKafka,
    private readonly stripeService: StripeService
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

    const fileBase64 = await this.generateInvoicePdf(invoice, processId)
    const fileUrl = await this.uploadFile(
      { fileBase64, fileName: `invoice-${invoiceId}` },
      processId
    )

    const checkout = await this.stripeService.createCheckoutSession(
      createCheckoutSessionMapping(invoiceId, invoice)
    )

    await this.invoiceRepo.update(invoiceId, {
      status: INVOICE_STATUS.SENT,
      supervisorId: userId ?? undefined,
      fileUrl,
    })

    this.mailClient.emit<void, InvoiceSentEvent>(QUEUE_TOPICS.INVOICE_SENT, {
      invoiceId,
      clientName: invoice.client.name,
      clientEmail: invoice.client.email,
      fileUrl,
      paymentUrl: checkout.url,
    })

    return checkout.url
  }

  private async generateInvoicePdf(invoice: Invoice, processId: string) {
    const { data } = await firstValueFrom(
      this.pdfGeneratorClient.send<string, Invoice>(
        TCP_REQUEST_MESSAGE.PDF_GENERATOR.CREATE_INVOICE_PDF,
        { data: invoice, processId }
      )
    )
    return data
  }

  private async uploadFile(file: UploadFileTcpRequest, processId: string) {
    const { data } = await firstValueFrom(
      this.mediaClient.send<string, UploadFileTcpRequest>(TCP_REQUEST_MESSAGE.MEDIA.UPLOAD_FILE, {
        data: file,
        processId,
      })
    )
    return data
  }
}
