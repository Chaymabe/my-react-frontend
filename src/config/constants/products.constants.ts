// src/config/constants/products.constants.ts
import LedMurale from "../../assets/LedMurale.jpg";
import LampeEco from "../../assets/LampeEconomique.jpg";
import LampeDesign from "../../assets/LampadaireDesign.jpg";


export const PRODUCT_CATEGORIES = {
  KITCHEN: "kitchen",
  BATHROOM: "bathroom",
  LIVING_ROOM: "livingRoom",
  BEDROOM: "bedroom",
  TERRACE: "terrace"
} as const;


export const PRODUCT_IMAGE_PATHS = {
  LED_MURALE: LedMurale,
  LAMPE_ECO: LampeEco,
  LAMPE_DESIGN: LampeDesign,
};
