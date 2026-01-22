import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LogoImage from "../../assets/logo.png";

const NavbarBrand: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="navbar-brand">
      <NavLink to="/" className="logo-container">
        <img src={LogoImage} alt={t("navbar.logoAlt")} className="logo-image" />
        <span className="brand-name">{t("navbar.brand")}</span>
      </NavLink>
    </div>
  );
};

export default NavbarBrand;

