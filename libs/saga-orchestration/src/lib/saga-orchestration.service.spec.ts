import { SAGA_STATUS, SAGA_TYPE } from '@common/constants/enum/saga.enum'
import { SagaOrchestrationService, SagaStep } from './saga-orchestration.service'
import { SagaRepo } from './saga.repo'

// shortcut: @nestjs/common v12 là ESM-only, jest (CommonJS) chưa load được; mock decorator + Logger tới khi jest chạy ESM.
jest.mock('@nestjs/common', () => ({
  Injectable: () => () => undefined,
  Inject: () => () => undefined,
  Logger: class {
    log() {}
    error() {}
  },
}))
jest.mock('./saga.repo', () => ({ SagaRepo: class {} }))

type Context = { value?: number }

describe('SagaOrchestrationService', () => {
  let sagaRepo: Record<keyof SagaRepo, jest.Mock>
  let service: SagaOrchestrationService
  let calls: string[]

  const step = (name: string, fail = false, failCompensate = false): SagaStep<Context> => ({
    name,
    execute: async () => {
      calls.push(`execute:${name}`)
      if (fail) throw new Error(`${name} failed`)
      return { value: calls.length }
    },
    compensate: async () => {
      calls.push(`compensate:${name}`)
      if (failCompensate) throw new Error(`${name} compensate failed`)
    },
  })

  const lastSagaStatus = () => sagaRepo.updateStatus.mock.lastCall?.[1]

  beforeEach(() => {
    calls = []
    sagaRepo = {
      create: jest.fn().mockResolvedValue('saga-id'),
      findById: jest.fn(),
      updateStatus: jest.fn(),
      updateCurrentStep: jest.fn(),
      updateContext: jest.fn(),
      markStepRunning: jest.fn(),
      markStepCompleted: jest.fn(),
      markStepFailed: jest.fn(),
      markStepCompensating: jest.fn(),
      markStepCompensated: jest.fn(),
    }
    service = new SagaOrchestrationService(sagaRepo as unknown as SagaRepo)
  })

  it('runs steps in order, merges context and completes', async () => {
    const context = await service.execute(SAGA_TYPE.SEND_INVOICE, [step('a'), step('b')], {})

    expect(calls).toEqual(['execute:a', 'execute:b'])
    expect(context).toEqual({ value: 2 })
    expect(lastSagaStatus()).toBe(SAGA_STATUS.COMPLETED)
  })

  it('compensates completed steps in reverse order and rethrows', async () => {
    await expect(
      service.execute(SAGA_TYPE.SEND_INVOICE, [step('a'), step('b'), step('c', true)], {})
    ).rejects.toThrow('c failed')

    expect(calls).toEqual(['execute:a', 'execute:b', 'execute:c', 'compensate:b', 'compensate:a'])
    expect(lastSagaStatus()).toBe(SAGA_STATUS.COMPENSATED)
  })

  it('keeps compensating and ends FAILED when a compensation fails', async () => {
    await expect(
      service.execute(
        SAGA_TYPE.SEND_INVOICE,
        [step('a'), step('b', false, true), step('c', true)],
        {}
      )
    ).rejects.toThrow('c failed')

    expect(calls).toContain('compensate:a')
    expect(lastSagaStatus()).toBe(SAGA_STATUS.FAILED)
  })
})
