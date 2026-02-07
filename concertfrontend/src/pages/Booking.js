import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

const Booking = () => {
  const { id } = useParams();
  const [concert, setConcert] = useState(null);
  const [quantity, setQuantity] = useState(3);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`products/${id}/`)
      .then((res) => {
        setConcert(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load concert");
        setLoading(false);
      });
  }, [id]);

  const handleBooking = () => {
    api
      .post(
        "book/",
        {
          concert_id: id,
          quantity: quantity,
        },
        {
          headers: {
            Authorization: `Token ${localStorage.getItem("token")}`,
          },
        }
      )
      .then((res) => {
        alert(res.data.message);
        setConcert({
          ...concert,
          available_tickets: res.data.remaining_tickets,
        });
      })
      .catch((err) => {
        alert(err.response?.data?.error || "Booking failed");
      });
  };

  if (loading) return <h2>Loading...</h2>;
  if (!concert) return <h2>Concert not found</h2>;

  return (
    <div style={{ maxWidth: "500px", margin: "auto", padding: "30px" }}>
      <h1>{concert.concert_name}</h1>

      <img
        src={`http://127.0.0.1:8000${concert.image}`}
        alt={concert.concert_name}
        style={{ width: "100%", borderRadius: "10px" }}
      />

      <p>📍 {concert.venue}</p>
      <p>📅 {new Date(concert.date_time).toLocaleString()}</p>
      <p>💰 ₹{concert.ticket_price}</p>
      <p>🎟️ Available: {concert.available_tickets}</p>

      <input
  type="number"
  min="1"
  max="3"
  value={quantity}
  onChange={(e) => setQuantity(Number(e.target.value))}
/>

      <button
        onClick={handleBooking}
        style={{
          width: "100%",
          padding: "12px",
          background: "#667eea",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
        }}
      >
        Confirm Booking
      </button>
    </div>
  );
};

export default Booking;
