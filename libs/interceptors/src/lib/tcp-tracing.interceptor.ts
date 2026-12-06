import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import { context, propagation } from '@opentelemetry/api'
import { Observable } from 'rxjs'
import { TRACE_CARRIER_KEY } from '@common/observability/tracing/tcp-tracing.serializer'

/** Continues the caller's trace for TCP handlers (carrier added by TcpTracingSerializer). */
@Injectable()
export class TcpTracingInterceptor implements NestInterceptor {
  intercept(ec: ExecutionContext, next: CallHandler): Observable<unknown> {
    const carrier = ec.switchToRpc().getData()?.[TRACE_CARRIER_KEY]
    if (!carrier) {
      return next.handle()
    }

    // handle() binds its async scope when called, so the handler runs inside the extracted context
    return context.with(propagation.extract(context.active(), carrier), () => next.handle())
  }
}
