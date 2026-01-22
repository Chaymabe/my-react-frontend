import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface NavbarLinksProps {
  isAdmin?: boolean;
}

const NavbarLinks: React.FC<NavbarLinksProps> = ({ isAdmin }) => {
  const { t } = useTranslation();

  // Liens accessibles à tous les utilisateurs
  const links = [
    { to: "/", label: t("navbar.links.home") },
    { to: "/products", label: t("navbar.links.products") },
    { to: "/about", label: t("navbar.links.about") },
  ];

  // Ajouter les liens admin uniquement si admin
  if (isAdmin) {
    links.push({ to: "/admin/products", label: t("navbar.links.admin") });
    links.push({ to: "/admin/dashboard", label: t("navbar.links.dashboard") });
  }

  return (
    <ul className="nav-menu">
      {links.map(({ to, label }) => (
        <li key={to}>
          <NavLink to={to} className={({ isActive }) => (isActive ? "active nav-link" : "nav-link")}>
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default NavbarLinks;
