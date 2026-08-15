import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        formData
      );

      // ✅ Save JWT token
      localStorage.setItem("adminToken", res.data.token);

      // ✅ Redirect to admin dashboard
      navigate("/admin");

    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={container}>
      <div style={loginCard}>
        <h2 style={title}>Admin Login</h2>

        {error && <p style={errorText}>{error}</p>}

        <form onSubmit={handleSubmit} style={form}>
          <input
            type="email"
            name="email"
            placeholder="Admin Email"
            value={formData.email}
            onChange={handleChange}
            style={input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={input}
            required
          />

          <button type="submit" style={button}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

/* ✅ STYLES */

const container = {
  minHeight: "100vh",
  background: "#0f0f0f",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const loginCard = {
  background: "rgba(255,255,255,0.08)",
  padding: "60px",
  borderRadius: "16px",
  width: "450px",
  backdropFilter: "blur(15px)",
  boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
};

const title = {
  textAlign: "center",
  color: "#c59d5f",
  marginBottom: "30px",
  fontSize: "28px",
};

const form = {
  display: "flex",
  flexDirection: "column",
};

const input = {
  padding: "16px",
  marginBottom: "20px",
  borderRadius: "8px",
  border: "none",
  fontSize: "16px",
};

const button = {
  padding: "16px",
  background: "#c59d5f",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "700",
  fontSize: "16px",
};

const errorText = {
  color: "red",
  textAlign: "center",
  marginBottom: "10px",
};

export default AdminLogin;