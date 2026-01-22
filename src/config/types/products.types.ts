// src/config/types/products.types.ts

export interface Product {
  id?: number;
  _id?: string;
  name: string;
  price: number;
  description: string;
  category: string;
  isPromo: boolean;
  image: string; // url de l'image
  stock: number;
}


export interface CartItem {
  id: number;
  _id?: string;
  name: string;
  price: number;
  quantity: number;
  imagePath: string;
  description?: string;
  category?: string;
  isPromo?: boolean;
  stock: number;
}

export interface ProductFilter {
  category: string | null;
  promoOnly: boolean;
  minPrice?: number;
  maxPrice?: number;
}

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onView: () => void; // pour ouvrir le modal
}

export interface CartFooterProps {
  totalPrice: number;
  onClose: () => void;
  handleCheckout: () => void;
}

export interface CartHeaderProps {
  totalItems: number;
  onClose: () => void;
}
export interface UserOrderDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  notes?: string; 
}