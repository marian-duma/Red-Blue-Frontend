import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./CreateGame.module.css";
import handleNewGame from "../utils/handleNewGame";
import { getSocket } from "../utils/sockets";

function CreateGame() {
  const location = useLocation();
  const playerName = location.state?.name;
  const navigate = useNavigate();

  const [gameCode, setGameCode] = useState("");
  useEffect(() => {
    let game_code;
    //Used only for url navigation.
    //For some reason, the navigate would run before the code was generated.
    //So I found this to be the simplest solution
    //*Lost around 4 hours trying to find the most 'optimized' solution.*
    async function createNewGame(name) {
      if (!name) return;
      const code = await handleNewGame(name);
      if (code) {
        setGameCode(code);
        game_code = code;
      } else {
        setGameStatus("Error creating game");
      }
    }
    if (playerName) {
      createNewGame(playerName);
    }
    const socket = getSocket();
    socket.onmessage = (event) => {
      const serverMessage = JSON.parse(event.data);
      console.log("Received message from server:", serverMessage);
      if (serverMessage.action == "startGame") {
        console.log("Navigating to Game...");
        navigate(`/Game?gameCode=${game_code}&round=1`, {
          state: { name: playerName },
        });
      }
    };
  }, []);

  return (
    <div id={styles.main}>
      <h1>Create a new game</h1>
      <h2>Hello {playerName}</h2>
      {gameCode && <h2>Your game code is: {gameCode}</h2>}
      {!gameCode && <h2>Loading Game Code...</h2>}
      <h2>Waiting for player2</h2>
    </div>
  );
}

export default CreateGame;
