import { registerAs } from '@nestjs/config'
import z from 'zod'

export const MAIL_CONFIG = 'mail'

// Service gộp vào env schema của mình: `baseEnvSchema.extend(mailEnvSchema.shape)`.
// SMTP port tách riêng khỏi `MAIL_PORT` (port HTTP của mail service).
export const mailEnvSchema = z.object({
  MAIL_HOST: z.string().min(1),
  MAIL_PORT: z.coerce.number().int().positive().default(587),
  MAIL_USER: z.string().min(1),
  MAIL_PASS: z.string().min(1),
  MAIL_SENDER_NAME: z.string().min(1),
  MAIL_SENDER_EMAIL: z.email(),
})

export interface MailConfig {
  host: string
  port: number
  user: string
  pass: string
  from: string
  senderName: string
}

export function createMailConfig(getEnv: () => z.infer<typeof mailEnvSchema>) {
  return registerAs(MAIL_CONFIG, (): MailConfig => {
    const env = getEnv()
    return {
      host: env.MAIL_HOST,
      port: env.MAIL_PORT,
      user: env.MAIL_USER,
      pass: env.MAIL_PASS,
      from: `"${env.MAIL_SENDER_NAME}" <${env.MAIL_SENDER_EMAIL}>`,
      senderName: env.MAIL_SENDER_NAME,
    }
  })
}
