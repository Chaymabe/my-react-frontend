import React from "react";
import { FiSearch, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";

interface NavbarActionsProps {
  searchValue: string;
  setSearchValue: (val: string) => void;
  isLoggedIn: boolean;
  handleLogout: () => void;
  toggleMenu: () => void;
  isMenuOpen: boolean;
}

const NavbarActions: React.FC<NavbarActionsProps> = ({
  searchValue,
  setSearchValue,
  isLoggedIn,
  handleLogout,
  toggleMenu,
  isMenuOpen,
}) => {
  const { t, i18n } = useTranslation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchValue)}`;
    }
  };

  return (
    <div className="navbar-actions">
      <form className="search-container" onSubmit={handleSearchSubmit}>
        <FiSearch className="search-icon" />
        <input
          type="text"
          value={searchValue}
          placeholder={t("navbar.searchPlaceholder")}
          aria-label={t("navbar.searchAriaLabel")}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </form>

      <select
        className="lang-select"
        value={i18n.language}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
        aria-label={t("navbar.languageSelector")} // nom accessible pour lecteurs d'écran
        title={t("navbar.languageSelector")}      // tooltip/accessibilité
      >
        <option value="fr">🇫🇷 FR</option>
        <option value="en">🇬🇧 EN</option>
      </select>

      {isLoggedIn && (
        <button className="btn-logout" onClick={handleLogout}>
          <FiLogOut />
          <span>{t("navbar.logout")}</span>
        </button>
      )}

      <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
        {isMenuOpen ? <FiX /> : <FiMenu />}
      </button>
    </div>
  );
};

export default NavbarActions;
