# Juegos de Navidad · Salesianas Nervión

Web estática (sin compilación) con juegos y dinámicas de Navidad para las clases, por etapas.

## Dónde se cambia cada cosa
- **Juegos, listas de Spotify y herramientas:** `js/datos.js` (todo el contenido está ahí, con instrucciones al principio).
- **Escape room de la Inmaculada:** `js/escape.js` (preguntas, claves y textos; lo usan el candado y los sobres).
- **Aspecto de la portada:** `css/estilo.css`. Lógica: `js/app.js`.
- **Herramientas para el proyector:** `herramientas/` (marcador, ruleta, tarjetas, bingo, concurso, ¿qué falta?, candado). Estilo común en `herr.css` y `comun.js`.
- **Imprimibles A4:** `imprimir/` (estrellas del árbol, bingo humano, sobres del escape room).
- **Logo:** `img/logo-blanco.png` (logo monocromo del colegio). Original en color en `fuentes/`.

## Publicación
Vercel publica automáticamente al subir cambios a la rama principal.
