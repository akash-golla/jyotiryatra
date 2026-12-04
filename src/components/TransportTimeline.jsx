import { BusFront, CarFront, Footprints, MapPin, Plane, TrainFront } from "lucide-react";

export default function TransportTimeline({ temple, origin, mode }) {
  const stepsByMode = {
    train: [
      { icon: TrainFront, title: origin ? `Check trains from ${origin}` : "Enter your starting location above", detail: "Train schedules are not connected. Confirm a direct or connecting service with an official railway source." },
      { icon: MapPin, title: `Arrive at ${temple.station.name} (${temple.station.code})`, detail: `Listed railhead · ${temple.station.distance} from the temple.` },
    ],
    bus: [
      { icon: BusFront, title: origin ? `Check bus connections from ${origin}` : "Enter your starting location above", detail: "Bus terminals, operators and schedules are not connected; confirm the route with official providers." },
      { icon: MapPin, title: `Continue toward ${temple.city}`, detail: `Plan the final transfer using local options: ${temple.transport.join(", ")}.` },
    ],
    flight: [
      { icon: Plane, title: origin ? `Check flights from ${origin}` : "Enter your starting location above", detail: "Airline routes and schedules are not connected; confirm service directly with airlines." },
      { icon: MapPin, title: `Arrange onward travel to ${temple.city}`, detail: "Confirm road or rail transfer and local transport before booking." },
    ],
    car: [
      { icon: CarFront, title: origin ? `Plan a road route from ${origin}` : "Enter your starting location above", detail: "Use current navigation for driving distance, duration and road conditions." },
      { icon: MapPin, title: `Follow local directions to ${temple.name}`, detail: `Local onward options: ${temple.transport.join(", ")}.` },
    ],
  };
  const steps = [
    ...(stepsByMode[mode] ?? stepsByMode.train),
    ...(temple.specialSteps ?? []).map((detail) => ({ icon: MapPin, title: "Important onward journey", detail })),
    { icon: Footprints, title: `Arrive at ${temple.name} Jyotirlinga`, detail: "Follow local signs and temple guidance for the final approach." },
  ];

  return (
    <section className="content-section timeline-section" id="journey">
      <div className="section-heading">
        <p className="eyebrow"><span /> THE LAST MILE</p>
        <h2>How to reach the temple</h2>
        <p>A simple outline from your location to the temple gate.</p>
      </div>
      <div className="timeline">
        {steps.map(({ icon: Icon, title, detail }, index) => (
          <article className="timeline-step" key={`${title}-${index}`}>
            <span className="timeline-marker"><Icon size={17} /></span>
            <div className="timeline-copy">
              <span className="timeline-step-number">STEP {String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
