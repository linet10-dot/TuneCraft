import { useEffect, useState } from "react";

function MusicPage({ playSong }) {

  const [songs, setSongs] = useState([]);
  const [search, setSearch] = useState("afrobeats");
  const [loading, setLoading] = useState(false);
  const [activeMood, setActiveMood] = useState("afrobeats");
  const [error, setError] = useState("");

  /* 🎧 FETCH SONGS (POLISHED + SAFE) */
  const fetchSongs = async (query) => {

    if (!query) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=25`
      );

      const data = await res.json();

      const clean = (data.results || [])
        .filter(s => s.previewUrl)
        .slice(0, 25); // keep UI clean & fast

      setSongs(clean);

    } catch (err) {
      console.log("Music error:", err);
      setError("Failed to load music 😢");
      setSongs([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchSongs(search);
  }, []);

  return (
    <div className="music-page">

      {/* 🔥 HERO SECTION */}
      <div className="hero-card">

        <h1>🎧 TuneCraft</h1>

        <p>Discover music that matches your vibe</p>

        <button
          className="hero-btn"
          onClick={() => fetchSongs("top hits 2024")}
        >
          ▶ Play Trending
        </button>

      </div>

      {/* 🔍 SEARCH */}
      <div className="topbar music-search">

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search songs, artists..."
          className="search-bar"
          onKeyDown={(e) => {
            if (e.key === "Enter") fetchSongs(search);
          }}
        />

        <button
          className="hero-btn"
          onClick={() => fetchSongs(search)}
        >
          Search
        </button>

      </div>

      {/* 🎧 MOODS */}
      <div className="moods">

        <button
          className={activeMood === "afrobeats" ? "active-mood" : ""}
          onClick={() => {
            setActiveMood("afrobeats");
            fetchSongs("afrobeats 2024 hits");
          }}
        >
          🇰🇪 Afro
        </button>

        <button
          className={activeMood === "rap" ? "active-mood" : ""}
          onClick={() => {
            setActiveMood("rap");
            fetchSongs("hip hop rap 2024");
          }}
        >
          🔥 Rap
        </button>

        <button
          className={activeMood === "chill" ? "active-mood" : ""}
          onClick={() => {
            setActiveMood("chill");
            fetchSongs("chill acoustic music");
          }}
        >
          🌙 Chill
        </button>

        <button
          className={activeMood === "energy" ? "active-mood" : ""}
          onClick={() => {
            setActiveMood("energy");
            fetchSongs("workout motivation music");
          }}
        >
          ⚡ Energy
        </button>

      </div>

      {/* ❌ ERROR MESSAGE */}
      {error && (
        <p className="loading-text" style={{ color: "red" }}>
          {error}
        </p>
      )}

      {/* 🎵 GRID */}
      <main className="music-grid">

        {loading && (
          <p className="loading-text">🎧 Loading your music...</p>
        )}

        {!loading && songs.length === 0 && !error && (
          <p className="loading-text">No music found 😢</p>
        )}

        {songs.map((song) => (

          <div
            key={song.trackId}
            className="music-card"
            onClick={() => playSong(song)}
          >

            <img src={song.artworkUrl100} alt="" />

            <div className="music-info">
              <h4>{song.trackName}</h4>
              <p>{song.artistName}</p>
            </div>

            {/* 🎧 hover play indicator */}
            <div className="play-overlay">▶</div>

          </div>

        ))}

      </main>

    </div>
  );
}

export default MusicPage;