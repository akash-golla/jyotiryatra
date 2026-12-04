import { ArrowDown } from "lucide-react";

export default function HeroSection({ image, onExplore }) {
  return (
    <section className="hero" id="home">
      <div className="hero-image" style={image ? { backgroundImage: `url("${image}")` } : undefined} aria-hidden="true" />
      <div className="hero-overlay" />
      <nav className="navbar shell">
        <a className="brand" href="#home" aria-label="Jyotirlinga home">
          <span className="brand-mark">ॐ</span>
          <span>jyotirlinga<span className="brand-dot">.</span></span>
        </a>
        <div className="nav-links">
          <a href="#explore">Explore</a>
          <a href="#journey">The journey</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-cta" href="#explore">Plan your pilgrimage <span>↗</span></a>
      </nav>
      <div className="hero-content shell">
        <p className="eyebrow hero-eyebrow"><span /> A JOURNEY OF FAITH, MADE EASIER</p>
        <h1>Explore the 12<br /><em>Jyotirlingas</em> of India</h1>
        <p className="hero-subtitle">Choose your sacred destination and explore the journey by rail, road or air.</p>
        <a className="hero-scroll" href="#explore"><ArrowDown size={16} /> Explore all 12 sacred sites</a>
      </div>
    </section>
  );
}
