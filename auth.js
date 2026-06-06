const AUTH_KEY = "flores-regalo-auth";
const VALID_ANSWER = "23122025";
const AUTH_PRELOAD_TIMEOUT = 4500;

const PRELOAD_ASSETS = [
  "img/mes5/PXL_20260502_140702515.PORTRAIT.webp",
  "img/mes1/PXL_20260103_115841524-COLLAGE.webp",
  "img/mes1/PXL_20260104_190341374.webp",
  "img/mes1/PXL_20260117_115444267.webp",
  "img/mes2/IMG_20260213_180024.webp",
  "img/mes2/PXL_20260206_214524115.PORTRAIT.webp",
  "img/mes2/PXL_20260214_163026335.PORTRAIT.webp",
  "img/mes3/IMG_20260321_180548.webp",
  "img/mes3/IMG_20260321_180550.webp",
  "img/mes3/IMG_20260321_180554.webp",
  "img/mes4/PXL_20260418_194654848.webp",
  "img/mes4/WhatsApp Image 2026-06-06 at 11.08.07 AM.webp",
  "img/mes5/IMG_20260503_095009.webp",
  "img/mes5/PXL_20260502_125952745.webp",
  "img/mes5/PXL_20260502_140702515.PORTRAIT.webp",
  "img/mes5/PXL_20260502_232907540.webp",
  "img/Galeria/IMG_20260502_140609.webp",
  "img/Galeria/MVIMG_20260213_144942.webp",
  "img/Galeria/MVIMG_20260502_132203.webp",
  "img/Galeria/PXL_20260117_140519007.webp",
  "img/Galeria/PXL_20260117_142943830.webp",
  "img/Galeria/PXL_20260206_212811136.webp",
  "img/Galeria/PXL_20260214_150054871.webp",
  "img/Galeria/PXL_20260214_151853436.webp",
  "img/Galeria/PXL_20260214_151901279.webp",
  "img/Galeria/PXL_20260214_154417771.PORTRAIT.webp",
  "img/Galeria/PXL_20260214_163036455.PORTRAIT (1).webp",
  "img/Galeria/PXL_20260214_163036455.PORTRAIT.webp",
  "img/Galeria/PXL_20260502_104308513.webp",
  "img/Galeria/PXL_20260502_121952308.webp",
  "img/Galeria/PXL_20260502_125655356.webp",
  "img/Galeria/PXL_20260502_140650652.PORTRAIT.webp",
  "img/Galeria/PXL_20260502_140702515.PORTRAIT.webp",
  "img/Galeria/PXL_20260502_140719910.PORTRAIT.webp",
  "img/Galeria/PXL_20260502_232356443.webp",
  "img/Galeria/PXL_20260503_125537450.webp",
  "img/Galeria/PXL_20260503_125744530.webp",
  "img/Galeria/PXL_20260503_125756299.webp",
];

let preloadPromise;

function normalizeDateInput(value) {
  const digits = String(value).trim().replace(/\D/g, "");

  if (digits.length === 6) {
    return `${digits.slice(0, 4)}20${digits.slice(4)}`;
  }

  return digits;
}

function isAuthenticated() {
  return sessionStorage.getItem(AUTH_KEY) === "true";
}

function setAuthenticated() {
  sessionStorage.setItem(AUTH_KEY, "true");
}

function checkAnswer(value) {
  return normalizeDateInput(value) === VALID_ANSWER;
}

function preloadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = resolve;
    image.src = src;
  });
}

function preloadGiftAssets() {
  if (!preloadPromise) {
    const uniqueAssets = [...new Set(PRELOAD_ASSETS)];
    const timeout = new Promise((resolve) => {
      window.setTimeout(resolve, AUTH_PRELOAD_TIMEOUT);
    });
    preloadPromise = Promise.race([
      Promise.all(uniqueAssets.map(preloadImage)),
      timeout,
    ]);
  }

  return preloadPromise;
}

(function enforceAuth() {
  if (document.documentElement.dataset.requireAuth !== "true") return;
  if (!isAuthenticated()) {
    location.replace("index.html");
  }
})();

async function showWelcome(playMusic = false) {
  const gate = document.querySelector("#auth-gate");
  const siteContent = document.querySelector("#site-content");

  await preloadGiftAssets();

  if (gate) {
    gate.hidden = true;
    gate.classList.add("auth-gate--hidden");
  }

  if (siteContent) {
    siteContent.hidden = false;
  }

  document.body.classList.remove("auth-active");

  if (window.AOS) {
    AOS.init({ once: true, offset: 80 });
  }

  if (playMusic && typeof startPlaylistPlayback === "function") {
    startPlaylistPlayback();
  }

  if (typeof initExperience === "function") {
    initExperience();
  }
}

function initAuthGate() {
  const gate = document.querySelector("#auth-gate");
  const siteContent = document.querySelector("#site-content");

  if (!gate) return;

  if (isAuthenticated()) {
    showWelcome();
    return;
  }

  preloadGiftAssets();
  gate.hidden = false;
  gate.classList.remove("auth-gate--hidden");
  document.body.classList.add("auth-active");
  if (siteContent) siteContent.hidden = true;

  const form = gate.querySelector(".auth-form");
  const input = gate.querySelector("#auth-answer");
  const error = gate.querySelector(".auth-error");

  if (!form || !input || !error) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    error.hidden = true;
    input.classList.remove("auth-input--error");

    if (checkAnswer(input.value)) {
      setAuthenticated();
      showWelcome(true);
      return;
    }

    error.hidden = false;
    input.classList.add("auth-input--error");
    input.focus();
  });
}

document.addEventListener("DOMContentLoaded", initAuthGate);
