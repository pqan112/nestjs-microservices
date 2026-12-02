import z from 'zod'
import { baseEnvSchema, defineEnv } from '@common/configuration/base.config'
import { kafkaEnvSchema } from '@common/configuration/kafka.config'

const configSchema = baseEnvSchema.extend(kafkaEnvSchema.shape).extend({
  MAIL_PORT: z.coerce.number().default(3007),
})

export type Env = z.infer<typeof configSchema>

export const { validateEnv, getEnv } = defineEnv(configSchema)
