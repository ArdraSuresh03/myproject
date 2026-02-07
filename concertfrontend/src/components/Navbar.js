import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({
  isLoggedIn,
  isAdmin,
  setIsLoggedIn,
  setIsAdmin,
}) => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const logout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setIsAdmin(false);
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      {/* LEFT SIDE */}
      <div
        style={styles.left}
        onClick={() =>
          navigate(isAdmin ? "/admin" : "/concerts")
        }
      >
        <div style={styles.logoCircle}>🎵</div>
        <span style={styles.brand}>ConcertApp</span>
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        {/* 👤 USER LINKS */}
        {isLoggedIn && !isAdmin && (
          <>
            <Link to="/concerts" style={styles.link}>
              Concerts
            </Link>

            <Link to="/my-bookings" style={styles.link}>
              My Bookings
            </Link>
          </>
        )}

        {/* 👑 ADMIN LINKS */}
        {isLoggedIn && isAdmin && (
          <>
            <Link to="/admin" style={styles.link}>
              Admin Dashboard
            </Link>

            <Link to="/admin/bookings" style={styles.link}>
              All Bookings
            </Link>
          </>
        )}

        {/* SIGNUP */}
        {!isLoggedIn && (
          <Link to="/signup" style={styles.link}>
            Signup
          </Link>
        )}

        {/* PROFILE + LOGOUT */}
        {isLoggedIn && (
          <>
            <div style={styles.profile}>
              <div style={styles.avatar}>
                {username
                  ? username.charAt(0).toUpperCase()
                  : "U"}
              </div>
              <span style={styles.username}>
                {username}
              </span>
            </div>

            <button
              style={styles.logoutBtn}
              onClick={logout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

/* 🎨 STYLES */
const styles = {
  nav: {
    height: "70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 40px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
  },
  logoCircle: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.25)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
  },
  brand: {
    fontSize: "22px",
    fontWeight: "700",
    letterSpacing: "0.6px",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "26px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "500",
  },
  profile: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "6px 14px",
    borderRadius: "30px",
    background: "rgba(255,255,255,0.18)",
  },
  avatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "#fff",
    color: "#667eea",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "15px",
  },
  username: {
    fontSize: "14px",
    fontWeight: "600",
  },
  logoutBtn: {
    padding: "8px 20px",
    borderRadius: "25px",
    border: "none",
    background: "linear-gradient(135deg, #ff4d4f, #ff7875)",
    color: "#fff",
    fontWeight: "600",
    fontSize: "14px",
    cursor: "pointer",
  },
};
