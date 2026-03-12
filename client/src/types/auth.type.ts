export type User = {
    id:string;
    name: string;
    email:string;
}

export type AuthState = {
    user: User | null;
    token: string |null;
    isAuthenticated: boolean;

    login: (token:string, user:User)=>void;
    logout:()=>void;
    setToken:(token:string)=>void;
}