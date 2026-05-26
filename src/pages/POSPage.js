// Página: Punto de Venta (POS)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI, salesAPI } from '../services/api';

function POSPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  // Cargar productos disponibles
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

  // Agregar producto al carrito
  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.productId === product.id);
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        setCart(
          cart.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        );
      } else {
        alert('Stock insuficiente');
      }
    } else {
      setCart([...cart, { productId: product.id, quantity: 1, product }]);
    }
  };

  // Remover del carrito
  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.productId !== productId));
  };

  // Actualizar cantidad
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      const product = products.find((p) => p.id === productId);
      if (quantity <= product.stock) {
        setCart(
          cart.map((item) =>
            item.productId === productId
              ? { ...item, quantity }
              : item
          )
        );
      } else {
        alert('Stock insuficiente');
      }
    }
  };

  // Calcular total
  const total = cart.reduce(
    (sum, item) => sum + parseFloat(item.product.salePrice) * item.quantity,
    0
  ).toFixed(2);

  // Proceder al checkout
  const proceedToCheckout = () => {
    if (cart.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    // Calcular total
    const cartTotal = cart.reduce(
      (sum, item) => sum + parseFloat(item.product.salePrice) * item.quantity,
      0
    ).toFixed(2);

    // Navegar a checkout pasando el carrito y el total
    navigate('/checkout', {
      state: {
        cart: cart,
        total: cartTotal,
      },
    });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-primary mb-6">🛒 Punto de Venta (POS)</h1>

        <div className="grid grid-cols-3 gap-6">
          {/* Catálogo de productos */}
          <div className="col-span-2">
            <h2 className="text-xl font-bold mb-4">Productos Disponibles</h2>
            {loading ? (
              <p className="text-center text-gray-600">Cargando...</p>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {products.filter((p) => p.stock > 0).map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition"
                  >
                    {product.imageUrl && (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-40 object-cover rounded mb-2"
                      />
                    )}
                    <h3 className="font-bold text-primary">{product.name}</h3>
                    <p className="text-sm text-gray-600">
                      {product.size} - {product.color}
                    </p>
                    <p className="text-lg font-bold text-accent my-2">
                      Q{product.salePrice}
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      Stock: {product.stock}
                    </p>
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-accent text-white py-2 rounded hover:bg-pink-600 transition"
                    >
                      + Agregar
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Carrito */}
          <div className="bg-white rounded-lg shadow-lg p-4 h-fit sticky top-6">
            <h2 className="text-xl font-bold mb-4 border-b pb-2">Carrito</h2>

            {cart.length === 0 ? (
              <p className="text-center text-gray-600 py-8">Carrito vacío</p>
            ) : (
              <>
                <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                  {cart.map((item) => (
                    <div
                      key={item.productId}
                      className="bg-gray-50 p-3 rounded border"
                    >
                      <p className="font-bold text-sm">{item.product.name}</p>
                      <div className="flex items-center justify-between mt-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          className="bg-gray-300 px-2 py-1 rounded hover:bg-gray-400"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              item.productId,
                              parseInt(e.target.value) || 1
                            )
                          }
                          className="w-12 text-center border rounded"
                        />
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          className="bg-gray-300 px-2 py-1 rounded hover:bg-gray-400"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-right font-bold text-accent mt-2">
                        Q{(parseFloat(item.product.salePrice) * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="w-full mt-2 text-sm bg-danger text-white py-1 rounded hover:bg-red-600"
                      >
                        Remover
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold mb-4">
                    <span>Total:</span>
                    <span className="text-accent">Q{total}</span>
                  </div>
                  <button
                    onClick={proceedToCheckout}
                    className="w-full bg-success text-white py-3 rounded-lg font-bold hover:bg-green-700 transition"
                  >
                    ✓ Proceder al Pago
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default POSPage;
