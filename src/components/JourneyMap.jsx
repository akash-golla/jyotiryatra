import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip, useMap } from "react-leaflet";
import { ArrowUpRight, MapPinned } from "lucide-react";
import { useEffect, useMemo } from "react";

function FitJourney({ points }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(points, { padding: [36, 36] });
  }, [map, points]);
  return null;
}

export default function JourneyMap({ temple, origin, mode }) {
  const points = useMemo(() => [temple.station.coords, temple.coords], [temple]);
  const localRouteUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(temple.station.name + " Railway Station")}&destination=${encodeURIComponent(temple.name + " Jyotirlinga, " + temple.city)}&travelmode=driving`;
  const directionsUrl = origin
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(temple.name + " Jyotirlinga, " + temple.city)}&travelmode=${mode === "car" ? "driving" : "transit"}`
    : null;

  return (
    <section className="content-section map-section" id="map">
      <div className="map-header">
        <div className="section-heading">
          <p className="eyebrow"><span /> YOUR ROUTE, AT A GLANCE</p>
          <h2>The journey map</h2>
          <p>{origin ? `Directions use “${origin}” as the origin; map markers show the arrival railhead and temple.` : "Map markers show the arrival railhead and temple. Enter an origin above to open directions."}</p>
        </div>
        {directionsUrl && <a className="map-directions" href={directionsUrl} target="_blank" rel="noreferrer">Open directions <ArrowUpRight size={16} /></a>}
      </div>
      <div className="journey-map">
        <MapContainer bounds={points} scrollWheelZoom={false} className="leaflet-map">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FitJourney points={points} />
          <CircleMarker center={temple.station.coords} radius={8} pathOptions={{ color: "#fff", weight: 3, fillColor: "#df8b35", fillOpacity: 1 }}><Tooltip>{temple.station.name} ({temple.station.code}) · arrival railhead</Tooltip></CircleMarker>
          <CircleMarker center={temple.coords} radius={9} pathOptions={{ color: "#fff", weight: 3, fillColor: "#a84c2b", fillOpacity: 1 }}><Tooltip>{temple.name} Jyotirlinga</Tooltip></CircleMarker>
          <Polyline positions={[temple.station.coords, temple.coords]} pathOptions={{ color: "#db8841", weight: 3, dashArray: "7 8" }}>
            <Tooltip>Indicative connection only — follow the road route in Google Maps</Tooltip>
          </Polyline>
        </MapContainer>
      </div>
      <div className="map-legend">
        <span><i className="legend-rail" /> {temple.station.name} ({temple.station.code})</span>
        <span><i className="legend-temple" /> {temple.name} Temple</span>
        <a href={localRouteUrl} target="_blank" rel="noreferrer"><MapPinned size={15} /> Local road directions</a>
      </div>
      <p className="map-note">Map markers are approximate. The dashed line is illustrative, not a road route; use Google Maps directions for current road guidance. The rail leg is not plotted as an actual train route.</p>
    </section>
  );
}
