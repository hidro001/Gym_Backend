import { v2 as cloudinary } from 'cloudinary';
import { config } from '../config';
import { ApiError } from '../utils/ApiError';

if (config.cloudinary.cloudName && config.cloudinary.apiKey && config.cloudinary.apiSecret) {
  cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret,
  });
}

export async function uploadImage(
  file: Express.Multer.File,
  folder: string
): Promise<{ url: string; publicId: string }> {
  if (!config.cloudinary.cloudName) {
    throw ApiError.badRequest('File upload is not configured');
  }

  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: `gym-management/${folder}`,
          resource_type: 'image',
        },
        (error, result) => {
          if (error) {
            reject(ApiError.badRequest(error.message ?? 'Upload failed'));
            return;
          }
          if (!result?.secure_url || !result.public_id) {
            reject(ApiError.badRequest('Invalid upload response'));
            return;
          }
          resolve({ url: result.secure_url, publicId: result.public_id });
        }
      )
      .end(file.buffer);
  });
}

export async function deleteImage(publicId: string): Promise<void> {
  if (!config.cloudinary.cloudName) return;
  await cloudinary.uploader.destroy(publicId);
}
