import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Loader from './Loader';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Mycarousel from './Mycarousel';

const GetProducts = () => {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const img_url = "https://linetmawia.alwaysdata.net/static/images/";

  const handlePurchase = () => {

  const user = localStorage.getItem("user")

  if (!user) {
    alert("Please login first")
    navigate("/login")
  } else {
    navigate("/makepayment")
  }
}

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "https://linetmawia.alwaysdata.net/api/get_products"
      );

      setProducts(response.data);
      setAllProducts(response.data);
      setLoading(false);

    } catch (error) {
      setLoading(false);
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // FILTER TRENDING
  const filterCategory = (category) => {
    setActiveCategory(category);

    if (category === "all") {
      setProducts(allProducts);
      return;
    }

    const filtered = allProducts.filter((p) =>
      p.product_name.toLowerCase().includes(category.toLowerCase())
    );

    setProducts(filtered);
  };

  return (
    <div className="home-container">

{/* HERO HEADER WITH EQUALIZER */}
<header className="hero-header">

  {/* 🎚️ animated equalizer background */}
  <div className="equalizer-bg">
    <div className="equalizer">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>

  {/* TEXT CONTENT */}
  <div className="hero-content">
    <h2> TuneCraft 🎧</h2>
    <p>Where music lives ✨🎶</p>
  </div>

</header>
      {/* TRENDING */}
      <section id="trending-section" className="trending">
        <h3 className="section-title">🔥 Trending Now</h3>

        <div className="trending-grid">

          <div
            className={`trend-card ${activeCategory === "all" ? "active-trend" : ""}`}
            onClick={() => filterCategory("all")}
          >
            🎧 All
          </div>

          <div
            className={`trend-card ${activeCategory === "guitar" ? "active-trend" : ""}`}
            onClick={() => filterCategory("guitar")}
          >
            🎸 Guitars
          </div>

          <div
            className={`trend-card ${activeCategory === "piano" ? "active-trend" : ""}`}
            onClick={() => filterCategory("piano")}
          >
            🎹 Pianos
          </div>

          <div
            className={`trend-card ${activeCategory === "drum" ? "active-trend" : ""}`}
            onClick={() => filterCategory("drum")}
          >
            🥁 Drums
          </div>

        </div>
      </section>

      {/* PRODUCTS */}
      <h3 className="section-title">🎧 Available Instruments</h3>

      {loading && <Loader />}
      {error && <h4 className="text-danger">{error}</h4>}

      <div className="products-grid">

        {products.map((product) => (
          <div className="product-card" key={product.id}>

            <img
              src={img_url + product.product_photo}
              alt={product.product_name}
              className="product-img"
            />

            <h5>{product.product_name}</h5>

            <p>
              {product.product_description
                ? product.product_description.slice(0, 70)
                : "No description available"}
              ...
            </p>

            <h4 className="price">KES {product.product_cost}</h4>

            <button
  className="buy-btn"
  onClick={() => {

    const user = localStorage.getItem("user")

    if (!user) {
      alert("Please login first")
      navigate("/login")
    } else {
      navigate("/makepayment", { state: { product } })
    }

  }}
>
  🎧 Play & Unlock
</button>

          </div>
        ))}

      </div>

      <Footer />

    </div>
  );
};

export default GetProducts;