from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from database import conn, cursor
import requests

app = FastAPI()

# -----------------------------
# CORS
# -----------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# API KEY
# -----------------------------

OPENWEATHER_API_KEY = "YOUR_WORKING_OPENWEATHER_API_KEY"

# -----------------------------
# Models
# -----------------------------

class Farm(BaseModel):
    farmer_name: str
    field_name: str
    survey_number: str
    village: str
    district: str
    latitude: str
    longitude: str


# -----------------------------
# Home
# -----------------------------

@app.get("/")
def home():
    return {
        "message": "AgriSaarthi AI Backend Running"
    }


# -----------------------------
# Register Farm
# -----------------------------

@app.post("/register-farm")
def register_farm(farm: Farm):

    cursor.execute("""
        INSERT INTO Farms
        (
            FarmerName,
            FieldName,
            SurveyNumber,
            Village,
            District,
            Latitude,
            Longitude
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """,
    (
        farm.farmer_name,
        farm.field_name,
        farm.survey_number,
        farm.village,
        farm.district,
        farm.latitude,
        farm.longitude
    ))

    conn.commit()

    return {
        "message": "Farm registered successfully"
    }


# -----------------------------
# Get Farms
# -----------------------------

@app.get("/farms")
def get_farms():

    cursor.execute("""
        SELECT
            Id,
            FarmerName,
            FieldName,
            SurveyNumber,
            Village,
            District,
            Latitude,
            Longitude
        FROM Farms
    """)

    rows = cursor.fetchall()

    farms = []

    for row in rows:
        farms.append({
            "id": row[0],
            "farmer_name": row[1],
            "field_name": row[2],
            "survey_number": row[3],
            "village": row[4],
            "district": row[5],
            "latitude": row[6],
            "longitude": row[7]
        })

    return farms


# -----------------------------
# Analytics
# -----------------------------

@app.get("/analytics")
def analytics():

    cursor.execute("SELECT COUNT(*) FROM Farms")
    total_farmers = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(DISTINCT Village) FROM Farms")
    total_villages = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(DISTINCT District) FROM Farms")
    total_districts = cursor.fetchone()[0]

    return {
        "total_farmers": total_farmers,
        "total_villages": total_villages,
        "total_districts": total_districts
    }


# -----------------------------
# Weather
# -----------------------------

@app.get("/weather/{lat}/{lon}")
def get_weather(lat: float, lon: float):

    url = (
        f"https://api.openweathermap.org/data/2.5/weather"
        f"?lat={lat}"
        f"&lon={lon}"
        f"&appid={OPENWEATHER_API_KEY}"
        f"&units=metric"
    )

    response = requests.get(url)
    data = response.json()

    if "main" not in data:
        return {"error": "Weather data unavailable"}

    return {
        "location": data.get("name"),
        "temperature": data["main"]["temp"],
        "humidity": data["main"]["humidity"],
        "wind_speed": data["wind"]["speed"],
        "weather": data["weather"][0]["main"]
    }


# -----------------------------
# Satellite Insights
# -----------------------------

@app.get("/satellite/{lat}/{lon}")
def satellite_insights(lat: float, lon: float):

    weather = get_weather(lat, lon)

    if "error" in weather:
        return weather

    humidity = weather["humidity"]

    if humidity > 70:
        ndvi = 0.82
        crop_health = "Healthy"
        soil_moisture = "High"

    elif humidity > 40:
        ndvi = 0.65
        crop_health = "Moderate"
        soil_moisture = "Medium"

    else:
        ndvi = 0.42
        crop_health = "Stress Detected"
        soil_moisture = "Low"

    return {
        "latitude": lat,
        "longitude": lon,
        "ndvi": ndvi,
        "crop_health": crop_health,
        "soil_moisture": soil_moisture
    }


# -----------------------------
# Complete Farm Analysis
# -----------------------------

@app.get("/farm-analysis/{lat}/{lon}")
def farm_analysis(lat: float, lon: float):

    weather = get_weather(lat, lon)

    if "error" in weather:
        return weather

    temperature = weather["temperature"]
    humidity = weather["humidity"]

    if humidity > 70:
        ndvi = 0.82
        crop_health = "Healthy"
        soil_moisture = "High"
    elif humidity > 40:
        ndvi = 0.65
        crop_health = "Moderate"
        soil_moisture = "Medium"
    else:
        ndvi = 0.42
        crop_health = "Stress Detected"
        soil_moisture = "Low"

    if humidity > 75:
        crop = "Rice"
        risk = "Low"
        yield_prediction = "5.5 Ton/Hectare"
    elif temperature > 32:
        crop = "Jowar"
        risk = "Medium"
        yield_prediction = "4.2 Ton/Hectare"
    else:
        crop = "Maize"
        risk = "Low"
        yield_prediction = "4.8 Ton/Hectare"

    return {
        "location": weather["location"],
        "temperature": temperature,
        "humidity": humidity,
        "weather": weather["weather"],
        "ndvi": ndvi,
        "crop_health": crop_health,
        "soil_moisture": soil_moisture,
        "recommended_crop": crop,
        "risk": risk,
        "yield_prediction": yield_prediction
    }