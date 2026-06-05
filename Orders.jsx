import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Orders.css";

function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      /*
      // Backend API

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8080/api/customer/orders",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      setOrders(data);
      */

      // Mock Data

      setOrders([
        {
          id: "ORD10045",
          orderDate: "2026-06-01",
          status: "In Transit",
          total: 250,
          tracking: "TRK12345",
        },
        {
          id: "ORD10046",
          orderDate: "2026-06-02",
          status: "Delivered",
          total: 100,
          tracking: "TRK12346",
        },
        {
          id: "ORD10047",
          orderDate: "2026-06-04",
          status: "Pending",
          total: 80,
          tracking: "-",
        },
      ]);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredOrders = orders.filter((order) =>
    order.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="orders-container">
      <div className="navbar">
        <h2>Shop Portal</h2>

        <div className="nav-links">
          <span>Dashboard</span>
          <span>My Orders</span>
          <span>Profile</span>

          <button
            onClick={() => {
              localStorage.clear();
              navigate("/");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="orders-card">
        <h3>My Orders</h3>

        <input
          type="text"
          placeholder="Search Order ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Status</th>
              <th>Total</th>
              <th>Tracking</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.orderDate}</td>
                <td>{order.status}</td>
                <td>${order.total}</td>
                <td>{order.tracking}</td>

                <td>
                  <button
                    onClick={() =>
                      navigate(`/customer/order/${order.id}`)
                    }
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;