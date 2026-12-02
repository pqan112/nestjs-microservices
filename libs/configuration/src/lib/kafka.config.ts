import { ConfigModule, ConfigService, registerAs } from '@nestjs/config'
import { ClientsProviderAsyncOptions, Transport } from '@nestjs/microservices'
import z from 'zod'
import { QUEUE_CLIENTS, QUEUE_SERVICES } from '@common/constants/enum/queue.enum'

export const KAFKA_CONFIG = 'kafka'

// Service gộp vào env schema của mình: `baseEnvSchema.extend(kafkaEnvSchema.shape)`.
export const kafkaEnvSchema = z.object({
  KAFKA_HOST: z.string().min(1).default('localhost'),
  KAFKA_PORT: z.coerce.number().int().positive().default(9092),
  // Bỏ trống thì dùng `KAFKA_HOST:KAFKA_PORT`.
  KAFKA_URL: z.string().min(1).optional(),
})

export interface KafkaConfig {
  host: string
  port: number
  url: string
}

export function createKafkaConfig(getEnv: () => z.infer<typeof kafkaEnvSchema>) {
  return registerAs(KAFKA_CONFIG, (): KafkaConfig => {
    const env = getEnv()
    return {
      host: env.KAFKA_HOST,
      port: env.KAFKA_PORT,
      url: env.KAFKA_URL ?? `${env.KAFKA_HOST}:${env.KAFKA_PORT}`,
    }
  })
}

// Dùng trong `ClientsModule.registerAsync([...])`, giống `TcpProvider`.
export function KafkaProvider(
  name: QUEUE_SERVICES,
  clientId: QUEUE_CLIENTS
): ClientsProviderAsyncOptions {
  return {
    name,
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (config: ConfigService) => ({
      transport: Transport.KAFKA,
      options: {
        client: { clientId, brokers: [config.getOrThrow<KafkaConfig>(KAFKA_CONFIG).url] },
      },
    }),
  }
}
