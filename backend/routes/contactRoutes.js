const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const protect = require("../middleware/authMiddleware");
const sendEmail = require("../utils/sendEmail");

// ✅ Submit contact message
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newMessage = new Contact({
      name,
      email,
      message,
    });

    await newMessage.save();

    res.status(201).json({ message: "Message sent successfully" });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ✅ Get all contact messages (for admin later)
router.get("/", protect, async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Delete contact message
router.delete("/:id", protect, async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Reply to contact message
router.post("/:id/reply", protect, async (req, res) => {
  try {
    const { replyMessage } = req.body;

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Message not found" });
    }

    // ✅ Send email
    await sendEmail(
      contact.email,
      "Reply from Congo Villa Resort",
      replyMessage
    );

    res.json({ message: "Reply sent successfully" });

  } catch (error) {
    console.error("❌ Reply route error:", error.message);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;