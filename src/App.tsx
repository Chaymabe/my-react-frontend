import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Products from './pages/Products';
import AboutPage from './pages/AboutPage';
import LoginForm from './Components/Login/LoginForm';
import Home from './pages/Home';
import AdminProducts from './Components/Admin/AdminProducts/AdminProducts';
import Dashboard from './Components/Admin/Dashboard/Dashboard';
import ProtectedRoute from './Components/Admin/ProtectedRoute/ProtectedRoute';
import { ProductsProvider } from './pages/ProductsContext'; 

import './App.css';

const App: React.FC = () => {
  // Récupérer l'utilisateur depuis localStorage
  const user = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")!) : null;
  const userRole = user?.role || "";

  return (
    <ProductsProvider>
      <Router>
        <div className="App">
          {/* Passer le rôle à la Navbar pour gérer les notifications */}
          <Navbar userRole={userRole} />
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/signup" element={<LoginForm isSignup={true} />} />

            {/* Routes protégées pour l'administration */}
            <Route 
              path="/admin/products" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminProducts />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />

            {/* Route pour les utilisateurs non autorisés */}
            <Route path="/unauthorized" element={
              <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Accès non autorisé</h2>
                <p>Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
              </div>
            } />
          </Routes>
        </div>
      </Router>
    </ProductsProvider>
  );
};

export default App;
