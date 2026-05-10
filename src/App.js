import './App.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproducts from './components/Addproducts';
import GetProducts from './components/Getproducts';
import Makepayment from './components/Makepayment';
import Notfound from './components/Notfound';
import MusicPage from './components/MusicPage';
import Sidebar from './components/Sidebar';
import Loader from './components/Loader';
import Home from './components/Home';
import Login from './components/Login';

/* 🔹 TOPBAR */
function Topbar() {
  return (
    <div className="topbar">
      <h3>🎵 TuneCraft</h3>
      <div className="topbar-right"></div>
    </div>
  );
}

/* 🎧 PLAYER */
function Player({
  song,
  isPlaying,
  togglePlay,
  next,
  prev,
  shuffle,
  repeat,
  progress,
  setProgress,
  duration,
  audioRef
}) {
  if (!song) return null;

  return (
    <div className="player">

      <div className="player-left">
        <img src={song.artworkUrl60} alt="" />
        <div>
          <p>{song.trackName}</p>
          <small>{song.artistName}</small>
        </div>
      </div>

      <div className="player-controls">
        <button onClick={shuffle}>🔀</button>
        <button onClick={prev}>⏮</button>
        <button onClick={togglePlay}>
          {isPlaying ? "⏸" : "▶"}
        </button>
        <button onClick={next}>⏭</button>
        <button onClick={repeat}>🔁</button>
      </div>

      <div className="player-right">
        <span>{Math.floor(progress)}s</span>

        <input
          type="range"
          value={progress}
          max={duration || 30}
          onChange={(e) => {
            const val = Number(e.target.value);
            audioRef.current.currentTime = val;
            setProgress(val);
          }}
        />

        <span>{Math.floor(duration || 30)}s</span>
      </div>

    </div>
  );
}

/* 🔹 LAYOUT */
function Layout({ playSong }) {
  const location = useLocation();

  const isAuth =
    location.pathname === "/signin" || location.pathname === "/signup";

  return isAuth ? (
    <Routes>
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  ) : (
    <div className="app-container">

      <Sidebar />

      <div className="main-content">

        <Topbar />

        <div className="page-content">
         <Routes>
  <Route path="/" element={<Home playSong={playSong} />} />
  <Route path="/shop" element={<GetProducts />} />
  <Route path="/addproducts" element={<Addproducts />} />
  <Route path="/makepayment" element={<Makepayment />} />
  <Route path="/music" element={<MusicPage playSong={playSong} />} />
  <Route path="*" element={<Notfound />} />
  <Route path="/login" element={<Login />} />
</Routes>
        </div>

      </div>
    </div>
  );
}

/* 🎧 APP ENGINE */
function App() {

  const [loading, setLoading] = useState(true);

  const [songs, setSongs] = useState([]);
  const [index, setIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(30);

  const [shuffleMode, setShuffleMode] = useState(false);
  const [repeatMode, setRepeatMode] = useState(false);

  const audioRef = useRef(null);

  const song = songs[index];

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const playSong = (newSong) => {
    setSongs((prev) => {
      const exists = prev.findIndex(s => s.trackId === newSong.trackId);

      if (exists !== -1) {
        setIndex(exists);
        return prev;
      } else {
        setIndex(prev.length);
        return [...prev, newSong];
      }
    });

    setIsPlaying(true);
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play();
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const next = () => {
    if (!songs.length) return;

    setIndex((prev) =>
      shuffleMode
        ? Math.floor(Math.random() * songs.length)
        : (prev + 1) % songs.length
    );

    setIsPlaying(true);
  };

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );

    setIsPlaying(true);
  };

  const shuffle = () => setShuffleMode(!shuffleMode);
  const repeat = () => setRepeatMode(!repeatMode);

  useEffect(() => {
    if (!audioRef.current || !song) return;

    audioRef.current.src = song.previewUrl;

    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    }

  }, [song]);

  const onTimeUpdate = () => {
    if (!audioRef.current) return;

    setProgress(audioRef.current.currentTime);
    setDuration(audioRef.current.duration || 30);
  };

  const onEnded = () => {
    if (repeatMode) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    } else {
      next();
    }
  };

  if (loading) return <Loader />;

  return (
    <Router>

      <Layout playSong={playSong} />

      <audio
        ref={audioRef}
        onTimeUpdate={onTimeUpdate}
        onEnded={onEnded}
      />

      <Player
        song={song}
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        next={next}
        prev={prev}
        shuffle={shuffle}
        repeat={repeat}
        progress={progress}
        setProgress={setProgress}
        duration={duration}
        audioRef={audioRef}
      />

    </Router>
  );
}

export default App;