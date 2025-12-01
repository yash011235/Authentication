import React, { useState } from "react";
import axios from "../api";
import "./Dashboard.css";

function Dashboard() {
  const [name, setName] = useState(localStorage.getItem("name"));
  const [email, setEmail] = useState(localStorage.getItem("email"));
  const [password, setPassword] = useState("");

  const handleUpdate = async () => {
    try {
      const res = await axios.put("/auth/update", { name, email, password });
      alert(res.data.message);
      localStorage.setItem("name", res.data.user.name);
      localStorage.setItem("email", res.data.user.email);
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your account?")) return;
    try {
      await axios.delete("/auth/delete");
      alert("Account deleted");
      localStorage.clear();
      window.location.href = "/";
    } catch (err) {
      alert("Error deleting account");
    }
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome, {name}</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="New Password"
        onChange={(e) => setPassword(e.target.value)} />

      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete} className="delete-btn">Delete Account</button>
    </div>
  );
}

export default Dashboard;
