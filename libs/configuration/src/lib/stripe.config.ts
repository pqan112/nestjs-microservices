import { registerAs } from '@nestjs/config'
import z from 'zod'

export const STRIPE_CONFIG = 'stripe'

// Service gộp vào env schema của mình: `baseEnvSchema.extend(stripeEnvSchema.shape)`.
export const stripeEnvSchema = z.object({
  STRIPE_SECRET_KEY: z.string().min(1),
  STRIPE_WEBHOOK_SECRET: z.string().min(1),
  STRIPE_SUCCESS_URL: z.string().min(1),
  STRIPE_CANCEL_URL: z.string().min(1),
})

export interface StripeConfig {
  secretKey: string
  webhookSecret: string
  successUrl: string
  cancelUrl: string
}

export function createStripeConfig(getEnv: () => z.infer<typeof stripeEnvSchema>) {
  return registerAs(STRIPE_CONFIG, (): StripeConfig => {
    const env = getEnv()
    return {
      secretKey: env.STRIPE_SECRET_KEY,
      webhookSecret: env.STRIPE_WEBHOOK_SECRET,
      successUrl: env.STRIPE_SUCCESS_URL,
      cancelUrl: env.STRIPE_CANCEL_URL,
    }
  })
}
