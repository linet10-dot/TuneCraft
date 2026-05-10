import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import MusicWave from "./MusicWave";

const Signup = () => {

  // hooks here
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [number, setNumber] = useState("");

  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // submit function
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading("Registering...");

    try {
      const formdata = new FormData();
      formdata.append("username", username);
      formdata.append("email", email);
      formdata.append("password", password);
      formdata.append("phone", number);

      const response = await axios.post(
        "https://linetmawia.alwaysdata.net/api/signup",
        formdata
      );

      setLoading("");
      setSuccess(response.data.message);

      setUsername("");
      setEmail("");
      setPassword("");
      setNumber("");

      setTimeout(() => setSuccess(""), 5000);

    } catch (error) {
      setLoading("");
      setError(error.message);
    }
  };

  // 👇 THIS IS WHERE RETURN MUST BE
  return (
    <div className="auth-wrapper pinterest-bg">

      <div className="floating-notes">
        <span style={{ left: "10%" }}>🎵</span>
        <span style={{ left: "30%", animationDelay: "2s" }}>🎶</span>
        <span style={{ left: "60%", animationDelay: "4s" }}>🎧</span>
      </div>

      <div className="pinterest-card">

        <h2>Join TuneCraft 🎧</h2>
        <p className="sub-text">Create your account</p>

        <div className="music-wave-container">
          <div className="wave"></div>
          <div className="wave wave2"></div>
          <div className="wave wave3"></div>
        </div>

        {loading && <p>{loading}</p>}
        {success && <p className="success-text">{success}</p>}
        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="number"
            placeholder="Phone"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />

          <button type="submit" className="pinterest-btn">
            Sign Up
          </button>

        </form>

        <p>
          Already have an account? <Link to="/signin">Signin</Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;