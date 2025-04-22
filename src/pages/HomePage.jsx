import React, { useRef } from 'react';
import { Link, Navigate } from 'react-router-dom';
import handleNewGame from '../utils/handleNewGame';
import styles from './HomePage.module.css';
import { useNavigate } from 'react-router-dom';

function HomePage() 
{
  const playerName = useRef(null);
  return (
    <div id={styles.main}>
      <h1 id='title'>The <span style={{color: 'red'}}>Red</span>-<span style={{color: 'blue'}}>Blue</span> Game</h1>
      <div id={styles.menu}>
        <div id="nameInput">
            <p>Enter your name:</p>
            <input type="text" id="playerName" ref={playerName}/>
        </div>
        <Link to='/CreateGame'>
          <button onClick={() => handleNewGame(playerName.current.value)}>Start new game</button>
        </Link>
        <Link to={`/JoinGame`}>
          <button onClick={() => window.location.href = `/JoinGame?name=${encodeURIComponent(playerName.current.value)}`}>Join a game</button>
        </Link>
      </div>
    </div>
    );
}

export default HomePage;