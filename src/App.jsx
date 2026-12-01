import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <div className="dashboard-card">
        <h1 className="title">AI Developer Dashboard</h1>
        <div className="counter-display">
          <span className="counter-label">Count:</span>
          <span className="counter-value">{count}</span>
        </div>
        <div className="button-group">
          <button 
            className="btn btn-primary"
            onClick={() => setCount(count + 1)}
            aria-label="Increment counter"
          >
            Increment
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setCount(count - 1)}
            aria-label="Decrement counter"
          >
            Decrement
          </button>
          <button 
            className="btn btn-reset"
            onClick={() => setCount(0)}
            aria-label="Reset counter"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
