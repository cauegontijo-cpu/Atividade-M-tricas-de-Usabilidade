import { useState } from 'react';
import SUSForm      from './components/SUSForm.jsx';
import ScoreHistory from './components/ScoreHistory.jsx';
import './App.css';

export default function App() {
  const [systemName, setSystemName] = useState('');
  const [history, setHistory]       = useState([]);

  function handleSubmit(score, label, color) {
    setHistory(prev => [...prev, { id: prev.length + 1, score, label, color }]);
  }

  function handleClear() {
    setHistory([]);
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>SUS Calc</h1>
        <p className="app-subtitle">System Usability Scale Calculator</p>
      </header>

      <SUSForm
        systemName={systemName}
        onSystemNameChange={setSystemName}
        onSubmit={handleSubmit}
      />

      <ScoreHistory history={history} onClear={handleClear} />
    </main>
  );
}
