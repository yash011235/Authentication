import React, { useState } from "react";
import axios from "../api";
import { useNavigate } from "react-router-dom";
import "./Form.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return alert("All fields required");

    try {
      const res = await axios.post("/auth/login", { email, password });
      alert(res.data.message);

      localStorage.setItem("token", res.data.user.jwtToken);
      localStorage.setItem("email", res.data.user.email);
      localStorage.setItem("name", res.data.user.name);

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      <p>Don't have an account? <span onClick={() => navigate("/signup")}>Sign up</span></p>
    </div>
  );
}

export default Login;
