import { useEffect } from "react";
import heroImage from "../assets/booking.jpg";
import { useState } from "react";
import axios from "axios";

function Booking() {

  const [unavailableDates, setUnavailableDates] = useState([]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "1 Guest",
    specialRequest: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Check overlap before sending request
if (isDateOverlapping(formData.checkIn, formData.checkOut)) {
  alert("Selected dates are already booked. Please choose different dates.");
  return;
}

    try {
      await axios.post("http://localhost:5000/api/bookings", formData);
      alert("✅ Booking Submitted Successfully!");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        checkIn: "",
        checkOut: "",
        guests: "1 Guest",
        specialRequest: "",
      });

    } catch (error) {
  alert(error.response?.data?.message || "Sorry, this date is already booked; please book another date.");
}
  };

  useEffect(() => {
  const fetchUnavailableDates = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/bookings/unavailable"
      );
      setUnavailableDates(res.data);
    } catch (error) {
      console.error("Error fetching unavailable dates");
    }
  };

  fetchUnavailableDates();
}, []);


  const isDateOverlapping = (checkIn, checkOut) => {
  return unavailableDates.some((booking) => {
    const existingCheckIn = new Date(booking.checkIn);
    const existingCheckOut = new Date(booking.checkOut);

    return (
      new Date(checkIn) <= existingCheckOut &&
      new Date(checkOut) >= existingCheckIn
    );
  });
};

  return (
    <div style={pageBackground}>
      <section style={hero}>
        <div style={heroOverlay}>
          <h1 style={heroTitle}>Reserve Your Luxury Stay</h1>
          <p style={heroSubtitle}>
            Book your unforgettable and best resort experience at Congo Villa Resort
          </p>
        </div>
      </section>

      <section style={formSection}>
        <div style={bookingCard}>
          <h2 style={formTitle}>Booking Details</h2>
          <div style={divider}></div>

          <form style={formGrid} onSubmit={handleSubmit}>

            <div style={formGroup}>
              <label style={label}>Full Name</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} style={input} />
            </div>

            <div style={formGroup}>
              <label style={label}>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} style={input} />
            </div>

            <div style={formGroup}>
              <label style={label}>Phone</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} style={input} />
            </div>

            <div style={formGroup}>
              <label style={label}>Check-In</label>
              <input type="date" name="checkIn" value={formData.checkIn} onChange={handleChange} style={input} />
            </div>

            <div style={formGroup}>
              <label style={label}>Check-Out</label>
              <input type="date" name="checkOut" value={formData.checkOut} onChange={handleChange} style={input} />
            </div>

            <div style={formGroup}>
              <label style={label}>Guests</label>
              <select name="guests" value={formData.guests} onChange={handleChange} style={input}>
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5 Guests</option>
                <option>6 Guests</option>
                <option>7 Guests</option>
                <option>8 Guests</option>
                <option>9 Guests</option>
                <option>10+ Guests</option>
              </select>
            </div>

            <div style={specialRequestGroup}>
              <label style={label}>Special Requests</label>
              <textarea name="specialRequest" value={formData.specialRequest} onChange={handleChange} style={textarea} />
            </div>

            <button type="submit" style={submitBtn}>
              Confirm Booking
            </button>

          </form>
        </div>
      </section>
    </div>
  );
}

/* ================= STYLES ================= */

const pageBackground = {
  backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.75)), url(${heroImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
  minHeight: "100vh",
  color: "#fff",
};

const hero = {
  height: "65vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const heroOverlay = {
  textAlign: "center",
  maxWidth: "900px",
  padding: "0 20px",
};

const heroTitle = {
  fontSize: "56px",
  fontWeight: "800",
  marginBottom: "16px",
};

const heroSubtitle = {
  fontSize: "22px",
  opacity: 0.9,
};

const formSection = {
  marginTop: "-80px",   // ✅ pulls whole table up
  padding: "0px 20px 120px",
  display: "flex",
  justifyContent: "center",
};

const bookingCard = {
  background: "rgba(255,255,255,0.15)",
  backdropFilter: "blur(14px)",
  borderRadius: "28px",
  padding: "60px 50px",
  maxWidth: "1000px",
  width: "100%",
};

const formTitle = {
  fontSize: "36px",
  fontWeight: "800",
  textAlign: "center",
};

const divider = {
  width: "100px",
  height: "4px",
  background: "#c59d5f",
  margin: "18px auto 50px",
};

const formGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "30px",
};

const formGroup = {
  display: "flex",
  flexDirection: "column",
};

const label = {
  marginBottom: "8px",
};

const input = {
  padding: "14px",
  borderRadius: "12px",
  border: "none",
};

const textarea = {
  padding: "16px",
  borderRadius: "14px",
  border: "none",
  minHeight: "100px",
};

const submitBtn = {
  gridColumn: "1 / -1",
  padding: "18px",
  background: "#c59d5f",
  border: "none",
  borderRadius: "16px",
  cursor: "pointer",
};

const specialRequestGroup = {
  gridColumn: "1 / -1",
  display: "flex",
  flexDirection: "column",
};

export default Booking;