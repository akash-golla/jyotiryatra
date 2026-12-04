export const transportInfo = {
  somnath: {
    station: { name: "Somnath", code: "SMNH", distance: "1 km", drive: "5–10 min", coords: [20.895, 70.397] },
    alternatives: [{ name: "Veraval Junction", code: "VRL", distance: "6 km", note: "Frequent local road connections" }],
    transport: ["Auto-rickshaw", "Taxi", "Local bus"],
    roadTime: "5–15 min",
  },
  mallikarjuna: {
    station: { name: "Markapur Road", code: "MRK", distance: "Approx. 85 km", drive: "2.5–3.5 hr", coords: [15.736, 79.268] },
    alternatives: [
      { name: "Nandyal", code: "NDL", distance: "Approx. 160 km", note: "Check onward road connections" },
      { name: "Kurnool City", code: "KRNT", distance: "Approx. 180 km", note: "Alternative railhead" },
    ],
    transport: ["State bus", "Taxi", "Shared jeep"],
    roadTime: "Approx. 2.5–3.5 hr",
  },
  mahakaleshwar: {
    station: { name: "Ujjain Junction", code: "UJN", distance: "Approx. 2 km", drive: "10–15 min", coords: [23.183, 75.776] },
    alternatives: [{ name: "Indore Junction", code: "INDB", distance: "Approx. 55 km", note: "Larger city railhead" }],
    transport: ["Auto-rickshaw", "Taxi", "City bus"],
    roadTime: "10–20 min",
  },
  omkareshwar: {
    station: { name: "Omkareshwar Road", code: "OM", distance: "Approx. 12 km", drive: "25–40 min", coords: [22.258, 76.369] },
    alternatives: [{ name: "Khandwa Junction", code: "KNW", distance: "Approx. 70 km", note: "Check train connectivity and current local transport" }],
    transport: ["Bus", "Taxi", "Auto-rickshaw"],
    roadTime: "25–40 min from Omkareshwar Road",
  },
  kedarnath: {
    station: { name: "Rishikesh", code: "RKSH", distance: "Approx. 215 km by road to Gaurikund", drive: "About 7–9 hr to Gaurikund", coords: [30.107, 78.293] },
    alternatives: [{ name: "Haridwar Junction", code: "HW", distance: "Approx. 230 km by road to Gaurikund", note: "Alternative railhead with wider rail connectivity" }],
    transport: ["Bus / taxi to Gaurikund", "Authorized trek or local arrangements"],
    roadTime: "About 7–9 hr to Gaurikund, then trek",
    specialSteps: [
      "Continue by road to Gaurikund and check official pilgrimage advisories.",
      "Complete the onward trek or use authorized local arrangements; confirm seasonal access in advance.",
    ],
  },
  bhimashankar: {
    station: { name: "Pune Junction", code: "PUNE", distance: "Approx. 110 km", drive: "About 3–4 hr", coords: [18.528, 73.874] },
    alternatives: [{ name: "Karjat", code: "KJT", distance: "Approx. 120 km", note: "Compare onward road options before choosing" }],
    transport: ["State bus (service varies)", "Taxi", "Shared jeep"],
    roadTime: "About 3–4 hr",
  },
  "kashi-vishwanath": {
    station: { name: "Varanasi Junction", code: "BSB", distance: "Approx. 4 km", drive: "20–35 min", coords: [25.317, 82.988] },
    alternatives: [
      { name: "Banaras", code: "BSBS", distance: "Approx. 6 km", note: "Another convenient city station" },
      { name: "Varanasi City", code: "BCY", distance: "Approx. 4 km", note: "Check the specific train's stop" },
    ],
    transport: ["Auto-rickshaw", "Taxi", "E-rickshaw, then walk"],
    roadTime: "20–35 min, traffic dependent",
  },
  trimbakeshwar: {
    station: { name: "Nashik Road", code: "NK", distance: "Approx. 39 km", drive: "About 1–1.5 hr", coords: [19.947, 73.842] },
    alternatives: [{ name: "Devlali", code: "DVL", distance: "Approx. 49 km", note: "Check train stops and road availability" }],
    transport: ["Bus", "Taxi", "Shared cab"],
    roadTime: "About 1–1.5 hr",
  },
  baidyanath: {
    station: { name: "Deoghar", code: "DGHR", distance: "Approx. 5 km", drive: "15–25 min", coords: [24.490, 86.654] },
    alternatives: [{ name: "Jasidih Junction", code: "JSME", distance: "Approx. 8 km", note: "Often useful for wider rail connections" }],
    transport: ["Auto-rickshaw", "Taxi", "Local bus"],
    roadTime: "15–25 min",
  },
  nageshwar: {
    station: { name: "Dwarka", code: "DWK", distance: "Approx. 17 km", drive: "30–40 min", coords: [22.239, 68.968] },
    alternatives: [{ name: "Okha", code: "OKHA", distance: "Approx. 25 km", note: "Check train timings and local onward options" }],
    transport: ["Taxi", "Auto-rickshaw", "Local bus (service varies)"],
    roadTime: "30–40 min",
  },
  ramanathaswamy: {
    station: { name: "Rameswaram", code: "RMM", distance: "Approx. 1 km", drive: "5–10 min", coords: [9.287, 79.313] },
    alternatives: [{ name: "Mandapam", code: "MMM", distance: "Approx. 18 km", note: "Mainland alternative; onward road travel required" }],
    transport: ["Auto-rickshaw", "Taxi", "Walk"],
    roadTime: "5–10 min",
  },
  grishneshwar: {
    station: { name: "Chhatrapati Sambhajinagar", code: "AWB", distance: "Approx. 30 km", drive: "About 1 hr", coords: [19.861, 75.322] },
    alternatives: [{ name: "Jalna", code: "J", distance: "Approx. 65 km", note: "Alternative railhead; compare train connectivity" }],
    transport: ["Bus", "Taxi", "Auto-rickshaw"],
    roadTime: "About 1 hr",
  },
};

export const flightOptions = {
  somnath: { airport: "Diu Airport (DIU)", note: "Check current airline service and onward road connections; service availability can change." },
  mallikarjuna: { airport: "Rajiv Gandhi International Airport, Hyderabad (HYD)", note: "Continue by road toward Srisailam; check current road and bus arrangements." },
  mahakaleshwar: { airport: "Devi Ahilya Bai Holkar Airport, Indore (IDR)", note: "Ujjain is connected to Indore by road; confirm current onward transport." },
  omkareshwar: { airport: "Devi Ahilya Bai Holkar Airport, Indore (IDR)", note: "Continue by road to Omkareshwar; compare this option with rail and road connections." },
  kedarnath: { airport: "Jolly Grant Airport, Dehradun (DED)", note: "A long road transfer to the pilgrimage route is required, followed by the authorized onward journey." },
  bhimashankar: { airport: "Pune Airport (PNQ)", note: "Continue by road through the Sahyadri hills; confirm local transport." },
  "kashi-vishwanath": { airport: "Lal Bahadur Shastri International Airport, Varanasi (VNS)", note: "Continue by road toward the old city; vehicle restrictions apply near the temple." },
  trimbakeshwar: { airport: "Nashik Airport (ISK)", note: "Confirm current commercial flight service; Mumbai is a wider alternative with a longer road transfer." },
  baidyanath: { airport: "Deoghar Airport (DGH)", note: "Check current scheduled airline service and local connections." },
  nageshwar: { airport: "Jamnagar Airport (JGA)", note: "Continue by road to Dwarka and Nageshwar; confirm current services and transfers." },
  ramanathaswamy: { airport: "Madurai Airport (IXM)", note: "Rameswaram requires a substantial onward road or rail journey; compare connections." },
  grishneshwar: { airport: "Chhatrapati Sambhajinagar Airport (IXU)", note: "Continue by road to Verul/Ellora; confirm local transport." },
};
