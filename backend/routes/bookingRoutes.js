const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const protect = require("../middleware/authMiddleware");


// Create new booking
router.post("/", async (req, res) => {
  try {
    const { checkIn, checkOut } = req.body;

    // ✅ Check for overlapping approved bookings
    const conflictingBooking = await Booking.findOne({
      status: "Approved",
      $or: [
        {
          checkIn: { $lte: checkOut },
          checkOut: { $gte: checkIn },
        },
      ],
    });

    if (conflictingBooking) {
      return res.status(400).json({
        message: "Selected dates are already booked. Please choose different dates.",
      });
    }

    const newBooking = new Booking(req.body);
    const savedBooking = await newBooking.save();

    res.status(201).json(savedBooking);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all bookings (for testing)
router.get("/", protect, async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

// ✅ Delete booking
router.delete("/:id", protect, async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Update booking status
router.put("/:id/status", protect, async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // ✅ If trying to approve
    if (status === "Approved") {

      // Check for overlapping approved bookings
      const conflictingBooking = await Booking.findOne({
        _id: { $ne: booking._id }, // exclude current booking
        status: "Approved",
        $or: [
          {
            checkIn: { $lte: booking.checkOut },
            checkOut: { $gte: booking.checkIn },
          },
        ],
      });

      if (conflictingBooking) {
        return res.status(400).json({
          message: "Cannot approve. Dates already booked.",
        });
      }
    }

    booking.status = status;
    await booking.save();

    res.json({ message: "Status updated successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Get all approved booking dates
router.get("/unavailable", async (req, res) => {
  try {
    const approvedBookings = await Booking.find({
      status: "Approved",
    }).select("checkIn checkOut");

    res.json(approvedBookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});