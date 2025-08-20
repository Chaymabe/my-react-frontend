import React from 'react';
import { FiSearch } from 'react-icons/fi';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Navbar.css';
import LogoImage from '../../assets/logo.png';
import { NAV_LINKS } from './Navbar.constants';

const Navbar: React.FC = () => {
  const { t } = useTranslation();

  return (
    <nav className="navbar">
      <NavLink to="/" className="logo-container">
        <img 
          src={LogoImage} 
          alt={t('navbar.logoAlt')} 
          className="logo-image" 
        />
        <span className="brand-name">{t('navbar.brand')}</span>
      </NavLink>

      <ul className="nav-menu">
        {NAV_LINKS.map(({ to, label, end }) => (
          <li key={to.toString()}>
            <NavLink 
              to={to} 
              end={end} 
              className={({ isActive }) => 
                `nav-btn ${isActive ? 'active' : ''}`
              }
            >
              {t(`navbar.links.${label}`)}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="search-container">
        <FiSearch className="search-icon" />
        <input 
          type="text" 
          placeholder={t('navbar.searchPlaceholder')} 
          aria-label={t('navbar.searchAriaLabel')}
          onChange={(e) => console.log(e.target.value)}
        />
      </div>
    </nav>
  );
};

export default Navbar;
