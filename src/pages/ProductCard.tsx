import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { Product } from "../config/types/products.types";


interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onView?: () => void; // ✅ ajouté pour corriger ton erreur TS2322
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onView }) => {
  const imageUrl = product.image?.startsWith("http")
    ? product.image
    : `http://localhost:5000${product.image}`;

  return (
    <div
      className="product-card"
      onClick={() => onView && onView()} // ✅ ouvre la modale seulement si onView est défini
    >
      <div className="product-image-container">
        <img src={imageUrl} alt={product.name} className="product-image" />
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-price">{product.price} DT</p>

        <button
          className="add-to-cart-btn"
          onClick={(e) => {
            e.stopPropagation(); // ✅ empêche d’ouvrir la modale quand on clique sur le bouton
            onAddToCart(product);
          }}
          disabled={product.stock === 0}
        >
          <FiShoppingCart /> Ajouter au panier
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
