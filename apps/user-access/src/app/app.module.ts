import { createConfigModule } from '@common/configuration/base.config'
import { createLoggerModule } from '@common/observability/logger.module'
import { Module } from '@nestjs/common'
import { validateEnv } from '../configuration/env.config'
import { allConfigs } from '../configuration/configuration'
import { RoleModule } from './modules/role/role.module'
import { UserModule } from './modules/user/user.module'

@Module({
  imports: [
    createConfigModule(validateEnv, allConfigs),
    createLoggerModule('user-access'),
    RoleModule,
    UserModule,
  ],
})
export class AppModule {}
