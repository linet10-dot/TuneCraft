import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = () => {
  const footerStyle = {
    background: 'linear-gradient(135deg, #1f2a38, #0f172a)',
    color: '#ecf0f1',
    padding: '50px 20px',
    marginTop: '60px'
  };

  const titleStyle = {
    marginBottom: '15px',
    fontWeight: 'bold'
  };

  const linkStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#ecf0f1',
    textDecoration: 'none',
    marginBottom: '12px',
    transition: '0.3s'
  };

  const iconStyle = {
    fontSize: '20px'
  };

  return (
    <footer style={footerStyle}>
      <div className="container">
        <div className="row">

          {/* ABOUT */}
          <div className="col-md-4 mb-4">
            <h5 style={titleStyle}>🎧 About TuneCraft</h5>
            <p>
              TuneCraft is your modern music hub where you can discover,
              explore, and enjoy music from around the world instantly.
            </p>
          </div>

          {/* CONTACT */}
          <div className="col-md-4 mb-4">
            <h5 style={titleStyle}>📩 Contact Us</h5>

            <form>
              <input
                type="text"
                placeholder="Your Name"
                className="form-control mb-2"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="form-control mb-2"
              />

              <textarea
                placeholder="Your Message"
                rows="3"
                className="form-control mb-2"
              />

              <button className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
          </div>

          {/* SOCIALS */}
          <div className="col-md-4 mb-4">
            <h5 style={titleStyle}>🌍 Follow Us</h5>

            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              style={linkStyle}
            >
              <span style={iconStyle}>📘</span> Facebook
            </a>

            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noreferrer"
              style={linkStyle}
            >
              <span style={iconStyle}>🐦</span> Twitter
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              style={linkStyle}
            >
              <span style={iconStyle}>📸</span> Instagram
            </a>

            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noreferrer"
              style={linkStyle}
            >
              <span style={iconStyle}>▶️</span> YouTube
            </a>
          </div>

        </div>

        {/* BOTTOM TEXT */}
        <hr style={{ opacity: 0.2 }} />

        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          © {new Date().getFullYear()} TuneCraft • Made with 🎵 for music lovers
        </p>
      </div>
    </footer>
  );
};

export default Footer;