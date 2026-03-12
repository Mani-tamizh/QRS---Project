import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
  description: string;
  image: string;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, require: true },
    price: { type: Number, require: true },
    description: { type: String },
    image: { type: String },
  },
  { timestamps: true },
);

export const Product = mongoose.model<IProduct>("Product", productSchema);
