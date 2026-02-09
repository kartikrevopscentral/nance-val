const card = document.getElementById("card");
const message = document.getElementById("message");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const actions = document.getElementById("actions");
const celebration = document.getElementById("celebration");
const heartsContainer = document.querySelector(".hearts");
const confettiCanvas = document.getElementById("confetti");

const noMessages = [
  "Are you sure? I brought extra chocolate.",
  "Not even a tiny yes? 🥺",
  "Okay, but my heart is doing puppy eyes.",
  "I'll keep asking until you smile.",
  "Nancy, say yes and I'll plan the cutest date ever!"
];

let noClickCount = 0;
let confettiAnimationId;

const resizeCanvas = () => {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
};

const createFloatingHearts = (count = 16) => {
  heartsContainer.innerHTML = "";
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.classList.add("heart");
    const size = Math.random() * 10 + 10;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${Math.random() * 8 + 6}s`;
    heart.style.animationDelay = `${Math.random() * 6}s`;
    heart.style.opacity = `${Math.random() * 0.5 + 0.3}`;
    heartsContainer.appendChild(heart);
  }
};

const moveNoButton = () => {
  const bounds = actions.getBoundingClientRect();
  const buttonBounds = noBtn.getBoundingClientRect();
  const maxX = bounds.width - buttonBounds.width;
  const maxY = bounds.height - buttonBounds.height;
  const randomX = Math.random() * Math.max(maxX, 0);
  const randomY = Math.random() * Math.max(maxY, 0);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
  noBtn.classList.add("shrink");

  setTimeout(() => noBtn.classList.remove("shrink"), 200);
};

const updateMessage = () => {
  const nextMessage = noMessages[noClickCount % noMessages.length];
  message.textContent = nextMessage;
};

const startConfetti = () => {
  const ctx = confettiCanvas.getContext("2d");
  const pieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height - confettiCanvas.height,
    size: Math.random() * 6 + 4,
    color: `hsl(${Math.random() * 360}, 80%, 70%)`,
    speed: Math.random() * 2 + 2,
    tilt: Math.random() * 10,
    tiltSpeed: Math.random() * 0.1 + 0.05
  }));

  const render = () => {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    pieces.forEach((piece) => {
      piece.y += piece.speed;
      piece.tilt += piece.tiltSpeed;
      if (piece.y > confettiCanvas.height + 20) {
        piece.y = -20;
      }
      ctx.fillStyle = piece.color;
      ctx.beginPath();
      ctx.ellipse(piece.x, piece.y, piece.size, piece.size * 0.6, piece.tilt, 0, Math.PI * 2);
      ctx.fill();
    });
    confettiAnimationId = requestAnimationFrame(render);
  };

  render();
  setTimeout(() => cancelAnimationFrame(confettiAnimationId), 2500);
};

const celebrateYes = () => {
  card.classList.add("active");
  message.textContent = "Yes! Nancy, you just made me the happiest person today.";
  celebration.classList.add("show");
  celebration.setAttribute("aria-hidden", "false");
  startConfetti();
};

noBtn.addEventListener("click", () => {
  noClickCount += 1;
  card.classList.add("active");
  updateMessage();
  moveNoButton();
});

yesBtn.addEventListener("click", () => {
  celebrateYes();
  yesBtn.disabled = true;
  noBtn.disabled = true;
});

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
createFloatingHearts();
