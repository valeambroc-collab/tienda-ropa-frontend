// Página: Gestión de Proveedores
import React, { useState, useEffect } from 'react';
import { vendorAPI } from '../services/api';

function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    phone: '',
    email: '',
    category: 'Hombre',
  });

  // Cargar proveedores al montar
  useEffect(() => {
    loadVendors();
  }, []);

  const loadVendors = async () => {
    setLoading(true);
    try {
      const response = await vendorAPI.getAll();
      setVendors(response.data);
    } catch (error) {
      console.error('Error cargando proveedores:', error);
      alert('Error al cargar proveedores');
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await vendorAPI.update(editingId, formData);
        alert('Proveedor actualizado');
      } else {
        await vendorAPI.create(formData);
        alert('Proveedor creado');
      }
      setFormData({
        companyName: '',
        contactName: '',
        phone: '',
        email: '',
        category: 'Hombre',
      });
      setShowModal(false);
      setEditingId(null);
      loadVendors();
    } catch (error) {
      console.error('Error guardando proveedor:', error);
      alert('Error al guardar el proveedor');
    }
  };

  const handleEdit = (vendor) => {
    setFormData(vendor);
    setEditingId(vendor.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Confirmar eliminación?')) {
      try {
        await vendorAPI.delete(id);
        alert('Proveedor eliminado');
        loadVendors();
      } catch (error) {
        console.error('Error eliminando proveedor:', error);
        alert('Error al eliminar el proveedor');
      }
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-primary">🤝 Gestión de Proveedores</h1>
          <button
            onClick={() => {
              setFormData({
                companyName: '',
                contactName: '',
                phone: '',
                email: '',
                category: 'Hombre',
              });
              setEditingId(null);
              setShowModal(true);
            }}
            className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition"
          >
            + Nuevo Proveedor
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-600">Cargando...</p>
        ) : (
          <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Empresa</th>
                  <th className="px-6 py-3 text-left">Contacto</th>
                  <th className="px-6 py-3 text-left">Teléfono</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Categoría</th>
                  <th className="px-6 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((vendor) => (
                  <tr key={vendor.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-3 font-semibold">{vendor.companyName}</td>
                    <td className="px-6 py-3">{vendor.contactName}</td>
                    <td className="px-6 py-3">{vendor.phone}</td>
                    <td className="px-6 py-3">{vendor.email}</td>
                    <td className="px-6 py-3">{vendor.category}</td>
                    <td className="px-6 py-3 text-center flex gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(vendor)}
                        className="bg-secondary text-white px-3 py-1 rounded hover:bg-indigo-700 transition text-sm"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(vendor.id)}
                        className="bg-danger text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
              <h2 className="text-2xl font-bold mb-4">
                {editingId ? 'Editar Proveedor' : 'Nuevo Proveedor'}
              </h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="companyName"
                  placeholder="Nombre de la Empresa"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  required
                  className="col-span-2 border rounded px-3 py-2"
                />
                <input
                  type="text"
                  name="contactName"
                  placeholder="Nombre del Contacto"
                  value={formData.contactName}
                  onChange={handleInputChange}
                  required
                  className="border rounded px-3 py-2"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Teléfono"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="border rounded px-3 py-2"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="col-span-2 border rounded px-3 py-2"
                />
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="col-span-2 border rounded px-3 py-2"
                >
                  <option>Hombre</option>
                  <option>Mujer</option>
                  <option>Accesorios</option>
                  <option>General</option>
                </select>
                <div className="col-span-2 flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-accent text-white px-4 py-2 rounded hover:bg-pink-600 transition"
                  >
                    Guardar
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default VendorsPage;
