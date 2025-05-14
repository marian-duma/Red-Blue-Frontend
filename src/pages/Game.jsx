import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import styles from "./Game.module.css";
import {
  sendRed,
  sendBlue,
  endGame,
  getPlayerNames,
} from "../utils/gameEvents";
import { getSocket } from "../utils/sockets";

function Game() {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const gameCode = queryParams.get("gameCode");
  const playerName = location.state?.name;

  const [player1, setPlayer1] = useState();
  const [player2, setPlayer2] = useState();
  const [choiceMade, setChoiceMade] = useState(false);
  const [myPrevChoice, setMyPrevChoice] = useState("");
  const [otherPrevChoice, setOtherPrevChoice] = useState("");
  const [round, setRound] = useState(1);
  const [tableRow, setTableRow] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    getPlayerNames(getSocket(), gameCode);
  }, []);

  useEffect(() => {
    const socket = getSocket();
    if (round >= 11) {
      setChoiceMade(true);
      endGame();
      getReq();
      socket.close();
      setIsVisible(true);
      return;
    }
    async function getReq() {
      const url = `http://localhost:3000/Game?gameCode=${gameCode}&round=${round}`;

      try {
        const response = await fetch(url);
        if (!response.ok) {
          const errorMessage = await response.text();
          throw new Error(
            `HTTP error! status: ${response.status}, message: ${errorMessage}`
          );
        }
        const jsonData = await response.json();
        const roundRow = jsonData.currentRound;
        setTableRow((prev) => [
          ...prev,
          [
            roundRow.round_number,
            roundRow.player1_total_score,
            roundRow.player2_total_score,
          ],
        ]);
        if (roundRow.round_number < 10) setChoiceMade(false);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    }
    if (round <= 11) getReq();
    console.log(round);
    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log(data);
      if (data.action === "nextRound" && round < 11) {
        navigate(`/Game?gameCode=${data.game_code}&round=${data.round}`, {
          state: { name: playerName },
        });
        setRound(data.round);
        setOtherPrevChoice(data.other_choice);
      }
      if (data.action == "playerNames") {
        const players = JSON.parse(data.message);
        if (playerName == players.player1) {
          setPlayer1(playerName);
          setPlayer2(players.player2);
        } else {
          setPlayer1(players.player1);
          setPlayer2(playerName);
        }
      }
    };
  }, [round]);
  return (
    <div id={styles.main}>
      <div id={styles.menu}>
        <h1>Game page</h1>
        <h2>
          Hello {playerName}. This is round {round > 10 ? 10 : round}
        </h2>
        <h3>
          {playerName == player1 ? player1 : player2} previous choice:{" "}
          {myPrevChoice}
        </h3>
        <h3>
          {playerName == player2 ? player1 : player2} previous choice:{" "}
          {otherPrevChoice}
        </h3>
        <div id={styles.btn}>
          <button
            onClick={() => {
              sendRed(playerName, gameCode, getSocket());
              setChoiceMade(!choiceMade);
              setMyPrevChoice("red");
            }}
            style={{ backgroundColor: "red" }}
            disabled={choiceMade}
          >
            Red
          </button>
          <button
            onClick={() => {
              sendBlue(playerName, gameCode, getSocket());
              setChoiceMade(!choiceMade);
              setMyPrevChoice("blue");
            }}
            style={{ backgroundColor: "blue" }}
            disabled={choiceMade}
          >
            Blue
          </button>
        </div>
        {isVisible && (
          <Link to={"/"}>
            <button>Back to home</button>
          </Link>
        )}
      </div>
      <div>
        <table>
          <thead>
            <tr>
              <th>Round</th>
              <th>{player1}</th>
              <th>{player2}</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }).map((_, index) => {
              const row = tableRow[index] || [];
              return (
                <tr key={index}>
                  <td width={80} height={25} align="center">
                    {row[0] ?? ""}
                  </td>
                  <td width={80} height={25} align="center">
                    {row[1] ?? ""}
                  </td>
                  <td width={80} height={25} align="center">
                    {row[2] ?? ""}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Game;
