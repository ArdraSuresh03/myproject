// import React, { useEffect, useState } from "react";
// import api from "../api/axios";

// const MyBookings = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api
//       .get("my-bookings/")
//       .then((res) => {
//         setBookings(res.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         alert("Failed to load bookings");
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return <h3 style={{ textAlign: "center" }}>Loading bookings...</h3>;
//   }

//   return (
//     <div style={styles.page}>
//       <h2 style={styles.heading}>📄 My Bookings</h2>

//       {bookings.length === 0 && (
//         <p style={{ textAlign: "center" }}>No bookings found</p>
//       )}

//       {bookings.map((b) => (
//         <div key={b.id} style={styles.card}>
//           <h3>{b.concert_name}</h3>
//           <p><b>Tickets:</b> {b.tickets}</p>
//           <p>
//             <b>Booked on:</b>{" "}
//             {new Date(b.booked_at).toLocaleString()}
//           </p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default MyBookings;

// /* 🎨 STYLES */
// const styles = {
//   page: {
//     minHeight: "100vh",
//     padding: "30px",
//     background: "#f4f6fb",
//   },
//   heading: {
//     textAlign: "center",
//     marginBottom: "25px",
//     color: "#333",
//   },
//   card: {
//     background: "#fff",
//     padding: "20px",
//     borderRadius: "10px",
//     marginBottom: "15px",
//     boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//   },
// };

import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    api
      .get("my-bookings/", {
        headers: {
          Authorization: `Token ${token}`, // ✅ REQUIRED
        },
      })
      .then((res) => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          alert("Session expired. Please login again.");
          localStorage.clear();
          navigate("/login");
        } else {
          alert("Failed to load bookings");
        }
        setLoading(false);
      });
  }, [navigate]);

  if (loading) {
    return <h3 style={{ textAlign: "center" }}>Loading bookings...</h3>;
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>📄 My Bookings</h2>

      {bookings.length === 0 && (
        <p style={{ textAlign: "center" }}>No bookings found</p>
      )}

      {bookings.map((b) => (
        <div key={b.id} style={styles.card}>
          <h3>{b.concert_name}</h3>

          {b.venue && (
            <p>
              <b>📍 Venue:</b> {b.venue}
            </p>
          )}

          {b.date_time && (
            <p>
              <b>📅 Concert Date:</b>{" "}
              {new Date(b.date_time).toLocaleString()}
            </p>
          )}

          <p>
            <b>🎟️ Tickets:</b> {b.tickets}
          </p>

          <p>
            <b>🕒 Booked on:</b>{" "}
            {new Date(b.booked_at).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default MyBookings;

/* 🎨 STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    padding: "30px",
    background: "#f4f6fb",
  },
  heading: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#333",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
};
