var lyrics = document.querySelector("#lyrics");

if (lyrics) {
  lyrics.style.display = "none";
}

function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");

  if (!titulo) {
    return;
  }

  titulo.style.animation = "fadeOut 3s ease-in-out forwards";
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000);
}

setTimeout(ocultarTitulo, 216000);
