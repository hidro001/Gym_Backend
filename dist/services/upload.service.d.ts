export declare function uploadImage(file: Express.Multer.File, folder: string): Promise<{
    url: string;
    publicId: string;
}>;
export declare function deleteImage(publicId: string): Promise<void>;
//# sourceMappingURL=upload.service.d.ts.map