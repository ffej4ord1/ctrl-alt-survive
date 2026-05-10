import React, { useState } from 'react';
import './index.css';
import LandingPage from './pages/LandingPage';
import GameScreen  from './pages/GameScreen';
import EndingScreen from './pages/EndingScreen';

export default function App() {
  const [screen, setScreen] = useState('landing'); // 'landing' | 'game' | 'ending'
  const [endState, setEndState] = useState(null);

  function handleStart() {
    setScreen('game');
  }

  function handleGameEnd(finalState) {
    setEndState(finalState);
    setScreen('ending');
  }

  function handlePlayAgain() {
    // Clear saved game
    try { localStorage.removeItem('ctrl_alt_survive_state'); } catch {}
    setEndState(null);
    setScreen('game');
  }

  if (screen === 'landing') return <LandingPage onStart={handleStart} />;
  if (screen === 'game')    return <GameScreen onGameEnd={handleGameEnd} />;
  if (screen === 'ending')  return <EndingScreen state={endState} onPlayAgain={handlePlayAgain} />;
  return null;
}
