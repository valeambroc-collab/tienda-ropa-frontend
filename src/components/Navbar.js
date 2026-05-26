// Componente: Barra de Navegación
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/pos" className="flex items-center space-x-2 text-xl font-bold tracking-wide hover:opacity-80 transition">
            {/* Logotipo de la tienda */}
            <span className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">Vibe</span>
            <span className="text-[#e11d48] dark:text-pink-500 font-extrabold">by Ale</span>
          </Link>
          
          <div className="flex gap-6 items-center">
            {/* POS - disponible para todos */}
            <Link to="/pos" className="hover:text-accent transition">
              🛒 POS
            </Link>

            {/* Opciones de admin */}
            {isAdmin && (
              <>
                <Link to="/orders" className="hover:text-accent transition">
                  📋 Pedidos
                </Link>
                <Link to="/admin" className="hover:text-accent transition">
                  👥 Usuarios
                </Link>
                <Link to="/inventory" className="hover:text-accent transition">
                  📦 Inventario
                </Link>
              </>
            )}

            {/* Información del usuario y logout */}
            <div className="flex items-center gap-4 ml-6 pl-6 border-l border-accent">
              <div className="text-right text-sm">
                <p className="font-bold">{user?.name}</p>
                <p className="text-xs opacity-75">
                  {isAdmin ? '👑 Administrador' : '👤 Cliente'}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="bg-accent text-primary px-4 py-2 rounded-lg hover:bg-pink-400 transition font-bold text-sm"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
