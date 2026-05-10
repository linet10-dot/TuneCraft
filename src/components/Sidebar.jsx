import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      {/* LOGO */}
      <h2 className="logo">🎧 TuneCraft</h2>

      <NavLink to="/" className="nav-item">
          🏠 Home
        </NavLink>

      {/* MUSIC SECTION */}
      <div className="sidebar-section">
        <p className="sidebar-title">Music</p>

        

        <NavLink to="/music" className="nav-item">
          🎵 Sound Store
        </NavLink>
      </div>

      {/* SHOP (USER SIDE ONLY) */}
      <div className="sidebar-section">
        <p className="sidebar-title">Shop</p>

        <NavLink to="/shop" className="nav-item">
          🛒 Instruments Store
        </NavLink>
      </div>

      {/* ADMIN SECTION (YOU ONLY) */}
      <div className="sidebar-section">
        <p className="sidebar-title">Admin</p>

        <NavLink to="/addproducts" className="nav-item">
          ➕ Add Instrument
        </NavLink>
      </div>

      {/* ACCOUNT SECTION */}
      <div className="sidebar-section">
        <p className="sidebar-title">Account</p>

        <NavLink to="/signin" className="nav-item">
          🔐 Sign In
        </NavLink>

        <NavLink to="/signup" className="nav-item">
          ✍️ Sign Up
        </NavLink>
      </div>

    </div>
  );
}

export default Sidebar;