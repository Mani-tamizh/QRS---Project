import { api } from "../api";

export const loginApi = async(email:string, password:string)=>{
    const res = await api.post("/auth/login",{email, password});

    return res.data
}
export const registerApi = async(name:string,email:string, password:string)=>{
    const res = await api.post("/auth/register",{email, password, name});

    return res.data
}