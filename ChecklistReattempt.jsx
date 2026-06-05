import React, { useState } from "react";
import "./../styles/ChecklistReattempt.css";

function ChecklistReattempt() {
  const [checklist, setChecklist] = useState({
    address: true,
    phone: true,
    contacted: false,
    instructions: false,
    courier: false,
  });
  const [reattempt, setReattempt] = useState({
    required: "Yes",
    dateTime: "",
    courier: "",
    instructions: "",
  });
  const [error, setError] = useState("");

  const toggleChecklist = (key) => {
    setChecklist({ ...checklist, [key]: !checklist[key] });
  };

  const handleSchedule = async () => {
    // Demo validation
    if (!reattempt.dateTime || !reattempt.courier || Object.values(checklist).includes(false)) {
      setError("Date, courier, and completed checklist are required.");
      return;
    }
    setError("");

    // --- Uncomment when backend ready ---
    /*
    fetch("http://localhost:8080/api/reattempts", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ checklist, reattempt })
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to schedule reattempt");
        return res.json();
      })
      .then(data => console.log("Reattempt scheduled:", data))
      .catch(err => setError(err.message));
    */
  };

  return (
    <div className="checklist-reattempt-page">
      <h2>Validation Checklist & Reattempt Scheduling</h2>
      <div className="two-col">
        <div className="card">
          <h4>Validation Checklist</h4>
          <div className="checklist">
            <label><input type="checkbox" checked={checklist.address} onChange={() => toggleChecklist("address")} /> Address Verified</label>
            <label><input type="checkbox" checked={checklist.phone} onChange={() => toggleChecklist("phone")} /> Phone Confirmed</label>
            <label><input type="checkbox" checked={checklist.contacted} onChange={() => toggleChecklist("contacted")} /> Customer Contacted</label>
            <label><input type="checkbox" checked={checklist.instructions} onChange={() => toggleChecklist("instructions")} /> Instructions Updated</label>
            <label><input type="checkbox" checked={checklist.courier} onChange={() => toggleChecklist("courier")} /> Courier Notified</label>
          </div>
          {Object.values(checklist).includes(false) && (
            <div className="banner-warn">Checklist incomplete — reattempt cannot be scheduled yet.</div>
          )}
        </div>

        <div className="card">
          <h4>Schedule Reattempt</h4>
          <div className="field">
            <label>Reattempt Required</label>
            <select value={reattempt.required} onChange={(e) => setReattempt({ ...reattempt, required: e.target.value })}>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
          <div className="field">
            <label>Date & Time</label>
            <input type="datetime-local" value={reattempt.dateTime} onChange={(e) => setReattempt({ ...reattempt, dateTime: e.target.value })} />
          </div>
          <div className="field">
            <label>Assigned Courier</label>
            <input type="text" placeholder="Enter courier name" value={reattempt.courier} onChange={(e) => setReattempt({ ...reattempt, courier: e.target.value })} />
          </div>
          <div className="field">
            <label>Instructions</label>
            <textarea value={reattempt.instructions} onChange={(e) => setReattempt({ ...reattempt, instructions: e.target.value })} />
          </div>
          <button className="btn-success" onClick={handleSchedule}>Schedule Reattempt</button>
          {error && <div className="banner-error">{error}</div>}
        </div>
      </div>
    </div>
  );
}

export default ChecklistReattempt;
