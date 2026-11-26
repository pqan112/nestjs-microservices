import z from 'zod'
import { baseEnvSchema, defineEnv } from '@common/configuration/base.config'
import { cloudinaryEnvSchema } from '@common/configuration/cloudinary.config'

const configSchema = baseEnvSchema.extend(cloudinaryEnvSchema.shape).extend({
  MEDIA_PORT: z.coerce.number().default(3006),
  // Service này lắng nghe TCP
  TCP_MEDIA_SERVICE_HOST: z.string().default('localhost'),
  TCP_MEDIA_SERVICE_PORT: z.coerce.number(),
})

export type Env = z.infer<typeof configSchema>

export const { validateEnv, getEnv } = defineEnv(configSchema)
