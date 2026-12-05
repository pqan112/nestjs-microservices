import { createConfigModule } from '@common/configuration/base.config'
import { createLoggerModule } from '@common/observability/logger.module'
import { Module } from '@nestjs/common'
import { validateEnv } from '../configuration/env.config'
import { allConfigs } from '../configuration/configuration'
import { MediaModule } from './modules/media/media.module'

@Module({
  imports: [createConfigModule(validateEnv, allConfigs), createLoggerModule('media'), MediaModule],
})
export class AppModule {}
