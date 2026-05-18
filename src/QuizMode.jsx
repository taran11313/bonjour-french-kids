import React, { useState, useEffect } from 'react';
import { VOCAB } from './data';
import { speak, launchConfetti } from './utils';

export default function QuizMode({ category, saveProgressStar, addScore }) {
  const [quizWords, setQuizWords] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [choices, setChoices] = useState([]);
  const [feedback, setFeedback] = useState({ msg: '', isCorrect: false, show: false });
  const [isFinished, setIsFinished] = useState(false);

  const initQuiz = () => {
    const words = [...VOCAB[category]].sort(() => Math.random() - 0.5);
    setQuizWords(words);
    setQuizIndex(0);
    setQuizCorrect(0);
    setQuizAnswered(false);
    setIsFinished(false);
    setFeedback({ show: false });
  };

  useEffect(() => {
    initQuiz();
  }, [category]);

  useEffect(() => {
    if (quizWords.length > 0 && quizIndex < quizWords.length) {
      const word = quizWords[quizIndex];
      const allWords = VOCAB[category];
      const wrong = allWords
        .filter(w => w.french !== word.french)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      
      const newChoices = [...wrong, word].sort(() => Math.random() - 0.5);
      setChoices(newChoices.map(c => ({ ...c, state: 'default' })));
      setQuizAnswered(false);
      setFeedback({ show: false });
    }
  }, [quizWords, quizIndex, category]);

  const handleAnswer = (chosenIndex, choice) => {
    if (quizAnswered) return;
    setQuizAnswered(true);

    const currentWord = quizWords[quizIndex];
    const isCorrect = choice.french === currentWord.french;

    const newChoices = [...choices];
    
    if (isCorrect) {
      newChoices[chosenIndex].state = 'correct';
      setQuizCorrect(prev => prev + 1);
      addScore(10);
      setFeedback({ msg: '🎉 Oui! Correct!', isCorrect: true, show: true });
      speak(currentWord.french);
      
      setTimeout(() => {
        nextQuestion();
      }, 1400);
    } else {
      newChoices[chosenIndex].state = 'wrong';
      const correctIdx = newChoices.findIndex(c => c.french === currentWord.french);
      if (correctIdx !== -1) newChoices[correctIdx].state = 'correct';
      
      setFeedback({ msg: `❌ Non! It is "${currentWord.french}"`, isCorrect: false, show: true });
      speak(currentWord.french);
      
      setTimeout(() => {
        nextQuestion();
      }, 2000);
    }
    
    setChoices(newChoices);
  };

  const nextQuestion = () => {
    if (quizIndex + 1 >= quizWords.length) {
      showResult();
    } else {
      setQuizIndex(prev => prev + 1);
    }
  };

  const showResult = () => {
    setIsFinished(true);
    const score = quizCorrect + (quizChoicesHaveResult() ? 1 : 0); // Need to adjust logic slightly
    // Wait, quizCorrect is updated asynchronously. Use ref or just compute it.
  };

  const quizChoicesHaveResult = () => false;

  useEffect(() => {
    if (isFinished) {
      const pct = quizCorrect / quizWords.length;
      if (pct >= 0.8) {
        launchConfetti(80);
        saveProgressStar(category);
        addScore(50);
      } else if (pct >= 0.5) {
        launchConfetti(30);
        addScore(20);
      }
    }
  }, [isFinished]);

  if (quizWords.length === 0) return null;

  if (isFinished) {
    const pct = quizCorrect / quizWords.length;
    let emoji = '🏆', text = 'Incroyable! Amazing!';
    if (pct < 0.8 && pct >= 0.5) { emoji = '⭐'; text = 'Bien! Well done!'; }
    else if (pct < 0.5) { emoji = '💪'; text = 'Keep practicing!'; }

    return (
      <section className="quiz-section" aria-label="Quiz result">
        <div className="quiz-result">
          <div className="result-emoji">{emoji}</div>
          <div className="result-text">{text}</div>
          <div className="result-score">{quizCorrect} / {quizWords.length} correct</div>
          <button className="play-again-btn" onClick={initQuiz}>Play Again 🔄</button>
        </div>
      </section>
    );
  }

  const currentWord = quizWords[quizIndex];

  return (
    <section className="quiz-section" aria-label="Quiz mode">
      <div className="quiz-progress">
        <div className="quiz-bar-bg">
          <div className="quiz-bar-fill" style={{ width: `${(quizIndex / quizWords.length) * 100}%` }}></div>
        </div>
        <span className="quiz-count">{quizIndex + 1} / {quizWords.length}</span>
      </div>

      <div className="quiz-card">
        <div className="quiz-emoji" aria-hidden="true">
          {currentWord.image ? (
            <img src={currentWord.image} alt={currentWord.english} style={{width:'100%', maxWidth:'140px', height:'auto', borderRadius:'12px', objectFit:'contain'}} />
          ) : (
            currentWord.emoji
          )}
        </div>
        <div className="quiz-question">What is this in French?</div>
        <button 
          className="speak-btn quiz-speak" 
          aria-label="Hear the word"
          onClick={() => speak(currentWord.french)}
        >
          🔊
        </button>
      </div>

      <div className="quiz-choices" role="group" aria-label="Answer choices">
        {choices.map((choice, idx) => (
          <button
            key={idx}
            className={`choice-btn ${choice.state === 'correct' ? 'correct' : ''} ${choice.state === 'wrong' ? 'wrong' : ''}`}
            disabled={quizAnswered}
            onClick={() => handleAnswer(idx, choice)}
          >
            {choice.image ? (
              <><img src={choice.image} alt={choice.english} style={{height:'1.2em', verticalAlign:'middle', borderRadius:'4px'}} /> {choice.french}</>
            ) : (
              <>{choice.emoji} {choice.french}</>
            )}
          </button>
        ))}
      </div>

      {feedback.show && (
        <div className={`quiz-feedback ${feedback.isCorrect ? 'correct-fb' : 'wrong-fb'}`} aria-live="polite">
          {feedback.msg}
        </div>
      )}
    </section>
  );
}
