import { BusFront, CarFront, Plane, TrainFront } from "lucide-react";

const modes = [
  { id: "train", label: "Train", caption: "Railheads & last mile", Icon: TrainFront },
  { id: "bus", label: "Bus", caption: "Road connections", Icon: BusFront },
  { id: "flight", label: "Flight", caption: "Airports & transfers", Icon: Plane },
  { id: "car", label: "Car / Bike", caption: "Plan your own drive", Icon: CarFront },
];

export default function TransportModeSelector({ mode, onChange }) {
  return (
    <section className="content-section mode-section" id="transport">
      <div className="section-heading">
        <p className="eyebrow"><span /> PLAN YOUR WAY</p>
        <h2>Choose your mode of transport</h2>
        <p>Switch travel modes at any time. Your selected Jyotirlinga stays the same.</p>
      </div>
      <div className="mode-grid" role="tablist" aria-label="Choose your mode of transport">
        {modes.map(({ id, label, caption, Icon }) => (
          <button
            className={`mode-card${mode === id ? " is-active" : ""}`}
            key={id}
            role="tab"
            aria-selected={mode === id}
            onClick={() => onChange(id)}
          >
            <span className="mode-icon"><Icon size={21} /></span>
            <span className="mode-copy"><strong>{label}</strong><small>{caption}</small></span>
            <span className="mode-radio" />
          </button>
        ))}
      </div>
    </section>
  );
}
