import React from "react";
import "../css/Loader.css";

const Loader = () => {
  return (
    <section className="loader">
      <div className="equalizer">
        <span style={{ "--i": 1 }}></span>
        <span style={{ "--i": 2 }}></span>
        <span style={{ "--i": 3 }}></span>
        <span style={{ "--i": 4 }}></span>
        <span style={{ "--i": 5 }}></span>
      </div>

      <p className="loading-text">Loading your sound experience… stay in rhythm 🎧...</p>
    </section>
  );
};

export default Loader;