import express from "express";
import cors from 'cors';
import { errorHandler } from "./middleware/error.middleware";
import authRoutes from '../src/modules/auth/auth.routes';
import productRoutes from './modules/product/product.routes'
const app = express();

app.use(cors());

app.use(express.json());
app.use(errorHandler)

//for authentication
app.use('/auth',authRoutes);
app.use("/product", productRoutes);
app.get("/",(req, res)=>{
    res.json({message:"Server is running"})
})

export default app;