import { Controller, UseInterceptors } from '@nestjs/common'
import { MessagePattern } from '@nestjs/microservices'
import { TcpLoggingInterceptor } from '@common/interceptors/tcp-logging.interceptor'
import { TCP_REQUEST_MESSAGE } from '@common/constants/enum/tcp-request-message.enum'
import { RequestParams } from '@common/decorators/request-param.decorator'
import { TcpResponse, TcpSuccess } from '@common/interfaces/tcp/common/tcp-response.interface'
import type { UploadFileTcpRequest } from '@common/interfaces/tcp/media'
import { MediaService } from '../services/media.service'

@Controller()
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @UseInterceptors(TcpLoggingInterceptor)
  @MessagePattern(TCP_REQUEST_MESSAGE.MEDIA.UPLOAD_FILE)
  async uploadFile(@RequestParams() params: UploadFileTcpRequest): Promise<TcpResponse<string>> {
    return TcpSuccess(await this.mediaService.uploadFile(params))
  }
}
