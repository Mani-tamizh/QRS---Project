import e from "express";
import { Product } from "./product.model";

export const createProduct = async(data:any)=>{
    return await Product.create(data);
}

export const getProducts = async (queryParams: any) => {
    const { search, category, sort } = queryParams;
  
    let query: any = {};
  
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
  
    if (category && category !== "all") {
      query.category = category;
    }
  
    let sortOption: any = {};
  
    switch (sort) {
      case "price-asc":
        sortOption.price = 1;
        break;
  
      case "price-desc":
        sortOption.price = -1;
        break;
  
      case "name-asc":
        sortOption.name = 1;
        break;
  
      case "rating":
        sortOption.rating = -1;
        break;
  
      default:
        sortOption.createdAt = -1;
    }
  
    const products = await Product.find(query).sort(sortOption);
  
    return products;
  };

export const getProductById = async (id: string) => {
    const product = await Product.findById(id);
  
    if (!product) {
      throw new Error("Product not found");
    }
  
    return product;
  };

  export const updateProduct = async (id: string, data: any) => {
    const product = await Product.findByIdAndUpdate(
      id,
      data,
      { new: true, runValidators: true }
    );
  
    if (!product) {
      throw new Error("Product not found");
    }
  
    return product;
  };
  
  export const deleteProduct = async (id: string) => {
    const product = await Product.findByIdAndDelete(id);
  
    if (!product) {
      throw new Error("Product not found");
    }
  
    return { message: "Product deleted successfully" };
  };