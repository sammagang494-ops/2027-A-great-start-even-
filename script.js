@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Poppins:wght@300;400;500;600&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Poppins', sans-serif;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  color: #fff;
  overflow-x: hidden;
  position: relative;

  /* Make sure your image is named bg.jpg inside the same folder */
  background: url('bg.jpg') no-repeat center center / cover fixed;
}

.bg-overlay {
  position: fixed;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(10, 6, 24, 0.58) 0%,
    rgba(10, 6, 24, 0.72) 100%
  );
  z-index: 0;
}

canvas#fireworks {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}

.container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 460px;
  text-align: center;
}

.card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 224, 150, 0.32);
  border-radius: 26px;
  padding: 36px 26px;
  box-shadow: 0 22px 60px rgba(0, 0, 0, 0.5);
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.pill {
  display: inline-block;
  font-size: 0.76rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #ffe08a;
  background: rgba(255, 224, 138, 0.14);
  border: 1px solid rgba(255, 224, 138, 0.38);
  padding: 6px 16px;
  border-radius: 999px;
  margin-bottom: 18px;
}

.intro-card h1,
.main-heading {
  font-family: 'Great Vibes', cursive;
  font-size: 3rem;
  line-height: 1.2;
  color: #ffe8b3;
  text-shadow: 0 3px 14px rgba(0, 0, 0, 0.65);
  margin-bottom: 14px;
}

.subtitle {
  font-size: 0.95rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 18px;
}

/* Tap-to-play Music Sub-heading */
.music-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(255, 224, 138, 0.14);
  border: 1px dashed rgba(255, 224, 138, 0.55);
  color: #ffe8b3;
  font-family: 'Poppins', sans-serif;
  font-size: 0.85rem;
  padding: 9px 18px;
  border-radius: 999px;
  cursor: pointer;
  margin-bottom: 22px;
  transition: background 0.25s ease, transform 0.2s ease, border-style 0.2s ease;
}

.music-toggle:hover {
  background: rgba(255, 224, 138, 0.25);
  transform: translateY(-1px);
}

.music-toggle.playing {
  background: rgba(255, 95, 138, 0.28);
  border: 1px solid rgba(255, 150, 180, 0.75);
  color: #fff;
}

.small-toggle {
  margin-top: 2px;
  margin-bottom: 6px;
}

.message-card {
  display: none;
  animation: fadeUp 0.8s ease forwards;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(26px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.quote-box {
  font-size: 1rem;
  line-height: 1.8;
  font-weight: 300;
  color: #fff;
  font-style: italic;
  white-space: pre-line;
  padding: 16px 14px;
  margin: 16px 0 18px;
  border-left: 3px solid #ffd97d;
  border-right: 3px solid #ffd97d;
  background: rgba(0, 0, 0, 0.22);
  border-radius: 12px;
}

.closing-line {
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 22px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 600;
  padding: 14px 32px;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.primary-btn {
  width: 100%;
  background: linear-gradient(135deg, #ff5f8a, #ffb347);
  color: #fff;
  box-shadow: 0 8px 25px rgba(255, 95, 138, 0.45);
}

.call-btn {
  width: 100%;
  background: linear-gradient(135deg, #ff4d79, #ff8f70);
  color: #fff;
  box-shadow: 0 10px 28px rgba(255, 77, 121, 0.5);
}

.btn:hover {
  transform: translateY(-2px) scale(1.02);
}

.signature {
  margin-top: 18px;
  font-size: 0.85rem;
  color: #ffe08a;
  letter-spacing: 0.5px;
}
