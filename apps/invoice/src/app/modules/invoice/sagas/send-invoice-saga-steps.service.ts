import { Inject, Injectable } from '@nestjs/common'
import { firstValueFrom } from 'rxjs'
import { INVOICE_STATUS } from '@common/constants/enum/invoice.enum'
import { SEND_INVOICE_STEP } from '@common/constants/enum/saga.enum'
import { TCP_REQUEST_MESSAGE } from '@common/constants/enum/tcp-request-message.enum'
import { TCP_SERVICES } from '@common/constants/enum/tcp-service.enum'
import { TcpClient } from '@common/interfaces/tcp/common/tcp-client.interface'
import type { UploadFileTcpRequest, UploadFileTcpResponse } from '@common/interfaces/tcp/media'
import { SagaStep } from '@common/saga-orchestration/saga-orchestration.service'
import { Invoice } from '@common/schemas/invoice.schema'
import { StripeService } from '../../payment/services/stripe.service'
import { createCheckoutSessionMapping } from '../mappers'
import { InvoiceRepo } from '../repos/invoice.repo'

export type SendInvoiceSagaContext = {
  sagaId?: string
  invoiceId: string
  userId: string | null
  processId: string

  // Kết quả các step
  pdfBase64?: string
  fileUrl?: string
  filePublicId?: string
  paymentUrl?: string
  sessionId?: string
}

@Injectable()
export class SendInvoiceSagaSteps {
  constructor(
    @Inject(TCP_SERVICES.PDF_GENERATOR_SERVICE) private readonly pdfGeneratorClient: TcpClient,
    @Inject(TCP_SERVICES.MEDIA_SERVICE) private readonly mediaClient: TcpClient,
    private readonly stripeService: StripeService,
    private readonly invoiceRepo: InvoiceRepo
  ) {}

  getSteps(invoice: Invoice): SagaStep<SendInvoiceSagaContext>[] {
    return [
      {
        name: SEND_INVOICE_STEP.GENERATE_PDF,
        execute: async ({ processId }) => {
          const { data } = await firstValueFrom(
            this.pdfGeneratorClient.send<string, Invoice>(
              TCP_REQUEST_MESSAGE.PDF_GENERATOR.CREATE_INVOICE_PDF,
              { data: invoice, processId }
            )
          )
          return { pdfBase64: data }
        },
      },
      {
        name: SEND_INVOICE_STEP.UPLOAD_FILE,
        execute: async ({ invoiceId, processId, pdfBase64 }) => {
          const { data } = await firstValueFrom(
            this.mediaClient.send<UploadFileTcpResponse, UploadFileTcpRequest>(
              TCP_REQUEST_MESSAGE.MEDIA.UPLOAD_FILE,
              { data: { fileBase64: pdfBase64, fileName: `invoice-${invoiceId}` }, processId }
            )
          )
          return { fileUrl: data.url, filePublicId: data.publicId }
        },
        compensate: async ({ filePublicId, processId }) => {
          await firstValueFrom(
            this.mediaClient.send<string, string>(TCP_REQUEST_MESSAGE.MEDIA.DESTROY_FILE, {
              data: filePublicId,
              processId,
            })
          )
        },
      },
      {
        name: SEND_INVOICE_STEP.CREATE_PAYMENT,
        execute: async ({ invoiceId }) => {
          const { url, sessionId } = await this.stripeService.createCheckoutSession(
            createCheckoutSessionMapping(invoiceId, invoice)
          )
          return { paymentUrl: url, sessionId }
        },
        compensate: ({ sessionId }) => this.stripeService.expireCheckoutSession(sessionId),
      },
      {
        name: SEND_INVOICE_STEP.UPDATE_INVOICE,
        execute: async ({ invoiceId, userId, fileUrl }) => {
          await this.invoiceRepo.update(invoiceId, {
            status: INVOICE_STATUS.SENT,
            supervisorId: userId ?? undefined,
            fileUrl,
          })
        },
        compensate: async ({ invoiceId }) => {
          await this.invoiceRepo.update(invoiceId, {
            status: INVOICE_STATUS.CREATED,
            supervisorId: null,
            fileUrl: null,
          })
        },
      },
    ]
  }
}
