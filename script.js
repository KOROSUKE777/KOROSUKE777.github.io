// 1. Typing effect
const phrases = [
  "Information Science student.",
  "C and C++ learner.",
  "Hackathon participant.",
  "Building toward a better world."
];
const typedEl = document.getElementById("typed");
let p = 0, c = 0, deleting = false;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function type() {
  const word = phrases[p];
  typedEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; return setTimeout(type, 70); }
  if (!deleting) { deleting = true; return setTimeout(type, 1500); }
  if (c > 0) { c--; return setTimeout(type, 35); }
  deleting = false;
  p = (p + 1) % phrases.length;
  setTimeout(type, 300);
}
if (reduceMotion) typedEl.textContent = phrases[0]; else type();

// 2. Scroll reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// 3. Glow following the mouse
const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (e) => {
  glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  glow.classList.add("on");
});

// 4. Countdown to StarForge '26 (12 Dec 2026, IST)
const target = new Date("2026-12-12T00:00:00+05:30");
const countdownEl = document.getElementById("countdown");
function tick() {
  const diff = target - new Date();
  if (diff <= 0) {
    const over = new Date("2026-12-14T00:00:00+05:30") - new Date() <= 0;
    countdownEl.textContent = over ? "StarForge ’26 is done" : "StarForge ’26 is happening now";
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  countdownEl.textContent = `${d}d ${h}h ${m}m ${s}s to StarForge ’26`;
  setTimeout(tick, 1000);
}
tick();

// 5. Copy email
const copyBtn = document.getElementById("copy-btn");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("calledfromvoid@gmail.com");
    copyBtn.textContent = "Copied";
  } catch (err) {
    copyBtn.textContent = "Copy failed";
  }
  setTimeout(() => (copyBtn.textContent = "Copy email"), 1800);
});

// 6. Background music (browsers block autoplay, so the visitor presses play)
const audio = document.getElementById("bg-audio");
const musicBtn = document.getElementById("music-btn");
audio.volume = 0.4;
audio.addEventListener("loadedmetadata", () => { musicBtn.hidden = false; });
audio.addEventListener("error", () => { musicBtn.hidden = true; });
audio.load();
musicBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().then(() => {
      musicBtn.textContent = "Pause music";
      musicBtn.setAttribute("aria-pressed", "true");
    }).catch(() => {});
  } else {
    audio.pause();
    musicBtn.textContent = "Play music";
    musicBtn.setAttribute("aria-pressed", "false");
  }
});
