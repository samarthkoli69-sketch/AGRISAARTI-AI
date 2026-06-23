import { useState } from "react";

function YieldPrediction() {

  const [yieldData] = useState({
    crop: "Jowar",
    expectedYield: "4.8 Ton/Hectare",
    expectedRevenue: "₹72,000"
  });

  return (
    <div className="card">

      <h2>📈 Yield Prediction</h2>

      <div className="dashboard-grid">

        <div className="stat-card">
          <h2>🌾 Crop</h2>
          <p>{yieldData.crop}</p>
        </div>

        <div className="stat-card">
          <h2>📈 Yield</h2>
          <p>{yieldData.expectedYield}</p>
        </div>

        <div className="stat-card">
          <h2>💰 Revenue</h2>
          <p>{yieldData.expectedRevenue}</p>
        </div>

      </div>

    </div>
  );
}

export default YieldPrediction;