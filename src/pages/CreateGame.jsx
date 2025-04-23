import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import styles from "./CreateGame.module.css";
import handleNewGame from "../utils/handleNewGame";

function CreateGame() {
  const location = useLocation();
  const playerName = location.state?.name;

  const [gameCode, setGameCode] = useState("");
  const [gameStatus, setGameStatus] = useState("Waiting for player2");

  useEffect(() => {
    async function createNewGame(name) {
      if (!name) return;
      const code = await handleNewGame(name);
      if (code) {
        setGameCode(code);
      } else {
        setGameStatus("Error creating game");
      }
    }
    if (playerName) {
      createNewGame(playerName);
    }
  }, [playerName]);

  return (
    <div id={styles.main}>
      <h1>Create a new game</h1>
      <h2>Hello {playerName}</h2>
      {gameCode && <h2>Your game code is: {gameCode}</h2>}
      {!gameCode && <h2>Loading Game Code...</h2>}
      <h2>{gameStatus}</h2>
      <Link to="/Game">
        <button disabled={!gameCode}>Start game</button>
      </Link>
    </div>
  );
}

export default CreateGame;
