import { useEffect, useState } from "react";
import styles from "./Game.module.css"
function Game()
{
  const [otherChoice, setOtherChoice] = useState('Waiting for the other player\'s choice');
  const [round, setRound] = useState();
  const [yourScore, setYourScore] = useState();
  const [otherScore, setOtherScore] = useState();
  return (
  <div id={styles.main}>
    <div id={styles.menu}>
      <h1>Game page</h1>
      <h3>{otherChoice}</h3>
      <div id={styles.btn}>
        <button style={{backgroundColor: 'red'}}>Red</button>
        <button style={{backgroundColor: 'blue'}}>Blue</button>
      </div>
    </div>
    <div>
      <table>
        <thead>
          <tr>
            <th>Round</th>
            <th>Your score</th>
            <th>Other score</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 10 }).map((_, index) => (
          <tr key={index}>
            <td>0</td>
            <td>0</td>
            <td>0</td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  </div>
  )
}

export default Game;