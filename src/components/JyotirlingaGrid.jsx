import { jyotirlingas } from "../data/jyotirlingas.js";
import JyotirlingaCard from "./JyotirlingaCard.jsx";

export default function JyotirlingaGrid({ images, onSelect }) {
  return (
    <div className="temple-grid">
      {jyotirlingas.map((temple, index) => (
        <JyotirlingaCard
          key={temple.slug}
          temple={{ ...temple, number: index + 1 }}
          image={images[temple.slug]}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
