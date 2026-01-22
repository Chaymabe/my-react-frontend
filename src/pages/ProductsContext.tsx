// src/contexts/ProductsContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "../config/types/products.types";

interface ProductsContextType {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  loading: boolean;
  refreshProducts: () => void;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export const ProductsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      // fetch via proxy Vite
     const response = await fetch("/api/products"); // Vite redirige vers /auth/products
 // Proxy Vite réécrit vers /auth/products
      if (!response.ok) {
        console.error(`Erreur API: ${response.status} ${response.statusText}`);
        setProducts([]);
        return;
      }

      const data = await response.json();
      setProducts(data);

    } catch (error) {
      console.error("Erreur lors du chargement des produits:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const refreshProducts = () => fetchProducts();

  return (
    <ProductsContext.Provider value={{ products, setProducts, loading, refreshProducts }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = (): ProductsContextType => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts doit être utilisé à l'intérieur d'un ProductsProvider");
  }
  return context;
};
