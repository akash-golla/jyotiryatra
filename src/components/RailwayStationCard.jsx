import { BusFront, Clock3, MapPin, TrainFront } from "lucide-react";

export default function RailwayStationCard({ temple }) {
  return (
    <section className="content-section" id="railway">
      <div className="section-heading">
        <p className="eyebrow"><span /> ARRIVE BY RAIL</p>
        <h2>Nearest railway stations</h2>
        <p>Compare the most practical railheads before planning your onward connection.</p>
      </div>
      <div className="station-cards">
        <article className="rail-card primary-rail-card">
          <span className="rail-card-tag">NEAREST OPTION</span>
          <span className="rail-icon"><TrainFront size={22} /></span>
          <h3>{temple.station.name}</h3>
          <p className="station-code">{temple.station.code}</p>
          <div className="rail-facts">
            <span><MapPin size={15} /> {temple.station.distance} from temple</span>
            <span><Clock3 size={15} /> {temple.station.drive}</span>
          </div>
        </article>
        {temple.alternatives.map((alternative) => (
          <article className="rail-card" key={alternative.code}>
            <span className="rail-card-tag">ALTERNATIVE</span>
            <span className="rail-icon muted-rail-icon"><TrainFront size={22} /></span>
            <h3>{alternative.name}</h3>
            <p className="station-code">{alternative.code} <span>· {alternative.distance}</span></p>
            <p className="alternative-note">{alternative.note}</p>
          </article>
        ))}
        <article className="rail-card local-rail-card">
          <span className="rail-card-tag">LAST MILE</span>
          <span className="rail-icon muted-rail-icon"><BusFront size={22} /></span>
          <h3>Local connections</h3>
          <p className="transport-pills">{temple.transport.map((item) => <span key={item}>{item}</span>)}</p>
          <p className="alternative-note">Approx. onward travel: {temple.roadTime}</p>
        </article>
      </div>
    </section>
  );
}
