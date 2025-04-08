import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link } from 'react-router-dom';

function CreateGame()
{
  const location = useLocation();
  const [gameCode, setGameCode] = useState('');

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const codeFromUrl = searchParams.get('code');
    if (codeFromUrl) {
      setGameCode(codeFromUrl);
    }
  }, [location]);
  return (
    <>
      <h1>Create a new game</h1>
      {gameCode && <h2>Your game code is: {gameCode}</h2>}
      {!gameCode && <h2>Loading Game Code...</h2>}
      <Link to='/Game'>
        <button>Start game</button>
      </Link>
    </>
  )
}

export default CreateGame;