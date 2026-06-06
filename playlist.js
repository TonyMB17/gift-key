const FADE_SECONDS = 3;
const MAX_VOLUME = 1;

const playlistTracks = [
  {
    title: "Confieso",
    artist: "Humbe",
    src: "sound/playlist/confieso.mp3",
    start: 0,
    end: 53,
  },
  {
    title: "Ojitos Verdes",
    artist: "Alex Ponce, Christopher Velez",
    src: "sound/playlist/ojitos-verdes.mp3",
    start: 0,
    end: 70,
  },
  {
    title: "Distancia",
    artist: "3AM",
    src: "sound/playlist/distancia.mp3",
    start: 10,
    end: 65,
  },
  {
    title: "Adiccion",
    artist: "Tiago PZK",
    src: "sound/playlist/adiccion.mp3",
    start: 19,
    end: 65,
  },
  {
    title: "Angel",
    artist: "Elefante",
    src: "sound/playlist/angel.mp3",
    start: 40,
    end: 113,
  },
  {
    title: "Mi Refe",
    artist: "Beele, Ovy On The Drums",
    src: "sound/playlist/mi-refe.mp3",
    start: 10,
    end: 77,
  },
];

const audio = document.querySelector("#playlistAudio");
const fab = document.querySelector(".music-fab");
const modal = document.querySelector(".playlist-modal");
const trackList = document.querySelector(".playlist-tracks");
const currentText = document.querySelector(".playlist-modal__current");
const toggleButton = document.querySelector('[data-action="toggle"]');
const previousButton = document.querySelector('[data-action="previous"]');
const nextButton = document.querySelector('[data-action="next"]');
const closeButtons = document.querySelectorAll("[data-close-playlist]");

let currentTrackIndex = 0;
let fadeFrame = null;
let isSwitchingTrack = false;

function getCurrentTrack() {
  return playlistTracks[currentTrackIndex];
}

function cancelFade() {
  if (fadeFrame) {
    cancelAnimationFrame(fadeFrame);
    fadeFrame = null;
  }
}

function fadeVolume(from, to, durationMs, onComplete) {
  cancelFade();
  const startedAt = performance.now();

  function step(now) {
    const progress = Math.min((now - startedAt) / durationMs, 1);
    audio.volume = from + (to - from) * progress;

    if (progress < 1) {
      fadeFrame = requestAnimationFrame(step);
      return;
    }

    fadeFrame = null;
    onComplete?.();
  }

  fadeFrame = requestAnimationFrame(step);
}

function updateCurrentTrackText() {
  const track = getCurrentTrack();
  currentText.textContent = `${track.title} - ${track.artist}`;
}

function updateTrackState() {
  document.querySelectorAll(".playlist-track").forEach((button, index) => {
    button.classList.toggle("is-active", index === currentTrackIndex);
    button.setAttribute("aria-pressed", String(index === currentTrackIndex));
  });
  updateCurrentTrackText();
}

function prepareTrackTime(track, waitForMetadata = false) {
  const seekToStart = () => {
    try {
      audio.currentTime = track.start;
    } catch {
      audio.addEventListener("loadedmetadata", seekToStart, { once: true });
    }
  };

  if (!waitForMetadata && audio.readyState >= 1) {
    seekToStart();
    return;
  }

  audio.addEventListener("loadedmetadata", seekToStart, { once: true });
}

function playCurrentTrackWithFade(waitForMetadata = false) {
  const track = getCurrentTrack();
  audio.volume = 0;

  const beginPlayback = () => {
    try {
      audio.currentTime = track.start;
    } catch {
      audio.addEventListener("loadedmetadata", beginPlayback, { once: true });
      return;
    }

    const playPromise = audio.play();
    if (playPromise) {
      playPromise
        .then(() => fadeVolume(0, MAX_VOLUME, FADE_SECONDS * 1000))
        .catch(() => {
          audio.volume = MAX_VOLUME;
        });
    }
  };

  if (!waitForMetadata && audio.readyState >= 1) {
    beginPlayback();
    return;
  }

  audio.addEventListener("loadedmetadata", beginPlayback, { once: true });
  audio.load();
}

function loadTrack(index, shouldPlay = false, useFadeOut = false) {
  const nextIndex = (index + playlistTracks.length) % playlistTracks.length;

  if (useFadeOut && !audio.paused) {
    fadeVolume(audio.volume, 0, FADE_SECONDS * 1000, () => {
      loadTrack(nextIndex, shouldPlay, false);
    });
    return;
  }

  currentTrackIndex = nextIndex;
  const track = getCurrentTrack();
  isSwitchingTrack = false;
  const srcChanged = audio.getAttribute("src") !== track.src;

  if (srcChanged) {
    audio.src = track.src;
  }

  prepareTrackTime(track, srcChanged);
  updateTrackState();

  if (shouldPlay) {
    playCurrentTrackWithFade(srcChanged);
  } else {
    audio.volume = MAX_VOLUME;
  }
}

function transitionToTrack(index) {
  if (isSwitchingTrack) return;
  isSwitchingTrack = true;
  loadTrack(index, true, true);
}

function openPlaylist() {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  fab.setAttribute("aria-expanded", "true");
}

function closePlaylist() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  fab.setAttribute("aria-expanded", "false");
}

function togglePlayback() {
  if (!audio.getAttribute("src")) {
    loadTrack(currentTrackIndex);
  }

  if (audio.paused) {
    playCurrentTrackWithFade();
    return;
  }

  fadeVolume(audio.volume, 0, 900, () => {
    audio.pause();
    audio.volume = MAX_VOLUME;
  });
}

function renderTracks() {
  playlistTracks.forEach((track, index) => {
    const button = document.createElement("button");
    button.className = "playlist-track";
    button.type = "button";
    button.setAttribute("role", "listitem");
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = `
      <span class="playlist-track__number">${index + 1}</span>
      <span class="playlist-track__info">
        <span class="playlist-track__title">${track.title}</span>
        <span class="playlist-track__artist">${track.artist}</span>
      </span>
    `;
    button.addEventListener("click", () => transitionToTrack(index));
    trackList.appendChild(button);
  });
}

function handleSegmentPlayback() {
  if (audio.paused || isSwitchingTrack) return;

  const track = getCurrentTrack();
  const fadeStart = Math.max(track.start, track.end - FADE_SECONDS);

  if (audio.currentTime >= track.end) {
    transitionToTrack(currentTrackIndex + 1);
    return;
  }

  if (audio.currentTime >= fadeStart) {
    const remaining = Math.max(track.end - audio.currentTime, 0);
    audio.volume = Math.min(audio.volume, (remaining / FADE_SECONDS) * MAX_VOLUME);
  }
}

fab.addEventListener("click", openPlaylist);
toggleButton.addEventListener("click", togglePlayback);
previousButton.addEventListener("click", () => transitionToTrack(currentTrackIndex - 1));
nextButton.addEventListener("click", () => transitionToTrack(currentTrackIndex + 1));
closeButtons.forEach((button) => button.addEventListener("click", closePlaylist));

audio.addEventListener("play", () => {
  toggleButton.textContent = "Pausar";
  fab.classList.add("is-playing");
});

audio.addEventListener("pause", () => {
  toggleButton.textContent = "Reproducir";
  fab.classList.remove("is-playing");
});

audio.addEventListener("timeupdate", handleSegmentPlayback);
audio.addEventListener("ended", () => transitionToTrack(currentTrackIndex + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePlaylist();
  }
});

function startPlaylistPlayback() {
  loadTrack(0, true);
}

window.startPlaylistPlayback = startPlaylistPlayback;

renderTracks();
loadTrack(0);
