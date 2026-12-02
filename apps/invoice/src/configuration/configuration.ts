import { createAppConfig } from '@common/configuration/app.config'
import { createKafkaConfig } from '@common/configuration/kafka.config'
import { createStripeConfig } from '@common/configuration/stripe.config'
import { createTcpConfig } from '@common/configuration/tcp.config'
import { TCP_SERVICES } from '@common/constants/enum/tcp-service.enum'
import { getEnv } from './env.config'

export const allConfigs = [
  createAppConfig(getEnv, (env) => env.INVOICE_PORT),
  createTcpConfig(getEnv, [
    TCP_SERVICES.INVOICE_SERVICE,
    TCP_SERVICES.PDF_GENERATOR_SERVICE,
    TCP_SERVICES.MEDIA_SERVICE,
  ]),
  createStripeConfig(getEnv),
  createKafkaConfig(getEnv),
]
