/* Modo noche de Toki: Claro · Noche · Auto (sigue al sistema; es lo predeterminado).
   Va en <head> sin defer, después de los estilos, para aplicar el tema antes de pintar.
   Cualquier <div data-tema-sel></div> se vuelve el selector. Se recuerda en localStorage ("toki:tema").
   Las imágenes con data-logo-noche cambian a esa versión del logo de noche. */
(function () {
  var K = 'toki:tema', R = document.documentElement, M = matchMedia('(prefers-color-scheme: dark)');
  function leer() { try { var t = localStorage.getItem(K); return t === 'claro' || t === 'oscuro' ? t : 'sistema'; } catch (e) { return 'sistema'; } }
  function aplicar(t) {
    var o = t === 'oscuro' || (t === 'sistema' && M.matches);
    R.setAttribute('data-theme', o ? 'dark' : 'light');
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) { if (!m.dataset.claro) m.dataset.claro = m.content; m.content = o ? '#111A24' : m.dataset.claro; }
    var im = document.querySelectorAll('img[data-logo-noche]');
    for (var j = 0; j < im.length; j++) {
      if (!im[j].dataset.logoDia) im[j].dataset.logoDia = im[j].getAttribute('src');
      im[j].setAttribute('src', o ? im[j].dataset.logoNoche : im[j].dataset.logoDia);
    }
    var b = document.querySelectorAll('[data-tema-op]');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-checked', String(b[i].getAttribute('data-tema-op') === t));
  }
  function elegir(t) {
    try { localStorage.setItem(K, t); } catch (e) {}
    // Pintura que escurre de arriba hacia abajo (View Transitions). Sin soporte o con movimiento reducido: al instante.
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      R.classList.add('vt-tema');   // la pintura cubre todo; la barra y el logo no se animan aparte
      var vt = document.startViewTransition(function () { aplicar(t); });
      var fin = function () { R.classList.remove('vt-tema'); };
      vt.finished.then(fin, fin);
    } else aplicar(t);
  }
  var IC = {
    claro: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>',
    oscuro: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/></svg>',
    sistema: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>'
  };
  var NOM = { claro: 'Claro', oscuro: 'Noche', sistema: 'Auto (como el sistema)' };
  function montar() {
    var s = document.querySelectorAll('[data-tema-sel]');
    for (var i = 0; i < s.length; i++) {
      s[i].classList.add('tema-sel');
      s[i].setAttribute('role', 'radiogroup'); s[i].setAttribute('aria-label', 'Tema');
      s[i].innerHTML = ['claro', 'oscuro', 'sistema'].map(function (t) {
        return '<button type="button" role="radio" aria-checked="false" data-tema-op="' + t + '" aria-label="' + NOM[t] + '" title="' + NOM[t] + '">' + IC[t] + '</button>';
      }).join('');
    }
    aplicar(leer());
  }
  aplicar(leer());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-tema-op]'); if (b) elegir(b.getAttribute('data-tema-op')); });
  M.addEventListener('change', function () { if (leer() === 'sistema') aplicar('sistema'); });
  addEventListener('storage', function (e) { if (e.key === K) aplicar(leer()); });
})();
