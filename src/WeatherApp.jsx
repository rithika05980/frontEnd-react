import React, { useState } from "react";
import SearchBar from "./SearchBar.jsx";
import Weather from "./weather.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./weather.css"

function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const API_KEY = "2fd8eee4e6dc25ecb29de818ec8267e8";
  

  const fetchWeather = async (city) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${ API_KEY}&units=metric`);

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      console.log(data)
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather">
      <h1>Weather App 🌤️</h1>
      <SearchBar onSearch={fetchWeather} />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {weather && <Weather data={weather} />}
    </div>
  );
}

export default WeatherApp;