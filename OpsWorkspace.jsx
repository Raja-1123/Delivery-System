import React, { useState, useEffect } from "react";
import "./../styles/OpsWorkspace.css";

function OpsWorkspace() {
  const [order, setOrder] = useState(null);

  const fetchDetails = async () => {
    // Demo data
    const demoOrder = {
      id: "ORD10045",
      customer: "John Doe",
      address: "123 Main Street, Apt 5B",
      phone: "+1 555 *** 4567",
      failureReason: "Customer unavailable",
      remarks: "Customer not reachable",
      attemptNumber: 3,
      attempts: [
        { attempt: 1, date: "2026-06-01", status: "Failure", remarks: "Incorrect address" },
        { attempt: 2, date: "2026-06-03", status: "Failure", remarks: "Customer unavailable" }
      ]
    };
    setOrder(demoOrder);

    // --- Uncomment when backend ready ---
    /*
    fetch(`http://localhost:8080/api/cases/${orderId}`, {
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch case details");
        return res.json();
      })
      .then(data => setOrder(data))
      .catch(err => console.error(err));
    */
  };

  return (
    <div className="ops-workspace">
      <h2>Operations Analyst – Case Workspace</h2>

      <div className="search-card">
        <label>Order ID</label>
        <input type="text" placeholder="Enter order ID" />
        <div className="button-row">
          <button className="btn-primary" onClick={fetchDetails}>Fetch Details</button>
          <button className="btn-secondary">Retry</button>
        </div>
      </div>

      {order && (
        <>
          <div className="two-col">
            <div className="card">
              <h4>Customer & Order Details</h4>
              <p><strong>Customer Name:</strong> {order.customer}</p>
              <p><strong>Delivery Address:</strong> {order.address}</p>
              <p><strong>Phone Number:</strong> {order.phone}</p>
              <div className="checklist">
                <label><input type="checkbox" defaultChecked /> Address Verified</label>
                <label><input type="checkbox" /> Phone Confirmed</label>
              </div>
            </div>

            <div className="card">
              <h4>Failure Details</h4>
              <p><strong>Failure Reason:</strong> {order.failureReason}</p>
              <p><strong>Failure Remarks:</strong> {order.remarks}</p>
              <p><strong>Attempt Number:</strong> Auto-generated: {order.attemptNumber}</p>
              <div className="banner-error">
                Failure reason is mandatory. If “Other” is selected, remarks are required.
              </div>
            </div>
          </div>

          <div className="card attempts-card">
            <h4>Attempt History</h4>
            <table>
              <thead>
                <tr>
                  <th>Attempt</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {order.attempts.map((a, idx) => (
                  <tr key={idx}>
                    <td>{a.attempt}</td>
                    <td>{a.date}</td>
                    <td>{a.status}</td>
                    <td>{a.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default OpsWorkspace;
