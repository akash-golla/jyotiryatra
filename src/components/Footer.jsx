import { ArrowUpRight } from "lucide-react";
import BrandEmblem from "./BrandEmblem.jsx";

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-main shell">
        <div className="footer-brand">
          <a className="brand footer-logo" href="#home"><BrandEmblem /><span>jyotirlinga<span className="brand-dot">.</span></span></a>
          <p>A thoughtful starting point for your journey to India's sacred Shiva temples.</p>
        </div>
        <div className="footer-links">
          <a href="#explore">Explore the temples</a>
          <a href="#journey">Travel guide</a>
          <a href="https://www.irctc.co.in/" target="_blank" rel="noreferrer">IRCTC <ArrowUpRight size={13} /></a>
          <a href="https://www.indianrail.gov.in/" target="_blank" rel="noreferrer">Indian Railways <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="footer-dedication" aria-label="Jyotirlinga spiritual emblem">
        <BrandEmblem className="dedication-emblem" />
      </div>
      <div className="footer-bottom shell"><span>© {new Date().getFullYear()} Jyotirlinga Travel Guide</span><span>Made for the journey within.</span></div>
    </footer>
  );
}
