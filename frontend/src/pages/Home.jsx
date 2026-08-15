import Navbar from "../components/Navbar";
import heroImage from "../assets/hero.jpg";
import { useEffect, useState } from "react";
import SocialBar from "../components/SocialBar";

const featuresData = [
  { icon: "🌿", title: "Nature Escape", text: "Surrounded by lush greenery, offering peace and tranquility." },
  { icon: "🏊", title: "Luxury Facilities", text: "Swimming pool, modern rooms, and premium amenities." },
  { icon: "🍽️", title: "Fine Dining", text: "Delicious local and international cuisine prepared by experts." },
  { icon: "⭐", title: "24/7 Hospitality", text: "Exceptional service ensuring comfort throughout your stay." }
];

function Home() {
  const [animate, setAnimate] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setAnimate(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={pageBackground}>

      {/* HERO */}
      <section style={hero}>
        <SocialBar />
        <Navbar />

        <div
          style={{
            ...heroContent,
            transform: `translateY(${scrollY * 0.2}px)`
          }}
        >
          <div style={heroBox}>
            <h1
              style={{
                ...heroTitle,
                ...(animate ? fadeIn : {}),
              }}
            >
              Experience Luxury in <br /> Nature
            </h1>

            <p
              style={{
                ...heroSubtitle,
                ...(animate ? fadeIn : {}),
              }}
            >
              Escape to Congo Villa Resort — where comfort meets serenity
            </p>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={introSection}>
        <div style={glassCard}>
          <h2 style={sectionTitle}>Welcome to Congo Villa Resort</h2>
          <p style={introText}>
            Nestled in the heart of Sri Lanka, our resort offers a peaceful retreat
            surrounded by nature. Enjoy modern facilities, exquisite dining, and
            unforgettable experiences tailored for relaxation and comfort.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section style={featuresSection}>
        <h2 style={sectionTitle}>Why Choose Congo Villa</h2>

        <div style={featuresGrid}>
          {featuresData.map((item, i) => (
            <div key={i} style={featureCard}>
              <div style={featureIcon}>{item.icon}</div>
              <h3 style={featureHeading}>{item.title}</h3>
              <p style={featureText}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={testimonials}>
        <h2 style={sectionTitle}>What Our Guests Say</h2>

        <div style={testimonialGrid}>
          {[
            { text: "Absolutely stunning!", author: "Sarah K." },
            { text: "Exceptional service and villas.", author: "James L." },
            { text: "Perfect getaway!", author: "Priya D." },
          ].map((t, i) => (
            <blockquote key={i} style={testimonialCard}>
              “{t.text}” <br />
              <strong>– {t.author}</strong>
            </blockquote>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={cta}>
        <div style={glassStrip}>
          <h2 style={sectionTitle}>Ready for Your Dream Stay?</h2>
          <a href="/booking" style={ctaBtn}>
            Book Your Stay Now
          </a>
        </div>
      </section>

    </div>
  );
}

/* ================= RESPONSIVE STYLES ================= */

const pageBackground = {
  backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.65)), url(${heroImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
  minHeight: "100vh",
  color: "#fff",
};

const hero = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "0 20px",
};

const heroContent = {
  textAlign: "center",
  width: "100%",
};

const heroTitle = {
  fontSize: "clamp(32px, 6vw, 65px)",   // ✅ Responsive
  fontWeight: "800",
  marginBottom: "20px",
};

const heroSubtitle = {
  fontSize: "clamp(16px, 3vw, 28px)",   // ✅ Responsive
  maxWidth: "800px",
  margin: "0 auto",
};

const heroBox = {
  padding: "clamp(40px, 8vw, 150px)",   // ✅ Responsive padding
  width: "90%",                         // ✅ Mobile safe
  maxWidth: "1100px",
  margin: "0 auto",
  border: "3px solid rgba(197,157,95,0.95)",
  borderRadius: "30px",
};

const fadeIn = {
  opacity: 1,
};

const introSection = {
  padding: "clamp(60px, 10vw, 120px) 20px",
  display: "flex",
  justifyContent: "center",
};

const glassCard = {
  background: "rgba(255,255,255,0.15)",
  backdropFilter: "blur(12px)",
  padding: "clamp(30px, 6vw, 60px)",
  borderRadius: "20px",
  maxWidth: "900px",
  textAlign: "center",
};

const introText = {
  fontSize: "clamp(14px, 2vw, 18px)",
  lineHeight: "1.6",
};

const featuresSection = {
  padding: "clamp(60px, 10vw, 120px) 20px",
  textAlign: "center",
};

const featuresGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", // ✅ Auto responsive
  gap: "30px",
  marginTop: "40px",
};

const featureCard = {
  background: "rgba(255,255,255,0.18)",
  padding: "30px",
  borderRadius: "20px",
};

const featureIcon = { fontSize: "40px", marginBottom: "15px" };
const featureHeading = { fontSize: "20px", marginBottom: "10px" };
const featureText = { fontSize: "14px" };

const testimonials = {
  padding: "clamp(60px, 10vw, 120px) 20px",
  textAlign: "center",
};

const testimonialGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", // ✅ Responsive
  gap: "30px",
  marginTop: "40px",
};

const testimonialCard = {
  background: "rgba(255,255,255,0.9)",
  padding: "25px",
  borderRadius: "14px",
  color: "#000",
};

const cta = {
  padding: "clamp(80px, 12vw, 160px) 20px",
  display: "flex",
  justifyContent: "center",
};

const glassStrip = {
  width: "100%",
  padding: "clamp(50px, 8vw, 100px) 0",
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(10px)",
  textAlign: "center",
  borderTop: "2px solid rgba(255,255,255,0.3)",
  borderBottom: "2px solid rgba(255,255,255,0.3)",
};

const ctaBtn = {
  marginTop: "30px",
  display: "inline-block",
  padding: "15px 40px",
  background: "#c59d5f",
  color: "#000",
  fontWeight: "700",
  borderRadius: "10px",
  textDecoration: "none",
};

const sectionTitle = {
  fontSize: "clamp(24px, 4vw, 42px)", // ✅ Responsive
};

export default Home;