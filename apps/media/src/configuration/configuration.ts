import { createAppConfig } from '@common/configuration/app.config'
import { createCloudinaryConfig } from '@common/configuration/cloudinary.config'
import { createTcpConfig } from '@common/configuration/tcp.config'
import { TCP_SERVICES } from '@common/constants/enum/tcp-service.enum'
import { getEnv } from './env.config'

export const allConfigs = [
  createAppConfig(getEnv, (env) => env.MEDIA_PORT),
  createTcpConfig(getEnv, [TCP_SERVICES.MEDIA_SERVICE]),
  createCloudinaryConfig(getEnv),
]
