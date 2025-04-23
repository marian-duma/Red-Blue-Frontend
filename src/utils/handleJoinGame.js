function handleJoinGame(playerName, gameCode, navigate) {
  const apiUrl = "http://localhost:3000/JoinGame";

  fetch(apiUrl, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: playerName, join_code: gameCode }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `HTTP error! Game not found, status: ${response.status}`
        );
      }
    })

    .catch((error) => {
      console.error("Error creating game:", error);
      navigate("/JoinGame?page=1", { state: { name: playerName } });
      alert("Failed to join a game.");
    });
}

export default handleJoinGame;
