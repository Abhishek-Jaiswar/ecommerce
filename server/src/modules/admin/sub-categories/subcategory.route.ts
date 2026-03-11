import express, { Router } from "express";
import {
  authorizeRoles,
  isAuthenticated,
} from "../../../middlewares/isAuthenticated";
import { createSubCategory, deleteSubCategory, getSubCategories, getSubCategoryById, updateSubCategory } from "./subcategory.controller";
import { getCategoryBySubCategoryId } from "../categories/category.controller";

const router: Router = express.Router();

router.post(
  "/create",
  isAuthenticated,
  authorizeRoles(["admin"]),
  createSubCategory,
);
router.get("/get-sub-category", getSubCategories);
router.get("/get-sub-category/:id", getSubCategoryById);
router.get("/get-sub-category-by-category/:id", getCategoryBySubCategoryId);
router.patch(
  "/update-sub-category/:id",
  isAuthenticated,
  authorizeRoles(["admin"]),
  updateSubCategory,
);
router.delete(
  "/delete-sub-category/:id",
  isAuthenticated,
  authorizeRoles(["admin"]),
  deleteSubCategory
);

export default router;
