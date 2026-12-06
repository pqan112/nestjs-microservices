// must stay the first import: instrumentations only patch modules loaded after it
import './tracing'
import 'reflect-metadata'
import { Logger } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { Logger as PinoLogger } from 'nestjs-pino'
import { ConfigService } from '@nestjs/config'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'
import { AppModule } from './app/app.module'
import { APP_CONFIG, AppConfig } from '@common/configuration/app.config'
import { KAFKA_CONFIG, KafkaConfig } from '@common/configuration/kafka.config'
import { QUEUE_GROUPS } from '@common/constants/enum/queue.enum'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true })
  app.useLogger(app.get(PinoLogger))
  const config = app.get(ConfigService)
  const appCfg = config.getOrThrow<AppConfig>(APP_CONFIG)
  const kafkaCfg = config.getOrThrow<KafkaConfig>(KAFKA_CONFIG)

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: { brokers: [kafkaCfg.url] },
      consumer: { groupId: QUEUE_GROUPS.MAIL, allowAutoTopicCreation: true },
    },
  })
  app.setGlobalPrefix(appCfg.globalPrefix)
  // close connections cleanly when the process receives a stop signal
  app.enableShutdownHooks()
  await app.startAllMicroservices()
  await app.listen(appCfg.port)
  Logger.log(`🚀 Application is running on: http://localhost:${appCfg.port}/${appCfg.globalPrefix}`)
}

bootstrap()
