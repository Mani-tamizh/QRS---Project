import mongoose from "mongoose";

export const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("Mongodb Connected");
    } catch (error) {
        console.error("Mongodb connection failed",error);
        process.exit(1);
    }
}