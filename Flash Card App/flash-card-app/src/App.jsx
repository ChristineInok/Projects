import { useState } from 'react';
import './App.css';
import ProgressBar from './components/progress-bar';
import FlashCard from './components/flashcard';

function Intro({ onGetStarted }) {
  return (
    <div className="intro">
      <h1 className="heading">
        Welcome to the JavaScript Flash Card App
      </h1>

      <p className="description">
        This site contains a collection of JavaScript flash cards
        to help you study and practice your skills.
      </p>

      <button className="start-btn" onClick={onGetStarted}>
        Get Started
      </button>
    </div>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="App">
      {showIntro ? (
        <Intro onGetStarted={() => setShowIntro(false)} />
      ) : (
        <div>
          <ProgressBar/>
        </div>
      )}
    </div>
  );
}

export default App;
