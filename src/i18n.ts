// src/i18n.ts
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      // Navbar
      "navbar.logoAlt": "Besbes Lighting Logo",
      "navbar.brand": "BesbesLighting",
      "navbar.searchPlaceholder": "Search lighting products...",
      "navbar.searchAriaLabel": "Search lighting products",
      "navbar.languageSelector": "Select language",
      "navbar.links.home": "Home",
      "navbar.links.products": "Products",
      "navbar.links.about": "About",
      "navbar.links.contact": "Contact",
      "navbar.links.admin": "Admin",
      "navbar.logout": "Logout",
      "login.googleButton": "Login with Google",
      
      "products.names.modern": "Modern",
      "products.names.lamp": "Lamp",
      "products.names.wallSconce": "Wall Sconce",
      "products.names.solarPathLights": "Solar Powered Path Lights",
      "bestsellers.addToCart": "Add to Cart",
      "bestsellers.title": "Don't miss your chance!",

      // Products
      "products.title": "Our Products",
      "products.addToCart": "Add to Cart",
      "products.promo": "On Sale!",
      "products.currency": "TND",
      "products.viewDetails": "View Details",
      "products.outOfStock": "Out of Stock",
      "products.inStock": "in stock",
      "products.noResults": "No products match your filters",

      // Filters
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

      // Cart
      "cart.open": "Open cart",
      "cart.openWithCount": "Open cart ({{count}} items)",
      "cart.removeItem": "Remove {{item}} from cart",
      "cart.total": "Total",
      "cart.quantity": "Quantity",
      "cart.empty": "Your cart is empty",
      "cart.continueShopping": "Continue shopping",
      "cart.checkout": "Checkout",
      "cart.successOrder": "Order successfully placed! Total: {{total}} TND",
      "cart.loginRequired": "You must be logged in to place an order.",
      "cart.stockExceeded": "Insufficient stock. Maximum {{stock}} available.",
      
      // NOUVELLES CLÉS
      "cart.titleWithCount": "Your Cart ({{count}} items)", // Clé pour CartHeader
      "cart.fillRequiredFields": "Please fill in all required fields (*).",
      "cart.itemsList": "Order Items",
      "cart.shippingDetails": "Delivery Information",
      "cart.requiredFieldsNotice": "Required fields are marked with an asterisk (*)",
      "cart.fullName": "Full Name",
      "cart.phone": "Phone Number",
      "cart.address": "Delivery Address",
      "cart.city": "City",
      "cart.zipCode": "Zip Code",
      "cart.notes": "Delivery Notes (optional)",
      "cart.fullNamePlaceholder": "First and Last Name",
      "cart.phonePlaceholder": "Ex: 5x xxx xxx",
      "cart.addressPlaceholder": "Street, House/Apartment Number",
      "cart.cityPlaceholder": "City",
      "cart.zipCodePlaceholder": "Ex: 4000",
      "cart.notesPlaceholder": "Ex: Leave the package with the neighbor.",
      

      // Modal
      "modal.close": "Close details", // Utilisée pour le bouton de fermeture du panier

      // Categories
      "categories.kitchen": "Kitchen",
      "categories.bathroom": "Bathroom",
      "categories.livingRoom": "Living Room",
      "categories.bedroom": "Bedroom",
      "categories.terrace": "Terrace",

      // Hero
      "hero.title": "Illuminate Your World",
      "hero.subtitle": "Discover our exclusive collections to transform your space with exceptional lighting",
      "hero.exploreButton": "Explore Collection",
      "hero.loginButton": "Login",

      // Login / Signup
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
      "login.loading": "Loading..."
    }
  },
  fr: {
    translation: {
      // Navbar
      "navbar.logoAlt": "Logo Besbes Lighting",
      "navbar.brand": "BesbesLighting",
      "navbar.searchPlaceholder": "Rechercher des produits d'éclairage...",
      "navbar.searchAriaLabel": "Rechercher des produits d'éclairage",
      "navbar.languageSelector": "Choisir la langue",
      "navbar.links.home": "Accueil",
      "navbar.links.products": "Produits",
      "navbar.links.about": "À propos",
      "navbar.links.contact": "Contact",
      "navbar.links.adminProducts": "Produits Admin",
      "navbar.logout": "Déconnecter",
      "products.names.modern": "Moderne",
      "products.names.lamp": "Lampe",
      "products.names.wallSconce": "Applique Murale",
      "products.names.solarPathLights": "Lampes Solaires pour Chemin",

      // Products
      "products.title": "Nos Produits",
      "products.addToCart": "Ajouter au panier",
      "products.promo": "En promotion !",
      "products.currency": "DT",
      "products.viewDetails": "Voir détails",
      "products.outOfStock": "Rupture de stock",
      "products.inStock": "en stock",
      "products.noResults": "Aucun produit ne correspond à vos filtres",

      // Filters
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

      // Cart
      "cart.open": "Ouvrir le panier",
      "cart.openWithCount": "Ouvrir le panier ({{count}} articles)",
      "cart.removeItem": "Supprimer {{item}} du panier",
      "bestsellers.title": "Ne ratez pas votre chance !",
      "cart.total": "Total",
      "cart.quantity": "Quantité",
      "cart.empty": "Votre panier est vide",
      "cart.continueShopping": "Continuer vos achats",
      "cart.checkout": "Commander",
      "cart.successOrder": "Commande passée avec succès ! Total : {{total}} DT",
      "cart.loginRequired": "Vous devez être connecté pour passer une commande.",
      "stockExceeded": "Stock insuffisant. Maximum {{stock}} disponible(s).",
      
      // NOUVELLES CLÉS
      "cart.titleWithCount": "Votre Panier ({{count}} articles)", // Clé pour CartHeader
      "cart.fillRequiredFields": "Veuillez remplir tous les champs obligatoires (*).",
      "cart.itemsList": "Articles de la Commande",
      "cart.shippingDetails": "Informations de Livraison",
      "cart.requiredFieldsNotice": "Les champs obligatoires sont marqués d'un astérisque (*)",
      "cart.fullName": "Nom et Prénom",
      "cart.phone": "Numéro de Téléphone",
      "cart.address": "Adresse Complète",
      "cart.city": "Ville",
      "cart.zipCode": "Code Postal",
      "cart.notes": "Notes de Livraison (facultatif)",
      "cart.fullNamePlaceholder": "Prénom et Nom de Famille",
      "cart.phonePlaceholder": "Ex: 5x xxx xxx",
      "cart.addressPlaceholder": "Rue, Numéro de la maison/appartement",
      "cart.cityPlaceholder": "Ville",
      "cart.zipCodePlaceholder": "Ex: 4000",
      "cart.notesPlaceholder": "Ex: Laisser le colis chez le voisin.",

      // Modal
      "modal.close": "Fermer la fenêtre de détails",

      // Categories
      "categories.kitchen": "Cuisine",
      "categories.bathroom": "Salle de bain",
      "categories.livingRoom": "Salon",
      "categories.bedroom": "Chambre à coucher",
      "categories.terrace": "Terrasse",
      "login.googleButton": "Se connecter avec Google",
      
      // Hero
      "hero.title": "Illuminez votre monde",
      "hero.subtitle": "Découvrez nos collections exclusives pour transformer votre espace avec une lumière d'exception",
      "hero.exploreButton": "Explorer la collection",
      "hero.loginButton": "Se connecter",
      
      // Login / Signup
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
      "bestsellers.addToCart": "Ajouter au panier",
      "login.loading": "Chargement..."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "fr", // langue par défaut
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

export default i18n;