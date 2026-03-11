import type { NextFunction, Request, Response } from "express";
import { createProductSchema } from "../../../utils/validation";
import { uploadOnCloudinary } from "../../../services/cloudinary";
import { Product } from "./product.model";

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validation = createProductSchema.safeParse(req.body);

    if (!validation.success) {
      console.error("Validation error:", validation.error.issues);
      return res.status(400).json({
        message: "Validation failed",
        success: false,
        error: validation.error.issues.map((err) => err.message),
      });
    }

    const { name, mrp, discount, tax, description, category, subCategory } =
      validation.data;

    const file = req.file as Express.Multer.File;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "Product image is required",
      });
    }

    const imageUrls = await uploadOnCloudinary([file.path as string]);

    if (!imageUrls || imageUrls.length === 0 || !imageUrls[0]) {
      return res.status(500).json({
        success: false,
        message: "Failed to upload image",
      });
    }

    const product = await Product.create({
      name,
      mrp,
      discount,
      tax,
      description,
      category,
      subCategory,
      image: imageUrls[0],
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const products = await Product.find()
      .populate({
        path: "category",
        select: "name icon",
      })
      .populate({
        path: "subCategory",
        select: "name",
      });
    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate({
      path: "category",
      select: "name icon",
    })
      .populate({
        path: "subCategory",
        select: "name",
      });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const product = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};
