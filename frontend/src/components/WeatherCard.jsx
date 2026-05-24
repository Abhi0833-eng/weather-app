export default function WeatherCard({ weather }) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="city-name">
        📍 {weather.name}, {weather.sys.country}
      </div>

      <div className="weather-main">
        <div className="temp">{Math.round(weather.main.temp)}°C</div>
        <img className="weather-icon" src={iconUrl} alt={weather.weather[0].description} />
      </div>

      <div className="description">{weather.weather[0].description}</div>

      <div className="weather-grid">
        <div className="weather-stat">
          <div className="label">Feels Like</div>
          <div className="value">{Math.round(weather.main.feels_like)}°C</div>
        </div>
        <div className="weather-stat">
          <div className="label">Humidity</div>
          <div className="value">{weather.main.humidity}%</div>
        </div>
        <div className="weather-stat">
          <div className="label">Wind Speed</div>
          <div className="value">{weather.wind.speed} m/s</div>
        </div>
        <div className="weather-stat">
          <div className="label">Pressure</div>
          <div className="value">{weather.main.pressure} hPa</div>
        </div>
        <div className="weather-stat">
          <div className="label">Visibility</div>
          <div className="value">{(weather.visibility / 1000).toFixed(1)} km</div>
        </div>
        <div className="weather-stat">
          <div className="label">Min / Max</div>
          <div className="value">
            {Math.round(weather.main.temp_min)}° / {Math.round(weather.main.temp_max)}°
          </div>
        </div>
      </div>
    </div>
  );
}