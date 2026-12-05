import { createConfigModule } from '@common/configuration/base.config'
import { createLoggerModule } from '@common/observability/logger.module'
import { MetricsModule } from '@common/observability/metrics.module'
import { Module } from '@nestjs/common'
import { validateEnv } from '../configuration/env.config'
import { allConfigs } from '../configuration/configuration'
import { InvoiceModule } from './modules/invoice/invoice.module'

@Module({
  imports: [
    createConfigModule(validateEnv, allConfigs),
    createLoggerModule('invoice'),
    InvoiceModule,
    MetricsModule,
  ],
})
export class AppModule {}
