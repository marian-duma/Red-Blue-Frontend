import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import styles from "./JoinGame.module.css";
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
    <div id={styles.main}>
      <div id={styles.menu}>
        <h1>Join Game</h1>
        <h2>Hello {playerName || "Error"}</h2>
        <h3>Enter the game code below:</h3>
        <input
          type="text"
          id="joinGameId"
          value={gameCode}
          onChange={(event) => setGameCode(event.target.value)}
        />
        <button
          onClick={async () => {
            console.log(playerName, gameCode);
            await handleJoinGame(playerName, gameCode, navigate);
          }}
        >
          Start game
        </button>
      </div>
      <div id={styles.games}>
        <table>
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
        <div id={styles.controls}>
          <button
            style={{ border: "1px solid #242424" }}
            onClick={handlePreviousPage}
          >
            <img src={LeftIndicator} alt="Previous Page" />
          </button>
          <button
            style={{ border: "1px solid #242424" }}
            onClick={handleNextPage}
          >
            <img src={RightIndicator} alt="Next Page" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default JoinGame;
