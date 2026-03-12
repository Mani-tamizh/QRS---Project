import { Request, Response, NextFunction } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "./product.service";

export const createProductController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const product = await createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const getProductsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const products = await getProducts(req.query);
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getProductByid = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const product = await getProductById(req.params.id);
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

export const updateproduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const product = await updateProduct(req.params.id, req.body);
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

export const deleteproduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await deleteProduct(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
