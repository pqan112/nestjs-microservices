import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { v2 as cloudinary } from 'cloudinary'
import streamifier from 'streamifier'
import { CLOUDINARY_CONFIG, type CloudinaryConfig } from '@common/configuration/cloudinary.config'

@Injectable()
export class CloudinaryService {
  constructor(config: ConfigService) {
    cloudinary.config(config.getOrThrow<CloudinaryConfig>(CLOUDINARY_CONFIG))
  }

  uploadFile(fileBuffer: Buffer, fileName: string): Promise<string> {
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
          resolve(result.secure_url)
        }
      )
      streamifier.createReadStream(fileBuffer).pipe(uploadStream)
    })
  }
}
