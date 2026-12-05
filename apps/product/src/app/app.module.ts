import { createConfigModule } from '@common/configuration/base.config'
import { createLoggerModule } from '@common/observability/logger.module'
import { Module } from '@nestjs/common'
import { validateEnv } from '../configuration/env.config'
import { allConfigs } from '../configuration/configuration'
import { ProductModule } from './modules/product/product.module'

@Module({
  imports: [
    createConfigModule(validateEnv, allConfigs),
    createLoggerModule('product'),
    ProductModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
