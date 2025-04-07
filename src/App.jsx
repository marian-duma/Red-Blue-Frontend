import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage'
import CreateGame from './pages/CreateGame';
import JoinGame from './pages/JoinGame';

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<HomePage/>}></Route>
          <Route path='/CreateGame' element={<CreateGame/>}></Route>
          <Route path='/JoinGame' element={<JoinGame/>}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
