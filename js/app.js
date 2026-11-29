/* Lógica de la portada: etapas, filtros, fichas, música y nieve. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const INTROS = {
    infantil: "Juegos cortos, con mucho movimiento y los cinco sentidos. Pensados para hacer en asamblea o en el patio.",
    primaria: "Concursos por equipos, música y manualidades. Casi todos sirven de 1.º a 6.º con pequeños cambios.",
    eso: "Música, retos por equipos y algún momento para mirar dentro. Los juegos con 📱 se pueden jugar desde el iPad de cada alumno.",
    bach: "Dinámicas para reír juntos, conocerse mejor y parar un momento a mitad de curso. Los juegos con 📱 se pueden jugar desde el iPad de cada alumno."
  };

  let etapa = "infantil";
  let filtro = "todos";
  try { etapa = localStorage.getItem("navidad-etapa") || etapa; } catch (e) {}

  /* ---------- Etapas ---------- */
  const listaEtapas = $("#etapas");
  ETAPAS.forEach(e => {
    const b = document.createElement("button");
    b.className = "etapa-btn";
    b.type = "button";
    b.setAttribute("role", "tab");
    b.dataset.etapa = e.id;
    b.innerHTML = `<span class="ic" aria-hidden="true">${e.icono}</span><b>${esc(e.nombre)}</b><small>${esc(e.edades)}</small>`;
    b.addEventListener("click", () => { ponerEtapa(e.id); });
    listaEtapas.appendChild(b);
  });

  function juegosDe(id) {
    const orden = ORDEN[id] || [];
    return JUEGOS.filter(j => j.etapas.includes(id))
      .sort((a, b) => {
        const ia = orden.indexOf(a.id), ib = orden.indexOf(b.id);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      });
  }

  function ponerEtapa(id, sinScroll) {
    etapa = id;
    filtro = "todos";
    try { localStorage.setItem("navidad-etapa", id); } catch (e) {}
    listaEtapas.querySelectorAll(".etapa-btn").forEach(b => b.setAttribute("aria-selected", b.dataset.etapa === id));
    const e = ETAPAS.find(x => x.id === id);
    $("#titulo-etapa").textContent = "Juegos para " + e.nombre;
    $("#intro-etapa").textContent = INTROS[id] || "";
    pintarFiltros();
    pintar();
    if (!sinScroll && history.replaceState) history.replaceState(null, "", "#" + id);
  }

  function pintarFiltros() {
    const tipos = [...new Set(juegosDe(etapa).map(j => j.tipo))];
    const cont = $("#filtros");
    cont.innerHTML = "";
    [["todos", "Todos"], ...tipos.map(t => [t, TIPOS[t]])].forEach(([t, n]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filtro";
      b.textContent = n;
      b.setAttribute("aria-pressed", t === filtro);
      b.addEventListener("click", () => { filtro = t; pintarFiltros(); pintar(); });
      cont.appendChild(b);
    });
  }

  function pintar() {
    const rej = $("#rejilla");
    rej.innerHTML = "";
    juegosDe(etapa).filter(j => filtro === "todos" || j.tipo === filtro).forEach(j => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tarjeta t-" + j.tipo;
      b.innerHTML = `<span class="franja" aria-hidden="true"></span>
        <span class="cuerpo">
          <span class="ic-j" aria-hidden="true">${j.icono || "🎄"}</span>
          <h3>${esc(j.titulo)}</h3>
          <p>${esc(j.resumen)}</p>
          <span class="meta">
            <span class="chip tipo">${esc(TIPOS[j.tipo])}</span>
            <span class="chip">⏱ ${esc(j.tiempo)}</span>
            ${j.ipad ? '<span class="chip ipad">📱 iPad</span>' : ""}
            ${j.autoria ? '<span class="chip propuesta">Del profesorado</span>' : ""}
          </span>
        </span>`;
      b.addEventListener("click", () => abrir(j.id));
      rej.appendChild(b);
    });
  }

  /* ---------- Bombillas de la guirnalda ---------- */
  const bom = $(".bombillas");
  if (bom) {
    const cols = ["#ff5a5f", "#ffd166", "#06d6a0", "#5ab0ff", "#ff9ff3"];
    for (let i = 0; i < 24; i++) {
      const x = (i + .5) / 24, t = (x * 1200) % 150 / 150; // posición dentro de cada curva
      const y = (8 + 76 * t * (1 - t)) * 46 / 60 - 2;
      const el = document.createElement("i");
      el.style.left = (x * 100) + "%"; el.style.top = y + "px";
      el.style.color = el.style.background = cols[i % cols.length];
      el.style.animationDelay = (-(i % 5) * .45) + "s";
      bom.appendChild(el);
    }
  }

  /* ---------- Ficha ---------- */
  const dlg = $("#ficha");
  function abrir(id) {
    const j = JUEGOS.find(x => x.id === id);
    if (!j) return;
    const nota = j.etapaNota && j.etapaNota[etapa];
    const nombresEtapas = j.etapas.map(e => ETAPAS.find(x => x.id === e).nombre).join(" · ");
    dlg.className = "ficha t-" + j.tipo;
    dlg.innerHTML = `
      <div class="ficha-cab">
        <span class="chip">${esc(TIPOS[j.tipo])}</span> <span class="chip">${esc(nombresEtapas)}</span>
        <h2 id="ficha-titulo">${esc(j.titulo)}</h2>
        <button class="cerrar" type="button" aria-label="Cerrar">×</button>
      </div>
      <div class="ficha-cuerpo">
        <div class="datos">
          <div class="dato"><b>Tiempo</b>${esc(j.tiempo)}</div>
          <div class="dato"><b>Cómo se agrupan</b>${esc(j.grupos)}</div>
        </div>
        <div class="dato"><b>Material</b>${esc(j.material)}</div>
        ${nota ? `<h3>En ${esc(ETAPAS.find(x => x.id === etapa).nombre)}</h3><div class="nota-etapa">${nota}</div>` : ""}
        <h3>Cómo se juega</h3>
        <ol>${j.pasos.map(p => `<li>${p}</li>`).join("")}</ol>
        ${j.ideas ? `<h3>${j.id === "carta" ? "Preguntas para proyectar" : "Ideas y consejos"}</h3><ul>${j.ideas.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
        ${j.herramientas ? `<div class="botones">${j.herramientas.map((h, i) => {
          const ext = /^https?:/.test(h.url);
          return `<a class="boton${i ? " sec" : ""}" href="${esc(h.url)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(h.texto)}${ext ? " ↗" : ""}</a>`;
        }).join("")}</div>` : ""}
        ${j.autoria ? `<p class="autoria">${esc(j.autoria)}</p>` : ""}
      </div>`;
    dlg.querySelector(".cerrar").addEventListener("click", () => dlg.close());
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    if (history.replaceState) history.replaceState(null, "", "#" + etapa + "/" + j.id);
  }
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { if (history.replaceState) history.replaceState(null, "", "#" + etapa); });

  /* ---------- Música ---------- */
  const listas = $("#listas"), repro = $("#reproductor");
  function ponerLista(i) {
    const m = MUSICA[i];
    listas.querySelectorAll(".lista-btn").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    repro.innerHTML = `<iframe title="Reproductor de Spotify: ${esc(m.titulo)}" src="https://open.spotify.com/embed/playlist/${encodeURIComponent(m.id)}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
  }
  MUSICA.forEach((m, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "lista-btn";
    b.innerHTML = `<b>${esc(m.titulo)}</b><small>${esc(m.nota)}</small>`;
    b.addEventListener("click", () => ponerLista(i));
    listas.appendChild(b);
  });
  ponerLista(0);

  /* ---------- Herramientas ---------- */
  $("#herr").innerHTML = HERRAMIENTAS.map(h =>
    `<a href="${esc(h.url)}"><span class="ic" aria-hidden="true">${h.icono}</span><span><b>${esc(h.titulo)}</b><span>${esc(h.texto)}</span></span></a>`
  ).join("");

  /* ---------- Arranque con enlace directo (#eso/furor) ---------- */
  const [hE, hJ] = location.hash.slice(1).split("/");
  if (ETAPAS.some(e => e.id === hE)) etapa = hE;
  ponerEtapa(etapa, true);
  if (hJ) abrir(hJ);

  /* ---------- Nieve suave en la cabecera ---------- */
  const cv = $("#nieve");
  if (cv && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = cv.getContext("2d");
    let copos = [], w, h;
    const tam = () => {
      const r = cv.getBoundingClientRect();
      w = cv.width = r.width; h = cv.height = r.height;
      copos = Array.from({ length: Math.round(w / 14) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.2 + .6, v: Math.random() * .5 + .2, d: Math.random() * 6 }));
    };
    tam();
    addEventListener("resize", tam);
    let visible = true;
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(cv);
    (function bucle(t) {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "rgba(255,255,255,.75)";
        copos.forEach(c => {
          c.y += c.v; c.x += Math.sin(t / 1600 + c.d) * .25;
          if (c.y > h) { c.y = -4; c.x = Math.random() * w; }
          ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 7); ctx.fill();
        });
      }
      requestAnimationFrame(bucle);
    })(0);
  }
})();
