import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faWhatsapp,
  faYoutube
} from "@fortawesome/free-brands-svg-icons";

function SocialBar() {
  return (
    <div style={socialBar}>
      <a
  href="https://www.facebook.com/share/1BdSr35RGd/?mibextid=wwXIfr"
  target="_blank"
  rel="noopener noreferrer"
  style={icon}
>
  <FontAwesomeIcon icon={faFacebookF} />
</a>

<a
  href="https://www.instagram.com/congo_villa_resort?igsh=MW02Ymhvbm95OXVrcg=="
  target="_blank"
  rel="noopener noreferrer"
  style={icon}
>
  <FontAwesomeIcon icon={faInstagram} />
</a>

<a
  href="https://wa.me/94717900817"
  target="_blank"
  rel="noopener noreferrer"
  style={icon}
>
  <FontAwesomeIcon icon={faWhatsapp} />
</a>

<a
  href="https://www.youtube.com/@yourchannel"
  target="_blank"
  rel="noopener noreferrer"
  style={icon}
>
  <FontAwesomeIcon icon={faYoutube} />
</a>
    </div>
  );
}

const socialBar = {
  position: "fixed",          // ✅ MUST be fixed
  top: "50%",                 // center vertically
  left: "20px",               // left side
  transform: "translateY(-50%)",
  background: "rgba(0,0,0,0.6)",
  backdropFilter: "blur(10px)",
  padding: "14px 12px",
  borderRadius: "14px",
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  zIndex: 1000
};


const icon = {
  color: "#ffffffff",
  fontSize: "20px",
  transition: "all 0.3s ease",
  textDecoration: "none"
};

export default SocialBar;
