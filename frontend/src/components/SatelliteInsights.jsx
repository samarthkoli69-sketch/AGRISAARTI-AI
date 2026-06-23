import { useState } from "react";
import axios from "axios";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function SatelliteInsights() {

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [data, setData] = useState(null);
  const [layer, setLayer] = useState("satellite");

  const getSatelliteData = async () => {

    try {

      const response = await axios.get(
        `http://127.0.0.1:8000/satellite/${latitude}/${longitude}`
      );

      setData(response.data);

    } catch (error) {

      console.log(error);
      alert("Unable to fetch satellite data");

    }

  };

  return (

    <div className="card">

      <h2>🛰 Satellite Insights</h2>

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

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "15px",
          marginTop: "10px",
        }}
      >

        <button onClick={getSatelliteData}>
          Analyze Farm
        </button>

        <button onClick={() => setLayer("satellite")}>
          🛰 Satellite View
        </button>

        <button onClick={() => setLayer("map")}>
          🗺 Map View
        </button>

      </div>

      {data && (

        <>

          <MapContainer
            center={[
              parseFloat(latitude),
              parseFloat(longitude),
            ]}
            zoom={15}
            style={{
              height: "500px",
              width: "100%",
              borderRadius: "20px",
              marginTop: "20px",
            }}
          >

            {layer === "satellite" ? (

              <TileLayer
                attribution="Esri Satellite"
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              />

            ) : (

              <TileLayer
                attribution="OpenStreetMap"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

            )}

            <Marker
              position={[
                parseFloat(latitude),
                parseFloat(longitude),
              ]}
            >
              <Popup>
                🌾 Farm Location
              </Popup>
            </Marker>

          </MapContainer>

          <div
            className="dashboard-grid"
            style={{ marginTop: "20px" }}
          >

            <div className="stat-card">
              <h2>🛰 NDVI</h2>
              <p>{data.ndvi}</p>
            </div>

            <div className="stat-card">
              <h2>🌱 Crop Health</h2>
              <p>{data.crop_health}</p>
            </div>

            <div className="stat-card">
              <h2>💧 Soil Moisture</h2>
              <p>{data.soil_moisture}</p>
            </div>

          </div>

          <div
            className="card"
            style={{ marginTop: "20px" }}
          >

            <h2>🛰 ISRO Integration Status</h2>

            <p>✅ Farm Coordinates Acquired</p>

            <p>✅ Satellite Imagery Available</p>

            <p>✅ Weather Data Connected</p>

            <p>✅ NDVI Pipeline Ready</p>

            <p>🚀 Bhuvan Integration Ready</p>

          </div>

        </>

      )}

    </div>

  );
}

export default SatelliteInsights;