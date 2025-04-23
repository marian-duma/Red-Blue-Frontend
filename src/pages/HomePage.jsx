import React, { useState } from "react";
import { Link } from "react-router-dom";
import handleNewGame from "../utils/handleNewGame";
import styles from "./HomePage.module.css";

function HomePage() {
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
