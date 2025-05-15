import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import handleNewGame from "../utils/handleNewGame";
import { getSocket } from "../utils/sockets";
import loading from "../assets/loading.svg";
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
    <div
      className="flex flex-col items-center justify-center h-screen w-auto gap-[10px]
    bg-cover bg-[position:center_-120px] bg-[url('src/assets/background.jpg')]"
    >
      <h1 className="text-3xl">
        Hello{" "}
        <span className="text-blue-600 font-bold neon-cyan">{playerName}</span>
      </h1>
      {gameCode && (
        <h2>
          Your game code is: <span className="text-pink-400">{gameCode}</span>
        </h2>
      )}
      {!gameCode && <h2>Loading Game Code...</h2>}
      <h2>Waiting for player2</h2>
      <img className="w-[75px] h-[50px]" src={loading} />
    </div>
  );
}

export default CreateGame;
