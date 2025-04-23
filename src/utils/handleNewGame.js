async function handleNewGame(playerName) {
  const apiUrl = "http://localhost:3000/CreateGame";
  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: playerName }),
    });

    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(
        `HTTP error! status: ${response.status}, message: ${errorMessage}`
      );
    }

    const data = await response.json();
    return data.game_code;
  } catch (err) {
    console.error("Error creating game:", err);
    alert("Failed to create new game.");
  }
}

export default handleNewGame;
