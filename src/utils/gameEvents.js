export function sendRed(playerName, gameCode, ws) {
  if (!ws) {
    console.log("Websocket not connected!");
    return;
  }
  ws.send(
    JSON.stringify({
      game_code: gameCode,
      action: "playerChoice",
      choice: "red",
      player: playerName,
    })
  );
}

export function sendBlue(playerName, gameCode, ws) {
  if (!ws) {
    console.log("Websocket not connected!");
    return;
  }
  ws.send(
    JSON.stringify({
      game_code: gameCode,
      action: "playerChoice",
      choice: "blue",
      player: playerName,
    })
  );
}

export function endGame(playerName, gameCode, ws) {
  if (!ws) {
    console.log("Websocket not connected!");
    return;
  }
  ws.send(
    JSON.stringify({
      game_code: gameCode,
      action: "endGame",
      player: playerName,
    })
  );
}

export function getPlayerNames(ws, gameCode) {
  if (!ws) {
    console.log("Websocket not connected!");
    return;
  }
  ws.send(
    JSON.stringify({
      game_code: gameCode,
      action: "getNames",
    })
  );
}
