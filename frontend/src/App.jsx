import { useState } from "react";

import FarmForm from "./components/FarmForm";
import Dashboard from "./components/Dashboard";
import CropRecommendation from "./components/CropRecommendation";
import SatelliteInsights from "./components/SatelliteInsights";
import Weather from "./components/Weather";
import FarmMap from "./components/FarmMap";

import "./App.css";

function App() {

  const [page, setPage] = useState("form");

  return (
    <div className="container">

      <h1>🛰️ AgriSaarthi AI</h1>

      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "10px"
        }}
      >

        <button onClick={() => setPage("form")}>
          🌾 Register Farm
        </button>

        <button onClick={() => setPage("dashboard")}>
          📊 Dashboard
        </button>

        <button onClick={() => setPage("weather")}>
          🌦 Weather
        </button>

        <button onClick={() => setPage("crop")}>
          🤖 AI Recommendation
        </button>

        <button onClick={() => setPage("satellite")}>
          🛰️ Satellite Insights
        </button>

        <button onClick={() => setPage("map")}>
          🗺 Farm Map
        </button>

      </div>

      {page === "form" && <FarmForm />}

      {page === "dashboard" && <Dashboard />}

      {page === "weather" && <Weather />}

      {page === "crop" && <CropRecommendation />}

      {page === "satellite" && <SatelliteInsights />}

      {page === "map" && <FarmMap />}

    </div>
  );
}

export default App;