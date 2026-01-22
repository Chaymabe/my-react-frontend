import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FiShoppingCart } from "react-icons/fi";

import styles from "./Products.module.css";
import Cart from "./Cart";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import ProductsSidebar from "./ProductsSidebar";
import { Product, ProductFilter, CartItem } from "../config/types/products.types";
import { useProducts } from "./ProductsContext";

const DEFAULT_FILTER: ProductFilter = { category: null, promoOnly: false };

const Products: React.FC = () => {
  const { t } = useTranslation();
  const { products } = useProducts();

  const [filter, setFilter] = useState<ProductFilter>(DEFAULT_FILTER);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCart, setShowCart] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Charger le panier depuis localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCartItems(JSON.parse(savedCart));
  }, []);

  // Sauvegarder le panier
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find(
      item => item.id === product.id || item._id === product._id
    );

    if (existingItem) {
      // Vérifier que la quantité ne dépasse pas le stock
      const newQuantity = Math.min(existingItem.quantity + 1, product.stock);
      
      if (newQuantity === existingItem.quantity) {
        alert(t("cart.stockExceeded", { stock: product.stock }));
        return;
      }

      setCartItems(cartItems.map(item =>
        item.id === product.id || item._id === product._id
          ? { 
              ...item, 
              quantity: newQuantity
            }
          : item
      ));
    } else {
      setCartItems([
        ...cartItems,
        {
          id: product.id ?? 0,
          _id: product._id,
          name: product.name,
          price: product.price,
          quantity: 1,
          imagePath: product.image || "",
          stock: product.stock,
          description: product.description,
          category: product.category,
          isPromo: product.isPromo
        }
      ]);
    }
  };

  const resetFilters = () => {
    setFilter(DEFAULT_FILTER);
    setSortOrder(null);
  };

  const filteredProducts = products
    .filter(product =>
      (!filter.category || product.category === filter.category) &&
      (!filter.promoOnly || product.isPromo)
    )
    .sort((a, b) => {
      if (!sortOrder) return 0;
      return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
    });

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <ProductsSidebar
        filter={filter}
        setFilter={setFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        resetFilters={resetFilters}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Contenu principal */}
      <div className={styles.mainContent}>
        <div className={styles.header}>
          <h1>{t("products.title")}</h1>
          <button className={styles.cartButton} onClick={() => setShowCart(true)}>
            <FiShoppingCart />
            {cartItemCount > 0 && <span className={styles.cartCount}>{cartItemCount}</span>}
          </button>
        </div>

        <div className={styles.productsGrid}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard
                key={product._id ?? product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onView={() => setSelectedProduct(product)}
              />
            ))
          ) : (
            <p>{t("products.noResults")}</p>
          )}
        </div>
      </div>

      {/* Modal produit */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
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