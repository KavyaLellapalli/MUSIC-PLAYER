const tracks = [
  { title: "Night Drive", artist: "SoundHelix Ensemble", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Low Tide", artist: "SoundHelix Ensemble", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "Afterglow", artist: "SoundHelix Ensemble", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

let current = 0;
let isPlaying = false;

const audio = document.getElementById('audio');
const disc = document.getElementById('disc');
const tonearm = document.getElementById('tonearm');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const titleEl = document.getElementById('track-title');
const artistEl = document.getElementById('track-artist');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const progressFill = document.getElementById('progress-fill');
const progressTrack = document.getElementById('progress-track');
const volumeSlider = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');
const trackCountEl = document.getElementById('track-count');

const iconPlay = '<path d="M8 5v14l11-7z"/>';
const iconPause = '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';

function formatTime(sec){
  if (isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function renderPlaylist(){
  playlistEl.innerHTML = tracks.map((t, i) => `
    <div class="track ${i === current ? 'active' : ''}" data-index="${i}">
      <span class="num">${(i+1).toString().padStart(2,'0')}</span>
      <span class="track-name">${t.title}</span>
      <span class="track-time">${t.artist}</span>
    </div>
  `).join("");

  document.querySelectorAll(".track").forEach(el => {
    el.addEventListener("click", () => {
      loadTrack(parseInt(el.dataset.index));
      playAudio();
    });
  });
}

function loadTrack(index){
  current = (index + tracks.length) % tracks.length;
  const t = tracks[current];
  audio.src = t.src;
  titleEl.textContent = t.title;
  artistEl.textContent = t.artist;
  trackCountEl.textContent = `${(current+1).toString().padStart(2,'0')} / ${tracks.length.toString().padStart(2,'0')}`;
  progressFill.style.width = "0%";
  currentTimeEl.textContent = "0:00";
  renderPlaylist();
}

function playAudio(){
  audio.play();
  isPlaying = true;
  playIcon.innerHTML = iconPause;
  playBtn.setAttribute("aria-label", "Pause");
  disc.classList.add("spinning");
  tonearm.classList.add("playing");
}

function pauseAudio(){
  audio.pause();
  isPlaying = false;
  playIcon.innerHTML = iconPlay;
  playBtn.setAttribute("aria-label", "Play");
  disc.classList.remove("spinning");
  tonearm.classList.remove("playing");
}

playBtn.addEventListener("click", () => {
  isPlaying ? pauseAudio() : playAudio();
});

document.getElementById("next-btn").addEventListener("click", () => {
  loadTrack(current + 1);
  if (isPlaying) playAudio();
});

document.getElementById("prev-btn").addEventListener("click", () => {
  loadTrack(current - 1);
  if (isPlaying) playAudio();
});

audio.addEventListener("timeupdate", () => {
  const pct = (audio.currentTime / audio.duration) * 100 || 0;
  progressFill.style.width = pct + "%";
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("ended", () => {
  loadTrack(current + 1);
  playAudio(); // autoplay next track
});

progressTrack.addEventListener("click", (e) => {
  const rect = progressTrack.getBoundingClientRect();
  const ratio = (e.clientX - rect.left) / rect.width;
  audio.currentTime = ratio * audio.duration;
});

volumeSlider.addEventListener("input", (e) => {
  audio.volume = e.target.value;
});

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && e.target === document.body) {
    e.preventDefault();
    isPlaying ? pauseAudio() : playAudio();
  } else if (e.code === "ArrowRight") {
    document.getElementById("next-btn").click();
  } else if (e.code === "ArrowLeft") {
    document.getElementById("prev-btn").click();
  }
});

// init
audio.volume = volumeSlider.value;
loadTrack(0);
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Vinyl — Music Player</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
<style>
  :root{
    --bg: #12121a;
    --panel: #1b1b26;
    --ink: #f2efe9;
    --muted: #8b8a9a;
    --amber: #e8a33d;
    --teal: #5dc9b8;
    --line: #2c2c3a;
  }

  *{ box-sizing: border-box; }

  body{
    margin:0;
    min-height:100vh;
    display:flex;
    align-items:center;
    justify-content:center;
    background:
      radial-gradient(circle at 20% 10%, #1e1e2c 0%, transparent 45%),
      radial-gradient(circle at 85% 90%, #1a2422 0%, transparent 40%),
      var(--bg);
    font-family:'Space Grotesk', sans-serif;
    color: var(--ink);
    padding: 24px;
  }

  .player{
    width: 380px;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 28px;
    box-shadow: 0 30px 60px -20px rgba(0,0,0,0.6);
  }

  .eyebrow{
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
    display:flex;
    justify-content:space-between;
    margin-bottom: 18px;
  }
  .eyebrow span:last-child{ color: var(--amber); }

  .stage{
    position: relative;
    width: 220px;
    height: 220px;
    margin: 0 auto 22px;
    display:flex;
    align-items:center;
    justify-content:center;
  }

  .disc{
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background:
      repeating-radial-gradient(circle at center, #0c0c12 0px, #0c0c12 2px, #16161f 3px, #16161f 5px);
    border: 1px solid #2c2c3a;
    position: relative;
    animation: spin 6s linear infinite;
    animation-play-state: paused;
    box-shadow: inset 0 0 30px rgba(0,0,0,0.6);
  }
  .disc.spinning{ animation-play-state: running; }

  .disc::after{
    content:'';
    position:absolute;
    top:50%; left:50%;
    width: 64px; height:64px;
    background: linear-gradient(135deg, var(--amber), #c97b1f);
    border-radius:50%;
    transform: translate(-50%,-50%);
    display:flex;
    box-shadow: 0 0 0 4px #12121a;
  }
  .disc::before{
    content:'';
    position:absolute;
    top:50%; left:50%;
    width:10px; height:10px;
    background: var(--bg);
    border-radius:50%;
    transform: translate(-50%,-50%);
    z-index:2;
  }

  .tonearm{
    position:absolute;
    top: -6px;
    right: -6px;
    width: 90px;
    height: 90px;
    transform-origin: 85px 5px;
    transform: rotate(-18deg);
    transition: transform 0.5s ease;
  }
  .tonearm.playing{ transform: rotate(6deg); }
  .tonearm svg{ width:100%; height:100%; }

  @keyframes spin{ to{ transform: rotate(360deg); } }

  .meta{ text-align:center; margin-bottom: 20px; }
  .title{
    font-family:'Fraunces', serif;
    font-weight: 700;
    font-size: 22px;
    line-height:1.2;
    margin: 0 0 4px;
  }
  .artist{
    font-size: 13px;
    color: var(--muted);
    margin:0;
  }

  .progress-row{
    display:flex;
    align-items:center;
    gap:10px;
    font-size: 11px;
    color: var(--muted);
    margin-bottom: 18px;
  }
  .progress-track{
    flex:1;
    height: 4px;
    background: var(--line);
    border-radius: 4px;
    position: relative;
    cursor:pointer;
  }
  .progress-fill{
    position:absolute;
    top:0; left:0; height:100%;
    background: linear-gradient(90deg, var(--teal), var(--amber));
    border-radius: 4px;
    width: 0%;
  }

  .controls{
    display:flex;
    align-items:center;
    justify-content:center;
    gap: 18px;
    margin-bottom: 20px;
  }
  .btn{
    background: none;
    border: none;
    color: var(--ink);
    cursor:pointer;
    display:flex;
    align-items:center;
    justify-content:center;
    padding: 0;
    transition: transform 0.15s ease, color 0.15s ease;
  }
  .btn:hover{ color: var(--amber); transform: translateY(-1px); }
  .btn:focus-visible{ outline: 2px solid var(--teal); outline-offset: 4px; border-radius: 6px; }
  .btn svg{ width: 20px; height:20px; }

  .play-btn{
    width: 54px; height:54px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--amber), #c97b1f);
    color: #1b1b26;
  }
  .play-btn:hover{ color:#1b1b26; }
  .play-btn svg{ width:22px; height:22px; }

  .volume-row{
    display:flex;
    align-items:center;
    gap: 10px;
    margin-bottom: 18px;
  }
  .volume-row svg{ width:16px; height:16px; color: var(--muted); flex-shrink:0; }
  input[type="range"]{
    -webkit-appearance:none;
    appearance:none;
    width:100%;
    height:4px;
    border-radius:4px;
    background: var(--line);
    outline:none;
  }
  input[type="range"]::-webkit-slider-thumb{
    -webkit-appearance:none;
    width:12px; height:12px;
    border-radius:50%;
    background: var(--teal);
    cursor:pointer;
    border: none;
  }
  input[type="range"]::-moz-range-thumb{
    width:12px; height:12px;
    border-radius:50%;
    background: var(--teal);
    cursor:pointer;
    border:none;
  }

  .playlist{
    border-top: 1px solid var(--line);
    padding-top: 14px;
    max-height: 160px;
    overflow-y:auto;
  }
  .track{
    display:flex;
    justify-content:space-between;
    align-items:center;
    padding: 8px 6px;
    border-radius: 8px;
    cursor:pointer;
    font-size: 13px;
    color: var(--muted);
  }
  .track:hover{ background: rgba(255,255,255,0.04); }
  .track.active{ color: var(--ink); background: rgba(232,163,61,0.08); }
  .track .num{ width: 20px; color: inherit; font-family:'Space Grotesk'; font-size:11px; }
  .track-name{ flex:1; padding: 0 8px; }
  .track-time{ font-size: 11px; }

  ::-webkit-scrollbar{ width:6px; }
  ::-webkit-scrollbar-thumb{ background: var(--line); border-radius:6px; }

  @media (prefers-reduced-motion: reduce){
    .disc, .tonearm{ animation: none !important; transition: none !important; }
  }
</style>
</head>
<body>

<div class="player">
  <div class="eyebrow"><span>Now spinning</span><span id="track-count">01 / 03</span></div>

  <div class="stage">
    <div class="disc" id="disc"></div>
    <div class="tonearm" id="tonearm">
      <svg viewBox="0 0 90 90" fill="none">
        <circle cx="85" cy="5" r="6" fill="#5dc9b8"/>
        <line x1="85" y1="5" x2="18" y2="55" stroke="#8b8a9a" stroke-width="3" stroke-linecap="round"/>
        <circle cx="18" cy="55" r="4" fill="#e8a33d"/>
      </svg>
    </div>
  </div>

  <div class="meta">
    <p class="title" id="track-title">Loading…</p>
    <p class="artist" id="track-artist"></p>
  </div>

  <div class="progress-row">
    <span id="current-time">0:00</span>
    <div class="progress-track" id="progress-track">
      <div class="progress-fill" id="progress-fill"></div>
    </div>
    <span id="duration">0:00</span>
  </div>

  <div class="controls">
    <button class="btn" id="prev-btn" aria-label="Previous track">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
    </button>
    <button class="btn play-btn" id="play-btn" aria-label="Play">
      <svg id="play-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
    </button>
    <button class="btn" id="next-btn" aria-label="Next track">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 6h2v12h-2zM6 6l8.5 6L6 18z"/></svg>
    </button>
  </div>

  <div class="volume-row">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 10v4h4l5 5V5L7 10H3zm13.5 2c0-1.77-1-3.29-2.5-4.03v8.05c1.5-.73 2.5-2.25 2.5-4.02z"/></svg>
    <input type="range" id="volume" min="0" max="1" step="0.01" value="0.7" aria-label="Volume">
  </div>

  <div class="playlist" id="playlist"></div>
</div>

<audio id="audio" preload="metadata"></audio>

<script>
  const tracks = [
    { title: "Night Drive", artist: "SoundHelix Ensemble", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { title: "Low Tide", artist: "SoundHelix Ensemble", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { title: "Afterglow", artist: "SoundHelix Ensemble", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
  ];

  let current = 0;
  let isPlaying = false;

  const audio = document.getElementById('audio');
  const disc = document.getElementById('disc');
  const tonearm = document.getElementById('tonearm');
  const playBtn = document.getElementById('play-btn');
  const playIcon = document.getElementById('play-icon');
  const titleEl = document.getElementById('track-title');
  const artistEl = document.getElementById('track-artist');
  const currentTimeEl = document.getElementById('current-time');
  const durationEl = document.getElementById('duration');
  const progressFill = document.getElementById('progress-fill');
  const progressTrack = document.getElementById('progress-track');
  const volumeSlider = document.getElementById('volume');
  const playlistEl = document.getElementById('playlist');
  const trackCountEl = document.getElementById('track-count');

  const iconPlay = '<path d="M8 5v14l11-7z"/>';
  const iconPause = '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';

  function formatTime(sec){
    if (isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  function renderPlaylist(){
    playlistEl.innerHTML = tracks.map((t, i) => `
      <div class="track ${i === current ? 'active' : ''}" data-index="${i}">
        <span class="num">${(i+1).toString().padStart(2,'0')}</span>
        <span class="track-name">${t.title}</span>
        <span class="track-time">${t.artist}</span>
      </div>
    `).join("");

    document.querySelectorAll(".track").forEach(el => {
      el.addEventListener("click", () => {
        loadTrack(parseInt(el.dataset.index));
        playAudio();
      });
    });
  }

  function loadTrack(index){
    current = (index + tracks.length) % tracks.length;
    const t = tracks[current];
    audio.src = t.src;
    titleEl.textContent = t.title;
    artistEl.textContent = t.artist;
    trackCountEl.textContent = `${(current+1).toString().padStart(2,'0')} / ${tracks.length.toString().padStart(2,'0')}`;
    progressFill.style.width = "0%";
    currentTimeEl.textContent = "0:00";
    renderPlaylist();
  }

  function playAudio(){
    audio.play();
    isPlaying = true;
    playIcon.innerHTML = iconPause;
    playBtn.setAttribute("aria-label", "Pause");
    disc.classList.add("spinning");
    tonearm.classList.add("playing");
  }

  function pauseAudio(){
    audio.pause();
    isPlaying = false;
    playIcon.innerHTML = iconPlay;
    playBtn.setAttribute("aria-label", "Play");
    disc.classList.remove("spinning");
    tonearm.classList.remove("playing");
  }

  playBtn.addEventListener("click", () => {
    isPlaying ? pauseAudio() : playAudio();
  });

  document.getElementById("next-btn").addEventListener("click", () => {
    loadTrack(current + 1);
    if (isPlaying) playAudio();
  });

  document.getElementById("prev-btn").addEventListener("click", () => {
    loadTrack(current - 1);
    if (isPlaying) playAudio();
  });

  audio.addEventListener("timeupdate", () => {
    const pct = (audio.currentTime / audio.duration) * 100 || 0;
    progressFill.style.width = pct + "%";
    currentTimeEl.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("ended", () => {
    loadTrack(current + 1);
    playAudio(); // autoplay next track
  });

  progressTrack.addEventListener("click", (e) => {
    const rect = progressTrack.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  });

  volumeSlider.addEventListener("input", (e) => {
    audio.volume = e.target.value;
  });

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && e.target === document.body) {
      e.preventDefault();
      isPlaying ? pauseAudio() : playAudio();
    } else if (e.code === "ArrowRight") {
      document.getElementById("next-btn").click();
    } else if (e.code === "ArrowLeft") {
      document.getElementById("prev-btn").click();
    }
  });

  // init
  audio.volume = volumeSlider.value;
  loadTrack(0);
</script>

</body>
</html>