/* =========================================================
   MÓDULO 8 — Negociación y toma de decisiones bajo incertidumbre
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(8, [

/* ---------- 1 ---------- */
{
  minutes: 12,
  concept: `
<p>Negociar es <strong>decidir conjuntamente</strong> cuando dos o más partes tienen intereses en parte compatibles y en parte opuestos, y ninguna puede conseguir lo que quiere sin la otra. Un directivo negocia todo el día: con clientes y proveedores, pero también con su jefe, con otros departamentos, con sindicatos, con socios y con reguladores.</p>
<h3>Qué tiene de especial una negociación</h3>
<ul>
<li><strong>Interdependencia:</strong> el resultado depende de las decisiones de ambas partes.</li>
<li><strong>Alternativas:</strong> cada parte puede retirarse y hacer otra cosa. El acuerdo solo tiene sentido si mejora esa alternativa.</li>
<li><strong>Información incompleta:</strong> nadie conoce del todo los intereses, límites y prioridades del otro.</li>
<li><strong>Doble dimensión:</strong> casi siempre hay que <strong>crear valor</strong> (agrandar el pastel) y <strong>reclamar valor</strong> (repartirlo). David Lax y James Sebenius llamaron a esta tensión el <em>dilema del negociador</em>.</li>
</ul>
<h3>Una disciplina con método</h3>
<p>Howard Raiffa, profesor de Harvard, aplicó el análisis de decisiones a la negociación en <em>The Art and Science of Negotiation</em> (1982). Un año antes, Roger Fisher y William Ury habían publicado <em>Getting to Yes</em>, base del llamado método Harvard. Ambos enfoques coinciden en algo: la mayor parte del resultado se decide <strong>antes de sentarse a la mesa</strong>, en la preparación.</p>
<div class="example">En muchas encuestas a directivos, la preparación es el factor que más distingue a los buenos negociadores. Neil Rackham estudió en los años setenta a negociadores eficaces y comprobó que dedicaban mucho más tiempo a pensar en los intereses de la otra parte y en opciones alternativas, y menos a preparar argumentos.</div>
<div class="key">Negociar no es ganar una discusión: es buscar un acuerdo mejor que la alternativa de cada parte, creando valor y repartiéndolo de forma defendible.</div>`,
  caso: {
    titulo: 'Bodegas Ribalta: la renovación con el distribuidor',
    situacion: `<p>Una bodega mediana vende el 40 % de su producción a través de un distribuidor nacional. El contrato vence dentro de tres meses y el distribuidor ha pedido un 6 % más de margen. El director comercial quiere responder con un “no” rotundo para no parecer débil.</p>`,
    dilema: `<p>La bodega no ha analizado qué haría sin ese distribuidor ni qué otras cosas podría valorar el distribuidor: plazos de pago, exclusividad regional, apoyo en promociones o nuevos vinos.</p>`,
    pregunta: '¿Qué harías tú como director general antes de la primera reunión?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué describe mejor una negociación?',
      options: ['Una discusión en la que gana quien tiene mejores argumentos', 'Una decisión conjunta entre partes interdependientes con intereses en parte compatibles y en parte opuestos', 'Un regateo sobre el precio', 'Una imposición de la parte más fuerte'],
      answer: 1,
      explain: 'La interdependencia y la mezcla de intereses comunes y opuestos son lo que define una negociación.' },
    { type: 'tf', q: 'El dilema del negociador de Lax y Sebenius es la tensión entre crear valor y reclamar valor.', answer: true,
      explain: 'Compartir información ayuda a crear valor, pero puede debilitar tu posición a la hora de repartirlo.' },
    { type: 'match', q: 'Empareja cada autor con su aportación.',
      pairs: [['Fisher y Ury', 'Getting to Yes y el método Harvard'], ['Howard Raiffa', 'El análisis de decisiones aplicado a la negociación'], ['Lax y Sebenius', 'El dilema del negociador']],
      explain: 'Son las tres referencias clásicas de la escuela de Harvard.' },
    { type: 'mcq', q: 'Según el estudio de Neil Rackham, ¿qué distinguía a los negociadores eficaces en su preparación?',
      options: ['Preparaban más argumentos para convencer', 'Pensaban más en los intereses de la otra parte y en opciones alternativas', 'Fijaban una única posición y no se movían', 'Dedicaban menos tiempo a preparar'],
      answer: 1,
      explain: 'Los buenos negociadores exploran el problema desde el lado del otro y llevan varias opciones.' },
    { type: 'num', q: 'Sin acuerdo, la bodega vendería ese 40 % a otros clientes con un beneficio de 300.000 €. Con el distribuidor, aceptando su petición, ganaría 380.000 €. ¿Cuánto valor aporta el acuerdo frente a la alternativa?', answer: 80000, tol: 1, unit: '€',
      explain: '380.000 − 300.000 = 80.000 €. El acuerdo solo merece la pena si supera la alternativa.' },
    { type: 'tf', q: 'En la mayoría de las negociaciones el resultado depende sobre todo de lo que ocurre en la mesa, no de la preparación.', answer: false,
      explain: 'La preparación (alternativas, intereses, opciones y criterios) suele decidir buena parte del resultado.' },
    { type: 'open', q: 'Piensa en una negociación importante que tengas pendiente. ¿Qué parte del valor se puede crear y qué parte habrá que repartir?',
      guide: 'las partes y sus intereses, los temas sobre la mesa, dónde hay intereses compatibles que permiten crear valor, dónde hay conflicto real y qué alternativa tiene cada parte.' }
  ],
  resumen: [
    'Negociar es decidir conjuntamente entre partes interdependientes.',
    'Toda negociación combina crear valor y reclamar valor.',
    'La preparación decide buena parte del resultado.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 14,
  concept: `
<p>Antes de negociar hay que conocer tres elementos estructurales.</p>
<h3>BATNA</h3>
<p>La <strong>BATNA</strong> (<em>Best Alternative To a Negotiated Agreement</em>, en español MAAN, mejor alternativa a un acuerdo negociado) es lo que harás si no hay acuerdo. Fisher y Ury la llamaron la fuente principal del poder negociador: quien tiene una buena alternativa puede levantarse de la mesa.</p>
<h3>Precio de reserva</h3>
<p>El <strong>precio de reserva</strong> es el punto a partir del cual prefieres no cerrar el acuerdo. Se calcula a partir de la BATNA, ajustada por todo lo que no sea precio. Si tienes una oferta de trabajo de 60.000 € en otra ciudad y mudarte te costaría el equivalente a 5.000 €, tu reserva ante la oferta local se sitúa en unos 55.000 €.</p>
<h3>ZOPA</h3>
<p>La <strong>ZOPA</strong> (<em>Zone Of Possible Agreement</em>, zona de posible acuerdo) es el espacio entre el precio de reserva del vendedor y el del comprador. Si el vendedor no aceptaría menos de 400.000 € y el comprador pagaría como máximo 460.000 €, la ZOPA mide 60.000 €. Si el máximo del comprador está por debajo del mínimo del vendedor, <strong>no hay ZOPA</strong> y lo racional es no cerrar el acuerdo.</p>
<h3>Mejorar la BATNA</h3>
<p>La BATNA no es fija: se puede trabajar. Buscar otros proveedores, preparar una solución interna o retrasar la decisión cambia el equilibrio de poder antes de empezar. También conviene estimar la BATNA de la otra parte y, si es posible, entender qué la empeora.</p>
<div class="example">Cuando una empresa saca a concurso un contrato y consigue tres ofertas serias, su BATNA mejora frente a cada proveedor. Por eso los departamentos de compras intentan tener siempre al menos una alternativa creíble.</div>
<div class="key">Nunca entres en una negociación sin saber qué harás si no hay acuerdo y cuál es tu punto de retirada.</div>`,
  caso: {
    titulo: 'Talleres Gorbea: la venta de la nave',
    situacion: `<p>Una empresa familiar quiere vender una nave industrial. Un comprador ha ofrecido 1,2 millones de euros. La familia ha pedido una tasación que la valora en 1,35 millones y sabe que alquilarla le daría unos ingresos que, descontados, equivalen a 1,25 millones.</p>`,
    dilema: `<p>Uno de los hermanos quiere aceptar la oferta para acabar cuanto antes. Otro dice que la tasación es el precio mínimo. Nadie ha calculado el precio de reserva ni ha pensado en la alternativa del comprador.</p>`,
    pregunta: '¿Qué harías tú? ¿Cuál es tu BATNA y cuál sería tu precio de reserva?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué es la BATNA?',
      options: ['El precio que pides al principio', 'La mejor alternativa si no hay acuerdo', 'El punto medio entre las dos ofertas', 'El precio de mercado'],
      answer: 1,
      explain: 'Es lo que harás si la negociación fracasa y la base para calcular tu precio de reserva.' },
    { type: 'num', q: 'El vendedor no aceptaría menos de 400.000 € y el comprador pagaría como máximo 460.000 €. ¿Cuánto mide la ZOPA?', answer: 60000, tol: 1, unit: '€',
      explain: '460.000 − 400.000 = 60.000 €. Cualquier precio dentro de esa zona es mejor que no acordar para ambos.' },
    { type: 'num', q: 'Tienes una oferta de 60.000 € en otra ciudad. Mudarte te costaría el equivalente a 5.000 € al año. ¿Cuál es tu salario de reserva ante la oferta local?', answer: 55000, tol: 1, unit: '€',
      explain: 'La reserva parte de la BATNA y se ajusta por lo que no es salario: 60.000 − 5.000 = 55.000 €.' },
    { type: 'tf', q: 'Si el máximo del comprador es inferior al mínimo del vendedor, conviene cerrar el acuerdo de todas formas para no perder la relación.', answer: false,
      explain: 'Sin ZOPA, cualquier acuerdo deja a alguna parte peor que su alternativa. Lo racional es no cerrarlo o cambiar los términos.' },
    { type: 'order', q: 'Ordena los pasos para preparar la parte estructural de una negociación.',
      items: ['Identificar tus alternativas si no hay acuerdo', 'Elegir la mejor de ellas: tu BATNA', 'Calcular tu precio de reserva', 'Estimar la BATNA y la reserva de la otra parte', 'Estimar la ZOPA'],
      explain: 'Primero tu lado, luego el del otro y, con ambos, la zona de acuerdo.' },
    { type: 'mcq', q: 'En Talleres Gorbea, ¿qué cifra debería orientar el precio de reserva de la familia?',
      options: ['La tasación de 1,35 millones', 'La oferta de 1,2 millones', 'El valor del alquiler, equivalente a 1,25 millones', 'Cualquier precio, porque quieren vender'],
      answer: 2,
      explain: 'La mejor alternativa real es alquilar. La tasación es una referencia, pero no una alternativa que se pueda ejecutar.' },
    { type: 'open', q: 'En tu próxima negociación, ¿cuál es tu BATNA y qué podrías hacer para mejorarla antes de empezar?',
      guide: 'tus alternativas reales, cuál es la mejor, tu precio de reserva, la BATNA probable de la otra parte y acciones concretas para mejorar la tuya o conocer mejor la suya.' }
  ],
  resumen: [
    'La BATNA es tu mejor alternativa si no hay acuerdo y la fuente principal de poder.',
    'El precio de reserva marca tu punto de retirada; la ZOPA es el espacio entre las dos reservas.',
    'La BATNA se puede mejorar antes de negociar.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 13,
  concept: `
<p>En la parte <strong>distributiva</strong> de una negociación, lo que gana una parte lo pierde la otra. Ocurre sobre todo con el precio. Aquí importan la primera oferta, el anclaje y la forma de conceder.</p>
<h3>La primera oferta y el anclaje</h3>
<p>Las personas ajustan sus estimaciones a partir de la primera cifra que oyen, aunque sea arbitraria. Gregory Northcraft y Margaret Neale (1987) mostraron que incluso agentes inmobiliarios con experiencia valoraban la misma casa de forma distinta según el precio de venta que se les mostraba. Adam Galinsky y Thomas Mussweiler (2001) encontraron que la parte que hace la primera oferta tiende a obtener mejores resultados, sobre todo cuando conoce bien el valor de lo que se negocia.</p>
<ul>
<li>Haz la primera oferta si tienes buena información; si no la tienes, deja hablar primero al otro.</li>
<li>Una primera oferta ambiciosa pero justificable deja margen para conceder.</li>
<li>Si recibes un ancla extrema, no la discutas punto por punto: <strong>reancla</strong> con tu propia cifra y tus criterios.</li>
</ul>
<h3>Concesiones</h3>
<p>El patrón de concesiones transmite información. Concesiones <strong>decrecientes</strong> (por ejemplo, 10.000, 5.000, 2.000) indican que te acercas a tu límite. Concesiones grandes o constantes invitan a seguir pidiendo. Conviene pedir algo a cambio de cada concesión.</p>
<h3>Partir la diferencia</h3>
<p>Partir la diferencia parece justo, pero recompensa a quien empezó con la oferta más extrema. Si una parte ofrece 200 y la otra pide 300, el punto medio es 250, aunque el valor razonable pueda ser otro.</p>
<div class="example">En una adquisición, el comprador que presenta primero una valoración bien documentada, con múltiplos de transacciones comparables, suele fijar el marco de toda la negociación posterior.</div>
<div class="key">Ancla con cifras ambiciosas pero defendibles, concede cada vez menos y nunca concedas sin pedir algo a cambio.</div>`,
  caso: {
    titulo: 'Estudio Arquia: los honorarios del proyecto',
    situacion: `<p>Un estudio de arquitectura negocia los honorarios de un edificio de oficinas. El cliente abre diciendo que “no puede pagar más de 180.000 €”. El estudio había calculado unos honorarios de 260.000 € y conoce proyectos parecidos facturados entre 240.000 y 280.000 €.</p>`,
    dilema: `<p>El socio responsable quiere contraofertar 220.000 € para “no romper la negociación”. Otro socio propone presentar 275.000 € con un desglose detallado y referencias de mercado.</p>`,
    pregunta: '¿Qué harías tú? ¿Cómo responderías al ancla del cliente?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué mostraron Northcraft y Neale con los agentes inmobiliarios?',
      options: ['Que los expertos son inmunes al anclaje', 'Que el precio mostrado influía en la valoración incluso de profesionales con experiencia', 'Que la primera oferta no influye', 'Que los compradores siempre pagan el precio de venta'],
      answer: 1,
      explain: 'El anclaje afecta también a los expertos, aunque crean que no les influye.' },
    { type: 'num', q: 'Una parte ofrece 200.000 € y la otra pide 300.000 €. Si parten la diferencia, ¿en qué precio cierran?', answer: 250000, tol: 1, unit: '€',
      explain: '(200.000 + 300.000) / 2 = 250.000 €. Partir la diferencia premia a quien empezó más lejos.' },
    { type: 'tf', q: 'Unas concesiones decrecientes indican a la otra parte que te acercas a tu límite.', answer: true,
      explain: 'El tamaño de las concesiones es una señal. Si cada una es menor, el otro entiende que queda poco margen.' },
    { type: 'mcq', q: 'Recibes una primera oferta extrema. ¿Cuál es la mejor respuesta?',
      options: ['Rebatirla punto por punto', 'Contraofertar cerca de ella para no romper', 'Reanclar con tu propia cifra y tus criterios, sin discutir los de la otra parte', 'Aceptarla para cerrar rápido'],
      answer: 2,
      explain: 'Discutir el ancla la refuerza. Lo eficaz es poner tu propia cifra justificada sobre la mesa.' },
    { type: 'match', q: 'Empareja cada situación con la recomendación.',
      pairs: [['Conoces bien el valor de mercado', 'Haz tú la primera oferta'], ['Tienes muy poca información', 'Deja que el otro hable primero'], ['Te piden una concesión', 'Pide algo a cambio']],
      explain: 'La primera oferta favorece a quien tiene información; sin ella, el riesgo de anclarse mal es alto.' },
    { type: 'mcq', q: 'En Estudio Arquia, ¿qué respuesta es más coherente con lo aprendido?',
      options: ['Contraofertar 220.000 € para acercarse', 'Aceptar 180.000 €', 'Presentar 275.000 € con un desglose y referencias de mercado, y negociar el alcance', 'Partir la diferencia entre 180.000 y 260.000 €'],
      answer: 2,
      explain: 'Una cifra ambiciosa pero justificada reancla la conversación. El alcance del proyecto da margen para negociar sin regalar precio.' },
    { type: 'open', q: 'Recuerda una negociación en la que concediste demasiado rápido. ¿Qué harías distinto con lo aprendido sobre anclaje y concesiones?',
      guide: 'la primera oferta, quién ancló, cómo respondiste, el patrón de concesiones y qué podrías haber pedido a cambio.' }
  ],
  resumen: [
    'La primera oferta ancla la negociación, incluso para los expertos.',
    'Ante un ancla extrema, reancla con tu propia cifra justificada.',
    'Concede cada vez menos y pide algo a cambio de cada concesión.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 14,
  concept: `
<p>La negociación <strong>integrativa</strong> busca agrandar el pastel antes de repartirlo. El método Harvard, de Fisher y Ury, propone cuatro principios.</p>
<ol>
<li><strong>Separar a las personas del problema.</strong> Tratar las emociones y la relación por un lado y el problema por otro: duro con el problema, suave con las personas.</li>
<li><strong>Centrarse en los intereses, no en las posiciones.</strong> La posición es lo que pides; el interés es por qué lo pides.</li>
<li><strong>Inventar opciones de beneficio mutuo</strong> antes de decidir.</li>
<li><strong>Insistir en criterios objetivos:</strong> precios de mercado, peritajes, precedentes, normas técnicas.</li>
</ol>
<h3>Posiciones e intereses</h3>
<p>La historia clásica es la de dos hermanas que se pelean por una naranja y acaban partiéndola por la mitad. Una quería el zumo y la otra la piel para un pastel. Si hubieran hablado de intereses, cada una habría tenido el doble.</p>
<div class="example">En los acuerdos de Camp David (1978), Egipto e Israel defendían posiciones incompatibles sobre la península del Sinaí. Detrás había intereses distintos: Egipto quería recuperar su soberanía y Israel necesitaba seguridad frente a un ataque. La solución fue devolver el Sinaí a Egipto y desmilitarizar buena parte de la zona.</div>
<h3>Preguntar para descubrir intereses</h3>
<p>Las preguntas abiertas (“¿qué te preocupa de esta propuesta?”, “¿qué tendría que pasar para que esto funcionara para ti?”) revelan intereses. Compartir información sobre tus prioridades, poco a poco y de forma recíproca, permite encontrar opciones que mejoran a ambos.</p>
<div class="key">Detrás de cada posición hay intereses. Cuando los intereses son distintos, suele haber opciones que mejoran a todos.</div>`,
  caso: {
    titulo: 'Logística Duero: el almacén compartido',
    situacion: `<p>Dos empresas comparten un almacén. Una pide quedarse con el muelle de carga entre las 7 y las 11 de la mañana; la otra también. Llevan dos semanas discutiendo y la relación se ha deteriorado.</p>`,
    dilema: `<p>Nadie ha preguntado por qué cada una quiere ese horario. Una necesita recibir mercancía fresca a primera hora; la otra quiere cargar camiones antes de que la ronda de reparto salga a las 11.</p>`,
    pregunta: '¿Qué harías tú como mediador? ¿Qué opciones se te ocurren?'
  },
  ex: [
    { type: 'order', q: 'Ordena los cuatro principios del método Harvard tal como los presentan Fisher y Ury.',
      items: ['Separar a las personas del problema', 'Centrarse en los intereses, no en las posiciones', 'Inventar opciones de beneficio mutuo', 'Insistir en criterios objetivos'],
      explain: 'Es el orden de Getting to Yes: relación, intereses, opciones y criterios.' },
    { type: 'match', q: 'Clasifica cada frase como posición o interés.',
      pairs: [['Quiero el muelle de 7 a 11', 'Posición'], ['Necesito que la fruta llegue fresca', 'Interés'], ['Necesitamos un criterio de reparto', 'Criterio objetivo']],
      explain: 'La posición es lo que se pide; el interés, la razón; el criterio, la forma de decidir.' },
    { type: 'mcq', q: 'En Camp David, ¿qué permitió el acuerdo sobre el Sinaí?',
      options: ['Partir el territorio por la mitad', 'Satisfacer el interés de soberanía de Egipto y el de seguridad de Israel con una zona desmilitarizada', 'Que Israel conservara el Sinaí', 'Aplazar la decisión'],
      answer: 1,
      explain: 'Las posiciones eran incompatibles, pero los intereses no lo eran.' },
    { type: 'tf', q: 'Según el método Harvard, conviene ser duro con el problema y suave con las personas.', answer: true,
      explain: 'Separar a las personas del problema permite defender intereses sin dañar la relación.' },
    { type: 'mcq', q: '¿Cuál es un criterio objetivo para negociar el precio de un local?',
      options: ['Lo que necesito para cuadrar mi presupuesto', 'El precio por metro cuadrado de alquileres comparables en la zona', 'Lo que pagaba el inquilino anterior hace diez años', 'Lo que me parece justo'],
      answer: 1,
      explain: 'Un criterio objetivo es independiente de la voluntad de las partes y ambas pueden aceptarlo.' },
    { type: 'mcq', q: 'En Logística Duero, ¿qué opción aprovecha mejor los intereses de ambas empresas?',
      options: ['Sortear el horario', 'Turnarse por semanas', 'Asignar la recepción de 7 a 9 y la carga de 9 a 11, o habilitar un segundo punto de carga', 'Que decida el propietario del almacén'],
      answer: 2,
      explain: 'Al conocer los intereses se ve que no necesitan todo el horario a la vez.' },
    { type: 'open', q: 'Elige un conflicto actual en tu trabajo. ¿Cuáles son las posiciones y qué intereses crees que hay detrás de cada una?',
      guide: 'las posiciones declaradas, los intereses de cada parte, las preguntas que harías para confirmarlos y dos o tres opciones que satisfagan a ambos.' }
  ],
  resumen: [
    'El método Harvard separa personas y problema, se centra en intereses, crea opciones y usa criterios objetivos.',
    'La posición es lo que se pide; el interés, por qué se pide.',
    'Intereses distintos permiten soluciones que mejoran a ambas partes.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 14,
  concept: `
<p>Las negociaciones con un solo tema (normalmente el precio) son casi siempre distributivas. Cuando hay <strong>varios temas</strong>, las diferencias entre las partes se convierten en fuente de valor.</p>
<h3>Intercambios entre temas</h3>
<p>Si para ti el plazo de pago es muy importante y para el proveedor poco, y al proveedor le importa mucho el volumen y a ti menos, ambos ganáis cediendo en lo que menos os importa. En inglés se llama <em>logrolling</em>. Por eso conviene <strong>negociar los temas en paquete</strong> y no uno por uno: si cierras cada tema por separado, pierdes la posibilidad de intercambiar.</p>
<h3>Tres fuentes de diferencias que crean valor</h3>
<ul>
<li><strong>Prioridades:</strong> cada parte valora más unos temas que otros.</li>
<li><strong>Expectativas:</strong> si las partes prevén futuros distintos, un <strong>contrato contingente</strong> deja que la realidad decida. El <em>earn-out</em> en una compraventa de empresa, que paga una parte del precio si se alcanzan ciertos resultados, es el ejemplo típico.</li>
<li><strong>Actitud ante el riesgo y el tiempo:</strong> quien tolera más riesgo o puede esperar más puede asumirlo a cambio de algo.</li>
</ul>
<h3>Ofertas múltiples equivalentes</h3>
<p>Presentar dos o tres paquetes que tienen el mismo valor para ti (<em>MESO</em>, ofertas múltiples equivalentes y simultáneas) muestra flexibilidad y revela las prioridades del otro según cuál elija.</p>
<div class="example">Una tabla de puntuación ayuda a preparar. Si para ti el plazo de pago vale 10 puntos por mes y el precio 2 puntos por cada 1 % de descuento, sabes cuánto precio estás dispuesto a ceder a cambio de plazo.</div>
<div class="key">Con varios temas, negocia en paquete y aprovecha las diferencias de prioridades, expectativas y riesgo.</div>`,
  caso: {
    titulo: 'Grupo Vélez: la compra de una empresa de software',
    situacion: `<p>Un grupo industrial quiere comprar una empresa de software. El fundador pide 20 millones de euros, convencido de que las ventas se doblarán en tres años. El comprador cree que crecerán mucho menos y no quiere pagar más de 14 millones.</p>`,
    dilema: `<p>La diferencia parece insalvable. El fundador, además, quiere seguir dirigiendo la empresa dos años y conservar su marca. Al comprador le preocupa sobre todo retener al equipo técnico.</p>`,
    pregunta: '¿Qué estructura de acuerdo propondrías tú?'
  },
  ex: [
    { type: 'mcq', q: '¿Por qué conviene negociar varios temas en paquete y no uno a uno?',
      options: ['Porque es más rápido', 'Porque permite intercambiar concesiones entre temas que cada parte valora distinto', 'Porque así se oculta información', 'Porque la otra parte se cansa antes'],
      answer: 1,
      explain: 'Cerrar cada tema por separado convierte la negociación en varias negociaciones distributivas.' },
    { type: 'match', q: 'Empareja cada diferencia entre las partes con el instrumento que la aprovecha.',
      pairs: [['Expectativas distintas sobre el futuro', 'Contrato contingente o earn-out'], ['Prioridades distintas entre temas', 'Intercambio entre temas'], ['Quieres conocer las prioridades del otro', 'Ofertas múltiples equivalentes']],
      explain: 'Cada tipo de diferencia tiene su forma de crear valor.' },
    { type: 'num', q: 'Para ti, cada mes de plazo de pago vale 10 puntos y cada 1 % de descuento vale 2 puntos. ¿Cuántos puntos de descuento estarías dispuesto a ceder, como máximo, a cambio de 2 meses más de plazo? (Responde en % de descuento.)', answer: 10, tol: 0.1, unit: '%',
      explain: '2 meses × 10 puntos = 20 puntos, que equivalen a 20 / 2 = 10 % de descuento.' },
    { type: 'tf', q: 'Cuando las partes prevén futuros distintos, un contrato contingente puede cerrar la distancia sin que nadie tenga que cambiar de opinión.', answer: true,
      explain: 'Cada parte apuesta por su previsión y la realidad decide quién tenía razón.' },
    { type: 'mcq', q: 'En Grupo Vélez, ¿qué propuesta crea más valor?',
      options: ['Partir la diferencia en 17 millones', 'Pagar 14 millones al cierre más un earn-out ligado a las ventas, con el fundador dirigiendo dos años, la marca conservada y un plan de retención del equipo', 'Romper la negociación', 'Pagar 20 millones para no perder la operación'],
      answer: 1,
      explain: 'El earn-out aprovecha las expectativas distintas y los demás temas atienden intereses de ambos.' },
    { type: 'num', q: 'El comprador paga 14 millones al cierre y 2 millones por cada año, de tres, en que se cumplan los objetivos. Si se cumplen dos de los tres años, ¿cuánto recibe el fundador en total, en millones?', answer: 18, tol: 0.01, unit: 'M€',
      explain: '14 + 2 × 2 = 18 millones. El precio final depende de los resultados reales.' },
    { type: 'open', q: 'En una negociación que conozcas, ¿qué temas podrían añadirse para crear valor y qué paquete propondrías?',
      guide: 'los temas en juego, cómo los valora cada parte, qué diferencias de prioridades, expectativas o riesgo existen y dos paquetes equivalentes para ti.' }
  ],
  resumen: [
    'Con varios temas, negocia en paquete para poder intercambiar.',
    'Las diferencias de prioridades, expectativas y riesgo son fuente de valor.',
    'Los contratos contingentes y las ofertas múltiples equivalentes son herramientas clave.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 14,
  concept: `
<p>Los negociadores no son máquinas racionales. Max Bazerman y Margaret Neale documentaron los sesgos más frecuentes en la mesa.</p>
<h3>Sesgos habituales</h3>
<ul>
<li><strong>Pastel fijo:</strong> suponer que lo que gana el otro lo pierdes tú. Leigh Thompson y Reid Hastie (1990) observaron que muchos negociadores no detectaban temas en los que ambas partes querían lo mismo.</li>
<li><strong>Devaluación reactiva:</strong> valorar menos una propuesta por el mero hecho de que viene de la otra parte. Lee Ross lo mostró con propuestas de desarme presentadas como estadounidenses o soviéticas.</li>
<li><strong>Exceso de confianza:</strong> sobreestimar la probabilidad de ganar un arbitraje o de que el otro ceda.</li>
<li><strong>Escalada del compromiso:</strong> seguir invirtiendo en una posición para justificar lo ya invertido.</li>
<li><strong>Encuadre:</strong> las personas aceptan más riesgo para evitar una pérdida que para conseguir una ganancia equivalente.</li>
<li><strong>Maldición del ganador:</strong> quien gana una subasta o una compra a menudo ha pagado de más, porque la otra parte sabía algo que él no sabía.</li>
</ul>
<h3>El experimento “Comprar una empresa”</h3>
<p>En el ejercicio de Samuelson y Bazerman, una empresa vale para su dueño entre 0 y 100, con todos los valores igual de probables. En manos del comprador valdría un 50 % más. El dueño conoce el valor; el comprador, no. La mayoría ofrece entre 50 y 75. Pero si ofreces 60, el dueño solo acepta cuando la empresa vale menos de 60: en promedio, 30. Para ti valdría 45 y habrás pagado 60. <strong>Cualquier oferta positiva pierde dinero en promedio.</strong></p>
<div class="example">En subastas de licencias petrolíferas en los años sesenta, ingenieros de Atlantic Richfield observaron que las empresas que ganaban las subastas obtenían rentabilidades bajas: ganaban precisamente quienes más habían sobrestimado el valor de los yacimientos.</div>
<div class="key">Pregúntate qué sabe el otro que tú no sabes y desconfía de tus primeras reacciones ante sus propuestas.</div>`,
  caso: {
    titulo: 'Hoteles Alcor: la subasta del hotel',
    situacion: `<p>Una cadena hotelera compite con otras cinco por un hotel en subasta. El equipo ha valorado el activo en 42 millones de euros y el director de expansión quiere pujar hasta 45 “para asegurarlo”. El vendedor conoce el estado real de las instalaciones mucho mejor que los compradores.</p>`,
    dilema: `<p>Llevan seis meses trabajando en la operación y han gastado 600.000 € en asesores. El consejero delegado no quiere “tirar ese trabajo”.</p>`,
    pregunta: '¿Qué harías tú? ¿Qué sesgos ves en el planteamiento?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada sesgo con su descripción.',
      pairs: [['Pastel fijo', 'Creer que lo que gana el otro lo pierdes tú'], ['Devaluación reactiva', 'Valorar menos una propuesta porque viene del otro'], ['Escalada del compromiso', 'Seguir invirtiendo para justificar lo ya invertido']],
      explain: 'Son tres de los sesgos más documentados en negociación.' },
    { type: 'num', q: 'En el ejercicio “Comprar una empresa”, ofreces 60. Si el dueño acepta, la empresa vale para él 30 en promedio y para ti un 50 % más. ¿Cuál es tu beneficio medio cuando la oferta es aceptada?', answer: -15, tol: 0.1, hint: 'Si el resultado es negativo, escribe el signo menos.',
      explain: 'Para ti vale 30 × 1,5 = 45 y pagas 60: pierdes 15 en promedio.' },
    { type: 'mcq', q: '¿Qué explica la maldición del ganador?',
      options: ['Que el ganador suele tener mala suerte', 'Que gana quien más ha sobrestimado el valor, o quien no tiene en cuenta lo que sabe el vendedor', 'Que las subastas siempre están amañadas', 'Que el ganador paga siempre el precio justo'],
      answer: 1,
      explain: 'Con información asimétrica, ganar es una señal de que probablemente has pagado de más.' },
    { type: 'tf', q: 'Según la teoría del encuadre, las personas arriesgan más para evitar una pérdida que para conseguir una ganancia equivalente.', answer: true,
      explain: 'Por eso presentar tu oferta como una forma de evitar pérdidas al otro puede cambiar su disposición.' },
    { type: 'mcq', q: 'En Hoteles Alcor, ¿cómo deberían tratarse los 600.000 € gastados en asesores?',
      options: ['Como una razón para pujar más alto', 'Como un coste hundido que no debe influir en el precio máximo', 'Como parte del valor del hotel', 'Como un motivo para abandonar'],
      answer: 1,
      explain: 'Ese dinero ya se ha gastado pase lo que pase. Tenerlo en cuenta es escalada del compromiso.' },
    { type: 'mcq', q: '¿Qué práctica reduce la devaluación reactiva?',
      options: ['Rechazar la primera propuesta del otro por principio', 'Evaluar cada propuesta contra tus intereses y tu BATNA, como si viniera de un tercero neutral', 'No escuchar las propuestas del otro', 'Pedir siempre más'],
      answer: 1,
      explain: 'Separar el contenido de la propuesta de quién la hace ayuda a valorarla con más objetividad.' },
    { type: 'open', q: '¿Qué sesgo crees que te afecta más cuando negocias? Describe una situación en la que lo notaste.',
      guide: 'el sesgo, la situación concreta, cómo influyó en tu decisión y una regla práctica para neutralizarlo la próxima vez.' }
  ],
  resumen: [
    'Pastel fijo, devaluación reactiva, exceso de confianza y escalada distorsionan las negociaciones.',
    'Con información asimétrica, ganar puede significar haber pagado de más.',
    'Pregúntate siempre qué sabe el otro que tú no sabes.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 13,
  concept: `
<p>El poder en una negociación procede sobre todo de las <strong>alternativas</strong>: quien necesita menos el acuerdo tiene más margen. También influyen la información, el tiempo, la legitimidad y las relaciones.</p>
<h3>Gestionar el poder</h3>
<ul>
<li>Si eres la parte débil, <strong>mejora tu BATNA</strong>, busca coaliciones, apela a criterios objetivos y piensa qué pierde el otro si no hay acuerdo.</li>
<li>Si eres la parte fuerte, recuerda que el abuso de poder deteriora la relación y suele cobrarse cuando el equilibrio cambia.</li>
</ul>
<h3>Ética en la mesa</h3>
<p>Roy Lewicki y otros investigadores agruparon las tácticas éticamente dudosas en categorías: tergiversar información, farolear, atacar la red de la otra parte, prometer en falso. Una regla útil es distinguir entre <strong>no revelar</strong> (legítimo: no estás obligado a decir tu precio de reserva) y <strong>mentir sobre hechos materiales</strong> (ilegítimo y, a menudo, ilegal). Algunas preguntas de control: ¿me sentiría cómodo si esto se publicara? ¿Lo aceptaría si me lo hicieran a mí?</p>
<h3>Confianza y relaciones repetidas</h3>
<p>En los torneos que organizó Robert Axelrod a principios de los años ochenta, programas informáticos jugaban repetidamente al dilema del prisionero. Ganó la estrategia más sencilla, <strong>toma y daca</strong> (<em>tit for tat</em>), presentada por Anatol Rapoport: cooperar en la primera jugada y después hacer lo que el otro hizo en la anterior. Era amable, respondía a la traición, perdonaba y era fácil de entender.</p>
<div class="example">Las empresas que negocian con los mismos proveedores durante décadas saben que la reputación es un activo: una victoria abusiva hoy puede costar mucho más en la próxima negociación o en la próxima crisis de suministro.</div>
<div class="key">El poder viene de las alternativas. La reputación de integridad es poder a largo plazo.</div>`,
  caso: {
    titulo: 'Supermercados Ebro: el proveedor pequeño',
    situacion: `<p>Una cadena de supermercados representa el 70 % de las ventas de un pequeño fabricante de conservas. La cadena quiere imponer un descuento adicional del 8 % y un plazo de pago de 120 días.</p>`,
    dilema: `<p>El comprador sabe que el fabricante no tiene alternativa a corto plazo. El director de compras cree que “si no aprietan ellos, apretará la competencia”. El fabricante es el único que produce una conserva artesanal muy apreciada por los clientes.</p>`,
    pregunta: '¿Qué harías tú como director de compras? ¿Y como fabricante?'
  },
  ex: [
    { type: 'mcq', q: '¿Cuál es la principal fuente de poder en una negociación?',
      options: ['El tamaño de la empresa', 'Tener buenas alternativas al acuerdo', 'Hablar más alto', 'Hacer la primera oferta'],
      answer: 1,
      explain: 'Quien necesita menos el acuerdo puede exigir más y levantarse si no le conviene.' },
    { type: 'tf', q: 'No revelar tu precio de reserva es una forma de mentir.', answer: false,
      explain: 'No estás obligado a revelar tu límite. Lo ilegítimo es mentir sobre hechos materiales.' },
    { type: 'mcq', q: '¿Qué estrategia ganó los torneos de Axelrod?',
      options: ['Traicionar siempre', 'Cooperar siempre', 'Toma y daca: cooperar primero y después imitar la jugada anterior del otro', 'Jugar al azar'],
      answer: 2,
      explain: 'Toma y daca era amable, respondía a la traición, perdonaba y era fácil de entender.' },
    { type: 'match', q: 'Empareja cada táctica con su valoración ética.',
      pairs: [['No decir tu precio máximo', 'Legítimo'], ['Inventar una oferta competidora que no existe', 'Mentira sobre un hecho material'], ['Ocultar un defecto grave del producto', 'Engaño que puede ser ilegal']],
      explain: 'La frontera está entre no revelar y engañar sobre hechos relevantes para la decisión del otro.' },
    { type: 'num', q: 'En el dilema del prisionero repetido, cooperar mutuamente da 3 puntos a cada uno por ronda. Traicionar una vez da 5 puntos en esa ronda, pero el otro responde y en las 4 rondas siguientes ambos ganan 1 punto. Cooperando 5 rondas obtendrías 15 puntos. ¿Cuántos obtienes traicionando en la primera?', answer: 9, tol: 0.1, unit: 'puntos',
      explain: '5 + 4 × 1 = 9 puntos, frente a 15 cooperando. En relaciones repetidas, la traición sale cara.' },
    { type: 'mcq', q: 'Si eres el fabricante de Supermercados Ebro, ¿qué movimiento mejora más tu poder?',
      options: ['Aceptar todo para no perder al cliente', 'Mostrar el valor de tu conserva para los clientes de la cadena y desarrollar otros canales para reducir la dependencia', 'Amenazar con denunciar sin pruebas', 'Bajar la calidad para compensar'],
      answer: 1,
      explain: 'Recordar qué pierde el otro sin ti y mejorar tu BATNA son las dos palancas del más débil.' },
    { type: 'open', q: '¿Cuál es tu línea roja ética en una negociación? Pon un ejemplo de una táctica que no usarías aunque te diera ventaja.',
      guide: 'la táctica, por qué la consideras ilegítima, qué pasaría con tu reputación si se supiera y qué harías si la otra parte la usara contigo.' }
  ],
  resumen: [
    'El poder negociador procede sobre todo de las alternativas.',
    'No revelar es legítimo; mentir sobre hechos materiales no lo es.',
    'En relaciones repetidas, la cooperación condicionada y la reputación dan mejores resultados.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 13,
  concept: `
<p>Muchas negociaciones importantes tienen <strong>más de dos partes</strong>: un consorcio, una fusión con varios accionistas, un convenio sectorial, un acuerdo internacional. La complejidad crece deprisa: con <em>n</em> partes hay n(n−1)/2 relaciones bilaterales. Con 6 partes, 15.</p>
<h3>Coaliciones</h3>
<p>En una negociación multipartita las partes pueden formar <strong>coaliciones ganadoras</strong> (que bastan para imponer un acuerdo) o <strong>coaliciones de bloqueo</strong> (que bastan para impedirlo). Si un consejo decide por mayoría de 3 sobre 5, tres miembros forman una coalición ganadora y otros tres, una de bloqueo.</p>
<h3>Secuencia y arquitectura</h3>
<p>Lax y Sebenius insisten en la <strong>tercera dimensión</strong> de la negociación: antes de la mesa, diseñar quién participa, en qué orden y con qué reglas. A menudo conviene hablar primero con las partes más afines para crear impulso, o con quien tiene capacidad de bloquear para entender sus condiciones.</p>
<h3>El texto único</h3>
<p>En Camp David, el equipo de Jimmy Carter usó un <strong>texto único de negociación</strong>: en lugar de intercambiar propuestas, un mediador redactaba un borrador, lo sometía a críticas de las partes y lo mejoraba. En trece días se revisó más de veinte veces. La técnica evita que cada parte se ate a su propia propuesta.</p>
<div class="example">En la Tercera Conferencia de las Naciones Unidas sobre el Derecho del Mar (1973-1982), con más de 150 países, se trabajó con textos únicos y grupos pequeños de negociación por temas, y la regla del consenso evitó votaciones que habrían dividido a la conferencia.</div>
<div class="key">Con varias partes, la arquitectura importa tanto como la mesa: quién está, en qué orden y con qué coaliciones.</div>`,
  caso: {
    titulo: 'Consorcio Puerto Norte: la nueva terminal',
    situacion: `<p>Cinco empresas negocian un consorcio para construir una terminal logística. Las decisiones importantes requieren el voto de cuatro de ellas. Dos son grandes y tres pequeñas. Una de las pequeñas aporta los terrenos.</p>`,
    dilema: `<p>Las dos grandes quieren repartir el control según el capital aportado. Las pequeñas temen quedar marginadas. Tú representas a una de las grandes y necesitas cerrar el acuerdo antes de que venza la licencia municipal.</p>`,
    pregunta: '¿Con quién hablarías primero y cómo diseñarías el proceso?'
  },
  ex: [
    { type: 'num', q: '¿Cuántas relaciones bilaterales hay en una negociación con 6 partes?', answer: 15, tol: 0.1,
      explain: 'n(n−1)/2 = 6 × 5 / 2 = 15. La complejidad crece mucho más deprisa que el número de partes.' },
    { type: 'num', q: 'En Consorcio Puerto Norte se necesitan 4 votos de 5 para aprobar. ¿Cuántas empresas bastan para bloquear una decisión?', answer: 2, tol: 0.1,
      explain: 'Si 2 votan en contra, solo quedan 3 votos a favor, menos de los 4 necesarios.' },
    { type: 'mcq', q: '¿Qué es la técnica del texto único de negociación?',
      options: ['Firmar el primer borrador', 'Un mediador redacta un borrador, recoge críticas y lo mejora de forma sucesiva', 'Cada parte presenta su texto y se vota', 'Negociar sin papeles'],
      answer: 1,
      explain: 'Evita que cada parte se aferre a su propia propuesta y concentra las críticas en un solo documento.' },
    { type: 'tf', q: 'Según Lax y Sebenius, diseñar quién participa y en qué orden forma parte de la negociación.', answer: true,
      explain: 'Es la tercera dimensión: la arquitectura del proceso antes de la mesa.' },
    { type: 'match', q: 'Empareja cada concepto con su definición.',
      pairs: [['Coalición ganadora', 'Grupo que basta para imponer un acuerdo'], ['Coalición de bloqueo', 'Grupo que basta para impedirlo'], ['Secuencia', 'Orden en que se habla con cada parte']],
      explain: 'Son los tres conceptos básicos de las negociaciones multipartitas.' },
    { type: 'mcq', q: 'En Consorcio Puerto Norte, ¿qué movimiento inicial es más sensato?',
      options: ['Aliarse con la otra grande e imponer el reparto por capital', 'Hablar primero con la empresa de los terrenos y las pequeñas para entender sus condiciones, y proponer protecciones para la minoría a cambio de agilidad en las decisiones', 'Esperar a que venza la licencia', 'Negociar todo en una gran reunión con las cinco'],
      answer: 1,
      explain: 'Con un umbral de 4 sobre 5, las pequeñas pueden bloquear. Entender sus intereses primero evita un bloqueo.' },
    { type: 'open', q: 'Piensa en una decisión de tu organización que requiera el acuerdo de varias áreas. ¿Cómo diseñarías la secuencia de conversaciones?',
      guide: 'las partes, quién puede bloquear, quién es más afín, el orden de las conversaciones, qué ofrecerías a cada una y cómo evitarías que se forme una coalición de bloqueo.' }
  ],
  resumen: [
    'Con varias partes, la complejidad crece deprisa y aparecen coaliciones ganadoras y de bloqueo.',
    'La arquitectura del proceso (quién, en qué orden, con qué reglas) decide mucho.',
    'El texto único ayuda a avanzar sin que cada parte se aferre a su propuesta.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 13,
  concept: `
<p>La cultura influye en cómo se comunica, cómo se construye la confianza, cómo se decide y qué significa un acuerdo.</p>
<h3>Marcos útiles</h3>
<ul>
<li><strong>Edward Hall:</strong> en las culturas de <strong>bajo contexto</strong> (Estados Unidos, Alemania, Países Bajos) el mensaje está en las palabras; en las de <strong>alto contexto</strong> (Japón, China, países árabes) depende mucho de la relación, el tono y lo que no se dice.</li>
<li><strong>Geert Hofstede:</strong> dimensiones como la distancia al poder, el individualismo, la aversión a la incertidumbre o la orientación a largo plazo.</li>
<li><strong>Erin Meyer, <em>The Culture Map</em> (2014):</strong> ocho escalas, entre ellas comunicar, evaluar (feedback negativo directo o indirecto), confiar (por tareas o por relaciones), discrepar (abiertamente o evitando la confrontación), decidir (por consenso o de arriba abajo) y la percepción del tiempo.</li>
</ul>
<h3>Algunos rasgos frecuentes</h3>
<p>En Japón, las decisiones suelen prepararse con consultas previas (<em>nemawashi</em>) y aprobaciones escritas (<em>ringi</em>): el proceso es lento, pero la ejecución es rápida. En China, las relaciones de confianza (<em>guanxi</em>) y preservar la imagen pública (<em>mianzi</em>) son centrales. En Alemania, la confianza se basa a menudo en la competencia técnica y el cumplimiento.</p>
<h3>Cuidado con los estereotipos</h3>
<p>Los marcos culturales describen tendencias de grupo, no a cada persona. La cultura de la empresa, la profesión y la experiencia internacional del interlocutor pesan tanto como la nacionalidad.</p>
<div class="example">La fusión de Daimler-Benz y Chrysler en 1998 se presentó como “una fusión entre iguales”. Las diferencias en estilos de decisión, jerarquía y retribución entre los directivos alemanes y estadounidenses contribuyeron a sus problemas. En 2007 Daimler vendió la mayor parte de Chrysler.</div>
<div class="key">Prepara la negociación cultural igual que la económica: cómo se comunica, cómo se decide y cómo se confía al otro lado.</div>`,
  caso: {
    titulo: 'Cerámicas Levante: el socio japonés',
    situacion: `<p>Una empresa cerámica española negocia una alianza con un distribuidor japonés. Tras tres reuniones, los japoneses no han dicho “no”, pero tampoco han tomado una decisión. Piden cada vez más información técnica y han traído personas nuevas a cada reunión.</p>`,
    dilema: `<p>El director comercial español cree que están dando largas y quiere fijar un plazo de dos semanas para cerrar o romper.</p>`,
    pregunta: '¿Qué harías tú? ¿Cómo interpretas su comportamiento?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada concepto con su significado.',
      pairs: [['Nemawashi', 'Consultas previas para preparar una decisión'], ['Guanxi', 'Red de relaciones de confianza'], ['Mianzi', 'Imagen pública o prestigio']],
      explain: 'Son conceptos clave para negociar en Japón y China.' },
    { type: 'mcq', q: 'En una cultura de alto contexto…',
      options: ['El mensaje está sobre todo en las palabras explícitas', 'El significado depende mucho de la relación, el tono y lo que no se dice', 'Se prefieren los contratos muy breves', 'No importan las relaciones'],
      answer: 1,
      explain: 'Según Edward Hall, en alto contexto hay que leer entre líneas.' },
    { type: 'tf', q: 'Los marcos culturales permiten predecir con seguridad cómo negociará cada persona de un país.', answer: false,
      explain: 'Describen tendencias de grupo. La empresa, la profesión y la experiencia de cada persona también influyen.' },
    { type: 'mcq', q: 'En Cerámicas Levante, ¿qué interpretación es más probable?',
      options: ['Que no les interesa la alianza', 'Que están construyendo consenso interno, con consultas a más personas antes de decidir', 'Que quieren bajar el precio', 'Que esperan una amenaza'],
      answer: 1,
      explain: 'Traer personas nuevas y pedir más información es típico del nemawashi. Un ultimátum podría romper el proceso.' },
    { type: 'mcq', q: 'Según Erin Meyer, ¿qué distingue la escala de “confiar”?',
      options: ['Si se confía en los contratos o en los abogados', 'Si la confianza se basa en las tareas cumplidas o en la relación personal', 'Si se confía en los jefes o en los subordinados', 'Si se confía en la tecnología'],
      answer: 1,
      explain: 'En unas culturas la confianza se gana trabajando bien; en otras, compartiendo tiempo y conociéndose.' },
    { type: 'num', q: 'Una decisión en Japón tarda 10 semanas en prepararse y 4 en ejecutarse. Una alternativa rápida tarda 2 semanas en decidirse, pero 16 en ejecutarse por las resistencias. ¿Cuántas semanas ahorra el primer enfoque en total?', answer: 4, tol: 0.1, unit: 'semanas',
      explain: '10 + 4 = 14 frente a 2 + 16 = 18: ahorra 4 semanas. Decidir despacio puede ser más rápido de principio a fin.' },
    { type: 'open', q: 'Piensa en un interlocutor de otra cultura con quien hayas trabajado. ¿Qué diferencias notaste y cómo adaptarías tu estilo?',
      guide: 'las diferencias en comunicación, confianza, discrepancia y decisión, ejemplos concretos y qué cambiarías en la preparación y en la mesa.' }
  ],
  resumen: [
    'La cultura influye en la comunicación, la confianza, la discrepancia y la decisión.',
    'Hall, Hofstede y Meyer ofrecen marcos útiles, pero describen tendencias, no personas.',
    'Decidir más despacio puede acelerar la ejecución.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 14,
  concept: `
<p>Algunas negociaciones se bloquean por las emociones, por tácticas duras o por un conflicto que viene de lejos. William Ury, en <em>Getting Past No</em> (1991), propuso una estrategia en cinco pasos para tratar con interlocutores difíciles:</p>
<ol>
<li><strong>Subir al balcón:</strong> tomar distancia, no reaccionar en caliente.</li>
<li><strong>Ponerse del lado del otro:</strong> escuchar, reconocer su punto de vista, darle la razón donde la tenga.</li>
<li><strong>Replantear:</strong> convertir los ataques y las posiciones en preguntas sobre intereses.</li>
<li><strong>Tender un puente de oro:</strong> facilitar que el otro diga sí sin perder la cara.</li>
<li><strong>Usar el poder para educar:</strong> mostrar las consecuencias de no acordar, sin humillar.</li>
</ol>
<h3>Empatía táctica</h3>
<p>Chris Voss, antiguo negociador de rehenes del FBI, recomienda <strong>etiquetar emociones</strong> (“parece que te preocupa…”) y hacer <strong>preguntas calibradas</strong> que empiezan por “cómo” o “qué” (“¿cómo puedo hacer eso?”), que obligan al otro a pensar en tu problema.</p>
<h3>Tácticas duras habituales</h3>
<p>Poli bueno y poli malo, ultimátums, plazos artificiales, ofertas que caducan, pedir “un último detalle” al final (<em>nibbling</em>). La mejor defensa es <strong>nombrar la táctica</strong> con calma y volver a los intereses y criterios.</p>
<h3>Estilos ante el conflicto</h3>
<p>El modelo de Thomas-Kilmann distingue cinco estilos según la preocupación por uno mismo y por el otro: competir, colaborar, comprometerse, evitar y acomodarse. Ninguno es siempre el mejor: depende de lo que está en juego y de la relación.</p>
<div class="key">Ante la dureza, sube al balcón, escucha, replantea y facilita que el otro diga sí sin perder la cara.</div>`,
  caso: {
    titulo: 'Construcciones Turia: la reclamación del cliente',
    situacion: `<p>El cliente de una obra entra en la reunión gritando que el proyecto lleva tres meses de retraso, amenaza con no pagar la última factura de 900.000 € y exige una rebaja del 20 %. Parte del retraso se debe a cambios que pidió el propio cliente.</p>`,
    dilema: `<p>El jefe de obra quiere responder con los correos que prueban los cambios. El director financiero quiere amenazar con ir a juicio.</p>`,
    pregunta: '¿Qué harías tú en los primeros diez minutos de la reunión?'
  },
  ex: [
    { type: 'order', q: 'Ordena los cinco pasos de William Ury para negociaciones difíciles.',
      items: ['Subir al balcón', 'Ponerse del lado del otro', 'Replantear', 'Tender un puente de oro', 'Usar el poder para educar'],
      explain: 'Primero se controla la propia reacción y al final, si hace falta, se muestran las consecuencias de no acordar.' },
    { type: 'mcq', q: '¿Qué es una pregunta calibrada según Chris Voss?',
      options: ['Una pregunta de sí o no', 'Una pregunta abierta con “cómo” o “qué” que hace pensar al otro en tu problema', 'Una pregunta trampa', 'Una pregunta con la respuesta incluida'],
      answer: 1,
      explain: 'Por ejemplo: “¿Cómo puedo hacer eso con este presupuesto?”.' },
    { type: 'tf', q: 'Ante una táctica dura, como un plazo artificial, nombrarla con calma suele restarle eficacia.', answer: true,
      explain: 'Hacer visible la táctica la neutraliza y permite volver a los intereses.' },
    { type: 'match', q: 'Empareja cada estilo de Thomas-Kilmann con su descripción.',
      pairs: [['Colaborar', 'Mucha atención a lo propio y a lo del otro'], ['Acomodarse', 'Poca atención a lo propio y mucha a lo del otro'], ['Evitar', 'Poca atención a lo propio y a lo del otro']],
      explain: 'Competir es lo contrario de acomodarse; comprometerse es el punto intermedio.' },
    { type: 'mcq', q: 'En Construcciones Turia, ¿cuál es la mejor primera reacción?',
      options: ['Sacar los correos y demostrar que el cliente miente', 'Amenazar con un juicio', 'Escuchar, reconocer su frustración por el retraso y proponer revisar juntos la cronología y las causas', 'Ofrecer la rebaja del 20 %'],
      answer: 2,
      explain: 'Primero se baja la tensión. Los hechos servirán después, como criterio objetivo, no como arma.' },
    { type: 'num', q: 'Si la constructora va a juicio, estima un 60 % de probabilidad de cobrar los 900.000 € y unos costes de 90.000 €. ¿Cuál es el valor esperado del juicio?', answer: 450000, tol: 1, unit: '€',
      explain: '0,6 × 900.000 − 90.000 = 450.000 €. Cualquier acuerdo por encima de esa cifra mejora la alternativa del juicio, sin contar tiempo ni relación.' },
    { type: 'open', q: 'Recuerda una conversación difícil en la que reaccionaste en caliente. ¿Cómo la habrías llevado con los cinco pasos de Ury?',
      guide: 'qué te provocó, cómo podrías haber subido al balcón, qué habrías escuchado, cómo habrías replanteado y qué puente de oro podrías haber ofrecido.' }
  ],
  resumen: [
    'Ury propone cinco pasos: balcón, ponerse del lado del otro, replantear, puente de oro y educar con el poder.',
    'Etiquetar emociones y hacer preguntas calibradas desbloquea conversaciones.',
    'Nombrar las tácticas duras las neutraliza.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 13,
  concept: `
<p>No toda la incertidumbre es igual. Frank Knight, en <em>Risk, Uncertainty and Profit</em> (1921), distinguió entre:</p>
<ul>
<li><strong>Riesgo:</strong> los resultados posibles y sus probabilidades se conocen o se pueden estimar con datos (una ruleta, la siniestralidad de una cartera de seguros).</li>
<li><strong>Incertidumbre:</strong> no se conocen bien las probabilidades, o ni siquiera todos los resultados posibles (una tecnología nueva, un cambio geopolítico).</li>
</ul>
<p>Para Knight, el beneficio empresarial es precisamente la recompensa por asumir la incertidumbre que no se puede asegurar.</p>
<h3>Aversión a la ambigüedad</h3>
<p>Daniel Ellsberg (1961) mostró que la mayoría prefiere apostar a una urna con 50 bolas rojas y 50 negras que a otra con 100 bolas en proporción desconocida, aunque no haya ninguna razón para pensar que la segunda es peor. Preferimos el riesgo conocido a la ambigüedad.</p>
<h3>Cómo decidir cuando no hay probabilidades fiables</h3>
<ul>
<li><strong>Maximin:</strong> elegir la opción cuyo peor resultado es el mejor.</li>
<li><strong>Minimax del arrepentimiento:</strong> calcular, para cada escenario, cuánto lamentarías no haber elegido la mejor opción, y elegir la que minimiza el arrepentimiento máximo.</li>
<li><strong>Robustez:</strong> buscar opciones que funcionen razonablemente bien en muchos futuros.</li>
<li><strong>Pequeñas apuestas y aprendizaje:</strong> experimentar, pagar por información y mantener la flexibilidad.</li>
</ul>
<div class="example">Nassim Taleb llamó <em>cisnes negros</em> a los sucesos raros, de gran impacto y que solo parecen previsibles a posteriori. Su recomendación no es predecirlos, sino reducir la exposición a los negativos y aumentar la exposición a los positivos.</div>
<div class="key">Cuando las probabilidades no son fiables, deja de buscar la predicción perfecta y busca decisiones robustas y flexibles.</div>`,
  caso: {
    titulo: 'Energías Sil: la planta de hidrógeno',
    situacion: `<p>Una empresa energética debe decidir si construye una gran planta de hidrógeno verde, una pequeña o ninguna. El resultado depende del precio futuro del hidrógeno y de las ayudas públicas, sobre los que los expertos discrepan mucho.</p>`,
    dilema: `<p>El equipo de estrategia ha presentado tres previsiones distintas y pide más tiempo para afinarlas. El consejero delegado quiere decidir ya, “con la mejor previsión”.</p>`,
    pregunta: '¿Qué harías tú? ¿Qué criterio de decisión usarías?'
  },
  ex: [
    { type: 'mcq', q: 'Según Frank Knight, ¿qué distingue el riesgo de la incertidumbre?',
      options: ['El riesgo es más grave', 'En el riesgo se conocen o pueden estimarse las probabilidades; en la incertidumbre, no', 'La incertidumbre solo afecta a las finanzas', 'No hay diferencia'],
      answer: 1,
      explain: 'El riesgo se puede medir y asegurar; la incertidumbre, no.' },
    { type: 'tf', q: 'El experimento de Ellsberg muestra que las personas prefieren apuestas con probabilidades conocidas aunque no haya razón para creer que la alternativa es peor.', answer: true,
      explain: 'Es la aversión a la ambigüedad.' },
    { type: 'num', q: 'Planta grande: +100 si el mercado es bueno y −60 si es malo. Planta pequeña: +40 y −10. Ninguna: 0 y 0. Con el criterio maximin, ¿cuál es el peor resultado de la opción elegida?', answer: 0, tol: 0.1,
      explain: 'Los peores resultados son −60, −10 y 0. Maximin elige no construir, cuyo peor resultado es 0.' },
    { type: 'num', q: 'Con los mismos datos, calcula el arrepentimiento máximo de la planta pequeña. (Mercado bueno: la mejor opción da 100. Mercado malo: la mejor da 0.)', answer: 60, tol: 0.1,
      explain: 'Si el mercado es bueno lamentas 100 − 40 = 60; si es malo, 0 − (−10) = 10. El máximo es 60. La grande tiene 60 y ninguna, 100: la pequeña o la grande minimizan el arrepentimiento.' },
    { type: 'match', q: 'Empareja cada criterio con su lógica.',
      pairs: [['Maximin', 'Elegir el mejor de los peores resultados'], ['Minimax del arrepentimiento', 'Minimizar lo máximo que lamentarías'], ['Robustez', 'Funcionar razonablemente bien en muchos futuros']],
      explain: 'Son alternativas al valor esperado cuando las probabilidades no son fiables.' },
    { type: 'mcq', q: 'En Energías Sil, ¿qué enfoque es más sensato?',
      options: ['Elegir la previsión del experto más prestigioso', 'Esperar a tener una previsión exacta', 'Comparar opciones según su robustez, empezar con una planta pequeña ampliable y fijar señales que indiquen cuándo crecer', 'Construir la grande para no quedarse atrás'],
      answer: 2,
      explain: 'Con incertidumbre radical, la flexibilidad y el aprendizaje valen más que una previsión más fina.' },
    { type: 'open', q: '¿Qué decisión importante de tu empresa se está tratando como riesgo cuando en realidad es incertidumbre?',
      guide: 'la decisión, por qué las probabilidades no son fiables, qué criterio de decisión usarías y qué pequeñas apuestas permitirían aprender antes de comprometerse.' }
  ],
  resumen: [
    'Riesgo es incertidumbre medible; la incertidumbre knightiana no tiene probabilidades fiables.',
    'Preferimos el riesgo conocido a la ambigüedad.',
    'Sin probabilidades fiables, busca robustez, flexibilidad y aprendizaje.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 14,
  concept: `
<p>La <strong>planificación por escenarios</strong> no intenta predecir el futuro, sino imaginar varios futuros plausibles para tomar mejores decisiones hoy.</p>
<h3>El caso Shell</h3>
<p>A principios de los años setenta, un equipo de Royal Dutch Shell dirigido por Pierre Wack construyó escenarios en los que los países productores tomaban el control del precio del petróleo. Cuando llegó la crisis de 1973, Shell estaba mejor preparada mentalmente que sus competidores para reaccionar. Wack escribió que el objetivo de los escenarios es <strong>cambiar los modelos mentales</strong> de los directivos, no acertar.</p>
<h3>Cómo se construyen</h3>
<ol>
<li>Definir la <strong>pregunta focal</strong> y el horizonte (por ejemplo, “¿cómo será el mercado de la movilidad urbana en 2035?”).</li>
<li>Identificar las <strong>fuerzas motrices</strong>: tendencias sociales, tecnológicas, económicas, medioambientales y políticas.</li>
<li>Separar las <strong>tendencias predeterminadas</strong> (que ocurrirán casi seguro, como el envejecimiento) de las <strong>incertidumbres críticas</strong> (muy importantes y muy inciertas).</li>
<li>Elegir dos incertidumbres críticas y cruzarlas en una <strong>matriz de 2 × 2</strong>, que da cuatro escenarios.</li>
<li>Escribir una <strong>narrativa</strong> coherente para cada escenario, con un nombre memorable.</li>
<li>Analizar las <strong>implicaciones</strong>: qué estrategias funcionan en todos los escenarios y cuáles solo en alguno.</li>
<li>Definir <strong>señales de alerta</strong> que indiquen hacia qué escenario se mueve el mundo.</li>
</ol>
<div class="example">Tras el fin del apartheid, el ejercicio de Mont Fleur (1991-1992) reunió a políticos, empresarios y activistas sudafricanos para construir cuatro escenarios con nombres de aves. Uno de ellos, “el vuelo de los flamencos”, describía una transición lenta e inclusiva, y ayudó a crear un lenguaje común sobre el futuro del país.</div>
<div class="key">Los escenarios sirven para encontrar estrategias robustas y para detectar antes hacia dónde va el mundo.</div>`,
  caso: {
    titulo: 'Autobuses Miño: la flota de 2035',
    situacion: `<p>Una empresa de autobuses interurbanos debe decidir su inversión en flota para los próximos diez años: diésel, gas, eléctrico o hidrógeno. Los autobuses duran unos quince años.</p>`,
    dilema: `<p>Dos factores son muy inciertos: la velocidad de la regulación contra el diésel y el coste de las baterías. El director financiero pide “una previsión clara”. El director de operaciones propone hacer escenarios.</p>`,
    pregunta: '¿Qué dos incertidumbres cruzarías y qué estrategia buscarías?'
  },
  ex: [
    { type: 'order', q: 'Ordena los pasos para construir escenarios.',
      items: ['Definir la pregunta focal y el horizonte', 'Identificar las fuerzas motrices', 'Separar tendencias predeterminadas de incertidumbres críticas', 'Cruzar dos incertidumbres críticas en una matriz', 'Escribir las narrativas', 'Analizar implicaciones y definir señales de alerta'],
      explain: 'Se parte de la pregunta y se termina en decisiones y señales que vigilar.' },
    { type: 'num', q: 'Si cruzas tres incertidumbres críticas, cada una con dos resultados posibles, ¿cuántos escenarios obtienes?', answer: 8, tol: 0.1,
      explain: '2 × 2 × 2 = 8. Por eso se suelen elegir solo dos incertidumbres: cuatro escenarios ya son manejables.' },
    { type: 'tf', q: 'Según Pierre Wack, el objetivo principal de los escenarios es acertar qué futuro ocurrirá.', answer: false,
      explain: 'El objetivo es cambiar los modelos mentales de los directivos para que decidan mejor y reaccionen antes.' },
    { type: 'match', q: 'Clasifica cada factor para Autobuses Miño.',
      pairs: [['Envejecimiento de la población', 'Tendencia predeterminada'], ['Coste futuro de las baterías', 'Incertidumbre crítica'], ['Compra de autobuses eléctricos por un competidor', 'Señal de alerta']],
      explain: 'Las tendencias casi seguras no generan escenarios; las incertidumbres críticas sí; las señales indican hacia dónde vamos.' },
    { type: 'mcq', q: '¿Qué es una estrategia robusta en planificación por escenarios?',
      options: ['La que funciona mejor en el escenario más probable', 'La que da resultados aceptables en todos los escenarios', 'La más arriesgada', 'La que no requiere inversión'],
      answer: 1,
      explain: 'Las estrategias robustas son la base; las apuestas específicas se activan cuando aparecen las señales.' },
    { type: 'mcq', q: 'En Autobuses Miño, ¿qué decisión es más robusta?',
      options: ['Comprar toda la flota diésel ahora, que es lo más barato', 'Esperar diez años', 'Comprar parte de la flota eléctrica en las rutas cortas, preparar las cocheras para la recarga y revisar cada año según la regulación y el coste de las baterías', 'Apostar todo al hidrógeno'],
      answer: 2,
      explain: 'Combina una apuesta que funciona en casi todos los escenarios con flexibilidad y señales de alerta.' },
    { type: 'open', q: 'Elige una decisión estratégica de tu sector. ¿Qué dos incertidumbres críticas cruzarías y cómo se llamarían los cuatro escenarios?',
      guide: 'la pregunta focal, las dos incertidumbres, una breve descripción de cada escenario, qué estrategia funcionaría en todos y qué señales vigilarías.' }
  ],
  resumen: [
    'Los escenarios no predicen: amplían los modelos mentales.',
    'Se construyen cruzando dos incertidumbres críticas en una matriz de 2 × 2.',
    'Sirven para encontrar estrategias robustas y señales de alerta.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 15,
  concept: `
<p>El valor actual neto tradicional supone que una inversión se decide hoy y no se puede cambiar. En la realidad, los directivos pueden <strong>esperar, ampliar, reducir, abandonar o cambiar</strong> el proyecto según lo que ocurra. Esa flexibilidad tiene valor. Stewart Myers acuñó en 1977 el término <strong>opciones reales</strong> para describirla.</p>
<h3>Tipos de opciones reales</h3>
<ul>
<li><strong>Esperar:</strong> retrasar la inversión hasta tener más información.</li>
<li><strong>Ampliar:</strong> empezar pequeño y crecer si funciona.</li>
<li><strong>Abandonar:</strong> salir y recuperar parte de la inversión si va mal.</li>
<li><strong>Cambiar:</strong> pasar de un insumo o producto a otro (una planta que puede usar gas o petróleo).</li>
<li><strong>Por etapas:</strong> invertir en fases, como en el desarrollo de un medicamento.</li>
</ul>
<h3>Un ejemplo sencillo</h3>
<p>Una inversión de 100 hoy valdrá 150 o 60, con la misma probabilidad. Su VAN estático (sin descontar, por simplicidad) es 0,5 × 150 + 0,5 × 60 − 100 = <strong>5</strong>. Si puedes esperar un año y ver qué ocurre, solo invertirás si vale 150: el valor esperado es 0,5 × (150 − 100) = <strong>25</strong>. La opción de esperar vale 25 − 5 = <strong>20</strong>.</p>
<h3>Cuándo valen más las opciones</h3>
<p>Las opciones valen más cuanto mayor es la <strong>incertidumbre</strong>, cuanto más tiempo puedes mantenerlas abiertas y cuanto más fácil es ejercerlas. Por eso, al contrario que en el análisis tradicional, la incertidumbre puede aumentar el valor de un proyecto flexible. Pero mantener opciones abiertas también tiene costes: competidores que se adelantan o ventajas que se pierden.</p>
<div class="example">Las farmacéuticas invierten en fases: cada ensayo clínico es una opción de pasar a la siguiente fase o abandonar. Merck fue una de las primeras empresas en usar el análisis de opciones para evaluar proyectos de investigación en los años noventa.</div>
<div class="key">La flexibilidad tiene valor, y ese valor crece con la incertidumbre.</div>`,
  caso: {
    titulo: 'Viñedos Albar: la nueva bodega',
    situacion: `<p>Una empresa vinícola estudia construir una bodega grande en una nueva denominación de origen. El VAN estático es ligeramente negativo. Otra opción es arrendar viñedos durante tres años con opción de compra, elaborar en una bodega alquilada y construir solo si los vinos tienen éxito.</p>`,
    dilema: `<p>El director financiero quiere descartar el proyecto porque el VAN es negativo. El director de estrategia cree que la opción de compra cambia el análisis.</p>`,
    pregunta: '¿Qué harías tú? ¿Cómo valorarías la flexibilidad?'
  },
  ex: [
    { type: 'num', q: 'Una inversión de 100 valdrá 150 o 60 con la misma probabilidad. Sin descontar, ¿cuál es su VAN estático?', answer: 5, tol: 0.1,
      explain: '0,5 × 150 + 0,5 × 60 − 100 = 105 − 100 = 5.' },
    { type: 'num', q: 'Con los mismos datos, si puedes esperar a saber el resultado e invertir solo si vale 150, ¿cuánto vale la opción de esperar?', answer: 20, tol: 0.1,
      explain: 'Esperando: 0,5 × (150 − 100) = 25. La opción vale 25 − 5 = 20.' },
    { type: 'match', q: 'Empareja cada situación con su tipo de opción real.',
      pairs: [['Una planta que puede usar gas o petróleo', 'Opción de cambiar'], ['Abrir una tienda piloto y expandir si funciona', 'Opción de ampliar'], ['Vender la maquinaria si el proyecto fracasa', 'Opción de abandonar']],
      explain: 'Cada tipo de flexibilidad protege frente a un riesgo o aprovecha una oportunidad distinta.' },
    { type: 'tf', q: 'Una mayor incertidumbre reduce siempre el valor de un proyecto con opciones reales.', answer: false,
      explain: 'Con opciones, la incertidumbre aumenta el valor: puedes aprovechar lo bueno y limitar lo malo.' },
    { type: 'mcq', q: '¿Qué coste tiene mantener una opción abierta durante mucho tiempo?',
      options: ['Ninguno', 'Que un competidor se adelante o se pierdan ventajas por llegar tarde', 'Que aumenta la incertidumbre', 'Que el VAN estático sube'],
      answer: 1,
      explain: 'Esperar tiene valor, pero también puede ceder el mercado a otros.' },
    { type: 'mcq', q: 'En Viñedos Albar, ¿qué recomendación es más coherente con lo aprendido?',
      options: ['Descartar el proyecto por el VAN negativo', 'Construir la bodega grande ya', 'Arrendar con opción de compra, probar el mercado y construir solo si los vinos tienen éxito', 'Esperar diez años'],
      answer: 2,
      explain: 'La opción de compra limita la pérdida si va mal y conserva la posibilidad de crecer si va bien.' },
    { type: 'open', q: '¿Qué proyecto de tu empresa se podría rediseñar por etapas para crear opciones reales?',
      guide: 'el proyecto, las fases, qué se aprendería en cada una, qué decisión se tomaría al final de cada fase y cuánto se limitaría la pérdida máxima.' }
  ],
  resumen: [
    'Las opciones reales valoran la flexibilidad de esperar, ampliar, abandonar o cambiar.',
    'El valor de la opción es la diferencia entre el valor con flexibilidad y el VAN estático.',
    'Con opciones, la incertidumbre puede aumentar el valor de un proyecto.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 14,
  concept: `
<p>Los grupos pueden decidir mejor que las personas aisladas, porque suman información y perspectivas. Pero también pueden decidir peor.</p>
<h3>Pensamiento de grupo</h3>
<p>Irving Janis estudió en 1972 decisiones desastrosas como la invasión de bahía de Cochinos (1961). Llamó <strong>pensamiento de grupo</strong> a la tendencia de los grupos cohesionados a buscar el consenso y suprimir las dudas. Síntomas: ilusión de invulnerabilidad, autocensura, presión sobre los disidentes, ilusión de unanimidad. En la crisis de los misiles de 1962, el mismo equipo de Kennedy decidió mucho mejor: el presidente se ausentaba de algunas reuniones, se trabajó con grupos que defendían alternativas distintas y se invitó a expertos externos.</p>
<h3>Perfiles ocultos</h3>
<p>Garold Stasser y William Titus (1985) mostraron que los grupos tienden a hablar de la información que todos comparten y a ignorar la que solo conoce un miembro, aunque sea decisiva.</p>
<h3>Herramientas para decidir mejor</h3>
<ul>
<li><strong>Abogado del diablo</strong> o <strong>equipo rojo:</strong> alguien tiene el encargo de atacar la propuesta.</li>
<li><strong>Indagación dialéctica:</strong> dos equipos desarrollan alternativas opuestas.</li>
<li><strong>Opinión independiente antes de debatir:</strong> cada uno escribe su estimación antes de hablar.</li>
<li><strong>Que el jefe hable el último.</strong></li>
<li><strong>Método Delphi:</strong> rondas anónimas de expertos con retroalimentación.</li>
</ul>
<h3>La sabiduría de las multitudes</h3>
<p>En 1906 Francis Galton analizó 787 estimaciones del peso de un buey en una feria: la mediana, 1.207 libras, se quedó a menos del 1 % del peso real, 1.198. Las estimaciones agregadas funcionan cuando son <strong>independientes y diversas</strong>. El teorema del jurado de Condorcet dice algo parecido: si cada miembro acierta más de la mitad de las veces y decide de forma independiente, la mayoría acierta más que cada individuo.</p>
<div class="key">Para decidir bien en grupo, protege la independencia de las opiniones y da un papel formal al desacuerdo.</div>`,
  caso: {
    titulo: 'Banca Oria: el comité de inversiones',
    situacion: `<p>El comité de inversiones de un banco ha aprobado por unanimidad las últimas veinte operaciones. El presidente suele dar su opinión al principio de cada reunión. Una analista junior detectó un problema en una operación, pero no lo planteó porque “todos parecían de acuerdo”.</p>`,
    dilema: `<p>La operación ha generado pérdidas. El presidente cree que el comité funciona bien porque es “un equipo muy unido”.</p>`,
    pregunta: '¿Qué cambiarías en el funcionamiento del comité?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué describe el pensamiento de grupo de Janis?',
      options: ['La capacidad de los grupos para generar ideas', 'La tendencia de los grupos cohesionados a buscar el consenso y suprimir las dudas', 'La suma de las opiniones individuales', 'La decisión por mayoría'],
      answer: 1,
      explain: 'Janis lo estudió en decisiones como la invasión de bahía de Cochinos.' },
    { type: 'num', q: 'Un comité de 3 personas decide por mayoría. Cada una acierta el 70 % de las veces, de forma independiente. ¿Con qué probabilidad acierta la mayoría? (Responde en %.)', answer: 78.4, tol: 0.5, unit: '%',
      explain: 'Aciertan los tres (0,7³ = 0,343) o exactamente dos (3 × 0,7² × 0,3 = 0,441): 78,4 %, más que cada persona.' },
    { type: 'tf', q: 'Según Stasser y Titus, los grupos tienden a hablar sobre todo de la información que comparten todos sus miembros.', answer: true,
      explain: 'Por eso la información que solo tiene una persona se pierde, aunque sea decisiva.' },
    { type: 'match', q: 'Empareja cada herramienta con su propósito.',
      pairs: [['Abogado del diablo', 'Atacar la propuesta para encontrar puntos débiles'], ['Método Delphi', 'Rondas anónimas de expertos con retroalimentación'], ['Opinión escrita antes de debatir', 'Proteger la independencia de las estimaciones']],
      explain: 'Todas buscan que el desacuerdo y la información salgan a la luz.' },
    { type: 'mcq', q: '¿Qué condición necesita la sabiduría de las multitudes para funcionar?',
      options: ['Que todos sean expertos', 'Que las estimaciones sean independientes y diversas', 'Que el grupo debata hasta el consenso', 'Que decida el más experto'],
      answer: 1,
      explain: 'Si las personas se influyen entre sí, los errores dejan de compensarse.' },
    { type: 'mcq', q: 'En Banca Oria, ¿qué cambio es más eficaz?',
      options: ['Cambiar a la analista junior', 'Que el presidente hable el último, que cada miembro escriba su valoración antes de debatir y que se asigne un abogado del diablo en cada operación', 'Reducir el número de miembros', 'Aprobar solo por unanimidad'],
      answer: 1,
      explain: 'Protege la independencia de las opiniones y da un papel formal al desacuerdo.' },
    { type: 'open', q: 'Piensa en el último comité o reunión de decisión en que participaste. ¿Había señales de pensamiento de grupo? ¿Qué cambiarías?',
      guide: 'el grupo, cómo se tomó la decisión, quién habló primero, si alguien se calló, qué información se perdió y qué herramientas aplicarías.' }
  ],
  resumen: [
    'Los grupos cohesionados pueden caer en el pensamiento de grupo.',
    'Las opiniones independientes y diversas, bien agregadas, superan a las individuales.',
    'Que el jefe hable el último y dar un papel formal al desacuerdo mejora las decisiones.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 15,
  concept: `
<p>Una crisis combina <strong>amenaza grave, urgencia e información incompleta</strong>. Las decisiones que normalmente se toman en semanas hay que tomarlas en horas, con la presión de los medios y de las redes sociales.</p>
<h3>Decidir rápido</h3>
<p>John Boyd, piloto y estratega militar, describió el ciclo <strong>OODA</strong>: observar, orientarse, decidir y actuar. Quien completa el ciclo más rápido que la situación cambia mantiene la iniciativa. En crisis conviene:</p>
<ul>
<li>Crear un <strong>comité de crisis</strong> pequeño, con un responsable claro y autoridad para decidir.</li>
<li>Priorizar <strong>primero las personas</strong>, después el medio ambiente, los activos y la reputación.</li>
<li>Tomar decisiones <strong>reversibles</strong> rápido y reservar más análisis para las irreversibles.</li>
<li>Revisar las hipótesis a medida que llega información.</li>
</ul>
<h3>Comunicar en crisis</h3>
<p>Los centros para el control de enfermedades de Estados Unidos (CDC) resumen la comunicación de crisis en tres principios: <strong>ser el primero, tener razón y ser creíble</strong>. Hay que reconocer lo que no se sabe, mostrar empatía, decir qué se está haciendo y cuándo habrá más información. Una sola voz coherente evita contradicciones.</p>
<div class="example">En 1982 murieron siete personas en Chicago tras tomar cápsulas de Tylenol envenenadas. Johnson &amp; Johnson retiró unos 31 millones de frascos de todo el país, colaboró con las autoridades y los medios y relanzó el producto con un envase a prueba de manipulaciones. Su cuota de mercado se recuperó en menos de un año. En cambio, en 2010, tras la explosión de la plataforma Deepwater Horizon en el golfo de México, en la que murieron once trabajadores, el consejero delegado de BP minimizó al principio el vertido y se quejó en público del impacto de la crisis en su vida personal. Dejó el cargo pocos meses después.</div>
<div class="key">En una crisis: personas primero, un responsable claro, decisiones reversibles rápidas y una comunicación rápida, veraz y empática.</div>`,
  caso: {
    titulo: 'Lácteos Cantábrico: la alerta sanitaria',
    situacion: `<p>Un viernes por la noche, una empresa láctea recibe tres avisos de hospitales: varios niños han enfermado tras consumir un yogur de uno de sus lotes. Los análisis tardarán 48 horas. El lote está distribuido en 2.000 supermercados.</p>`,
    dilema: `<p>Retirar todo el lote costaría unos 1,5 millones de euros y daría la noticia a los medios. El director comercial propone esperar a los análisis. Los avisos ya empiezan a circular en redes sociales.</p>`,
    pregunta: '¿Qué harías tú en las próximas dos horas?'
  },
  ex: [
    { type: 'order', q: 'Ordena las fases del ciclo OODA de John Boyd.',
      items: ['Observar', 'Orientarse', 'Decidir', 'Actuar'],
      explain: 'Quien recorre el ciclo más rápido que cambia la situación mantiene la iniciativa.' },
    { type: 'mcq', q: '¿Cuál es el orden de prioridades habitual en una crisis?',
      options: ['Reputación, activos, personas', 'Personas, medio ambiente, activos y reputación', 'Activos, personas, reputación', 'Accionistas, clientes, empleados'],
      answer: 1,
      explain: 'Proteger a las personas es lo primero; además, es lo que mejor protege la reputación a largo plazo.' },
    { type: 'match', q: 'Empareja cada principio de comunicación de crisis de los CDC con su significado.',
      pairs: [['Ser el primero', 'Comunicar pronto antes de que otros ocupen el espacio'], ['Tener razón', 'Dar información veraz y reconocer lo que no se sabe'], ['Ser creíble', 'Mostrar empatía, coherencia y transparencia']],
      explain: 'Callar mientras se espera la información perfecta deja que otros cuenten la historia.' },
    { type: 'tf', q: 'En una crisis conviene decidir con rapidez las acciones reversibles y reservar más análisis para las irreversibles.', answer: true,
      explain: 'Retirar un producto puede revertirse; dañar la salud de las personas, no.' },
    { type: 'num', q: 'En Lácteos Cantábrico, si no retiran el lote estiman un 30 % de probabilidad de que esté contaminado, con un coste total en ese caso de 20 millones de euros entre daños, sanciones y reputación. ¿Cuál es el coste esperado de no retirarlo, en millones?', answer: 6, tol: 0.01, unit: 'M€',
      explain: '0,3 × 20 = 6 millones, cuatro veces el coste de la retirada. Y eso sin contar el daño a los niños, que no se compensa con dinero.' },
    { type: 'mcq', q: '¿Qué hizo bien Johnson & Johnson en la crisis del Tylenol de 1982?',
      options: ['Esperar a que la policía aclarara el caso', 'Retirar unos 31 millones de frascos, colaborar con las autoridades y los medios y relanzar el producto con un envase seguro', 'Negar cualquier responsabilidad', 'Bajar el precio del producto'],
      answer: 1,
      explain: 'Antepuso la seguridad de los clientes y recuperó su cuota de mercado en menos de un año.' },
    { type: 'open', q: 'Prepara en cinco líneas el primer comunicado de Lácteos Cantábrico.',
      guide: 'qué ha pasado, a quién afecta, qué se está haciendo (retirada, colaboración con las autoridades), qué deben hacer los consumidores, la empatía con las familias y cuándo habrá más información.' }
  ],
  resumen: [
    'En una crisis, las personas van primero, con un responsable claro y un comité pequeño.',
    'Decide rápido lo reversible y revisa tus hipótesis con la nueva información.',
    'Comunica pronto, con veracidad y empatía, y con una sola voz.'
  ]
}

]);
