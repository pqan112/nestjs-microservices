import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { v2 as cloudinary } from 'cloudinary'
import streamifier from 'streamifier'
import { CLOUDINARY_CONFIG, type CloudinaryConfig } from '@common/configuration/cloudinary.config'
import type { UploadFileTcpResponse } from '@common/interfaces/tcp/media'

@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name)

  constructor(config: ConfigService) {
    cloudinary.config(config.getOrThrow<CloudinaryConfig>(CLOUDINARY_CONFIG))
  }

  uploadFile(fileBuffer: Buffer, fileName: string): Promise<UploadFileTcpResponse> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'einvoice-app',
          resource_type: 'auto',
          public_id: fileName,
        },
        (error, result) => {
          if (error || !result) {
            return reject(error ?? new Error('Cloudinary upload returned no result'))
          }
          resolve({ url: result.secure_url, publicId: result.public_id })
        }
      )
      streamifier.createReadStream(fileBuffer).pipe(uploadStream)
    })
  }

  // 'not found' cũng coi là thành công: file đã không còn, compensate chạy lại nhiều lần vẫn an toàn.
  async deleteFile(publicId: string): Promise<void> {
    const { result } = await cloudinary.uploader.destroy(publicId)
    // Lần chạy đầu mà 'not found' thường là sai publicId (file thật vẫn còn trên Cloudinary).
    if (result === 'not found') {
      this.logger.warn(`Cloudinary destroy ${publicId}: not found`)
    }
    if (result !== 'ok' && result !== 'not found') {
      throw new Error(`Cloudinary destroy ${publicId} failed: ${result}`)
    }
  }
}
