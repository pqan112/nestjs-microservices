import { createConfigModule } from '@common/configuration/base.config'
import { Module } from '@nestjs/common'
import { validateEnv } from '../configuration/env.config'
import { allConfigs } from '../configuration/configuration'
import { MediaModule } from './modules/media/media.module'

@Module({
  imports: [createConfigModule(validateEnv, allConfigs), MediaModule],
})
export class AppModule {}
