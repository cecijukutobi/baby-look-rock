import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { ToastContainer } from 'react-toastify';
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { ProductProvider } from './context/ProductContext.jsx';

import CustomNavbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/layout/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import CartPage from './pages/CartPage';
import ProductAdmin from './pages/admin/ProductAdmin';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <div className="d-flex flex-column min-vh-100">
            <ToastContainer theme="colored" position="bottom-right" autoClose={3000} />
            <CustomNavbar />
            <main className="flex-grow-1 py-4">
              <Container>
                <Routes>
                  {/* Rutas Públicas */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/login" element={<LoginPage />} />
                  
                  {/* Rutas Protegidas */}
                  <Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
                  <Route path="/admin" element={<ProtectedRoute><ProductAdmin /></ProtectedRoute>} />

                  {/* Ruta para todo lo demás */}
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Container>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;