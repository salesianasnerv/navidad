/* Página de un juego: juego.html?id=furor&etapa=eso */
(function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const q = new URLSearchParams(location.search);
  const j = JUEGOS.find(x => x.id === q.get("id"));
  if (!j) { location.replace("index.html"); return; }
  let etapa = q.get("etapa");
  if (!j.etapas.includes(etapa)) etapa = j.etapas[0];
  const nombreEtapa = id => ETAPAS.find(x => x.id === id).nombre;
  document.title = j.titulo + " · Juegos de Navidad";
  document.body.classList.add("t-" + j.tipo);
  $("#volver").href = "index.html#" + etapa;
  $("#ic").textContent = j.icono || "🎄";
  $("#titulo").textContent = j.titulo;
  $("#resumen").textContent = j.resumen;
  $("#chips").innerHTML = `<span class="chip tipo">${esc(TIPOS[j.tipo])}</span>` +
    j.etapas.map(e => `<a class="chip etapa${e === etapa ? " on" : ""}" href="juego.html?id=${j.id}&etapa=${e}">${esc(nombreEtapa(e))}</a>`).join("") +
    (j.ipad ? '<span class="chip ipad">📱 iPad</span>' : "");

  const hs = j.herramientas || [];
  $("#acciones").innerHTML = hs.map((h, i) => {
    const ext = /^https?:/.test(h.url);
    return `<a class="boton${i ? " sec" : " grande"}" href="${esc(h.url)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${i ? "" : "▶ "}${esc(h.texto)}${ext ? " ↗" : ""}</a>`;
  }).join("");
  if (!hs.length) $("#acciones").remove();

  const nota = j.etapaNota && j.etapaNota[etapa];
  let h = `<div class="j-datos">
      <div class="dato"><b>⏱ Tiempo</b>${esc(j.tiempo)}</div>
      <div class="dato"><b>👥 Cómo se agrupan</b>${esc(j.grupos)}</div>
      <div class="dato ancho"><b>🎒 Material</b>${esc(j.material)}</div>
    </div>`;
  if (nota) h += `<div class="nota-etapa"><b>En ${esc(nombreEtapa(etapa))}:</b> ${nota}</div>`;
  h += `<h2>Cómo se juega</h2><ol class="j-pasos">${j.pasos.map(p => `<li><span>${p}</span></li>`).join("")}</ol>`;
  if (j.ideas) h += `<h2>${j.id === "carta" ? "Preguntas para proyectar" : "Ideas y consejos"}</h2><ul class="j-ideas">${j.ideas.map(p => `<li>${p}</li>`).join("")}</ul>`;
  if (j.autoria) h += `<p class="autoria">✍️ ${esc(j.autoria)}</p>`;
  $("#cuerpo").innerHTML = h;
})();
