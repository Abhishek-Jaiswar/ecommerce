import type { NextFunction, Request, Response } from "express";
import { createCategorySchema } from "../../../utils/validation";
import { uploadOnCloudinary } from "../../../services/cloudinary";
import { Category } from "./category.model";

export const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validation = createCategorySchema.safeParse(req.body);

    if (!validation.success) {
      console.log(validation.error.issues);
      return res.status(400).json({
        message: "Validation failed",
        success: false,
        error: validation.error.issues.map((err) => err.message),
      });
    }

    const { name } = validation.data;

    const file = req.file as Express.Multer.File;
    if (!file) {
      return res.status(400).json({
        success: false,
        message: "Category icon is required",
      });
    }

    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(409).json({
        message: "Category already exists",
        success: false,
      });
    }

    const imageUrls = await uploadOnCloudinary([file.path as string]);
    if (!imageUrls || imageUrls.length === 0 || !imageUrls[0]) {
      return res.status(500).json({
        success: false,
        message: "Failed to upload icon",
      });
    }

    const category = await Category.create({
      name,
      icon: imageUrls[0],
    });

    return res.status(201).json({
      message: "Category created successfully",
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const categories = await Category.find();
    return res.status(200).json({
      message: "Categories retrieved successfully",
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

export const getCategoryById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({
        message: "Category not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Category retrieved successfully",
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

export const getCategoryBySubCategoryId = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const category = await Category.findOne({ subCategoryId: id });
    if (!category) {
      return res.status(404).json({
        message: "Category not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Category retrieved successfully",
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};


export const deleteCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndDelete(id);
    if (!category) {
      return res.status(404).json({
        message: "Category not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Category deleted successfully",
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const validation = createCategorySchema.safeParse(req.body);
    if (!validation.success) {
      console.log(validation.error.issues);
      return res.status(400).json({
        message: "Validation failed",
        success: false,
        error: validation.error.issues.map((err) => err.message),
      });
    }

    const { name } = validation.data;
    const file = req.file as Express.Multer.File;

    let updateFields: any = { name };

    if (file) {
      const imageUrls = await uploadOnCloudinary([file.path as string]);
      if (imageUrls && imageUrls.length > 0 && imageUrls[0]) {
        updateFields.icon = imageUrls[0];
      }
    }

    const category = await Category.findByIdAndUpdate(
      id,
      updateFields,
      { new: true },
    );

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Category updated successfully",
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};
