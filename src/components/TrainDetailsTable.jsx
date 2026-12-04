import { CircleAlert, TrainFront } from "lucide-react";

const columns = ["Train number", "Train name", "From", "To", "Departure", "Arrival", "Duration", "Running days"];

export default function TrainDetailsTable({ destination, origin }) {
  return (
    <section className="content-section train-section">
      <div className="section-heading">
        <p className="eyebrow"><span /> TIMETABLE</p>
        <h2>Train details</h2>
        <p>Schedules change. Always confirm your exact train and travel date with an official source.</p>
      </div>
      <div className="train-notice">
        <CircleAlert size={20} />
        <div>
          <strong>Verified timetable data isn’t connected yet</strong>
          <p>No train numbers, names, timings or running days are shown, so you won’t mistake examples for real services. Search the current route on IRCTC or NTES before booking.</p>
        </div>
      </div>
      <div className="table-scroll" role="region" aria-label="Train timetable" tabIndex="0">
        <table>
          <thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
          <tbody><tr><td className="empty-table" colSpan={columns.length}><TrainFront size={18} />{origin ? ` Requested route: ${origin} to ${destination}. ` : "Enter a starting location above. "}Verified train options will appear when an official timetable source is configured.</td></tr></tbody>
        </table>
      </div>
      <p className="data-disclaimer">Timetable information is not the same as live running status or seat availability.</p>
    </section>
  );
}
