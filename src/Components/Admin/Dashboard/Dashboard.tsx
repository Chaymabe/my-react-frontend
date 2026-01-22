import React from "react";
import { useProducts } from "../../../pages/ProductsContext";
import { useTranslation } from "react-i18next";


const Dashboard: React.FC = () => {
  const { products } = useProducts();

  const totalProducts = products.length;

  return (
    <div className="admin-dashboard">
      <h1>Tableau de Bord Administrateur</h1>
      <p>Total produits : {totalProducts}</p>

      <h3>Produits Populaires</h3>
      <ul>
        {products.slice(0, 3).map(p => (
          <li key={p.id}>{p.name} - {p.stock} en stock</li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
