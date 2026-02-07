import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const AdminDashboard = () => {
  const [concerts, setConcerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("products/") // same API used by users
      .then((res) => {
        setConcerts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h3 style={{ padding: "30px" }}>Loading concerts...</h3>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>👑 Admin Dashboard</h2>

      {/* QUICK ACTIONS */}
      <div style={styles.actions}>
        <Link to="/admin/bookings" style={styles.actionCard}>
          📖 View All Bookings
        </Link>
      </div>

      <h3 style={{ marginTop: "30px" }}>🎵 All Concerts</h3>

      {concerts.length === 0 && <p>No concerts available.</p>}

      <div style={styles.grid}>
        {concerts.map((c) => (
          <div key={c.id} style={styles.card}>
            <img
              src={c.image}
              alt={c.concert_name}
              style={styles.image}
            />

            <h4>{c.concert_name}</h4>
            <p>📍 {c.venue}</p>
            <p>💰 ₹{c.ticket_price}</p>
            <p>🎟️ {c.available_tickets} tickets</p>

            <div style={styles.buttons}>
              <button style={styles.editBtn}>Edit</button>
              <button style={styles.deleteBtn}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;

/* 🎨 STYLES */
const styles = {
  actions: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
  },
  actionCard: {
    padding: "15px 20px",
    background: "#fff",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#000",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontWeight: "600",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "160px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  buttons: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  editBtn: {
    flex: 1,
    padding: "6px",
    border: "none",
    borderRadius: "6px",
    background: "#4caf50",
    color: "#fff",
    cursor: "pointer",
  },
  deleteBtn: {
    flex: 1,
    padding: "6px",
    border: "none",
    borderRadius: "6px",
    background: "#f44336",
    color: "#fff",
    cursor: "pointer",
  },
};
