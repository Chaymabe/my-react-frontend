import React, { useState } from "react";
import styles from "./Cart.module.css";
import { CartItem, UserOrderDetails } from "../config/types/products.types";
import CartHeader from "./CartHeader";
import CartItemComponent from "./CartItemComponent";
import CartFooter from "./CartFooter";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface CartProps {
  onClose: () => void;
  cartItems: CartItem[];
  setCartItems: (items: CartItem[]) => void;
}

const DEFAULT_ORDER_DETAILS: UserOrderDetails = {
    fullName: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    notes: "",
};

const Cart: React.FC<CartProps> = ({ onClose, cartItems, setCartItems }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // NOUVEL ÉTAT pour les détails de l'utilisateur
  const [orderDetails, setOrderDetails] = useState<UserOrderDetails>(DEFAULT_ORDER_DETAILS);

  const handleDetailsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setOrderDetails({
      ...orderDetails,
      [e.target.name]: e.target.value,
    });
  };

  // Fonction pour décoder le token JWT (inchangée)
  const decodeJWT = (token: string) => {
    try {
      const payload = token.split(".")[1];
      const decoded = atob(payload);
      return JSON.parse(decoded);
    } catch (error) {
      console.error("Erreur lors du décodage du token:", error);
      return null;
    }
  };

  // Met à jour la quantité en vérifiant le stock
  const updateQuantity = (id: string, newQuantity: number) => {
    const item = cartItems.find(i => i._id === id);
    if (!item || item.stock === undefined) return;

    if (newQuantity > item.stock) {
      alert(t("cart.stockExceeded", { stock: item.stock }));
      return;
    }

    if (newQuantity < 1) {
      removeItem(id);
      return;
    }

    const updatedCart = cartItems.map(i =>
      i._id === id ? { ...i, quantity: newQuantity } : i
    );
    setCartItems(updatedCart);
  };

  // Supprime un produit du panier
  const removeItem = (id: string) => {
    setCartItems(cartItems.filter(item => item._id !== id));
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Effectue la commande (MODIFIÉE pour inclure les détails de l'utilisateur)
  const handleCheckout = async () => {
    if (!cartItems.length) {
      alert("Votre panier est vide");
      return;
    }

    // Validation des champs requis
    if (!orderDetails.fullName || !orderDetails.phone || !orderDetails.address || !orderDetails.city || !orderDetails.zipCode) {
        alert(t("cart.fillRequiredFields") || "Veuillez remplir tous les champs obligatoires (*).");
        return;
    }

    // Vérification stock côté frontend
    for (const item of cartItems) {
      if (item.quantity > item.stock!) {
        alert(`La quantité commandée pour ${item.name} dépasse le stock disponible (${item.stock})`);
        return;
      }
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert(t("cart.loginRequired"));
      navigate("/login");
      return;
    }

    const decodedToken = decodeJWT(token);
    const userId = decodedToken?.id || decodedToken?._id || decodedToken?.userId;

    if (!userId) {
      alert("Erreur d'authentification. Veuillez vous reconnecter.");
      navigate("/login");
      return;
    }

    const orderProducts = cartItems.map(item => ({
      productId: item._id,
      quantity: item.quantity,
      priceAtPurchase: item.price, // Prix historique pour l'admin
      productName: item.name, // Nom pour l'admin
    }));
    
    // Données de commande complétées
    const orderData = {
        userId,
        products: orderProducts,
        shippingDetails: orderDetails, // Inclure les détails de livraison
        totalAmount: totalPrice, // Le total calculé côté client
    };

    try {
      const response = await fetch("http://localhost:5000/auth/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData), // Envoyer les données complètes
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Erreur serveur:", data);
        alert(data.error || data.message || "Erreur lors de la commande");
        return;
      }

      alert(`Commande passée avec succès ! N° de commande: ${data.order._id}. Total : ${data.order.total.toFixed(2)} dt`);
      setCartItems([]);
      setOrderDetails(DEFAULT_ORDER_DETAILS); // Réinitialiser les détails
      onClose();
    } catch (error: any) {
      console.error("Erreur handleCheckout:", error);
      if (error.message.includes("Failed to fetch")) {
        alert("Erreur de connexion au serveur. Vérifiez que le backend est démarré.");
      } else {
        alert(error.message || "Erreur lors de la commande. Veuillez réessayer.");
      }
    }
  };

  if (!cartItems.length) {
    return (
      <div className={styles.cartOverlay} onClick={onClose}>
        <div className={styles.cartContainer} onClick={e => e.stopPropagation()}>
          <CartHeader totalItems={0} onClose={onClose} />
          <div className={styles.emptyCart}>
            <p>{t("cart.empty")}</p>
            <button className={styles.continueShopping} onClick={onClose}>
              {t("cart.continueShopping")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartOverlay} onClick={onClose}>
      <div className={styles.cartContainer} onClick={e => e.stopPropagation()}>
        <CartHeader totalItems={totalItems} onClose={onClose} />
        
        {/* Contenu principal défilant */}
        <div className={styles.cartContentScrollable}>
            {/* Liste des articles du panier */}
            <div className={styles.cartItemsList}>
              <h3>{t("cart.itemsList") || "Votre Panier"}</h3>
              {cartItems.map(item => (
                <CartItemComponent
                  key={item._id}
                  item={item}
                  updateQuantity={updateQuantity}
                  removeItem={removeItem}
                />
              ))}
            </div>
            
            <hr className={styles.separator} />

            {/* Détails de la commande (Formulaire) */}
            <div className={styles.orderDetailsSection}>
                <h3>{t("cart.shippingDetails") || "Détails de la Livraison"}</h3>
                <p className={styles.requiredNotice}>
                    * {t("cart.requiredFieldsNotice") || "Champs obligatoires"}
                </p>
                
                <div className={styles.inputGroup}>
                    <label htmlFor="fullName">{t("cart.fullName") || "Nom Complet"} *</label>
                    <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={orderDetails.fullName}
                        onChange={handleDetailsChange}
                        placeholder={t("cart.fullNamePlaceholder") || "Prénom et Nom"}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="phone">{t("cart.phone") || "Numéro de Téléphone"} *</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={orderDetails.phone}
                        onChange={handleDetailsChange}
                        placeholder={t("cart.phonePlaceholder") || "Ex: 2x xxx xxx"}
                        required
                    />
                </div>
                
                <div className={styles.inputGroup}>
                    <label htmlFor="address">{t("cart.address") || "Adresse Complète"} *</label>
                    <input
                        type="text"
                        id="address"
                        name="address"
                        value={orderDetails.address}
                        onChange={handleDetailsChange}
                        placeholder={t("cart.addressPlaceholder") || "Rue, Numéro de la maison/appartement"}
                        required
                    />
                </div>

                <div className={styles.splitGroup}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="city">{t("cart.city") || "Ville"} *</label>
                        <input
                            type="text"
                            id="city"
                            name="city"
                            value={orderDetails.city}
                            onChange={handleDetailsChange}
                            placeholder={t("cart.cityPlaceholder") || "Ville"}
                            required
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label htmlFor="zipCode">{t("cart.zipCode") || "Code Postal"} *</label>
                        <input
                            type="text"
                            id="zipCode"
                            name="zipCode"
                            value={orderDetails.zipCode}
                            onChange={handleDetailsChange}
                            placeholder={t("cart.zipCodePlaceholder") || "Ex: 4000"}
                            required
                        />
                    </div>
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="notes">{t("cart.notes") || "Notes de livraison (optionnel)"}</label>
                    <textarea
                        id="notes"
                        name="notes"
                        value={orderDetails.notes}
                        onChange={handleDetailsChange}
                        placeholder={t("cart.notesPlaceholder") || "Ex: Laisser le colis chez le voisin"}
                        rows={3}
                    />
                </div>
            </div>
        </div>
        
        {/* Footer avec total et bouton de paiement */}
        <CartFooter
          totalPrice={totalPrice}
          onClose={onClose}
          handleCheckout={handleCheckout}
        />
      </div>
    </div>
  );
};

export default Cart;