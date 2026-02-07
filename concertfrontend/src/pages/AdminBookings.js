import React, { useEffect, useState } from "react";
import api from "../api/axios";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("admin/bookings/", {
        headers: {
          Authorization: `Token ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load bookings");
        setLoading(false);
      });
  }, []);

  if (loading) return <h3 style={{ padding: "30px" }}>Loading bookings...</h3>;
  if (error) return <h3 style={{ padding: "30px", color: "red" }}>{error}</h3>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>📋 All Bookings</h2>

      {bookings.length === 0 && <p>No bookings found.</p>}

      {bookings.map((b) => (
        <div
          key={b.id}
          style={{
            background: "#fff",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <p><strong>User:</strong> {b.username}</p>
          <p><strong>Concert:</strong> {b.concert_name}</p>
          <p><strong>Tickets:</strong> {b.tickets}</p>
          <p>
            <strong>Date:</strong>{" "}
            {new Date(b.booked_at).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AdminBookings;
