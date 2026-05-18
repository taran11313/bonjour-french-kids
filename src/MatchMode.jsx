import React, { useState, useEffect } from 'react';
import { VOCAB } from './data';
import { speak, launchConfetti } from './utils';

export default function MatchMode({ category, saveProgressStar, addScore }) {
  const [matchWords, setMatchWords] = useState([]);
  const [tiles, setTiles] = useState([]);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [matchCount, setMatchCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const initMatch = () => {
    const words = [...VOCAB[category]].sort(() => Math.random() - 0.5).slice(0, 6);
    setMatchWords(words);
    
    const emojis = words.map((w, i) => ({ type: 'emoji', id: i, word: w, state: 'default' }));
    const labels = words.map((w, i) => ({ type: 'label', id: i, word: w, state: 'default' }));
    const all = [...emojis, ...labels].sort(() => Math.random() - 0.5);
    
    setTiles(all);
    setSelectedIdx(null);
    setMatchCount(0);
    setIsFinished(false);
  };

  useEffect(() => {
    initMatch();
  }, [category]);

  const handleTileClick = (idx) => {
    const tile = tiles[idx];
    if (tile.state === 'matched' || tile.state === 'selected' || tile.state === 'wrong-flash') return;

    const newTiles = [...tiles];

    if (selectedIdx === null) {
      newTiles[idx].state = 'selected';
      setSelectedIdx(idx);
      setTiles(newTiles);
      if (tile.type === 'label') {
        speak(tile.word.french);
      }
    } else {
      const first = tiles[selectedIdx];
      const second = tile;

      const sameId = first.id === second.id;
      const differentType = first.type !== second.type;

      if (sameId && differentType) {
        // Match
        newTiles[selectedIdx].state = 'matched';
        newTiles[idx].state = 'matched';
        setMatchCount(prev => {
          const nextCount = prev + 1;
          if (nextCount >= matchWords.length) {
            setTimeout(() => {
              setIsFinished(true);
              launchConfetti(60);
              saveProgressStar(category);
              addScore(30);
            }, 600);
          }
          return nextCount;
        });
        
        speak(first.word.french);
        addScore(15);
        setSelectedIdx(null);
        setTiles(newTiles);
      } else {
        // No match
        newTiles[selectedIdx].state = 'wrong-flash';
        newTiles[idx].state = 'wrong-flash';
        setTiles(newTiles);
        
        setTimeout(() => {
          setTiles(currentTiles => {
            const resetTiles = [...currentTiles];
            if (resetTiles[selectedIdx] && resetTiles[selectedIdx].state === 'wrong-flash') {
              resetTiles[selectedIdx].state = 'default';
            }
            if (resetTiles[idx] && resetTiles[idx].state === 'wrong-flash') {
              resetTiles[idx].state = 'default';
            }
            return resetTiles;
          });
          setSelectedIdx(null);
        }, 500);
      }
    }
  };

  if (isFinished) {
    return (
      <section className="match-section" aria-label="Match mode result">
        <div className="match-complete">
          <div className="match-trophy">🏆</div>
          <div className="match-win-text">You matched them all!</div>
          <button className="play-again-btn" onClick={initMatch}>Play Again 🔄</button>
        </div>
      </section>
    );
  }

  return (
    <section className="match-section" aria-label="Match the pairs mode">
      <div className="match-header">
        <p className="match-instruction">Match each picture to its French word! 🎯</p>
        <div className="match-score-display">
          Matches: <span>{matchCount}</span> / <span>{matchWords.length}</span>
        </div>
      </div>
      <div className="match-grid" role="group" aria-label="Matching pairs grid">
        {tiles.map((tile, idx) => (
          <div
            key={idx}
            className={`match-tile ${tile.type === 'emoji' ? 'emoji-tile' : ''} ${tile.state === 'selected' ? 'selected' : ''} ${tile.state === 'matched' ? 'matched' : ''} ${tile.state === 'wrong-flash' ? 'wrong-flash' : ''}`}
            role="button"
            tabIndex="0"
            aria-label={tile.type === 'emoji' ? `Emoji for ${tile.word.english}` : `French word: ${tile.word.french}`}
            onClick={() => handleTileClick(idx)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleTileClick(idx);
            }}
          >
            {tile.type === 'emoji' ? (
              tile.word.image ? (
                <img src={tile.word.image} alt={tile.word.english} style={{width:'48px', height:'48px', objectFit:'contain', borderRadius:'6px'}} />
              ) : (
                tile.word.emoji
              )
            ) : (
              tile.word.french
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
