import React, { useState } from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import autoTable from "jspdf-autotable";

export default function Orders({ products }) {
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Add product to cart
  const addToCart = () => {
    if (!selectedProduct || quantity <= 0) return;
    const prod = products.find((p) => p._id === selectedProduct);
    if (!prod) return;

    const existing = cart.find((c) => c._id === prod._id);
    if (existing) {
      setCart(
        cart.map((c) =>
          c._id === prod._id ? { ...c, quantity: c.quantity + quantity } : c
        )
      );
    } else {
      setCart([...cart, { ...prod, quantity }]);
    }
    setSelectedProduct("");
    setQuantity(1);
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((c) => c._id !== id));
  };

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Generate PDF Bill
  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Hotel Management - Bill Receipt", 14, 20);

    const tableData = cart.map((item, i) => [
      i + 1,
      item.name,
      item.quantity,
      `$${item.price}`,
      `$${item.price * item.quantity}`,
    ]);

    autoTable(doc, {
      head: [["#", "Product", "Qty", "Price", "Total"]],
      body: tableData,
      startY: 30,
    });

    doc.text(`Grand Total: $${total}`, 14, doc.lastAutoTable.finalY + 10);

    doc.save("bill.pdf");
  };

  return (
    <div>
      <h2 style={{ color: "#555" }}>Orders</h2>

      {/* Add product to cart */}
      <div style={formRow}>
        <select
          style={inputStyle}
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
        >
          <option value="">Select Product</option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} (${p.price})
            </option>
          ))}
        </select>
        <input
          style={inputStyle}
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
        <button style={buttonStyle} onClick={addToCart}>
          Add to Cart
        </button>
      </div>

      {/* Cart Table */}
      {cart.length > 0 ? (
        <div>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, i) => (
                <tr key={item._id}>
                  <td>{i + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                  <td>${item.price * item.quantity}</td>
                  <td>
                    <button
                      style={{
                        ...buttonStyle,
                        backgroundColor: "#e74c3c",
                        padding: "5px 10px",
                      }}
                      onClick={() => removeFromCart(item._id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ marginTop: "15px" }}>Total: ${total}</h3>

          <button
            style={{
              ...buttonStyle,
              backgroundColor: "#3498db",
              marginTop: "10px",
            }}
            onClick={generatePDF}
          >
            Download Bill (PDF)
          </button>
        </div>
      ) : (
        <p>No products in cart</p>
      )}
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
const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "20px",
};
