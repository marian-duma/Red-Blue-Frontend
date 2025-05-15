import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import LeftIndicator from "../assets/left-indicator.svg";
import RightIndicator from "../assets/right-indicator.svg";
import handleJoinGame from "../utils/handleJoinGame";
import updateTable from "../utils/updateTable";

function JoinGame() {
  const navigate = useNavigate();

  const location = useLocation();
  const playerName = location.state?.name;

  const [gameList, setGameList] = useState([]);
  const [gameCode, setGameCode] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function fetchData() {
      const list = await updateTable(page);
      setGameList(list);
    }
    fetchData();
  }, [page]);

  const handleNextPage = () => {
    const newPage = page + 1;
    setPage(newPage);
    navigate("?page=" + newPage, { state: { name: playerName } });
  };

  const handlePreviousPage = () => {
    const newPage = page - 1 > 0 ? page - 1 : 1;
    setPage(newPage);
    navigate("?page=" + newPage, { state: { name: playerName } });
  };

  return (
    <div
      className="flex justify-center items-center h-screen w-auto gap-[25%]
    bg-cover bg-center bg-[url('src/assets/background.jpg')]"
    >
      <div className="flex flex-col items-center justify-center gap-[10px]">
        <h2>Hello {playerName || "Error"}</h2>
        <h3>Enter a game code below:</h3>
        <input
          type="text"
          className="border-2 border-purple-500 rounded text-center text-pink-400"
          value={gameCode}
          onChange={(event) => setGameCode(event.target.value)}
        />
        <button
          className="hover:text-pink-400"
          onClick={async () => {
            await handleJoinGame(playerName, gameCode, navigate);
          }}
        >
          Start game
        </button>
      </div>
      <div className="flex flex-col">
        <table className="border border-transparent border-separate border-spacing-[10px] text-[#FF0000]">
          <thead>
            <tr>
              <th>Code</th>
              <th>Status</th>
              <th>Round</th>
              <th>Player 1</th>
              <th>Score 1</th>
              <th>Player 2</th>
              <th>Score 2</th>
            </tr>
          </thead>
          <tbody>
            {gameList.map((game, index) => (
              <tr key={index}>
                <td>{game.game_code}</td>
                <td>{game.game_status}</td>
                <td>{game.round + 1}</td>
                <td>{game.player1 || "-"}</td>
                <td>{game.player1_final_score || "0"}</td>
                <td>{game.player2 || "-"}</td>
                <td>{game.player2_final_score || "0"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-center gap-[10px]">
          <button
            className="border-0 opacity-50 hover:opacity-100"
            onClick={handlePreviousPage}
          >
            <img
              src={LeftIndicator}
              alt="Previous Page"
              className="w-[50px] h-[50px]"
            />
          </button>
          <button
            className="border-0 opacity-50 hover:opacity-100"
            onClick={handleNextPage}
          >
            <img
              src={RightIndicator}
              alt="Next Page"
              className="w-[50px] h-[50px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default JoinGame;
