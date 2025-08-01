import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        // Redirige al login, pero guarda la ubicación a la que intentaban ir
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};
export default ProtectedRoute;