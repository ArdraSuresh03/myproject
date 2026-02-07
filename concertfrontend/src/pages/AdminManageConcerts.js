import React, { useEffect, useState } from "react";
import api from "../api/axios";

const AdminManageConcerts = () => {
  const [concerts, setConcerts] = useState([]);

  useEffect(() => {
    api
      .get("products/")
      .then((res) => setConcerts(res.data))
      .catch(() => alert("Failed to load concerts"));
  }, []);

  const deleteConcert = async (id) => {
    if (!window.confirm("Delete this concert?")) return;

    try {
      await api.delete(`admin/concert/${id}/delete/`, {
        headers: {
          Authorization: `Token ${localStorage.getItem("token")}`,
        },
      });

      setConcerts(concerts.filter((c) => c.id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>🎶 Manage Concerts</h2>

      {concerts.map((c) => (
        <div
          key={c.id}
          style={{
            padding: "15px",
            background: "#fff",
            marginBottom: "12px",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{c.concert_name}</h3>
          <p><b>Venue:</b> {c.venue}</p>
          <p><b>Tickets:</b> {c.available_tickets}</p>

          <button
            onClick={() => deleteConcert(c.id)}
            style={{
              background: "#ff4d4f",
              color: "#fff",
              border: "none",
              padding: "6px 14px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default AdminManageConcerts;
