const confettiCanvas = document.querySelector("#confetti");
const sorpresaSection = document.querySelector("#sorpresa");

let confettiRunning = false;
let confettiTriggered = false;

function launchConfetti() {
  if (!confettiCanvas) return;

  const ctx = confettiCanvas.getContext("2d");
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const particles = [];

  class Particle {
    constructor() {
      this.x = Math.random() * confettiCanvas.width;
      this.y = -10;
      this.width = Math.random() * 10 + 5;
      this.height = Math.random() * 10 + 5;
      this.opacity = Math.random() * 0.5 + 0.5;
      this.fall = Math.random() * 3 + 2;
      this.xWind = Math.random() * 4 - 2;
    }

    update() {
      this.y += this.fall;
      this.x += this.xWind;
      this.opacity -= 0.01;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = Math.random() > 0.5 ? "#00D9FF" : "#B700FF";
      ctx.fillRect(this.x, this.y, this.width, this.height);
      ctx.restore();
    }
  }

  function createConfetti() {
    for (let i = 0; i < 30; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles.forEach((particle, index) => {
      particle.update();
      particle.draw();
      if (particle.opacity <= 0) particles.splice(index, 1);
    });

    if (particles.length > 0) {
      requestAnimationFrame(animate);
    } else {
      confettiRunning = false;
    }
  }

  if (confettiRunning) return;
  confettiRunning = true;
  createConfetti();
  animate();

  let count = 0;
  const interval = setInterval(() => {
    createConfetti();
    count += 1;
    if (count >= 3) clearInterval(interval);
  }, 500);
}

function observeSorpresaSection() {
  if (!sorpresaSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !confettiTriggered) {
          confettiTriggered = true;
          setTimeout(launchConfetti, 400);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(sorpresaSection);
}

window.addEventListener("resize", () => {
  if (!confettiCanvas) return;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});

observeSorpresaSection();
