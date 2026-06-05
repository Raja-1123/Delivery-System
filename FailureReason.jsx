import React, { useState, useEffect } from "react";
import "./../styles/FailureReason.css";

function FailureReason({ orderId, onClose }) {
  const [failure, setFailure] = useState(null);

  useEffect(() => {
    // Demo data
    const demoFailure = {
      orderNo: "ORD1003",
      status: "Failure",
      code: "FR-001",
      reason: "Customer unavailable during delivery window.",
      maskedContact: "******7890"
    };
    setFailure(demoFailure);

    // --- Uncomment when backend ready ---
    /*
    fetch(`http://localhost:8080/api/deliveries/${orderId}/failure`, {
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch failure reason");
        return res.json();
      })
      .then(data => setFailure(data))
      .catch(err => console.error(err));
    */
  }, [orderId]);

  if (!failure) return <p>Loading...</p>;

  return (
    <div className="failure-modal">
      <div className="failure-card">
        <h4>Failure Reason Details</h4>
        <p><strong>Order Number:</strong> {failure.orderNo}</p>
        <p><strong>Status:</strong> {failure.status}</p>
        <p><strong>Failure Code:</strong> {failure.code}</p>
        <div className="banner-warn">
          {failure.reason} Contact number masked: {failure.maskedContact}
        </div>
        <button className="btn-secondary" onClick={onClose}>Close</button>
        <p className="footer-note">
          Restricted users should see “Restricted” instead of full details.
        </p>
      </div>
    </div>
  );
}

export default FailureReason;
