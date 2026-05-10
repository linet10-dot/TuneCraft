import React from 'react';
import { useNavigate } from 'react-router-dom';

const Mycarousel = () => {

  const navigate = useNavigate();

  const scrollToTrending = () => {
    const el = document.getElementById("trending-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="hero-carousel">

      <div
        id="myCarousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >

        <div className="carousel-inner">

          {/* SLIDE 1 */}
          <div className="carousel-item active">
            <img src="/images/instruments1.jpg" className="hero-img" alt="slide 1" />

            <div className="hero-overlay">
              <h1>Welcome to Streamify 🎧</h1>
              <p>Discover instruments, music & creativity</p>

              <button
                className="hero-btn"
                onClick={() => navigate("/music")}
              >
                Explore Music
              </button>

              {/* OR USE SCROLL VERSION
              <button className="hero-btn" onClick={scrollToTrending}>
                Explore Music
              </button>
              */}
            </div>
          </div>

          {/* SLIDE 2 */}
          <div className="carousel-item">
            <img src="/images/instruments2.jpg" className="hero-img" alt="slide 2" />

            <div className="hero-overlay">
              <h1>Learn & Explore</h1>
              <p>Connect with music professionals</p>
            </div>
          </div>

          {/* SLIDE 3 */}
          <div className="carousel-item">
            <img src="/images/instruments3.jpg" className="hero-img" alt="slide 3" />

            <div className="hero-overlay">
              <h1>Find Your Sound</h1>
              <p>Rare instruments and unique tones</p>
            </div>
          </div>

        </div>

        {/* CONTROLS */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" />
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" />
        </button>

      </div>

    </div>
  );
};

export default Mycarousel;