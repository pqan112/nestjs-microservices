import { registerAs } from '@nestjs/config'
import z from 'zod'

export const CLOUDINARY_CONFIG = 'cloudinary'

// Service gộp vào env schema của mình: `baseEnvSchema.extend(cloudinaryEnvSchema.shape)`.
export const cloudinaryEnvSchema = z.object({
  CLOUDINARY_CLOUD_NAME: z.string().min(1),
  CLOUDINARY_API_KEY: z.string().min(1),
  CLOUDINARY_API_SECRET: z.string().min(1),
})

export interface CloudinaryConfig {
  cloud_name: string
  api_key: string
  api_secret: string
}

export function createCloudinaryConfig(getEnv: () => z.infer<typeof cloudinaryEnvSchema>) {
  return registerAs(CLOUDINARY_CONFIG, (): CloudinaryConfig => {
    const env = getEnv()
    return {
      cloud_name: env.CLOUDINARY_CLOUD_NAME,
      api_key: env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET,
    }
  })
}
