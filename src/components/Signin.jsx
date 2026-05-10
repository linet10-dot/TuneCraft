import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "./Footer";


function Signin() {
  // ✅ STATE HOOKS (must be inside component)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ NAVIGATE HOOK
  const navigate = useNavigate();

  // ✅ SUBMIT FUNCTION
  const handlesubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const formdata = new FormData();
      formdata.append("email", email);
      formdata.append("password", password);

      const response = await axios.post(
        "https://linetmawia.alwaysdata.net/api/signin",
        formdata
      );

      setLoading(false);

      if (response.data && response.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        navigate("/");
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (error) {
      setLoading(false);
      setError("Oops, something went wrong. Try again.");
    }
  };

  return (
    <div className="auth-wrapper pinterest-bg">

        <span className="music-note" style={{ left: "10%" }}>🎵</span>
        <span className="music-note" style={{ left: "30%", animationDelay: "2s" }}>🎶</span>
        <span className="music-note" style={{ left: "60%", animationDelay: "4s" }}>🎧</span>
        <span className="music-note" style={{ left: "80%", animationDelay: "1s" }}>🎵</span>


      <div className="pinterest-card">
        <h2>Welcome back 🎧</h2>
        <p className="sub-text">Sign in to continue your music journey</p>

        <div className="music-wave-container">
  <div className="wave"></div>
  <div className="wave wave2"></div>
  <div className="wave wave3"></div>
</div>

        <form onSubmit={handlesubmit}>
          <input
            type="email"
            placeholder="Email address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {loading && <p className="info-text">Loading...</p>}
          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="pinterest-btn" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="bottom-text">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default Signin;