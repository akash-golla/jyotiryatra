import { ArrowLeft, MapPin } from "lucide-react";

export default function TempleHero({ temple, image, onBack }) {
  return (
    <section className="temple-hero">
      {image && <img className="temple-hero-image" src={image} alt="" />}
      <div className="temple-hero-shade" />
      <div className="temple-hero-content shell">
        <button className="back-button" onClick={onBack}><ArrowLeft size={16} /> Back to all Jyotirlingas</button>
        <p className="eyebrow hero-eyebrow"><span /> YOUR PILGRIMAGE, STEP BY STEP</p>
        <h1>{temple.name}<br /><em>Jyotirlinga</em></h1>
        <p className="temple-hero-location"><MapPin size={17} /> {temple.city}, {temple.state}</p>
        <p className="temple-hero-intro">{temple.intro}</p>
      </div>
    </section>
  );
}
