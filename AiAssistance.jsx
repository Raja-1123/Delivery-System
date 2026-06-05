import React, { useState } from "react";
import "./../styles/AiAssistance.css";

function AiAssistance() {
  const [summary, setSummary] = useState("Order ORD10045 could not be delivered because the customer was unreachable by phone during the delivery attempt.");
  const [recommendation, setRecommendation] = useState("Root Cause: Phone number unreachable. Recommendation: Verify customer contact information and schedule reattempt.");
  const [customerMsg, setCustomerMsg] = useState("Dear Customer, We attempted delivery but were unable to reach you. Please confirm your preferred delivery time.");
  const [courierInstr, setCourierInstr] = useState("Customer contact information has been verified. Schedule next-day delivery attempt.");
  const [error, setError] = useState("");

  const handleGenerate = async (type) => {
    // Demo generation
    if (type === "summary") setSummary("AI generated: Delivery failed due to unreachable customer.");
    if (type === "recommendation") setRecommendation("AI generated: Verify contact info and retry.");
    if (type === "customerMsg") setCustomerMsg("AI generated: Please confirm your delivery time.");
    if (type === "courierInstr") setCourierInstr("AI generated: Attempt delivery tomorrow.");

    // --- Uncomment when backend ready ---
    /*
    fetch(`http://localhost:8080/api/ai/${type}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ orderId: "ORD10045" })
    })
      .then(res => {
        if (!res.ok) throw new Error("AI generation failed");
        return res.json();
      })
      .then(data => {
        if (type === "summary") setSummary(data.text);
        if (type === "recommendation") setRecommendation(data.text);
        if (type === "customerMsg") setCustomerMsg(data.text);
        if (type === "courierInstr") setCourierInstr(data.text);
      })
      .catch(err => setError(err.message));
    */
  };

  return (
    <div className="ai-assistance-page">
      <h2>AI Assistance</h2>

      <div className="three-col">
        <button className="btn-purple" onClick={() => handleGenerate("summary")}>Generate Summary</button>
        <button className="btn-purple" onClick={() => handleGenerate("customerMsg")}>Generate Customer Message</button>
        <button className="btn-purple" onClick={() => handleGenerate("courierInstr")}>Generate Courier Instructions</button>
      </div>

      <div className="two-col">
        <div className="card">
          <h4>Delivery Summary</h4>
          <textarea value={summary} onChange={(e) => setSummary(e.target.value)} />
          <div className="button-row">
            <button className="btn-secondary">Edit</button>
            <button className="btn-warning">Retry</button>
            <button className="btn-success">Accept</button>
          </div>
        </div>

        <div className="card">
          <h4>Root Cause & Recommendation</h4>
          <textarea value={recommendation} onChange={(e) => setRecommendation(e.target.value)} />
          <div className="button-row">
            <button className="btn-secondary">Edit</button>
            <button className="btn-warning">Retry</button>
            <button className="btn-success">Accept</button>
          </div>
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <h4>Customer Message</h4>
          <textarea value={customerMsg} onChange={(e) => setCustomerMsg(e.target.value)} />
          <div className="button-row">
            <button className="btn-secondary">Edit</button>
            <button className="btn-warning">Retry</button>
            <button className="btn-success">Accept</button>
          </div>
        </div>

        <div className="card">
          <h4>Courier Instructions</h4>
          <textarea value={courierInstr} onChange={(e) => setCourierInstr(e.target.value)} />
          <div className="button-row">
            <button className="btn-secondary">Edit</button>
            <button className="btn-warning">Retry</button>
            <button className="btn-success">Accept</button>
          </div>
        </div>
      </div>

      {error && <div className="banner-error">{error}</div>}
      <div className="banner-info">If AI generation fails, users can retry or enter content manually.</div>
    </div>
  );
}

export default AiAssistance;
