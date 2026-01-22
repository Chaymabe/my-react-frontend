import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiX, FiLogOut } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { ProductFilter } from "../config/types/products.types";
import { PRODUCT_CATEGORIES } from "../config/constants/products.constants";
import styles from "./Products.module.css";

interface ProductsSidebarProps {
  filter: ProductFilter;
  setFilter: React.Dispatch<React.SetStateAction<ProductFilter>>;
  sortOrder: "asc" | "desc" | null;
  setSortOrder: React.Dispatch<React.SetStateAction<"asc" | "desc" | null>>;
  resetFilters: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

const ProductsSidebar: React.FC<ProductsSidebarProps> = ({
  filter,
  setFilter,
  sortOrder,
  setSortOrder,
  resetFilters,
  mobileOpen,
  setMobileOpen,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ""}`}>
      <div className={styles.sidebarHeader}>
        <h3>{t("filters.title")}</h3>
        <button
          onClick={() => setMobileOpen(false)}
          className={styles.closeSidebar}
          title={t("filters.close")}
        >
          <FiX />
        </button>
      </div>

      {/* Catégories */}
      <div className={styles.filterSection}>
        <h4>{t("filters.categories")}</h4>
        <div className={styles.categoryList}>
          {Object.values(PRODUCT_CATEGORIES).map(cat => (
            <button
              key={cat}
              onClick={() => setFilter({ ...filter, category: cat })}
              className={`${styles.categoryButton} ${filter.category === cat ? styles.activeCategory : ""}`}
            >
              {t(`categories.${cat}`) || cat}
            </button>
          ))}
        </div>
      </div>

      {/* Promo */}
      <div className={styles.filterSection}>
        <h4>{t("filters.promo")}</h4>
        <div className={styles.radioGroup}>
          <label className={styles.radioLabel}>
            <input
              type="radio"
              name="promoFilter"
              checked={!filter.promoOnly}
              onChange={() => setFilter({ ...filter, promoOnly: false })}
            />
            <span className={styles.radioCustom}></span>
            <span>{t("filters.allCategories")}</span>
          </label>

          <label className={styles.radioLabel}>
            <input
              type="radio"
              name="promoFilter"
              checked={filter.promoOnly}
              onChange={() => setFilter({ ...filter, promoOnly: true })}
            />
            <span className={styles.radioCustom}></span>
            <span>{t("filters.promoOnly")}</span>
          </label>
        </div>
      </div>

      {/* Tri prix */}
      <div className={styles.filterSection}>
        <h4>{t("filters.sortPrice")}</h4>
        <div className={styles.sortButtons}>
          <button
            onClick={() => setSortOrder("asc")}
            className={`${styles.sortButton} ${sortOrder === "asc" ? styles.activeSort : ""}`}
          >
            {t("filters.sortAsc")}
          </button>
          <button
            onClick={() => setSortOrder("desc")}
            className={`${styles.sortButton} ${sortOrder === "desc" ? styles.activeSort : ""}`}
          >
            {t("filters.sortDesc")}
          </button>
        </div>
      </div>

      <button className={styles.resetFilters} onClick={resetFilters}>
        {t("filters.reset")}
      </button>

      {/* Bouton Logout si l'utilisateur est connecté */}
      {isLoggedIn && (
        <button 
          onClick={handleLogout} 
          style={{
            width: "100%",
            marginTop: "1.5rem",
            padding: "0.75rem 1rem",
            backgroundColor: "#ff4444",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            fontWeight: "600",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLButtonElement).style.backgroundColor = "#cc0000";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLButtonElement).style.backgroundColor = "#ff4444";
          }}
        >
          <FiLogOut /> {t("navbar.logout")}
        </button>
      )}
    </div>
  );
};

export default ProductsSidebar;
