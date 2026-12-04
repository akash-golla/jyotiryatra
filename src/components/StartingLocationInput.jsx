import { MapPin } from "lucide-react";

export default function StartingLocationInput({ value, onChange }) {
  return (
    <section className="origin-section" aria-label="Starting location">
      <label className="origin-input-wrap">
        <span className="origin-input-icon"><MapPin size={19} /></span>
        <span className="origin-input-copy">
          <strong>Your starting location</strong>
          <small>Enter a city, railway station, airport or address</small>
        </span>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="e.g. Pune, Mumbai Airport, or an address"
          aria-label="Enter your starting city, railway station, airport, or location"
          autoComplete="street-address"
        />
      </label>
      <p className="origin-help">Leave this blank until you’re ready. Route directions use the location you enter; no starting place is assumed.</p>
    </section>
  );
}
