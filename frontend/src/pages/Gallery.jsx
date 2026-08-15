import { useEffect } from "react";
import { motion } from "framer-motion";
import Lenis from "@studio-freight/lenis";

import img1 from "../assets/gallery/1.jpg";
import img2 from "../assets/gallery/2.jpg";
import img3 from "../assets/gallery/3.jpg";
import img4 from "../assets/gallery/4.jpg";
import img5 from "../assets/gallery/5.jpg";
import img6 from "../assets/gallery/6.jpg";
import img7 from "../assets/gallery/7.jpg";
import img8 from "../assets/gallery/8.jpg";
import img9 from "../assets/gallery/9.jpeg";
import img10 from "../assets/gallery/10.jpg";

const images = [
  img1, img2, img3, img4, img5,
  img6, img7, img8, img9, img10
];

function Gallery() {

  useEffect(() => {
    const lenis = new Lenis({ smooth: true, lerp: 0.08 });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <div style={container}>

      {/* FEATURE SPOTLIGHT (No old hero section) */}
      <section style={spotlightSection}>
        <div style={spotlightWrapper}>

          <motion.img
            src={images[0]}
            style={spotlightImage}
            initial={{ scale: 1.2, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
          />

          <div style={spotlightOverlay}>
            <motion.h1
              style={overlayTitle}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Visual Escape
            </motion.h1>

            <motion.p
              style={overlaySubtitle}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              Discover Congo Villa Through Immersive Imagery
            </motion.p>
          </div>

        </div>
      </section>

      {/* FLOATING GALLERY */}
      <section style={floatingSection}>
        <div style={floatingGrid}>
          {images.slice(1).map((img, index) => (
            <motion.div
              key={index}
              style={floatingCard}
              whileHover={{ scale: 1.08 }}   // Desktop hover
              whileTap={{ scale: 1.08 }}     // ✅ Mobile touch zoom
              transition={{ duration: 0.4 }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
            >
              <img src={img} alt="" style={floatingImage} />
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}

/* ================= PREMIUM CINEMATIC STYLES ================= */

const container = {
  minHeight: "100vh",
  backgroundImage:
    "linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.9)), url('/hero.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
  color: "#fff",
  fontFamily: "'Playfair Display', serif",
};

const spotlightSection = {
  display: "flex",
  justifyContent: "center",
  paddingTop: "190px",   // ✅ pushes it down
  paddingBottom: "120px",
};

const spotlightWrapper = {
  position: "relative",
  width: "90%",
};

const spotlightImage = {
  width: "100%",
  height: "520px",   // slightly taller for more dramatic look
  objectFit: "cover",
  borderRadius: "30px",
  boxShadow: "0 60px 180px rgba(0,0,0,0.7)",
};

const spotlightOverlay = {
  position: "absolute",
  inset: 0,
  background: "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.65))",
  borderRadius: "30px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "0 40px",
};

const overlayTitle = {
  fontSize: "75px",   // ✅ Bigger header text
  letterSpacing: "4px",
  fontWeight: "600",
};

const overlaySubtitle = {
  fontSize: "24px",   // ✅ Slightly larger subtitle
  marginTop: "25px",
  opacity: 0.9,
  maxWidth: "750px",
};

const floatingSection = {
  padding: "140px 120px",
};

const floatingGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "40px",
};

const floatingCard = {
  overflow: "hidden",
  borderRadius: "24px",
  cursor: "pointer",
};

const floatingImage = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  borderRadius: "24px",
  transition: "transform 0.6s ease",
};

export default Gallery;