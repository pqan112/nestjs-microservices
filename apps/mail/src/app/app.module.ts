import { createConfigModule } from '@common/configuration/base.config'
import { Module } from '@nestjs/common'
import { validateEnv } from '../configuration/env.config'
import { allConfigs } from '../configuration/configuration'
import { MailModule } from './modules/mail/mail.module'

@Module({
  imports: [createConfigModule(validateEnv, allConfigs), MailModule],
})
export class AppModule {}
