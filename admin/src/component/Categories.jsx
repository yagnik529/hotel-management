import React, { useState } from "react";

export default function Categories({ categories, createCategory }) {
  const [newCategory, setNewCategory] = useState({ name: "", description: "" });

  return (
    <div>
      <h2 style={{ color: "#555" }}>Categories</h2>

      {/* Create category */}
      <div style={formRow}>
        <input
          style={inputStyle}
          placeholder="Category Name"
          value={newCategory.name}
          onChange={(e) =>
            setNewCategory({ ...newCategory, name: e.target.value })
          }
        />
        <input
          style={inputStyle}
          placeholder="Description"
          value={newCategory.description}
          onChange={(e) =>
            setNewCategory({ ...newCategory, description: e.target.value })
          }
        />
        <button
          style={buttonStyle}
          onClick={() => createCategory(newCategory, setNewCategory)}
        >
          Add Category
        </button>
      </div>

      {/* List categories */}
      <div style={gridStyle}>
        {categories.map((cat) => (
          <div key={cat._id} style={cardStyle}>
            <h3>{cat.name}</h3>
            <p>{cat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 🔹 Styles same as Products
const formRow = {
  display: "flex",
  gap: "15px",
  flexWrap: "wrap",
  marginBottom: "20px",
};
const inputStyle = {
  padding: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  minWidth: "150px",
};
const buttonStyle = {
  padding: "10px 15px",
  borderRadius: "5px",
  border: "none",
  backgroundColor: "#2ecc71",
  color: "#fff",
  cursor: "pointer",
};
const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "15px",
  minWidth: "200px",
  backgroundColor: "#f9f9f9",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};
const gridStyle = { display: "flex", gap: "15px", flexWrap: "wrap" };
