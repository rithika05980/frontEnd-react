import React from "react";
import "./weather.css"

function Weather({ data }) {
  return (
    <div className="weatherpage">
      <h2>{data.name}</h2>
      <p>🌡️ Temp: {data.main.temp} °C</p>
      <p>🌥️ Condition: {data.weather[0].main}</p>
      <p>💧 Humidity: {data.main.humidity}%</p>
      <p>💨 Wind: {data.wind.speed} m/s</p>

      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} />
    </div>
  );
}

export default Weather;