import { Injectable } from '@nestjs/common'
import type { UploadFileTcpRequest, UploadFileTcpResponse } from '@common/interfaces/tcp/media'
import { CloudinaryService } from '../../cloudinary/services/cloudinary.service'

@Injectable()
export class MediaService {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  uploadFile({ fileBase64, fileName }: UploadFileTcpRequest): Promise<UploadFileTcpResponse> {
    return this.cloudinaryService.uploadFile(Buffer.from(fileBase64, 'base64'), fileName)
  }

  destroyFile(publicId: string): Promise<void> {
    return this.cloudinaryService.deleteFile(publicId)
  }
}
