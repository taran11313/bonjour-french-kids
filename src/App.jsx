import React, { useState, useEffect } from 'react';
import { VOCAB, CATEGORY_COLORS } from './data';
import { speak, launchConfetti } from './utils';
import LearnMode from './LearnMode';
import QuizMode from './QuizMode';
import MatchMode from './MatchMode';

export default function App() {
  const [category, setCategory] = useState('animals');
  const [mode, setMode] = useState('learn');
  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem('frenchProgress');
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  }, []);

  const saveProgressStar = (cat) => {
    setProgress(prev => {
      const current = prev[cat] || 0;
      const next = Math.min(current + 1, 3);
      const newProgress = { ...prev, [cat]: next };
      localStorage.setItem('frenchProgress', JSON.stringify(newProgress));
      return newProgress;
    });
  };

  const addScore = (pts) => {
    setScore(s => s + pts);
  };

  const categories = [
    { id: 'animals', name: 'Animals', icon: '🐾' },
    { id: 'colors', name: 'Colors', icon: '🎨' },
    { id: 'numbers', name: 'Numbers', icon: '🔢' },
    { id: 'food', name: 'Food', icon: '🍎' },
    { id: 'body', name: 'Body', icon: '🧍' },
  ];

  return (
    <>
      <div id="confetti-container" aria-hidden="true"></div>

      <header className="app-header">
        <div className="header-mascot" aria-hidden="true">🦊</div>
        <div className="header-text">
          <h1>Bonjour!</h1>
          <p className="subtitle">Learn French the fun way</p>
        </div>
        <div className="header-score" id="header-score">
          <span className="score-label">Score</span>
          <span className="score-value" id="score-display">{score}</span>
        </div>
      </header>

      <nav className="category-nav" role="navigation" aria-label="Word categories">
        {categories.map(cat => (
          <button 
            key={cat.id}
            className={`cat-btn ${category === cat.id ? 'active' : ''}`}
            data-category={cat.id}
            onClick={() => setCategory(cat.id)}
          >
            <span className="cat-icon">{cat.icon}</span>
            <span className="cat-name">{cat.name}</span>
            <span className="cat-stars">
              {'⭐'.repeat(progress[cat.id] || 0)}
            </span>
          </button>
        ))}
      </nav>

      <div className="mode-switcher" role="tablist" aria-label="Learning modes">
        <button 
          className={`mode-btn ${mode === 'learn' ? 'active' : ''}`}
          onClick={() => setMode('learn')}
        >
          📖 Learn
        </button>
        <button 
          className={`mode-btn ${mode === 'quiz' ? 'active' : ''}`}
          onClick={() => setMode('quiz')}
        >
          🎮 Quiz
        </button>
        <button 
          className={`mode-btn ${mode === 'match' ? 'active' : ''}`}
          onClick={() => setMode('match')}
        >
          🧩 Match
        </button>
      </div>

      <main className="main-content" id="main-content">
        {mode === 'learn' && (
          <LearnMode 
            category={category} 
            saveProgressStar={saveProgressStar}
            addScore={addScore}
          />
        )}
        {mode === 'quiz' && (
          <QuizMode 
            category={category}
            saveProgressStar={saveProgressStar}
            addScore={addScore}
          />
        )}
        {mode === 'match' && (
          <MatchMode 
            category={category}
            saveProgressStar={saveProgressStar}
            addScore={addScore}
          />
        )}
      </main>

      <footer className="progress-footer" aria-label="Overall progress">
        <div className="progress-label">Your Stars:</div>
        <div className="progress-stars" id="progress-stars">
          {Object.keys(progress).length > 0 ? (
            categories.map(cat => progress[cat.id] > 0 && (
              <span key={cat.id} className="progress-star-item">
                {cat.icon} {'⭐'.repeat(progress[cat.id])}
              </span>
            ))
          ) : (
            <span style={{color: '#9CA3AF', fontSize: '0.9rem', fontWeight: 600}}>
              Complete a category to earn stars! ⭐
            </span>
          )}
        </div>
      </footer>
    </>
  );
}
