import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function ProtectedRoute({ children }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">
        <p className="text-xl">Cargando...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-3xl font-bold text-danger mb-4">⛔ Acceso Denegado</h1>
        <p className="text-gray-600 mb-6">Esta sección es solo para administradores.</p>
        <a href="/pos" className="text-primary font-bold hover:underline">
          Volver al Punto de Venta
        </a>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
