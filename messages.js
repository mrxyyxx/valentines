document.addEventListener("mousemove", e => {
  const star = document.createElement("div");
  star.className = "star";
  star.style.left = e.clientX + "px";
  star.style.top = e.clientY + "px";
  document.body.appendChild(star);

  setTimeout(() => star.remove(), 800);
});

/* ✉️ open envelope */
const envelope = document.getElementById("envelope");
const envelopeScreen = document.getElementById("envelope-screen");
const paperSite = document.getElementById("paper-site");

envelope.addEventListener("click", () => {
  envelopeScreen.style.display = "none";
  paperSite.style.display = "block";
  window.scrollTo(0, 0);
});

/* 🎵 music toggle */
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");
let playing = false;

btn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    btn.textContent = "❚❚";
  } else {
    music.pause();
    btn.textContent = "♫";
  }
  playing = !playing;
});
