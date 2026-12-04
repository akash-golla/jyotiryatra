import { ArrowUpRight, MapPin } from "lucide-react";

export default function JyotirlingaCard({ temple, image, onSelect }) {
  return (
    <button className="temple-card" onClick={() => onSelect(temple)} aria-label={`Explore the journey to ${temple.name} Jyotirlinga`}>
      <div className="temple-card-image">
        {image
          ? <img src={image} alt={`${temple.name} Jyotirlinga temple`} loading="lazy" />
          : <div className="image-placeholder"><span>ॐ</span><small>Photograph loading</small></div>}
        <span className="card-number">{String(temple.number).padStart(2, "0")}</span>
        <span className="card-arrow"><ArrowUpRight size={19} /></span>
      </div>
      <div className="temple-card-copy">
        <h3>{temple.name} <span>Jyotirlinga</span></h3>
        <p className="card-location"><MapPin size={13} /> {temple.city}, {temple.state}</p>
        <p className="card-description">{temple.description}</p>
        <span className="card-link">Explore this sacred place <span>→</span></span>
      </div>
    </button>
  );
}
