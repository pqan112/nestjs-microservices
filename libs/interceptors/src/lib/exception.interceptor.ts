import {
  CallHandler,
  ExecutionContext,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common'
import { map, Observable } from 'rxjs'
import { Request } from 'express'
import { MetadataKeys } from '@common/constants/common.constant'
import { ResponseDto } from '@common/interfaces/gateway/response.dto'
import { HTTP_MESSAGE } from '@common/constants/enum/http-message.enum'

@Injectable()
export class ExceptionInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<ResponseDto> {
    const request = context.switchToHttp().getRequest<
      Request & {
        [MetadataKeys.PROCESS_ID]: string
        [MetadataKeys.START_TIME]: number
      }
    >()

    return next.handle().pipe(
      map((data: unknown) => {
        // handlers may return void/primitives/arrays: wrap them so the response keeps the ResponseDto shape
        const body: ResponseDto =
          data !== null && typeof data === 'object' && !Array.isArray(data)
            ? (data as ResponseDto)
            : { message: HTTP_MESSAGE.OK, statusCode: HttpStatus.OK, data }

        return {
          ...body,
          processId: request[MetadataKeys.PROCESS_ID],
          duration: `${Date.now() - request[MetadataKeys.START_TIME]} ms`,
        }
      })
    )
  }
}
