import { TcpProvider } from '@common/configuration/tcp.config'
import { TCP_SERVICES } from '@common/constants/enum/tcp-service.enum'
import { Module } from '@nestjs/common'
import { ClientsModule } from '@nestjs/microservices'
import { WebhookController } from './controllers/webhook.controller'
import { StripeWebhookService } from './services/stripe-webhook.service'

@Module({
  imports: [ClientsModule.registerAsync([TcpProvider(TCP_SERVICES.INVOICE_SERVICE)])],
  controllers: [WebhookController],
  providers: [StripeWebhookService],
})
export class WebhookModule {}
