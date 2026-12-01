/* =====================================================================
   JUEGOS DE NAVIDAD · Salesianas Nervión
   Todo el contenido de la web está aquí. Para añadir o cambiar un juego,
   edita este archivo: cada juego es un objeto dentro de JUEGOS.

   Campos:
     id          identificador corto, sin espacios (se usa en el enlace #juego-id)
     titulo      nombre del juego
     etapas      ["infantil","primaria","eso","bach"]  (bach = CCFF y Bachillerato)
     tipo        "movimiento" | "musical" | "ingenio" | "manos" | "interior" | "equipo"
     tiempo      duración aproximada
     grupos      cómo se agrupa la clase
     material    lo que hay que preparar
     resumen     una frase para la tarjeta
     pasos       lista de pasos (texto con <b> permitido)
     ideas       consejos o variantes (opcional)
     etapaNota   { etapa: "texto" } adaptación para una etapa concreta (opcional)
     herramientas [{texto, url}] botones a herramientas o imprimibles (opcional)
     autoria     quién lo propuso (opcional)
   ===================================================================== */

const ETAPAS = [
  { id: "infantil", nombre: "Infantil", edades: "3 a 5 años", icono: "⭐" },
  { id: "primaria", nombre: "Primaria", edades: "1.º a 6.º", icono: "🔔" },
  { id: "eso", nombre: "ESO", edades: "1.º a 4.º", icono: "🎶" },
  { id: "bach", nombre: "CCFF y Bachillerato", edades: "Ciclos y Bach", icono: "✨" }
];

const TIPOS = {
  movimiento: "Movimiento",
  musical: "Musical",
  ingenio: "Ingenio",
  manos: "Manualidad",
  interior: "Para mirar dentro",
  equipo: "Por equipos"
};

const JUEGOS = [

  /* ---------------------------------------------------------------- TODAS */
  {
    id: "adornos",
    icono: "✂️",
    titulo: "Taller de adornos para la clase",
    etapas: ["infantil", "primaria", "eso", "bach"],
    tipo: "manos",
    tiempo: "45 a 60 min",
    grupos: "Toda la clase con el tutor o la tutora",
    material: "Lo que la clase decida: cartulina, papel de seda, piñas, lana, rollos de cartón, pegamento, tijeras, purpurina…",
    resumen: "La clase elige sus adornos, trae los materiales y los hace en equipo. Con lo que salga, se decora el aula.",
    pasos: [
      "Unos días antes, la clase elige qué adornos quiere hacer y se reparte quién trae cada material.",
      "El día de la fiesta se organizan pequeños equipos, cada uno con un adorno distinto.",
      "Al terminar, se decora la clase entre todos con lo que se ha hecho.",
      "Para cerrar: una foto de grupo con la clase ya decorada."
    ],
    etapaNota: {
      infantil: "Cadenetas de tiras de papel, estrellas con la huella de la mano y bolas de papel de seda arrugado. Mejor con material ya recortado.",
      primaria: "Guirnaldas de copos de nieve recortados, estrellas de palitos de helado o un belén de rollos de cartón.",
      eso: "Estrellas de papel en 3D, un árbol de pared con fotos de la clase o farolillos de papel.",
      bach: "Un árbol de pared con frases del grupo o una corona de Adviento con material reciclado."
    },
    ideas: [
      "Reutilizad material: rollos de cartón, revistas, botes de cristal.",
      "Si sobra tiempo, combinadlo con «El árbol de lo que realmente importa»."
    ],
    autoria: "Propuesta del profesorado"
  },
  {
    id: "amigo",
    icono: "💌",
    titulo: "Amigo invisible",
    etapas: ["primaria", "eso", "bach"],
    tipo: "interior",
    tiempo: "30 min",
    grupos: "Toda la clase",
    material: "Papelitos con los nombres, una caja o bolsa. Si hay regalo, el precio acordado.",
    resumen: "Cada uno tiene a alguien en secreto y le prepara una nota bonita (y, si la clase lo decide, un pequeño regalo).",
    pasos: [
      "Días antes, cada alumno saca un papelito con el nombre de un compañero o compañera. Es secreto.",
      "Cada uno escribe una nota para su amigo invisible: algo que le admira, algo que le agradece o un deseo para estas Navidades.",
      "El día de la fiesta se entregan las notas (y los regalos, si los hay) por turnos. Quien recibe intenta adivinar quién era su amigo invisible.",
      "Se termina con un aplauso para todos."
    ],
    etapaNota: {
      primaria: "Solo notas o un dibujo hecho a mano. Se puede sortear con nombres ya escritos por el tutor.",
      eso: "Si se hacen regalos, acordad un precio máximo y que no sea comida.",
      bach: "En 1.º Bach B lo han acordado con nota y regalo de 3 a 5 €, sin comida. Es el momento en que toda la clase está junta con la tutora."
    },
    ideas: [
      "Que la nota sea lo importante: el regalo es lo de menos.",
      "Cuidad que nadie se quede sin nota si falta algún alumno ese día."
    ],
    autoria: "Propuesta del profesorado (Bachillerato)"
  },

  /* ------------------------------------------------------------- INFANTIL */
  {
    id: "estatuas",
    icono: "💃",
    titulo: "Estatuas de Belén",
    etapas: ["infantil", "primaria"],
    tipo: "movimiento",
    tiempo: "15 min",
    grupos: "Toda la clase",
    material: "Villancicos y altavoz. Opcional: la ruleta de figuras en el proyector.",
    resumen: "Bailamos villancicos y, cuando para la música, nos convertimos en una figura del belén.",
    pasos: [
      "Suena un villancico y todos bailan por la clase.",
      "Cuando la música se para, la maestra dice una figura (o gira la ruleta): <b>pastor, oveja, ángel, estrella, Rey Mago, camello, burrito</b>…",
      "Todos se quedan quietos imitando esa figura, como estatuas, hasta que vuelve la música.",
      "Nadie queda eliminado: se trata de divertirse y de conocer las figuras del belén."
    ],
    ideas: [
      "Con los mayores de Infantil, al parar la música se pueden agrupar: «¡Rebaños de 3 ovejas!».",
      "Cerrad con una estatua de toda la clase: el belén completo."
    ],
    herramientas: [{ texto: "Ruleta de figuras", url: "herramientas/ruleta.html?set=belen" }]
  },
  {
    id: "escondido",
    icono: "👀",
    titulo: "¿Qué falta en el belén?",
    etapas: ["infantil"],
    tipo: "ingenio",
    tiempo: "15 min",
    grupos: "Toda la clase, en asamblea",
    material: "Proyector. También se puede jugar con figuras reales del belén encima de una mesa.",
    resumen: "Miramos bien los dibujos, cerramos los ojos… y uno desaparece. ¿Cuál falta?",
    pasos: [
      "Abrid la herramienta en el proyector y elegid cuántos dibujos queréis (4 para los pequeños, 8 para los mayores).",
      "Los niños miran los dibujos y dicen sus nombres en voz alta.",
      "Pulsad «¡Ojos cerrados!»: la pantalla se tapa y desaparece un dibujo.",
      "Al abrir los ojos, adivinan cuál falta. Pulsad «¿Cuál era?» para comprobarlo."
    ],
    ideas: [
      "Versión sin pantalla: figuras del belén en una mesa y una tela para taparlas.",
      "Con los mayores, cambiad dos dibujos de sitio en vez de quitar uno."
    ],
    herramientas: [{ texto: "Abrir el juego", url: "herramientas/escondido.html" }]
  },
  {
    id: "caja-sentidos",
    icono: "🎁",
    titulo: "La caja de los sentidos",
    etapas: ["infantil"],
    tipo: "ingenio",
    tiempo: "15 a 20 min",
    grupos: "Toda la clase en corro",
    material: "Una caja o bolsa de tela que no deje ver lo de dentro. Objetos de Navidad: piña, cascabel, espumillón, bola de árbol, pandereta, naranja, rama de canela, polvorón envuelto, figura del belén.",
    resumen: "Metemos la mano sin mirar, tocamos, olemos y adivinamos qué cosa de Navidad hay dentro.",
    pasos: [
      "Nos sentamos en corro y presentamos la caja misteriosa.",
      "Un niño mete la mano sin mirar y describe lo que toca: ¿es blandito, pincha, es frío, suena?",
      "La clase intenta adivinarlo. Después se saca y se enseña.",
      "Ronda de olfato: con los ojos cerrados, olemos la naranja, la canela o la piña.",
      "Ronda de oído: la maestra hace sonar algo escondido (cascabel, pandereta, papel de regalo) y adivinamos."
    ],
    ideas: [
      "Aprovechad para hablar de por qué cada cosa nos recuerda a la Navidad."
    ]
  },
  {
    id: "cuento-motor",
    icono: "🐑",
    titulo: "Cuento motor: camino de Belén",
    etapas: ["infantil"],
    tipo: "movimiento",
    tiempo: "15 min",
    grupos: "Toda la clase, con espacio para moverse",
    material: "Ninguno. Opcional: un villancico suave para el final.",
    resumen: "La maestra cuenta la historia y los niños la viven con el cuerpo, como si fueran de viaje a Belén.",
    pasos: [
      "«María y José se ponen en camino. Van con su burrito, trota que trota…» → <b>trotamos por la clase</b>.",
      "«Suben una montaña muy alta» → <b>andamos levantando mucho las rodillas</b>.",
      "«Sopla un viento muy frío, ¡brrr!» → <b>nos abrazamos y tiritamos</b>.",
      "«Cruzan un río saltando de piedra en piedra» → <b>saltamos con los pies juntos</b>.",
      "«En el campo hay ovejitas» → <b>andamos a gatas diciendo «beee»</b>.",
      "«En el cielo brilla una estrella enorme» → <b>nos estiramos de puntillas y la señalamos</b>.",
      "«Un ángel canta: ¡Gloria a Dios!» → <b>abrimos los brazos como alas y cantamos «¡Gloria!»</b>.",
      "«Por fin llegan al portal. Ha nacido Jesús y está dormido» → <b>nos sentamos, lo mecemos en brazos y hacemos «shhh»</b>.",
      "Terminamos tumbados, respirando despacio, mientras suena un villancico suave."
    ],
    ideas: ["Repetidlo una segunda vez más rápido: les encanta."]
  },
  {
    id: "estrellas-perdidas",
    icono: "⭐",
    titulo: "Las estrellas perdidas",
    etapas: ["infantil"],
    tipo: "movimiento",
    tiempo: "15 min",
    grupos: "Toda la clase, o en equipos por colores",
    material: "Estrellas de cartulina de 3 o 4 colores (unas 5 por niño), escondidas antes por la clase.",
    resumen: "Los Reyes Magos han perdido las estrellas que les guiaban. ¡Hay que encontrarlas por la clase!",
    pasos: [
      "Antes de que entren los niños, se esconden las estrellas por la clase (a su altura y a la vista).",
      "Se cuenta el problema: los Reyes Magos han perdido sus estrellas y sin ellas no encuentran el camino a Belén.",
      "Cada equipo busca solo las estrellas de su color.",
      "Al final, contamos las estrellas de cada equipo y las pegamos juntas en una pared o en una ventana: un cielo para los Reyes."
    ],
    ideas: ["Si se escriben números en las estrellas, los mayores pueden ordenarlas."]
  },
  {
    id: "web-angelito",
    icono: "👼",
    titulo: "Juegos del Angelito Burlón",
    etapas: ["infantil", "primaria"],
    tipo: "ingenio",
    tiempo: "Lo que queráis",
    grupos: "Toda la clase con el proyector",
    material: "Proyector u ordenador.",
    resumen: "Los juegos digitales del cuento de Adviento: memory, puzle, laberinto, colorea, busca y encuentra…",
    pasos: [
      "Abrid la web del Angelito Burlón en el proyector y entrad en «Juegos».",
      "Los niños salen por turnos a jugar o la clase entera dice la respuesta en voz alta."
    ],
    herramientas: [{ texto: "Abrir la web del Angelito", url: "https://angelito-burlon.vercel.app/#juego" }]
  },

  /* ------------------------------------------------------------- PRIMARIA */
  {
    id: "bingo",
    icono: "🎄",
    titulo: "Bingo de Navidad",
    etapas: ["infantil", "primaria"],
    tipo: "ingenio",
    tiempo: "20 a 30 min",
    grupos: "Individual o por parejas",
    material: "Proyector, cartones impresos (los genera la web) y algo para marcar: lápiz, garbanzos, pegatinas…",
    resumen: "Un bingo con dibujos de Navidad: en la pantalla sale un dibujo y quien lo tenga en su cartón lo marca.",
    pasos: [
      "Imprimid los cartones desde la herramienta: cada cartón sale distinto (2 por folio).",
      "Abrid el bingo en el proyector y pulsad «Sacar» para que salga un dibujo.",
      "Quien lo tenga en su cartón lo marca. El primero que completa una fila dice «¡Línea!» y quien complete el cartón entero, «¡Bingo!».",
      "Comprobad con el panel de dibujos que ya han salido."
    ],
    etapaNota: {
      infantil: "Cartones de 9 dibujos (3×3) y solo a cartón lleno.",
      primaria: "Cartones de 16 dibujos (4×4). En 5.º y 6.º, la profe lee la palabra sin enseñar el dibujo."
    },
    herramientas: [{ texto: "Abrir el bingo e imprimir cartones", url: "herramientas/bingo.html" }]
  },
  {
    id: "quiz",
    icono: "❓",
    titulo: "¿Quién sabe más de la Navidad?",
    etapas: ["primaria"],
    tipo: "equipo",
    tiempo: "30 min",
    grupos: "4 a 6 equipos",
    material: "Proyector. Cada equipo necesita un folio o una pizarrita para escribir la respuesta.",
    resumen: "Un concurso de preguntas sobre la Navidad, el belén, las tradiciones y nuestra casa salesiana.",
    pasos: [
      "Formad los equipos y que cada uno se ponga un nombre navideño.",
      "En el proyector aparece una pregunta con cuatro respuestas.",
      "Cada equipo escribe la letra en su folio. A la de tres, todos la levantan.",
      "Pulsad «Ver respuesta» y sumad los puntos en el marcador de la misma pantalla."
    ],
    ideas: [
      "En 1.º y 2.º, leed la pregunta en voz alta y que respondan levantando la mano.",
      "Podéis saltar preguntas con «Siguiente» si alguna no os encaja."
    ],
    herramientas: [{ texto: "Abrir el concurso", url: "herramientas/quiz.html" }]
  },
  {
    id: "mimica",
    icono: "🎭",
    titulo: "Mímica y dibujos navideños",
    etapas: ["primaria"],
    tipo: "equipo",
    tiempo: "20 a 30 min",
    grupos: "2 a 4 equipos",
    material: "Proyector y la pizarra de tiza o un papel grande para dibujar.",
    resumen: "Un compañero ve una palabra en secreto y la representa con mímica o la dibuja. Su equipo tiene que adivinarla.",
    pasos: [
      "Sale un representante del equipo. Solo él mira la pantalla (los demás, de espaldas o con los ojos tapados).",
      "Pulsad «Empezar»: aparece la palabra y corre el tiempo (60 segundos).",
      "La representa con mímica o la dibuja en la pizarra, sin hablar ni escribir letras.",
      "Si aciertan, «¡Acierto!» y sale otra palabra. Si no la sabe hacer, «Pasar»."
    ],
    ideas: ["Alternad: una ronda de mímica y otra de dibujo."],
    herramientas: [{ texto: "Tarjetas de mímica", url: "herramientas/tarjetas.html?mazo=primaria" }]
  },
  {
    id: "mini-furor",
    icono: "🎤",
    titulo: "Mini FUROR de villancicos",
    etapas: ["primaria"],
    tipo: "musical",
    tiempo: "30 a 40 min",
    grupos: "Dos equipos",
    material: "Ordenador, altavoces, villancicos, marcador. Opcional: panderetas y zambombas.",
    resumen: "La versión para Primaria del FUROR: continuar el villancico, cantarlo con una sola vocal y el teléfono musical.",
    pasos: [
      "<b>Grito de guerra (5 min).</b> Cada equipo se inventa un nombre navideño y un grito. Gana el más animado.",
      "<b>¡Continúa el villancico! (10 min).</b> Suena un villancico y se para de golpe. Una pareja del equipo tiene que seguir cantando. 2 puntos si aciertan.",
      "<b>¡Con una sola vocal! (10 min).</b> El equipo canta un trozo de villancico solo con la A (o la E, la I…). El otro equipo adivina cuál es.",
      "<b>El teléfono musical (10 min).</b> En fila, el primero oye una frase de un villancico y la pasa cantando bajito. El último la canta en voz alta. 10 puntos si llega bien.",
      "Termina con un villancico cantado por toda la clase."
    ],
    ideas: [
      "Villancicos que se saben casi todos: «Los peces en el río», «Campana sobre campana», «Ande, ande, ande, la Marimorena», «El tamborilero», «Hacia Belén va una burra», «Noche de paz»."
    ],
    herramientas: [
      { texto: "Marcador y cronómetro", url: "herramientas/marcador.html" },
      { texto: "Ruleta de villancicos", url: "herramientas/ruleta.html?set=villancicos" }
    ],
    autoria: "Adaptado del FUROR de Mariola"
  },
  {
    id: "christmas",
    icono: "✉️",
    titulo: "Un detalle para alguien especial",
    etapas: ["primaria", "eso", "bach"],
    tipo: "manos",
    tiempo: "40 min",
    grupos: "Individual",
    material: "Cartulinas, rotuladores, pegamento, recortes, lana, purpurina… para hacer un adorno o un christmas.",
    resumen: "Cada uno hace a mano un adorno o una tarjeta de Navidad para una persona importante en su vida, con una dedicatoria.",
    pasos: [
      "Cada alumno piensa en una persona especial: alguien de su familia, un amigo, un compañero…",
      "Hace a mano un adorno para el árbol o un christmas, decorándolo como quiera.",
      "Escribe una dedicatoria: por qué esa persona es importante, qué le agradece o qué le desea esta Navidad.",
      "Cierre: hablamos de lo importante que es demostrar cariño con pequeños gestos. Cada uno se lleva su detalle para entregarlo."
    ],
    etapaNota: {
      primaria: "En los primeros cursos, dadles la tarjeta ya doblada y una frase de inicio: «Te quiero dar las gracias por…»."
    },
    autoria: "Propuesta de Pepa"
  },
  {
    id: "arbol",
    icono: "🌟",
    titulo: "El árbol de lo que realmente importa",
    etapas: ["primaria", "eso", "bach"],
    tipo: "interior",
    tiempo: "30 min",
    grupos: "Individual y puesta en común",
    material: "Estrellas o bolas de cartulina de tres colores (hay plantilla para imprimir) y un árbol: dibujado en papel continuo, de ramas o el de la clase.",
    resumen: "Si esta Navidad no pudieras pedir nada material, ¿qué pedirías? Cada uno cuelga tres estrellas en el árbol de la clase.",
    pasos: [
      "Empezamos con una pregunta: <b>«Si esta Navidad no pudieras pedir nada material, ¿qué pedirías?»</b>. Dejamos un momento de silencio.",
      "Cada alumno recibe tres estrellas o bolas de colores distintos.",
      "En la <b>primera</b> escribe algo que agradece de este año.",
      "En la <b>segunda</b>, algo que desea para otra persona.",
      "En la <b>tercera</b>, algo que quiere cambiar o mejorar de sí mismo.",
      "Las cuelgan en el árbol. Quien quiera puede leer alguna en voz alta."
    ],
    etapaNota: {
      primaria: "En los primeros cursos, pueden dibujar en vez de escribir."
    },
    herramientas: [{ texto: "Plantilla de estrellas y bolas", url: "imprimir/estrellas.html" }],
    autoria: "Propuesta de Pepa"
  },

  /* ------------------------------------------------------------------ ESO */
  {
    id: "furor",
    icono: "🎶",
    titulo: "FUROR navideño: ¡que empiece el espectáculo!",
    etapas: ["eso", "bach"],
    tipo: "musical",
    tiempo: "85 a 90 min",
    grupos: "Dos grandes equipos (algunas pruebas por parejas o representantes)",
    material: "Ordenador, proyector, altavoces, villancicos y canciones, cronómetro y marcador. Los alumnos pueden traer gafas, gorros, panderetas, zambombas…",
    resumen: "Concurso musical por equipos en 8 fases: memoria, creatividad, baile y mucho humor, en versión navideña. El profesor es el presentador y la presentación va en pantalla.",
    pasos: [
      "<b>¡Que se oiga ese grito! (5 min · 5 puntos).</b> Cada equipo inventa un nombre y un grito de guerra en 2 minutos y lo presenta. Se valora originalidad, coordinación y entusiasmo.",
      "<b>¡Continúa la canción! (10 min · 10 puntos). Por parejas.</b> Suena una canción o un villancico y se corta de golpe. La pareja sigue cantando. 2 puntos si aciertan y 1 más si completan la frase siguiente. Si fallan, rebota al otro equipo.",
      "<b>¡Canta con una sola vocal! (8 min · 10 puntos). Grupos pequeños.</b> Cada equipo recibe una canción y una vocal. En 2 minutos la adaptan y la cantan solo con esa vocal. 5 puntos si el otro equipo la adivina y 5 para la mejor interpretación.",
      "<b>¡Dime una canción que…! (10 min · 10 puntos). Por parejas.</b> La ruleta lanza una palabra (NOCHE, ESTRELLA, PAZ, CORAZÓN…). En 10 segundos, la pareja canta un trozo de una canción que la contenga.",
      "<b>¡FUROR DANCE! (15 min · 20 puntos). Equipos completos.</b> La misma canción sorpresa para los dos equipos. 8 minutos para preparar una coreografía de 2 minutos: participan todos, al menos tres movimientos distintos, un cambio de formación y un momento coordinado. Puntos: originalidad 5, coordinación 5, aprovechar la música 4, participación 3, energía 3.",
      "<b>¡El teléfono musical! (10 min · 10 puntos). En fila.</b> El primero oye una frase de una canción y la pasa cantando bajito. El último la canta. 10 puntos si llega bien, 5 si llega a medias.",
      "<b>¡El gran popurrí! (15 min · 20 puntos).</b> Cada equipo recibe cinco canciones y en 5 minutos prepara un popurrí de 2 minutos mezclando trozos, cantando y bailando. Puntos: interpretación, creatividad, coordinación y capacidad de animar (5 cada uno).",
      "<b>¡La batalla final: turrón duro contra turrón blando! (10 a 15 min · 20 puntos).</b> Se deshacen los equipos y se sortean dos nuevos con papelitos o con la ruleta. Cada uno recibe una canción sorpresa y tiene 3 minutos para preparar una actuación con canto, baile y puesta en escena. Puntos: originalidad, coordinación, actitud y espectáculo (5 cada uno).",
      "Se anuncia el equipo ganador… ¡y que no falte el mítico grito de FUROR para cerrar!"
    ],
    ideas: [
      "El profesor es el maestro de ceremonias: presenta cada prueba, controla tiempos y música, lleva el marcador y mantiene el suspense.",
      "La batalla final se sortea para que los equipos se mezclen y nadie se quede fuera. Si os gusta más, se puede hacer por cursos o por filas de la clase.",
      "Si solo tenéis 55 minutos, quedaos con las pruebas 1, 2, 4, 5 y 8.",
      "<b>En pantalla:</b> el botón «Empezar el FUROR» abre la presentación de Mariola con todas las fases, una detrás de otra. Cada fase trae lo que necesita (reloj, ruleta de palabras, sorteo de villancicos y vocales, frases para el teléfono, reparto del popurrí y sorteo de equipos) y el marcador va siempre abajo. Tiene versión navideña (villancicos) y versión original (canciones).",
      "<b>Con iPad:</b> la presentación también funciona en un iPad, por si la lleva un alumno ayudante."
    ],
    ipad: true,
    herramientas: [
      { texto: "Empezar el FUROR", url: "herramientas/furor.html" }
    ],
    autoria: "Propuesta de Mariola"
  },
  {
    id: "timesup",
    icono: "⏱️",
    titulo: "Time's Up navideño",
    etapas: ["eso", "bach"],
    tipo: "equipo",
    tiempo: "40 a 50 min",
    grupos: "Seis equipos",
    material: "Proyector (las tarjetas y el reloj salen en pantalla) o tarjetas impresas y un cronómetro.",
    resumen: "Las mismas tarjetas en tres rondas: primero se explican, luego con una sola palabra y al final con mímica.",
    pasos: [
      "Se divide la clase en seis equipos. En cada turno, un representante tiene <b>40 segundos</b> para que su equipo adivine el mayor número de tarjetas.",
      "<b>Primera ronda: descripción libre.</b> Se puede explicar sin decir las palabras de la tarjeta ni sus derivados.",
      "<b>Segunda ronda: una sola palabra.</b> Solo una pista de una palabra por tarjeta.",
      "<b>Tercera ronda: mímica.</b> Sin hablar ni hacer sonidos.",
      "Cada tarjeta acertada suma un punto. Al acabar la ronda, se vuelven a mezclar todas para la siguiente."
    ],
    ideas: [
      "Quien sale al frente es el único que mira la pantalla: el resto del equipo, de espaldas a ella.",
      "Hay un mazo para ESO y otro para Bachillerato, con referencias al cole y a la Navidad. Se pueden imprimir.",
      "<b>Con iPad:</b> quien sale a explicar abre las tarjetas en su iPad y su equipo no ve la pantalla. Así no hace falta proyector y cada grupo puede jugar a su ritmo (pon «Equipos: 1» para que cada iPad lleve su propia cuenta)."
    ],
    ipad: true,
    herramientas: [
      { texto: "Tarjetas ESO (proyector o iPad)", url: "herramientas/tarjetas.html?mazo=eso" },
      { texto: "Tarjetas CCFF y Bach (proyector o iPad)", url: "herramientas/tarjetas.html?mazo=bach" }
    ],
    autoria: "Propuesta de Pepa"
  },
  {
    id: "bingo-humano",
    icono: "✍️",
    titulo: "Bingo humano: busca a alguien que…",
    etapas: ["eso", "bach"],
    tipo: "movimiento",
    tiempo: "25 min",
    grupos: "Toda la clase, moviéndose por el aula",
    material: "Un cartón por alumno (se imprime desde la web) y música ambiente suave.",
    resumen: "Hay que encontrar compañeros que cumplan cada casilla y conseguir su firma. Ideal para conocerse mejor.",
    pasos: [
      "<b>Reparto e instrucciones (3 min).</b> Cada alumno recibe un cartón. No vale firmar en el propio cartón. <b>Regla de oro:</b> cada persona solo puede firmar una casilla de tu cartón.",
      "<b>Búsqueda (12 min).</b> Con música suave, se levantan y se preguntan unos a otros hasta encontrar quién cumple cada casilla.",
      "<b>¡Línea! y ¡Bingo! (2 min).</b> Quien completa una fila, columna o diagonal grita «¡Línea!» y quien completa el cartón, «¡Bingo!». Se puede seguir unos minutos para que la mayoría lo complete.",
      "<b>Puesta en común (5 a 8 min).</b> Ya sentados, se leen casillas al azar y quien firmó cuenta la anécdota."
    ],
    ideas: [
      "El profesor también juega: que le pidan firmar alguna casilla.",
      "La web tiene un cartón navideño. El cartón original de 1.º Bach está en la carpeta de la fiesta.",
      "<b>Con iPad:</b> cada alumno abre el cartón en su iPad, escribe su nombre y, al tocar una casilla, apunta quién la cumple. El iPad no deja firmar el propio cartón ni repetir persona, y avisa cuando hay ¡Línea! o ¡Bingo!."
    ],
    herramientas: [
      { texto: "📱 Jugar en el iPad", url: "herramientas/bingo-humano.html" },
      { texto: "Cartón para imprimir", url: "imprimir/bingo-humano.html" }
    ],
    ipad: true,
    autoria: "Propuesta del profesorado (Bachillerato)"
  },
  {
    id: "escape",
    icono: "🔐",
    titulo: "Escape room: el misterio de la Inmaculada",
    etapas: ["eso", "bach"],
    tipo: "equipo",
    tiempo: "50 a 60 min",
    grupos: "Equipos de 4 o 5",
    material: "Los cinco sobres impresos por equipo (los genera la web), las imágenes de las obras en el proyector y la pantalla del candado.",
    resumen: "Hay que recuperar un documento perdido con las claves del dogma de la Inmaculada de 1854, con Murillo, Velázquez, Pacheco y Sevilla de por medio.",
    pasos: [
      "Imprimid los sobres: uno por prueba y por equipo. Cada equipo empieza con el sobre 1 y su mensaje de misión.",
      "Al resolver una prueba, el equipo obtiene una clave y la escribe en el candado del proyector (o se la dice al profesor). Si es correcta, recibe el sobre siguiente.",
      "<b>El lenguaje secreto de los símbolos:</b> la luna, las estrellas, la serpiente…",
      "<b>Murillo y la ciudad de la Inmaculada.</b>",
      "<b>Dos pintores, una misma creencia:</b> Velázquez y Murillo.",
      "<b>Sevilla, defensora de la Inmaculada:</b> ordenar los hechos desde el siglo XVII hasta 1854.",
      "<b>El documento perdido:</b> qué significa realmente la Inmaculada y quién proclamó el dogma.",
      "<b>Cierre:</b> puesta en común y una última pregunta: «¿Por qué creéis que el arte fue tan importante para transmitir y difundir la devoción a la Inmaculada?»"
    ],
    ideas: [
      "Las soluciones están al final del archivo de sobres (hoja para el profesor).",
      "Con ESO, dad una pista por prueba si un equipo se atasca más de 5 minutos.",
      "<b>Con iPad:</b> cada equipo abre el escape room en un iPad, escribe su nombre y va resolviendo los sobres en pantalla: las respuestas forman la clave y el candado se abre solo. Al final sale el tiempo total, para saber qué equipo ha ganado. Las obras se abren con un botón."
    ],
    ipad: true,
    herramientas: [
      { texto: "📱 Jugar en el iPad", url: "herramientas/escape.html" },
      { texto: "Sobres para imprimir", url: "imprimir/escape-sobres.html" },
      { texto: "Candado para el proyector", url: "herramientas/candado.html" }
    ],
    autoria: "Propuesta de Pepa"
  },

  /* ------------------------------------------------------ CCFF y BACH */
  {
    id: "tarro",
    icono: "🍯",
    titulo: "El tarro de la gratitud",
    etapas: ["eso", "bach"],
    tipo: "interior",
    tiempo: "25 min",
    grupos: "Individual y puesta en común",
    material: "Tres pósits por alumno y un tarro de cristal.",
    resumen: "Tres pósits para dar las gracias: por alguien de la clase, por algo de este curso y por algo pequeño que nos hace felices.",
    pasos: [
      "Cada alumno recibe tres pósits y completa estas frases:",
      "«Doy gracias por una persona de esta clase que…»",
      "«Algo que me ha pasado este curso y por lo que estoy agradecido es…»",
      "«Algo pequeño que me hace feliz y que a veces no valoro es…»",
      "Antes de meterlo en el tarro, quien quiera lo lee en voz alta. También se pueden leer al azar desde el tarro."
    ],
    ideas: ["Guardad el tarro en clase y volved a leerlo en un momento difícil del curso."],
    autoria: "Propuesta del profesorado (Bachillerato)"
  },
  {
    id: "viaje",
    icono: "🧭",
    titulo: "Mi viaje por este curso",
    etapas: ["bach"],
    tipo: "interior",
    tiempo: "30 min",
    grupos: "Individual, grupos de 3 o 4 y puesta en común",
    material: "La pizarra dividida en cuatro partes, folios.",
    resumen: "Una parada a mitad de camino: qué me sale bien, qué me cuesta, qué he descubierto y qué necesito.",
    pasos: [
      "Se divide la pizarra en cuatro apartados y cada alumno reflexiona en un folio:",
      "<b>Lo que me está saliendo bien.</b> ¿En qué materia estoy creciendo? ¿Por qué?",
      "<b>Lo que me está costando.</b> ¿Qué situación o asignatura me está suponiendo un reto? ¿Por qué?",
      "<b>Lo que he descubierto.</b> ¿Qué he aprendido sobre mi forma de estudiar?",
      "<b>Lo que necesito.</b> ¿Qué podría ayudarme a mejorar?",
      "En grupos de 3 o 4 comparten sus respuestas y después se hace una puesta en común con toda la clase."
    ],
    ideas: [
      "Pensada para un grupo de 1.º Bach algo desanimado con los resultados: el objetivo es animarlos, que se conozcan y se apoyen.",
      "En Ciclos Formativos, centrad la reflexión en las prácticas y los módulos."
    ],
    autoria: "Propuesta del profesorado (Bachillerato)"
  },
  {
    id: "carta",
    icono: "📝",
    titulo: "Una carta que nunca escribí",
    etapas: ["bach"],
    tipo: "interior",
    tiempo: "25 min",
    grupos: "Individual",
    material: "Un folio y un sobre por alumno. Música instrumental suave.",
    resumen: "A veces hay cosas importantes que sentimos pero nunca decimos. Hoy las escribimos.",
    pasos: [
      "El profesor explica que a veces hay cosas importantes que sentimos pero que nunca llegamos a decir.",
      "Cada alumno elige libremente a una persona: alguien a quien dar las gracias, pedir perdón, expresar cariño o decir algo que nunca se ha atrevido a compartir.",
      "Se proyectan unas preguntas de ayuda (abajo, en «Ideas»).",
      "Durante 15 minutos escriben su carta en silencio. No hay que leerla ni compartirla con nadie. La guardan en el sobre."
    ],
    ideas: [
      "¿Hay alguien que haya hecho algo importante por ti y a quien nunca se lo hayas agradecido?",
      "¿Qué te gustaría decirle a alguien que te ha ayudado en un momento difícil?",
      "¿Hay alguna conversación que tengas pendiente?",
      "¿Qué te gustaría que una persona importante para ti supiera?"
    ],
    autoria: "Propuesta de Pepa"
  },
  /* ------------------------------------------------ AÑADIDOS 1 DIC 2026 */
  {
    id: "dos-verdades",
    icono: "🤥",
    titulo: "Dos verdades y una mentira",
    etapas: ["primaria", "eso", "bach"],
    tipo: "ingenio",
    tiempo: "15 a 30 min",
    grupos: "Toda la clase",
    material: "Nada. Si queréis, el proyector para sortear turnos y sacar temas.",
    resumen: "Cada uno cuenta tres cosas de sus Navidades o sus regalos: dos son verdad y una es inventada. La clase vota cuál es la mentira.",
    pasos: [
      "Por turnos, cada alumno dice <b>tres cosas</b> sobre sus Navidades pasadas o sus regalos: dos reales y una inventada.",
      "La clase <b>levanta la mano</b> para votar cuál cree que es la mentira: «¿Quién cree que es la primera? ¿Y la segunda?…».",
      "El alumno descubre cuál era la mentira. Si ha engañado a la mayoría, se lleva un aplauso.",
      "Pasa al siguiente. Es muy rápido y salen anécdotas muy graciosas."
    ],
    ideas: [
      "Con «Siguiente alumno» la pantalla sortea un número de lista sin repetir, para que nadie se escape.",
      "Si alguien se queda en blanco, «Tema sorpresa» le da una idea: el peor regalo, una cena de Nochebuena, lo que encontró en el roscón…",
      "La mentira funciona mejor si es creíble y alguna verdad parece mentira.",
      "Dad un minuto para pensar antes de empezar (hay reloj en la herramienta)."
    ],
    etapaNota: {
      primaria: "En 1.º y 2.º, mejor solo dos frases: una verdad y una mentira. Que lo piensen con calma y se lo digan antes al oído al profe.",
      eso: "<b>Con iPad:</b> cada alumno escribe sus tres frases en «Mis tres frases», pulsa «Mezclar» para que la mentira no salga siempre en el mismo sitio y las lee desde su iPad.",
      bach: "<b>Con iPad:</b> cada alumno escribe sus tres frases en «Mis tres frases», pulsa «Mezclar» y las lee desde su iPad. Al final, «Descubrir la mentira» la marca en rojo."
    },
    ipad: true,
    herramientas: [
      { texto: "Sorteo de turnos y temas", url: "herramientas/dos-verdades.html" },
      { texto: "Mis tres frases (iPad)", url: "herramientas/dos-verdades.html?modo=ipad" }
    ]
  },
  {
    id: "stop",
    icono: "✋",
    titulo: "¡Stop! navideño",
    etapas: ["primaria", "eso", "bach"],
    tipo: "ingenio",
    tiempo: "20 a 30 min",
    grupos: "Individual (o por parejas)",
    material: "Un folio y un lápiz por alumno (hay tabla para imprimir). El proyector para sacar la letra y ver el reloj.",
    resumen: "El «Alto el lápiz» de toda la vida con categorías de Navidad: personaje, comida o dulce, canción, regalo y adorno. Un minuto por letra.",
    pasos: [
      "Cada uno dibuja en un folio una tabla con las categorías: <b>Personaje, Comida o dulce, Canción, Regalo, Adorno</b> (o usa la tabla impresa).",
      "Alguien dice el abecedario en silencio hasta que otro grita «¡Stop!». En la pantalla: pulsad «Abecedario», las letras corren, y al gritar «¡Stop!» se pulsa el botón.",
      "Con la letra que ha salido, hay <b>1 minuto</b> para rellenar todas las casillas con palabras que empiecen por esa letra.",
      "Cuando suena el reloj: ¡lápices arriba! Se corrige en voz alta: <b>10 puntos</b> si nadie más la ha puesto, <b>5</b> si se repite y <b>0</b> si está vacía.",
      "Otra letra y otra ronda. Gana quien más puntos sume al final."
    ],
    ideas: [
      "La pantalla no saca letras difíciles (K, Ñ, W, X, Y, Z) y recuerda las que ya han salido para no repetirlas.",
      "Ejemplos con la C: Camello · Castañas · Campana sobre campana · Cuento · Corona.",
      "Si hay dudas, la clase vota si una respuesta vale."
    ],
    etapaNota: {
      primaria: "Mejor desde 2.º. En los primeros cursos, tres categorías (Personaje, Comida, Adorno) y 2 minutos por letra. Se puede jugar por parejas.",
      eso: "<b>Con iPad:</b> en «Mi tabla en el iPad» cada alumno escribe la letra que sale en el proyector y rellena la tabla con su propio minuto. Después marca sus puntos y lleva la cuenta de las rondas.",
      bach: "<b>Con iPad:</b> en «Mi tabla en el iPad» cada alumno rellena su tabla con su minuto y apunta sus puntos. Podéis añadir de viva voz una categoría difícil: «Película de Navidad»."
    },
    ipad: true,
    herramientas: [
      { texto: "Letra y reloj para el proyector", url: "herramientas/stop.html" },
      { texto: "Mi tabla en el iPad", url: "herramientas/stop.html?modo=ipad" },
      { texto: "Tabla para imprimir", url: "imprimir/stop.html" }
    ]
  },
  {
    id: "pictionary",
    icono: "🎨",
    titulo: "Pictionary navideño por equipos",
    etapas: ["primaria", "eso", "bach"],
    tipo: "equipo",
    tiempo: "25 a 40 min",
    grupos: "Dos grandes equipos",
    material: "La pizarra de la clase (dividida en dos mitades) y tizas o rotuladores. El portátil del profe o un móvil para las tarjetas y el reloj.",
    resumen: "Un dibujante de cada equipo sale a la vez a la pizarra y dibuja la misma tarjeta: una película, canción o personaje de Navidad. Gana el punto el primer equipo que lo adivina.",
    pasos: [
      "Dividid la clase en <b>dos grandes equipos</b> y la pizarra en dos mitades, una para cada uno.",
      "Sale un representante de cada equipo <b>a la vez</b>. Los dos leen la misma tarjeta: en la pantalla se mantiene pulsado «Ver» y solo miran ellos dos.",
      "La clase sí puede saber la categoría (película, canción, personaje, comida o cosa de Navidad), que se queda a la vista.",
      "Pulsad «¡A dibujar!»: tienen minuto y medio para dibujarla <b>sin hablar ni escribir letras ni números</b>.",
      "El primer equipo que la adivina gana el punto. Salen dos dibujantes nuevos con otra tarjeta."
    ],
    ideas: [
      "Ejemplos de tarjetas: <i>Solo en casa</i>, <i>El Grinch</i>, <i>Roscón de Reyes</i>, «Los peces en el río», Rey Baltasar…",
      "Si proyectáis desde el portátil, la tarjeta solo se ve mientras se mantiene pulsado el botón «Ver». También se puede abrir esta página en el móvil del profe y enseñárselo a los dos dibujantes.",
      "Las tarjetas se pueden imprimir y recortar para jugar sin pantalla.",
      "Hay dos mazos: uno para Primaria y otro para ESO, CCFF y Bach."
    ],
    etapaNota: {
      primaria: "Usad el mazo de Primaria y 2 minutos por tarjeta. En 1.º y 2.º, cosas de Navidad y personajes, mejor que películas y canciones."
    },
    herramientas: [
      { texto: "Tarjetas, reloj y marcador", url: "herramientas/pictionary.html?mazo=primaria" }
    ]
  }
];

/* Orden en que aparecen los juegos en cada etapa (los que no estén, van al final). */
const ORDEN = {
  infantil: ["estatuas", "escondido", "bingo", "caja-sentidos", "cuento-motor", "estrellas-perdidas", "adornos", "web-angelito"],
  primaria: ["quiz", "bingo", "mini-furor", "pictionary", "stop", "mimica", "dos-verdades", "estatuas", "arbol", "christmas", "amigo", "adornos", "web-angelito"],
  eso: ["furor", "timesup", "pictionary", "stop", "bingo-humano", "dos-verdades", "escape", "tarro", "arbol", "christmas", "amigo", "adornos"],
  bach: ["timesup", "dos-verdades", "bingo-humano", "stop", "pictionary", "tarro", "viaje", "carta", "escape", "furor", "arbol", "christmas", "amigo", "adornos"]
};

const HERRAMIENTAS = [
  { titulo: "Marcador y cronómetro", texto: "Puntos para 2 a 6 equipos y reloj con aviso.", url: "herramientas/marcador.html", icono: "🏆" },
  { titulo: "Ruleta", texto: "Palabras, villancicos, figuras del belén o tu propia lista.", url: "herramientas/ruleta.html", icono: "🎡" },
  { titulo: "Tarjetas con reloj", texto: "Time's Up y mímica, con mazos por etapa.", url: "herramientas/tarjetas.html", icono: "⏱️" },
  { titulo: "Bingo de Navidad", texto: "Saca dibujos en el proyector e imprime cartones.", url: "herramientas/bingo.html", icono: "🎄" },
  { titulo: "Concurso de preguntas", texto: "Sobre la Navidad, el belén y la casa salesiana.", url: "herramientas/quiz.html", icono: "❓" },
  { titulo: "¿Qué falta en el belén?", texto: "Juego de memoria para Infantil.", url: "herramientas/escondido.html", icono: "👀" },
  { titulo: "Candado del escape room", texto: "Comprueba las claves de los equipos.", url: "herramientas/candado.html", icono: "🔒" },
  { titulo: "Escape room en el iPad", texto: "Cada equipo resuelve los sobres en su iPad.", url: "herramientas/escape.html", icono: "📱" },
  { titulo: "Bingo humano en el iPad", texto: "El cartón «Busca a alguien que…» en el iPad de cada alumno.", url: "herramientas/bingo-humano.html", icono: "✍️" }
];

/* Listas de Spotify del reproductor. Para cambiar una lista, copia el enlace
   de Spotify («Compartir» > «Copiar enlace») y pega aquí el código que va
   detrás de /playlist/. */
const MUSICA = [
  { titulo: "Villancicos de siempre", nota: "Para cantar todos juntos", id: "2MSwkH78zLxZZpZEMFi4Us" },
  { titulo: "Villancicos infantiles", nota: "Infantil y primeros cursos", id: "21eRTdqnHn0CTmbumt6tRh" },
  { titulo: "Villancicos navideños", nota: "Lista de Spotify", id: "37i9dQZF1DWSqJd35zS5k3" },
  { titulo: "Villancicos flamencos", nota: "Rumbas, bulerías y zambombas", id: "37i9dQZF1DX3pWFPexWTga" },
  { titulo: "Zambombas de Jerez", nota: "Más villancicos flamencos", id: "6Y0fE4RjMwZdcTNWXvR5Kz" },
  { titulo: "Christmas Hits", nota: "Para bailar: FUROR y coreografías", id: "37i9dQZF1DX0Yxoavh5qJV" },
  { titulo: "Piano de Navidad", nota: "Música tranquila para escribir o reflexionar", id: "37i9dQZF1DXbPHTEEyQ6Hv" }
];
