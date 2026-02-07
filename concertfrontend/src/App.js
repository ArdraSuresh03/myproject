import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";

// AUTH
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// USER PAGES
import ConcertList from "./pages/ConcertList";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";

// ADMIN PAGES
import AdminDashboard from "./pages/AdminDashboard";
import AdminBookings from "./pages/AdminBookings";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();

  // 🔁 Restore login + admin role on refresh
  useEffect(() => {
    const token = localStorage.getItem("token");
    const adminFlag = localStorage.getItem("isAdmin") === "true";

    setIsLoggedIn(!!token);
    setIsAdmin(adminFlag);
  }, []);

  // ❌ Hide navbar on auth pages
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <div style={styles.app}>
      {/* 🔝 NAVBAR */}
      {!hideNavbar && (
        <Navbar
          isLoggedIn={isLoggedIn}
          isAdmin={isAdmin}
          setIsLoggedIn={setIsLoggedIn}
          setIsAdmin={setIsAdmin}
        />
      )}

      {/* 📦 ROUTES */}
      <div style={styles.page}>
        <Routes>
          {/* DEFAULT */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* ================= AUTH ================= */}
          <Route
            path="/login"
            element={
              !isLoggedIn ? (
                <Login
                  setIsLoggedIn={setIsLoggedIn}
                  setIsAdmin={setIsAdmin}
                />
              ) : isAdmin ? (
                <Navigate to="/admin" />
              ) : (
                <Navigate to="/concerts" />
              )
            }
          />

          <Route
            path="/signup"
            element={
              !isLoggedIn ? <Signup /> : <Navigate to="/concerts" />
            }
          />

          {/* ================= USER ROUTES ================= */}
          <Route
            path="/concerts"
            element={
              isLoggedIn && !isAdmin ? (
                <ConcertList />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/book/:id"
            element={
              isLoggedIn && !isAdmin ? (
                <Booking />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/my-bookings"
            element={
              isLoggedIn && !isAdmin ? (
                <MyBookings />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* ================= ADMIN ROUTES ================= */}
          <Route
            path="/admin"
            element={
              isLoggedIn && isAdmin ? (
                <AdminDashboard />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/admin/bookings"
            element={
              isLoggedIn && isAdmin ? (
                <AdminBookings />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

/* 🎨 GLOBAL STYLES */
const styles = {
  app: {
    minHeight: "100vh",
    background: "#f4f6fb",
  },
  page: {
    paddingTop: "70px", // navbar height
  },
};
