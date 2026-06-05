import React, { useState } from "react";
import "./../styles/CaseLifecycle.css";

function CaseLifecycle() {
  const [status, setStatus] = useState("Draft");
  const [errors, setErrors] = useState([
    "Missing failure reason",
    "Checklist incomplete",
    "Invalid transition blocked"
  ]);

  const handleAction = async (action) => {
    // Demo transitions
    if (action === "save") setStatus("Draft");
    if (action === "update") setStatus("Validation Pending");
    if (action === "publish") setStatus("Published");

    // --- Uncomment when backend ready ---
    /*
    fetch(`http://localhost:8080/api/cases/${caseId}/status`, {
      method: "PUT",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ action })
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to update case status");
        return res.json();
      })
      .then(data => setStatus(data.status))
      .catch(err => console.error(err));
    */
  };

  return (
    <div className="case-lifecycle-page">
      <h2>Case Lifecycle & Publish</h2>
      <div className="two-col">
        <div className="card">
          <h4>Case Status</h4>
          <p><span className="status-pill">{status}</span></p>
          <div className="banner-info">
            Draft → Validation Pending → Ready for Reattempt → Reattempt Scheduled → Delivered / RTO
          </div>
          <div className="button-row">
            <button className="btn-secondary" onClick={() => handleAction("save")}>Save Draft</button>
            <button className="btn-warning" onClick={() => handleAction("update")}>Update Status</button>
            <button className="btn-success" onClick={() => handleAction("publish")}>Publish Case</button>
          </div>
        </div>

        <div className="card">
          <h4>Validation Summary</h4>
          {errors.map((err, idx) => (
            <div key={idx} className={err.includes("Missing") || err.includes("Invalid") ? "banner-error" : "banner-warn"}>
              {err}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CaseLifecycle;
