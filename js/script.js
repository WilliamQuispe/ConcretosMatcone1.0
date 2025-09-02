function mostrarSeccion(id) {
  const secciones = document.querySelectorAll('.seccion');
  secciones.forEach(sec => sec.classList.add('d-none'));
  document.getElementById(id).classList.remove('d-none');
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".zoomable").forEach(img => {
    img.addEventListener("click", () => {
      const overlay = document.createElement("div");
      overlay.id = "zoom-overlay";
      overlay.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
      document.body.appendChild(overlay);

      overlay.addEventListener("click", () => {
        overlay.remove();
      });
    });
  });
});

const modal = new bootstrap.Modal(document.getElementById('modalEmbolsados'), {
  backdrop: true,
  keyboard: true
});
