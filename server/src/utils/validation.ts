import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email format"),
  phoneNo: z.number().min(10, "Phone number must be 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const createCategorySchema = z.object({
  name: z.string().min(3, "Category name must be at least 3 characters"),
  icon: z.string().optional(),
});

export const createSubCategorySchema = z.object({
  name: z.string().min(3, "Sub-category name must be at least 3 characters"),
  categoryId: z.string().min(1, "Category ID is required"),
});

export const createProductSchema = z.object({
  name: z.string().min(3, "Product name must be at least 3 characters"),
  mrp: z.string().min(1, "MRP is required"),
  discount: z.string().min(1, "Discount is required"),
  tax: z.string().min(1, "Tax is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.string().min(1, "Category ID is required"),
  subCategory: z.string().min(1, "Sub-category ID is required"),
});
