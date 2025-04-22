function handleJoinGame(playerName, gameCode)
{
  const apiUrl = 'http://localhost:3000';
  
  fetch(apiUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: playerName, join_code: gameCode }), 
  })

    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! Game not found, status: ${response.status}`);
      }
      window.location.href = `Game?round=1`;
      return;
    })

    .catch(error => {
      console.error('Error creating game:', error);
      window.location.href = `JoinGame?name=${playerName}`;
      alert('Failed to join a game.');
    });
}

export default handleJoinGame;