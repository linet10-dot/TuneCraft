import React, { useState } from 'react';
import axios from 'axios';
import Loader from './Loader';

const Addproducts = () => {

  const [product_name, setProductName] = useState("");
  const [product_description, setProductDescription] = useState("");
  const [product_cost, setProductCost] = useState("");
  const [product_photo, setProductPhoto] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const formdata = new FormData();
      formdata.append("product_name", product_name);
      formdata.append("product_description", product_description);
      formdata.append("product_cost", product_cost);
      formdata.append("product_photo", product_photo);

      const response = await axios.post(
        "https://linetmawia.alwaysdata.net/api/add_product",
        formdata
      );

      setLoading(false);
      setSuccess(response.data.message);

      setProductName("");
      setProductDescription("");
      setProductCost("");
      setProductPhoto("");

      setTimeout(() => setSuccess(""), 5000);

    } catch (error) {
      setLoading(false);
      setError(error.message);
    }
  };

  return (
    <div className="auth-wrapper pinterest-bg">

      {/* 🎵 floating notes */}
      <div className="floating-notes">
        <span style={{ left: "10%" }}>🎵</span>
        <span style={{ left: "30%", animationDelay: "2s" }}>🎶</span>
        <span style={{ left: "60%", animationDelay: "4s" }}>🎧</span>
        <span style={{ left: "80%", animationDelay: "1s" }}>🎵</span>
      </div>

      <div className="pinterest-card">

        <h2>Add Instrument 🎸</h2>
        <p className="sub-text">Upload your music content</p>

        {/* 🎶 wave */}
        <div className="music-wave-container">
          <div className="wave"></div>
          <div className="wave wave2"></div>
          <div className="wave wave3"></div>
        </div>

        {loading && <Loader />}
        {success && <p className="success-text">{success}</p>}
        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Instrument name"
            value={product_name}
            onChange={(e) => setProductName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Description"
            value={product_description}
            onChange={(e) => setProductDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            value={product_cost}
            onChange={(e) => setProductCost(e.target.value)}
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setProductPhoto(e.target.files[0])}
          />

          <button type="submit" className="pinterest-btn">
            Add Instrument
          </button>

        </form>

      </div>
    </div>
  );
};

export default Addproducts;