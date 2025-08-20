// src/Components/BestSellers/BestSellers.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './BestSellers.css';
import product1 from '../../assets/article1.png';
import product2 from '../../assets/article2.jpg';
import product3 from '../../assets/article3.jpg';
import product4 from '../../assets/article4.jpg';
import { AppRouter } from '../../config/constants/route.constants';

const products = [
  { id: 1, name: "Modern", price: "120dt", image: product1 },
  { id: 2, name: "Lamp", price: "80dt", image: product2 },
  { id: 3, name: "Applique Murale", price: "60dt", image: product3 },
  { id: 4, name: "Solar powred path lights", price: "150dt", image: product4 },
];

const BestSellers: React.FC = () => {
  const navigate = useNavigate(); 
  const { t } = useTranslation();

  const handleAddToCart = (product: typeof products[0]) => {
    console.log("Produit ajouté :", product);
    navigate(AppRouter.AppRoute.login); 
  };

  return (
    <section className="best-sellers">
      <h2>{t("bestsellers.title")}</h2>
      <div className="products-grid">
        {products.map(prod => (
          <div className="product-card" key={prod.id}>
            <img src={prod.image} alt={prod.name} />
            <h3>{prod.name}</h3>
            <p className="price">{prod.price}</p>
            <button 
              className="add-cart" 
              onClick={() => handleAddToCart(prod)}
            >
              {t("bestsellers.addToCart")}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSellers;
