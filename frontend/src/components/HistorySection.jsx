import { useState } from "react";

export default function HistorySection({ history, onDelete, onUpdate, onRefresh }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ location: "", date_from: "", date_to: "" });

  const startEdit = (record) => {
    setEditingId(record.id);
    setEditData({
      location: record.location,
      date_from: record.date_from || "",
      date_to: record.date_to || "",
    });
  };

  const saveEdit = async () => {
    await onUpdate(editingId, editData);
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  const exportData = (format) => {
    window.open(`http://localhost:5000/api/export?format=${format}`, "_blank");
  };

  return (
    <div className="history-section">
      <h2>🕘 Search History</h2>

      <div className="history-controls">
        <button className="btn btn-secondary btn-small" onClick={onRefresh}>
          🔄 Refresh
        </button>
        <button className="btn btn-secondary btn-small" onClick={() => exportData("json")}>
          ⬇️ Export JSON
        </button>
        <button className="btn btn-secondary btn-small" onClick={() => exportData("csv")}>
          ⬇️ Export CSV
        </button>
      </div>

      {history.length === 0 ? (
        <div className="weather-card" style={{ textAlign: "center", color: "rgba(255,255,255,0.4)" }}>
          No search history yet. Search for a city above!
        </div>
      ) : (
        <div className="history-table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Location</th>
                <th>Temp</th>
                <th>Description</th>
                <th>Humidity</th>
                <th>Wind</th>
                <th>Date From</th>
                <th>Date To</th>
                <th>Searched At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {history.map((record) => (
                <tr key={record.id}>
                  {editingId === record.id ? (
                    <>
                      <td>{record.id}</td>
                      <td>
                        <input
                          value={editData.location}
                          onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                          style={{
                            background: "rgba(255,255,255,0.1)",
                            border: "1px solid rgba(255,255,255,0.2)",
                            borderRadius: "6px",
                            color: "#fff",
                            padding: "4px 8px",
                            width: "100px",
                          }}
                        />
                      </td>
                      <td>{Math.round(record.temperature)}°C</td>
                      <td>{record.description}</td>
                      <td>{record.humidity}%</td>
                      <td>{record.wind_speed} m/s</td>
                      <td>
                        <input
                          type="date"
                          value={editData.date_from}
                          onChange={(e) => setEditData({ ...editData, date_from: e.target.value })}
                          style={{
                            background: "rgba(255,255,255,0.1)",
                            border: "1px solid rgba(255,255,255,0.2)",
                            borderRadius: "6px",
                            color: "#fff",
                            padding: "4px 8px",
                          }}
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={editData.date_to}
                          onChange={(e) => setEditData({ ...editData, date_to: e.target.value })}
                          style={{
                            background: "rgba(255,255,255,0.1)",
                            border: "1px solid rgba(255,255,255,0.2)",
                            borderRadius: "6px",
                            color: "#fff",
                            padding: "4px 8px",
                          }}
                        />
                      </td>
                      <td>{record.created_at}</td>
                      <td>
                        <div className="action-btns">
                          <button className="btn btn-primary btn-small" onClick={saveEdit}>
                            💾 Save
                          </button>
                          <button className="btn btn-secondary btn-small" onClick={cancelEdit}>
                            ✕ Cancel
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{record.id}</td>
                      <td>{record.location}</td>
                      <td>{Math.round(record.temperature)}°C</td>
                      <td>{record.description}</td>
                      <td>{record.humidity}%</td>
                      <td>{record.wind_speed} m/s</td>
                      <td>{record.date_from || "—"}</td>
                      <td>{record.date_to || "—"}</td>
                      <td>{record.created_at}</td>
                      <td>
                        <div className="action-btns">
                          <button
                            className="btn btn-secondary btn-small"
                            onClick={() => startEdit(record)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-danger btn-small"
                            onClick={() => onDelete(record.id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}