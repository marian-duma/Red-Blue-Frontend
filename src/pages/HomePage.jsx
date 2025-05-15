import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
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
    <div
      className="flex justify-center items-center flex-col h-screen gap-10
     bg-cover bg-center bg-[url('src/assets/background.jpg')]"
    >
      <h1 className="title text-[3.2em] leading-[1.1]">
        The <span className="text-red-600 font-bold neon-magenta">Red</span>-
        <span className="text-blue-600 font-bold neon-cyan">Blue</span> Game
      </h1>
      <div className="flex flex-col gap-5">
        <div className="flex justify-center flex-col gap-5">
          <p className="text-center">Enter your name:</p>
          <input
            type="text"
            className="border-2 border-purple-500 rounded text-center text-pink-400"
            value={playerName}
            onChange={handleChange}
          />
        </div>
        <div className="flex gap-3">
          <Link to="/CreateGame" state={{ name: playerName }}>
            <button className="bg-transparent text-white px-4 py-2 rounded text-center hover:text-pink-400">
              Start new game
            </button>
          </Link>
          <Link to="/JoinGame?page=1" state={{ name: playerName }}>
            <button className="text-white font-bold text-center hover:text-pink-400">
              Join a game
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
