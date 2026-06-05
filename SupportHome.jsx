import React from "react";
import "./../styles/SupportHome.css";

function SupportHome({ user }) {
  return (
    <div className="support-home">
      <h1>Hi {user.username},</h1>
      <p>This is the Support Team Dashboard.</p>
    </div>
  );
}

export default SupportHome;
