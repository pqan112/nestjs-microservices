import { Inject, Injectable } from '@nestjs/common'
import { Collection, Db, ObjectId, WithId } from 'mongodb'
import { MONGO_DB } from '@common/configuration/mongo.config'
import { COLLECTIONS } from '@common/constants/enum/mongo-collection.enum'
import { SAGA_STATUS, SAGA_TYPE } from '@common/constants/enum/saga.enum'
import { newDocument, touch } from '@common/schemas/base.schema'
import { Saga, SagaStepState } from '@common/schemas/saga.schema'

@Injectable()
export class SagaRepo {
  private readonly sagas: Collection<Saga>

  constructor(@Inject(MONGO_DB) db: Db) {
    this.sagas = db.collection<Saga>(COLLECTIONS.SAGA)
  }

  // Tạo trước _id để context có sagaId ngay từ lúc insert.
  async create(
    sagaType: SAGA_TYPE,
    context: Saga['context'],
    stepNames: string[]
  ): Promise<string> {
    const _id = new ObjectId()
    const sagaId = _id.toHexString()
    context.sagaId = sagaId
    await this.sagas.insertOne({
      _id,
      ...newDocument({
        sagaType,
        status: SAGA_STATUS.PENDING,
        currentStep: 0,
        steps: stepNames.map((stepName) => ({ stepName, status: SAGA_STATUS.PENDING })),
        context,
      }),
    })
    return sagaId
  }

  findById(sagaId: string): Promise<WithId<Saga> | null> {
    return this.sagas.findOne({ _id: new ObjectId(sagaId) })
  }

  updateStatus(sagaId: string, status: SAGA_STATUS, error?: string): Promise<void> {
    return this.set(sagaId, error ? { status, error } : { status })
  }

  updateCurrentStep(sagaId: string, stepIndex: number): Promise<void> {
    return this.set(sagaId, { currentStep: stepIndex })
  }

  updateContext(sagaId: string, context: Saga['context']): Promise<void> {
    return this.set(sagaId, { context })
  }

  markStepRunning(sagaId: string, stepIndex: number): Promise<void> {
    return this.setStep(sagaId, stepIndex, { status: SAGA_STATUS.RUNNING, startedAt: new Date() })
  }

  markStepCompleted(sagaId: string, stepIndex: number, data?: unknown): Promise<void> {
    return this.setStep(sagaId, stepIndex, {
      status: SAGA_STATUS.COMPLETED,
      completedAt: new Date(),
      data,
    })
  }

  markStepFailed(sagaId: string, stepIndex: number, error: string): Promise<void> {
    return this.setStep(sagaId, stepIndex, {
      status: SAGA_STATUS.FAILED,
      completedAt: new Date(),
      error,
    })
  }

  markStepCompensating(sagaId: string, stepIndex: number): Promise<void> {
    return this.setStep(sagaId, stepIndex, { status: SAGA_STATUS.COMPENSATING })
  }

  markStepCompensated(sagaId: string, stepIndex: number): Promise<void> {
    return this.setStep(sagaId, stepIndex, {
      status: SAGA_STATUS.COMPENSATED,
      completedAt: new Date(),
    })
  }

  private async set(sagaId: string, data: Partial<Saga>): Promise<void> {
    await this.sagas.updateOne({ _id: new ObjectId(sagaId) }, { $set: touch(data) })
  }

  private setStep(sagaId: string, stepIndex: number, data: Partial<SagaStepState>): Promise<void> {
    const fields = Object.fromEntries(
      Object.entries(data).map(([key, value]) => [`steps.${stepIndex}.${key}`, value])
    )
    return this.set(sagaId, fields)
  }
}
