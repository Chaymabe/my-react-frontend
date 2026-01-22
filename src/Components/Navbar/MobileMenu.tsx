import React from "react";
import { NavLink } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { useTranslation } from "react-i18next";

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  isAdmin: boolean;
  isLoggedIn: boolean;
  handleLogout: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  setIsOpen,
  isAdmin,
  isLoggedIn,
  handleLogout,
}) => {
  const { t, i18n } = useTranslation();

  const links = [
    { to: "/", label: "home" },
    { to: "/products", label: "products" },
    { to: "/about", label: "about" },
  ];

  if (isAdmin) links.push({ to: "/admin/products", label: "adminProducts" });

  return (
    <div className={`mobile-menu ${isOpen ? "mobile-menu-open" : ""}`}>
      <div className="mobile-menu-content">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `mobile-nav-link ${isActive ? "active" : ""}`
            }
            onClick={() => setIsOpen(false)}
          >
            {t(`navbar.links.${link.label}`)}
          </NavLink>
        ))}

        <div className="mobile-menu-actions">
          <select
            className="mobile-lang-select"
            value={i18n.language}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            aria-label={t("navbar.languageSelector")} // nom accessible pour lecteurs d'écran
            title={t("navbar.languageSelector")}      // tooltip/accessibilité
          >
            <option value="fr">🇫🇷 Français</option>
            <option value="en">🇬🇧 English</option>
          </select>

          {isLoggedIn && (
            <button className="mobile-btn-logout" onClick={handleLogout}>
              <FiLogOut />
              {t("navbar.logout")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
