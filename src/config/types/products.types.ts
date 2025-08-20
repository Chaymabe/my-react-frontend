// src/config/types/products.types.ts

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  isPromo: boolean;
  imagePath: string;
  stock: number;
}

// Type pour les produits dans le panier, avec la quantité
export interface CartItem extends Product {
  quantity: number;
}

export interface ProductFilter {
  category: string | null;
  promoOnly: boolean;
  minPrice?: number;
  maxPrice?: number;
}
