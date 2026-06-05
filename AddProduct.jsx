import React, { useState } from "react";
import "./AddProduct.css";

function AddProduct() {
  const [product, setProduct] = useState({
    productName: "",
    sku: "",
    category: "",
    description: "",
    price: "",
    currency: "USD",
    inventoryCount: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      /*
      // Backend API

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8080/api/products",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(product),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create product");
      }

      const data = await response.json();
      */

      console.log("Product Saved", product);

      setMessage("Product created successfully");

      setProduct({
        productName: "",
        sku: "",
        category: "",
        description: "",
        price: "",
        currency: "USD",
        inventoryCount: "",
      });

    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="product-container">

      <div className="page-header">
        <h2>Add Product</h2>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="grid">

          <div className="card">
            <h3>Basic Information</h3>

            <input
              type="text"
              name="productName"
              placeholder="Product Name"
              value={product.productName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="sku"
              placeholder="SKU"
              value={product.sku}
              onChange={handleChange}
              required
            />

            <select
              name="category"
              value={product.category}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Books</option>
              <option>Home</option>
            </select>

            <textarea
              name="description"
              placeholder="Description"
              value={product.description}
              onChange={handleChange}
            />
          </div>

          <div className="card">
            <h3>Pricing & Inventory</h3>

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={product.price}
              onChange={handleChange}
            />

            <select
              name="currency"
              value={product.currency}
              onChange={handleChange}
            >
              <option>USD</option>
              <option>INR</option>
            </select>

            <input
              type="number"
              name="inventoryCount"
              placeholder="Inventory Count"
              value={product.inventoryCount}
              onChange={handleChange}
            />

            <input type="file" />

            <div className="btn-group">
              <button type="submit" className="save-btn">
                Save Product
              </button>

              <button
                type="reset"
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>

            {message && (
              <p className="message">{message}</p>
            )}
          </div>

        </div>

      </form>
    </div>
  );
}

export default AddProduct;