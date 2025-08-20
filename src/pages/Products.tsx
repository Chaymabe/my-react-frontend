// src/pages/Products.tsx
import React, { useState, useEffect } from "react";
import { FiShoppingCart, FiFilter, FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import styles from "./Products.module.css";
import { PRODUCTS_DATA, DEFAULT_FILTER } from "../config/data/products.data";
import { Product, ProductFilter, CartItem } from "../config/types/products.types";
import { PRODUCT_CATEGORIES } from "../config/constants/products.constants";
import Cart from './Cart';

const Products: React.FC = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<ProductFilter>(DEFAULT_FILTER);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCart, setShowCart] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCartItems(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const filteredProducts = PRODUCTS_DATA
    .filter(product => {
      const matchesCategory = !filter.category || product.category === filter.category;
      const matchesPromo = !filter.promoOnly || product.isPromo;
      return matchesCategory && matchesPromo;
    })
    .sort((a, b) => {
      if (!sortOrder) return 0;
      return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
    });

  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

    const button = document.querySelector(`[data-product-id="${product.id}"]`);
    if (button) {
      button.classList.add(styles.addedToCart);
      setTimeout(() => button.classList.remove(styles.addedToCart), 1000);
    }
  };

  const resetFilters = () => {
    setFilter(DEFAULT_FILTER);
    setSortOrder(null);
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className={styles.container}>
      {/* En-tête mobile */}
      <div className={styles.mobileHeader}>
        <h1 className={styles.pageTitle}>{t("products.title")}</h1>
        <div className={styles.mobileActions}>
          <button
            className={styles.filterToggle}
            onClick={() => setMobileFiltersOpen(true)}
            aria-label={t("filters.open")}
            aria-expanded={mobileFiltersOpen ? "true" : "false"}
          >
            <FiFilter />
          </button>
          <button
            className={styles.cartButton}
            onClick={() => setShowCart(true)}
            aria-label={cartItemCount > 0 ? t("cart.openWithCount", { count: cartItemCount }) : t("cart.open")}
          >
            <FiShoppingCart />
            {cartItemCount > 0 && <span className={styles.cartCount}>{cartItemCount}</span>}
          </button>
        </div>
      </div>

      {/* Sidebar filtres */}
      <div className={`${styles.sidebar} ${mobileFiltersOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <h3>{t("filters.title")}</h3>
          <button
            className={styles.closeSidebar}
            onClick={() => setMobileFiltersOpen(false)}
            aria-label={t("filters.close")}
          >
            <FiX />
          </button>
        </div>

        <div className={styles.filterSection}>
          <h4>{t("filters.categories")}</h4>
          <div className={styles.categoryList}>
            {Object.values(PRODUCT_CATEGORIES).map(cat => (
              <button
                key={cat}
                onClick={() => setFilter({ ...filter, category: cat })}
                className={`${styles.categoryButton} ${filter.category === cat ? styles.activeCategory : ''}`}
                aria-pressed={filter.category === cat}
              >
                {t(`categories.${cat}`)}
              </button>
            ))}
          </div>
        </div>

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
              {t("filters.allCategories")}
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="promoFilter"
                checked={filter.promoOnly}
                onChange={() => setFilter({ ...filter, promoOnly: true })}
              />
              <span className={styles.radioCustom}></span>
              {t("filters.promoOnly")}
            </label>
          </div>
        </div>

        <div className={styles.filterSection}>
          <h4>{t("filters.sortPrice")}</h4>
          <div className={styles.sortButtons}>
            <button
              onClick={() => setSortOrder("asc")}
              className={`${styles.sortButton} ${sortOrder === "asc" ? styles.activeSort : ''}`}
              aria-pressed={sortOrder === "asc"}
              aria-label={t("filters.sortAsc")}
            >
              {t("filters.sortAsc")}
            </button>
            <button
              onClick={() => setSortOrder("desc")}
              className={`${styles.sortButton} ${sortOrder === "desc" ? styles.activeSort : ''}`}
              aria-pressed={sortOrder === "desc"}
              aria-label={t("filters.sortDesc")}
            >
              {t("filters.sortDesc")}
            </button>
          </div>
        </div>

        <button
          className={styles.resetFilters}
          onClick={resetFilters}
          aria-label={t("filters.reset")}
        >
          {t("filters.reset")}
        </button>
      </div>

      {/* Overlay mobile */}
      {mobileFiltersOpen && (
        <div
          className={styles.overlay}
          onClick={() => setMobileFiltersOpen(false)}
          aria-hidden="true"
        ></div>
      )}

      {/* Contenu principal */}
      <div className={styles.mainContent}>
        <div className={styles.desktopHeader}>
          <h1 className={styles.pageTitle}>{t("products.title")}</h1>
          <button
            className={styles.cartButton}
            onClick={() => setShowCart(true)}
            aria-label={cartItemCount > 0 ? t("cart.openWithCount", { count: cartItemCount }) : t("cart.open")}
          >
            <FiShoppingCart />
            {cartItemCount > 0 && <span className={styles.cartCount}>{cartItemCount}</span>}
          </button>
        </div>

        {(filter.category || filter.promoOnly || sortOrder) && (
          <div className={styles.activeFilters}>
            {filter.category && (
              <span className={styles.filterChip}>
                {t("filters.category")}: {t(`categories.${filter.category}`)}
                <button onClick={() => setFilter({ ...filter, category: null })} aria-label={t("filters.removeCategory", { category: filter.category })}>×</button>
              </span>
            )}
            {filter.promoOnly && (
              <span className={styles.filterChip}>
                {t("filters.promoOnly")}
                <button onClick={() => setFilter({ ...filter, promoOnly: false })} aria-label={t("filters.removePromo")}>×</button>
              </span>
            )}
            {sortOrder && (
              <span className={styles.filterChip}>
                {t("filters.sort")}: {sortOrder === "asc" ? t("filters.sortAsc") : t("filters.sortDesc")}
                <button onClick={() => setSortOrder(null)} aria-label={t("filters.removeSort")}>×</button>
              </span>
            )}
          </div>
        )}

        <div className={styles.productsGrid}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className={styles.productCard}>
                {product.isPromo && <span className={styles.promoBadge}>{t("products.promo")}</span>}

                <div
                  className={styles.productImageContainer}
                  onClick={() => setSelectedProduct(product)}
                >
                  <img
                    src={product.imagePath}
                    alt={product.name}
                    className={styles.productImage}
                  />
                  <div className={styles.imageOverlay}>
                    <span>{t("products.viewDetails")}</span>
                  </div>
                </div>

                <div className={styles.productInfo}>
                  <h4>{product.name}</h4>
                  <p className={styles.productDescription}>{product.description}</p>
                  <div className={styles.productFooter}>
                    <p className={styles.priceText}>{product.price} {t("products.currency")}</p>
                    {product.stock === 0 ? (
                      <p className={styles.outOfStock}>{t("products.outOfStock")}</p>
                    ) : (
                      <button
                        className={styles.addToCartButton}
                        onClick={() => handleAddToCart(product)}
                        data-product-id={product.id}
                        aria-label={t("products.addToCart") + ` ${product.name}`}
                      >
                        <FiShoppingCart /> {t("products.addToCart")}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.noResults}>
              <h3>{t("products.noResults")}</h3>
              <button onClick={resetFilters} className={styles.resetButton} aria-label={t("filters.reset")}>
                {t("filters.reset")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal produit */}
      {selectedProduct && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedProduct(null)}
        >
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button
              className={styles.closeModal}
              onClick={() => setSelectedProduct(null)}
              aria-label={t("modal.close")}
            >
              <FiX />
            </button>
            <div className={styles.modalImageContainer}>
              <img
                src={selectedProduct.imagePath}
                alt={selectedProduct.name}
                className={styles.modalImage}
              />
              {selectedProduct.isPromo && (
                <span className={styles.modalPromoBadge}>{t("products.promo")}</span>
              )}
            </div>
            <div className={styles.modalInfo}>
              <h2>{selectedProduct.name}</h2>
              <p className={styles.modalDescription}>{selectedProduct.description}</p>
              <p className={styles.modalPrice}>
                {selectedProduct.price} {t("products.currency")}
              </p>
              <p className={styles.modalStock}>
                {selectedProduct.stock > 0
                  ? `${selectedProduct.stock} ${t("products.inStock")}`
                  : t("products.outOfStock")}
              </p>
              <button
                className={styles.modalAddToCart}
                onClick={() => handleAddToCart(selectedProduct)}
                disabled={selectedProduct.stock === 0}
                aria-label={t("products.addToCart") + ` ${selectedProduct.name}`}
              >
                <FiShoppingCart /> {t("products.addToCart")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Panier */}
      {showCart && (
        <Cart
          onClose={() => setShowCart(false)}
          cartItems={cartItems}
          setCartItems={setCartItems}
        />
      )}
    </div>
  );
};

export default Products;
