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
  { id: 1, nameKey: "products.names.modern", price: 120, image: product1 },
  { id: 2, nameKey: "products.names.lamp", price: 80, image: product2 },
  { id: 3, nameKey: "products.names.wallSconce", price: 60, image: product3 },
  { id: 4, nameKey: "products.names.solarPathLights", price: 150, image: product4 },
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
            <img src={prod.image} alt={t(prod.nameKey)} />
            <h3>{t(prod.nameKey)}</h3>
            <p className="price">{prod.price} dt</p>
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
