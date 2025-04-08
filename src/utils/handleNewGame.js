function handleNewGame(playerName)
{
  const apiUrl = 'http://localhost:3000';
  
  //Sent the player name to the server
  fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: playerName }), 
  })

    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    
    //Redirect to Create game page.
    .then(data => {
      window.location.href = `${data.redirectTo}?code=${data.gameCode}`;
    })
    .catch(error => {
      console.error('Error creating game:', error);
      alert('Failed to create new game.');
    });
}

export default handleNewGame;