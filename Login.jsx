import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./../styles/Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      /*
      // Backend Integration (Enable when API is ready)

      const res = await fetch("http://10.16.168.210:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      if (!res.ok) {
        throw new Error("Invalid credentials");
      }

      const data = await res.json();

      localStorage.setItem("token", data.token);

      onLogin({
        username: data.user.username,
        role: data.user.role,
      });

      navigate(`/${data.user.role.toLowerCase()}`);
      */

      // Mock Login Data

      const mockUsers = {
        customer: {
          username: "customer",
          role: "CUSTOMER",
        },
        delivery: {
          username: "delivery",
          role: "DELIVERY",
        },
        seller: {
          username: "seller",
          role: "SELLER",
        },
        operations: {
          username: "operations",
          role: "OPERATIONS",
        },
      };

      const user = mockUsers[username.toLowerCase()];

      if (!user || password !== "password") {
        throw new Error("Invalid credentials");
      }

      localStorage.setItem("token", "mock-jwt-token");

      onLogin(user);

      switch (user.role) {
        case "CUSTOMER":
          navigate("/customer/orders");
          break;

        case "DELIVERY":
          navigate("/delivery/dashboard");
          break;

        case "SELLER":
          navigate("/seller/add-product");
          break;

        case "OPERATIONS":
          navigate("/operations/dashboard");
          break;

        default:
          navigate("/");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReset = () => {
    setUsername("");
    setPassword("");
    setError("");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="button-row">
            <button type="submit" className="login-btn">
              Log In
            </button>

            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>

          {error && <p className="error-msg">{error}</p>}
        </form>

        <div className="demo-users">
          <h4>Demo Users</h4>
          <p>customer / password</p>
          <p>delivery / password</p>
          <p>seller / password</p>
          <p>operations / password</p>
        </div>

        <p className="note">
          On success, user is redirected based on role.
        </p>
      </div>
    </div>
  );
}

export default Login;