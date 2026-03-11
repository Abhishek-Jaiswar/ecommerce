import express, { Router } from "express";
import { upload } from "../../../middlewares/multer.middleware";
import {
  authorizeRoles,
  isAuthenticated,
} from "../../../middlewares/isAuthenticated";
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "./product.controller";

const router: Router = express.Router();

router.post(
  "/create",
  isAuthenticated,
  authorizeRoles(["admin"]),
  upload.single("image"),
  createProduct,
);
router.get("/get-product", getProducts);
router.get("/get-product/:id", getProductById);
router.patch(
  "/update-product/:id",
  isAuthenticated,
  authorizeRoles(["admin"]),
  upload.single("image"),
  updateProduct,
);
router.delete(
  "/delete-product/:id",
  isAuthenticated,
  authorizeRoles(["admin"]),
  deleteProduct,
);

export default router;
