import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./OrderDetails.css";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  useEffect(() => {
    loadOrderDetails();
  }, []);

  const loadOrderDetails = async () => {
    try {
      /*
      // Backend API

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8080/api/orders/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      setOrder(data);
      */

      // Mock Data

      setOrder({
        orderId: id,
        orderDate: "2026-06-01",
        status: "Delivered",
        totalAmount: 250,
        estimatedDelivery: "2026-06-05",
        trackingNumber: "TRK12345",
        paymentMethod: "**** **** **** 1234",
        shippingAddress:
          "123 Main Street, New York, NY 10001",
        items: [
          {
            productName: "Product A",
            quantity: 2,
            price: 50,
            total: 100,
          },
          {
            productName: "Product B",
            quantity: 3,
            price: 50,
            total: 150,
          },
        ],
      });
    } catch (error) {
      console.error(error);
    }
  };

  if (!order) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="order-details-container">

      <div className="navbar">
        <h2>Shop Portal</h2>

        <div className="nav-links">
          <button
            onClick={() =>
              navigate("/customer/orders")
            }
          >
            Back to Orders
          </button>
        </div>
      </div>

      <div className="details-grid">

        <div className="card">
          <h3>Order Summary</h3>

          <p>
            <strong>Order ID:</strong>{" "}
            {order.orderId}
          </p>

          <p>
            <strong>Order Date:</strong>{" "}
            {order.orderDate}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {order.status}
          </p>

          <p>
            <strong>Total Amount:</strong> $
            {order.totalAmount}
          </p>

          <p>
            <strong>Estimated Delivery:</strong>{" "}
            {order.estimatedDelivery}
          </p>
        </div>

        <div className="card">
          <h3>Shipping & Billing</h3>

          <p>
            <strong>Shipping Address:</strong>
          </p>

          <p>{order.shippingAddress}</p>

          <p>
            <strong>Tracking Number:</strong>{" "}
            {order.trackingNumber}
          </p>

          <p>
            <strong>Payment Method:</strong>{" "}
            {order.paymentMethod}
          </p>
        </div>

      </div>

      <div className="card items-card">
        <h3>Ordered Items</h3>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Unit Price</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {order.items.map((item, index) => (
              <tr key={index}>
                <td>{item.productName}</td>
                <td>{item.quantity}</td>
                <td>${item.price}</td>
                <td>${item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default OrderDetails;