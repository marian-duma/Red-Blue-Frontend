async function updateTable(index) {
  const url = `http://localhost:3000/JoinGame?page=${index}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(
        `HTTP error! status: ${response.status}, message: ${errorMessage}`
      );
    }
    const jsonData = await response.json();
    const gameList = jsonData.games;
    console.log("Data received from backend:", gameList);
    return gameList;
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

export default updateTable;
