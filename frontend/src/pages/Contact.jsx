import { useState } from "react";
import axios from "axios";

const Contact = () => {

  const [formData, setFormData] = useState({
  name: "",
  email: "",
  message: "",
});

const [success, setSuccess] = useState("");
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
    await axios.post("http://localhost:5000/api/contact", formData);

    setSuccess("✅ Message sent successfully!");
    setError("");

    setFormData({
      name: "",
      email: "",
      message: "",
    });

  } catch (err) {
    setError("❌ Failed to send message");
    setSuccess("");
  }
};

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
        "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/contact-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
        paddingBottom: "60px"
      }}
    >
      {/* HEADER */}
      <div
        style={{
          height: "55vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "50px",
          fontWeight: "bold",
          letterSpacing: "2px"
        }}
      >
        CONTACT US
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: "1100px", margin: "auto", padding: "0 20px" }}>
        
        {/* INTRO */}
        <p
          style={{
            textAlign: "center",
            maxWidth: "700px",
            margin: "-140px auto 40px",
            fontSize: "18px",
            fontWeight: "bold",
            opacity: 0.9
          }}
        >
          Have questions or would you like to make a reservation at the best resort?  
          Reach out to us anytime — we are happy to help.
        </p>

        {/* CONTACT GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px"
          }}
        >
          {/* FORM */}
          <div style={glassCard}>
  <h2>Send a Message</h2>

  {success && <p style={{ color: "lightgreen" }}>{success}</p>}
  {error && <p style={{ color: "red" }}>{error}</p>}

  <form onSubmit={handleSubmit}>
    <input
      type="text"
      name="name"
      placeholder="Your Name"
      value={formData.name}
      onChange={handleChange}
      style={inputStyle}
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Your Email"
      value={formData.email}
      onChange={handleChange}
      style={inputStyle}
      required
    />

    <textarea
      name="message"
      rows="5"
      placeholder="Your Message"
      value={formData.message}
      onChange={handleChange}
      style={inputStyle}
      required
    ></textarea>

    <button type="submit" style={buttonStyle}>
      Send Message
    </button>
  </form>
</div>


          
          {/* DETAILS */}
<div style={glassCard}>
  <h2 style={contactTitle}>Contact Details</h2>

  <div style={contactItem}>
    <div style={iconBox}>📍</div>
    <div>
      <h4 style={contactHeading}>Address</h4>
      <p style={contactText}>
        Congo Villa Resort <br />
        Sirisamapura, Karadana
      </p>
    </div>
  </div>

  <div style={contactItem}>
    <div style={iconBox}>📞</div>
    <div>
      <h4 style={contactHeading}>Phone</h4>
      <p style={contactText}>+94 71 790 0817</p>
    </div>
  </div>

  <div style={contactItem}>
    <div style={iconBox}>📧</div>
    <div>
      <h4 style={contactHeading}>Email</h4>
      <p style={contactText}>congovillaresort@gmail.com</p>
    </div>
  </div>

  <div style={contactItem}>
    <div style={iconBox}>🕒</div>
    <div>
      <h4 style={contactHeading}>Open Hours</h4>
      <p style={contactText}>24 Hours – Always at Your Service</p>
    </div>
  </div>
</div>

        </div>

        {/* MAP */}
        <div style={{ marginTop: "60px" }}>
          <div style={glassCard}>
            <iframe
              title="resort-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.749981844365!2d80.22421251100779!3d6.800241819856287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3b13556a3232b%3A0x4fc6f0ecbc51a161!2sCongo%20Villa%20Resort!5e0!3m2!1sen!2slk!4v1765585348942!5m2!1sen!2slk"
              style={{
                width: "100%",
                height: "400px",
                border: 0,
                borderRadius: "10px"
              }}
              loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
};

/* GLASS EFFECT CARD */
const glassCard = {
  background: "rgba(255,255,255,0.12)",
  backdropFilter: "blur(8px)",
  padding: "30px",
  borderRadius: "14px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
};

/* INPUTS */
const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "6px",
  border: "none",
  outline: "none"
};

/* BUTTON */
const buttonStyle = {
  marginTop: "10px",
  padding: "12px 30px",
  backgroundColor: "#c59d5f",
  color: "#000",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer"
};

const contactTitle = {
  fontSize: "26px",
  marginBottom: "30px",
  color: "#f8f7f6",
  letterSpacing: "1px",
};

const contactItem = {
  display: "flex",
  alignItems: "flex-start",
  marginBottom: "25px",
  gap: "15px",
};

const iconBox = {
  width: "40px",
  height: "40px",
  background: "rgba(197,157,95,0.15)",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "18px",
};

const contactHeading = {
  margin: "0 0 5px 0",
  fontSize: "16px",
  fontWeight: "600",
  color: "#c59d5f",
};

const contactText = {
  margin: 0,
  fontSize: "15px",
  opacity: 0.85,
  lineHeight: "1.6",
};

export default Contact;
