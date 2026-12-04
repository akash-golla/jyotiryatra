export default function JyotirlingaCard({ temple, image, onSelect }) {
  return (
    <button className="temple-card" onClick={() => onSelect(temple)} aria-label={`Explore the journey to ${temple.name} Jyotirlinga`}>
      <div className="temple-card-image">
        {image
          ? <img src={image} alt={`${temple.name} Jyotirlinga temple`} loading="lazy" />
          : <div className="image-placeholder" aria-hidden="true" />}
      </div>
      <h3 className="temple-card-name">{temple.name}</h3>
    </button>
  );
}
