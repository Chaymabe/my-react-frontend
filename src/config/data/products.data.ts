import { PRODUCT_CATEGORIES, PRODUCT_IMAGE_PATHS } from "../constants/products.constants";
import { Product, ProductFilter } from "../types/products.types";  

export const PRODUCTS_DATA: Product[] = [
  {
    id: 1,
    name: "Led murale",
    price: 120,
    description: "Éclairage mural LED moderne",
    category: PRODUCT_CATEGORIES.LIVING_ROOM,      // catégorie Lumière
    isPromo: true,
    imagePath: PRODUCT_IMAGE_PATHS.LED_MURALE,
    stock: 15
  },
  {
    id: 2,
    name: "Lampe économique",
    price: 80,
    description: "Lampe basse consommation",
    category: PRODUCT_CATEGORIES.BATHROOM,      
    isPromo: false,
    imagePath: PRODUCT_IMAGE_PATHS.LAMPE_ECO,
    stock: 8
  },
  {
    id: 3,
    name: "Lampadaire Design",
    price: 60,
    description: "Lampadaire contemporain",
    category: PRODUCT_CATEGORIES.LIVING_ROOM, 
    isPromo: true,
    imagePath: PRODUCT_IMAGE_PATHS.LAMPE_DESIGN,
    stock: 5
  },
 


];

export const DEFAULT_FILTER: ProductFilter = {
  category: null,
  promoOnly: false
};
