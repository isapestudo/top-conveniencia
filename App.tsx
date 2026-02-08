
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { SettingsProvider } from './context/SettingsContext';
import { ProductProvider } from './context/ProductContext';
import { OrderProvider } from './context/OrderContext';

import Header from './components/Header';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import AdminDashboardPage from './pages/Admin/AdminDashboardPage';
import AdminProductsPage from './pages/Admin/AdminProductsPage';
import AdminOrdersPage from './pages/Admin/AdminOrdersPage';
import AdminLoyaltyPage from './pages/Admin/AdminLoyaltyPage';
import AdminReportsPage from './pages/Admin/AdminReportsPage';
import AdminSettingsPage from './pages/Admin/AdminSettingsPage';
import ContactPage from './pages/ContactPage';

const AdminRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  if (user?.role === 'admin') {
    return children;
  }
  return <Navigate to="/" replace />;
};

const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  if (user) {
    return children;
  }
  return <Navigate to="/login" replace />;
};


const App: React.FC = () => {
  return (
    <AuthProvider>
      <ProductProvider>
        <OrderProvider>
          <CartProvider>
            <SettingsProvider>
              <HashRouter>
                <ScrollToTop />
                <div className="flex flex-col min-h-screen">
                  <Header />
                  <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 mb-20 lg:mb-0">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/products" element={<ProductsPage />} />
                      <Route path="/product/:id" element={<ProductDetailPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      
                      <Route path="/checkout" element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
                      <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
                      
                      <Route path="/admin" element={<AdminRoute><AdminDashboardPage /></AdminRoute>} />
                      <Route path="/admin/products" element={<AdminRoute><AdminProductsPage /></AdminRoute>} />
                      <Route path="/admin/orders" element={<AdminRoute><AdminOrdersPage /></AdminRoute>} />
                      <Route path="/admin/loyalty" element={<AdminRoute><AdminLoyaltyPage /></AdminRoute>} />
                      <Route path="/admin/reports" element={<AdminRoute><AdminReportsPage /></AdminRoute>} />
                      <Route path="/admin/settings" element={<AdminRoute><AdminSettingsPage /></AdminRoute>} />

                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </main>
                  <Footer />
                  <MobileNav />
                </div>
              </HashRouter>
            </SettingsProvider>
          </CartProvider>
        </OrderProvider>
      </ProductProvider>
    </AuthProvider>
  );
};

export default App;
