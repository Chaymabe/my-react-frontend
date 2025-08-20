// Cart.tsx
import React from "react";
import { FiX, FiShoppingBag } from "react-icons/fi";
import styles from "./Cart.module.css";
import { CartItem } from "../config/types/products.types";

interface CartProps {
  onClose: () => void;
  cartItems: CartItem[];
  setCartItems: (items: CartItem[]) => void;
}

const Cart: React.FC<CartProps> = ({ onClose, cartItems, setCartItems }) => {
  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) {
      // Si la quantité devient 0, supprimer l'article
      removeItem(id);
      return;
    }
    
    const updatedCart = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
  };

  const removeItem = (id: number) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    // Simulation du processus de commande
    alert(`Commande passée avec succès !\nTotal: ${totalPrice.toFixed(2)} dt\n\nMerci pour votre achat !`);
    
    // Vider le panier après la commande
    setCartItems([]);
    onClose();
  };

  if (cartItems.length === 0) {
    return (
      <div className={styles.cartOverlay} onClick={onClose}>
        <div className={styles.cartContainer} onClick={e => e.stopPropagation()}>
          <div className={styles.cartHeader}>
            <h2>Votre Panier</h2>
            <button className={styles.closeButton} onClick={onClose} aria-label="Fermer le panier">
              <FiX aria-hidden="true" />
            </button>
          </div>
          <div className={styles.emptyCart}>
            <FiShoppingBag size={48} aria-hidden="true" />
            <p>Votre panier est vide</p>
            <button className={styles.continueShopping} onClick={onClose}>
              Continuer vos achats
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartOverlay} onClick={onClose}>
      <div className={styles.cartContainer} onClick={e => e.stopPropagation()}>
        <div className={styles.cartHeader}>
          <h2>Votre Panier ({totalItems} article{totalItems > 1 ? 's' : ''})</h2>
          <button className={styles.closeButton} onClick={onClose} aria-label="Fermer le panier">
            <FiX aria-hidden="true" />
          </button>
        </div>

        <div className={styles.cartItems}>
          {cartItems.map(item => (
            <div key={item.id} className={styles.cartItem}>
              <img src={item.imagePath} alt={item.name} className={styles.cartItemImage} />
              <div className={styles.cartItemDetails}>
                <h4>{item.name}</h4>
                <p className={styles.cartItemPrice}>{item.price} dt × {item.quantity} = {(item.price * item.quantity).toFixed(2)} dt</p>
                <div className={styles.quantityControls}>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label={`Réduire la quantité de ${item.name}`}
                  >
                    -
                  </button>
                  <span className={styles.quantityDisplay}>{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label={`Augmenter la quantité de ${item.name}`}
                  >
                    +
                  </button>
                </div>
              </div>
              <button 
                className={styles.removeItem}
                onClick={() => removeItem(item.id)}
                aria-label={`Supprimer ${item.name} du panier`}
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <div className={styles.cartFooter}>
          <div className={styles.cartTotal}>
            <span>Total:</span>
            <span className={styles.totalPrice}>{totalPrice.toFixed(2)} dt</span>
          </div>
          
          <div className={styles.cartActions}>
            <button 
              className={styles.continueShopping}
              onClick={onClose}
            >
              Continuer mes achats
            </button>
            <button 
              className={styles.checkoutButton}
              onClick={handleCheckout}
              aria-label="Passer commande"
            >
              <FiShoppingBag aria-hidden="true" /> Commander
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;