import express, { Router } from "express";
import { upload } from "../../../middlewares/multer.middleware";
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategoryBySubCategoryId,
  updateCategory,
} from "./category.controller";
import {
  authorizeRoles,
  isAuthenticated,
} from "../../../middlewares/isAuthenticated";

const router: Router = express.Router();

router.post(
  "/create",
  isAuthenticated,
  authorizeRoles(["admin"]),
  upload.single("icon"),
  createCategory,
);
router.get("/get-category", getCategories);
router.get("/get-category-by-subcategory/:id", getCategoryBySubCategoryId);
router.get("/get-category/:id", getCategoryBySubCategoryId);
router.patch(
  "/update-category/:id",
  isAuthenticated,
  authorizeRoles(["admin"]),
  upload.single("icon"),
  updateCategory,
);
router.delete(
  "/delete-category/:id",
  isAuthenticated,
  authorizeRoles(["admin"]),
  deleteCategory,
);

export default router;
