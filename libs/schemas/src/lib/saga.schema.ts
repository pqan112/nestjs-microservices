import z from 'zod'
import { SAGA_STATUS, SAGA_TYPE } from '@common/constants/enum/saga.enum'
import { baseSchema } from './base.schema'

export const sagaStepSchema = z.object({
  stepName: z.string(),
  status: z.enum(SAGA_STATUS),
  startedAt: z.coerce.date().optional(),
  completedAt: z.coerce.date().optional(),
  error: z.string().optional(),
  data: z.unknown().optional(),
})

export const sagaSchema = baseSchema.extend({
  sagaType: z.enum(SAGA_TYPE),
  status: z.enum(SAGA_STATUS),
  currentStep: z.number(),
  steps: z.array(sagaStepSchema),
  context: z.object({ sagaId: z.string().optional() }).catchall(z.unknown()),
  error: z.string().optional(),
})

export type SagaStepState = z.infer<typeof sagaStepSchema>
export type Saga = z.infer<typeof sagaSchema>
