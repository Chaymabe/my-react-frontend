// src/Components/UploadButton.tsx
import React from "react";

interface UploadButtonProps {
  onUploadComplete: (url: string) => void;
}

const UploadButton: React.FC<UploadButtonProps> = ({ onUploadComplete }) => {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("http://localhost:5000/api/upload/image", {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      onUploadComplete(data.url);
    } catch (err) {
      console.error("Erreur upload:", err);
    }
  };

  return (
    <label style={{ cursor: "pointer", color: "#007bff" }}>
      Sélectionner une image
      <input
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
    </label>
  );
};

export default UploadButton;
