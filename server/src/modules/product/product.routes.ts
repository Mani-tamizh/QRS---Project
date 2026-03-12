import { Router } from "express";
import {
  createProductController,
  getProductsController,
  getProductByid,
  updateproduct,
  deleteproduct,
} from "./product.controller";

import { adminOnly } from "../../middleware/role.middleware";
import { protect } from "../../middleware/auth.middleware";

const router = Router();

// CREATE PRODUCT (Admin only)
router.post("/", protect, adminOnly, createProductController);

// UPDATE PRODUCT
router.put("/:id", protect, adminOnly, updateproduct);

// DELETE PRODUCT
router.delete("/:id", protect, adminOnly, deleteproduct);

// GET ALL PRODUCTS
router.get("/", getProductsController);

// GET SINGLE PRODUCT
router.get("/:id", getProductByid);

export default router;