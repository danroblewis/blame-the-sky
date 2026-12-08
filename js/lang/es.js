// Spanish, neutral Latin American. Same shape as en.js.
const signs = ['Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Sagitario', 'Capricornio', 'Acuario', 'Piscis'];
// feel ends in "va" or "van" and runs on into one of ways, which are adverbial so nothing has to agree.
const bodies = {
  Sun: { name: 'Sol', feel: 'El orgullo va', rules: 'la identidad y la vitalidad', noun: 'el ego', gift: 'confianza' },
  Moon: { name: 'Luna', feel: 'El ánimo va', rules: 'el humor, el sueño y el instinto', noun: 'los sentimientos', gift: 'paz emocional' },
  Mercury: { name: 'Mercurio', feel: 'Las conversaciones van', rules: 'las palabras, los aparatos, los viajes y el papeleo', noun: 'la comunicación', gift: 'claridad al hablar' },
  Venus: { name: 'Venus', feel: 'El cariño va', rules: 'el amor, el dinero y el gusto', noun: 'el cariño', gift: 'dulzura' },
  Mars: { name: 'Marte', feel: 'El mal genio va', rules: 'el empuje, el enojo y el sexo', noun: 'el mal genio', gift: 'constancia' },
  Jupiter: { name: 'Júpiter', feel: 'Las grandes ilusiones van', rules: 'la suerte, la fe y los excesos', noun: 'las ganas de más', gift: 'buena suerte' },
  Saturn: { name: 'Saturno', feel: 'Los jefes, los padres y las fechas límite van', rules: 'los límites, el deber y el tiempo', noun: 'la responsabilidad', gift: 'estabilidad' },
  Uranus: { name: 'Urano', feel: 'Las sorpresas van', rules: 'los sobresaltos, la libertad y la tecnología', noun: 'lo inesperado', gift: 'sorpresa de la buena' },
  Neptune: { name: 'Neptuno', feel: 'Las fantasías van', rules: 'los sueños, la niebla y las ganas de huir', noun: 'la ilusión', gift: 'imaginación' },
  Pluto: { name: 'Plutón', feel: 'Los juegos de poder van', rules: 'el poder, la obsesión y los finales', noun: 'el control', gift: 'profundidad' },
  Chiron: { name: 'Quirón', feel: 'Los puntos sensibles van', rules: 'las viejas heridas y su manera de sanar', noun: 'los viejos dolores', gift: 'alivio' },
  'North Node': { name: 'Nodo Norte', feel: 'El llamado del futuro va', rules: 'el rumbo y el destino', noun: 'el rumbo', gift: 'propósito' },
  Lilith: { name: 'Lilith', feel: 'La rebeldía va', rules: 'la rabia y todo lo que te niegas a decir con buenos modales', noun: 'la rebeldía', gift: 'descaro' },
};
const ways = [
  'con prisa, sin filtro y a codazos por el primer lugar',
  'con calma, con antojo de placer y sin dejarse apurar',
  'con curiosidad, con mucha charla y con dos opiniones a la vez',
  'con instinto protector, con nostalgia y con la piel muy fina',
  'con calidez, con orgullo y con hambre de aplausos',
  'con lupa, con ganas de ayudar y con una crítica para todo',
  'con diplomacia, con encanto y sin decidirse',
  'con intensidad, con secretos y a todo o nada',
  'con inquietud, con franqueza y con tendencia a pasarse',
  'con disciplina, con humor seco y con ambición',
  'con distancia, con principios y a contracorriente',
  'con aire soñador, sin límites y medio en las nubes',
];
const moons = [
  'Los sentimientos llegan a toda velocidad y se van igual. La gente explota y luego se pregunta por qué te molestaste.',
  'Todos quieren comodidad y nadie quiere moverse. La terquedad se hace pasar por calma.',
  'Las mentes van a mil y los planes cambian a mitad de la frase. La gente habla de lo que siente en lugar de sentirlo.',
  'Aquí la Luna está en casa, así que todo se siente hondo. La gente se pone apegada, nostálgica o herida en silencio.',
  'La gente necesita que la vean. Quien se sienta ignorado va a encontrar cómo remediarlo.',
  'Todos ven lo que está mal en todo, incluso en ti. La preocupación se disfraza de ayuda.',
  'La gente mantiene la paz por fuera y lleva la cuenta por dentro. Nadie va a elegir el restaurante.',
  'Aquí la Luna está en caída. Hay sospecha, los celos rondan y nadie dice lo que piensa.',
  'La gente anda inquieta y sincera hasta perder el tacto. Se hacen promesas que nadie va a cumplir.',
  'Aquí la Luna está en exilio. Los sentimientos se tratan como un estorbo y la gente parece fría.',
  'La gente se pone distante y analítica. Alguien cercano puede tratarte como a un compañero de oficina.',
  'Los límites se disuelven. La gente absorbe el humor ajeno, llora con los anuncios y pierde las llaves.',
];
const retro = {
  Mercury: { excuse: 'Los mensajes se pierden, los aparatos se ponen de malas y la gente de tu pasado encuentra tu número.', people: 'La gente malinterpreta el tono, olvida lo que aceptó y contesta en el chat equivocado. Reaparecen los ex y los viejos amigos. Donde más duele es en contratos, reservas y actualizaciones.', advice: 'Relee antes de enviar. Haz copias de seguridad. No tomes un mensaje raro como la última palabra de nadie.' },
  Venus: { excuse: 'El amor y el dinero están en revisión, aunque nadie la haya pedido.', people: 'La gente duda de relaciones que el mes pasado iban bien. El cariño se enfría o vuelve por donde menos se espera. Llega el arrepentimiento por compras y cortes de pelo.', advice: 'Deja que la gente se ponga rara con el amor por un tiempo. Aplaza el corte de pelo drástico.' },
  Mars: { excuse: 'El empuje va en reversa, así que el enojo se escapa por los lados.', people: 'La gente hierve por dentro en vez de decir qué pasa, y luego explota por un plato sucio. La motivación desaparece. Las viejas peleas siguen justo donde se quedaron.', advice: 'No empieces una pelea que quieras ganar. Mejor termina algo pendiente.' },
  Jupiter: { excuse: 'La suerte salió un momento y el crecimiento va por dentro.', people: 'La gente pierde la fe en planes que antes predicaba. El optimismo cuesta más de lo normal.', advice: 'Esta semana se vale dudar. Espera antes de abandonar el plan.' },
  Saturn: { excuse: 'Cada obligación pesa el doble mientras Saturno está quieto.', people: 'La gente se siente juzgada, atrasada y responsable de todo. Las figuras de autoridad están más frías. Vuelven viejos deberes a pedir que los termines bien.', advice: 'Haz una sola cosa atrasada. La culpa es de Saturno, y la fecha límite también.' },
  Uranus: { excuse: 'El planeta de los cambios repentinos está quieto, y todos sienten la estática.', people: 'La gente hace anuncios de golpe. La tecnología actúa como si tuviera opiniones. Hay inquietud, pero sin rumbo.', advice: 'Deja huecos en la agenda. No renuncies a nada antes del almuerzo.' },
  Neptune: { excuse: 'La niebla está espesa, y una parte sale de adentro de la casa.', people: 'La gente anda imprecisa, cansada y con ganas raras de llorar. Los sueños son vívidos. Puede que alguien por fin deje de creerse su propio cuento.', advice: 'No firmes nada que solo entiendas a medias. Acuéstate temprano.' },
  Pluto: { excuse: 'Alguien está desenterrando algo, y lo más seguro es que no lo admita.', people: 'Se nota quién necesita controlar. La gente se calla y calcula, o se obsesiona con una sola cosa.', advice: 'No te dejes arrastrar a una lucha de poder por algo pequeño.' },
  Chiron: { excuse: 'Un viejo punto sensible vuelve a doler, tuyo o ajeno.', people: 'La gente reacciona de más ante algo pequeño porque cae sobre algo viejo.', advice: 'Si la reacción es más grande que la causa, la causa es más antigua.' },
};
const pairs = {
  'Sun Mercury': ['Hoy cada quien piensa en sí mismo.', 'La gente se interrumpe y confunde opiniones con hechos.'],
  'Sun Venus': ['Todos quieren caer bien, y se nota.', 'La gente anda a la caza de halagos y gasta de más en pequeños gustos.'],
  'Sun Mars': ['Los egos y el mal genio comparten un cuarto muy chico.', 'La gente compite por cosas que no son competencia. Se maneja peor.'],
  'Sun Jupiter': ['Todos se están pasando y se sienten de maravilla.', 'La gente promete de más, come de más y cuenta de más.'],
  'Sun Saturn': ['El Sol tiene a Saturno parado en el pecho.', 'La gente se siente criticada, bloqueada o vieja. Hay pocos elogios y los jefes están estrictos.'],
  'Sun Uranus': ['Nadie puede quedarse quieto ni recibir órdenes.', 'La gente se rebela contra acuerdos que ella misma hizo. Los planes se rompen.'],
  'Sun Neptune': ['El Sol brilla entre la niebla, y el buen juicio también.', 'La gente tiene poca energía, se deja engañar fácil y no sabe qué quiere.'],
  'Sun Pluto': ['Alguien quiere el control y no lo va a admitir.', 'Estallan luchas de poder por tonterías. La gente busca segundas intenciones.'],
  'Mercury Venus': ['Hoy las palabras bonitas salen baratas.', 'La gente dice lo amable en lugar de lo cierto.'],
  'Mercury Mars': ['Las palabras salen con más filo del que nadie quería.', 'Las peleas empiezan por mensaje. La gente interrumpe, se apura y envía antes de tiempo.'],
  'Mercury Jupiter': ['Mucho discurso y mucha letra chica.', 'La gente exagera y se salta los detalles que importan.'],
  'Mercury Saturn': ['Las mentes están atoradas en la peor versión de los hechos.', 'La gente está cortante y pesimista, y tarda en contestar. Las malas noticias se dan mal.'],
  'Mercury Uranus': ['Los nervios son cables pelados, y el wifi también.', 'La gente suelta lo que piensa, cambia de tema y no puede dormir. Los aparatos se portan mal.'],
  'Mercury Neptune': ['Nadie está oyendo lo que dice nadie.', 'Los detalles se disuelven, las indicaciones están mal y alguien no está siendo del todo sincero.'],
  'Mercury Pluto': ['Todos leen entre líneas que no existen.', 'Las conversaciones se vuelven interrogatorios. Los pensamientos dan vueltas.'],
  'Venus Mars': ['Cuesta distinguir la atracción de la irritación.', 'El coqueteo se vuelve pleito y de regreso. Las parejas se buscan las cosquillas.'],
  'Venus Jupiter': ['Todos quieren postre y nadie quiere la cuenta.', 'La gente está generosa, floja y derrochadora.'],
  'Venus Saturn': ['El cariño está racionado.', 'La gente no se siente querida o no sabe querer. La calidez viene con condiciones.'],
  'Venus Uranus': ['Los corazones cambian de opinión sin avisar.', 'Flechazos repentinos, frialdad repentina y compras por impulso.'],
  'Venus Neptune': ['Todos están enamorados de alguien que no existe.', 'La gente idealiza, suspira e ignora las señales de alerta.'],
  'Venus Pluto': ['El amor se puso un poco salvaje.', 'Celos, fijación y pruebas de lealtad. Alguien le revisa el celular a alguien.'],
  'Mars Jupiter': ['Todos están seguros de tener razón y les sobra energía para demostrarlo.', 'La gente se excede, arma grandes pleitos y corre riesgos tontos.'],
  'Mars Saturn': ['Un pie en el acelerador y el otro en el freno.', 'El esfuerzo no llega a ningún lado. La gente está resentida, rígida y furiosa en silencio.'],
  'Mars Uranus': ['Alguien va a explotar y algo se va a romper.', 'Arranques repentinos, accidentes y decisiones temerarias.'],
  'Mars Neptune': ['A todos se les fueron las ganas de pelear.', 'La gente anda pasivo-agresiva, desmotivada o persiguiendo el blanco equivocado.'],
  'Mars Pluto': ['Nadie está dispuesto a perder esta discusión.', 'Rabia, ultimátums y rencores. La gente insiste mucho más allá de lo razonable.'],
  'Jupiter Saturn': ['La esperanza y la cautela están en tablas.', 'La gente no decide si crecer o atrincherarse.'],
  'Jupiter Uranus': ['El mundo entero quiere empezar de cero antes del viernes.', 'Grandes saltos, rupturas repentinas y suerte improbable.'],
  'Jupiter Neptune': ['Las ilusiones están a punto de desbordarse.', 'La gente cree lo que quiere creer. Grandes promesas, planes vagos.'],
  'Jupiter Pluto': ['La ambición perdió los modales.', 'La gente empuja sus grandes planes y no acepta un no.'],
  'Saturn Uranus': ['Las reglas viejas y las nuevas se están peleando.', 'Tensión entre conservar las cosas y hacerlas volar.'],
  'Saturn Neptune': ['Lo que era sólido ya no lo es, y eso cansa.', 'Desilusión. La gente duda de aquello por lo que ha trabajado.'],
  'Saturn Pluto': ['La presión es estructural. No eres solo tú.', 'Determinación sombría. La gente se siente atrapada por sistemas y obligaciones.'],
  'Uranus Neptune': ['Hay rareza colectiva en el agua.', 'Toda una generación siente que la realidad se mueve.'],
  'Uranus Pluto': ['La agitación es el ruido de fondo.', 'Una presión honda e impersonal por cambiarlo todo.'],
  'Neptune Pluto': ['Algo muy lento se mueve por debajo de todo.', 'Un cambio tan gradual que nadie sabe nombrarlo.'],
};
const moonPairs = {
  Mercury: ['La cabeza y el corazón se están interrumpiendo.', 'La gente dice lo que siente antes de saber qué es.'],
  Venus: ['Todos necesitan un poco más de ternura que de costumbre.', 'La gente está blandita, necesitada y con antojos.'],
  Mars: ['Mecha corta, pero solo por unas horas.', 'La gente se toma todo personal y responde al instante.'],
  Jupiter: ['Los sentimientos vienen en talla extra grande.', 'La gente reacciona de más, casi siempre de buen humor.'],
  Saturn: ['Está pasando una nubecita fría.', 'La gente se siente sola, culpable o sin apoyo por unas horas.'],
  Uranus: ['El ánimo salta como disco rayado.', 'La gente cancela, suelta cosas sin pensar y necesita espacio ya mismo.'],
  Neptune: ['Unas horas de niebla emocional.', 'La gente anda llorona, soñadora y sin escuchar.'],
  Pluto: ['Hoy los sentimientos pequeños tienen raíces grandes.', 'La gente se pone intensa por algo menor.'],
};
const quarters = [
  { title: 'Luna nueva', the: 'la luna nueva', excuse: 'La Luna se apagó y se llevó la energía de todos.', before: 'A la Luna casi se le acaba la pila, y a la gente también.', after: 'La Luna apenas se volvió a encender. Dale a la gente un día o dos.', people: 'La gente está apagada, metida en lo suyo y difícil de alcanzar. Es la marea baja del mes: el cansancio y la duda son normales, y querer estar a solas también.', advice: 'Descansa. Empieza algo pequeño y no se lo cuentes a nadie.' },
  { title: 'Cuarto creciente', the: 'el cuarto creciente', excuse: 'La media luna se está peleando con los planes de todos.', before: 'La media luna está cerca y la paciencia se acaba.', after: 'La media luna acaba de pasar y la fricción sigue en el aire.', people: 'Lo que la semana pasada era fácil ahora encuentra resistencia. La gente se impacienta y fuerza decisiones.', advice: 'Arregla el obstáculo, no a la persona que está al lado.' },
  { title: 'Luna llena', the: 'la luna llena', excuse: 'Hay luna llena. Nadie está en sus cabales.', before: 'La luna llena ya casi llega. El desborde empezó antes de tiempo.', after: 'Estás en la resaca de la luna llena.', people: 'Los sentimientos llegan al tope y se derraman. La gente duerme mal, cuenta de más, llora, propone matrimonio y termina relaciones. Lo que hervía a fuego lento ahora lo ven todos.', advice: 'Cree más o menos la mitad de lo que oigas. Decide en tres días.' },
  { title: 'Cuarto menguante', the: 'el cuarto menguante', excuse: 'La Luna está vaciando sus cajones, y todos los demás también.', before: 'La Luna va bajando el ritmo, y la tolerancia de todos también.', after: 'La media luna acaba de pasar y la gente sigue soltando cosas.', people: 'La gente ya tuvo suficiente. Espera renuncias, resentimiento callado y limpieza a medianoche.', advice: 'Suelta algo antes de que te lo quiten.' },
];
const houses = ['el yo y las primeras impresiones', 'el dinero y las posesiones', 'los hermanos, los vecinos y los mensajes', 'el hogar y la familia', 'el romance, el juego y los hijos', 'el trabajo, la salud y la rutina', 'las parejas y los enemigos declarados', 'las deudas, la intimidad y los finales', 'los viajes, el estudio y las creencias', 'la carrera y la reputación', 'los amigos y los grupos', 'los secretos, el sueño y la soledad'];
const phases = ['luna nueva', 'cuarto creciente', 'luna llena', 'cuarto menguante', 'luna creciente', 'gibosa creciente', 'gibosa menguante', 'luna menguante'];
const aspects = { 0: 'Conjunción', 60: 'Sextil', 90: 'Cuadratura', 120: 'Trígono', 180: 'Oposición' };
const kinds = { total: 'total', partial: 'parcial', annular: 'anular', penumbral: 'penumbral' }, types = { lunar: 'lunar', solar: 'solar' };
const numbers = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
const elements = { fire: 'fuego', earth: 'tierra', air: 'aire', water: 'agua' }, modes = { cardinal: 'cardinal', fixed: 'fijo', mutable: 'mutable' };
const dignities = { domicile: ['domicilio', 'en casa y a toda potencia'], exaltation: ['exaltación', 'con trato de huésped de honor y sus mejores modales'], detriment: ['exilio', 'lejos de casa y trabajando mal'], fall: ['caída', 'sin que nadie le haga caso, y con rencor por eso'] };

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const and = (next) => (/^h?i(?![ae])/i.test(next) ? 'e' : 'y'); // "e" before an i sound
const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${and(a.at(-1))} ${a.at(-1)}`);
const name = (b) => bodies[b].name;
const the = (b) => ({ Sun: 'el Sol', Moon: 'la Luna', 'North Node': 'el Nodo Norte' }[b] || name(b));
const The = (b) => cap(the(b));
const of = (b) => `de ${the(b)}`.replace(/^de el /, 'del ');
const to = (b) => `a ${the(b)}`.replace(/^a el /, 'al ');
const aspect = (a, angle, b) => `${name(a)} en ${aspects[angle].toLowerCase()} con ${the(b)}`;
const eclipse = (e) => `eclipse ${types[e.type]} ${kinds[e.kind]}`;
const at = (time) => `${/^0?1\D/.test(time) ? 'a la' : 'a las'} ${time}`;
const culprit = (c) => ({ eclipse: 'del eclipse', newmoon: 'de la luna nueva', fullmoon: 'de la luna llena', retrogrades: 'de todos estos retrógrados', sign: `de ${signs[c.sign]}` }[c.who] || of(c.who) + (c.with ? ` y ${the(c.with)}` : ''));

const yours = ['Hoy nada va contra ti.', 'Trátate con cariño hoy.', 'Deja la compra grande para después.', 'Relee los mensajes antes de enviarlos.', 'Tenle paciencia a tu familia.', 'Deja que el amor ande raro hoy.', 'Baja el ritmo y come bien.', 'Ten paciencia con quien más quieres.', 'Deja en paz los asuntos viejos.', 'Sal con tiempo de sobra.', 'Hoy, trabajo sencillo.', 'Perdona si tus amigos te fallan.', 'Acuéstate temprano.'];
const ups = ['', 'Y te sobra encanto.', 'El dinero te trata bien.', 'Viene una buena conversación.', 'Tu casa es tu refugio.', 'La diversión te anda buscando.', 'Las pequeñas rutinas caerán bien.', 'Alguien está de tu lado.', 'Es buen día para soltar.', 'Algo nuevo te va a alegrar.', 'Tu trabajo se está notando.', 'Tus amistades son tu alegría.', 'Esta noche sí vas a descansar.'];

export default {
  locale: 'es',
  ui: {
    'Blame the Sky': 'Culpa del cielo', 'Something feels off today. Find out which planet did it, and how sure we are.': 'Hoy algo se siente raro. Descubre qué planeta fue y qué tan seguros estamos.',
    'Skip to the evidence': 'Ir a las pruebas', 'Day being read': 'Día que se está leyendo', 'Previous day': 'Día anterior', 'Pick a day': 'Elige un día', 'Next day': 'Día siguiente', Today: 'Hoy',
    'Copy this excuse': 'Copiar esta excusa', 'Open the full chart': 'Ver la carta completa', 'Suspects. Bigger means more to blame.': 'Sospechosos. Cuanto más grande, más culpa.', 'How today feels': 'Cómo se siente el día',
    'Moods and events. Press any that are bothering you.': 'Ánimos y sucesos. Toca los que te estén molestando.', 'Average day': 'Día normal', 'What’s going wrong?': '¿Qué anda mal?',
    'The usual suspects': 'Los sospechosos de siempre', 'The evidence': 'Las pruebas', 'The weather ahead': 'El pronóstico', 'How far to look': 'Cuánto mirar hacia adelante', Week: 'Semana', Month: 'Mes', Season: 'Trimestre', Year: 'Año', Earlier: 'Antes', Later: 'Después', 'Bands in the chart': 'Franjas de la gráfica',
    'See it go backwards': 'Míralo ir hacia atrás', 'What sits in the middle': 'Qué va en el centro', 'Earth in the middle': 'La Tierra al centro', 'Sun in the middle': 'El Sol al centro', 'Planet to follow': 'Planeta a seguir', forwards: 'hacia adelante', retrograde: 'retrógrado', 'Map of the planets\' paths': 'Mapa del recorrido de los planetas', 'Zoom in': 'Acercar', 'Zoom out': 'Alejar', Play: 'Iniciar', 'Move through time': 'Moverse en el tiempo',
    'The positions are real.': 'Las posiciones son reales.', 'They’re computed in your browser and match NASA JPL’s to within half an arcminute.': 'Se calculan en tu navegador y coinciden con las del JPL de la NASA con un margen de medio minuto de arco.', 'The meanings are tradition.': 'Los significados son tradición.',
    'Confidence is how strongly astrologers would point at a thing, based on how exact it is and how well it fits what you picked. It isn’t evidence. If something keeps feeling wrong after the sky clears, it’s worth asking the person.': 'La confianza es qué tan fuerte lo señalaría un astrólogo, según qué tan exacto es y qué tanto encaja con lo que elegiste. No es una prueba científica. Si algo se sigue sintiendo mal cuando el cielo se despeje, vale la pena preguntarle a la persona.',
    'Your sign': 'Tu signo', 'That’s me': 'Soy yo', 'Nope': 'No', 'What’s your sign?': '¿Cuál es tu signo?', 'It’s the sign the Sun was in when you were born. Born on the first or last day of one? It depends on the year and the hour. Your sign stays on this device.': 'Es el signo en el que estaba el Sol cuando naciste. ¿Naciste el primer o el último día de uno? Depende del año y de la hora. Tu signo se queda en este dispositivo.', 'No sign, just the sky': 'Sin signo, solo el cielo',
    'Plan my month': 'Planear mi mes', Done: 'Listo', 'Clear all': 'Borrar', 'Show the suspects as': 'Mostrar a los sospechosos como', Planets: 'Planetas', Faces: 'Caras', Symbols: 'Símbolos', 'The full chart': 'La carta completa', Close: 'Cerrar', Language: 'Idioma',
  },
  signs, bodies, houses, cap, list,
  labels: { Eclipse: 'Eclipse', Retro: 'Retrógrados', Earth: 'Tú' },

  todayAt: (time) => `hoy ${at(time)}`,
  onDay: (date) => `el ${date}`,

  moods: { M: 'Percances', D: 'Retrasos', P: 'Deudas', U: 'Sorpresas', E: 'Finales', L: 'Añoranza', S: 'Tristeza', F: 'Cansancio', C: 'Confusión', X: 'Ansiedad', A: 'Enojo', V: 'Altibajos' },
  claim: (p, f) => `La gente anda ${{ L: 'suspirando por alguien', S: 'con el corazón pesado', F: 'sin pilas', C: 'sin pies ni cabeza', X: 'con los nervios de punta', A: 'con la mecha corta', V: 'en una montaña rusa' }[p] || 'bastante bien'} y ${{ M: 'todo se descompone', D: 'todo va con retraso', P: 'el dinero se escurre', U: 'nada sale según lo planeado', E: 'algo se está acabando' }[f] || 'el destino no se mete con nadie'}.`,
  score: (mood, v, usual) => `${mood}, ${v} de 100${usual === null ? '' : `, normalmente ${usual}`}`,
  remedies: { M: '¿Todo se rompe? Ve despacio, usa la taza vieja y guarda tu trabajo.', D: '¿Nada avanza? Lleva algo de comer y un libro. No eres tú.', P: '¿El dinero se escurre? Consúltalo con la almohada.', U: '¿Se cayeron los planes? Conserva igual una cosa pequeña.', E: '¿Algo se acaba? Quédate con lo bueno. Escríbelo.', L: '¿Extrañas a alguien? Escríbele a quien siempre contesta.', S: '¿Ánimo bajo? Sal diez minutos. Eso ya cuenta como logro.', F: '¿Sin pilas? Haz una sola cosa y para. Descansar cuenta.', C: '¿Mente nublada? Anótalo y decide mañana.', X: '¿Nervios? Suelta el aire despacio y haz algo con las manos.', A: '¿Ánimos calientes? Da una vuelta antes de contestar.', V: '¿Montaña rusa? Come algo y luego ves cómo te sientes.', sleep: '¿Dormiste mal? Tareas fáciles hoy y a la cama temprano.', said: '¿Metiste la pata? Un perdón corto arregla casi todo.', ignored: '¿Te ignoran? Andan en las nubes. Pregúntales algo sencillo.', work: '¿Caos en el trabajo? Elige lo que importa y deja el resto.' },
  troubleGroups: ['Yo', 'Los demás', 'La vida'],
  troubles: { X: 'Tengo los nervios de punta', S: 'Tristeza sin motivo', F: 'No puedo con el cansancio', C: 'No puedo pensar bien', sleep: 'Dormí mal y soñé raro', said: 'Dije lo que no debía', V: 'La gente está rara', A: 'Todos están enojados', L: 'Me escribió mi ex', ignored: 'Siento que me ignoran', M: 'Todo se descompone', D: 'Nada avanza', P: 'Problemas de dinero', U: 'Se cayeron mis planes', E: 'Algo se terminó', work: 'El trabajo es un caos' },

  causes: {
    eclipse: ({ e, when }) => ({
      title: `${cap(eclipse(e))} en ${signs[e.sign]}`,
      excuse: when < 0 ? 'Se acerca un eclipse y todos se preparan para el golpe sin saber por qué.' : when > 0 ? 'Sigues en la estela de un eclipse. Las cosas se asientan donde cayeron.' : 'Hay eclipse. Puede pasar cualquier cosa.',
      people: 'Los eclipses son los giros de guion de la astrología. La gente se va, llega, confiesa y se derrumba. Todo parece cosa del destino, se duerme mal y nadie se porta como siempre durante unas dos semanas antes y después.',
      advice: 'Fíjate en lo que sale a la luz. No fuerces nada.',
      term: `Un ${eclipse(e)} en ${signs[e.sign]}, cerca de los nodos lunares.`,
    }),
    phase: ({ quarter, sign, when, phase, isSuper, angle, lit, km }) => {
      const q = quarters[quarter];
      return {
        title: when === 'exact' ? `${isSuper ? `Super${q.title.toLowerCase()}` : q.title} en ${signs[sign]}` : when === 'far' ? cap(phases[phase]) : when === 'before' ? `Se acerca ${q.the}` : `Acaba de pasar ${q.the}`,
        excuse: when === 'far' ? 'La Luna está entre sus grandes momentos, así que solo puede llevarse parte del mérito.' : when === 'exact' ? q.excuse : q[when],
        people: q.people, advice: q.advice,
        term: `La Luna va ${angle}° por delante del Sol y está iluminada al ${lit}%.${isSuper ? ` En el momento exacto de la fase está a ${km} km, así que cuenta como superluna.` : ''}`,
      };
    },
    retro: ({ body, state, startsLater, endsLater, from, to: end }) => {
      const n = name(body), turning = /^(to|in)(Retro|Direct)$/.test(state);
      return {
        title: `${n} ${{ toRetro: 'está por ponerse retrógrado', inRetro: 'acaba de ponerse retrógrado', toDirect: 'está por ponerse directo', inDirect: 'acaba de ponerse directo', shadowBefore: 'está en su sombra retrógrada', shadowAfter: 'está en su sombra retrógrada', retrograde: 'está retrógrado', slowing: 'está frenando' }[state]}`,
        excuse: state === 'shadowBefore' ? `${n} todavía no da la vuelta, pero ya está pisando el terreno donde va a tropezar.` : state === 'shadowAfter' ? `${n} ya va directo, pero sigue limpiando su propio desastre.` : retro[body].excuse,
        people: retro[body].people, advice: retro[body].advice,
        term: `${turning ? 'Se dice que un planeta es más fuerte cuando está estacionario, es decir, cuando parece detenerse antes de cambiar de dirección. ' : ''}${n} ${startsLater ? 'se estaciona' : 'se estacionó'} retrógrado a ${from.deg}° de ${signs[from.sign]} y ${endsLater ? 'se estaciona' : 'se estacionó'} directo a ${end.deg}° de ${signs[end.sign]}. Rige ${bodies[body].rules}.`,
      };
    },
    pileup: ({ planets }) => ({
      title: `${cap(numbers[planets.length])} planetas retrógrados a la vez`,
      excuse: 'Cuando tanto cielo va hacia atrás, avanzar es mucho pedir.',
      people: `${list(planets.map(name))} van en reversa. La vida se siente como un trámite: todo vuelve para otra revisión y nada avanza.`,
      advice: 'Rehaz, repara y repasa. Ya lanzarás después.',
      term: 'Los planetas exteriores pasan unos cinco meses al año retrógrados, así que tres a la vez es común. Cinco o más es menos frecuente.',
    }),
    aspect: ({ a, b, pair, angle, hard, orb, applying }) => {
      const p = pair ? pairs[pair] : moonPairs[b];
      return {
        title: aspect(a, angle, b),
        excuse: hard ? p[0] : `${The(a)} y ${the(b)} se llevan bien, y eso le presta a todo el mundo algo de ${bodies[b].gift}.`,
        people: hard ? p[1] : `Un ángulo fácil entre ${bodies[a].noun} y ${bodies[b].noun}. Suaviza las cosas.`,
        advice: !hard ? 'Aprovéchalo mientras dure.' : pair ? 'Nombra la tensión en voz alta antes de que encuentre su propia salida.' : 'Espera unas horas. Se pasa rápido.',
        term: `${aspects[angle]} (${angle}°), a ${orb}° del punto exacto. ${applying ? 'Es aplicativo: sigue creciendo' : 'Es separativo: se va apagando'}.`,
      };
    },
    moonSign: ({ sign, mode, element, ruler }) => ({
      title: `Luna en ${signs[sign]}`, excuse: `El ánimo del día va ${ways[sign]}.`, people: moons[sign],
      advice: 'La Luna cambia de signo cada dos días y medio, así que esto pasa pronto.',
      term: `Un signo ${modes[mode]} de ${elements[element]}, regido por ${the(ruler)}.`,
    }),
    outOfBounds: ({ dec, north, max }) => ({
      title: 'Luna fuera de límites', excuse: 'La Luna se salió de los límites del Sol, y los ánimos se fueron con ella.',
      people: 'La gente hace cosas que normalmente se pensaría dos veces. Las reglas emocionales parecen opcionales.',
      advice: 'Disfruta las rarezas. No las conviertas en norma.',
      term: `La declinación de la Luna es de ${dec}° ${north ? 'norte' : 'sur'}, más allá del máximo del Sol, que es de ${max}°.`,
    }),
    firstDegree: ({ body, sign, deg, speed }) => ({
      title: `${name(body)} en el primer grado de ${signs[sign]}`, excuse: `${The(body)} se cambió de ropa y todos se están acostumbrando al conjunto.`,
      people: `${cap(bodies[body].rules)} ahora van ${ways[sign]}.`, advice: 'Dale unos días antes de decidir que lo odias.',
      term: `Un ingreso, a ${deg}° de ${signs[sign]}, avanzando ${speed}° por día.`,
    }),
    lastDegree: ({ body, sign, deg }) => ({
      title: `${name(body)} en el último grado de ${signs[sign]}`, excuse: 'Este es el grado anarético, donde todo se siente como la última hora antes de una entrega.',
      people: `${cap(bodies[body].rules)} se sienten urgentes y a medio terminar.`, advice: 'La urgencia es prestada. Termina una sola cosa.',
      term: `El grado 29, o anarético: ${deg}° de ${signs[sign]}.`,
    }),
    stellium: ({ planets, sign }) => ({
      title: `${cap(numbers[planets.length])} astros amontonados en ${signs[sign]}`, excuse: `El cielo entero va ${ways[sign]}.`,
      people: `${list(planets.map(the)).replace(/^./, (c) => c.toUpperCase())} están en ${signs[sign]}. Todos se inclinan hacia el mismo lado, y es demasiado.`,
      advice: 'Haz lo contrario que los demás durante una hora.', term: 'Esto es un stellium: cuatro astros o más en un mismo signo.',
    }),
    voidMoon: ({ sign, next, by }) => ({
      title: 'Luna vacía de curso', excuse: 'La Luna está entre una cita y otra, así que nada de lo que se haga ahora va a cuajar.',
      people: 'La gente divaga, olvida a qué venía y empieza cosas que no llegan a nada. Las juntas de ahora se van a repetir.',
      advice: `Espera a que la Luna entre en ${signs[next]}.`,
      term: `La Luna ya hizo su último aspecto mayor en ${signs[sign]}${by ? `, ${to(by)}` : ''}, y todavía no llega a ${signs[next]}.`,
    }),
  },

  page: {
    brand: 'Culpa del cielo',
    blame: (c) => `La culpa es ${culprit(c)}`,
    ownIt: ['Puede que esta sea culpa tuya.', 'Hoy el cielo casi no tiene nada que ver.'],
    trim: /^(.*?)\. Hay luna llena\. /,
    onEarth: 'Probablemente sea algo de la Tierra.',
    guilt: ['Rondaba por ahí', 'Cómplice probable', 'Muy sospechoso', 'Sospechoso principal', 'Con las manos en la masa'],
    eases: (when) => `Se pasa ${when}.`, easesTomorrow: 'Se pasa mañana.',
    clear: 'Ya revisé. El cielo está despejado. Puede que esta sea culpa mía.',
    excuse: (day, title, excuse, eases) => `No me hago responsable de lo que pase ${day ? `el ${day}` : 'hoy'}. ${title}. ${excuse} ${eases}`.trim(),
    yourSign: 'Tu signo',
    yours, ups, goodDay: (a) => `Buen día para ${list(a)}.`, planAhead: 'Planear',
    iAm: (me) => `Además, soy ${signs[me]}.`,
    guessHint: 'Elige dos o más y adivino tu signo.', guess: (s) => `Suenas a ${signs[s]}.`,
    guessRight: (s) => `${signs[s]}. Lo sabía.`, guessWrong: (s) => `¿${signs[s]}? Lo disimulas bien.`, guessKnown: (s) => `Lectura para ${signs[s]}.`,
    copy: 'Copiar esta excusa', copied: 'Copiada', copyPrompt: 'Copia tu excusa:',
    act: 'Cómo actúa la gente:', advice: 'Qué hacer:', when: 'Cuándo:', fromTo: (a, b) => `desde ${a} hasta ${b}.`, terms: 'En términos astrológicos:',
    showMore: (n) => `Mostrar ${n} más`,
    earth: ['Algo de la Tierra', 'El sueño, el almuerzo o algo que alguien de verdad dijo.', 'Esto es lo que queda si no fue ninguno de los tres sospechosos principales. La astrología le da poca importancia. Qué raro.'],
    fullMoon: '¿Luna llena?',
    fullNow: (when) => `Sí. Es exacta ${when}.`,
    fullSoon: (n) => `Casi. Es ${n === 1 ? 'mañana' : 'en dos días'}.`,
    fullPast: (n) => `Por poco. Fue ${['hoy más temprano', 'ayer', 'hace dos días'][n]}.`,
    fullNo: (phase, n, date) => `No, la fase es ${phases[phase]}. La próxima luna llena es en ${n} días, el ${date}.`,
    mercury: '¿Mercurio retrógrado?', mercuryYes: (when) => `Sí, hasta ${when}.`, mercuryNo: (when) => `No, Mercurio tiene coartada. El próximo empieza ${when}.`,
    others: '¿Otros retrógrados?', othersYes: (rs) => `Sí: ${list(rs.map((r) => `${name(r.body)} (hasta ${r.until})`))}.`, othersNo: 'Ninguno. Todo lo demás va hacia adelante.',
    eclipse: '¿Eclipse?', eclipseYes: (e, when) => `Sí, es temporada de eclipses. ${cap(eclipse(e))}, ${when}.`, eclipseNo: (when) => `No. El próximo es ${when}.`,
  },

  weather: {
    levels: ['Tranquilo', 'Leve', 'Movido', 'Duro', 'Brutal'],
    bands: { AV: 'Arranques', XC: 'Nervios', PE: 'Pérdidas', LS: 'Penas', FD: 'Pesadez', MU: 'Caos' },
    span: (a, b) => `${a} a ${b}`,
    nothing: 'Casi nada a qué echarle la culpa',
    mostly: (title, band) => `${title}. Sobre todo, ${band.toLowerCase()}.`,
    calmest: (date) => `El más tranquilo: ${date}`, calmAdvice: 'Agenda para entonces esa conversación difícil.',
    phase: (q, e) => `${cap(phases[q])}${e ? `, con ${eclipse(e)}` : ''}`,
    phaseOn: (q, sign, date, e) => `${cap(phases[q])} en ${signs[sign]}, ${date}${e ? `, con ${eclipse(e)}` : ''}`,
    retrograde: (b) => `${name(b)} retrógrado`,
    day: 'Día del pronóstico', read: 'Leer este día', open: (month) => `Abrir ${month}`,
    stacked: 'Más alto es más duro. Toca una franja para verla sola.', alone: (band) => `Solo ${band.toLowerCase()}, de 0 a 100. Toca otra vez para ver todo.`, smoothed: 'Promedio de una semana.',
  },

  plan: {
    title: 'Planear mi mes', done: 'Listo', again: 'Toca otra vez para añadir otro.', intro: 'Toca lo que tienes por delante. Toca otra vez para añadir otro.',
    kinds: { meeting: 'Reunión importante', talk: 'Charla difícil', start: 'Empezar algo', fix: 'Arreglar cosas', solo: 'Trabajar a solas', creative: 'Crear algo', chores: 'Lavar, limpiar', shop: 'Compras grandes', cook: 'Cocinar mucho', friends: 'Ver amigos', party: 'Dar una fiesta', date: 'Cita romántica' },
    nouns: { meeting: 'tener reuniones', talk: 'hablar de lo difícil', start: 'empezar cosas', fix: 'arreglar cosas', solo: 'trabajar a solas', creative: 'crear algo', chores: 'limpiar la casa', shop: 'ir de compras', cook: 'cocinar', friends: 'ver amigos', party: 'dar una fiesta', date: 'una cita' },
    fits: ['Duro', 'Regular', 'Aceptable', 'Bueno', 'El mejor'], shade: (k) => `Cuanto más verde, mejor para ${k}.`, shadeAll: 'Cuanto más verde, más amable el día.',
    hint: 'Cada cosa va al mejor día que quede. Toca un día para ver para qué sirve.',
    count: (n) => `${n} en el plan`, full: (k) => `No quedan días para ${k}. Libera uno e inténtalo de nuevo.`,
    why: (moon, low) => `${moon === null ? '' : `La Luna está en ${signs[moon]} y eso ayuda. `}${low.length ? `${cap(list(low))}.` : moon === null ? 'Es el mejor día que queda.' : ''}`,
    low: { M: 'las cosas no se rompen', D: 'todo avanza', P: 'el dinero está estable', U: 'los planes aguantan', E: 'nada se desmorona', L: 'los corazones están en paz', S: 'hay buen ánimo', F: 'la gente tiene energía', C: 'las mentes están claras', X: 'los nervios están en calma', A: 'nadie anda de malas', V: 'el humor está estable' },
    idle: (from, to) => `La Luna está vacía de curso ${from && to ? `${at(from).replace(/^a /, 'de ')} ${at(to)}` : from ? `desde ${at(from).slice(2)}` : to ? `hasta ${at(to).slice(2)}` : 'todo el día'}. ${from || to ? 'Si puedes, empieza fuera de ese rato.' : 'Tómalo con calma.'}`,
    expect: 'Qué esperar:', tip: 'Consejo:', whyLabel: 'Por qué:', good: 'Bueno para:', easy: 'Con calma:',
    cant: 'Ese día no puedo', can: 'Ese día sí puedo', remove: 'Quitar', here: 'Pasarlo aquí',
    list: 'Tu plan', empty: 'Todavía nada.', typical: 'Llenar un mes típico', clear: 'Empezar de cero',
    week: 'Los próximos siete días', moods: 'Tu semana en ánimos', moodsNote: 'Más oscuro es más fuerte. Planea alrededor de lo oscuro.', today: 'Hoy',
    steps: ['muy bajo', 'bajo', 'medio', 'alto', 'muy alto'],
    tips: {
      meeting: ['Que sea corta y habla primero. Decidirán rápido.', 'Lleva números y algo de comer. Nadie tendrá prisa.', 'Lleva un orden del día, o se irán por las ramas.', 'Pregunta cómo están antes de pedir nada.'],
      talk: ['Dilo en una frase y para. Mejor caminando.', 'Di con detalle qué quieres que cambie.', 'Háblenlo en persona. Los mensajes se multiplican.', 'Empieza por lo que te gusta de esa persona. Lleva pañuelos.'],
      start: ['Arranca antes de terminar de preocuparte.', 'Empieza por la base aburrida. Va a durar.', 'Cuéntaselo a tres personas. Una puede ayudar.', 'Empieza en silencio. Que salga mal una semana.'],
      fix: ['Primero, copia de seguridad. Vas a querer correr.', 'Ideal para ese arreglo tedioso que siempre aplazas.', 'Lee el manual. Hoy se entiende.', 'Busca fugas, en las tuberías y en el software.'],
      solo: ['Pon un cronómetro y gánale.', 'El celular en un cajón. Un solo tramo largo.', 'Escribe, ordena ideas, vacía el correo. Lo profundo, otro día.', 'Audífonos, cobija y un problema difícil.'],
      creative: ['Hazlo grande y rápido. Ya lo arreglarás.', 'Usa las manos: barro, madera, pan.', 'Escribe, o hazlo con alguien.', 'Música, poca luz y ningún plan.'],
      chores: ['Música fuerte, veinte minutos y listo.', 'La lavada grande y ese clóset que da vergüenza.', 'Llama a alguien y dobla ropa mientras hablan.', 'Lava las sábanas. Trapea. El agua quiere ayudar.'],
      shop: ['Lleva lista. Vas a querer el rojo.', 'Buen día para lo que dura: zapatos, ollas, un colchón.', 'Compara tres y pregúntale a alguien.', 'Come antes. No compres nada porque se veía solito.'],
      cook: ['Chili, curry, cualquier cosa a la parrilla.', 'Verduras al horno, pan, y llena el congelador.', 'Muchas cositas: ensaladas, tacos, salsas.', 'Sopa. Una olla grande. Guarda para alguien.'],
      friends: ['Hagan algo: boliche, una caminata, una apuesta tonta.', 'Buena comida y sillones cómodos. Nadie querrá irse.', 'Un café o un juego de mesa. Vienen a platicar.', 'Cerca del agua, o en el sofá de alguien.'],
      party: ['Un lugar para bailar. Comida picante. Alguien dará un discurso.', 'En casa y con demasiada comida. Llegarán tarde y se irán más tarde.', 'Mezcla grupos de amigos. Bocadillos y sin lugares fijos.', 'Poca luz, buena música y una olla de algo caliente. Habrá abrazos en la cocina.'],
      date: ['Prueben algo que a ninguno le salga bien.', 'Una cena como debe ser. Pidan postre.', 'Una librería y luego un trago. Haz preguntas raras.', 'Cocinen juntos o caminen cerca del agua.'],
    },
    expects: moons,
  },

  sky: {
    play: 'Iniciar', pause: 'Pausa', retrograde: 'retrógrado',
    back: (b, sign, from, until) => `${name(b)} está retrógrado en ${signs[sign]} del ${from} al ${until}.`,
    forward: (b, sign, next) => `${name(b)} avanza por ${signs[sign]}. ${next ? `Vuelve a ponerse retrógrado el ${next}.` : 'Volverá a ponerse retrógrado más adelante.'}`,
    earth: 'Esta es la vista que usa la astrología, con la Tierra quieta. La parte rosa de cada bucle es donde el planeta se desliza hacia atrás contra los signos.',
    sun: (b, inner) => `Visto desde el Sol, nada retrocede nunca. ${inner ? `${name(b)} rebasa a la Tierra por el carril de adentro` : `La Tierra rebasa a ${name(b)} por el carril de adentro`}, y la línea de visión entre los dos gira hacia atrás al pasar.`,
  },

  chart: {
    aspect,
    wheel: 'Rueda del zodiaco. Todas las posiciones están en la lista de abajo.',
    angles: ['ASC', 'DSC', 'MC', 'IC'],
    intro: (date) => `${date}. Zodiaco tropical, visto desde el centro de la Tierra.`,
    hard: 'Aspectos tensos', easy: 'Aspectos fáciles',
    rising: (sign, asc, mc) => `<strong>El ascendente es ${signs[sign]}</strong>, a ${asc}, con el Medio Cielo a ${mc}. Las casas son de signo entero. Ahora mismo las primeras impresiones van ${ways[sign]}.`,
    locate: 'Usar mi ubicación para ver ascendente y casas', stays: 'Tu ubicación se queda en este navegador.', asking: 'Pidiendo la ubicación a tu navegador…',
    noLocation: 'Este navegador no puede compartir la ubicación, así que no hay casas.', refused: 'No se compartió la ubicación. Permítela para este sitio en los ajustes del navegador e inténtalo de nuevo.',
    reading: 'La lectura',
    sunMoon: (sun, moon, phase, lit) => `El Sol está en ${signs[sun]}, así que la temporada en general va ${ways[sun]}. La Luna está en ${signs[moon]} (${phases[phase]}, iluminada al ${lit}%). ${moons[moon]}`,
    balance: (el, n, missing, mode) => `Domina el elemento ${elements[el]}, con ${n} de los diez planetas, y eso pone a la gente ${{ fire: 'impulsiva y ruidosa', earth: 'práctica y difícil de mover', air: 'platicadora y difícil de precisar', water: 'sensible y a flor de piel' }[el]}. ${missing.length ? `No hay nada de ${list(missing.map((m) => elements[m]))}, así que puede escasear ${list(missing.map((m) => ({ fire: 'la motivación', earth: 'el sentido común', air: 'la perspectiva', water: 'la compasión' }[m])))}. ` : ''}La modalidad dominante es la ${{ cardinal: 'cardinal', fixed: 'fija', mutable: 'mutable' }[mode]}, así que la gente anda ${{ cardinal: 'empezando cosas', fixed: 'negándose a ceder', mutable: 'cambiando de opinión' }[mode]}.`,
    retro: (bs) => (!bs.length ? 'No hay nada retrógrado. Esa excusa no está disponible.' : bs.length > 1 ? `${list(bs.map(name))} están retrógrados, y eso lleva sus asuntos hacia adentro y hacia atrás. Queda en revisión todo esto: ${list(bs.slice(0, 3).map((b) => bodies[b].noun))}.` : `${name(bs[0])} está retrógrado, y eso lleva sus asuntos hacia adentro y hacia atrás. En revisión: ${bodies[bs[0]].noun}.`),
    voidNow: (end) => `La Luna está vacía de curso hasta ${end}.`,
    voidNext: (start, startTime, endDay, endTime) => `Próxima Luna vacía de curso: ${start.includes(startTime) ? start : `${start} ${at(startTime)}`}, hasta el ${endDay} ${at(endTime)}.`,
    helping: 'Lo que ayuda:',
    yours: (me) => `Para ${signs[me]}`, yoursIntro: (me) => `Cuenta desde ${signs[me]} hasta cada planeta y sabrás en qué parte de tu vida está.`,
    placements: 'Posiciones', retrograde: 'retrógrado', inSign: (b, sign) => `${name(b)} en ${signs[sign]}`, house: (n) => `, casa ${n}`,
    placement: (b, sign, house, dignity) => `${bodies[b].feel} ${ways[sign]}. ${The(b)} rige ${bodies[b].rules}.${house ? ` Está en la casa ${house}: ${houses[house - 1]}.` : ''}${dignity ? ` Aquí ${the(b)} está en ${dignities[dignity][0]}: ${dignities[dignity][1]}.` : ''}`,
    aspects: 'Aspectos', orb: (orb, applying) => `, orbe ${orb}, ${applying ? 'aplicativo' : 'separativo'}`,
    chiron: (b, hard) => `${cap(bodies[b].rules)} ${hard ? 'aprietan viejas heridas' : 'ayudan a cerrar viejas heridas'}.`,
    isPhase: (phase) => `Esta es la fase de la Luna: ${phases[phase]}.`, background: 'Una influencia de fondo.',
    positions: 'Posiciones exactas', columns: ['Astro', 'Longitud', 'Latitud', 'Declinación', 'Movimiento diario'], mean: 'El Nodo Norte y Lilith son los puntos medios.',
  },
};
