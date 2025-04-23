import React, { useState, useEffect } from "react";
import {
  useLocation,
  useNavigate,
  Link,
  useSearchParams,
} from "react-router-dom";
import styles from "./JoinGame.module.css";
import LeftIndicator from "../assets/left-indicator.svg";
import RightIndicator from "../assets/right-indicator.svg";
import handleJoinGame from "../utils/handleJoinGame";
import updateTable from "../utils/updateTable";

function JoinGame() {
  const navigate = useNavigate();

  const location = useLocation();
  const stateName = location.state?.name;

  const [gameList, setGameList] = useState([]);
  const [gameCode, setGameCode] = useState("");
  const [playerName, setPlayerName] = useState(stateName);
  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = parseInt(searchParams.get("page")) || 1;

  useEffect(() => {
    async function fetchData() {
      const list = await updateTable(pageParam);
      setGameList(list);
    }
    fetchData();
  }, [pageParam]);

  const handleNextPage = () => {
    setSearchParams({ page: pageParam + 1 });
  };

  const handlePreviousPage = () => {
    setSearchParams({ page: Math.max(0, pageParam - 1) });
  };

  return (
    <div id={styles.main}>
      <div id={styles.menu}>
        <h1>Join Game</h1>
        <h2>Hello {playerName || "Error"}</h2>{" "}
        <h3>Enter the game code below:</h3>
        <input
          type="text"
          id="joinGameId"
          value={gameCode}
          onChange={(event) => setGameCode(event.target.value)}
        />
        <Link to="/Game">
          <button
            onClick={() => {
              console.log(playerName, gameCode);
              handleJoinGame(playerName, gameCode, navigate);
            }}
          >
            Start game
          </button>
        </Link>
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
                <td>{game.score1 || "0"}</td>
                <td>{game.player2 || "-"}</td>
                <td>{game.score2 || "0"}</td>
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
