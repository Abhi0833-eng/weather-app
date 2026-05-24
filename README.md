# WeatherWise 🌤️
**Built by Abhishek Gupta** | AI Engineer Intern Assessment — PM Accelerator

## About PM Accelerator
Product Manager Accelerator (PMA) is the world's most complete product management program, helping aspiring and experienced PMs land their dream jobs and become top-performing product leaders. PMA provides end-to-end support including resume and LinkedIn optimization, mock interviews, mentorship from FAANG PMs, and a thriving community of 30,000+ members across 60+ countries.

---

## What This App Does
- 🔍 Search weather by city name, zip code, or landmark
- 📍 Detect current location automatically
- 📅 5-day weather forecast
- 🗺️ Interactive map (OpenStreetMap + Leaflet)
- 🕘 Search history with full CRUD (Create, Read, Update, Delete)
- ⬇️ Export data as JSON or CSV
- ⚠️ Full error handling

---

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Styling | CSS (custom dark theme) |
| Backend | Node.js + Express |
| Database | SQLite |
| Weather API | OpenWeatherMap |
| Map | Leaflet.js + OpenStreetMap |
| HTTP Client | Axios |

---

## How To Run

### Prerequisites
- Node.js v18+ installed
- OpenWeatherMap API key (free at openweathermap.org)

### Step 1 — Clone the repo
```bash
git clone https://github.com/abhi0833-eng/weather-app.git
cd weather-app
```

### Step 2 — Setup Backend
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/`: