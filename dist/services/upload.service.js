"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImage = uploadImage;
exports.deleteImage = deleteImage;
const cloudinary_1 = require("cloudinary");
const config_1 = require("../config");
const ApiError_1 = require("../utils/ApiError");
if (config_1.config.cloudinary.cloudName && config_1.config.cloudinary.apiKey && config_1.config.cloudinary.apiSecret) {
    cloudinary_1.v2.config({
        cloud_name: config_1.config.cloudinary.cloudName,
        api_key: config_1.config.cloudinary.apiKey,
        api_secret: config_1.config.cloudinary.apiSecret,
    });
}
async function uploadImage(file, folder) {
    if (!config_1.config.cloudinary.cloudName) {
        throw ApiError_1.ApiError.badRequest('File upload is not configured');
    }
    return new Promise((resolve, reject) => {
        cloudinary_1.v2.uploader
            .upload_stream({
            folder: `gym-management/${folder}`,
            resource_type: 'image',
        }, (error, result) => {
            if (error) {
                reject(ApiError_1.ApiError.badRequest(error.message ?? 'Upload failed'));
                return;
            }
            if (!result?.secure_url || !result.public_id) {
                reject(ApiError_1.ApiError.badRequest('Invalid upload response'));
                return;
            }
            resolve({ url: result.secure_url, publicId: result.public_id });
        })
            .end(file.buffer);
    });
}
async function deleteImage(publicId) {
    if (!config_1.config.cloudinary.cloudName)
        return;
    await cloudinary_1.v2.uploader.destroy(publicId);
}
//# sourceMappingURL=upload.service.js.map