import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Compass, Heart, ShieldCheck, Sparkles } from "lucide-react";
import Footer from "./components/Footer.jsx";
import HeroSection from "./components/HeroSection.jsx";
import JourneyMap from "./components/JourneyMap.jsx";
import JyotirlingaGrid from "./components/JyotirlingaGrid.jsx";
import ModeJourney from "./components/ModeJourney.jsx";
import TempleHero from "./components/TempleHero.jsx";
import TempleStory from "./components/TempleStory.jsx";
import TransportModeSelector from "./components/TransportModeSelector.jsx";
import TransportTimeline from "./components/TransportTimeline.jsx";
import { jyotirlingas, startingStations } from "./data/jyotirlingas.js";
import { transportInfo } from "./data/transportInfo.js";
import { useTempleImages } from "./hooks/useTempleImages.js";

function readRoute() {
  const url = new URL(window.location.href);
  const slug = url.searchParams.get("temple");
  const temple = jyotirlingas.find((item) => item.slug === slug);
  return {
    temple: temple ? { ...temple, ...transportInfo[temple.slug] } : null,
    station: url.searchParams.get("station") || "SC",
    customStation: url.searchParams.get("origin") || url.searchParams.get("customStation") || "",
    mode: url.searchParams.get("mode") || "train",
  };
}

export default function App() {
  const route = readRoute();
  const [selectedTemple, setSelectedTemple] = useState(route.temple);
  const [station, setStation] = useState(route.station);
  const [customStation, setCustomStation] = useState(route.customStation);
  const [mode, setMode] = useState(["train", "bus", "flight", "car"].includes(route.mode) ? route.mode : "train");
  const images = useTempleImages();

  useEffect(() => {
    const handlePopState = () => {
      const next = readRoute();
      setSelectedTemple(next.temple);
      setStation(next.station);
      setCustomStation(next.customStation);
      setMode(["train", "bus", "flight", "car"].includes(next.mode) ? next.mode : "train");
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const startingStation = useMemo(() => {
    if (station === "other") return customStation.trim() || "your chosen starting point";
    return startingStations.find((item) => item.code === station)?.name ?? "Secunderabad Junction";
  }, [station, customStation]);

  const chooseTemple = (temple) => {
    if (station === "other" && !customStation.trim()) {
      document.querySelector(".station-input-wrap input")?.focus();
      return;
    }
    const params = new URLSearchParams({ temple: temple.slug, station, mode });
    if (station === "other") params.set("origin", customStation.trim());
    window.history.pushState({}, "", `?${params.toString()}`);
    setSelectedTemple({ ...temple, ...transportInfo[temple.slug] });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToExplore = () => {
    window.history.pushState({}, "", window.location.pathname);
    setSelectedTemple(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeMode = (nextMode) => {
    setMode(nextMode);
    const params = new URLSearchParams(window.location.search);
    params.set("mode", nextMode);
    window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
  };

  return selectedTemple ? (
    <>
      <header className="detail-nav shell">
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); backToExplore(); }}><span className="brand-mark">ॐ</span><span>jyotirlinga<span className="brand-dot">.</span></span></a>
        <span className="detail-origin"><span className="origin-dot" /> Starting from <strong>{startingStation}</strong></span>
        <button className="detail-back" onClick={backToExplore}>All temples <ArrowRight size={15} /></button>
      </header>
      <TempleHero temple={selectedTemple} image={images[selectedTemple.slug]} onBack={backToExplore} />
      <main className="details-main shell">
        <TransportModeSelector mode={mode} onChange={changeMode} />
        <ModeJourney temple={selectedTemple} mode={mode} startingStation={startingStation} />
        <TransportTimeline temple={selectedTemple} startingStation={startingStation} mode={mode} />
        <JourneyMap temple={selectedTemple} stationCode={station} customStation={customStation} mode={mode} />
        <TempleStory temple={selectedTemple} />
      </main>
      <Footer />
    </>
  ) : (
    <>
      <HeroSection
        station={station}
        setStation={setStation}
        customStation={customStation}
        setCustomStation={setCustomStation}
        image={images.somnath}
        onExplore={() => document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" })}
      />
      <main>
        <section className="explore-section shell" id="explore">
          <div className="section-heading explore-heading">
            <p className="eyebrow"><span /> TWELVE SACRED DESTINATIONS</p>
            <h2>Find the place<br />that calls to you.</h2>
            <p>Each Jyotirlinga has its own story. Choose a temple to explore a thoughtful route by rail and road.</p>
          </div>
          <JyotirlingaGrid images={images} onSelect={chooseTemple} />
          <div className="explore-footnote"><Sparkles size={16} /><span>Your starting station: <strong>{startingStation}</strong></span><span>Choose any temple to see the journey</span></div>
        </section>
        <section className="why-section" id="journey">
          <div className="why-inner shell">
            <div className="why-copy">
              <p className="eyebrow"><span /> MORE THAN A DESTINATION</p>
              <h2>A pilgrimage is personal.<br /><em>Planning can be simpler.</em></h2>
              <p>From the first railway connection to the last mile, find the practical details that help you travel with more confidence and less guesswork.</p>
            </div>
            <div className="benefit-grid">
              <article><span><Compass size={20} /></span><h3>Clear onward routes</h3><p>Know the closest railheads, alternatives and local transport before you set out.</p></article>
              <article><span><ShieldCheck size={20} /></span><h3>Honest information</h3><p>Indicative distances are labelled, and unverified train schedules are never invented.</p></article>
              <article><span><Heart size={20} /></span><h3>Made for every pilgrim</h3><p>Simple, step-by-step guidance designed to make the journey easier to follow.</p></article>
              <article><span><BadgeCheck size={20} /></span><h3>Check before travel</h3><p>Use official sources to confirm train schedules, temple access and local arrangements.</p></article>
            </div>
          </div>
        </section>
        <section className="planning-section shell">
          <div>
            <p className="eyebrow"><span /> A NOTE ON RAIL TRAVEL</p>
            <h2>Plan with care.<br /><em>Travel with faith.</em></h2>
          </div>
          <div className="planning-note">
            <p>Transport schedules and local arrangements are not connected in this guide. Confirm services and access arrangements with official providers before travelling.</p>
            <a href="https://www.indianrail.gov.in/" target="_blank" rel="noreferrer">Check official railway information <ArrowRight size={16} /></a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
