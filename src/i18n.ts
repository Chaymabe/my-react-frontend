import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
    
      "products.title": "Our Products",
      "products.addToCart": "Add to Cart",
      "products.promo": "On Sale!",
      "products.currency": "TND",
      "products.viewDetails": "View Details",
      "products.outOfStock": "Out of Stock",
      "products.inStock": "in stock",
      "products.noResults": "No products match your filters",
       "bestsellers.title": "Don't miss your chance!",
    "bestsellers.addToCart": "Add to Cart",
          "login.loginTitle": "Login",
    "login.signupTitle": "Sign Up",
    "login.firstName": "First Name",
    "login.lastName": "Last Name",
    "login.email": "Email",
    "login.password": "Password",
    "login.confirmPassword": "Confirm Password",
    "login.loginButton": "Login",
    "login.signupButton": "Sign Up",
    "login.noAccountYet": "Don't have an account? ",
    "login.alreadyHaveAccount": "Already have an account? ",
    "login.passwordMismatch": "Passwords do not match",
       
   

     
      "filters.title": "Filters",
      "filters.open": "Open filters",
      "filters.close": "Close filters",
      "filters.categories": "Categories",
      "filters.promo": "Promotions",
      "filters.allCategories": "All products",
      "filters.promoOnly": "Promo only",
      "filters.sortPrice": "Sort by Price",
      "filters.sortAsc": "Ascending",
      "filters.sortDesc": "Descending",
      "filters.reset": "Reset Filters",
      "filters.category": "Category",
      "filters.sort": "Sort",
      "filters.removeCategory": "Remove category {{category}} filter",
      "filters.removePromo": "Remove promotion filter",
      "filters.removeSort": "Remove sort filter",

      
      "cart.open": "Open cart",
      "cart.openWithCount": "Open cart ({{count}} items)",

      "modal.close": "Close details",

      
      "categories.kitchen": "Kitchen",
      "categories.bathroom": "Bathroom",
      "categories.livingRoom": "Living Room",
      "categories.bedroom": "Bedroom",
      "categories.terrace": "Terrace",
       "hero.title": "Illuminate Your World",
    "hero.subtitle": "Discover our exclusive collections to transform your space with exceptional lighting",
    "hero.exploreButton": "Explore Collection",
    "hero.loginButton": "Login",
    


      
      "navbar.logoAlt": "Besbes Lighting Logo",
      "navbar.brand": "BesbesLighting",
      "navbar.searchPlaceholder": "Search lighting products...",
      "navbar.searchAriaLabel": "Search lighting products",
      "navbar.links.home": "Home",
      "navbar.links.products": "Products",
      "navbar.links.about": "About",
      "navbar.links.contact": "Contact"
    }
  },
  fr: {
    translation: {
    
      "products.title": "Nos Produits",
      "products.addToCart": "Ajouter au panier",
      "products.promo": "En promotion !",
      "products.currency": "DT",
      "products.viewDetails": "Voir détails",
      "products.outOfStock": "Rupture de stock",
      "products.inStock": "en stock",
      "products.noResults": "Aucun produit ne correspond à vos filtres",
       "login.loginTitle": "Se connecter",
    "login.signupTitle": "Créer un compte",
    "login.firstName": "Prénom",
    "login.lastName": "Nom",
    "login.email": "Email",
    "login.password": "Mot de passe",
    "login.confirmPassword": "Confirmer le mot de passe",
    "login.loginButton": "Se connecter",
    "login.signupButton": "S'inscrire",
    "login.noAccountYet": "Pas encore de compte ? ",
    "login.alreadyHaveAccount": "Déjà un compte ? ",
    "login.passwordMismatch": "Les mots de passe ne correspondent pas",
        "hero.title": "Illuminez votre monde",
    "hero.subtitle": "Découvrez nos collections exclusives pour transformer votre espace avec une lumière d'exception",
    "hero.exploreButton": "Explorer la collection",
    "hero.loginButton": "Se connecter",

     "bestsellers.title": "Ne ratez pas votre chance !",
    "bestsellers.addToCart": "Ajouter au panier",
      "filters.title": "Filtres",
      "filters.open": "Ouvrir les filtres",
      "filters.close": "Fermer les filtres",
      "filters.categories": "Catégories",
      "filters.promo": "Promotions",
      "filters.allCategories": "Tous les produits",
      "filters.promoOnly": "Seulement en promo",
      "filters.sortPrice": "Trier par prix",
      "filters.sortAsc": "Croissant",
      "filters.sortDesc": "Décroissant",
      "filters.reset": "Réinitialiser les filtres",
      "filters.category": "Catégorie",
      "filters.sort": "Tri",
      "filters.removeCategory": "Supprimer le filtre catégorie {{category}}",
      "filters.removePromo": "Supprimer le filtre promotion",
      "filters.removeSort": "Supprimer le tri",

      
      "cart.open": "Ouvrir le panier",
      "cart.openWithCount": "Ouvrir le panier ({{count}} articles)",

   
      "modal.close": "Fermer la fenêtre de détails",

      
      "categories.kitchen": "Cuisine",
      "categories.bathroom": "Salle de bain",
      "categories.livingRoom": "Salon",
      "categories.bedroom": "Chambre à coucher",
      "categories.terrace": "Terrasse",

     
      "navbar.logoAlt": "Logo Besbes Lighting",
      "navbar.brand": "BesbesLighting",
      "navbar.searchPlaceholder": "Rechercher des produits d'éclairage...",
      "navbar.searchAriaLabel": "Rechercher des produits d'éclairage",
      "navbar.links.home": "Accueil",
      "navbar.links.products": "Produits",
      "navbar.links.about": "À propos",
      "navbar.links.contact": "Contact"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", 
    fallbackLng: "fr",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
