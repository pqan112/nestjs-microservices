import { Public } from '@common/decorators/authorizer.decorator'
import { Controller, Get, Module, Res } from '@nestjs/common'
import { ApiExcludeController } from '@nestjs/swagger'
import { register } from '@prometheus-io/client'
import { PrometheusModule } from '@willsoto/nestjs-prometheus'
import type { Response } from 'express'

// Prometheus scrapes without a token. @Res() sends the raw text, so ExceptionInterceptor cannot wrap it in a ResponseDto.
@Public()
@ApiExcludeController()
@Controller()
class MetricsController {
  @Get()
  async index(@Res() response: Response) {
    response.header('Content-Type', register.contentType).send(await register.metrics())
  }
}

// Exposes GET /<GLOBAL_PREFIX>/metrics with Node.js default metrics.
@Module({
  imports: [PrometheusModule.register({ controller: MetricsController })],
})
export class MetricsModule {}
