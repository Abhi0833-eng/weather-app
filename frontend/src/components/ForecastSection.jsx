export default function ForecastSection({ forecast }) {
  const getDayName = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  };

  return (
    <div className="forecast-section">
      <h2>📅 5-Day Forecast</h2>
      <div className="forecast-grid">
        {forecast.map((day, index) => (
          <div className="forecast-card" key={index}>
            <div className="day">{getDayName(day.dt)}</div>
            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
              alt={day.weather[0].description}
            />
            <div className="fc-temp">{Math.round(day.main.temp)}°C</div>
            <div className="fc-desc">{day.weather[0].description}</div>
            <div className="fc-desc" style={{ marginTop: "6px", color: "rgba(255,255,255,0.4)" }}>
              💧 {day.main.humidity}% &nbsp; 💨 {day.wind.speed}m/s
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}