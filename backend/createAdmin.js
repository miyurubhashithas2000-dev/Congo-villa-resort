const mongoose = require("mongoose");
const Admin = require("./models/Admin");

mongoose.connect("mongodb+srv://congolanka_db_user:congo123@cluster0.ojap94l.mongodb.net/villaDB?retryWrites=true&w=majority")
  .then(async () => {
    console.log("✅ MongoDB Connected");

    const existingAdmin = await Admin.findOne({ email: "admin@congovilla.com" });

    if (existingAdmin) {
      console.log("⚠ Admin already exists");
      process.exit();
    }

    const admin = new Admin({
      email: "admin@congovilla.com",
      password: "Admin123", // change later in production
    });

    await admin.save();
    console.log("✅ Admin created successfully");
    process.exit();
  })
  .catch((err) => {
    console.log("❌ Error:", err);
  });