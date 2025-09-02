import React, { useState } from "react";
import Modal from "./Modal";

export default function Products({
  products,
  categories,
  createProduct,
  updateProduct,
  deleteProduct,
}) {
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    category: "",
  });

  const [editingProduct, setEditingProduct] = useState(null);

  // 🔹 Filter states
  const [filters, setFilters] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
    minStock: "",
    maxStock: "",
  });

  // 🔹 Apply filters
  const filteredProducts = products.filter((prod) => {
    const matchCategory =
      !filters.category || prod.category === filters.category;
    const matchPrice =
      (!filters.minPrice || prod.price >= Number(filters.minPrice)) &&
      (!filters.maxPrice || prod.price <= Number(filters.maxPrice));
    const matchStock =
      (!filters.minStock || prod.stock >= Number(filters.minStock)) &&
      (!filters.maxStock || prod.stock <= Number(filters.maxStock));

    return matchCategory && matchPrice && matchStock;
  });

  return (
    <div>
      <h2 style={{ color: "#555" }}>Products</h2>

      {/* Create product */}
      <div style={formRow}>
        <input
          style={inputStyle}
          placeholder="Product Name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({ ...newProduct, name: e.target.value })
          }
        />
        <input
          style={inputStyle}
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) =>
            setNewProduct({ ...newProduct, description: e.target.value })
          }
        />
        <input
          style={inputStyle}
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: Number(e.target.value) })
          }
        />
        <input
          style={inputStyle}
          type="number"
          placeholder="Stock"
          value={newProduct.stock}
          onChange={(e) =>
            setNewProduct({ ...newProduct, stock: Number(e.target.value) })
          }
        />
        <select
          style={inputStyle}
          value={newProduct.category}
          onChange={(e) =>
            setNewProduct({ ...newProduct, category: e.target.value })
          }
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
        <button
          style={buttonStyle}
          onClick={() => createProduct(newProduct, setNewProduct)}
        >
          Add Product
        </button>
      </div>

      {/* 🔹 Filter Bar */}
      <div style={{ ...formRow, marginTop: "20px" }}>
        <select
          style={inputStyle}
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="">Filter by Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          style={inputStyle}
          type="number"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
        />
        <input
          style={inputStyle}
          type="number"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
        />

        <input
          style={inputStyle}
          type="number"
          placeholder="Min Stock"
          value={filters.minStock}
          onChange={(e) => setFilters({ ...filters, minStock: e.target.value })}
        />
        <input
          style={inputStyle}
          type="number"
          placeholder="Max Stock"
          value={filters.maxStock}
          onChange={(e) => setFilters({ ...filters, maxStock: e.target.value })}
        />

        <button
          style={{ ...buttonStyle, backgroundColor: "#aaa" }}
          onClick={() =>
            setFilters({
              category: "",
              minPrice: "",
              maxPrice: "",
              minStock: "",
              maxStock: "",
            })
          }
        >
          Reset
        </button>
      </div>

      {/* List filtered products */}
      <div style={gridStyle}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((prod) => (
            <div key={prod._id} style={cardStyle}>
              <h3>{prod.name}</h3>
              <p>{prod.description}</p>
              <p>Price: ${prod.price}</p>
              <p>Stock: {prod.stock}</p>
              <p>
                Category:{" "}
                {categories.find((c) => c._id === prod.category)?.name ||
                  "Unknown"}
              </p>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  style={{ ...buttonStyle, backgroundColor: "#e74c3c" }}
                  onClick={() => deleteProduct(prod._id)}
                >
                  Delete
                </button>
                <button
                  style={{ ...buttonStyle, backgroundColor: "#3498db" }}
                  onClick={() => setEditingProduct(prod)}
                >
                  Edit
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products match the filters.</p>
        )}
      </div>

      {/* Edit Modal */}
      <Modal isOpen={!!editingProduct} onClose={() => setEditingProduct(null)}>
        {editingProduct && (
          <div>
            <h3>Edit Product</h3>
            <input
              style={inputStyle}
              placeholder="Product Name"
              value={editingProduct.name}
              onChange={(e) =>
                setEditingProduct({ ...editingProduct, name: e.target.value })
              }
            />
            <input
              style={inputStyle}
              placeholder="Description"
              value={editingProduct.description}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  description: e.target.value,
                })
              }
            />
            <input
              style={inputStyle}
              type="number"
              placeholder="Price"
              value={editingProduct.price}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  price: Number(e.target.value),
                })
              }
            />
            <input
              style={inputStyle}
              type="number"
              placeholder="Stock"
              value={editingProduct.stock}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  stock: Number(e.target.value),
                })
              }
            />
            <select
              style={inputStyle}
              value={editingProduct.category}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  category: e.target.value,
                })
              }
            >
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
              <button
                style={buttonStyle}
                onClick={() => {
                  updateProduct(editingProduct._id, editingProduct);
                  setEditingProduct(null);
                }}
              >
                Save
              </button>
              <button
                style={{ ...buttonStyle, backgroundColor: "#aaa" }}
                onClick={() => setEditingProduct(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// 🔹 Styles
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

const gridStyle = {
  display: "flex",
  gap: "15px",
  flexWrap: "wrap",
};
