const timelineMonths = [
  {
    label: "Enero",
    title: "El comienzo",
    text: "Los primeros dias, las primeras salidas y esa sensacion bonita de empezar a descubrirnos.",
    photos: [
      "img/mes1/PXL_20260103_115841524-COLLAGE.webp",
      "img/mes1/PXL_20260104_190341374.webp",
      "img/mes1/PXL_20260117_115444267.webp",
    ],
  },
  {
    label: "Febrero",
    title: "Conocernos un poco mas",
    text: "Momentos que empezaron a sentirse como costumbre bonita.",
    photos: [
      "img/mes2/IMG_20260213_180024.webp",
      "img/mes2/PXL_20260206_214524115.PORTRAIT.webp",
      "img/mes2/PXL_20260214_163026335.PORTRAIT.webp",
    ],
  },
  {
    label: "Marzo",
    title: "Mas momentos juntos",
    text: "Ese punto donde las risas, los detalles y las miradas eran increibles.",
    photos: [
      "img/mes3/IMG_20260321_180548.webp",
      "img/mes3/IMG_20260321_180550.webp",
      "img/mes3/IMG_20260321_180554.webp",
    ],
  },
  {
    label: "Abril",
    title: "Mas recuerdos",
    text: "Dias que guardo con carino porque hicieron que esto se sintiera todavia mas especial.",
    photos: [
      "img/mes4/PXL_20260418_194654848.webp",
      "img/mes4/WhatsApp Image 2026-06-06 at 11.08.07 AM.webp",
    ],
  },
  {
    label: "Mayo",
    title: "Nuestro primer viaje juntos",
    text: "Cinco meses despues, sigo agradeciendo cada momento y todo lo que todavia nos falta vivir.",
    photos: [
      "img/mes5/IMG_20260503_095009.webp",
      "img/mes5/PXL_20260502_125952745.webp",
      "img/mes5/PXL_20260502_140702515.PORTRAIT.webp",
      "img/mes5/PXL_20260502_232907540.webp",
    ],
  },
];

const galleryPhotos = [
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

const galleryCollection = galleryPhotos.map((src, index) => ({
  src,
  alt: `Foto de galeria ${index + 1}`,
}));

const timelineTrack = document.querySelector("#timelineTrack");
const galleryGrid = document.querySelector("#galleryGrid");
const viewer = document.querySelector(".photo-viewer");
const viewerStage = document.querySelector(".photo-viewer__stage");
const viewerImage = document.querySelector(".photo-viewer__image");
const viewerCounter = document.querySelector(".photo-viewer__counter");
const viewerHint = document.querySelector(".photo-viewer__hint");
const viewerClose = document.querySelector(".photo-viewer__close");
const viewerPrev = document.querySelector(".photo-viewer__nav--prev");
const viewerNext = document.querySelector(".photo-viewer__nav--next");

const viewerState = {
  collection: [],
  index: 0,
};

let touchStartX = 0;
let touchStartY = 0;

function updateViewerControls() {
  const total = viewerState.collection.length;
  const hasMany = total > 1;

  if (viewerPrev) viewerPrev.disabled = !hasMany;
  if (viewerNext) viewerNext.disabled = !hasMany;

  if (viewerCounter) {
    viewerCounter.textContent = hasMany
      ? `${viewerState.index + 1} / ${total}`
      : "";
  }

  if (viewerHint) {
    viewerHint.hidden = !hasMany;
  }
}

function showViewerPhoto(direction = 0) {
  const photo = viewerState.collection[viewerState.index];
  if (!photo || !viewerImage) return;

  viewerImage.classList.remove("is-sliding-left", "is-sliding-right");
  void viewerImage.offsetWidth;

  if (direction < 0) viewerImage.classList.add("is-sliding-right");
  if (direction > 0) viewerImage.classList.add("is-sliding-left");

  viewerImage.src = photo.src;
  viewerImage.alt = photo.alt;
  updateViewerControls();
}

function openViewer(collection, index) {
  viewerState.collection = collection;
  viewerState.index = index;
  showViewerPhoto();
  viewer.classList.add("is-open");
  viewer.setAttribute("aria-hidden", "false");
  document.body.classList.add("viewer-open");
}

function closeViewer() {
  viewer.classList.remove("is-open");
  viewer.setAttribute("aria-hidden", "true");
  viewerImage.src = "";
  viewerImage.alt = "";
  viewerState.collection = [];
  viewerState.index = 0;
  document.body.classList.remove("viewer-open");
}

function stepPhoto(step) {
  const total = viewerState.collection.length;
  if (total <= 1) return;

  const direction = step > 0 ? 1 : -1;
  viewerState.index = (viewerState.index + step + total) % total;
  showViewerPhoto(direction);
}

function createPhotoButton(src, alt, className, collection, index) {
  const button = document.createElement("button");
  button.className = className;
  button.type = "button";
  button.addEventListener("click", () => openViewer(collection, index));

  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  image.loading = "lazy";

  button.appendChild(image);
  return button;
}

function renderTimeline() {
  timelineMonths.forEach((month, monthIndex) => {
    const monthCollection = month.photos.map((src, index) => ({
      src,
      alt: `${month.label} - recuerdo ${index + 1}`,
    }));

    const article = document.createElement("article");
    article.className = "timeline-card";
    article.setAttribute("data-aos", "fade-up");
    article.setAttribute("data-aos-duration", "800");
    article.setAttribute("data-aos-delay", `${monthIndex * 100}`);
    article.innerHTML = `
      <div class="timeline-card__copy">
        <span>${month.label}</span>
        <h3>${month.title}</h3>
        <p>${month.text}</p>
      </div>
      <div class="timeline-card__photos"></div>
    `;

    const photoWrap = article.querySelector(".timeline-card__photos");
    month.photos.forEach((photo, index) => {
      photoWrap.appendChild(
        createPhotoButton(
          photo,
          `${month.label} - recuerdo ${index + 1}`,
          "timeline-photo",
          monthCollection,
          index
        )
      );
    });

    timelineTrack.appendChild(article);
  });
}

function renderGallery() {
  galleryPhotos.forEach((photo, index) => {
    const photoButton = createPhotoButton(
      photo,
      `Foto de galeria ${index + 1}`,
      "gallery-photo",
      galleryCollection,
      index
    );
    photoButton.setAttribute("data-aos", "zoom-in");
    photoButton.setAttribute("data-aos-duration", "600");
    photoButton.setAttribute("data-aos-delay", `${Math.min(index % 8, 6) * 60}`);
    photoButton.style.transitionDelay = `${Math.min(index % 8, 6) * 60}ms`;
    galleryGrid.appendChild(photoButton);
  });
}

function animateOnScroll() {
  const animatedElements = document.querySelectorAll(
    ".reveal-section, .timeline-card, .gallery-photo, .carta, .envelope, .sorpresa-content"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  animatedElements.forEach((element) => observer.observe(element));
}

function initViewerGestures() {
  if (!viewerStage) return;

  viewerStage.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
      touchStartY = event.changedTouches[0].clientY;
    },
    { passive: true }
  );

  viewerStage.addEventListener(
    "touchend",
    (event) => {
      const touchEndX = event.changedTouches[0].clientX;
      const touchEndY = event.changedTouches[0].clientY;
      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;

      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;

      if (deltaX < 0) stepPhoto(1);
      else stepPhoto(-1);
    },
    { passive: true }
  );
}

viewerClose?.addEventListener("click", closeViewer);
viewerPrev?.addEventListener("click", (event) => {
  event.stopPropagation();
  stepPhoto(-1);
});
viewerNext?.addEventListener("click", (event) => {
  event.stopPropagation();
  stepPhoto(1);
});

viewer?.addEventListener("click", (event) => {
  if (event.target === viewer) closeViewer();
});

document.addEventListener("keydown", (event) => {
  if (!viewer?.classList.contains("is-open")) return;

  if (event.key === "Escape") closeViewer();
  if (event.key === "ArrowLeft") stepPhoto(-1);
  if (event.key === "ArrowRight") stepPhoto(1);
});

initViewerGestures();
renderTimeline();
renderGallery();
animateOnScroll();

// Preload all assets in the background during the password gate to avoid interruption
function preloadAllAssets() {
  const assets = [];
  timelineMonths.forEach(m => m.photos.forEach(p => assets.push(p)));
  galleryPhotos.forEach(p => assets.push(p));
  
  assets.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", preloadAllAssets);
} else {
  preloadAllAssets();
}
