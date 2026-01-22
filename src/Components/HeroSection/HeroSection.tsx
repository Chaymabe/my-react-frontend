// src/Components/HeroSection/HeroSection.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppRouter } from '../../config/constants/route.constants'; 
import './HeroSection.css';

const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>{t("hero.title")}</h1>
        <p>{t("hero.subtitle")}</p>
        <div className="hero-buttons">
          <button 
            className="btn-primary"
            onClick={() => navigate(AppRouter.AppRoute.Products)} 
          >
            {t("hero.exploreButton")}
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate(AppRouter.AppRoute.login)}
          >
            {t("hero.loginButton")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
