import React, { useState, useEffect } from "react";
import "./../styles/AuditView.css";

function AuditView({ caseId }) {
  const [caseRecord, setCaseRecord] = useState(null);
  const [auditTrail, setAuditTrail] = useState([]);

  useEffect(() => {
    // Demo data
    const demoCase = {
      caseId: "CASE-10045",
      orderId: "ORD10045",
      status: "Reattempt Scheduled",
      version: 4,
      trail: [
        { timestamp: "2026-06-05 09:00", user: "ops_analyst_1", action: "Created Draft", details: "Case created" },
        { timestamp: "2026-06-05 09:10", user: "ops_analyst_1", action: "Added Failure Reason", details: "Customer unavailable" },
        { timestamp: "2026-06-05 09:20", user: "ops_analyst_1", action: "Generated AI Summary", details: "LLM request successful" },
        { timestamp: "2026-06-05 09:30", user: "ops_analyst_1", action: "Scheduled Reattempt", details: "Courier assigned" }
      ]
    };
    setCaseRecord(demoCase);
    setAuditTrail(demoCase.trail);

    // --- Uncomment when backend ready ---
    /*
    fetch(`http://localhost:8080/api/cases/${caseId}/audit`, {
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch audit trail");
        return res.json();
      })
      .then(data => {
        setCaseRecord(data.case);
        setAuditTrail(data.trail);
      })
      .catch(err => console.error(err));
    */
  }, [caseId]);

  if (!caseRecord) return <p>Loading...</p>;

  return (
    <div className="audit-view-page">
      <h2>Case Retrieval & Audit View</h2>

      <div className="card">
        <h4>Case Record</h4>
        <p>
          <strong>Case ID:</strong> {caseRecord.caseId} &nbsp;&nbsp;
          <strong>Order ID:</strong> {caseRecord.orderId} &nbsp;&nbsp;
          <strong>Status:</strong> {caseRecord.status} &nbsp;&nbsp;
          <strong>Version:</strong> {caseRecord.version}
        </p>
      </div>

      <div className="card audit-card">
        <h4>Audit Trail</h4>
        <table>
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Action</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {auditTrail.map((entry, idx) => (
              <tr key={idx}>
                <td>{entry.timestamp}</td>
                <td>{entry.user}</td>
                <td>{entry.action}</td>
                <td>{entry.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="button-row">
          <button className="btn-secondary">Refresh</button>
          <button className="btn-primary">Export</button>
          <button className="btn-secondary">Back</button>
        </div>
      </div>
    </div>
  );
}

export default AuditView;
