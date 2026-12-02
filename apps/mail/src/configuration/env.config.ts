import z from 'zod'
import { baseEnvSchema, defineEnv } from '@common/configuration/base.config'
import { kafkaEnvSchema } from '@common/configuration/kafka.config'
import { mailEnvSchema } from '@common/configuration/mail.config'

const configSchema = baseEnvSchema.extend(kafkaEnvSchema.shape).extend(mailEnvSchema.shape)

export type Env = z.infer<typeof configSchema>

export const { validateEnv, getEnv } = defineEnv(configSchema)
