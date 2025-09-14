// index.js - GreenCompass Backend (Corrected Version)

const express = require("express");
const cors = require("cors");
require("dotenv").config();
const fetch = require("node-fetch");

// Firebase Admin SDK
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// ---------------- API ENDPOINTS ----------------

// 1. Get sustainable businesses from Firestore
app.get('/businesses', async (req, res) => {
  try {
    const snapshot = await db.collection('businesses').get();
    const businesses = snapshot.docs.map(doc => {
      const data = doc.data();
      // --- THE KEY FIX IS HERE ---
      // We manually extract latitude and longitude into simple number fields
      // so the Flutter app can easily read them.
      return {
        id: doc.id,
        name: data.name,
        category: data.category,
        latitude: data.location.latitude,
        longitude: data.location.longitude
      };
    });
    res.status(200).json(businesses);
  } catch (error) {
    console.error("Error fetching businesses:", error);
    res.status(500).send(error.toString());
  }
});

// 2. Calculate Carbon Footprint using Climatiq API
app.post("/calculate-carbon", async (req, res) => {
  const { travel_mode, distance_km } = req.body;

  // A simple emission factor for a standard car
  let emission_factor_id = "passenger_vehicle-vehicle_type_car-fuel_source_na-engine_size_na-vehicle_age_na-vehicle_weight_na";
  
  if (travel_mode === "flight") {
    emission_factor_id = "passenger_flight-route_type_domestic-aircraft_type_na-distance_na-class_na-rf_included";
  }

  try {
    const response = await fetch("https://beta3.api.climatiq.io/estimate", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.CLIMATIQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        emission_factor: { id: emission_factor_id },
        parameters: {
          distance: distance_km,
          distance_unit: "km",
        },
      }),
    });

    if (!response.ok) {
        throw new Error(`Climatiq API error: ${response.statusText}`);
    }

    const data = await response.json();
    res.status(200).json({ co2e: data.co2e });

  } catch (error) {
    console.error("Error calculating carbon:", error);
    res.status(500).send(error.toString());
  }
});

// ---------------- START SERVER ----------------
app.listen(PORT, () => {
  console.log(`✅ GreenCompass Backend running on http://localhost:${PORT}`);
});