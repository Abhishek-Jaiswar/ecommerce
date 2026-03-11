import type { NextFunction, Request, Response } from "express";
import { createSubCategorySchema } from "../../../utils/validation";
import { SubCategory } from "./subcategory.model";
import { Category } from "../categories/category.model";

export const createSubCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validation = createSubCategorySchema.safeParse(req.body);

    if (!validation.success) {
      console.log(validation.error.issues);
      return res.status(400).json({
        message: "Validation failed",
        success: false,
        error: validation.error.issues.map((err) => err.message),
      });
    }

    const { name, categoryId } = validation.data;

    const existingSubCategory = await SubCategory.findOne({ name, categoryId });
    if (existingSubCategory) {
      return res.status(409).json({
        message: "Sub-category already exists in this category",
        success: false,
      });
    }

    const isCategoryExists = await Category.findOne({ _id: categoryId });
    if (!isCategoryExists) {
      return res.status(404).json({
        message: "Category not found",
        success: false,
      });
    }

    const subCategory = await SubCategory.create({
      name,
      categoryId,
    });

    return res.status(201).json({
      message: "Sub-category created successfully",
      success: true,
      data: subCategory,
    });
  } catch (error) {
    next(error);
  }
};

export const getSubCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const subCategories = await SubCategory.find();
    return res.status(200).json({
      message: "Sub-categories retrieved successfully",
      success: true,
      data: subCategories,
    });
  } catch (error) {
    next(error);
  }
};

export const getSubCategoryById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const subCategory = await SubCategory.findById(id);
    if (!subCategory) {
      return res.status(404).json({
        message: "Sub-category not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Sub-category retrieved successfully",
      success: true,
      data: subCategory,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSubCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const validation = createSubCategorySchema.safeParse(req.body);
    if (!validation.success) {
      console.log(validation.error.issues);
      return res.status(400).json({
        message: "Validation failed",
        success: false,
        error: validation.error.issues.map((err) => err.message),
      });
    }
    const { name, categoryId } = validation.data;

    const subCategory = await SubCategory.findByIdAndUpdate(
      id,
      { name, categoryId },
      { new: true },
    );

    if (!subCategory) {
      return res.status(404).json({
        message: "Sub-category not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Sub-category updated successfully",
      success: true,
      data: subCategory,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSubCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const subCategory = await SubCategory.findByIdAndDelete(id);
    if (!subCategory) {
      return res.status(404).json({
        message: "Sub-category not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Sub-category deleted successfully",
      success: true,
      data: subCategory,
    });
  } catch (error) {
    next(error);
  }
};
