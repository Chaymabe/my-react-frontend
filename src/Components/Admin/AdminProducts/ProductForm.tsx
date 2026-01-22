// src/Components/Admin/AdminProducts/ProductForm.tsx
import React, { useState, ChangeEvent, FormEvent, useEffect, useRef } from "react";
import { FiX, FiUpload, FiCheck, FiAlertCircle } from "react-icons/fi";
import { Product } from "../../../config/types/products.types";
import "./ProductForm.css";
import { useTranslation } from "react-i18next";

interface ProductFormProps {
  product?: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
  isLoading?: boolean;
}

// Liste des catégories disponibles
const CATEGORIES = [
  "Cuisine",
  "Salle de bain", 
  "Salon",
  "Chambre à coucher",
  "Terrasse"
];

const ProductForm: React.FC<ProductFormProps> = ({ product, onClose, onSave, isLoading = false }) => {
  const [formData, setFormData] = useState<Product>({
    _id: "",
    name: "",
    price: 0,
    category: "",
    stock: 0,
    description: "",
    isPromo: false,
    image: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof Product, string>>>({});
  const [touched, setTouched] = useState<Set<keyof Product>>(new Set());
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string>("");
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileInputId] = React.useState(() => `file-upload-${Math.random().toString(36).substr(2, 9)}`);

  // Initialisation du formulaire avec les données du produit
  useEffect(() => {
    if (product) {
      setFormData({
        _id: product._id || "",
        name: product.name || "",
        price: product.price || 0,
        category: product.category || "",
        stock: product.stock || 0,
        description: product.description || "",
        isPromo: product.isPromo || false,
        image: product.image || "",
      });
    } else {
      // Réinitialisation pour un nouveau produit
      setFormData({
        _id: "",
        name: "",
        price: 0,
        category: "",
        stock: 0,
        description: "",
        isPromo: false,
        image: "",
      });
    }
    setErrors({});
    setTouched(new Set());
    setUploadProgress(0);
    setIsUploading(false);
    setUploadError("");
  }, [product]);

  // Validation du formulaire
  const validateField = (name: keyof Product, value: any): string => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Le nom est obligatoire";
        if (value.length < 2) return "Le nom doit contenir au moins 2 caractères";
        if (value.length > 100) return "Le nom ne peut pas dépasser 100 caractères";
        return "";
      
      case "price":
        if (value < 0) return "Le prix ne peut pas être négatif";
        if (value > 1000000) return "Le prix est trop élevé";
        if (!value && value !== 0) return "Le prix est obligatoire";
        return "";
      
      case "category":
        if (!value.trim()) return "La catégorie est obligatoire";
        if (value.length < 2) return "La catégorie doit contenir au moins 2 caractères";
        return "";
      
      case "stock":
        if (value < 0) return "Le stock ne peut pas être négatif";
        if (!Number.isInteger(Number(value))) return "Le stock doit être un nombre entier";
        return "";
      
      case "description":
        if (value.length > 1000) return "La description ne peut pas dépasser 1000 caractères";
        return "";
      
      default:
        return "";
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof Product, string>> = {};
    
    (Object.keys(formData) as Array<keyof Product>).forEach(key => {
      if (key !== "_id" && key !== "isPromo" && key !== "image") {
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const { name, value, type } = target;
    const fieldName = name as keyof Product;

    let processedValue: any = value;

    if (type === "number") {
      processedValue = value === "" ? 0 : parseFloat(value);
    } else if (type === "checkbox") {
      processedValue = (target as HTMLInputElement).checked;
    }

    setFormData(prev => ({
      ...prev,
      [fieldName]: processedValue
    }));

    // Validation en temps réel après modification
    if (touched.has(fieldName)) {
      const error = validateField(fieldName, processedValue);
      setErrors(prev => ({
        ...prev,
        [fieldName]: error
      }));
    }
  };

  const handleBlur = (field: keyof Product) => {
    setTouched(prev => new Set(prev).add(field));
    const error = validateField(field, formData[field]);
    setErrors(prev => ({
      ...prev,
      [field]: error
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Marquer tous les champs comme touchés pour afficher toutes les erreurs
    const allFields = ["name", "price", "category", "stock", "description"] as Array<keyof Product>;
    setTouched(new Set(allFields));
    
    if (!validateForm()) {
      return;
    }

    try {
      await onSave(formData);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
    }
  };

  // Validation du fichier
  const validateFile = (file: File): boolean => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      setUploadError('Veuillez sélectionner une image valide (JPG, PNG, WebP, GIF, SVG)');
      return false;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('L\'image ne doit pas dépasser 5MB');
      return false;
    }

    setUploadError("");
    return true;
  };

  // Upload réel vers le serveur
  const uploadImageToServer = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      setIsUploading(true);
      setUploadProgress(0);
      setUploadError("");
      
      const xhr = new XMLHttpRequest();
      
      // Suivre la progression
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = (e.loaded / e.total) * 100;
          setUploadProgress(Math.round(percentComplete));
        }
      });
      
      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          try {
            const response = JSON.parse(xhr.responseText);
            setIsUploading(false);
            setUploadProgress(0);
            resolve(response.imageUrl);
          } catch (error) {
            reject(new Error('Réponse du serveur invalide'));
          }
        } else {
          reject(new Error(`Upload échoué: ${xhr.status}`));
        }
      });
      
      xhr.addEventListener('error', () => {
        reject(new Error('Erreur réseau lors de l\'upload'));
        setIsUploading(false);
      });
      
      // Créer FormData pour l'upload
      const formData = new FormData();
      formData.append('image', file);
      
      xhr.open('POST', 'http://localhost:5000/api/upload');
      xhr.send(formData);
    });
  };

  // Simulation d'upload (fallback si le serveur n'est pas disponible)
  const simulateUpload = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      setIsUploading(true);
      setUploadProgress(0);
      setUploadError("");
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            const imageUrl = URL.createObjectURL(file);
            setTimeout(() => {
              setIsUploading(false);
              setUploadProgress(0);
            }, 500);
            resolve(imageUrl);
            return 100;
          }
          return prev + 10;
        });
      }, 50);
    });
  };

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      if (!validateFile(file)) return;

      try {
        // Essayer l'upload réel d'abord, puis fallback sur la simulation
        const imageUrl = await uploadImageToServer(file);
        setFormData(prev => ({ ...prev, image: imageUrl }));
        setErrors(prev => ({ ...prev, image: "" }));
      } catch (error) {
        console.warn("Upload serveur échoué, utilisation de la simulation:", error);
        // Fallback sur la simulation
        const imageUrl = await simulateUpload(file);
        setFormData(prev => ({ ...prev, image: imageUrl }));
        setErrors(prev => ({ ...prev, image: "" }));
      }
    }
  };

  // Gestion du drag & drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      
      if (!validateFile(file)) return;

      try {
        const imageUrl = await uploadImageToServer(file);
        setFormData(prev => ({ ...prev, image: imageUrl }));
        setErrors(prev => ({ ...prev, image: "" }));
      } catch (error) {
        console.warn("Upload serveur échoué, utilisation de la simulation:", error);
        const imageUrl = await simulateUpload(file);
        setFormData(prev => ({ ...prev, image: imageUrl }));
        setErrors(prev => ({ ...prev, image: "" }));
      }
    }
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, image: "" }));
    setUploadProgress(0);
    setIsUploading(false);
    setUploadError("");
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const getFieldClassName = (fieldName: keyof Product): string => {
    const baseClass = "form-field";
    const hasError = touched.has(fieldName) && errors[fieldName];
    return hasError ? `${baseClass} error` : baseClass;
  };

  const isFormValid = 
    formData.name.trim() !== "" &&
    formData.price > 0 &&
    formData.category.trim() !== "" &&
    formData.stock >= 0 &&
    !errors.name &&
    !errors.price &&
    !errors.category &&
    !errors.stock;

  return (
    <div className="product-form-overlay">
      <div className="product-form-container">
        <form className="product-form" onSubmit={handleSubmit} aria-label="Formulaire d'édition de produit">
          <div className="form-header">
            <h2 className="form-title">
              {product ? "Modifier le produit" : "Nouveau produit"}
            </h2>
            <button 
              type="button" 
              className="close-button"
              onClick={onClose}
              aria-label="Fermer le formulaire"
              title="Fermer"
              disabled={isLoading}
            >
              <FiX aria-hidden="true" />
            </button>
          </div>

          <div className="form-content">
            {/* Nom du produit */}
            <div className={getFieldClassName("name")}>
              <label htmlFor="name" className="form-label">
                Nom du produit *
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={() => handleBlur("name")}
                placeholder="Ex: iPhone 14 Pro"
                className="form-input"
                disabled={isLoading}
                aria-required="true"
                aria-describedby={errors.name ? "name-error" : undefined}
                title="Entrez le nom du produit"
              />
              {touched.has("name") && errors.name && (
                <span id="name-error" className="error-message" role="alert">{errors.name}</span>
              )}
            </div>

            {/* Prix et Stock */}
            <div className="form-row">
              <div className={getFieldClassName("price")}>
                <label htmlFor="price" className="form-label">
                  Prix (€) *
                </label>
                <input
                  id="price"
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  onBlur={() => handleBlur("price")}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className="form-input"
                  disabled={isLoading}
                  aria-required="true"
                  aria-describedby={errors.price ? "price-error" : undefined}
                  title="Entrez le prix du produit"
                />
                {touched.has("price") && errors.price && (
                  <span id="price-error" className="error-message" role="alert">{errors.price}</span>
                )}
              </div>

              <div className={getFieldClassName("stock")}>
                <label htmlFor="stock" className="form-label">
                  Stock *
                </label>
                <input
                  id="stock"
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  onBlur={() => handleBlur("stock")}
                  placeholder="0"
                  min="0"
                  className="form-input"
                  disabled={isLoading}
                  aria-required="true"
                  aria-describedby={errors.stock ? "stock-error" : undefined}
                  title="Entrez la quantité en stock"
                />
                {touched.has("stock") && errors.stock && (
                  <span id="stock-error" className="error-message" role="alert">{errors.stock}</span>
                )}
              </div>
            </div>

            {/* Catégorie */}
            <div className={getFieldClassName("category")}>
              <label htmlFor="category" className="form-label">
                Catégorie *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                onBlur={() => handleBlur("category")}
                className="form-select"
                disabled={isLoading}
                aria-required="true"
                aria-describedby={errors.category ? "category-error" : undefined}
                title="Sélectionnez une catégorie"
              >
                <option value="">Sélectionnez une catégorie</option>
                {CATEGORIES.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {touched.has("category") && errors.category && (
                <span id="category-error" className="error-message" role="alert">{errors.category}</span>
              )}
            </div>

            {/* Description */}
            <div className={getFieldClassName("description")}>
              <label htmlFor="description" className="form-label">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                onBlur={() => handleBlur("description")}
                placeholder="Description détaillée du produit..."
                rows={4}
                className="form-textarea"
                disabled={isLoading}
                aria-describedby={errors.description ? "description-error description-count" : "description-count"}
                title="Entrez une description du produit"
              />
              <div id="description-count" className="character-count">
                {formData.description.length}/1000 caractères
              </div>
              {touched.has("description") && errors.description && (
                <span id="description-error" className="error-message" role="alert">{errors.description}</span>
              )}
            </div>

            {/* Promotion */}
            <div className="form-checkbox">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="isPromo"
                  checked={formData.isPromo}
                  onChange={handleChange}
                  className="checkbox-input"
                  disabled={isLoading}
                  aria-label="Produit en promotion"
                  title="Cochez si le produit est en promotion"
                />
                <span className="checkbox-custom" aria-hidden="true"></span>
                Produit en promotion
              </label>
            </div>

            {/* SECTION UPLOAD D'IMAGE AVEC ACCESSIBILITÉ CORRIGÉE */}
            <div className="form-section">
              <label className="form-label">Image du produit</label>
              <div className="image-upload-container">
                <label htmlFor={fileInputId} className="sr-only">
                  Sélectionner une image pour le produit
                </label>
                <input
                  id={fileInputId}
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                  style={{ display: 'none' }}
                  disabled={isLoading || isUploading}
                  aria-label="Sélectionner une image pour le produit"
                  title="Sélectionner une image"
                />
                
                {!formData.image ? (
                  <div 
                    className={`upload-area ${isDragOver ? 'drag-over' : ''} ${isUploading ? 'uploading' : ''} ${uploadError ? 'error' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    {isUploading ? (
                      <div className="upload-progress-container">
                        <div className="upload-progress-bar">
                          <div 
                            className="upload-progress-fill" 
                            style={{ width: `${uploadProgress}%` }}
                          ></div>
                        </div>
                        <div className="upload-progress-text">
                          <span className="upload-progress-percent">{uploadProgress}%</span>
                          <span>Upload en cours...</span>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={handleUploadClick}
                        className="upload-image-button"
                        disabled={isLoading}
                        aria-label="Choisir une image pour le produit"
                        title="Cliquez pour choisir une image ou glissez-déposez une image ici"
                      >
                        <FiUpload className="upload-icon" aria-hidden="true" />
                        <span>{isDragOver ? 'Déposez l\'image ici' : 'Choisir une image'}</span>
                        <span className="upload-drag-text">ou glissez-déposez une image</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="image-preview-container">
                    <div className="image-preview">
                      <img 
                        src={formData.image as string} 
                        alt="Aperçu du produit" 
                        className="preview-image"
                      />
                      <button
                        type="button"
                        className="remove-image-button"
                        onClick={removeImage}
                        disabled={isLoading}
                        aria-label="Supprimer l'image du produit"
                        title="Supprimer l'image"
                      >
                        <FiX aria-hidden="true" />
                      </button>
                    </div>
                    <div className="image-upload-actions">
                      <button
                        type="button"
                        onClick={handleUploadClick}
                        className="change-image-button"
                        disabled={isLoading}
                        aria-label="Changer l'image du produit"
                        title="Changer l'image"
                      >
                        <FiUpload className="change-icon" aria-hidden="true" />
                        Changer l'image
                      </button>
                      <div className="upload-success">
                        <FiCheck className="success-icon" aria-hidden="true" />
                        <span>Image téléchargée</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {uploadError && (
                  <div className="upload-error" role="alert">
                    <FiAlertCircle className="error-icon" aria-hidden="true" />
                    <span>{uploadError}</span>
                  </div>
                )}
                
                <div className="upload-help">
                  <p>Formats supportés: JPG, PNG, WebP, GIF, SVG • Taille max: 5MB</p>
                </div>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={onClose}
              className="cancel-button"
              disabled={isLoading}
              aria-label="Annuler et fermer le formulaire"
              title="Annuler"
            >
              Annuler
            </button>
            
            <button
              type="submit"
              className="confirm-button"
              disabled={isLoading || !isFormValid || isUploading}
              aria-label={product ? "Confirmer la modification du produit" : "Confirmer l'ajout du nouveau produit"}
              title={product ? "Enregistrer les modifications" : "Ajouter le nouveau produit"}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner" aria-hidden="true"></span>
                  Traitement en cours...
                </>
              ) : product ? (
                <>
                  <span className="icon" aria-hidden="true">✓</span>
                  Confirmer la modification
                </>
              ) : (
                <>
                  <span className="icon" aria-hidden="true">+</span>
                  Confirmer l'ajout
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;