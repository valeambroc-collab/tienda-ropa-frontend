// Página: Checkout / Formulario de Envío
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { salesAPI } from '../services/api';

function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, total } = location.state || { cart: [], total: 0 };

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    municipality: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Validar formulario
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Nombre completo es requerido';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Número de teléfono es requerido';
    } else if (!/^[0-9]{8,}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Teléfono debe tener al menos 8 dígitos';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Dirección de envío es requerida';
    }

    if (!formData.municipality.trim()) {
      newErrors.municipality = 'Municipio/Departamento es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar cambios en el formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Limpiar error del campo cuando empieza a escribir
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Procesar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // 1. Limpiamos y preparamos el carrito para que el backend lo entienda en cualquier formato
      const itemsFormateados = cart.map(item => ({
        id: item.productId,
        id_producto: item.productId,
        productId: item.productId,
        quantity: item.quantity || 1,
        cantidad: item.quantity || 1,
        precio: item.product?.salePrice || 0,
        price: item.product?.salePrice || 0
      }));

      console.log('📤 Items formateados:', itemsFormateados);

      // 2. Armamos el paquete de datos duplicando los nombres clave para asegurar el tiro
      const datosPedido = {
        customerName: formData.fullName || "Cliente Regular",
        customerPhone: formData.phone,
        phone: formData.phone,
        shippingAddress: formData.address,
        address: formData.address,
        municipality: formData.municipality,
        department: formData.municipality,
        notes: formData.notes || '',
        total: parseFloat(total) || 0,
        
        // Mandamos el carrito en todas las variantes posibles que pueda pedir el backend
        products: itemsFormateados,
        items: itemsFormateados,
        cartItems: itemsFormateados,
        details: itemsFormateados
      };

      console.log('📤 Datos del pedido:', datosPedido);

      const response = await fetch('http://localhost:5000/api/sales', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
        },
        body: JSON.stringify(datosPedido)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || 'Error en el servidor');
      }

      alert(`✓ ¡Pedido confirmado!\nTotal: Q${total}\nGracias por su compra`);
      navigate('/pos');
    } catch (error) {
      console.error('❌ Error procesando pedido:', error);
      alert('Error al confirmar el pedido: ' + error.message);
    }
    setLoading(false);
  };

  // Redirigir si no hay carrito
  if (!cart || cart.length === 0) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-2xl mx-auto text-center py-12">
          <h1 className="text-2xl font-bold text-gray-700 mb-4">Carrito vacío</h1>
          <p className="text-gray-600 mb-6">No hay productos para procesar</p>
          <button
            onClick={() => navigate('/pos')}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            ← Volver al POS
          </button>
        </div>
      </div>
    );
  }

  // Calcular resumen de items
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/pos')}
            className="text-accent hover:text-pink-400 transition mb-4 flex items-center gap-2"
          >
            ← Volver al Carrito
          </button>
          <h1 className="text-4xl font-bold text-white mb-2">
            💳 Completar Pedido
          </h1>
          <p className="text-gray-300">Ingresa tus datos de entrega</p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Formulario */}
          <div className="col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nombre Completo */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  👤 Nombre Completo *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Ej: Juan Pérez García"
                  className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 border-2 transition focus:outline-none ${
                    errors.fullName ? 'border-danger' : 'border-gray-600 focus:border-accent'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-danger text-sm mt-1">⚠️ {errors.fullName}</p>
                )}
              </div>

              {/* Teléfono */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  📱 Número de Teléfono *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Ej: 70123456 o +502 7012-3456"
                  className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 border-2 transition focus:outline-none ${
                    errors.phone ? 'border-danger' : 'border-gray-600 focus:border-accent'
                  }`}
                />
                {errors.phone && (
                  <p className="text-danger text-sm mt-1">⚠️ {errors.phone}</p>
                )}
              </div>

              {/* Dirección */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  📍 Dirección de Envío Completa *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Ej: Calle Principal #123, Casa Roja, Zona 3"
                  rows="3"
                  className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 border-2 transition focus:outline-none resize-none ${
                    errors.address ? 'border-danger' : 'border-gray-600 focus:border-accent'
                  }`}
                />
                {errors.address && (
                  <p className="text-danger text-sm mt-1">⚠️ {errors.address}</p>
                )}
              </div>

              {/* Municipio / Departamento */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  🏛️ Municipio / Departamento *
                </label>
                <input
                  type="text"
                  name="municipality"
                  value={formData.municipality}
                  onChange={handleChange}
                  placeholder="Ej: Guatemala, Guatemala"
                  className={`w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 border-2 transition focus:outline-none ${
                    errors.municipality ? 'border-danger' : 'border-gray-600 focus:border-accent'
                  }`}
                />
                {errors.municipality && (
                  <p className="text-danger text-sm mt-1">⚠️ {errors.municipality}</p>
                )}
              </div>

              {/* Notas Adicionales */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  📝 Notas Adicionales (Opcional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Ej: Dejar en la garita, no tocar timbre..."
                  rows="2"
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 border-2 border-gray-600 transition focus:outline-none focus:border-accent resize-none"
                />
              </div>

              {/* Botón Enviar */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-lg font-bold text-lg transition transform hover:scale-105 active:scale-95 ${
                  loading
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-accent via-pink-500 to-accent text-white hover:shadow-lg hover:shadow-pink-500/50'
                }`}
              >
                {loading ? '⏳ Procesando...' : '✓ Confirmar y Enviar Pedido'}
              </button>
            </form>
          </div>

          {/* Resumen de Orden */}
          <div className="col-span-1">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 sticky top-6">
              <h2 className="text-xl font-bold text-white mb-6">📦 Resumen</h2>

              {/* Items */}
              <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
                {cart.map((item) => (
                  <div
                    key={item.productId}
                    className="flex justify-between text-sm text-gray-300 pb-2 border-b border-gray-700"
                  >
                    <div>
                      <p className="font-semibold text-white">{item.product.name}</p>
                      <p className="text-gray-400">x{item.quantity}</p>
                    </div>
                    <p className="font-bold text-accent">
                      Q{(parseFloat(item.product.salePrice) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totales */}
              <div className="bg-gray-700 rounded-lg p-4 mb-4">
                <div className="flex justify-between text-gray-300 mb-2">
                  <span>Productos ({totalItems}):</span>
                  <span>Q{total}</span>
                </div>
                <div className="flex justify-between text-gray-300 mb-3">
                  <span>Envío:</span>
                  <span>Gratuito</span>
                </div>
                <div className="border-t border-gray-600 pt-3 flex justify-between text-white font-bold text-lg">
                  <span>Total:</span>
                  <span className="text-accent text-2xl">Q{total}</span>
                </div>
              </div>

              {/* Información de seguridad */}
              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-3 text-sm text-blue-100">
                <p className="font-semibold mb-1">🔒 Información Segura</p>
                <p className="text-xs">Tu información se guarda de forma segura en nuestros servidores.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
