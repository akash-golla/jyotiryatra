# Jyotirlinga Travel Guide

A React and Vite website for exploring India's 12 Jyotirlingas and planning the onward journey by rail and road.

## Requirements

- Node.js 18 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/`).

## Production build

```bash
npm run build
npm run preview
```

## Features

- Responsive homepage with clickable cards for all 12 Jyotirlingas.
- Starting-station selection, defaulting to Secunderabad Junction (SC).
- Destination details including railheads, indicative distances, local transport, and step-by-step guidance.
- Interactive map using OpenStreetMap tiles and links to Google Maps directions.
- Temple photographs loaded from Wikipedia article thumbnails.

## Railway data and travel information

Verified train timetable data is not connected. The guide intentionally does not invent train numbers, names, times, running days, or seat availability. Confirm current schedules with official railway sources such as [IRCTC](https://www.irctc.co.in/) or [Indian Railways](https://www.indianrail.gov.in/).

Station distances, road travel times, and local transport details are indicative; verify them before travelling. Temple images, map tiles, and web fonts require an internet connection and are supplied by their respective external services.
