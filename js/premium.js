/* Toki · capa premium de movimiento (ver css/premium.css).
   - tokiVT(cambio, clase): corre un cambio de la página con View Transitions si el navegador lo permite
     y el usuario no pidió menos movimiento; si no, aplica el cambio al instante. Devuelve una promesa.
   - Sombra de la cabecera al bajar: un solo cambio de clase, sin trabajo por cada píxel de scroll. */
(function () {
  var R = document.documentElement;
  // SOLO VISTA PREVIA (se quita antes de publicar): ?lento pone las animaciones en cámara lenta para grabarlas
  try { if (/[?&]lento\b/.test(location.search)) sessionStorage.setItem("toki:lento", "1"); if (sessionStorage.getItem("toki:lento")) R.classList.add("lento"); } catch (e) {}
  var menos = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  window.tokiVT = function (cambio, clase) {
    if (!document.startViewTransition || menos.matches || document.hidden) {
      cambio();
      return Promise.resolve();
    }
    if (clase) R.classList.add(clase);
    var vt;
    try { vt = document.startViewTransition(cambio); } catch (e) { if (clase) R.classList.remove(clase); cambio(); return Promise.resolve(); }
    var fin = function () { if (clase) R.classList.remove(clase); };
    return vt.finished.then(fin, fin);   // se resuelve al terminar la animación (o si el navegador la salta)
  };

  // Sin View Transitions, la vista ampliada del catálogo entra con una animación sencilla
  if (!document.startViewTransition) R.classList.add("sin-vt");

  var nav = document.querySelector(".nav");
  if (!nav) return;
  var abajo = false, pendiente = false;
  var revisar = function () {
    pendiente = false;
    var b = (window.scrollY || R.scrollTop) > 8;
    if (b !== abajo) { abajo = b; nav.classList.toggle("nav--abajo", b); }
  };
  addEventListener("scroll", function () { if (!pendiente) { pendiente = true; requestAnimationFrame(revisar); } }, { passive: true });
  revisar();
})();
