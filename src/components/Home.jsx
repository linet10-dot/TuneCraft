import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">

      {/* 🌊 LIVE MELODIC WAVE BACKGROUND */}
      <div className="wave-bg">
        <div className="wave wave1"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
      </div>

      {/* CONTENT */}
      <div className="home-content">

        {/* HEADER */}
        <div className="home-header">
          <h1>🎧 TuneCraft</h1>
          <p>Explore music or shop instruments</p>
        </div>

        {/* CARDS */}
        <div className="home-cards">

          {/* MUSIC CARD */}
          <div
            className="home-card music-card"
            onClick={() => navigate("/music")}
          >
            <h2>🎵 Music</h2>
            <p>Listen and discover songs</p>
            <button>Explore Music →</button>
          </div>

          {/* SHOP CARD */}
          <div
            className="home-card shop-card"
            onClick={() => navigate("/shop")}
          >
            <h2>🛒 Instruments</h2>
            <p>Buy your favorite instruments</p>
            <button>Go to Shop →</button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;