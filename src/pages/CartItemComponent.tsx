import React from "react";
import { FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import styles from "./Cart.module.css";
import { CartItem } from "../config/types/products.types";

interface CartItemComponentProps {
  item: CartItem;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
}

const CartItemComponent: React.FC<CartItemComponentProps> = ({ 
  item, 
  updateQuantity, 
  removeItem 
}) => {
  const { t } = useTranslation();

  // Utilisation de l'ID pour les actions
  const itemId = item._id!;
  if (!itemId) return null;

  return (
    <div className={styles.cartItem}>
      {/* Classe corrigée et réduite en taille dans le CSS */}
      <img 
        src={item.imagePath} 
        alt={item.name} 
        className={styles.cartItemImage} 
      />
      
      <div className={styles.cartItemDetails}>
        <h4>{item.name}</h4>
        
        {/* Prix unitaire et prix total pour l'article */}
        <p className={styles.cartItemPrice}>
          {item.price.toFixed(2)} {t("products.currency")} × {item.quantity} 
          <span className={styles.itemSubTotal}>
            = {(item.price * item.quantity).toFixed(2)} {t("products.currency")}
          </span>
        </p>
        
        <div className={styles.quantityControls}>
          <button 
            onClick={() => updateQuantity(itemId, item.quantity - 1)} 
            aria-label={`Diminuer la quantité de ${item.name}`}
            className={styles.quantityButton}
          >
            -
          </button>
          
          <span className={styles.quantityDisplay}>
            {item.quantity}
          </span>
          
          <button 
            onClick={() => updateQuantity(itemId, item.quantity + 1)} 
            aria-label={`Augmenter la quantité de ${item.name}`}
            className={styles.quantityButton}
          >
            +
          </button>
        </div>
      </div>
      
      {/* Bouton de suppression */}
      <button
        className={styles.removeItem}
        onClick={() => removeItem(itemId)}
        aria-label={t("cart.removeItem", { item: item.name })}
        title={t("cart.removeItem", { item: item.name })}
      >
        <FiX aria-hidden="true" />
      </button>
    </div>
  );
};

export default CartItemComponent;