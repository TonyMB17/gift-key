const GIFT_OPENED_KEY = "flores-regalo-opened";
let experienceReady = false;

function isGiftOpened() {
  return sessionStorage.getItem(GIFT_OPENED_KEY) === "true";
}

function setGiftOpened() {
  sessionStorage.setItem(GIFT_OPENED_KEY, "true");
}

function unlockGift({ scroll = false, target = "#flores" } = {}) {
  const giftExperience = document.querySelector("#gift-experience");
  const welcome = document.querySelector("#welcome");
  const scrollHint = document.querySelector(".scroll-hint");

  document.documentElement.classList.remove("welcome-locked");
  document.documentElement.classList.add("gift-opened");
  document.body.classList.remove("welcome-locked");
  document.body.classList.add("gift-opened");

  if (giftExperience) {
    giftExperience.hidden = false;
    giftExperience.setAttribute("aria-hidden", "false");
  }

  if (welcome) {
    welcome.classList.add("welcome-hero--opened");

    if (scroll && target === "#flores") {
      // Fade out welcome and then hide it
      welcome.classList.add("welcome-hero--transitioning");
      setTimeout(() => {
        welcome.style.display = "none";
        welcome.classList.remove("welcome-hero--transitioning");
        window.scrollTo(0, 0);
      }, 600);
    } else {
      // Hide instantly on reload/direct links
      welcome.style.display = "none";
    }
  }

  if (scrollHint) {
    scrollHint.hidden = true;
  }

  setGiftOpened();

  if (window.AOS) {
    AOS.refresh();
  }

  if (scroll && target !== "#flores") {
    const destination = document.querySelector(target);
    if (destination) {
      window.setTimeout(() => {
        destination.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }
}

function scrollToHash(hash) {
  if (!hash || hash === "#welcome") return;
  unlockGift({ scroll: true, target: hash });
}

function initGiftButton() {
  const openBtn = document.querySelector("#open-gift-btn");

  openBtn?.addEventListener("click", () => {
    unlockGift({ scroll: true, target: "#flores" });
  });
}

// Navigation links listener removed since navigation bar is removed.

function initExperience() {
  const siteContent = document.querySelector("#site-content");
  const giftExperience = document.querySelector("#gift-experience");

  if (!isAuthenticated() || !siteContent) return;

  siteContent.hidden = false;

  const hash = location.hash;

  if (isGiftOpened()) {
    unlockGift({ scroll: false });
    if (hash) {
      window.setTimeout(() => scrollToHash(hash), 300);
    }
  } else if (hash && hash !== "#welcome") {
    unlockGift({ scroll: true, target: hash });
  } else {
    document.documentElement.classList.add("welcome-locked");
    document.body.classList.add("welcome-locked");
    if (giftExperience) {
      giftExperience.hidden = true;
      giftExperience.setAttribute("aria-hidden", "true");
    }
  }

  if (!experienceReady) {
    initGiftButton();
    experienceReady = true;
  }
}

document.addEventListener("DOMContentLoaded", initExperience);
