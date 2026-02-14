function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');

    // Convert 24-hour to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // if 0, make it 12

    hours = hours.toString().padStart(2, '0');

    const timeString = `${hours}:${minutes}`;

    document.getElementById("time").textContent = timeString;
}

// Update every minute
setInterval(updateClock, 60000);

// Run immediately
updateClock();



const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

let currentSong = 0;
let isPlaying = false;

// Song list
const songs = [
    {
        title: "DAISIES",
        artist: "Justin Bieber",
        src: "song1.mp3",
        cover: "album1.jpg"
    },
    {
        title: "ILYSB",
        artist: "LANY",
        src: "song2.mp3",
        cover: "album2.jpg"
    }
];

// Load song
function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    cover.src = song.cover;
}

// Play song
function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸";
}

// Pause song
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
}

// Next song
function nextSong() {
    currentSong++;
    if (currentSong > songs.length - 1) {
        currentSong = 0;
    }
    loadSong(songs[currentSong]);
    playSong();
}

// Previous song
function prevSong() {
    currentSong--;
    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }
    loadSong(songs[currentSong]);
    playSong();
}

// Button events
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Load first song on start
loadSong(songs[currentSong]);

