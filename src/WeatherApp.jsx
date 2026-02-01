import Search from "./Search.jsx";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    feels_like: 17.35,
    humidity: 55,
    temp: 18.05,
    temp_max: 18.05,
    temp_min: 18.05,
    weather: "haze",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Weather App by Tarun</h1>
      <Search updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
