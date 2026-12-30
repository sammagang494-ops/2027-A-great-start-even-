// =========================================================================
// EDIT YOUR TEXT & PHONE NUMBER HERE (ONLY CHANGE TEXT INSIDE THE QUOTES)
// =========================================================================
const CONFIG = {
  topTag: "For You Only",                          // <<< EDIT HERE: Small top label
  introHeading: "Happy New Year Madam",            // <<< EDIT HERE: Opening screen title
  mainHeading: "Happy New Year Madam",             // <<< EDIT HERE: Main heading over bg.jpg

  // <<< EDIT HERE: Your New Year quote (\n adds a new line)
  quote: `"A new year is the best reason to start something new.\n\nThis year, I don’t just want to wish you happiness from afar—I really want to know you better, talk more, laugh more, and make some genuine memories together."`,

  closingLine: "If this made you smile even a little, let's start the year with a quick call ✨", // <<< EDIT HERE
  phoneNumber: "+917001224848",                    // <<< EDIT HERE: Replace XXXXXXXXXX with your 10-digit number
  signature: "— Waiting for your call 💫"          // <<< EDIT HERE
};

// Load text into the page
document.getElementById("topTag").textContent = CONFIG.topTag;
document.getElementById("introHeading").textContent = CONFIG.introHeading;
document.getElementById("mainHeading").textContent = CONFIG.mainHeading;
document.getElementById("quoteText").textContent = CONFIG.quote;
document.getElementById("closingLine").textContent = CONFIG.closingLine;
document.getElementById("callBtn").href = "tel:" + CONFIG.phoneNumber;
document.getElementById("signature").textContent = CONFIG.signature;

// Open Note Animation
const openBtn = document.getElementById("openBtn");
const introCard = document.getElementById("introCard");
const messageCard = document.getElementById("messageCard");

openBtn.addEventListener("click", () => {
  introCard.style.opacity = "0";
  introCard.style.transform = "scale(0.94)";
  setTimeout(() => {
    introCard.style.display = "none";
    messageCard.style.display = "block";
    burstFirework(window.innerWidth / 2, window.innerHeight * 0.28);
  }, 450);
});

// Subtle Fireworks Effect over bg.jpg
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

const colors = ["#ffd97d", "#ff5f8a", "#ffffff", "#ffb347", "#ff85a2"];

function burstFirework(x, y) {
  const count = 38;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = Math.random() * 3.2 + 1.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 2.4 + 1
    });
  }
}

setInterval(() => {
  const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
  const y = Math.random() * canvas.height * 0.45 + canvas.height * 0.08;
  burstFirework(x, y);
}, 2000);

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, idx) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.03;
    p.alpha -= 0.016;
    if (p.alpha <= 0) {
      particles.splice(idx, 1);
      return;
    }
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
animate();