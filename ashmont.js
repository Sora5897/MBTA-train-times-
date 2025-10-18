// ashmont.js
import fetch from "node-fetch"; // if running locally, or just use native fetch in Deno or Bun

const MBTA_API = "https://api-v3.mbta.com/predictions?filter[stop]=place-asmnl&filter[route]=Red&sort=departure_time";

async function getNextTrains() {
  try {
    const res = await fetch(MBTA_API);
    const data = await res.json();

    const trains = data.data
      .filter((p) => p.attributes.departure_time)
      .slice(0, 5) // limit to first 5 departures
      .map((p) => {
        const time = new Date(p.attributes.departure_time);
        const minsAway = Math.round((time - new Date()) / 60000);
        const direction = p.attributes.direction_id === 0 ? "Alewife" : "Ashmont";
        return `➡️ ${direction} in ${minsAway} min`;
      });

    console.log("🚇 Next Red Line trains from Ashmont:");
    trains.forEach((t) => console.log(t));
  } catch (err) {
    console.error("Error fetching MBTA data:", err);
  }
}

getNextTrains();