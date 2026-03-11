import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import { Env } from "../config/env.config";

cloudinary.config({
  cloud_name: Env.CLOUDINARY_CLOUD_NAME,
  api_key: Env.CLOUDINARY_API_KEY,
  api_secret: Env.CLOUDINARY_API_SECRET,
});

export const uploadOnCloudinary = async (localFilePaths: string[]) => {
  try {
    if (!localFilePaths || localFilePaths.length === 0) return [];

    const uploadPromises = localFilePaths.map(async (filePath) => {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: "products",
        resource_type: "auto",
      });

      fs.unlinkSync(filePath);

      return {
        url: result.secure_url,
        public_id: result.public_id,
      };
    });

    const uploadedImages = await Promise.all(uploadPromises);

    return uploadedImages;
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);

    // clean up local files if error happens
    localFilePaths.forEach((filePath) => {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    return [];
  }
};
