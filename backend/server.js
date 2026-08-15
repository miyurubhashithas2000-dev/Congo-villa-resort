require("dotenv").config();

const contactRoutes = require("./routes/contactRoutes");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// ✅ CORS MUST BE FIRST
app.use(cors());

// ✅ Body parser
app.use(express.json());

// ✅ Routes AFTER middleware
app.use("/api/bookings", bookingRoutes);

app.use("/api/admin", adminRoutes);

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("✅ Backend is running...");
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

app.use("/api/contact", contactRoutes);