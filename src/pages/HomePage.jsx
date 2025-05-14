import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./HomePage.module.css";
import { connectWebSocket } from "../utils/sockets";

function HomePage() {
  useEffect(() => {
    connectWebSocket();
  }, []);

  const [playerName, setPlayerName] = useState("");

  const handleChange = (event) => {
    setPlayerName(event.target.value);
  };

  return (
    <div id={styles.main}>
      <h1 id="title">
        The <span style={{ color: "red" }}>Red</span>-
        <span style={{ color: "blue" }}>Blue</span> Game
      </h1>
      <div id={styles.menu}>
        <div id="nameInput">
          <p>Enter your name:</p>
          <input
            type="text"
            id="playerName"
            value={playerName}
            onChange={handleChange}
          />
        </div>
        <Link to="/CreateGame" state={{ name: playerName }}>
          <button>Start new game</button>
        </Link>
        <Link to="/JoinGame?page=1" state={{ name: playerName }}>
          <button>Join a game</button>
        </Link>
      </div>
    </div>
  );
}

export default HomePage;
