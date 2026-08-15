import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // trigger animation after component mounts
    setAnimate(true);
  }, []);

  return (
    <nav style={nav}>
      
      {/* LOGO WITH GLASS EFFECT */}
      <div
        style={{
          ...logoWrapper,
          ...(animate ? logoAnimate : {})
        }}
      >
        <img
          src="/logo.png"
          alt="Congo Villa Logo"
          style={logoImg}
        />
      </div>

      {/* MENU */}
      <div style={menu}>
        <Link style={link} to="/">Home</Link>
        <Link style={link} to="/gallery">Gallery</Link>
        <Link style={link} to="/booking">Bookings</Link>
        <Link style={link} to="/contact">Contact Us</Link>
      </div>

    </nav>
  );
};

/* ================= STYLES ================= */

const nav = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  padding: "25px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "transparent",
  zIndex: 100
};

/* GLASS LOGO CONTAINER */
const logoWrapper = {
  background: "rgba(0, 0, 0, 0.35)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  padding: "12px 18px",
  borderRadius: "14px",
  boxShadow: "0 8px 30px rgba(0,0,0,0.35)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  opacity: 0,
  transform: "translateY(-10px)",
  transition: "all 0.8s ease"
};


/* LOAD ANIMATION */
const logoAnimate = {
  transform: "translateY(0)",
  opacity: 1
};

const logoImg = {
  height: "75px",
  display: "block"
};


const menu = {
  display: "flex",
  gap: "30px"
};

const link = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "16px",
  fontWeight: "500"
};

export default Navbar;
