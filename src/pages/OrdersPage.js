import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/sales', {
        withCredentials: true,
      });
      setOrders(response.data);
      setError('');
    } catch (err) {
      setError('Error al cargar pedidos: ' + err.message);
      console.error('Error cargando pedidos:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      completed: 'bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold',
      pending: 'bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold',
      cancelled: 'bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold',
    };
    const statusLabels = {
      completed: '✓ Completado',
      pending: '⏱ Pendiente',
      cancelled: '✕ Cancelado',
    };
    return (
      <span className={statusStyles[status]}>
        {statusLabels[status]}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const getInitials = (name) => {
    return name
      ? name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
      : '?';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
          <p className="mt-4 text-gray-600">Cargando pedidos...</p>
        </div>
      </div>
    );
  }

  const totalOrders = orders.length;
  const completedOrders = orders.filter((o) => o.status === 'completed').length;
  const totalRevenue = orders
    .filter((o) => o.status === 'completed')
    .reduce((sum, o) => sum + parseFloat(o.totalAmount || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <style>{`
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRow {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-up { animation: slideInUp 0.6s ease-out forwards; }
        .animate-slide-row { animation: slideInRow 0.5s ease-out forwards; }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-white mb-3 animate-slide-up">
            📋 Pedidos
          </h1>
          <p className="text-gray-300 text-lg animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Gestión y seguimiento de órdenes de venta
          </p>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-200 px-6 py-4 rounded-lg mb-8">
            {error}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Total Pedidos */}
          <div
            className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 rounded-2xl p-8 animate-slide-up hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:-translate-y-1"
            style={{ animationDelay: '0.1s' }}
          >
            <p className="text-gray-300 text-lg font-semibold mb-4">Total de Pedidos</p>
            <p className="text-5xl font-bold text-cyan-400">{totalOrders}</p>
          </div>

          {/* Completados */}
          <div
            className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-2xl p-8 animate-slide-up hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:-translate-y-1"
            style={{ animationDelay: '0.2s' }}
          >
            <p className="text-gray-300 text-lg font-semibold mb-4">Completados</p>
            <p className="text-5xl font-bold text-green-400">{completedOrders}</p>
          </div>

          {/* Ingresos Totales */}
          <div
            className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-2xl p-8 animate-slide-up hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 transform hover:-translate-y-1"
            style={{ animationDelay: '0.3s' }}
          >
            <p className="text-gray-300 text-lg font-semibold mb-4">Ingresos Totales</p>
            <p className="text-4xl font-bold text-pink-400">Q{totalRevenue.toFixed(2)}</p>
          </div>
        </div>

        {/* Tabla de Pedidos */}
        <div className="bg-slate-800/40 backdrop-blur border border-slate-700/50 rounded-2xl overflow-hidden animate-slide-up">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-800 to-slate-700 sticky top-0">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">#ID</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Cliente</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Teléfono</th>
                  <th className="px-6 py-4 text-right text-gray-300 font-semibold">Items</th>
                  <th className="px-6 py-4 text-right text-gray-300 font-semibold">Monto</th>
                  <th className="px-6 py-4 text-center text-gray-300 font-semibold">Estado</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Fecha</th>
                  <th className="px-6 py-4 text-center text-gray-300 font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-6 py-12 text-center text-gray-400">
                      No hay pedidos registrados
                    </td>
                  </tr>
                ) : (
                  orders.map((order, idx) => (
                    <tr
                      key={order.id}
                      className="border-t border-slate-700/50 hover:bg-slate-700/30 transition-colors duration-200 animate-slide-row"
                      style={{ animationDelay: `${0.05 + idx * 0.05}s` }}
                    >
                      <td className="px-6 py-4">
                        <span className="text-cyan-400 font-bold">#{order.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                              order.customer
                                ? 'bg-gradient-to-br from-cyan-500 to-blue-500'
                                : 'bg-gray-500'
                            }`}
                          >
                            {order.customer ? getInitials(order.customer.name) : order.customerName ? getInitials(order.customerName) : '?'}
                          </div>
                          <span className="text-gray-100 font-semibold">
                            {order.customer ? order.customer.name : order.customerName || 'Sin cliente'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {order.customerPhone || '-'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-gray-300 font-semibold">{order.itemsCount}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-pink-400 font-bold">Q{parseFloat(order.totalAmount).toFixed(2)}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {getStatusBadge(order.status)}
                      </td>
                      <td className="px-6 py-4 text-gray-400 text-sm">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300 px-4 py-2 rounded-lg text-sm font-semibold transition border border-cyan-500/30 hover:border-cyan-500"
                        >
                          👁 Ver Detalles
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal de Detalles del Pedido */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-4 flex justify-between items-center border-b border-slate-700">
              <h2 className="text-2xl font-bold text-white">📋 Detalles del Pedido #{selectedOrder.id}</h2>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Información del Cliente */}
              <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                <h3 className="text-lg font-bold text-cyan-400 mb-3">👤 Información del Cliente</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400 text-sm">Nombre</p>
                    <p className="text-white font-semibold">
                      {selectedOrder.customer?.name || selectedOrder.customerName || 'No disponible'}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Teléfono</p>
                    <p className="text-white font-semibold">{selectedOrder.customerPhone || '-'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white font-semibold">
                      {selectedOrder.customer?.email || '-'}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Municipio</p>
                    <p className="text-white font-semibold">{selectedOrder.municipality || '-'}</p>
                  </div>
                </div>
              </div>

              {/* Dirección de Envío */}
              <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                <h3 className="text-lg font-bold text-green-400 mb-2">📍 Dirección de Envío</h3>
                <p className="text-gray-200 whitespace-pre-wrap">{selectedOrder.shippingAddress || 'No disponible'}</p>
              </div>

              {/* Notas */}
              {selectedOrder.notes && (
                <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                  <h3 className="text-lg font-bold text-yellow-400 mb-2">📝 Notas</h3>
                  <p className="text-gray-200 whitespace-pre-wrap">{selectedOrder.notes}</p>
                </div>
              )}

              {/* Información del Pedido */}
              <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                <h3 className="text-lg font-bold text-pink-400 mb-3">💳 Información del Pedido</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400 text-sm">Estado</p>
                    <div>{getStatusBadge(selectedOrder.status)}</div>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Items</p>
                    <p className="text-white font-semibold">{selectedOrder.itemsCount}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Total</p>
                    <p className="text-pink-400 font-bold text-lg">Q{parseFloat(selectedOrder.totalAmount).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Fecha</p>
                    <p className="text-white font-semibold text-sm">{formatDate(selectedOrder.createdAt)}</p>
                  </div>
                </div>
              </div>

              {/* Botón Cerrar */}
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 text-white py-3 rounded-lg font-semibold transition"
              >
                ✕ Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;