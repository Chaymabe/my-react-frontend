// src/Components/Admin/AdminProducts/AdminProducts.tsx
import React, { useState } from "react";
import { FiEdit, FiTrash2, FiPlus, FiSearch, FiFilter } from "react-icons/fi";
import DataTable, { Column } from "./DataTable";
import ProductForm from "./ProductForm";
import { Product } from "../../../config/types/products.types";
import "./AdminProducts.css";
import { useProducts } from "../../../pages/ProductsContext";
import { useTranslation } from "react-i18next";

const AdminProducts: React.FC = () => {
  const { products, setProducts } = useProducts();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const categories = ["all", ...new Set(products.map(p => p.category))];

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) return;

    try {
      setIsLoading(true);
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProducts(products.filter(p => p._id !== id));
      } else {
        alert("Erreur lors de la suppression");
      }
    } catch (error) {
      alert("Erreur réseau lors de la suppression");
    } finally {
      setIsLoading(false);
    }
  };

  const isDataUrl = (str: string): boolean =>
    typeof str === "string" && str.startsWith("data:");

  const isRemoteUrl = (str: string): boolean =>
    typeof str === "string" &&
    (str.startsWith("http://") || str.startsWith("https://"));

  const handleSave = async (productData: Product) => {
    try {
      setIsLoading(true);

      const formData = new FormData();

      Object.keys(productData).forEach(key => {
        if (key !== "image" && key !== "_id") {
          const value = (productData as any)[key];
          if (value !== null && value !== undefined) {
            formData.append(key, value.toString());
          }
        }
      });

      if (productData.image) {
        if (isDataUrl(productData.image)) {
          const response = await fetch(productData.image);
          const blob = await response.blob();
          formData.append("image", blob, "product-image.jpg");
        } else if (isRemoteUrl(productData.image)) {
          formData.append("imageUrl", productData.image);
        } else {
          formData.append("image", productData.image as any);
        }
      }

      const url =
        editingProduct && editingProduct._id
          ? `http://localhost:5000/api/products/${editingProduct._id}`
          : "http://localhost:5000/api/products";

      const method = editingProduct ? "PUT" : "POST";

      const response = await fetch(url, { method, body: formData });

      if (response.ok) {
        const savedProduct = await response.json();

        if (editingProduct) {
          setProducts(
            products.map(p => (p._id === savedProduct._id ? savedProduct : p))
          );
        } else {
          setProducts([...products, savedProduct]);
        }

        setShowForm(false);
        setEditingProduct(null);
      } else {
        alert("Erreur lors de la sauvegarde");
      }
    } catch (error) {
      alert("Erreur réseau lors de la sauvegarde");
    } finally {
      setIsLoading(false);
    }
  };

  const columns: Column<Product>[] = [
    {
      key: "_id",
      label: "ID",
      render: p => <span className="product-id">#{p._id?.slice(-6)}</span>,
    },
    {
      key: "name",
      label: "Nom",
      render: p => <span className="product-name">{p.name}</span>,
    },
    {
      key: "price",
      label: "Prix",
      render: p => (
        <div className="price-container">
          <span className={`price ${p.isPromo ? "promo-price" : ""}`}>
            {p.price.toFixed(2)} Dt
          </span>
          {p.isPromo && <span className="promo-badge">PROMO</span>}
        </div>
      ),
    },
    {
      key: "category",
      label: "Catégorie",
      render: p => <span className="category-tag">{p.category}</span>,
    },
    {
      key: "stock",
      label: "Stock",
      render: p => (
        <span
          className={`stock-badge ${
            p.stock > 10
              ? "in-stock"
              : p.stock > 0
              ? "low-stock"
              : "out-of-stock"
          }`}
        >
          {p.stock} unités
        </span>
      ),
    },
    {
      key: "image",
      label: "Image",
      render: p =>
        p.image ? (
          <div className="product-image-container">
            <img
              src={p.image}
              alt={p.name}
              className="product-image"
              onError={e => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        ) : (
          <div className="no-image">-</div>
        ),
    },
  ];

  return (
    <div className="admin-products">
      <header className="admin-header">
        <div className="header-content">
          <div className="header-title">
            <h1>Gestion des Produits</h1>
            <p>{products.length} produits au total</p>
          </div>

          <button
            className="btn-primary"
            onClick={() => setShowForm(true)}
            disabled={isLoading}
            aria-label="Ajouter un nouveau produit"
          >
            <FiPlus /> Nouveau Produit
          </button>
        </div>
      </header>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onClose={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
          isLoading={isLoading}
        />
      )}

      {!showForm && (
        <>
          <div className="filters-container">
            <div className="search-box">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            {/* FIX ACCESSIBILITÉ SELECT */}
            <div className="filter-group">
              <FiFilter className="filter-icon" />
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
                className="filter-select"
                aria-label="Filtrer par catégorie"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === "all" ? "Toutes les catégories" : cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-container">
            <DataTable
              columns={columns}
              data={filteredProducts}
              actions={product => (
                <div className="action-buttons">
                  {/* FIX ACCESSIBILITÉ BUTTONS */}
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(product)}
                    aria-label={`Modifier le produit ${product.name}`}
                  >
                    <FiEdit />
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => product._id && handleDelete(product._id)}
                    aria-label={`Supprimer le produit ${product.name}`}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              )}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default AdminProducts;

