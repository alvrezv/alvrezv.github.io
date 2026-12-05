// ===== ANIMACIÓN AUTOMÁTICA DEL TELÉFONO EN EL HERO =====
(function () {
  const stage = document.querySelector(".stage");
  if (!stage) return;

  let timer;
  function ciclo() {
    stage.classList.add("activo");
    timer = setTimeout(() => {
      stage.classList.remove("activo");
      timer = setTimeout(ciclo, 1400);
    }, 3400);
  }

  // Inicia apenas entra en pantalla
  setTimeout(ciclo, 500);

  // Si tocas la placa o el celular, repite la demo al instante
  stage.addEventListener("click", () => {
    clearTimeout(timer);
    stage.classList.remove("activo");
    requestAnimationFrame(() => setTimeout(ciclo, 120));
  });
})();
