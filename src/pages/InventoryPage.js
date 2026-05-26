// Página: Gestión de Inventario (CRUD de Productos)
import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';

function InventoryPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Hombre',
    size: 'M',
    color: '',
    costPrice: '',
    salePrice: '',
    stock: '',
    imageUrl: '',
  });

  // Cargar productos al montar
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const response = await productAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Error cargando productos:', error);
      alert('Error al cargar productos');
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
        await productAPI.update(editingId, formData);
        alert('Producto actualizado');
      } else {
        await productAPI.create(formData);
        alert('Producto creado');
      }
      setFormData({
        name: '',
        category: 'Hombre',
        size: 'M',
        color: '',
        costPrice: '',
        salePrice: '',
        stock: '',
        imageUrl: '',
      });
      setShowModal(false);
      setEditingId(null);
      loadProducts();
    } catch (error) {
      console.error('Error guardando producto:', error);
      alert('Error al guardar el producto');
    }
  };

  const handleEdit = (product) => {
    setFormData(product);
    setEditingId(product.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Confirmar eliminación?')) {
      try {
        await productAPI.delete(id);
        alert('Producto eliminado');
        loadProducts();
      } catch (error) {
        console.error('Error eliminando producto:', error);
        alert('Error al eliminar el producto');
      }
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-primary">📦 Gestión de Inventario</h1>
          <button
            onClick={() => {
              setFormData({
                name: '',
                category: 'Hombre',
                size: 'M',
                color: '',
                costPrice: '',
                salePrice: '',
                stock: '',
                imageUrl: '',
              });
              setEditingId(null);
              setShowModal(true);
            }}
            className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition"
          >
            + Nuevo Producto
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-600">Cargando...</p>
        ) : (
          <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Nombre</th>
                  <th className="px-6 py-3 text-left">Categoría</th>
                  <th className="px-6 py-3 text-left">Talla</th>
                  <th className="px-6 py-3 text-left">Color</th>
                  <th className="px-6 py-3 text-center">Precio Compra</th>
                  <th className="px-6 py-3 text-center">Precio Venta</th>
                  <th className="px-6 py-3 text-center">Stock</th>
                  <th className="px-6 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-3">{product.name}</td>
                    <td className="px-6 py-3">{product.category}</td>
                    <td className="px-6 py-3">{product.size}</td>
                    <td className="px-6 py-3">{product.color}</td>
                    <td className="px-6 py-3 text-center">Q{product.costPrice}</td>
                    <td className="px-6 py-3 text-center">Q{product.salePrice}</td>
                    <td className="px-6 py-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-white ${product.stock < 5 ? 'bg-danger' : 'bg-success'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-center flex gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(product)}
                        className="bg-secondary text-white px-3 py-1 rounded hover:bg-indigo-700 transition text-sm"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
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
                {editingId ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Nombre"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="col-span-2 border rounded px-3 py-2"
                />
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="border rounded px-3 py-2"
                >
                  <option>Hombre</option>
                  <option>Mujer</option>
                  <option>Accesorios</option>
                </select>
                <input
                  type="text"
                  name="size"
                  placeholder="Talla"
                  value={formData.size}
                  onChange={handleInputChange}
                  required
                  className="border rounded px-3 py-2"
                />
                <input
                  type="text"
                  name="color"
                  placeholder="Color"
                  value={formData.color}
                  onChange={handleInputChange}
                  required
                  className="border rounded px-3 py-2"
                />
                <input
                  type="number"
                  step="0.01"
                  name="costPrice"
                  placeholder="Precio de Compra"
                  value={formData.costPrice}
                  onChange={handleInputChange}
                  required
                  className="border rounded px-3 py-2"
                />
                <input
                  type="number"
                  step="0.01"
                  name="salePrice"
                  placeholder="Precio de Venta"
                  value={formData.salePrice}
                  onChange={handleInputChange}
                  required
                  className="border rounded px-3 py-2"
                />
                <input
                  type="number"
                  name="stock"
                  placeholder="Stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  required
                  className="border rounded px-3 py-2"
                />
                <input
                  type="text"
                  name="imageUrl"
                  placeholder="URL de Imagen"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  className="border rounded px-3 py-2"
                />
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

export default InventoryPage;
