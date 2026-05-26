// Página: Dashboard (Alertas de Stock y Reportes)
import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/api';

function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [salesReport, setSalesReport] = useState(null);
  const [loading, setLoading] = useState(false);

  // Cargar datos del dashboard
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, lowStockRes, reportRes] = await Promise.all([
        dashboardAPI.getStats(),
        dashboardAPI.getLowStock(),
        dashboardAPI.getSalesReport(),
      ]);

      setStats(statsRes.data);
      setLowStockProducts(lowStockRes.data);
      setSalesReport(reportRes.data);
    } catch (error) {
      console.error('Error cargando dashboard:', error);
      alert('Error al cargar datos del dashboard');
    }
    setLoading(false);
  };

  if (loading) return <div className="p-6 text-center text-gray-600">Cargando...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-primary mb-6">📊 Dashboard</h1>

        {/* Estadísticas Generales */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <p className="text-gray-600 text-sm">Total de Productos</p>
              <p className="text-3xl font-bold text-primary">{stats.totalProducts}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <p className="text-gray-600 text-sm">Stock Total</p>
              <p className="text-3xl font-bold text-secondary">{stats.totalStock}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <p className="text-gray-600 text-sm">Stock Bajo ⚠️</p>
              <p className="text-3xl font-bold text-warning">{stats.lowStockCount}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <p className="text-gray-600 text-sm">Total de Ventas</p>
              <p className="text-3xl font-bold text-success">{stats.totalSales}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 text-center">
              <p className="text-gray-600 text-sm">Ingresos Totales</p>
              <p className="text-3xl font-bold text-accent">
                Q{parseFloat(stats.totalRevenue || 0).toFixed(2)}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Alertas de Stock Bajo */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              🚨 Productos con Stock Bajo
            </h2>
            {lowStockProducts.length === 0 ? (
              <p className="text-center text-gray-600 py-8">✓ Todo el stock está en niveles normales</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {lowStockProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 rounded-lg flex justify-between items-center ${
                      product.stock === 0
                        ? 'bg-danger bg-opacity-20 border-2 border-danger'
                        : 'bg-warning bg-opacity-20 border-2 border-warning'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-primary">{product.name}</p>
                      <p className="text-sm text-gray-600">
                        {product.category} - {product.size} - {product.color}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${product.stock === 0 ? 'text-danger' : 'text-warning'}`}>
                        {product.stock}
                      </p>
                      <p className="text-xs text-gray-600">unidades</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reporte de Ventas */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              💰 Reporte de Ventas
            </h2>
            {salesReport && (
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <p className="text-gray-600">Resumen General</p>
                  <div className="grid grid-cols-3 gap-2 mt-2 text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">
                        {salesReport.summary.totalSales}
                      </p>
                      <p className="text-xs text-gray-600">Ventas</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-accent">
                        Q{parseFloat(salesReport.summary.totalRevenue || 0).toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-600">Ingresos</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-secondary">
                        {salesReport.summary.totalItemsSold}
                      </p>
                      <p className="text-xs text-gray-600">Items</p>
                    </div>
                  </div>
                </div>

                {/* Productos Más Vendidos */}
                <div>
                  <p className="text-sm font-bold text-primary mb-2">Top 5 Productos Más Vendidos</p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {salesReport.topSellingProducts.slice(0, 5).map((item, idx) => (
                      <div key={idx} className="bg-gray-50 p-2 rounded text-sm">
                        <p className="font-bold">{item.product?.name || 'Producto'}</p>
                        <div className="flex justify-between text-gray-600 text-xs">
                          <span>{item.totalQuantitySold} unidades</span>
                          <span>Q{parseFloat(item.totalRevenue || 0).toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Últimas 7 días */}
                <div>
                  <p className="text-sm font-bold text-primary mb-2">Ventas Últimos 7 Días</p>
                  <div className="space-y-1 max-h-32 overflow-y-auto">
                    {salesReport.salesByDay.map((day, idx) => (
                      <div key={idx} className="flex justify-between text-xs bg-gray-50 p-2 rounded">
                        <span>{new Date(day.date).toLocaleDateString()}</span>
                        <span>{day.count} ventas</span>
                        <span className="font-bold">Q{parseFloat(day.revenue || 0).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
