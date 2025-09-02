import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Products from "./Products";
import Categories from "./Categories";
import Orders from "./Orders";

const Homepage = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("products");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("auth");
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  // API calls
  const fetchCategories = async () => {
    const res = await fetch("http://localhost:5000/api/categories", {
      headers,
    });
    const data = await res.json();
    if (res.ok) setCategories(data);
    else setError(data.message);
  };

  const fetchProducts = async () => {
    const res = await fetch("http://localhost:5000/api/products", { headers });
    const data = await res.json();
    if (res.ok) setProducts(data);
    else setError(data.message);
  };

  const createCategory = async (cat, resetForm) => {
    const res = await fetch("http://localhost:5000/api/categories", {
      method: "POST",
      headers,
      body: JSON.stringify(cat),
    });
    const data = await res.json();
    if (res.ok) {
      setCategories([...categories, data]);
      resetForm({ name: "", description: "" });
    } else setError(data.message);
  };

  const createProduct = async (prod, resetForm) => {
    const res = await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers,
      body: JSON.stringify(prod),
    });
    const data = await res.json();
    if (res.ok) {
      setProducts([...products, data]);
      resetForm({
        name: "",
        description: "",
        price: 0,
        stock: 0,
        category: "",
      });
    } else setError(data.message);
  };

  const updateProduct = async (id, updatedFields) => {
    const res = await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(updatedFields),
    });
    const data = await res.json();
    if (res.ok) setProducts(products.map((p) => (p._id === id ? data : p)));
    else setError(data.message);
  };

  const deleteProduct = async (id) => {
    const res = await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
      headers,
    });
    if (res.ok) setProducts(products.filter((p) => p._id !== id));
    else {
      const data = await res.json();
      setError(data.message);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  return (
    <div>
      <nav style={navbarStyle}>
        <h2 style={{ color: "#fff", margin: 0 }}>Restaurant Admin</h2>
        <div style={{ display: "flex", gap: "20px" }}>
          <button
            style={{
              ...navButton,
              backgroundColor: activeTab === "products" ? "#2980b9" : "#34495e",
            }}
            onClick={() => setActiveTab("products")}
          >
            Products
          </button>
          <button
            style={{
              ...navButton,
              backgroundColor:
                activeTab === "categories" ? "#2980b9" : "#34495e",
            }}
            onClick={() => setActiveTab("categories")}
          >
            Categories
          </button>
          <button
            style={{
              ...navButton,
              backgroundColor: activeTab === "order" ? "#2980b9" : "#34495e",
            }}
            onClick={() => setActiveTab("order")}
          >
            order
          </button>
          <button
            style={{
              ...navButton,
              backgroundColor:
                activeTab === "categories" ? "#2980b9" : "#34495e",
            }}
            onClick={() => {
              localStorage.removeItem("auth");
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      <div style={{ padding: "20px" }}>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {activeTab === "products" && (
          <Products
            products={products}
            categories={categories}
            createProduct={createProduct}
            updateProduct={updateProduct}
            deleteProduct={deleteProduct}
          />
        )}
        {activeTab === "categories" && (
          <Categories categories={categories} createCategory={createCategory} />
        )}
        {activeTab === "order" && <Orders products={products} />}
      </div>
    </div>
  );
};

const navbarStyle = {
  backgroundColor: "#2c3e50",
  padding: "15px 20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const navButton = {
  padding: "10px 15px",
  border: "none",
  borderRadius: "5px",
  color: "#fff",
  cursor: "pointer",
};

export default Homepage;
