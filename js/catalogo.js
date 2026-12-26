/* ============================================================
   CATÁLOGO DE STICKERS TOKI
   - PALETAS: colores para adaptar cualquier diseño a cada negocio.
     Cada paleta tiene 4 tonos: oscuro, medio, claro y fondo.
     (El blanco es común a todas.) El tono "medio" debe llevar texto
     blanco legible: contraste de 4.5:1 o más.
   - DISENOS: los 30 diseños del catálogo, por uso, y su versión con QR (código + "Q").
   Se usa en catalogo.html (catálogo completo) y en index.html
   (muestra: cualquier elemento con data-sticker y data-paleta).
   ============================================================ */
(function () {
  var PALETAS = [
    { id: "toki", nombre: "Toki", para: "Uso general", d: "#2F4156", m: "#567C8D", l: "#C8D9E6", g: "#F5EFEB" },
    { id: "cafe", nombre: "Café", para: "Cafeterías y panaderías", d: "#3B2A22", m: "#8A5A3C", l: "#E8D5C0", g: "#F7F1EA" },
    { id: "terracota", nombre: "Terracota", para: "Restaurantes y cocina mexicana", d: "#5A2A1E", m: "#B5523B", l: "#F2C9B4", g: "#FBF3EE" },
    { id: "bosque", nombre: "Bosque", para: "Salud, orgánicos y viveros", d: "#23402F", m: "#4E7A5C", l: "#CFE3D2", g: "#F2F6F0" },
    { id: "oceano", nombre: "Océano", para: "Clínicas, dentistas y mariscos", d: "#0F3B4A", m: "#1F7A8C", l: "#BFE6EC", g: "#EFF8F9" },
    { id: "vino", nombre: "Vino", para: "Bares, vinaterías y eventos", d: "#4A1E2C", m: "#8C3B52", l: "#EAC8D2", g: "#F8F0F2" },
    { id: "lavanda", nombre: "Lavanda", para: "Estéticas, spas y uñas", d: "#3D3260", m: "#7461A8", l: "#DCD3F0", g: "#F6F3FA" },
    { id: "rosa", nombre: "Rosa", para: "Repostería y boutiques", d: "#5B2340", m: "#B44C7A", l: "#F6CFE0", g: "#FDF4F8" },
    { id: "sol", nombre: "Sol", para: "Comida rápida y juguerías", d: "#3A3220", m: "#8A6D12", l: "#F5DC8A", g: "#FBF7EA" },
    { id: "rojo", nombre: "Rojo", para: "Talleres, deportes y automotriz", d: "#2A1416", m: "#B3261E", l: "#F3C7C2", g: "#FAF3F2" },
    { id: "noche", nombre: "Noche y oro", para: "Barberías y lugares premium", d: "#16181D", m: "#8C6A2E", l: "#E6D3A3", g: "#F4F1EA" },
    { id: "grafito", nombre: "Grafito", para: "Despachos, oficinas y tecnología", d: "#22252A", m: "#5A6270", l: "#D8DCE2", g: "#F3F4F6" }
  ];

  var USOS = [
    { id: "wifi", nombre: "Wi-Fi" }, { id: "resenas", nombre: "Reseñas de Google" }, { id: "menu", nombre: "Menú digital" },
    { id: "redes", nombre: "Redes sociales" }, { id: "whatsapp", nombre: "WhatsApp y pedidos" }, { id: "citas", nombre: "Citas con Citto" }, { id: "negocio", nombre: "Conoce el negocio" },
    { id: "ubicacion", nombre: "Ubicación" }, { id: "promos", nombre: "Promociones" }, { id: "marca", nombre: "Marca Toki" }
  ];

  // forma: w, h, radio, tamaño del símbolo (R), centro del símbolo (cx, cy); unidades sobre una celda de 360
  var FORMAS = {
    circulo: { nombre: "Círculo", medida: "7 cm", w: 360, h: 360, r: "50%", R: 120, cx: 180, cy: 180 },
    cuadrado: { nombre: "Cuadrado", medida: "7 × 7 cm", w: 340, h: 340, r: [64], R: 116, cx: 170, cy: 170 },
    capsula: { nombre: "Cápsula", medida: "9 × 5.5 cm", w: 360, h: 220, r: [110], R: 96, cx: 100, cy: 110 },
    arco: { nombre: "Arco", medida: "6 × 7.5 cm", w: 290, h: 370, r: [145, 145, 32, 32], R: 112, cx: 145, cy: 200 }
  };

  var C = "Acerca tu celular";
  // fondo: oscuro | claro | blanco | medio | fondo | contorno | contorno-medio ; estilo: solido | minimal
  var D = function (code, uso, nombre, forma, fondo, icono, titulo, ts, sub, lugar, extra) {
    var o = { code: code, uso: uso, nombre: nombre, forma: forma, fondo: fondo, icono: icono, titulo: titulo, ts: ts, cta: C, sub: sub, lugar: lugar };
    for (var k in extra || {}) o[k] = extra[k];
    return o;
  };
  var DISENOS = [
    D("WF-01", "wifi", "Wi-Fi clásico", "circulo", "oscuro", "wifi", "Wi-Fi", 36, "y conéctate sin contraseña", "Mesas y barra", { is: 34 }),
    D("WF-02", "wifi", "Wi-Fi contorno", "cuadrado", "contorno", "wifi", "Wi-Fi gratis", 30, "sin escribir contraseña", "Mesas, recepción y salas de espera"),
    D("WF-03", "wifi", "Wi-Fi cápsula", "capsula", "claro", "wifi", "Wi-Fi", 32, "y conéctate al instante", "Mostrador y entrada", { is: 26 }),
    D("RS-01", "resenas", "Reseña clásica", "circulo", "claro", "stars", "Cuéntanos tu<br>experiencia", 23, "Acerca tu celular aquí", "Junto a la caja", { cta: "Deja tu reseña en Google", is: 34 }),
    D("RS-02", "resenas", "Reseña arco", "arco", "oscuro", "stars", "¿Te gustó?", 26, "en Google", "Portarretratos y servilleteros", { cta: "Califícanos" }),
    D("RS-03", "resenas", "Reseña minimal", "cuadrado", "blanco", null, "5 estrellas", 28, null, "Terminales de cobro y ticketeras", { cta: "Deja tu reseña", estilo: "minimal" }),
    D("MN-01", "menu", "Menú arco", "arco", "medio", "menu", "Menú", 32, "y mira el menú completo", "Mesas y servilleteros"),
    D("MN-02", "menu", "Menú contorno", "circulo", "contorno-medio", "menu", "Nuestro menú", 28, "sin descargar nada", "Mesas y barra"),
    D("MN-03", "menu", "Menú cápsula", "capsula", "oscuro", "menu", "Menú", 32, "y ordena con calma", "Entrada y para llevar", { is: 26 }),
    D("RD-01", "redes", "Síguenos", "circulo", "medio", "at", "Síguenos", 32, "y conoce nuestras novedades", "Caja, mesas y empaques"),
    D("RD-02", "redes", "Síguenos cuadrado", "cuadrado", "oscuro", "at", "Estamos<br>en redes", 25, "y síguenos", "Mostrador y vitrinas"),
    D("RD-03", "redes", "Síguenos cápsula", "capsula", "blanco", "at", "Síguenos", 28, "en nuestras redes", "Bolsas, cajas y empaques", { is: 26 }),
    D("WA-01", "whatsapp", "Escríbenos", "cuadrado", "claro", "chat", "Escríbenos", 30, "y abre el chat por WhatsApp", "Mostrador y recepción"),
    D("WA-02", "whatsapp", "Pedidos", "circulo", "oscuro", "chat", "Haz tu<br>pedido", 23, "y pide por WhatsApp", "Empaques y para llevar", { is: 28 }),
    D("WA-03", "whatsapp", "Citas", "arco", "contorno", "chat", "Agenda<br>tu cita", 24, "por WhatsApp", "Consultorios, estéticas y despachos", { is: 28 }),
    D("CT-01", "citas", "Citas Citto", "circulo", "oscuro", "cal", "Agenda tu cita", 26, "y reserva con Citto", "Recepción y mostrador", { is: 32 }),
    D("CT-02", "citas", "Citas arco", "arco", "claro", "cal", "Agenda<br>tu cita", 24, "y reserva con Citto", "Consultorios, barberías y talleres", { is: 28 }),
    D("CT-03", "citas", "Citas cápsula", "capsula", "contorno", null, "Agenda<br>tu cita", 26, "y reserva con Citto", "Puerta, mostrador y tarjetas"),
    D("NG-01", "negocio", "Mini web", "circulo", "blanco", "card", "Conócenos", 32, "horarios, servicios y contacto", "Recepción y escaparate"),
    D("NG-02", "negocio", "Tarjeta digital", "capsula", "medio", "card", "Tarjeta digital", 24, "y guarda el contacto", "Escritorio, laptop y credenciales", { is: 26 }),
    D("NG-03", "negocio", "Mini web minimal", "cuadrado", "oscuro", null, "Todo sobre<br>nosotros", 25, null, "Puerta, vitrina o mostrador", { estilo: "minimal" }),
    D("UB-01", "ubicacion", "Cómo llegar", "capsula", "claro", "pin", "¿Cómo llegar?", 24, "y abre el mapa", "Volantes, tarjetas y empaques", { is: 26 }),
    D("UB-02", "ubicacion", "Ubicación clásica", "circulo", "oscuro", "pin", "Encuéntranos", 28, "y abre la ruta en tu mapa", "Recepción y empaques"),
    D("UB-03", "ubicacion", "Ubicación arco", "arco", "fondo", "pin", "Visítanos", 26, "ver en el mapa", "Portarretratos y escaparates", { is: 28 }),
    D("PR-01", "promos", "Promo del día", "arco", "oscuro", "tag", "Promo<br>del día", 25, "y descubre la oferta", "Mesas, barra y servilleteros", { is: 28 }),
    D("PR-02", "promos", "Promo cuadrada", "cuadrado", "medio", "tag", "Ofertas", 32, "y mira las promociones", "Vitrinas y escaparates"),
    D("PR-03", "promos", "Promo contorno", "circulo", "contorno-medio", "tag", "Hoy hay<br>sorpresa", 23, "toca y descúbrela", "Caja y mostrador", { is: 28 }),
    D("MK-01", "marca", "Marca clásica", "circulo", "blanco", null, "toki", 60, "Toca y descubre", "Uso general", { logo: true }),
    D("MK-02", "marca", "Marca minimal", "cuadrado", "oscuro", null, "toki", 54, null, "Muestras y material de venta", { logo: true, estilo: "minimal" }),
    D("MK-03", "marca", "Marca cápsula", "capsula", "claro", null, "toki", 48, "Toca y descubre", "Laptops, celulares y regalos", { logo: true })
  ];

  // Versión con QR: duplica cada diseño con un recuadro para código QR (para celulares sin NFC); la etiqueta NFC se mantiene.
  var BASE = DISENOS.length;
  DISENOS = DISENOS.concat(DISENOS.map(function (d) {
    var o = {};
    for (var k in d) o[k] = d[k];
    o.code = d.code + "Q"; o.nombre = d.nombre + " con QR"; o.qr = true;
    if (o.cta === C) o.cta = "Acerca tu celular o escanea";
    return o;
  }));
  var TECNOS = { todas: "Todas", nfc: "Solo NFC", qr: "NFC + QR" };

  var ICONOS = {
    wifi: '<path d="M2 9a15 15 0 0 1 20 0"/><path d="M5.5 12.5a10 10 0 0 1 13 0"/><path d="M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1.3" fill="currentColor"/>',
    menu: '<path d="M6 3v6a2 2 0 0 0 4 0V3"/><path d="M8 3v18"/><path d="M17 3c-2.2 2.2-2.2 7.5 0 9.5V21"/>',
    at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.8-1.4 5.2-1.4 6 0"/><path d="M14.5 10h4M14.5 13.5h3"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    tag: '<path d="M3 12.5V4h8.5l9.5 9.5-8.5 8.5z"/><circle cx="7.5" cy="8" r="1.5"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M9 16l2 2 4-4"/>'
  };
  var ESTRELLA = '<polygon points="12,2 15,9 22,9.5 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9.5 9,9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>';

  var u = function (n) { return "calc(" + n + " * var(--u))"; };
  var paleta = function (id) { return PALETAS.filter(function (p) { return p.id === id; })[0] || PALETAS[0]; };

  function colores(fondo, p) {
    switch (fondo) {
      case "oscuro": return { bg: p.d, fg: "#FFFFFF", ac: p.l, sub: .85 };
      case "claro": return { bg: p.l, fg: p.d, ac: p.m, sub: .85 };
      case "medio": return { bg: p.m, fg: "#FFFFFF", ac: p.l, sub: 1 };
      case "fondo": return { bg: p.g, fg: p.d, ac: p.m, sub: .85, borde: u(2) + " solid rgba(0,0,0,.1)" };
      case "contorno": return { bg: "#FFFFFF", fg: p.d, ac: p.m, sub: .85, borde: u(7) + " solid " + p.d };
      case "contorno-medio": return { bg: "#FFFFFF", fg: p.d, ac: p.m, sub: .85, borde: u(7) + " solid " + p.m };
      default: return { bg: "#FFFFFF", fg: p.d, ac: p.m, sub: .85 };
    }
  }

  function icono(nombre, color, tam) {
    if (!nombre) return "";
    if (nombre === "stars") {
      var s = Math.round(tam * .66), una = '<svg aria-hidden="true" viewBox="0 0 24 24" style="width:' + u(s) + ';height:' + u(s) + '">' + ESTRELLA + "</svg>";
      return '<div style="display:flex;gap:' + u(4) + ';color:' + color + '">' + una + una + una + una + una + "</div>";
    }
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:' +
      u(tam) + ";height:" + u(tam) + ";color:" + color + '">' + ICONOS[nombre] + "</svg>";
  }

  function simbolo(fg, ac) {
    return '<svg aria-hidden="true" viewBox="0 0 64 64" style="width:100%;height:100%"><circle cx="32" cy="32" r="8" fill="' + fg +
      '"/><circle cx="32" cy="32" r="20" fill="none" stroke="' + fg + '" stroke-width="4"/><circle cx="32" cy="32" r="30" fill="none" stroke="' + ac + '" stroke-width="3"/></svg>';
  }

  // Código QR de muestra (21 × 21 módulos): ahí va el QR real de cada negocio.
  var QR = (function () {
    var n = 21, r = "", x, y, seed = 7;
    var fin = function (x, y) {
      var e = [[0, 0], [14, 0], [0, 14]];
      for (var i = 0; i < 3; i++) {
        var dx = x - e[i][0], dy = y - e[i][1];
        if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) {
          if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return 0;
          return (dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx > 1 && dx < 5 && dy > 1 && dy < 5)) ? 1 : 0;
        }
      }
      return -1;
    };
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
      var f = fin(x, y);
      seed = (seed * 9301 + 49297) % 233280;
      if (f === 1 || (f === -1 && seed / 233280 < .48)) r += "M" + x + " " + y + "h1v1h-1z";
    }
    return r;
  })();

  function cuadroQR(c, R) {
    var b = Math.round(R * .34);
    return '<div style="position:absolute;inset:0;background:#FFFFFF;border-radius:' + u(R * .1) + ";padding:" + u(R * .08) +
      ';box-shadow:0 0 0 ' + u(2) + ' rgba(0,0,0,.08)"><svg aria-hidden="true" viewBox="0 0 21 21" shape-rendering="crispEdges" style="width:100%;height:100%"><path fill="#16181D" d="' + QR + '"/></svg></div>' +
      '<div style="position:absolute;right:' + u(-b * .45) + ";top:" + u(-b * .45) + ";width:" + u(b) + ";height:" + u(b) + ";border-radius:50%;background:" + c.bg +
      ";padding:" + u(b * .08) + ';box-sizing:border-box;box-shadow:0 0 0 ' + u(2) + ' rgba(0,0,0,.08)">' + simbolo(c.fg, c.ac) + "</div>";
  }

  // Devuelve el HTML de un sticker. Va dentro de un contenedor .stk-box (define --u).
  function sticker(d, p) {
    var f = FORMAS[d.forma], c = colores(d.fondo, p), min = d.estilo === "minimal";
    var radio = typeof f.r === "string" ? f.r : f.r.map(u).join(" ");
    var base = "width:" + u(f.w) + ";height:" + u(f.h) + ";border-radius:" + radio + ";background:" + c.bg + ";color:" + c.fg +
      (c.borde ? ";border:" + c.borde : "");
    var ic = min ? "" : icono(d.icono, c.ac, d.is || 32);
    var titulo = '<div class="stk__t" style="font-size:' + u(d.ts) + (d.logo ? ";letter-spacing:-.04em;font-weight:700" : "") + '">' + d.titulo + "</div>";
    var cta = '<div class="stk__c" style="font-size:' + u(17) + '">' + d.cta + "</div>";
    var sub = min || !d.sub ? "" : '<div class="stk__s" style="font-size:' + u(13) + ";opacity:" + c.sub + '">' + d.sub + "</div>";
    var R = f.R, rd = '<div class="stk__r" style="left:' + u(f.cx - R / 2) + ";top:" + u(f.cy - R / 2) + ";width:" + u(R) + ";height:" + u(R) + '">' + (d.qr ? cuadroQR(c, R) : simbolo(c.fg, c.ac)) + "</div>";
    if (d.forma === "capsula") {
      var izq = f.cx + R / 2 + 14;
      return '<div class="stk" style="' + base + '">' + rd + '<div class="stk__txt" style="left:' + u(izq) + ";right:" + u(18) + ";gap:" + u(5) + '">' + ic + titulo +
        '<div style="display:flex;flex-direction:column;gap:' + u(2) + '">' + cta + sub + "</div></div></div>";
    }
    var arriba = '<div class="stk__top" style="bottom:' + u(f.h - (f.cy - R / 2) + 14) + ";gap:" + u(6) + '">' + ic + titulo + "</div>";
    var abajo = '<div class="stk__bot" style="top:' + u(f.cy + R / 2 + 14) + ";gap:" + u(2) + '">' + cta + sub + "</div>";
    return '<div class="stk" style="' + base + '">' + arriba + rd + abajo + "</div>";
  }

  function caja(d, p) {
    return '<div class="stk-box" style="background:' + p.g + '" role="img" aria-label="Sticker ' + d.nombre + " (" + d.code + "), paleta " + p.nombre + '">' + sticker(d, p) + "</div>";
  }

  // ---------- Muestras sueltas (por ejemplo, en index.html) ----------
  document.querySelectorAll("[data-sticker]").forEach(function (el) {
    var d = DISENOS.filter(function (x) { return x.code === el.dataset.sticker; })[0];
    if (d) el.innerHTML = caja(d, paleta(el.dataset.paleta));
  });
  document.querySelectorAll("[data-paletas]").forEach(function (el) {
    el.innerHTML = PALETAS.map(function (p) {
      return '<span title="' + p.nombre + '" style="background:linear-gradient(90deg,' + p.d + " 0 33%," + p.m + " 0 66%," + p.l + ' 0)"></span>';
    }).join("");
  });
  document.querySelectorAll("[data-cuenta]").forEach(function (el) {
    el.textContent = { disenos: BASE, paletas: PALETAS.length, usos: USOS.length }[el.dataset.cuenta];
  });

  // ---------- Catálogo completo (catalogo.html) ----------
  var grid = document.getElementById("cat-grid");
  if (!grid) return;

  var T = window.TOKI || {};
  var hasWa = /^\d{12,13}$/.test(T.whatsapp || "");
  var waLink = function (msg) { return hasWa ? "https://wa.me/" + T.whatsapp + "?text=" + encodeURIComponent(msg) : "index.html#contacto"; };

  var q = new URLSearchParams(location.search);
  var estado = {
    paleta: paleta(q.get("paleta")).id,
    uso: USOS.some(function (x) { return x.id === q.get("uso"); }) ? q.get("uso") : "todos",
    forma: FORMAS[q.get("forma")] ? q.get("forma") : "todas",
    tecno: TECNOS[q.get("tecno")] ? q.get("tecno") : "todas"
  };

  function boton(grupo, valor, contenido, extra) {
    return '<button type="button" class="' + (extra || "fchip") + '" data-g="' + grupo + '" data-v="' + valor + '" aria-pressed="' + (estado[grupo] === valor) + '">' + contenido + "</button>";
  }

  document.getElementById("f-paleta").innerHTML = PALETAS.map(function (p) {
    return boton("paleta", p.id, '<span class="pal__dots"><i style="background:' + p.d + '"></i><i style="background:' + p.m + '"></i><i style="background:' + p.l +
      '"></i><i style="background:' + p.g + '"></i></span><b>' + p.nombre + "</b><small>" + p.para + "</small>", "pal");
  }).join("");
  document.getElementById("f-uso").innerHTML = boton("uso", "todos", "Todos") + USOS.map(function (x) { return boton("uso", x.id, x.nombre); }).join("");
  document.getElementById("f-forma").innerHTML = boton("forma", "todas", "Todas") +
    Object.keys(FORMAS).map(function (k) { return boton("forma", k, FORMAS[k].nombre); }).join("");

  document.getElementById("f-tecno").innerHTML = Object.keys(TECNOS).map(function (k) { return boton("tecno", k, TECNOS[k]); }).join("");

  var dlg = document.getElementById("stk-dlg"), vista = [];
  var mensaje = function (d, p) { return "Hola, vengo del catálogo de Toki. Me interesa el sticker " + d.code + " (" + d.nombre + ") en la paleta " + p.nombre + "."; };
  var estilo = function (d) { return (d.estilo === "minimal" ? "Minimal" : d.fondo.indexOf("contorno") === 0 ? "Contorno" : "Sólido") + (d.qr ? " · NFC + QR" : ""); };

  function pintar() {
    var p = paleta(estado.paleta);
    var lista = DISENOS.filter(function (d) {
      return (estado.uso === "todos" || d.uso === estado.uso) && (estado.forma === "todas" || d.forma === estado.forma) &&
        (estado.tecno === "todas" || (estado.tecno === "qr") === !!d.qr);
    });
    vista = lista;
    grid.innerHTML = lista.map(function (d, i) {
      var msg = mensaje(d, p);
      return '<article class="stk-card" data-code="' + d.code + '"><button type="button" class="stk-zoom" data-i="' + i + '" aria-label="Ver en grande: ' + d.nombre + '">' + caja(d, p) + "</button>" +
        '<div class="stk-card__info"><h3>' + d.nombre + ' <span class="stk-code">' + d.code + "</span></h3>" +
        "<p>" + FORMAS[d.forma].nombre + " " + FORMAS[d.forma].medida + " · " + estilo(d) + "</p><p>" + d.lugar + "</p></div>" +
        '<a class="btn btn--sm btn--dark" href="' + waLink(msg) + '"' + (hasWa ? ' target="_blank" rel="noopener"' : "") + ">Lo quiero</a></article>";
    }).join("") || '<p class="cat-empty">No hay diseños con esa combinación. Prueba con otra forma.</p>';
    document.getElementById("cat-count").innerHTML = lista.length + (lista.length === 1 ? " diseño" : " diseños") + " · paleta <b>" + p.nombre + "</b> · " + p.para;
    document.querySelectorAll("[data-g]").forEach(function (b) { b.setAttribute("aria-pressed", String(estado[b.dataset.g] === b.dataset.v)); });
    if (history.replaceState) {
      var s = new URLSearchParams();
      if (estado.paleta !== "toki") s.set("paleta", estado.paleta);
      if (estado.uso !== "todos") s.set("uso", estado.uso);
      if (estado.forma !== "todas") s.set("forma", estado.forma);
      if (estado.tecno !== "todas") s.set("tecno", estado.tecno);
      history.replaceState(null, "", location.pathname + (s.toString() ? "?" + s : ""));
    }
  }

  // Elementos compartidos para los filtros: solo las tarjetas que se ven en pantalla (rápido en celular)
  var VT = window.tokiVT || function (f) { f(); return Promise.resolve(); };
  var enPantalla = function (el) { var r = el.getBoundingClientRect(); return r.bottom > -40 && r.top < innerHeight + 40; };
  var nombrar = function (cards) {
    cards.forEach(function (c) { c.style.viewTransitionName = "stk-" + c.dataset.code; c.style.viewTransitionClass = "stk-card"; });
  };
  var limpiar = function () {
    grid.querySelectorAll(".stk-card").forEach(function (c) { c.style.viewTransitionName = ""; c.style.viewTransitionClass = ""; });
  };

  document.querySelector(".cat-tools").addEventListener("click", function (e) {
    var b = e.target.closest("[data-g]");
    if (!b || estado[b.dataset.g] === b.dataset.v) return;
    var antes = {};
    var visibles = [].filter.call(grid.querySelectorAll(".stk-card"), enPantalla).slice(0, 24);
    nombrar(visibles);
    visibles.forEach(function (c) { antes[c.dataset.code] = 1; });
    estado[b.dataset.g] = b.dataset.v;
    VT(function () {
      pintar();
      nombrar([].filter.call(grid.querySelectorAll(".stk-card"), function (c) { return antes[c.dataset.code] || enPantalla(c); }).slice(0, 30));
    }, "vt-catalogo").then(limpiar, limpiar);
  });

  // Vista ampliada al tocar un sticker
  var origen = null;   // la caja del sticker que se abrió, para regresar a ella al cerrar
  grid.addEventListener("click", function (e) {
    var b = e.target.closest(".stk-zoom");
    if (!b || !dlg || !dlg.showModal) return;
    var d = vista[+b.dataset.i];
    if (!d) return;
    limpiar();
    origen = b.querySelector(".stk-box");
    if (origen) origen.style.viewTransitionName = "stk-zoom";
    VT(function () {
      if (origen) origen.style.viewTransitionName = "";
      llenar(d);
      dlg.style.viewTransitionName = "stk-dlg";
      var nueva = dlg.querySelector(".dlg__stk .stk-box");
      if (nueva) nueva.style.viewTransitionName = "stk-zoom";
      dlg.showModal();
    }).then(soltar, soltar);
  });
  var soltar = function () {
    var nueva = dlg.querySelector(".dlg__stk .stk-box");
    if (nueva) nueva.style.viewTransitionName = "";
    dlg.style.viewTransitionName = "";
  };
  var cerrar = function () {
    if (!dlg.open) return;
    var nueva = dlg.querySelector(".dlg__stk .stk-box");
    var volver = origen && origen.isConnected && enPantalla(origen) ? origen : null;
    if (nueva && volver) nueva.style.viewTransitionName = "stk-zoom";
    dlg.style.viewTransitionName = "stk-dlg";
    VT(function () {
      if (nueva) nueva.style.viewTransitionName = "";
      dlg.style.viewTransitionName = "";
      dlg.close();
      if (volver) volver.style.viewTransitionName = "stk-zoom";
    }).then(function () { if (volver) volver.style.viewTransitionName = ""; });
  };

  function llenar(d) {
    var p = paleta(estado.paleta), f = FORMAS[d.forma];
    dlg.querySelector(".dlg__stk").innerHTML = caja(d, p);
    dlg.querySelector(".dlg__t").innerHTML = d.nombre + ' <span class="stk-code">' + d.code + "</span>";
    dlg.querySelector(".dlg__p").textContent = f.nombre + " " + f.medida + " · " + estilo(d) + " · paleta " + p.nombre;
    dlg.querySelector(".dlg__l").textContent = d.lugar;
    var a = dlg.querySelector(".dlg__wa");
    a.href = waLink(mensaje(d, p));
    if (hasWa) { a.target = "_blank"; a.rel = "noopener"; }
  }
  if (dlg) {
    dlg.querySelector(".dlg__x").addEventListener("click", cerrar);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) cerrar(); });
    dlg.addEventListener("cancel", function (e) { e.preventDefault(); cerrar(); });   // tecla Esc
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  pintar();
})();
