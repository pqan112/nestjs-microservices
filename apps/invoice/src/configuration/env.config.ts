import z from 'zod'
import { baseEnvSchema, defineEnv } from '@common/configuration/base.config'
import { kafkaEnvSchema } from '@common/configuration/kafka.config'
import { mongoEnvSchema } from '@common/configuration/mongo.config'
import { stripeEnvSchema } from '@common/configuration/stripe.config'

const configSchema = baseEnvSchema
  .extend(mongoEnvSchema.shape)
  .extend(stripeEnvSchema.shape)
  .extend(kafkaEnvSchema.shape)
  .extend({
    INVOICE_PORT: z.coerce.number().default(3001),
    // Service này lắng nghe TCP
    TCP_INVOICE_SERVICE_HOST: z.string().default('localhost'),
    TCP_INVOICE_SERVICE_PORT: z.coerce.number(),
    // Service này gọi pdf-generator qua TCP
    TCP_PDF_GENERATOR_SERVICE_HOST: z.string().default('localhost'),
    TCP_PDF_GENERATOR_SERVICE_PORT: z.coerce.number(),
    // Service này gọi media qua TCP
    TCP_MEDIA_SERVICE_HOST: z.string().default('localhost'),
    TCP_MEDIA_SERVICE_PORT: z.coerce.number(),
  })

export type Env = z.infer<typeof configSchema>

export const { validateEnv, getEnv } = defineEnv(configSchema)
