import { Module } from '@nestjs/common'
import { MongoModule } from '@common/configuration/mongo.config'
import { SagaOrchestrationService } from './saga-orchestration.service'
import { SagaRepo } from './saga.repo'

@Module({
  imports: [MongoModule],
  providers: [SagaRepo, SagaOrchestrationService],
  exports: [SagaOrchestrationService],
})
export class SagaOrchestrationModule {}
