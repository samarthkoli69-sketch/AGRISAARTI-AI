import { useState } from "react";
import axios from "axios";

function FarmForm() {
  const [formData, setFormData] = useState({
    farmer_name: "",
    field_name: "",
    survey_number: "",
    village: "",
    district: "",
    latitude: "",
    longitude: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/register-farm",
        formData
      );

      alert(response.data.message);

      setFormData({
        farmer_name: "",
        field_name: "",
        survey_number: "",
        village: "",
        district: "",
        latitude: "",
        longitude: "",
      });

    } catch (error) {
      console.error(error);
      alert("Registration Failed");
    }
  };

  return (
    <div className="card">

      <h2>🌾 Register Farm</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="farmer_name"
          placeholder="Farmer Name"
          value={formData.farmer_name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="field_name"
          placeholder="Field Name"
          value={formData.field_name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="survey_number"
          placeholder="Survey Number"
          value={formData.survey_number}
          onChange={handleChange}
        />

        <input
          type="text"
          name="village"
          placeholder="Village"
          value={formData.village}
          onChange={handleChange}
        />

        <input
          type="text"
          name="district"
          placeholder="District"
          value={formData.district}
          onChange={handleChange}
        />

        <input
          type="text"
          name="latitude"
          placeholder="Latitude (Example: 16.5044)"
          value={formData.latitude}
          onChange={handleChange}
        />

        <input
          type="text"
          name="longitude"
          placeholder="Longitude (Example: 75.2912)"
          value={formData.longitude}
          onChange={handleChange}
        />

        <button type="submit">
          Register Farm
        </button>

      </form>
    </div>
  );
}

export default FarmForm;