import { getSocket } from "./sockets";

async function handleJoinGame(playerName, gameCode, navigate) {
  const apiUrl = "http://localhost:3000/JoinGame";
  try {
    const response = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: playerName,
        join_code: gameCode,
      }),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! Game not found, status: ${response.status}`);
    } else {
      const socket = getSocket();
      socket.send(
        JSON.stringify({
          action: "joinGame",
          game_code: gameCode,
          player: playerName,
          status: response.status,
        })
      );
      console.log("Navigating to Game...");
      navigate(`/Game?gameCode=${gameCode}&round=1`, {
        state: { name: playerName },
      });
    }
  } catch (error) {
    console.error("Error creating game:", error);
    navigate("/JoinGame?page=1", { state: { name: playerName } });
    alert("Failed to join a game.");
  }
}

export default handleJoinGame;
