import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import Footer from "./components/Footer.jsx";
import HeroSection from "./components/HeroSection.jsx";
import JourneyMap from "./components/JourneyMap.jsx";
import JyotirlingaGrid from "./components/JyotirlingaGrid.jsx";
import ModeJourney from "./components/ModeJourney.jsx";
import TempleHero from "./components/TempleHero.jsx";
import TempleStory from "./components/TempleStory.jsx";
import TransportModeSelector from "./components/TransportModeSelector.jsx";
import TransportTimeline from "./components/TransportTimeline.jsx";
import StartingLocationInput from "./components/StartingLocationInput.jsx";
import BrandEmblem from "./components/BrandEmblem.jsx";
import { jyotirlingas } from "./data/jyotirlingas.js";
import { transportInfo } from "./data/transportInfo.js";
import { useTempleImages } from "./hooks/useTempleImages.js";

function readRoute() {
  const url = new URL(window.location.href);
  const slug = url.searchParams.get("temple");
  const temple = jyotirlingas.find((item) => item.slug === slug);
  return {
    temple: temple ? { ...temple, ...transportInfo[temple.slug] } : null,
    origin: url.searchParams.get("origin") || "",
    mode: url.searchParams.get("mode") || "train",
  };
}

export default function App() {
  const route = readRoute();
  const [selectedTemple, setSelectedTemple] = useState(route.temple);
  const [origin, setOrigin] = useState(route.origin);
  const [mode, setMode] = useState(["train", "bus", "flight", "car"].includes(route.mode) ? route.mode : "train");
  const images = useTempleImages();

  useEffect(() => {
    const handlePopState = () => {
      const next = readRoute();
      setSelectedTemple(next.temple);
      setOrigin(next.origin);
      setMode(["train", "bus", "flight", "car"].includes(next.mode) ? next.mode : "train");
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const chooseTemple = (temple) => {
    const params = new URLSearchParams({ temple: temple.slug, mode });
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
    params.delete("station");
    params.delete("customStation");
    window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
  };

  const changeOrigin = (value) => {
    setOrigin(value);
    const params = new URLSearchParams(window.location.search);
    if (value.trim()) params.set("origin", value.trim());
    else params.delete("origin");
    params.delete("station");
    params.delete("customStation");
    window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
  };

  return selectedTemple ? (
    <>
      <header className="detail-nav shell">
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); backToExplore(); }}><BrandEmblem /><span>jyotirlinga<span className="brand-dot">.</span></span></a>
        <span className="detail-origin">Travel guide</span>
        <button className="detail-back" onClick={backToExplore}>All temples <ArrowRight size={15} /></button>
      </header>
      <TempleHero temple={selectedTemple} image={images[selectedTemple.slug]} onBack={backToExplore} />
      <main className="details-main shell">
        <StartingLocationInput value={origin} onChange={changeOrigin} />
        <TransportModeSelector mode={mode} onChange={changeMode} />
        <ModeJourney temple={selectedTemple} mode={mode} origin={origin.trim()} />
        <TransportTimeline temple={selectedTemple} origin={origin.trim()} mode={mode} />
        <JourneyMap temple={selectedTemple} origin={origin.trim()} mode={mode} />
        <TempleStory temple={selectedTemple} />
      </main>
      <Footer />
    </>
  ) : (
    <>
      <HeroSection
        onExplore={() => document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" })}
      />
      <main>
        <section className="explore-section shell" id="explore">
          <div className="section-heading explore-heading">
            <p className="eyebrow"><span /> TWELVE SACRED DESTINATIONS</p>
            <h2>Explore the Jyotirlingas</h2>
          </div>
          <JyotirlingaGrid images={images} onSelect={chooseTemple} />
        </section>
      </main>
      <Footer />
    </>
  );
}
