function AppContent() {
  // --- BYPASS: Simulamos que siempre estamos autenticados ---
  const isAuthenticated = true; 
  const loading = false;

  return (
    <div className="App">
      <Navbar /> {/* Mostramos la Navbar siempre */}
      <Routes>
        {/* Ahora estas rutas funcionarán sin pedir login */}
        <Route path="/login" element={<Navigate to="/pos" />} />
        <Route path="/pos" element={<POSPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/vendors" element={<VendorsPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        
        {/* Ruta por defecto te lleva a la tienda */}
        <Route path="/" element={<Navigate to="/pos" />} />
      </Routes>
    </div>
  );
}
