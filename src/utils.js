export function speak(text, lang = 'fr-FR') {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = lang;
  utt.rate = 0.85;
  utt.pitch = 1.1;
  window.speechSynthesis.speak(utt);
}

const CONFETTI_COLORS = ['#FF6B6B', '#FBBF24', '#34D399', '#60A5FA', '#A78BFA', '#F472B6', '#FFF'];

export function launchConfetti(count = 60) {
  const container = document.getElementById('confetti-container');
  if (!container) return;
  
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.cssText = `
        left: ${Math.random() * 100}%;
        background: ${CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]};
        width: ${6 + Math.random() * 10}px;
        height: ${6 + Math.random() * 10}px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        animation-duration: ${1.5 + Math.random() * 1.5}s;
        animation-delay: ${Math.random() * 0.5}s;
      `;
      container.appendChild(el);
      setTimeout(() => el.remove(), 3000);
    }, i * 20);
  }
}
