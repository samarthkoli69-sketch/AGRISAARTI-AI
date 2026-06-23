import { useState } from "react";
import axios from "axios";

function CropRecommendation() {

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [result, setResult] = useState(null);

  const analyzeFarm = async () => {

    try {

      const weatherResponse = await axios.get(
        `http://127.0.0.1:8000/weather/${latitude}/${longitude}`
      );

      const weather = weatherResponse.data;

      let crop = "Jowar";
      let risk = "Low";
      let yieldPrediction = "4.0 Ton/Hectare";

      if (weather.humidity > 75) {
        crop = "Rice";
        risk = "Low";
        yieldPrediction = "5.5 Ton/Hectare";
      }
      else if (weather.temperature > 32) {
        crop = "Jowar";
        risk = "Medium";
        yieldPrediction = "4.2 Ton/Hectare";
      }
      else {
        crop = "Maize";
        risk = "Low";
        yieldPrediction = "4.8 Ton/Hectare";
      }

      setResult({
        location: weather.location,
        temperature: weather.temperature,
        humidity: weather.humidity,
        weather: weather.weather,
        recommended_crop: crop,
        risk: risk,
        yield_prediction: yieldPrediction
      });

    } catch (error) {
      console.log(error);
      alert("Unable to fetch recommendation");
    }
  };

  return (
    <div className="card">

      <h2>🤖 Smart Crop Recommendation</h2>

      <input
        type="text"
        placeholder="Latitude"
        value={latitude}
        onChange={(e) => setLatitude(e.target.value)}
      />

      <input
        type="text"
        placeholder="Longitude"
        value={longitude}
        onChange={(e) => setLongitude(e.target.value)}
      />

      <button onClick={analyzeFarm}>
        Analyze Farm
      </button>

      {result && (

        <div className="dashboard-grid">

          <div className="stat-card">
            <h2>🌍 Location</h2>
            <p>{result.location}</p>
          </div>

          <div className="stat-card">
            <h2>🌡 Temp</h2>
            <p>{result.temperature}°C</p>
          </div>

          <div className="stat-card">
            <h2>💧 Humidity</h2>
            <p>{result.humidity}%</p>
          </div>

          <div className="stat-card">
            <h2>🌾 Crop</h2>
            <p>{result.recommended_crop}</p>
          </div>

          <div className="stat-card">
            <h2>⚠ Risk</h2>
            <p>{result.risk}</p>
          </div>

          <div className="stat-card">
            <h2>📈 Yield</h2>
            <p>{result.yield_prediction}</p>
          </div>

        </div>

      )}

    </div>
  );
}

export default CropRecommendation;