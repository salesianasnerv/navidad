/* Contenido del escape room «El misterio de la Inmaculada».
   Lo usan herramientas/candado.html e imprimir/escape-sobres.html.
   Cada prueba: preguntas con opciones marcadas con una letra (o número).
   Las letras de las respuestas correctas, en orden, forman la clave. */
const ESCAPE = {
  mision: "Sevilla, año 2026. En el archivo de la catedral ha desaparecido un documento muy antiguo: un pergamino que explica las claves de la proclamación del dogma de la Inmaculada Concepción en 1854. Quien se lo llevó ha dejado cinco sobres cerrados con candado. Solo un equipo que sepa leer las pinturas, la historia y la fe de esta ciudad conseguirá recuperarlo. ¿Aceptáis la misión?",
  obras: [
    { t: "Murillo, «Inmaculada de los Venerables» (Museo del Prado)", q: "Murillo Inmaculada de los Venerables Prado" },
    { t: "Velázquez, «La Inmaculada Concepción» (National Gallery, Londres)", q: "Velázquez Inmaculada Concepción National Gallery" },
    { t: "Martínez Montañés, «La Cieguecita» (Catedral de Sevilla)", q: "Cieguecita Martínez Montañés catedral Sevilla" }
  ],
  pruebas: [
    {
      titulo: "El lenguaje secreto de los símbolos",
      intro: "Mirad la Inmaculada de Murillo que se proyecta. Cada detalle quiere decir algo. Elegid la respuesta correcta en cada pregunta y apuntad su letra.",
      obra: 0,
      preguntas: [
        ["¿Qué significa la corona de doce estrellas?", [["L", "Las doce tribus de Israel y los doce apóstoles"], ["M", "Los doce meses del año"], ["P", "Los doce signos del zodiaco"]]],
        ["En muchas Inmaculadas aparece una serpiente o un dragón bajo sus pies. ¿Por qué?", [["E", "Era el animal favorito del pintor"], ["U", "Recuerda el Génesis: el mal queda vencido"], ["O", "Porque en Sevilla había muchas serpientes"]]],
        ["¿Qué expresa la túnica blanca?", [["S", "El luto"], ["C", "La riqueza"], ["N", "La pureza"]]],
        ["¿Qué libro de la Biblia describe a «una mujer vestida de sol, con la luna bajo sus pies y una corona de doce estrellas»?", [["I", "El Génesis"], ["A", "El Apocalipsis"], ["R", "Los Salmos"]]]
      ],
      clave: "LUNA",
      pista: "La clave es lo que la Inmaculada tiene bajo los pies."
    },
    {
      titulo: "Murillo y la ciudad de la Inmaculada",
      intro: "Bartolomé Esteban Murillo pintó a la Inmaculada muchísimas veces. Investigad su historia con estas preguntas.",
      obra: 0,
      preguntas: [
        ["¿En qué ciudad nació y trabajó casi toda su vida Murillo?", [["C", "Sevilla"], ["M", "Madrid"], ["T", "Toledo"]]],
        ["Por la cantidad de Inmaculadas que pintó, a Murillo se le conoce como…", [["A", "El pintor del rey"], ["I", "El pintor de las Inmaculadas"], ["O", "El pintor del mar"]]],
        ["La Inmaculada «de los Venerables» la pintó para…", [["E", "El Hospital de los Venerables Sacerdotes de Sevilla"], ["U", "El Palacio Real de Madrid"], ["R", "Una iglesia de Roma"]]],
        ["En la guerra de la Independencia, un mariscal francés se llevó ese cuadro a París. ¿Quién?", [["N", "Napoleón"], ["B", "Wellington"], ["L", "Soult"]]],
        ["¿Dónde puede verse hoy?", [["O", "En el Museo del Prado (Madrid)"], ["A", "En el Louvre (París)"], ["E", "En la catedral de Sevilla"]]]
      ],
      clave: "CIELO",
      pista: "Volvió a España en 1941 y está en el museo más famoso de Madrid."
    },
    {
      titulo: "Dos pintores, una misma creencia",
      intro: "Comparad la Inmaculada de Velázquez con la de Murillo. Las dos se pintaron en Sevilla, con unos sesenta años de diferencia.",
      obra: 1,
      preguntas: [
        ["¿Quién fue el maestro de Velázquez, y además su suegro?", [["G", "Murillo"], ["L", "Francisco Pacheco"], ["F", "Zurbarán"]]],
        ["¿Cómo es la Inmaculada de Velázquez?", [["U", "Una muchacha joven, quieta y recogida, con las manos juntas y un paisaje con símbolos al fondo"], ["E", "Una reina sentada en un trono de oro"], ["I", "Una figura que sube en espiral entre muchos ángeles"]]],
        ["¿Y cómo es la de Murillo?", [["R", "Oscura, con colores apagados y sin ángeles"], ["Z", "Llena de movimiento, con ángeles niños, la mirada al cielo y una luz dorada"], ["T", "Una escena de la vida diaria en una cocina"]]]
      ],
      clave: "LUZ",
      pista: "Murillo la pintó llena de… ¿qué? Tres letras."
    },
    {
      titulo: "Sevilla, defensora de la Inmaculada",
      intro: "Sevilla defendió con pasión la Inmaculada mucho antes de que fuera dogma. Ordenad estos hechos del más antiguo al más reciente. Las letras, en ese orden, forman la clave.",
      obra: null,
      ordenar: [
        ["L", "1760. El papa Clemente XIII, a petición del rey Carlos III, declara a la Inmaculada patrona de España."],
        ["E", "1617. El papa Pablo V prohíbe enseñar en público que María tuvo pecado original. Sevilla lo celebra con grandes fiestas."],
        ["A", "1854. El papa Pío IX proclama el dogma de la Inmaculada Concepción."],
        ["I", "1649. Se publica «El arte de la pintura» de Francisco Pacheco, con las reglas para pintar a la Inmaculada: túnica blanca, manto azul y la luna a sus pies."],
        ["S", "1615. Por las calles de Sevilla se cantan las coplas «Todo el mundo en general, a voces, Reina escogida, diga que sois concebida sin pecado original»."],
        ["L", "Hacia 1678. Murillo pinta la Inmaculada de los Venerables."],
        ["V", "Hacia 1618. El joven Velázquez pinta su Inmaculada en Sevilla."]
      ],
      clave: "SEVILLA",
      pista: "Empieza por las coplas de 1615 y acaba con el dogma de 1854."
    },
    {
      titulo: "El documento perdido",
      intro: "Último sobre. Esta vez las respuestas no tienen letras, sino números. Juntadlos en orden y tendréis la combinación del candado final.",
      obra: 2,
      preguntas: [
        ["¿Qué significa realmente «Inmaculada Concepción»?", [["7", "Que Jesús nació de una virgen"], ["1", "Que María fue preservada del pecado original desde el primer instante de su existencia"], ["3", "Que María subió al cielo en cuerpo y alma"]]],
        ["¿Qué papa proclamó el dogma?", [["8", "Pío IX"], ["2", "Juan Pablo II"], ["6", "Pablo V"]]],
        ["¿Cómo se llama el documento con que lo proclamó?", [["9", "Laudato si'"], ["5", "Ineffabilis Deus"], ["0", "Rerum novarum"]]],
        ["¿Qué día del año se celebra la fiesta de la Inmaculada?", [["4", "El 8 de diciembre"], ["2", "El 25 de marzo"], ["6", "El 15 de agosto"]]]
      ],
      clave: "1854",
      pista: "¡La combinación es el año del dogma!"
    }
  ],
  final: "¡Misión cumplida! El 8 de diciembre de 1854, el papa Pío IX proclamó en la bula «Ineffabilis Deus» que la Virgen María fue preservada de toda mancha del pecado original desde el primer instante de su concepción. Sevilla lo llevaba defendiendo más de dos siglos.",
  cierre: "¿Por qué creéis que el arte fue tan importante para transmitir y difundir la devoción a la Inmaculada?"
};
