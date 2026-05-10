import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    // create user object
    const user = {
      email: email
    }

    // save user in localStorage
    localStorage.setItem("user", JSON.stringify(user))

    alert("Login Successful")

    // move to homepage
    navigate("/")
  }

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

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  </div>
)
}

export default Login