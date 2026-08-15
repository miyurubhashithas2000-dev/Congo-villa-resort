const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

// ✅ Admin Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if admin exists
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Compare password
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ✅ Create JWT Token
    const token = jwt.sign(
      { id: admin._id },
      "supersecretkey", // later we move to .env
      { expiresIn: "1d" }
    );

    res.json({
      token,
      message: "Login successful",
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;