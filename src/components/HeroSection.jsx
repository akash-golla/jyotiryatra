import { ArrowDown, MapPin, TrainFront } from "lucide-react";
import { startingStations } from "../data/jyotirlingas.js";

export default function HeroSection({ station, setStation, customStation, setCustomStation, image, onExplore }) {
  const knownStation = startingStations.find((item) => item.code === station);
  const stationInput = station === "other" ? customStation : `${knownStation?.name ?? "Secunderabad Junction"} (${knownStation?.code ?? "SC"})`;

  const updateStartingStation = (value) => {
    const match = startingStations.find((item) =>
      value.trim().toLowerCase() === item.name.toLowerCase()
      || value.trim().toLowerCase() === item.code.toLowerCase()
      || value.trim().toLowerCase() === `${item.name.toLowerCase()} (${item.code.toLowerCase()})`,
    );
    if (match) {
      setStation(match.code);
      setCustomStation("");
    } else {
      setStation("other");
      setCustomStation(value);
    }
  };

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
        <p className="hero-subtitle">Choose your sacred destination and discover how to reach it by train.</p>
        <a className="hero-scroll" href="#explore"><ArrowDown size={16} /> Explore all 12 sacred sites</a>
      </div>
      <div className="station-bar shell">
        <div className="station-prompt">
          <span className="station-icon"><TrainFront size={20} /></span>
          <span><strong>Start your journey</strong><small>Choose your starting railway station</small></span>
        </div>
        <label className="station-input-wrap">
          <MapPin size={17} />
          <input
            value={stationInput}
            onFocus={(event) => event.target.select()}
            onChange={(event) => updateStartingStation(event.target.value)}
            placeholder="Enter starting railway station"
            aria-label="Starting railway station"
            list="station-suggestions"
          />
          <datalist id="station-suggestions">
            {startingStations.map((item) => <option key={item.code} value={`${item.name} (${item.code})`} />)}
          </datalist>
        </label>
        <button className="station-action" onClick={onExplore}>Choose a temple <span>→</span></button>
      </div>
    </section>
  );
}
