// import React, { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// const Login = ({ setIsLoggedIn }) => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await api.post("login/", { username, password });

//       localStorage.setItem("token", res.data.token);
//       setIsLoggedIn(true);

//       navigate("/concerts");
//     } catch (err) {
//       alert("Login failed");
//       console.error(err);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <form style={styles.card} onSubmit={handleSubmit}>
//         <h2 style={styles.title}>🎵 Concert Login</h2>
//         <p style={styles.subtitle}>Welcome back! Please login</p>

//         <input
//           style={styles.input}
//           placeholder="Username"
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />

//         <input
//           style={styles.input}
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button style={styles.button} type="submit">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;

// /* 👇👇👇 ADD THIS AT THE BOTTOM OF THE SAME FILE 👇👇👇 */
// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "linear-gradient(135deg, #667eea, #764ba2)",
//   },

//   card: {
//     width: "350px",
//     padding: "30px",
//     borderRadius: "12px",
//     background: "#fff",
//     boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
//     textAlign: "center",
//   },

//   title: {
//     marginBottom: "5px",
//     color: "#333",
//   },

//   subtitle: {
//     marginBottom: "20px",
//     color: "#777",
//     fontSize: "14px",
//   },

//   input: {
//     width: "100%",
//     padding: "12px",
//     marginBottom: "15px",
//     borderRadius: "8px",
//     border: "1px solid #ccc",
//     fontSize: "14px",
//     outline: "none",
//   },

//   button: {
//     width: "100%",
//     padding: "12px",
//     borderRadius: "8px",
//     border: "none",
//     background: "#667eea",
//     color: "#fff",
//     fontSize: "16px",
//     cursor: "pointer",
//     fontWeight: "bold",
//   },
// };


// import React, { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// const Login = ({ setIsLoggedIn }) => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await api.post("login/", {
//         username: username,
//         password: password,
//       });

//       // ✅ STORE AUTH DETAILS
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("username", res.data.username); // 👈 REQUIRED FOR NAVBAR
//       localStorage.setItem("isAdmin", res.data.is_superuser);

//       setIsLoggedIn(true);
//       navigate("/concerts");
//     } catch (err) {
//       alert("Invalid username or password");
//       console.error(err);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <form style={styles.card} onSubmit={handleSubmit}>
//         <h2 style={styles.title}>🎵 Concert Login</h2>
//         <p style={styles.subtitle}>Welcome back! Please login</p>

//         <input
//           style={styles.input}
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />

//         <input
//           style={styles.input}
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button style={styles.button} type="submit">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;

// /* 🎨 STYLES */
// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "linear-gradient(135deg, #667eea, #764ba2)",
//   },

//   card: {
//     width: "350px",
//     padding: "30px",
//     borderRadius: "12px",
//     background: "#fff",
//     boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
//     textAlign: "center",
//   },

//   title: {
//     marginBottom: "5px",
//     color: "#333",
//   },

//   subtitle: {
//     marginBottom: "20px",
//     color: "#777",
//     fontSize: "14px",
//   },

//   input: {
//     width: "100%",
//     padding: "12px",
//     marginBottom: "15px",
//     borderRadius: "8px",
//     border: "1px solid #ccc",
//     fontSize: "14px",
//     outline: "none",
//   },

//   button: {
//     width: "100%",
//     padding: "12px",
//     borderRadius: "8px",
//     border: "none",
//     background: "#667eea",
//     color: "#fff",
//     fontSize: "16px",
//     cursor: "pointer",
//     fontWeight: "bold",
//   },
// };


// 

// import React, { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// const Login = ({ setIsLoggedIn, setIsAdmin }) => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await api.post("login/", {
//         username,
//         password,
//       });

//       // ✅ STORE AUTH DETAILS
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("username", res.data.username);
//       localStorage.setItem(
//         "isAdmin",
//         String(res.data.is_superuser)
//       );

//       // ✅ UPDATE APP STATE
//       setIsLoggedIn(true);
//       setIsAdmin(res.data.is_superuser);

//       // 🔀 ROLE-BASED REDIRECT
//       if (res.data.is_superuser) {
//         navigate("/admin");        // 👑 ADMIN
//       } else {
//         navigate("/concerts");    // 👤 USER
//       }
//     } catch (err) {
//       alert("Invalid username or password");
//       console.error(err);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <form style={styles.card} onSubmit={handleSubmit}>
//         <h2 style={styles.title}>🎵 Concert Login</h2>
//         <p style={styles.subtitle}>Welcome back! Please login</p>

//         <input
//           style={styles.input}
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />

//         <input
//           style={styles.input}
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button style={styles.button} type="submit">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;

// /* 🎨 STYLES */
// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "linear-gradient(135deg, #667eea, #764ba2)",
//   },

//   card: {
//     width: "350px",
//     padding: "30px",
//     borderRadius: "12px",
//     background: "#fff",
//     boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
//     textAlign: "center",
//   },

//   title: {
//     marginBottom: "5px",
//     color: "#333",
//   },

//   subtitle: {
//     marginBottom: "20px",
//     color: "#777",
//     fontSize: "14px",
//   },

//   input: {
//     width: "100%",
//     padding: "12px",
//     marginBottom: "15px",
//     borderRadius: "8px",
//     border: "1px solid #ccc",
//     fontSize: "14px",
//     outline: "none",
//   },

//   button: {
//     width: "100%",
//     padding: "12px",
//     borderRadius: "8px",
//     border: "none",
//     background: "#667eea",
//     color: "#fff",
//     fontSize: "16px",
//     cursor: "pointer",
//     fontWeight: "bold",
//   },
// };


import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsLoggedIn, setIsAdmin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("login/", {
        username,
        password,
      });

      // ✅ STORE AUTH DETAILS
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);
      localStorage.setItem(
        "isAdmin",
        String(res.data.is_superuser)
      );

      // ✅ UPDATE APP STATE
      setIsLoggedIn(true);
      setIsAdmin(res.data.is_superuser);

      // 🔥 FINAL FIX: ROLE-BASED REDIRECT
      if (res.data.is_superuser) {
        // 👑 ADMIN → DJANGO DASHBOARD
        window.location.href =
          "http://127.0.0.1:8000/dashboard/concerts/";
      } else {
        // 👤 USER → REACT UI
        navigate("/concerts");
      }
    } catch (err) {
      alert("Invalid username or password");
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h2 style={styles.title}>🎵 Concert Login</h2>
        <p style={styles.subtitle}>Welcome back! Please login</p>

        <input
          style={styles.input}
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button style={styles.button} type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;

/* 🎨 STYLES */
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },
  card: {
    width: "350px",
    padding: "30px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    marginBottom: "5px",
    color: "#333",
  },
  subtitle: {
    marginBottom: "20px",
    color: "#777",
    fontSize: "14px",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#667eea",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
