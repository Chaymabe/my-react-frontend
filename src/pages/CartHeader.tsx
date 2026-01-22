import React from "react";
import { FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import styles from "./Cart.module.css";
import { CartHeaderProps } from "../config/types/products.types";

const CartHeader: React.FC<CartHeaderProps> = ({ totalItems, onClose }) => {
  const { t } = useTranslation();

  return (
    <div className={styles.cartHeader}>
      <h2>
        {/* Utilisation de la clé dynamique pour inclure le nombre d'articles */}
        {t("cart.titleWithCount", { count: totalItems })}
      </h2>
      <button
        className={styles.closeButton}
        onClick={onClose}
        // Il manque la clé "cart.close" dans votre i18n, je vais l'ajouter !
        aria-label={t("modal.close")} 
      >
        <FiX aria-hidden="true" />
      </button>
    </div>
  );
};

export default CartHeader;