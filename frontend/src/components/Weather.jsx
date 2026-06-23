import { useState } from "react";
import axios from "axios";

function Weather() {

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {

    try {

      const response = await axios.get(
        `http://127.0.0.1:8000/weather/${latitude}/${longitude}`
      );

      setWeather(response.data);

    } catch (error) {
      console.log(error);
      alert("Unable to fetch weather data");
    }
  };

  return (
    <div className="card">

      <h2>🌦 Real Weather Analysis</h2>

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

      <button onClick={getWeather}>
        Get Weather
      </button>

      {weather && !weather.error && (

        <div className="dashboard-grid">

          <div className="stat-card">
            <h2>🌍 Location</h2>
            <p>{weather.location}</p>
          </div>

          <div className="stat-card">
            <h2>🌡 Temp</h2>
            <p>{weather.temperature}°C</p>
          </div>

          <div className="stat-card">
            <h2>💧 Humidity</h2>
            <p>{weather.humidity}%</p>
          </div>

          <div className="stat-card">
            <h2>🌬 Wind</h2>
            <p>{weather.wind_speed}</p>
          </div>

          <div className="stat-card">
            <h2>☁ Weather</h2>
            <p>{weather.weather}</p>
          </div>

        </div>

      )}

    </div>
  );
}

export default Weather;