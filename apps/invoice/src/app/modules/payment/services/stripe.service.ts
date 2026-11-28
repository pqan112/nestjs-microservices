import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import Stripe from 'stripe'
import { STRIPE_CONFIG, type StripeConfig } from '@common/configuration/stripe.config'
import type { CreateCheckoutSessionRequest } from '@common/interfaces/common'

@Injectable()
export class StripeService {
  private readonly stripe: Stripe
  private readonly config: StripeConfig

  constructor(configService: ConfigService) {
    this.config = configService.getOrThrow<StripeConfig>(STRIPE_CONFIG)
    this.stripe = new Stripe(this.config.secretKey)
  }

  async createCheckoutSession({ invoiceId, clientEmail, lineItems }: CreateCheckoutSessionRequest) {
    const session = await this.stripe.checkout.sessions.create({
      mode: 'payment',
      success_url: this.config.successUrl,
      cancel_url: this.config.cancelUrl,
      customer_email: clientEmail,
      metadata: { invoiceId },
      payment_intent_data: { metadata: { invoiceId } },
      line_items: lineItems.map(({ name, price, quantity }) => ({
        price_data: {
          currency: 'usd',
          product_data: { name },
          unit_amount: Math.round(price * 100),
        },
        quantity,
      })),
    })
    return { url: session.url, sessionId: session.id }
  }
}
