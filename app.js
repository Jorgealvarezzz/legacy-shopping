// Legacy Shopping · lógica de demostración. Sin pagos reales, sin credenciales, sin servidor.
(function () {
  "use strict";
  var PRODUCTOS = {"jersey-legacy-azul": {"name": "Jersey Legacy azul marino", "price": 899, "img": "jersey-legacy-azul-1-400.jpg", "alt": "Jersey Legacy azul marino: frente del jersey azul marino con LEGACY y el número 14", "cat": "uniformes", "stock": {"S": 4, "M": 6, "L": 0, "XL": 3}, "order": ["S", "M", "L", "XL"]}, "jersey-legacy-crema": {"name": "Jersey Legacy crema", "price": 899, "img": "jersey-legacy-crema-1-400.jpg", "alt": "Jersey Legacy crema: frente del jersey crema con LEGACY, número 14 y ALVAREZ", "cat": "uniformes", "stock": {"S": 3, "M": 5, "L": 4, "XL": 0}, "order": ["S", "M", "L", "XL"]}, "short-legacy": {"name": "Short Legacy de malla", "price": 549, "img": "short-legacy-1-400.jpg", "alt": "Short Legacy de malla: frente del short azul marino con cordón y logotipo Legacy", "cat": "uniformes", "stock": {"S": 6, "M": 5, "L": 3, "XL": 2}, "order": ["S", "M", "L", "XL"]}, "playera-el-legado": {"name": "Playera El legado se juega en casa", "price": 449, "img": "playera-el-legado-1-400.jpg", "alt": "Playera El legado se juega en casa: frente de la playera azul marino con el logotipo Legacy", "cat": "playeras", "stock": {"S": 5, "M": 8, "L": 6, "XL": 2}, "order": ["S", "M", "L", "XL"]}, "playera-legacy-alvarez": {"name": "Playera Legacy Alvarez 14", "price": 399, "img": "playera-legacy-alvarez-1-400.jpg", "alt": "Playera Legacy Alvarez 14: detalle del pecho de la playera azul marino con LEGACY ALVAREZ 14", "cat": "playeras", "stock": {"S": 4, "M": 7, "L": 5, "XL": 0}, "order": ["S", "M", "L", "XL"]}, "playera-manga-larga-aguascalientes": {"name": "Playera manga larga Legacy Aguascalientes", "price": 499, "img": "playera-manga-larga-aguascalientes-1-400.jpg", "alt": "Playera manga larga Legacy Aguascalientes: playera de manga larga azul marino con LEGACY AGUASCALIENTES", "cat": "playeras", "stock": {"S": 3, "M": 4, "L": 4, "XL": 2}, "order": ["S", "M", "L", "XL"]}, "tank-padre-e-hijo": {"name": "Tank Padre e hijo. Mismo juego.", "price": 349, "img": "tank-padre-e-hijo-1-400.jpg", "alt": "Tank Padre e hijo. Mismo juego.: playera sin mangas crema con la frase Padre e hijo. Mismo juego. 14", "cat": "playeras", "stock": {"Niño 8": 4, "Niño 12": 3, "Adulto M": 5, "Adulto L": 0}, "order": ["Niño 8", "Niño 12", "Adulto M", "Adulto L"]}, "sudadera-legacy": {"name": "Sudadera Legacy con capucha", "price": 899, "img": "sudadera-legacy-1-400.jpg", "alt": "Sudadera Legacy con capucha: sudadera con capucha crema con el logotipo y la palabra LEGACY", "cat": "abrigo", "stock": {"S": 2, "M": 5, "L": 4, "XL": 2}, "order": ["S", "M", "L", "XL"]}, "chamarra-legacy": {"name": "Chamarra rompevientos Legacy", "price": 1199, "img": "chamarra-legacy-1-400.jpg", "alt": "Chamarra rompevientos Legacy: chamarra rompevientos azul marino con el logotipo Legacy", "cat": "abrigo", "stock": {"S": 2, "M": 3, "L": 3, "XL": 1}, "order": ["S", "M", "L", "XL"]}, "balon-legacy-7": {"name": "Balón Legacy talla 7", "price": 699, "img": "balon-legacy-7-1-400.jpg", "alt": "Balón Legacy talla 7: balón Legacy talla 7 sobre una base blanca", "cat": "balones", "stock": {"Talla 7": 12}, "order": ["Talla 7"]}};
  var KEY = "legacy-cart";

  function money(n) { return "$" + n.toLocaleString("es-MX", {minimumFractionDigits: 2, maximumFractionDigits: 2}) + " MXN"; }
  function getCart() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY)) || [];
      return c.filter(function (l) { return PRODUCTOS[l.id] && PRODUCTOS[l.id].stock[l.size] !== undefined && l.qty > 0; });
    } catch (e) { return []; }
  }
  function setCart(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} updateCount(); }
  function count(c) { return c.reduce(function (a, l) { return a + l.qty; }, 0); }
  function updateCount() { var el = document.getElementById("cartCount"); if (el) el.textContent = count(getCart()); }
  function totals(c, envioSel) {
    var sub = 0; c.forEach(function (l) { sub += PRODUCTOS[l.id].price * l.qty; });
    var envio = envioSel === "exp" ? 199 : (sub >= 1500 ? 0 : 99);
    var sinIva = sub / 1.16;
    return {sub: sub, envio: envio, iva: sub - sinIva, aport: sinIva * 0.03, total: sub + envio};
  }
  function escHtml(s) { return String(s).replace(/[&<>"]/g, function (ch) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]; }); }

  // Menú móvil
  var btn = document.getElementById("menuBtn"), menu = document.getElementById("menu");
  if (btn && menu) btn.addEventListener("click", function () {
    var open = menu.classList.toggle("open"); btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  updateCount();

  // Catálogo: búsqueda y filtro por categoría
  var lista = document.getElementById("lista");
  if (lista) {
    var q = document.getElementById("q"), cat = document.getElementById("cat");
    var params = new URLSearchParams(location.search);
    if (params.get("cat") && cat.querySelector('option[value="' + params.get("cat") + '"]')) cat.value = params.get("cat");
    if (params.get("q")) q.value = params.get("q");
    var cards = Array.prototype.slice.call(lista.children);
    var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    var filtrar = function () {
      var term = norm(q.value.trim()), c = cat.value, visibles = 0;
      cards.forEach(function (card) {
        var ok = (c === "todo" || card.getAttribute("data-cat") === c) && (term === "" || norm(card.textContent).indexOf(term) !== -1);
        card.hidden = !ok; if (ok) visibles++;
      });
      document.getElementById("resultados").textContent = visibles === 1 ? "1 producto encontrado" : visibles + " productos encontrados";
      document.getElementById("vacio").hidden = visibles !== 0;
    };
    q.addEventListener("input", filtrar); cat.addEventListener("change", filtrar);
    document.getElementById("limpiar").addEventListener("click", function () { q.value = ""; cat.value = "todo"; filtrar(); q.focus(); });
    filtrar();
  }

  // Galería de fotos en la ficha
  var mainImg = document.querySelector(".mainimg");
  document.querySelectorAll(".thumb").forEach(function (t) {
    t.addEventListener("click", function () {
      mainImg.removeAttribute("srcset"); mainImg.src = t.dataset.src; mainImg.alt = t.dataset.alt;
      document.querySelectorAll(".thumb").forEach(function (x) { x.setAttribute("aria-pressed", x === t ? "true" : "false"); });
    });
  });

  // Ficha de producto: variante, cantidad y añadir
  var sizesEl = document.getElementById("sizes");
  if (sizesEl) {
    var pid = sizesEl.getAttribute("data-id"), prod = PRODUCTOS[pid], sel = null;
    var addBtn = document.getElementById("addBtn"), msg = document.getElementById("sizeMsg"), addMsg = document.getElementById("addMsg");
    var qtyIn = document.getElementById("qty");
    var elegir = function (t, b) {
      sel = t;
      Array.prototype.forEach.call(sizesEl.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      msg.textContent = "Elegiste " + t + " · " + prod.stock[t] + " disponibles (existencias simuladas)";
      qtyIn.max = prod.stock[t]; addBtn.disabled = false; addMsg.textContent = "";
    };
    prod.order.forEach(function (t) {
      var b = document.createElement("button"); b.type = "button"; b.className = "size-btn"; b.textContent = t;
      b.setAttribute("aria-pressed", "false");
      if (!prod.stock[t]) { b.disabled = true; b.title = "Agotada"; b.setAttribute("aria-label", t + " (agotada)"); }
      b.addEventListener("click", function () { elegir(t, b); });
      sizesEl.appendChild(b);
    });
    var disponibles = prod.order.filter(function (t) { return prod.stock[t] > 0; });
    if (disponibles.length === 1) elegir(disponibles[0], sizesEl.children[prod.order.indexOf(disponibles[0])]);
    addBtn.addEventListener("click", function () {
      if (!sel) return;
      var n = parseInt(qtyIn.value, 10);
      if (!(n >= 1)) { addMsg.textContent = "Escribe una cantidad de 1 o más."; addMsg.className = "err"; return; }
      var c = getCart(), line = null;
      c.forEach(function (l) { if (l.id === pid && l.size === sel) line = l; });
      var current = line ? line.qty : 0;
      if (current + n > prod.stock[sel]) {
        addMsg.className = "err";
        addMsg.textContent = "Solo hay " + prod.stock[sel] + " disponibles en " + sel + (current ? " y ya tienes " + current + " en el carrito." : ".");
        return;
      }
      if (line) line.qty += n; else c.push({id: pid, size: sel, qty: n});
      setCart(c);
      addMsg.className = "ok";
      addMsg.innerHTML = "Añadido al carrito: " + n + " × " + escHtml(prod.name) + " (" + escHtml(sel) + "). <a href=\"carrito.html\">Ver carrito</a>";
    });
  }

  // Carrito
  var cartList = document.getElementById("cartList");
  if (cartList) {
    var errEl = document.getElementById("cartErr"), box = document.getElementById("cartBox");
    var envioSel = function () { return document.querySelector("input[name=envio]:checked").value; };
    try { var prev = sessionStorage.getItem("legacy-envio"); if (prev) document.querySelector('input[name=envio][value="' + prev + '"]').checked = true; } catch (e) {}
    var render = function () {
      var c = getCart();
      if (c.length === 0) {
        cartList.innerHTML = '<div class="empty"><p>Tu carrito está vacío.</p><p><a class="btn" href="catalogo.html">Ir al catálogo</a></p></div>';
        box.hidden = true; return;
      }
      box.hidden = false;
      cartList.innerHTML = c.map(function (l, i) {
        var p = PRODUCTOS[l.id];
        return '<div class="item"><img src="' + p.img + '" alt="' + escHtml(p.alt) + '" width="72" height="72">' +
          '<div><strong>' + escHtml(p.name) + '</strong><div class="meta">Variante: ' + escHtml(l.size) + ' · Precio unitario: ' + money(p.price) + '</div>' +
          '<div class="row"><span class="qty"><button type="button" data-i="' + i + '" data-d="-1" aria-label="Quitar una pieza de ' + escHtml(p.name) + '">−</button> ' +
          '<span class="n">' + l.qty + '</span> <button type="button" data-i="' + i + '" data-d="1" aria-label="Agregar una pieza de ' + escHtml(p.name) + '">+</button></span>' +
          '<span>Subtotal: <strong>' + money(p.price * l.qty) + '</strong></span></div>' +
          '<button type="button" class="link" data-i="' + i + '" data-d="0">Eliminar</button></div></div>';
      }).join("");
      var t = totals(c, envioSel());
      document.getElementById("summary").innerHTML =
        '<div class="r"><span>Subtotal (' + count(c) + ' piezas, IVA incluido)</span><span>' + money(t.sub) + '</span></div>' +
        '<div class="r"><span>Envío (simulado)</span><span>' + (t.envio === 0 ? "Gratis" : money(t.envio)) + '</span></div>' +
        '<div class="r sm"><span>IVA incluido en el subtotal</span><span>' + money(t.iva) + '</span></div>' +
        '<div class="r sm"><span>Aportación a la comunidad (3% sin IVA, incluida)</span><span>' + money(t.aport) + '</span></div>' +
        '<div class="r tot"><span>Total</span><span>' + money(t.total) + '</span></div>';
      try { sessionStorage.setItem("legacy-envio", envioSel()); } catch (e) {}
    };
    cartList.addEventListener("click", function (e) {
      var t = e.target.closest("button[data-i]"); if (!t) return;
      var c = getCart(), i = parseInt(t.dataset.i, 10), d = parseInt(t.dataset.d, 10);
      errEl.textContent = "";
      if (d === 0) c.splice(i, 1);
      else {
        var p = PRODUCTOS[c[i].id], nq = c[i].qty + d;
        if (nq > p.stock[c[i].size]) { errEl.textContent = "Solo hay " + p.stock[c[i].size] + " disponibles de " + p.name + " en " + c[i].size + "."; return; }
        if (nq < 1) c.splice(i, 1); else c[i].qty = nq;
      }
      setCart(c); render();
    });
    document.querySelectorAll("input[name=envio]").forEach(function (r) { r.addEventListener("change", render); });
    document.getElementById("vaciar").addEventListener("click", function () { setCart([]); errEl.textContent = ""; render(); });
    render();
  }

  // Cierre del pedido (demostración)
  var checkout = document.getElementById("checkout");
  if (checkout) {
    var cart = getCart(), envio = "std";
    try { envio = sessionStorage.getItem("legacy-envio") || "std"; } catch (e) {}
    var res = document.getElementById("result"), side = document.getElementById("coSummary");
    var pintarResumen = function () {
      var c = getCart(), t = totals(c, envio);
      side.innerHTML = "<h2>Resumen</h2>" + c.map(function (l) {
        var p = PRODUCTOS[l.id];
        return '<div class="r"><span>' + l.qty + ' × ' + escHtml(p.name) + ' (' + escHtml(l.size) + ')</span><span>' + money(p.price * l.qty) + '</span></div>';
      }).join("") +
        '<div class="r"><span>Envío ' + (envio === "exp" ? "express" : "estándar") + '</span><span>' + (t.envio === 0 ? "Gratis" : money(t.envio)) + '</span></div>' +
        '<div class="r tot"><span>Total (simulado)</span><span>' + money(t.total) + '</span></div><p><a href="carrito.html">Editar carrito</a></p>';
    };
    if (cart.length === 0) {
      res.innerHTML = '<p class="bad">Tu carrito está vacío. <a href="catalogo.html">Ir al catálogo</a></p>';
      checkout.hidden = true; document.querySelector(".steps").hidden = true; side.hidden = true;
    } else pintarResumen();
    var pasos = [1, 2, 3].map(function (n) { return document.getElementById("paso" + n); });
    var sts = [1, 2, 3].map(function (n) { return document.getElementById("st" + n); });
    var ir = function (n) {
      pasos.forEach(function (p, i) { p.hidden = (i !== n - 1); });
      sts.forEach(function (s, i) { s.classList.toggle("on", i === n - 1); s.classList.toggle("done", i < n - 1); });
      if (n === 2) document.getElementById("envioTxt").textContent = envio === "exp" ? "Express, 1 a 2 días hábiles (simulado)" : "Estándar, 3 a 5 días hábiles (simulado)";
      var f = pasos[n - 1].querySelector("input"); if (f) f.focus();
    };
    var check = function (id, errId, ok, txt) {
      var el = document.getElementById(id); el.classList.toggle("bad", !ok);
      el.setAttribute("aria-invalid", ok ? "false" : "true");
      document.getElementById(errId).textContent = ok ? "" : txt; return ok;
    };
    document.getElementById("next1").addEventListener("click", function () {
      var a = check("nombre", "errNombre", document.getElementById("nombre").value.trim().length >= 2, "Escribe tu nombre.");
      var b = check("correo", "errCorreo", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(document.getElementById("correo").value.trim()), "Revisa el formato del correo (ejemplo: nombre@correo.com).");
      if (a && b) ir(2);
    });
    document.getElementById("next2").addEventListener("click", function () {
      if (check("cp", "errCp", /^\d{5}$/.test(document.getElementById("cp").value.trim()), "El código postal debe tener 5 dígitos.")) ir(3);
    });
    Array.prototype.forEach.call(checkout.querySelectorAll("[data-back]"), function (b) { b.addEventListener("click", function () { ir(parseInt(b.dataset.back, 10)); }); });
    document.getElementById("pay").addEventListener("click", function () {
      var num = document.getElementById("tarjeta").value.replace(/\s/g, "");
      if (num === "4242424242424242") {
        var id = "LS-" + Date.now().toString(36).slice(-6).toUpperCase();
        res.innerHTML = '<div class="okbox"><p class="ok">Pago aprobado (simulado).</p><p>Pedido de demostración ' + id + '. No se realizó ningún cobro.</p><p><a class="btn" href="catalogo.html">Volver al catálogo</a></p></div>';
        setCart([]); checkout.hidden = true; document.querySelector(".steps").hidden = true; side.hidden = true;
      } else {
        res.innerHTML = '<p class="bad">Pago rechazado (simulado). Para la demostración usa 4242 4242 4242 4242.</p>';
      }
      document.getElementById("tarjeta").value = "";
    });
  }
})();
