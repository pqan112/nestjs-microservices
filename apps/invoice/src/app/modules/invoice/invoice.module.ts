import { Module } from '@nestjs/common'
import { ClientsModule } from '@nestjs/microservices'
import { KafkaProvider } from '@common/configuration/kafka.config'
import { MongoModule } from '@common/configuration/mongo.config'
import { TcpProvider } from '@common/configuration/tcp.config'
import { QUEUE_CLIENTS, QUEUE_SERVICES } from '@common/constants/enum/queue.enum'
import { TCP_SERVICES } from '@common/constants/enum/tcp-service.enum'
import { PaymentModule } from '../payment/payment.module'
import { InvoiceController } from './controllers/invoice.controller'
import { InvoiceRepo } from './repos/invoice.repo'
import { InvoiceService } from './services/invoice.service'
import { SendInvoiceSagaSteps } from './sagas/send-invoice-saga-steps.service'
import { SagaOrchestrationModule } from '@common/saga-orchestration/saga-orchestration.module'

@Module({
  imports: [
    MongoModule,
    ClientsModule.registerAsync([
      TcpProvider(TCP_SERVICES.PDF_GENERATOR_SERVICE),
      TcpProvider(TCP_SERVICES.MEDIA_SERVICE),
      KafkaProvider(QUEUE_SERVICES.MAIL_SERVICE, QUEUE_CLIENTS.INVOICE),
    ]),
    PaymentModule,
    SagaOrchestrationModule,
  ],
  controllers: [InvoiceController],
  providers: [InvoiceRepo, InvoiceService, SendInvoiceSagaSteps],
})
export class InvoiceModule {}
