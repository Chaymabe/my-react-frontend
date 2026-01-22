// src/pages/ProductModal.tsx
import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import styles from "./Products.module.css";
import type { Product } from "../config/types/products.types";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const { t } = useTranslation();

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
        <button className={styles.closeModal} onClick={onClose}>
          × {t("modal.close")}
        </button>

        <div className={styles.modalImageContainer}>
          <img
            src={product.image} // Utilise directement l'URL de l'image
            alt={product.name}
            className={styles.modalImage}
          />
          {product.isPromo && <span className={styles.modalPromoBadge}>{t("products.promo")}</span>}
        </div>

        <div className={styles.modalInfo}>
          <h2>{product.name}</h2>
          <p className={styles.modalDescription}>{product.description}</p>
          <p className={styles.modalPrice}>
            {product.price} {t("products.currency")}
          </p>
          <p className={styles.modalStock}>
            {product.stock > 0
              ? `${product.stock} ${t("products.inStock")}`
              : t("products.outOfStock")}
          </p>
          <button
            className={styles.modalAddToCart}
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
          >
            <FiShoppingCart /> {t("products.addToCart")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;