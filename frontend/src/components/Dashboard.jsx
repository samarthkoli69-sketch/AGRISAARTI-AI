import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [farms, setFarms] = useState([]);
  const [analysis, setAnalysis] = useState(null);

  const [analytics, setAnalytics] = useState({
    total_farmers: 0,
    total_villages: 0,
    total_districts: 0,
  });

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/farms")
      .then((res) => setFarms(res.data))
      .catch((err) => console.log(err));

    axios
      .get("http://127.0.0.1:8000/analytics")
      .then((res) => setAnalytics(res.data))
      .catch((err) => console.log(err));

  }, []);

  const analyzeFarm = async (lat, lon) => {

    try {

      const response = await axios.get(
        `http://127.0.0.1:8000/farm-analysis/${lat}/${lon}`
      );

      setAnalysis(response.data);

    } catch (error) {

      console.log(error);
      alert("Analysis Failed");

    }

  };

  return (
    <div className="card">

      <h2>📊 AgriSaarthi Analytics Dashboard</h2>

      <div className="dashboard-grid">

        <div className="stat-card">
          <h2>🌾 Farmers</h2>
          <p>{analytics.total_farmers}</p>
        </div>

        <div className="stat-card">
          <h2>🏡 Villages</h2>
          <p>{analytics.total_villages}</p>
        </div>

        <div className="stat-card">
          <h2>📍 Districts</h2>
          <p>{analytics.total_districts}</p>
        </div>

      </div>

      <h2 style={{ marginTop: "30px" }}>
        Registered Farms
      </h2>

      <table>

        <thead>

          <tr>
            <th>Farmer</th>
            <th>Field</th>
            <th>Survey No</th>
            <th>Village</th>
            <th>District</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {farms.map((farm) => (

            <tr key={farm.id}>

              <td>{farm.farmer_name}</td>
              <td>{farm.field_name}</td>
              <td>{farm.survey_number}</td>
              <td>{farm.village}</td>
              <td>{farm.district}</td>
              <td>{farm.latitude}</td>
              <td>{farm.longitude}</td>

              <td>
                <button
                  onClick={() =>
                    analyzeFarm(
                      farm.latitude,
                      farm.longitude
                    )
                  }
                >
                  Analyze Farm
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {analysis && (

        <div
          className="card"
          style={{ marginTop: "30px" }}
        >

          <h2>🛰 Complete Farm Analysis</h2>

          <div className="dashboard-grid">

            <div className="stat-card">
              <h2>🌍 Location</h2>
              <p>{analysis.location}</p>
            </div>

            <div className="stat-card">
              <h2>🌡 Temp</h2>
              <p>{analysis.temperature}°C</p>
            </div>

            <div className="stat-card">
              <h2>💧 Humidity</h2>
              <p>{analysis.humidity}%</p>
            </div>

            <div className="stat-card">
              <h2>☁ Weather</h2>
              <p>{analysis.weather}</p>
            </div>

            <div className="stat-card">
              <h2>🛰 NDVI</h2>
              <p>{analysis.ndvi}</p>
            </div>

            <div className="stat-card">
              <h2>🌾 Crop</h2>
              <p>{analysis.recommended_crop}</p>
            </div>

            <div className="stat-card">
              <h2>⚠ Risk</h2>
              <p>{analysis.risk}</p>
            </div>

            <div className="stat-card">
              <h2>📈 Yield</h2>
              <p>{analysis.yield_prediction}</p>
            </div>

            <div className="stat-card">
              <h2>💧 Soil Moisture</h2>
              <p>{analysis.soil_moisture}</p>
            </div>

            <div className="stat-card">
              <h2>🌱 Crop Health</h2>
              <p>{analysis.crop_health}</p>
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Dashboard;