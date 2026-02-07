import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const ConcertList = () => {
  const [concerts, setConcerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("products/")
      .then((res) => {
        setConcerts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        alert("Failed to load concerts");
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleBookNow = (concertId) => {
    // ✅ THIS IS WHAT MAKES "BOOK NOW" WORK
    navigate(`/book/${concertId}`);
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading concerts...</h2>;
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>🎶 Live Concerts</h1>
      <p style={styles.subHeading}>Book your favorite concerts instantly</p>

      {concerts.length === 0 && (
        <p style={{ textAlign: "center" }}>No concerts available</p>
      )}

      <div style={styles.grid}>
        {concerts.map((c) => (
          <div key={c.id} style={styles.card}>
            {c.image && (
              <img
                src={`http://127.0.0.1:8000${c.image}`}
                alt={c.concert_name}
                style={styles.image}
              />
            )}

            <div style={styles.cardBody}>
              <h3 style={styles.title}>{c.concert_name}</h3>

              <p><b>📍 Venue:</b> {c.venue}</p>
              <p><b>📅 Date:</b> {new Date(c.date_time).toLocaleString()}</p>
              <p><b>💰 Price:</b> ₹{c.ticket_price}</p>

              <p>
                <b>🎟️ Available:</b>{" "}
                <span
                  style={{
                    color: c.available_tickets === 0 ? "#ff4d4f" : "#28a745",
                    fontWeight: "bold",
                  }}
                >
                  {c.available_tickets === 0
                    ? "Sold Out"
                    : c.available_tickets}
                </span>
              </p>

              <button
                onClick={() => handleBookNow(c.id)}
                disabled={c.available_tickets === 0}
                style={{
                  ...styles.button,
                  backgroundColor:
                    c.available_tickets === 0 ? "#999" : "#667eea",
                  cursor:
                    c.available_tickets === 0
                      ? "not-allowed"
                      : "pointer",
                }}
              >
                {c.available_tickets === 0
                  ? "Sold Out"
                  : "Book Now"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConcertList;

/* 🎨 STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    padding: "30px",
    background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "5px",
    color: "#333",
  },

  subHeading: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#666",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px",
  },

  card: {
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    overflow: "hidden",
    transition: "transform 0.3s",
  },

  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },

  cardBody: {
    padding: "20px",
  },

  title: {
    marginBottom: "10px",
    color: "#222",
  },

  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "bold",
    marginTop: "10px",
  },
};
