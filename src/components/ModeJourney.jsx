import { ArrowUpRight, BusFront, CarFront, CircleAlert, MapPin, Plane, Route, TrainFront } from "lucide-react";
import RailwayStationCard from "./RailwayStationCard.jsx";
import TrainDetailsTable from "./TrainDetailsTable.jsx";
import { flightOptions } from "../data/transportInfo.js";

function ModeNotice({ children }) {
  return <div className="mode-notice"><CircleAlert size={18} /><p>{children}</p></div>;
}

export default function ModeJourney({ temple, mode, origin }) {
  const drivingDirections = origin
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(temple.name + " Jyotirlinga, " + temple.city)}&travelmode=driving`
    : null;
  const transitDirections = origin
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(temple.name + " Jyotirlinga, " + temple.city)}&travelmode=transit`
    : null;

  if (mode === "train") {
    return (
      <>
        <RailwayStationCard temple={temple} />
        <TrainDetailsTable destination={temple.station.name} origin={origin} />
        {!origin && <ModeNotice>Enter your starting city or railway station above to prepare directions. Verified train schedules are not connected, so check current services with official railway sources.</ModeNotice>}
      </>
    );
  }

  if (mode === "bus") {
    return (
      <section className="content-section mode-result">
        <div className="section-heading">
          <p className="eyebrow"><span /> ROAD CONNECTIONS</p>
          <h2>Plan the bus journey</h2>
          <p>Use your chosen starting point and the temple location to check current intercity and local road connections.</p>
        </div>
        <div className="mode-detail-card">
          <span className="mode-result-icon"><BusFront size={22} /></span>
          <div className="mode-detail-grid">
            <div><small>STARTING POINT</small><strong>{origin || "Enter a starting location above"}</strong></div>
            <div><small>DESTINATION</small><strong>{temple.city}, {temple.state}</strong></div>
            <div><small>LOCAL CONNECTION</small><strong>{temple.transport.join(", ")}</strong></div>
            <div><small>LAST-MILE GUIDE</small><strong>{temple.station.name} → temple: {temple.roadTime}</strong></div>
          </div>
          <ModeNotice>Verified bus operators, terminals, schedules and fares are not connected. No bus services are assumed; check official state transport or operator information before travel.</ModeNotice>
          {transitDirections
            ? <a className="mode-link" href={transitDirections} target="_blank" rel="noreferrer">Check public-transport directions <ArrowUpRight size={16} /></a>
            : <p className="mode-link-hint">Enter a starting location above to open directions.</p>}
        </div>
      </section>
    );
  }

  if (mode === "flight") {
    const airport = flightOptions[temple.slug];
    return (
      <section className="content-section mode-result">
        <div className="section-heading">
          <p className="eyebrow"><span /> AIR & ONWARD TRAVEL</p>
          <h2>Plan the flight connection</h2>
          <p>Use the suggested airport as a starting point for checking current flights and onward transfers.</p>
        </div>
        <div className="mode-detail-card">
          <span className="mode-result-icon"><Plane size={22} /></span>
          <div className="mode-detail-grid">
            <div><small>STARTING POINT</small><strong>{origin || "Enter a starting location above"}</strong></div>
            <div><small>SUGGESTED AIRPORT</small><strong>{airport.airport}</strong></div>
            <div><small>ONWARD CONNECTION</small><strong>{temple.city}, {temple.state}</strong></div>
            <div><small>FINAL LOCAL TRANSFER</small><strong>{temple.transport.join(", ")}</strong></div>
          </div>
          <p className="mode-airport-note"><MapPin size={16} /> {airport.note}</p>
          <ModeNotice>Flight routes, connecting airports, operating airlines, schedules and fares are not connected. Check current services with airlines and confirm onward road or rail transport separately.</ModeNotice>
          {transitDirections
            ? <a className="mode-link" href={transitDirections} target="_blank" rel="noreferrer">View onward directions <ArrowUpRight size={16} /></a>
            : <p className="mode-link-hint">Enter a starting location above to open directions.</p>}
        </div>
      </section>
    );
  }

  return (
    <section className="content-section mode-result">
      <div className="section-heading">
        <p className="eyebrow"><span /> TAKE THE OPEN ROAD</p>
        <h2>Plan by car or bike</h2>
        <p>Open a live map to plan a road route from your chosen starting point.</p>
      </div>
      <div className="mode-detail-card drive-card">
        <span className="mode-result-icon"><CarFront size={22} /></span>
        <div className="mode-detail-grid">
          <div><small>START</small><strong>{origin || "Enter a starting location above"}</strong></div>
          <div><small>DESTINATION</small><strong>{temple.name} Jyotirlinga, {temple.city}</strong></div>
          <div><small>LOCAL APPROACH</small><strong>{temple.station.name} · {temple.station.distance} to temple</strong></div>
          <div><small>LAST-MILE OPTIONS</small><strong>{temple.transport.join(", ")}</strong></div>
        </div>
        <div className="drive-guidance"><Route size={19} /><p>Driving distance, duration and suggested stops depend on your exact route and current road conditions. Google Maps will calculate these when you open directions.</p></div>
        {drivingDirections
          ? <a className="mode-link" href={drivingDirections} target="_blank" rel="noreferrer">Navigate with Google Maps <ArrowUpRight size={16} /></a>
          : <p className="mode-link-hint">Enter a starting location above to create your driving route.</p>}
      </div>
    </section>
  );
}
