import React from "react";
import { FiShoppingBag } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import styles from "./Cart.module.css";
import { CartFooterProps } from "../config/types/products.types";

const CartFooter: React.FC<CartFooterProps> = ({ totalPrice, onClose, handleCheckout }) => {
  const { t } = useTranslation();

  return (
    <div className={styles.cartFooter}>
      <div className={styles.cartTotal}>
        <span>{t("cart.total")}:</span>
        <span className={styles.totalPrice}>{totalPrice.toFixed(2)} dt</span>
      </div>
      <div className={styles.cartActions}>
        <button className={styles.continueShopping} onClick={onClose}>
          {t("cart.continueShopping")}
        </button>
        <button className={styles.checkoutButton} onClick={handleCheckout}>
          <FiShoppingBag aria-hidden="true" /> {t("cart.checkout")}
        </button>
      </div>
    </div>
  );
};

export default CartFooter;