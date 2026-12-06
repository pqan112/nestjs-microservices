import { Controller, UseInterceptors } from '@nestjs/common'
import { MessagePattern } from '@nestjs/microservices'
import { TcpLoggingInterceptor } from '@common/interceptors/tcp-logging.interceptor'
import { TcpTracingInterceptor } from '@common/interceptors/tcp-tracing.interceptor'
import { TCP_REQUEST_MESSAGE } from '@common/constants/enum/tcp-request-message.enum'
import { RequestParams } from '@common/decorators/request-param.decorator'
import { TcpResponse, TcpSuccess } from '@common/interfaces/tcp/common/tcp-response.interface'
import type { UploadFileTcpRequest, UploadFileTcpResponse } from '@common/interfaces/tcp/media'
import { HTTP_MESSAGE } from '@common/constants/enum/http-message.enum'
import { MediaService } from '../services/media.service'

@Controller()
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @UseInterceptors(TcpLoggingInterceptor, TcpTracingInterceptor)
  @MessagePattern(TCP_REQUEST_MESSAGE.MEDIA.UPLOAD_FILE)
  async uploadFile(
    @RequestParams() params: UploadFileTcpRequest
  ): Promise<TcpResponse<UploadFileTcpResponse>> {
    return TcpSuccess(await this.mediaService.uploadFile(params))
  }

  @UseInterceptors(TcpLoggingInterceptor, TcpTracingInterceptor)
  @MessagePattern(TCP_REQUEST_MESSAGE.MEDIA.DESTROY_FILE)
  async destroyFile(@RequestParams() publicId: string): Promise<TcpResponse<string>> {
    await this.mediaService.destroyFile(publicId)
    return TcpSuccess(HTTP_MESSAGE.DELETED)
  }
}
