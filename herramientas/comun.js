/* Cabecera común: botón volver, logo y pantalla completa. */
(function () {
  const t = document.body.dataset.titulo || document.title;
  let vuelta = document.body.dataset.volver || "../index.html";
  try { const r = new URL(document.referrer); if (r.origin === location.origin && /juego\.html/.test(r.pathname)) vuelta = document.referrer; } catch (e) {}
  const b = document.createElement("div");
  b.innerHTML = `<div class="luces" aria-hidden="true"></div><header class="barra no-imprimir">
    <a class="volver" href="${vuelta}"><span aria-hidden="true">←</span> Volver</a>
    <h1>${t}</h1>
    <button class="pant" type="button" id="pantalla">⛶ Pantalla completa</button>
    <span class="logo"><img src="../img/logo-blanco.png" alt="Salesianas Nervión"></span>
  </header>`;
  document.body.prepend(...b.children);
  const p = document.getElementById("pantalla");
  if (!document.documentElement.requestFullscreen) p.remove();
  else p.addEventListener("click", () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen());
})();
function barajar(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function leer(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
/* Pitido final sencillo con Web Audio (sin archivos). */
function pitido(veces = 3) {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    for (let i = 0; i < veces; i++) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "triangle"; o.frequency.value = 880;
      o.connect(g); g.connect(ac.destination);
      const t = ac.currentTime + i * .35;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.4, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .3);
      o.start(t); o.stop(t + .32);
    }
  } catch (e) {}
}
function campanita() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    [1318, 1568, 2093].forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine"; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
      const t = ac.currentTime + i * .09;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .9);
      o.start(t); o.stop(t + 1);
    });
  } catch (e) {}
}
