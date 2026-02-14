let currentPage = 1;
const totalPages = 2;
const music = document.getElementById("music");

function toggleMusic() {
  music.paused ? music.play() : music.pause();
}

function nextPage() {
  if (currentPage < totalPages) {
    document.getElementById(`page${currentPage}`).classList.remove("active");
    currentPage++;
    document.getElementById(`page${currentPage}`).classList.add("active");
  }
}

function prevPage() {
  if (currentPage > 1) {
    document.getElementById(`page${currentPage}`).classList.remove("active");
    currentPage--;
    document.getElementById(`page${currentPage}`).classList.add("active");
  }
}

/* Falling hearts */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💜";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 4 + 4 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 9000);
}
setInterval(createHeart, 260);