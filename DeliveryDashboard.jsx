import React, { useState, useEffect } from "react";
import "./../styles/DeliveryDashboard.css";

function DeliveryDashboard({ user }) {
  const [deliveries, setDeliveries] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    // Demo data
    const demo = [
      { partnerId: "DP001", orderNo: "ORD1001", customerId: "CUST001", status: "Delivered", failure: "" },
      { partnerId: "DP001", orderNo: "ORD1002", customerId: "CUST002", status: "In Transit", failure: "" },
      { partnerId: "DP001", orderNo: "ORD1003", customerId: "CUST003", status: "Failure", failure: "Customer unavailable" },
    ];
    setDeliveries(demo);
    setFiltered(demo);

    // --- Uncomment when backend ready ---
    /*
    fetch(`http://localhost:8080/api/deliveries?agent=${user.username}`, {
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch deliveries");
        return res.json();
      })
      .then(data => { setDeliveries(data); setFiltered(data); })
      .catch(err => console.error(err));
    */
  }, [user.username]);

  return (
    <div className="delivery-dashboard">
      <h2>{user.username}'s Assigned Deliveries</h2>

      <div className="filters">
        <input type="text" placeholder="Search by Order/Customer/Delivery ID" />
        <select>
          <option>All</option>
          <option>Pending</option>
          <option>In Transit</option>
          <option>Delivered</option>
          <option>Failure</option>
        </select>
        <button className="btn-primary">Apply</button>
        <button className="btn-secondary">Reset</button>
      </div>

      <table className="delivery-table">
        <thead>
          <tr>
            <th>Partner ID</th>
            <th>Order No</th>
            <th>Customer ID</th>
            <th>Status</th>
            <th>Failure Reason</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((d, idx) => (
            <tr key={idx}>
              <td>{d.partnerId}</td>
              <td>{d.orderNo}</td>
              <td>{d.customerId}</td>
              <td>{d.status}</td>
              <td>
                {d.failure ? (
                  <button className="btn-warning">View Reason</button>
                ) : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button className="btn-secondary">Prev</button>
        <span className="pill">Page 1 of 8</span>
        <button className="btn-secondary">Next</button>
      </div>
    </div>
  );
}

export default DeliveryDashboard;
