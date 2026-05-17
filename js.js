const canvas = document.getElementById('main-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// =====================
// DATA MOUSE
// =====================
const mouse = {x: window.innerWidth / 2, y: window.innerHeight / 2};
window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// =====================
// WAVY FLAG
// =====================
let flagWidth, flagHeight;
function setFlagDimensions() {
    flagWidth = canvas.width * 0.6;
    flagHeight = flagWidth * 2/3; 
}
setFlagDimensions();

function drawWavyFlag() {
    const waveAmplitude = 15; // tinggi gelombang
    const waveLength = 100; // panjang gelombang
    const waveSpeed = Date.now() / 500; // kecepatan gelombang

    const startX = (canvas.width - flagWidth) / 2;
    const startY = (canvas.height - flagHeight) / 2;

    for (let y = 0; y < flagHeight; y++) {
        const offset = Math.sin((y / waveLength) + waveSpeed) * waveAmplitude;
        ctx.fillStyle = y < flagHeight / 2 ? '#ff0000' : '#ffffff';
        ctx.fillRect(startX + offset, startY + y, flagWidth, 1);
    }
}

// =====================
// FIREWORKS
// =====================
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.radius = 2;
        this.color = color;
        this.speedX = (Math.random() - 0.5) * 5;
        this.speedY = (Math.random() - 0.5) * 5;
        this.alpha = 1;
        this.decay = 0.01 + Math.random() * 0.02;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= this.decay;
    }
    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

let particles = [];
function createFirework(x, y) {
    const colors = ['#ff0000', '#ffffff', '#ffff00'];
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle(x, y, colors[Math.floor(Math.random() * colors.length)]));
    }
}

function handleFireworks() {
    particles.forEach((p, i) => {
        p.update();
        p.draw();
        if (p.alpha <= 0) particles.splice(i, 1);
    });
}

// Auto fireworks
setInterval(() => {
    createFirework(Math.random() * canvas.width, Math.random() * canvas.height * 0.5);
}, 1000);

// Click fireworks
window.addEventListener('click', e => {
    createFirework(e.clientX, e.clientY);
});

// =====================
// MOUSE TRACER
// =====================
let tracerParticles = [];
function drawMouseTracer() {
    tracerParticles.push(new Particle(mouse.x, mouse.y, '#00ffff'));
    tracerParticles.forEach((p, i) => {
        p.update();
        p.draw();
        if (p.alpha <= 0) tracerParticles.splice(i, 1);
    });
}

// =====================
// ANIMATE
// =====================
function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawWavyFlag();
    handleFireworks();
    drawMouseTracer();
}
animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    setFlagDimensions();
});

// =====================
// ADUIO + TULISAN
// =====================
const playBtn = document.getElementById('play');
const song = document.getElementById('audio');
const songTitle = document.getElementById('tulisan');

const lyrics = [
  { time: 0, text: "..." },
  { time: 4, text: "Indonesia tanah airku" },
  { time: 9, text: "Tanah tumpah darahku" },
  { time: 14, text: "Di sanalah aku berdiri" },
  { time: 19, text: "Jadi pandu ibuku" },
  { time: 24, text: "Indonesia kebangsaanku" },
  { time: 29, text: "Bangsa dan tanah airku" },
  { time: 34, text: "Marilah kita berseru" },
  { time: 39, text: "Indonesia bersatu" },
  { time: 44, text: "Hiduplah tanahku" },
  { time: 47, text: "Hiduplah negeriku" },
  { time: 49, text: "Bangsaku rakyatku semuanya" },
  { time: 54, text: "Bangunlah jiwanya" },
  { time: 57, text: "Bangunlah badannya" },
  { time: 59, text: "Untuk Indonesia Raya" },
  { time: 64, text: "Indonesia Raya, merdeka! merdeka!" },
  { time: 69, text: "Tanahku, negeriku yang kucinta" },
  { time: 74, text: "Indonesia Raya, merdeka! merdeka!" },
  { time: 79, text: "Hiduplah Indonesia Raya" },
  { time: 84, text: "Indonesia Raya, merdeka! merdeka!" },
  { time: 88, text: "Tanahku, negeriku yang kucinta" },
  { time: 93, text: "Indonesia Raya, merdeka! merdeka!" },
  { time: 98, text: "Hiduplah Indonesia Raya" }
];

function updateLyric() {
  const t = song.currentTime;
  let line = "";
  for (let i = lyrics.length - 1; i >= 0; i--) {
    if (t >= lyrics[i].time) { line = lyrics[i].text; break; }
  }
  if (line) {
    songTitle.textContent = line;
    songTitle.classList.add("visible");
    songTitle.classList.remove("hidden");
  }
}

playBtn.addEventListener('click', () => {
  if (song.paused) {
    song.play();
    playBtn.textContent = "⏸ Pause";
    updateLyric(); 
  } else {
    song.pause();
    playBtn.textContent = "▶ Lanjutkan";
  }
});

song.addEventListener('timeupdate', updateLyric);
song.addEventListener('ended', () => {
  playBtn.textContent = "🎵 Putar Musik Lagi?";
});
