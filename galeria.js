// Selección de elementos
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const cerrar = document.getElementById("cerrar");
const imagenes = document.querySelectorAll(".galeria-img");

// Abrir modal al hacer clic en una imagen
imagenes.forEach(img => {
  img.addEventListener("click", function () {
    modal.style.display = "flex";
    modalImg.src = this.src;
  });
});

// Cerrar modal al pulsar la X
cerrar.addEventListener("click", function () {
  modal.style.display = "none";
});

// Cerrar modal al hacer clic fuera de la imagen
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

