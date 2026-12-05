import { Injectable, Logger, NestMiddleware } from '@nestjs/common'
import { Request, Response, NextFunction } from 'express'
import { stringifyForLog } from '@common/utils/log.util'
import { getProcessId } from '@common/utils/string.util'
import { MetadataKeys } from '@common/constants/common.constant'

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const startTime = Date.now()
    const { method, originalUrl, body } = req
    // pino-http (LoggerModule) chạy trước và đã gán req.id, dùng chung để log cùng processId
    const processId = (req as Request & { id?: string }).id ?? getProcessId()

    ;(req as any)[MetadataKeys.PROCESS_ID] = processId
    ;(req as any)[MetadataKeys.START_TIME] = startTime

    Logger.log(
      `HTTP >> Start process '${processId}' >> path: '${originalUrl}' >> method: '${method}' at '${startTime}' >> input: ${stringifyForLog(
        body
      )}`
    )

    const originalSend = res.send.bind(res)

    res.send = (body) => {
      const now = Date.now()
      const durationMs = now - startTime
      Logger.log(
        `HTTP >> End process '${processId}' >> path: '${originalUrl}' >> method: '${method}' at '${now}' >> duration: ${durationMs} ms`
      )

      return originalSend(body)
    }

    next()
  }
}
