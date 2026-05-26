import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/admin/users`, {
        withCredentials: true,
      });
      setUsers(response.data);
    } catch (error) {
      console.error('Error:', error.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-cyan-400 border-r-4 border-pink-500"></div>
          <p className="mt-4 text-cyan-300 font-semibold">Cargando usuarios...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header con animación */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 mb-2">
            👥 Panel de Administración
          </h1>
          <p className="text-slate-400 text-lg">Gestión de usuarios del sistema</p>
        </div>

        {/* Stats Cards con animación */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 border border-cyan-500/30 rounded-lg p-6 backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 transform hover:-translate-y-1 animate-slide-up" style={{animationDelay: '0.1s'}}>
            <p className="text-cyan-300 text-sm font-semibold mb-1">Total de Usuarios</p>
            <p className="text-3xl font-bold text-cyan-400">{users.length}</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500/10 to-pink-600/5 border border-pink-500/30 rounded-lg p-6 backdrop-blur-sm hover:shadow-lg hover:shadow-pink-500/20 transition-all duration-300 transform hover:-translate-y-1 animate-slide-up" style={{animationDelay: '0.2s'}}>
            <p className="text-pink-300 text-sm font-semibold mb-1">Administradores</p>
            <p className="text-3xl font-bold text-pink-400">{users.filter(u => u.role === 'admin').length}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/30 rounded-lg p-6 backdrop-blur-sm hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-1 animate-slide-up" style={{animationDelay: '0.3s'}}>
            <p className="text-purple-300 text-sm font-semibold mb-1">Clientes</p>
            <p className="text-3xl font-bold text-purple-400">{users.filter(u => u.role === 'cliente').length}</p>
          </div>
        </div>

        {/* Tabla con animación */}
        <div className="overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/50 backdrop-blur-xl shadow-2xl animate-slide-up" style={{animationDelay: '0.4s'}}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-800/80 to-slate-800/50 border-b border-slate-700/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-cyan-400">Nombre</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-cyan-400">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-cyan-400">Rol</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-cyan-400">Fecha de Registro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-slate-400">
                      No hay usuarios registrados
                    </td>
                  </tr>
                ) : (
                  users.map((u, idx) => (
                    <tr
                      key={u.id}
                      className={`transition-all duration-300 hover:bg-slate-800/50 group cursor-pointer ${
                        idx % 2 === 0 ? 'bg-slate-900/30' : 'bg-slate-800/20'
                      }`}
                      style={{
                        animation: `slideInRow 0.5s ease-out ${0.45 + idx * 0.05}s both`
                      }}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-transform duration-300 group-hover:scale-110 ${
                            u.role === 'admin'
                              ? 'bg-gradient-to-br from-pink-500 to-purple-600'
                              : 'bg-gradient-to-br from-cyan-500 to-blue-600'
                          }`}>
                            {u.name.charAt(0)}
                          </div>
                          <span className="font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                            {u.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-300 font-mono text-sm">{u.email}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                            u.role === 'admin'
                              ? 'bg-pink-500/20 text-pink-300 border border-pink-500/50 group-hover:bg-pink-500/30 group-hover:border-pink-400'
                              : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 group-hover:bg-cyan-500/30 group-hover:border-cyan-400'
                          }`}
                        >
                          {u.role === 'admin' ? '👑 Admin' : '👤 Cliente'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-400 text-sm">
                        {new Date(u.createdAt).toLocaleString('es-ES')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideInRow {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-slide-up {
          animation: slideInUp 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
