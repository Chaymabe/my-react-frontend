import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavbarBrand from "./NavbarBrand";
import NavbarLinks from "./NavbarLinks";
import NavbarActions from "./NavbarActions";
import MobileMenu from "./MobileMenu";
import Notifications from "../Notifications";
import "./Navbar.css";
import { useTranslation } from "react-i18next";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Récupérer l'utilisateur depuis localStorage
  const user = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")!) : null;
  const isLoggedIn = !!user;
  const isAdmin = user?.role === "admin";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-container">
          <NavbarBrand />
          {/* Passer uniquement le rôle admin pour afficher les liens admin */}
          <NavbarLinks isAdmin={isAdmin} />
          <NavbarActions
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            isLoggedIn={isLoggedIn}
            handleLogout={handleLogout}
            toggleMenu={() => setIsMenuOpen(!isMenuOpen)}
            isMenuOpen={isMenuOpen}
          />

          {/* Notifications uniquement pour les admins */}
          {isAdmin && <Notifications />}
        </div>
      </nav>

      <MobileMenu
        isOpen={isMenuOpen}
        setIsOpen={setIsMenuOpen}
        isAdmin={isAdmin}
        isLoggedIn={isLoggedIn}
        handleLogout={handleLogout}
      />
    </>
  );
};

export default Navbar;
