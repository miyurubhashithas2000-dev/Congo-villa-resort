import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <>
      <footer className="footer">

        <div className="footer-container">

          {/* BRAND */}
          <div className="footer-brand">
            <img src="/logo.png" alt="Congo Villa" className="footer-logo" />
            <h3>Congo Villa Resort</h3>
            <p>
              A luxury nature retreat offering comfort, privacy, and peaceful
              experiences for unforgettable stays.
            </p>

            <div className="socials">
              <a href="https://www.facebook.com/share/1BdSr35RGd/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faFacebookF} />
              </a>
              <a href="https://www.instagram.com/congo_villa_resort?igsh=MW02Ymhvbm95OXVrcg==" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a href="https://wa.me/94717900817" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faWhatsapp} />
              </a>
            </div>
          </div>

          {/* LINKS */}
          <div>
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <Link to="/rooms">Rooms</Link>
            <Link to="/booking">Bookings</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/admin-login" className="admin-link">
              Admin Login
            </Link>
          </div>

          {/* CONTACT */}
          <div>
            <h4>Contact</h4>
            <p><FontAwesomeIcon icon={faLocationDot} /> Sirisamapura, Karadana</p>
            <p><FontAwesomeIcon icon={faPhone} /> +94 71 790 0817</p>
            <p><FontAwesomeIcon icon={faEnvelope} /> congovillaresort@gmail.com</p>
            <p><FontAwesomeIcon icon={faClock} /> Open 24 Hours</p>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h4>Newsletter</h4>
            <p>Get special offers & updates</p>
            <div className="newsletter">
              <input type="email" placeholder="Your email" />
              <button>Subscribe</button>
            </div>
          </div>

        </div>

        {/* ✅ CORRECT GOOGLE MAP EMBED */}
        <div className="map">
          <iframe
            title="Congo Villa Resort Location"
            src="https://www.google.com/maps?q=Congo%20Villa%20Resort%20Sri%20Lanka&output=embed"
            loading="lazy"
          ></iframe>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Congo Villa Resort • All Rights Reserved
        </div>

      </footer>

      <style>{`
        .footer {
          background: #0f0f0f;
          color: #fff;
          padding-top: 10px;
        }

        .footer-container {
          width: 90%;
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
          padding-bottom: 40px;
        }

        .footer-logo {
          width: 70px;
          margin-bottom: 15px;
        }

        .footer h3, .footer h4 {
          color: #c59d5f;
          margin-bottom: 15px;
        }

        .footer a {
          display: block;
          text-decoration: none;
          color: #ccc;
          margin-bottom: 8px;
          transition: 0.3s;
        }

        .footer a:hover {
          color: #c59d5f;
        }

        .admin-link {
          font-size: 12px;
          opacity: 0.6;
        }

        .footer p {
          font-size: 14px;
          margin-bottom: 10px;
        }

        .footer svg {
          margin-right: 8px;
          color: #c59d5f;
        }

        /* ✅ SOCIAL ICONS FIX */
        .socials {
          margin-top: 15px;
          display: flex;
          gap: 15px;
        }

        .socials a {
          font-size: 20px;
          color: #fff;
          transition: 0.3s;
        }

        .socials a:hover {
          color: #c59d5f;
        }

        .newsletter {
          display: flex;
          margin-top: 10px;
        }

        .newsletter input {
          flex: 1;
          padding: 10px;
          border: none;
          outline: none;
          border-radius: 4px 0 0 4px;
        }

        .newsletter button {
          padding: 10px 16px;
          background: #c59d5f;
          border: none;
          cursor: pointer;
          border-radius: 0 4px 4px 0;
          font-weight: bold;
        }

        .map iframe {
          width: 100%;
          height: 300px;
          border: 0;
        }

        .footer-bottom {
          text-align: center;
          padding: 20px;
          background: #0a0a0a;
          font-size: 14px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        /* ✅ MOBILE FIXES */
        @media (max-width: 768px) {

          .footer-container {
            text-align: center;
          }

          .socials {
            justify-content: center;   /* ✅ center icons */
          }

          .newsletter {
            flex-direction: column;
          }

          .newsletter input {
            border-radius: 4px;
            margin-bottom: 10px;
          }

          .newsletter button {
            border-radius: 4px;
          }

          .map iframe {
            height: 250px;
          }
        }
      `}</style>
    </>
  );
};

export default Footer;