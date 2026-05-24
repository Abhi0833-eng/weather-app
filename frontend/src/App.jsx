import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import WeatherCard from "./components/WeatherCard";
import ForecastSection from "./components/ForecastSection";
import MapSection from "./components/MapSection";
import HistorySection from "./components/HistorySection";

const API = "http://localhost:5000/api";

export default function App() {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [coords, setCoords] = useState(null);

  useEffect(() => { fetchHistory(); }, []);

  const clearError = () => setError("");

  // ── Fetch current weather ──
  const fetchWeather = async (loc) => {
    if (!loc.trim()) {
      setError("Please enter a location to search.");
      return;
    }
    setLoading(true);
    setError("");
    setWeather(null);
    setForecast(null);

    try {
      const res = await axios.post(`${API}/weather`, { location: loc });
      setWeather(res.data.data);
      setCoords({
        lat: res.data.data.coord.lat,
        lon: res.data.data.coord.lon,
      });
      fetchForecast(loc);
      fetchHistory();
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ── Fetch 5-day forecast ──
  const fetchForecast = async (loc) => {
    try {
      const res = await axios.get(`${API}/forecast?location=${loc}`);
      // Pick one entry per day (every 8th = 24hrs apart)
      const daily = res.data.data.list.filter((_, i) => i % 8 === 0).slice(0, 5);
      setForecast(daily);
    } catch (err) {
      console.error("Forecast error:", err);
    }
  };

  // ── Use my current location ──
  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        try {
          const res = await axios.get(`${API}/weather/coords?lat=${lat}&lon=${lon}`);
          setWeather(res.data.data);
          setCoords({ lat, lon });
          fetchForecast(res.data.data.name);
          fetchHistory();
        } catch (err) {
          setError("Could not fetch weather for your location.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location access denied. Please allow location or type a city.");
        setLoading(false);
      }
    );
  };

  // ── History CRUD ──
  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API}/history`);
      setHistory(res.data.data);
    } catch (err) {
      console.error("History fetch error:", err);
    }
  };

  const deleteRecord = async (id) => {
    try {
      await axios.delete(`${API}/history/${id}`);
      fetchHistory();
    } catch (err) {
      setError("Failed to delete record.");
    }
  };

  const updateRecord = async (id, updatedData) => {
    try {
      await axios.put(`${API}/history/${id}`, updatedData);
      fetchHistory();
    } catch (err) {
      setError("Failed to update record.");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchWeather(location);
  };

  return (
    <div className="app">
      {/* ── Header ── */}
      <div className="header">
        <h1>⛅ WeatherWise</h1>
        <p className="subtitle">Built by Abhishek Gupta &nbsp;|&nbsp; AI Engineer Intern Assessment</p>
      </div>

      {/* ── Search ── */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Enter city, zip code, or landmark (e.g. Eiffel Tower)..."
          value={location}
          onChange={(e) => { setLocation(e.target.value); clearError(); }}
          onKeyDown={handleKeyDown}
        />
        <button
          className="btn btn-primary"
          onClick={() => fetchWeather(location)}
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
        <button
          className="btn btn-secondary"
          onClick={useMyLocation}
          disabled={loading}
        >
          📍 My Location
        </button>
      </div>

      {/* ── Error Box ── */}
      {error && (
        <div className="error-box">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* ── Loading ── */}
      {loading && <div className="loading">🌤️ Fetching weather data...</div>}

      {/* ── Weather Card ── */}
      {weather && <WeatherCard weather={weather} />}

      {/* ── 5-Day Forecast ── */}
      {forecast && <ForecastSection forecast={forecast} />}

      {/* ── Map ── */}
      {coords && <MapSection coords={coords} cityName={weather?.name} />}

      {/* ── Search History ── */}
      <HistorySection
        history={history}
        onDelete={deleteRecord}
        onUpdate={updateRecord}
        onRefresh={fetchHistory}
      />

      {/* ── About PM Accelerator ── */}
      <div className="about-section">
        <h3>About PM Accelerator</h3>
        <p>
          Product Manager Accelerator (PMA) is the world's most complete product management 
          program, helping aspiring and experienced PMs land their dream jobs and become 
          top-performing product leaders. PMA provides end-to-end support including resume 
          and LinkedIn optimization, mock interviews, mentorship from FAANG PMs, and a 
          thriving community of 30,000+ members across 60+ countries. Our mission is to 
          make product management careers accessible to everyone through world-class 
          education, real-world projects, and personalized coaching.
        </p>
      </div>

      {/* ── Footer ── */}
      <div className="footer">
        © 2026 WeatherWise · Built by Abhishek Gupta · Powered by OpenWeatherMap & OpenStreetMap
      </div>
    </div>
  );
}