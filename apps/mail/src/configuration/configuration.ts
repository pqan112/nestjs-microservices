import { createAppConfig } from '@common/configuration/app.config'
import { createKafkaConfig } from '@common/configuration/kafka.config'
import { getEnv } from './env.config'

export const allConfigs = [
  createAppConfig(getEnv, (env) => env.MAIL_PORT),
  createKafkaConfig(getEnv),
]
