async function getGames()
{
    try {
      const response = await fetch('http://localhost:3000');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData =  await response.json();
      const gameList = jsonData.games;
      console.log('Data received from backend:', gameList);
      return gameList;
    } catch (error) {
      console.error('Error fetching data:', error);
    }
}

export default getGames;