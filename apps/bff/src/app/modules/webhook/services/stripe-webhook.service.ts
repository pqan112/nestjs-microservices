import { STRIPE_CONFIG, type StripeConfig } from '@common/configuration/stripe.config'
import { ERROR_CODE } from '@common/constants/enum/error-code.enum'
import { TCP_REQUEST_MESSAGE } from '@common/constants/enum/tcp-request-message.enum'
import { TCP_SERVICES } from '@common/constants/enum/tcp-service.enum'
import { sendTcpRequest } from '@common/interfaces/tcp/common/send-tcp-request'
import { TcpClient } from '@common/interfaces/tcp/common/tcp-client.interface'
import { BadRequestException, Inject, Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import Stripe from 'stripe'

@Injectable()
export class StripeWebhookService {
  private readonly stripe: Stripe
  private readonly config: StripeConfig
  private readonly logger = new Logger(StripeWebhookService.name)

  constructor(
    configService: ConfigService,
    @Inject(TCP_SERVICES.INVOICE_SERVICE) private readonly invoiceClient: TcpClient
  ) {
    this.config = configService.getOrThrow<StripeConfig>(STRIPE_CONFIG)
    this.stripe = new Stripe(this.config.secretKey, { apiVersion: '2026-11-18.endive' })
  }

  async processEvent(rawBody: Buffer | undefined, signature: string, processId: string) {
    const event = this.verifySignature(rawBody, signature)
    if (event.type !== 'checkout.session.completed') {
      this.logger.debug(`Ignored event ${event.type}`)
      return
    }

    const session = event.data.object
    const invoiceId = session.metadata?.invoiceId

    this.logger.log(`Selected event: ${event.id} type: ${event.type} invoiceId: ${invoiceId}`)
    // Đã thu tiền mà không có invoiceId thì invoice không bao giờ chuyển PAID, cần đối soát tay.
    if (!invoiceId) {
      this.logger.error(`Event ${event.id}: session ${session.id} has no invoiceId in metadata`)
      return
    }
    // Async payment methods fire this event before the money arrives
    if (session.payment_status !== 'paid') {
      this.logger.warn(
        `Event ${event.id}: invoice ${invoiceId} not paid yet (${session.payment_status})`
      )
      return
    }

    await sendTcpRequest<unknown, string>(
      this.invoiceClient,
      TCP_REQUEST_MESSAGE.INVOICE.MARK_PAID,
      processId,
      invoiceId
    )
    this.logger.log(`Invoice ${invoiceId} marked paid from event ${event.id}`)
  }

  private verifySignature(rawBody: Buffer | undefined, signature: string) {
    try {
      return this.stripe.webhooks.constructEvent(
        rawBody ?? '',
        signature,
        this.config.webhookSecret
      )
    } catch (error) {
      this.logger.warn({ error })
      throw new BadRequestException(ERROR_CODE.WEBHOOK_INVALID_SIGNATURE)
    }
  }
}
