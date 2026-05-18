import React, { useState, useEffect } from 'react';
import { VOCAB, CATEGORY_COLORS } from './data';
import { speak, launchConfetti } from './utils';

export default function LearnMode({ category, saveProgressStar, addScore }) {
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const words = VOCAB[category];
  const word = words[cardIndex];

  // Reset when category changes
  useEffect(() => {
    setCardIndex(0);
    setIsFlipped(false);
  }, [category]);

  // Auto-pronounce on card change (delay a bit for animation)
  useEffect(() => {
    const timer = setTimeout(() => {
      speak(word.french);
    }, 400);
    return () => clearTimeout(timer);
  }, [cardIndex, word.french]);

  const flipCard = () => {
    const nextFlipped = !isFlipped;
    setIsFlipped(nextFlipped);
    if (nextFlipped) {
      speak(word.french);
    }
  };

  const nextCard = () => {
    if (cardIndex < words.length - 1) {
      setCardIndex(cardIndex + 1);
      setIsFlipped(false);
    } else {
      saveProgressStar(category);
      addScore(20);
      launchConfetti(40);
      setCardIndex(0);
      setIsFlipped(false);
    }
  };

  const prevCard = () => {
    if (cardIndex > 0) {
      setCardIndex(cardIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') nextCard();
    if (e.key === 'ArrowLeft') prevCard();
    if (e.key === ' ' || e.key === 'Enter') {
      flipCard();
    }
  };

  const catColor = CATEGORY_COLORS[category];

  return (
    <section className="learn-section" aria-label="Flashcard learning mode">
      <div className="card-counter">Card {cardIndex + 1} of {words.length}</div>

      <div className="card-scene">
        <div 
          className={`card ${isFlipped ? 'flipped' : ''}`} 
          role="button" 
          tabIndex="0" 
          aria-label="Flashcard, click to flip"
          onClick={flipCard}
          onKeyDown={handleKeyDown}
          style={{ '--cat-color': catColor }}
        >
          {/* FRONT */}
          <div className="card-face card-front">
            <div className="card-emoji" aria-hidden="true">
              {word.image ? (
                <img src={word.image} alt={word.english} style={{width:'100%', maxWidth:'140px', height:'auto', borderRadius:'12px', objectFit:'contain'}} />
              ) : (
                word.emoji
              )}
            </div>
            <div className="card-french">{word.french}</div>
            <div className="card-phonetic">{word.phonetic}</div>
            <button 
              className="speak-btn" 
              aria-label="Hear pronunciation" 
              title="Click to hear French pronunciation"
              onClick={(e) => { e.stopPropagation(); speak(word.french); }}
            >
              🔊
            </button>
            <div className="flip-hint">👆 Tap to flip!</div>
          </div>
          {/* BACK */}
          <div className="card-face card-back">
            <div className="card-emoji-back" aria-hidden="true">
              {word.image ? (
                <img src={word.image} alt={word.english} style={{width:'100%', maxWidth:'140px', height:'auto', borderRadius:'12px', objectFit:'contain'}} />
              ) : (
                word.emoji
              )}
            </div>
            <div className="card-english-label">In English this is:</div>
            <div className="card-english">{word.english}</div>
            <div className="card-sentence">"{word.french} means {word.english}!"</div>
            <button 
              className="speak-btn speak-btn-back" 
              aria-label="Hear pronunciation again"
              onClick={(e) => { e.stopPropagation(); speak(word.french); }}
            >
              🔊 Hear it again
            </button>
          </div>
        </div>
      </div>

      <div className="card-nav" aria-label="Card navigation">
        <button className="nav-arrow" onClick={prevCard} aria-label="Previous card">‹</button>
        <div className="card-dots" aria-hidden="true">
          {words.map((_, idx) => (
            <div key={idx} className={`dot ${idx === cardIndex ? 'active' : ''}`}></div>
          ))}
        </div>
        <button className="nav-arrow" onClick={nextCard} aria-label="Next card">›</button>
      </div>
    </section>
  );
}
