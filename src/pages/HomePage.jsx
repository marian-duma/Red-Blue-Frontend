import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import handleNewGame from '../utils/handleNewGame';

function HomePage() 
{
  const playerName = useRef(null);
  return (
    <>
      <h1 id='title'>The <span style={{color: 'red'}}>Red</span>-<span style={{color: 'blue'}}>Blue</span> Game</h1>
      <div id='startMenu'>
        <div id="nameInput">
            <p>Enter your name:</p>
            <input type="text" id="playerName" ref={playerName}/>
        </div>
        <Link to='/CreateGame'>
          <button onClick={() => handleNewGame(playerName.current.value)}>Start new game</button>
        </Link>
        <Link to='/JoinGame'>
          <button>Join a game</button>
        </Link>
      </div>
    </>
    );
}

export default HomePage;