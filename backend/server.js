const express = require('express');
const cors = require('cors');
const axios = require('axios');
const sqlite3 = require('sqlite3').verbose();
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ─── Database Setup ───────────────────────────────────────────
const db = new sqlite3.Database('./weather.db', (err) => {
  if (err) console.error('DB Error:', err);
  else console.log('✅ SQLite connected');
});

db.run(`CREATE TABLE IF NOT EXISTS weather_searches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  location TEXT NOT NULL,
  date_from TEXT,
  date_to TEXT,
  temperature REAL,
  description TEXT,
  humidity INTEGER,
  wind_speed REAL,
  data_json TEXT,
  created_at TEXT DEFAULT (datetime('now'))
)`);

// ─── ROUTES ───────────────────────────────────────────────────

// 1. GET current weather + save to DB
app.post('/api/weather', async (req, res) => {
  const { location } = req.body;
  if (!location) return res.status(400).json({ error: 'Location is required' });

  try {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    const weatherRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`
    );
    const data = weatherRes.data;

    // Save to DB
    db.run(
      `INSERT INTO weather_searches (location, temperature, description, humidity, wind_speed, data_json)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        data.main.temp,
        data.weather[0].description,
        data.main.humidity,
        data.wind.speed,
        JSON.stringify(data)
      ]
    );

    res.json({ success: true, data });
  } catch (err) {
    if (err.response?.status === 404) {
      res.status(404).json({ error: 'City not found. Please check the name and try again.' });
    } else {
      res.status(500).json({ error: 'Weather API failed. Please try again later.' });
    }
  }
});

// 2. GET 5-day forecast
app.get('/api/forecast', async (req, res) => {
  const { location } = req.query;
  if (!location) return res.status(400).json({ error: 'Location is required' });

  try {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    const forecastRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${apiKey}&units=metric`
    );
    res.json({ success: true, data: forecastRes.data });
  } catch (err) {
    res.status(404).json({ error: 'City not found for forecast.' });
  }
});

// 3. GET weather by coordinates
app.get('/api/weather/coords', async (req, res) => {
  const { lat, lon } = req.query;
  try {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    const weatherRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );
    res.json({ success: true, data: weatherRes.data });
  } catch (err) {
    res.status(500).json({ error: 'Could not fetch weather for your location.' });
  }
});

// 4. READ - Get all saved searches
app.get('/api/history', (req, res) => {
  db.all('SELECT * FROM weather_searches ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json({ success: true, data: rows });
  });
});

// 5. UPDATE - Update a record
app.put('/api/history/:id', (req, res) => {
  const { location, date_from, date_to } = req.body;
  const { id } = req.params;
  db.run(
    'UPDATE weather_searches SET location=?, date_from=?, date_to=? WHERE id=?',
    [location, date_from, date_to, id],
    function (err) {
      if (err) return res.status(500).json({ error: 'Update failed' });
      if (this.changes === 0) return res.status(404).json({ error: 'Record not found' });
      res.json({ success: true, message: 'Updated successfully' });
    }
  );
});

// 6. DELETE - Delete a record
app.delete('/api/history/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM weather_searches WHERE id=?', [id], function (err) {
    if (err) return res.status(500).json({ error: 'Delete failed' });
    if (this.changes === 0) return res.status(404).json({ error: 'Record not found' });
    res.json({ success: true, message: 'Deleted successfully' });
  });
});

// 7. EXPORT - Export as JSON or CSV
app.get('/api/export', (req, res) => {
  const { format } = req.query;
  db.all('SELECT * FROM weather_searches', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Export failed' });

    if (format === 'csv') {
      const headers = 'id,location,date_from,date_to,temperature,description,humidity,wind_speed,created_at';
      const csvRows = rows.map(r =>
        `${r.id},"${r.location}","${r.date_from || ''}","${r.date_to || ''}",${r.temperature},"${r.description}",${r.humidity},${r.wind_speed},"${r.created_at}"`
      );
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=weather_data.csv');
      res.send([headers, ...csvRows].join('\n'));
    } else {
      res.setHeader('Content-Disposition', 'attachment; filename=weather_data.json');
      res.json(rows);
    }
  });
});

// ─── Start Server ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));