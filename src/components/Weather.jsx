import { useEffect, useState } from "react";

function Weather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch(
      "https://api.weatherapi.com/v1/current.json?key=373ed2e0989343f9bde184830252412&q=Mumbai"
    )
      .then((res) => res.json())
      .then((data) => setWeather(data.current))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="weather-box">
      <h2>Current Weather in Mumbai</h2>

      {weather ? (
        <>
          <p>Temperature: {weather.temp_c} °C</p>
          <p>Condition: {weather.condition.text}</p>

          {/* ICON SPACING FIX */}
          <div style={{ marginTop: "15px" }}>
            <img src={weather.condition.icon} alt="weather" />
          </div>
        </>
      ) : (
        <p>Loading weather...</p>
      )}
    </div>
  );
}

export default Weather;
