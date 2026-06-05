import React from "react";
import "./../styles/DeliveryHome.css";

function DeliveryHome({ user }) {
  return (
    <div className="delivery-home">
      <h1>Hello, {user.username}!</h1>
      <p>This is the Delivery Partner Dashboard.</p>
    </div>
  );
}

export default DeliveryHome;
