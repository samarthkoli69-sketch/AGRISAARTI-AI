import { useEffect, useState } from "react";
import axios from "axios";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function FarmMap() {

  const [farms, setFarms] = useState([]);

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/farms")
      .then((res) => setFarms(res.data))
      .catch((err) => console.log(err));

  }, []);

  return (

    <div className="card">

      <h2>🗺 Registered Farm Locations</h2>

      <MapContainer
        center={[16.5044, 75.2912]}
        zoom={8}
        style={{
          height: "600px",
          width: "100%"
        }}
      >

<TileLayer
  attribution="Esri Satellite"
  url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
/>

        {farms.map((farm) => (

          <Marker
            key={farm.id}
            position={[
              parseFloat(farm.latitude),
              parseFloat(farm.longitude)
            ]}
          >

            <Popup>

              <strong>{farm.farmer_name}</strong>

              <br />

              {farm.field_name}

              <br />

              {farm.village}

              <br />

              {farm.district}

            </Popup>

          </Marker>

        ))}

      </MapContainer>

    </div>

  );
}

export default FarmMap;