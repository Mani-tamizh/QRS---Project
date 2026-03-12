import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthState } from "../types/auth.type";

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            login: (token: string, user: any) =>
                set({
                    token,
                    user,
                    isAuthenticated: true,
                }),
            setToken: (token: string) => set({ token }),
            
            logout: () =>
                set({
                    token: null,
                    user: null,
                    isAuthenticated: false,
                })
        }) as AuthState,
        {
            name: "auth-storage",
        }
    )
)
