import { Link } from "react-router-dom";

const MainNavbar = () => {
  return (
    <nav style={nav}>
      <div style={brand}>
  <img src="/logo.png" alt="Congo Villa Logo" style={logoImg} />
  <h2 style={logoText}>Congo Villa</h2>
</div>


      <div style={menu}>
        <Link style={link} to="/">Home</Link>
        <Link style={link} to="/rooms">Rooms</Link>
        <Link style={link} to="/booking">Bookings</Link>
        <Link style={link} to="/contact">Contact Us</Link>
      </div>
    </nav>
  );
};

const nav = {
  background: "#111",
  padding: "15px 40px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const logo = {
  color: "#fff"
};

const menu = {
  display: "flex",
  gap: "25px"
};

const link = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "15px"
};

const brand = {
  display: "flex",
  alignItems: "center",
  gap: "10px"
};

const logoImg = {
  height: "40px"
};

const logoText = {
  color: "#fff"
};

export default MainNavbar;
