import {Request, Response, NextFunction} from 'express';
import { registerUser,loginUser } from './auth.service';
import { registerSchema, loginSchema } from './auth.validation';
import { AuthRequest } from '../../middleware/auth.middleware';
export const register = async(req:Request, res:Response, next:NextFunction)=>{
    try {
        const data = registerSchema.parse(req.body);

        const user = await registerUser(data.name, data.email, data.password);

        res.status(201).json({message:"User registered",user});
    } catch (error) {
        next(error)
    }
}

export const login = async(req:Request, res:Response, next:NextFunction)=>{
    try {
        const data = loginSchema.parse(req.body);

        const result = await loginUser(data.email, data.password);

        res.json(result)
    } catch (error) {
        next(error)
    }
}

export const getMe = async (req: AuthRequest, res: Response) => {
    try {
      res.status(200).json(req.user);
      console.log("res", req.user)
    } catch (error) {
      res.status(500).json({
        message: "Failed to get user",
      });
    }
  };