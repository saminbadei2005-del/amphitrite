/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';
import { FishPage } from './pages/FishPage';
import { FishDetailPage } from './pages/FishDetailPage';
import { BlogPage } from './pages/BlogPage';
import { AquariumPage } from './pages/AquariumPage';
import { RescuePage } from './pages/RescuePage';
import { IranFishPage } from './pages/IranFishPage';
import { AboutPage } from './pages/AboutPage';
import { RegisterPage } from './pages/RegisterPage';
import { ProfilePage } from './pages/ProfilePage';
import { CartPage } from './pages/CartPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CartProvider>
          <HashRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/fish" element={<FishPage />} />
              <Route path="/fish/:id" element={<FishDetailPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/aquarium" element={<AquariumPage />} />
              <Route path="/product/:id" element={<AquariumPage />} />
              <Route path="/rescue" element={<RescuePage />} />
              <Route path="/iran-fish" element={<IranFishPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </HashRouter>
        </CartProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
