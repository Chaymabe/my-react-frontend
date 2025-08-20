import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Products from './pages/Products';
import AboutPage from './pages/AboutPage';
import LoginForm from './Components/Login/LoginForm';
import Home from './pages/Home';  
import './App.css';

type AppProps = {};

const App: React.FC<AppProps> = () => {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<LoginForm isSignup={true} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
