import { jyotirlingas } from "../data/jyotirlingas.js";
import JyotirlingaCard from "./JyotirlingaCard.jsx";

export default function JyotirlingaGrid({ images, onSelect }) {
  return (
    <div className="temple-grid">
      {jyotirlingas.map((temple) => (
        <JyotirlingaCard
          key={temple.slug}
          temple={temple}
          image={images[temple.slug]}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
