import { Injectable, Logger } from '@nestjs/common'
import { SAGA_STATUS, SAGA_TYPE } from '@common/constants/enum/saga.enum'
import { Saga } from '@common/schemas/saga.schema'
import { SagaRepo } from './saga.repo'

export type SagaContext = Saga['context']

export interface SagaStep<TContext extends SagaContext> {
  name: string
  // Trả về data để merge vào context (và lưu vào step), ném lỗi khi thất bại.
  execute: (context: TContext) => Promise<Partial<TContext> | void>
  compensate?: (context: TContext) => Promise<void>
}

const errorMessage = (error: unknown) => (error instanceof Error ? error.message : String(error))

@Injectable()
export class SagaOrchestrationService {
  private readonly logger = new Logger(SagaOrchestrationService.name)

  constructor(private readonly sagaRepo: SagaRepo) {}

  async execute<TContext extends SagaContext>(
    sagaType: SAGA_TYPE,
    steps: SagaStep<TContext>[],
    context: TContext
  ): Promise<TContext> {
    const sagaId = await this.sagaRepo.create(
      sagaType,
      context,
      steps.map(({ name }) => name)
    )
    this.logger.log(`Saga ${sagaId} created for type ${sagaType}`)
    await this.sagaRepo.updateStatus(sagaId, SAGA_STATUS.RUNNING)

    let stepIndex = 0
    try {
      for (; stepIndex < steps.length; stepIndex++) {
        await this.sagaRepo.updateCurrentStep(sagaId, stepIndex)
        await this.executeStep(sagaId, stepIndex, steps[stepIndex], context)
      }
    } catch (error) {
      const message = errorMessage(error)
      this.logger.error(`Saga ${sagaId} failed: ${message}`)
      await this.sagaRepo.updateStatus(sagaId, SAGA_STATUS.FAILED, message)
      await this.compensate(sagaId, steps.slice(0, stepIndex), context)
      throw error
    }

    await this.sagaRepo.updateStatus(sagaId, SAGA_STATUS.COMPLETED)
    this.logger.log(`Saga ${sagaId} completed`)
    return context
  }

  private async executeStep<TContext extends SagaContext>(
    sagaId: string,
    stepIndex: number,
    step: SagaStep<TContext>,
    context: TContext
  ): Promise<void> {
    this.logger.log(`Saga ${sagaId}: executing step ${stepIndex} ${step.name}`)
    await this.sagaRepo.markStepRunning(sagaId, stepIndex)

    try {
      const data = await step.execute(context)
      if (data) {
        Object.assign(context, data)
        await this.sagaRepo.updateContext(sagaId, context)
      }
      await this.sagaRepo.markStepCompleted(sagaId, stepIndex, data)
    } catch (error) {
      const message = errorMessage(error)
      this.logger.error(`Saga ${sagaId}: step ${stepIndex} ${step.name} failed: ${message}`)
      await this.sagaRepo.markStepFailed(sagaId, stepIndex, message)
      throw error
    }
  }

  // Compensate ngược các step đã COMPLETED. Có step compensate lỗi thì saga giữ FAILED để xử lý tay.
  private async compensate<TContext extends SagaContext>(
    sagaId: string,
    completedSteps: SagaStep<TContext>[],
    context: TContext
  ): Promise<void> {
    this.logger.log(`Saga ${sagaId}: starting compensation`)
    await this.sagaRepo.updateStatus(sagaId, SAGA_STATUS.COMPENSATING)

    let compensated = true
    for (let stepIndex = completedSteps.length - 1; stepIndex >= 0; stepIndex--) {
      const step = completedSteps[stepIndex]
      if (!step.compensate) {
        continue
      }

      await this.sagaRepo.markStepCompensating(sagaId, stepIndex)
      try {
        await step.compensate(context)
        await this.sagaRepo.markStepCompensated(sagaId, stepIndex)
      } catch (error) {
        compensated = false
        const message = errorMessage(error)
        this.logger.error(`Saga ${sagaId}: compensate step ${step.name} failed: ${message}`)
        await this.sagaRepo.markStepFailed(sagaId, stepIndex, message)
      }
    }

    await this.sagaRepo.updateStatus(
      sagaId,
      compensated ? SAGA_STATUS.COMPENSATED : SAGA_STATUS.FAILED
    )
  }
}
