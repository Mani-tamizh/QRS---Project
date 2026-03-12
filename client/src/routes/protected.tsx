import React from 'react';
import { Navigate, Outlet } from '@tanstack/react-router';
import { useAuthStore } from '../store/auth.store';
const ProtectedRoute: React.FC = () => {
    const isAuthenticated = useAuthStore((state)=>state.isAuthenticated)
    if(!isAuthenticated){
        return <Navigate to='/auth/login'/>
    }
    return <Outlet/>;
};

export default ProtectedRoute;