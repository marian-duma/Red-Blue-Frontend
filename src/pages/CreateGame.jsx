import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link } from 'react-router-dom';
import styles from './CreateGame.module.css';

function CreateGame()
{
  const location = useLocation();
  const [gameCode, setGameCode] = useState('');
  const [gameStatus, setGameStatus]  = useState('Waiting for player2');
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const codeFromUrl = searchParams.get('code');
    if (codeFromUrl) {
      setGameCode(codeFromUrl);
    }
  }, [location]);
  return (
    <div id={styles.main}>
      <h1>Create a new game</h1>
      {gameCode && <h2>Your game code is: {gameCode}</h2>}
      {!gameCode && <h2>Loading Game Code...</h2>}
      <h2>{gameStatus}</h2>
      <Link to='/Game'>
        <button>Start game</button>
      </Link>
    </div>
  )
}

export default CreateGame;