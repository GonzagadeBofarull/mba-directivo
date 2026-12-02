/* =========================================================
   MÓDULO 12 — Dirección general: el rol del CEO
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(12, [

/* ---------- 1 ---------- */
{
  minutes: 13,
  concept: `
<p>El director general (CEO) es el único directivo responsable de <strong>la empresa en su conjunto</strong>. Un director funcional optimiza su área; el director general debe integrar finanzas, marketing, operaciones y personas en decisiones que ninguna función puede tomar sola.</p>
<h3>Siete sorpresas del nuevo director general</h3>
<p>Michael Porter, Jay Lorsch y Nitin Nohria entrevistaron a directores generales recién nombrados (<em>Harvard Business Review</em>, 2004). Encontraron siete sorpresas:</p>
<ol>
<li>No puedes dirigir la empresa tú solo.</li>
<li>Dar órdenes tiene un coste muy alto.</li>
<li>Es difícil saber lo que pasa realmente.</li>
<li>Siempre estás enviando un mensaje, aunque no quieras.</li>
<li>No eres el jefe: respondes ante el consejo.</li>
<li>Complacer a los accionistas no es el objetivo.</li>
<li>Sigues siendo humano.</li>
</ol>
<h3>En qué emplean su tiempo</h3>
<p>Porter y Nohria estudiaron durante tres meses la agenda de 27 directores generales de grandes empresas (2018). Trabajaban de media unas <strong>62,5 horas a la semana</strong> y pasaban alrededor del <strong>72 %</strong> de su tiempo en reuniones. Los más eficaces protegían tiempo para pensar a solas, dedicaban mucho tiempo a las personas y a la cultura, y usaban la agenda como herramienta de liderazgo: el lugar en el que pasan su tiempo dice a la organización qué es importante.</p>
<h3>Las tareas que solo hace el director general</h3>
<ul>
<li>Fijar la dirección: propósito, estrategia y prioridades.</li>
<li>Asignar el capital y las personas clave.</li>
<li>Construir el equipo de dirección y la cultura.</li>
<li>Representar a la empresa ante el consejo, los inversores y la sociedad.</li>
<li>Decidir cuando las funciones discrepan.</li>
</ul>
<div class="key">El director general integra el todo. Su trabajo consiste menos en decidir cada asunto y más en decidir lo esencial y crear las condiciones para que otros decidan bien.</div>`,
  caso: {
    titulo: 'Grupo Ancares: el primer año de la nueva directora general',
    situacion: `<p>Una directora financiera brillante acaba de ser nombrada directora general de un grupo industrial. Tres meses después revisa personalmente cada inversión, contesta cientos de correos al día y apenas ha visitado las fábricas ni a los clientes.</p>`,
    dilema: `<p>Los directores de área se quejan de que todas las decisiones suben hasta ella. El presidente del consejo le pide “más visión y menos detalle”.</p>`,
    pregunta: '¿Qué le aconsejarías tú?'
  },
  ex: [
    { type: 'mcq', q: '¿Cuál es la diferencia esencial entre un director funcional y un director general?',
      options: ['El director general trabaja más horas', 'El director general es responsable del conjunto y debe integrar todas las funciones', 'El director general conoce mejor cada área', 'No hay diferencia'],
      answer: 1,
      explain: 'Ninguna función puede tomar sola las decisiones que afectan a toda la empresa.' },
    { type: 'num', q: 'Según Porter y Nohria, los directores generales trabajaban unas 62,5 horas a la semana y pasaban el 72 % en reuniones. ¿Cuántas horas semanales pasaban en reuniones? (Redondea a un decimal.)', answer: 45, tol: 0.1, unit: 'horas',
      explain: '62,5 × 0,72 = 45 horas. Por eso es tan importante elegir bien en qué reuniones estar.' },
    { type: 'tf', q: 'Una de las sorpresas de los nuevos directores generales es que dar órdenes tiene un coste muy alto.', answer: true,
      explain: 'Imponer decisiones resta autoridad al equipo y crea dependencia. El director general dirige más con la influencia que con las órdenes.' },
    { type: 'match', q: 'Empareja cada sorpresa con su significado.',
      pairs: [['Siempre estás enviando un mensaje', 'Cada gesto y cada agenda se interpreta en la organización'], ['Es difícil saber lo que pasa realmente', 'La información llega filtrada'], ['No eres el jefe', 'Respondes ante el consejo']],
      explain: 'Son tres de las siete sorpresas de Porter, Lorsch y Nohria.' },
    { type: 'mcq', q: '¿Qué hacían los directores generales más eficaces con su agenda?',
      options: ['Asistir a todas las reuniones posibles', 'Proteger tiempo para pensar y dedicarlo a las personas, la cultura y las prioridades', 'Delegar toda la relación con el consejo', 'Dedicarse sobre todo al correo'],
      answer: 1,
      explain: 'La agenda del director general comunica lo que es importante.' },
    { type: 'mcq', q: 'En Grupo Ancares, ¿qué consejo es más útil?',
      options: ['Seguir revisando cada inversión para evitar errores', 'Fijar umbrales de decisión para sus directores, dedicar tiempo a clientes, fábricas y equipo, y reservar su energía para la estrategia, el capital y las personas', 'Contratar a un asistente que conteste los correos', 'Pedir al consejo que reduzca sus expectativas'],
      answer: 1,
      explain: 'Si todas las decisiones suben, la organización deja de decidir y ella deja de dirigir.' },
    { type: 'open', q: 'Revisa tu agenda de la última semana. ¿Qué porcentaje dedicaste a lo que solo tú puedes hacer? ¿Qué cambiarías?',
      guide: 'las categorías de tiempo (reuniones, correo, personas, clientes, estrategia, pensar), su peso, lo que podrías delegar, lo que deberías proteger y el mensaje que envía tu agenda.' }
  ],
  resumen: [
    'El director general es responsable del conjunto e integra todas las funciones.',
    'Sus principales tareas son fijar la dirección, asignar capital y personas y construir el equipo y la cultura.',
    'Su agenda es una herramienta de liderazgo: comunica lo que importa.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 13,
  concept: `
<p>Michael Watkins, en <em>The First 90 Days</em> (2003), sostiene que las transiciones a un nuevo puesto directivo son momentos de gran riesgo y gran oportunidad: los primeros meses marcan la trayectoria.</p>
<h3>Diagnosticar la situación: el modelo STARS</h3>
<ul>
<li><strong>Arranque</strong> (<em>start-up</em>): crear un negocio nuevo. Hay que reunir personas y recursos.</li>
<li><strong>Reflotamiento</strong> (<em>turnaround</em>): un negocio en dificultades. Hay que actuar rápido.</li>
<li><strong>Crecimiento acelerado</strong> (<em>accelerated growth</em>): escalar algo que funciona.</li>
<li><strong>Realineamiento</strong> (<em>realignment</em>): un negocio que va bien, pero se dirige hacia problemas que la organización no ve.</li>
<li><strong>Mantener el éxito</strong> (<em>sustaining success</em>): proteger lo que funciona y prepararse para lo siguiente.</li>
</ul>
<p>Cada situación exige un ritmo y un estilo distintos. El error más frecuente es aplicar lo que funcionó en el puesto anterior.</p>
<h3>Las claves de los primeros 90 días</h3>
<ol>
<li><strong>Prepararse</strong> mentalmente para el nuevo papel.</li>
<li><strong>Aprender deprisa</strong>: escuchar a clientes, empleados de todos los niveles, proveedores y consejeros.</li>
<li><strong>Ajustar la estrategia</strong> a la situación STARS.</li>
<li><strong>Negociar el éxito</strong> con el jefe o con el consejo: expectativas, recursos y estilo de trabajo.</li>
<li><strong>Conseguir victorias tempranas</strong> que generen credibilidad.</li>
<li><strong>Construir el equipo</strong> y las alianzas.</li>
</ol>
<div class="example">Watkins encontró en sus encuestas que los directivos estimaban que un líder recién llegado tarda una media de unos seis meses en alcanzar el “punto de equilibrio”: el momento en que aporta a la organización tanto valor como el que consume.</div>
<div class="key">Diagnostica antes de actuar, aprende deprisa, negocia las expectativas y consigue victorias tempranas.</div>`,
  caso: {
    titulo: 'Conservas Barbanza: el nuevo director general',
    situacion: `<p>Llegas como director general a una conservera que gana dinero, pero cuya cuota de mercado lleva cuatro años cayendo poco a poco ante las marcas blancas. El equipo cree que “las cosas van bien”.</p>`,
    dilema: `<p>En tu empresa anterior hiciste un reflotamiento con recortes rápidos. El consejo espera resultados en un año.</p>`,
    pregunta: '¿Qué harías en tus primeros 90 días?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada situación del modelo STARS con su reto principal.',
      pairs: [['Reflotamiento', 'Actuar rápido en un negocio en dificultades'], ['Realineamiento', 'Hacer ver problemas que la organización no percibe'], ['Mantener el éxito', 'Proteger lo que funciona y preparar lo siguiente']],
      explain: 'Cada situación exige un ritmo y un estilo distintos.' },
    { type: 'mcq', q: '¿Cuál es el error más frecuente en las transiciones directivas, según Watkins?',
      options: ['Escuchar demasiado', 'Aplicar lo que funcionó en el puesto anterior sin diagnosticar la nueva situación', 'Hablar con los clientes', 'Negociar expectativas con el jefe'],
      answer: 1,
      explain: 'Lo que funcionó en un reflotamiento puede destruir valor en un realineamiento.' },
    { type: 'num', q: 'Si un nuevo líder tarda unos 6 meses en alcanzar su punto de equilibrio, ¿qué porcentaje de su primer año ha pasado consumiendo más valor del que aporta?', answer: 50, tol: 0.1, unit: '%',
      explain: '6 / 12 = 50 %. Acelerar el aprendizaje acorta ese periodo.' },
    { type: 'tf', q: 'Según Watkins, conseguir victorias tempranas ayuda al nuevo directivo a ganar credibilidad.', answer: true,
      explain: 'Las victorias tempranas generan confianza y energía para los cambios mayores.' },
    { type: 'order', q: 'Ordena los primeros pasos de una buena transición directiva.',
      items: ['Prepararse para el nuevo papel', 'Aprender deprisa sobre el negocio y las personas', 'Diagnosticar la situación STARS y ajustar la estrategia', 'Negociar el éxito con el consejo', 'Conseguir victorias tempranas'],
      explain: 'Se diagnostica antes de actuar y se negocia antes de comprometer resultados.' },
    { type: 'mcq', q: 'En Conservas Barbanza, ¿qué enfoque es más adecuado?',
      options: ['Hacer recortes rápidos como en la empresa anterior', 'Reconocer que es un realineamiento: escuchar y reunir datos que muestren la caída, crear conciencia de la necesidad de cambiar y acordar con el consejo un calendario realista', 'No cambiar nada porque se gana dinero', 'Despedir al equipo directivo'],
      answer: 1,
      explain: 'En un realineamiento, el primer reto es que la organización vea el problema.' },
    { type: 'open', q: 'Piensa en tu próximo cambio de puesto, o en el último. ¿Qué situación STARS era? ¿Qué harías en los primeros 90 días?',
      guide: 'la situación, a quién escucharías, qué expectativas negociarías, qué victoria temprana buscarías y qué error de tu puesto anterior evitarías.' }
  ],
  resumen: [
    'Las transiciones directivas son momentos de alto riesgo y alta oportunidad.',
    'El modelo STARS ayuda a diagnosticar la situación antes de actuar.',
    'Aprender deprisa, negociar el éxito y conseguir victorias tempranas aceleran la transición.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 14,
  concept: `
<p>Propósito, visión, misión y estrategia se confunden a menudo. Un director general debe conectarlos en un sistema coherente que llegue hasta la organización.</p>
<h3>Ideología central y futuro deseado</h3>
<p>James Collins y Jerry Porras, en <em>Built to Last</em> (1994), estudiaron empresas que perduraron durante décadas. Combinaban una <strong>ideología central</strong> estable (valores y propósito) con un <strong>futuro deseado</strong> ambicioso, a menudo expresado como una meta grande y audaz (<em>BHAG</em>), y con una disposición constante a cambiar todo lo demás.</p>
<h3>Una estrategia como cascada de elecciones</h3>
<p>A. G. Lafley, antiguo consejero delegado de Procter &amp; Gamble, y Roger Martin, en <em>Playing to Win</em> (2013), definen la estrategia como cinco elecciones encadenadas:</p>
<ol>
<li><strong>¿Cuál es nuestra aspiración ganadora?</strong></li>
<li><strong>¿Dónde vamos a jugar?</strong> Mercados, clientes, canales, categorías.</li>
<li><strong>¿Cómo vamos a ganar?</strong> La propuesta de valor y la ventaja competitiva.</li>
<li><strong>¿Qué capacidades necesitamos?</strong></li>
<li><strong>¿Qué sistemas de gestión</strong> las sostienen y miden?</li>
</ol>
<p>Las elecciones deben ser coherentes entre sí. Una estrategia que no dice a qué se renuncia no es una estrategia.</p>
<h3>Conectar con la organización</h3>
<ul>
<li>Traducir la estrategia en pocas <strong>prioridades</strong> que todos entiendan.</li>
<li>Alinear la estructura, los recursos, los incentivos y la cultura.</li>
<li>Repetir el mensaje muchas veces y con coherencia.</li>
</ul>
<div class="example">Lafley cuenta que P&amp;G decidió en los años 2000 concentrarse en sus grandes marcas y categorías y en el cliente, al que llamaba “el jefe”, y vendió negocios que no encajaban, como sus marcas de alimentación. Ganar en menos sitios con más fuerza fue la base de su crecimiento.</div>
<div class="key">Una buena estrategia es una cascada coherente de elecciones: aspiración, dónde jugar, cómo ganar, capacidades y sistemas.</div>`,
  caso: {
    titulo: 'Muebles Valdeorras: hacerlo todo para todos',
    situacion: `<p>Una empresa de muebles vende a particulares, hoteles y oficinas, en tiendas propias, por internet y a través de distribuidores, en siete países. Su plan estratégico tiene 25 prioridades. Los márgenes caen y nadie sabe en qué es la mejor.</p>`,
    dilema: `<p>Cada director defiende su segmento. El nuevo director general debe proponer al consejo una estrategia en tres meses.</p>`,
    pregunta: '¿Cómo aplicarías las cinco elecciones de Playing to Win?'
  },
  ex: [
    { type: 'order', q: 'Ordena las cinco elecciones de Playing to Win.',
      items: ['Aspiración ganadora', 'Dónde jugar', 'Cómo ganar', 'Capacidades necesarias', 'Sistemas de gestión'],
      explain: 'Cada elección condiciona la siguiente.' },
    { type: 'match', q: 'Empareja cada concepto de Collins y Porras con su función.',
      pairs: [['Ideología central', 'Valores y propósito estables'], ['Futuro deseado', 'Meta grande y audaz a largo plazo'], ['Todo lo demás', 'Estrategias y prácticas que pueden cambiar']],
      explain: 'Las empresas que perduran conservan su núcleo y cambian todo lo demás.' },
    { type: 'tf', q: 'Una buena estrategia no necesita decir a qué renuncia la empresa.', answer: false,
      explain: 'Elegir dónde jugar implica decidir dónde no jugar.' },
    { type: 'num', q: 'Muebles Valdeorras tiene 25 prioridades. Si se queda con 5, ¿en qué porcentaje reduce su número?', answer: 80, tol: 0.1, unit: '%',
      explain: '(25 − 5) / 25 = 80 %. Con 25 prioridades, en realidad no hay ninguna.' },
    { type: 'mcq', q: '¿Qué decidió P&G bajo la dirección de Lafley?',
      options: ['Entrar en todos los sectores posibles', 'Concentrarse en sus grandes marcas y categorías, poner al cliente en el centro y vender negocios que no encajaban', 'Dejar de invertir en marketing', 'Vender sus marcas principales'],
      answer: 1,
      explain: 'Ganar en menos sitios con más fuerza fue la base de su crecimiento.' },
    { type: 'mcq', q: 'En Muebles Valdeorras, ¿qué primer paso es más útil?',
      options: ['Añadir nuevas prioridades', 'Analizar la rentabilidad y la posición competitiva de cada segmento, canal y país, y elegir dónde puede ganar la empresa y con qué propuesta de valor', 'Bajar precios en todos los segmentos', 'Dejar que cada director decida su estrategia'],
      answer: 1,
      explain: 'Hay que decidir dónde jugar y cómo ganar antes de repartir recursos.' },
    { type: 'open', q: 'Responde a las cinco preguntas de Playing to Win para tu empresa o tu unidad.',
      guide: 'la aspiración, dónde jugar y dónde no, cómo ganar, las capacidades necesarias, los sistemas de gestión y si las cinco respuestas son coherentes entre sí.' }
  ],
  resumen: [
    'Las empresas que perduran combinan una ideología central estable con un futuro ambicioso.',
    'La estrategia es una cascada coherente de cinco elecciones.',
    'Elegir dónde jugar implica renunciar; hay que traducirlo en pocas prioridades.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 15,
  concept: `
<p>Una de las tareas más importantes y menos visibles del director general es <strong>asignar el capital</strong>: decidir qué hacer con el dinero que genera la empresa o que puede conseguir.</p>
<h3>Fuentes y usos del capital</h3>
<p>El capital procede de tres fuentes: la <strong>caja que generan las operaciones</strong>, la <strong>deuda</strong> y la emisión de <strong>acciones</strong>. Y tiene cinco usos posibles:</p>
<ol>
<li>Invertir en el negocio actual.</li>
<li>Comprar otras empresas.</li>
<li>Pagar dividendos.</li>
<li>Devolver deuda.</li>
<li>Recomprar acciones.</li>
</ol>
<p>La regla básica: invertir solo donde la <strong>rentabilidad sobre el capital</strong> supere su coste, y devolver el resto a los accionistas.</p>
<h3>The Outsiders</h3>
<p>William Thorndike, en <em>The Outsiders</em> (2012), estudió a ocho directores generales cuyas empresas obtuvieron rentabilidades muy superiores a las del mercado y a las de sus competidores durante décadas, entre ellos Henry Singleton (Teledyne), Tom Murphy (Capital Cities) y Warren Buffett (Berkshire Hathaway). Sus rasgos comunes:</p>
<ul>
<li>Se veían sobre todo como <strong>inversores</strong>, no solo como gestores.</li>
<li>Medían el éxito por el <strong>valor por acción</strong> a largo plazo, no por el tamaño de la empresa.</li>
<li>Recompraban acciones cuando estaban baratas y evitaban las adquisiciones caras.</li>
<li>Operaban con una sede muy pequeña y mucha <strong>descentralización</strong>.</li>
<li>Pensaban de forma independiente, a menudo contra la moda de su sector.</li>
</ul>
<div class="example">Si una empresa tiene 100 millones de acciones y gana 200 millones, el beneficio por acción es de 2 €. Si recompra y amortiza 10 millones de acciones y mantiene su beneficio, el beneficio por acción sube a unos 2,22 €. Pero recomprar solo crea valor si el precio pagado es inferior al valor real de la acción.</div>
<div class="key">El director general es, sobre todo, un asignador de capital. Invierte donde se supera el coste del capital y devuelve el resto.</div>`,
  caso: {
    titulo: 'Cementos Eume: 300 millones en caja',
    situacion: `<p>Una cementera genera 150 millones de caja al año y tiene 300 millones acumulados. Su rentabilidad sobre el capital es del 7 % y su coste del capital, del 8 %. El consejo recibe tres propuestas: comprar un competidor extranjero pagando una prima del 40 %, invertir en una nueva planta o recomprar acciones, que cotizan por debajo del valor contable.</p>`,
    dilema: `<p>El director de desarrollo defiende la compra para “ganar tamaño”. El director financiero recuerda que las últimas adquisiciones no han superado el coste del capital.</p>`,
    pregunta: '¿Qué harías tú como director general?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada uso del capital con su lógica.',
      pairs: [['Invertir en el negocio actual', 'Tiene sentido si la rentabilidad supera el coste del capital'], ['Recomprar acciones', 'Crea valor si se compran por debajo de su valor real'], ['Pagar dividendos', 'Devuelve la caja que la empresa no puede invertir bien']],
      explain: 'Cada uso compite con los demás por el mismo dinero.' },
    { type: 'num', q: 'Una empresa gana 200 millones y tiene 100 millones de acciones. Si recompra y amortiza 10 millones de acciones manteniendo el beneficio, ¿cuál es el nuevo beneficio por acción? (Redondea a dos decimales.)', answer: 2.22, tol: 0.01, unit: '€',
      explain: '200 / 90 = 2,22 €, frente a 2 € antes.' },
    { type: 'tf', q: 'Según Thorndike, los directores generales de The Outsiders medían su éxito por el tamaño de sus empresas.', answer: false,
      explain: 'Lo medían por el valor por acción a largo plazo.' },
    { type: 'num', q: 'En Cementos Eume, la rentabilidad sobre el capital es del 7 % y su coste, del 8 %. ¿Cuántos millones de valor se destruyen al año por cada 1.000 millones de capital invertido en esas condiciones?', answer: 10, tol: 0.01, unit: 'M€',
      explain: '(7 % − 8 %) × 1.000 = −10 millones al año. Crecer con esa rentabilidad destruye valor.' },
    { type: 'mcq', q: '¿Qué rasgo compartían los directores generales estudiados en The Outsiders?',
      options: ['Grandes sedes centrales', 'Se veían como inversores, descentralizaban y evitaban adquisiciones caras', 'Seguían siempre las modas de su sector', 'Pagaban siempre el máximo dividendo'],
      answer: 1,
      explain: 'Su ventaja estaba en cómo asignaban el capital.' },
    { type: 'mcq', q: 'En Cementos Eume, ¿qué decisión es más coherente?',
      options: ['Comprar el competidor con una prima del 40 % para ganar tamaño', 'Exigir que toda inversión supere el coste del capital, mejorar la rentabilidad actual y, mientras las acciones coticen por debajo de su valor, destinar parte de la caja a recomprarlas', 'Mantener los 300 millones en caja indefinidamente', 'Invertir en todas las propuestas a la vez'],
      answer: 1,
      explain: 'Con una rentabilidad inferior al coste del capital, ganar tamaño destruye valor. La disciplina debe ser la regla.' },
    { type: 'open', q: '¿Cómo asigna el capital tu empresa? ¿Qué criterio debería guiar la próxima gran decisión de inversión?',
      guide: 'las fuentes y usos del capital en los últimos años, la rentabilidad obtenida frente al coste del capital, las decisiones que crearon y destruyeron valor y la regla que propondrías.' }
  ],
  resumen: [
    'El capital tiene tres fuentes y cinco usos que compiten entre sí.',
    'Hay que invertir donde la rentabilidad supera el coste del capital y devolver el resto.',
    'Los mejores asignadores de capital piensan como inversores y miden el valor por acción.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 13,
  concept: `
<p>El director general no dirige solo: su herramienta principal es el <strong>equipo de alta dirección</strong> o comité de dirección.</p>
<h3>Un grupo o un equipo</h3>
<p>Muchos comités de dirección son, en realidad, un <strong>grupo</strong> de jefes de área que informan por turnos al director general. Un <strong>equipo</strong> real comparte objetivos, debate a fondo los temas que afectan a toda la empresa y asume una responsabilidad colectiva por los resultados. Jon Katzenbach observó que los verdaderos equipos en la cima son raros, y que no siempre hacen falta para todo: hay asuntos que se resuelven mejor de forma individual.</p>
<h3>El primer equipo</h3>
<p>Patrick Lencioni propone el concepto de <strong>primer equipo</strong>: cada miembro del comité debe sentir que su primera lealtad es hacia el equipo de dirección y los resultados de toda la empresa, y no hacia el área que dirige. Si cada uno defiende su “silo”, la empresa queda dividida.</p>
<h3>Cómo construirlo</h3>
<ul>
<li>Elegir a las personas adecuadas: competencia, valores y capacidad de pensar en el conjunto.</li>
<li>Un tamaño manejable. Los estudios de Maria Guadalupe, Hongyi Li y Julie Wulf mostraron que en las grandes empresas estadounidenses el número de directivos que informan al director general pasó de unos 5 a mediados de los años ochenta a unos 10 a mediados de los 2000.</li>
<li>Agendas centradas en lo estratégico, no en informes de cada área.</li>
<li>Normas de debate: discrepar dentro de la sala y defender la decisión fuera.</li>
<li>Incentivos ligados en parte a los resultados de toda la empresa.</li>
</ul>
<div class="example">Alan Mulally, al llegar a Ford en 2006, celebraba cada semana una reunión del equipo de dirección en la que cada directivo marcaba sus proyectos en verde, amarillo o rojo. Durante semanas todos aparecían en verde mientras la empresa perdía miles de millones, hasta que un directivo presentó un rojo y Mulally le aplaudió. A partir de entonces los problemas empezaron a aparecer y a resolverse juntos.</div>
<div class="key">El comité de dirección debe ser un equipo cuya primera lealtad sea la empresa, no un grupo de jefes que defienden su área.</div>`,
  caso: {
    titulo: 'Distribución Courel: el comité que no decide',
    situacion: `<p>El comité de dirección de una empresa de distribución tiene 14 miembros. Las reuniones duran cinco horas: cada director presenta los resultados de su área y nadie cuestiona a los demás. Las decisiones importantes se toman después, en conversaciones a solas con el director general.</p>`,
    dilema: `<p>Comercial y logística llevan meses enfrentados por los plazos de entrega, y los clientes lo notan. El director general quiere un comité que funcione como un equipo.</p>`,
    pregunta: '¿Qué cambiarías tú?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada rasgo con el tipo de comité.',
      pairs: [['Cada uno informa de su área por turnos', 'Grupo de jefes'], ['Debate a fondo los temas de toda la empresa', 'Equipo real'], ['La primera lealtad es hacia el equipo de dirección', 'Primer equipo']],
      explain: 'Un equipo real asume una responsabilidad colectiva.' },
    { type: 'num', q: 'Según Guadalupe, Li y Wulf, ¿por cuánto se multiplicó aproximadamente el número de directivos que informan al director general, de unos 5 a unos 10?', answer: 2, tol: 0.01,
      explain: '10 / 5 = 2: se duplicó. Comités más grandes hacen más difícil el debate.' },
    { type: 'tf', q: 'Según Lencioni, la primera lealtad de un miembro del comité de dirección debe ser hacia el área que dirige.', answer: false,
      explain: 'Debe ser hacia el equipo de dirección y los resultados de toda la empresa.' },
    { type: 'mcq', q: '¿Qué enseña el episodio del “rojo” de Alan Mulally en Ford?',
      options: ['Que hay que esconder los problemas', 'Que el líder debe hacer seguro y valioso mostrar los problemas, para que el equipo pueda resolverlos juntos', 'Que las reuniones semanales no sirven', 'Que solo importa el verde'],
      answer: 1,
      explain: 'Sin seguridad psicológica en la cima, la información llega tarde o no llega.' },
    { type: 'mcq', q: '¿Qué norma ayuda más a un comité a decidir bien?',
      options: ['No contradecir nunca al director general', 'Discrepar dentro de la sala y defender la decisión fuera', 'Votar todas las decisiones', 'Que cada área decida sus temas'],
      answer: 1,
      explain: 'Favorece el debate real y la unidad en la ejecución.' },
    { type: 'mcq', q: 'En Distribución Courel, ¿qué cambio es más eficaz?',
      options: ['Añadir más miembros al comité', 'Reducir el comité a los directivos clave, centrar la agenda en pocos temas de empresa como el conflicto entre comercial y logística, fijar normas de debate y ligar parte de los incentivos a objetivos comunes', 'Cancelar las reuniones', 'Seguir decidiendo a solas con cada director'],
      answer: 1,
      explain: 'Un equipo más pequeño, con temas comunes y objetivos compartidos, puede resolver los conflictos entre áreas.' },
    { type: 'open', q: 'Evalúa el comité de dirección de tu organización, o el equipo en el que participas. ¿Es un grupo o un equipo? ¿Qué tres cambios propondrías?',
      guide: 'el tamaño, la agenda, la calidad del debate, la confianza, la lealtad a la empresa frente al área, los incentivos y tres cambios concretos.' }
  ],
  resumen: [
    'Muchos comités de dirección son grupos de jefes, no equipos reales.',
    'El primer equipo de sus miembros debe ser el equipo de dirección.',
    'Un buen comité tiene un tamaño manejable, temas de empresa y normas de debate claras.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 14,
  concept: `
<p>Un sistema de control de gestión traduce la estrategia en objetivos, mide el avance y permite corregir a tiempo.</p>
<h3>El cuadro de mando integral</h3>
<p>Robert Kaplan y David Norton presentaron en 1992 el <strong>cuadro de mando integral</strong> (<em>balanced scorecard</em>). Propusieron medir el rendimiento desde cuatro perspectivas:</p>
<ol>
<li><strong>Financiera:</strong> ¿cómo nos ven los accionistas?</li>
<li><strong>Cliente:</strong> ¿cómo nos ven los clientes?</li>
<li><strong>Procesos internos:</strong> ¿en qué debemos ser excelentes?</li>
<li><strong>Aprendizaje y crecimiento:</strong> ¿cómo podemos seguir mejorando?</li>
</ol>
<p>Después añadieron los <strong>mapas estratégicos</strong>, que muestran cómo las capacidades de las personas mejoran los procesos, los procesos satisfacen a los clientes y los clientes generan los resultados financieros.</p>
<h3>OKR</h3>
<p>Los <strong>objetivos y resultados clave</strong> (OKR) nacieron en Intel con Andy Grove y los llevó a Google John Doerr en 1999. Cada objetivo ambicioso y cualitativo se acompaña de tres a cinco resultados clave medibles, que se revisan cada trimestre.</p>
<h3>Las cuatro palancas de control</h3>
<p>Robert Simons (1995) distinguió cuatro sistemas de control complementarios:</p>
<ul>
<li><strong>Sistemas de creencias:</strong> valores y propósito que inspiran.</li>
<li><strong>Sistemas de límites:</strong> lo que no se puede hacer.</li>
<li><strong>Controles de diagnóstico:</strong> indicadores que se vigilan para detectar desviaciones.</li>
<li><strong>Controles interactivos:</strong> los pocos indicadores que la dirección discute a fondo con los equipos porque reflejan las incertidumbres estratégicas.</li>
</ul>
<h3>La ley de Goodhart</h3>
<p>Cuando una medida se convierte en un objetivo, deja de ser una buena medida: las personas optimizan el indicador en lugar del resultado que debía reflejar.</p>
<div class="key">Mide pocas cosas, ligadas a la estrategia, equilibrando resultados y causas, y vigila que los indicadores no sustituyan a los objetivos.</div>`,
  caso: {
    titulo: 'Clínicas Dentales Ézaro: 120 indicadores',
    situacion: `<p>Una red de clínicas dentales envía cada mes a sus directores un informe con 120 indicadores, casi todos financieros. Las clínicas cumplen los objetivos de facturación, pero las reseñas de los pacientes empeoran y la rotación de higienistas es del 40 %.</p>`,
    dilema: `<p>La dirección financiera quiere añadir más indicadores. El nuevo director general quiere un sistema que oriente la estrategia: crecer con calidad y fidelizar pacientes.</p>`,
    pregunta: '¿Cómo rediseñarías el sistema de control?'
  },
  ex: [
    { type: 'order', q: 'Ordena las perspectivas del cuadro de mando integral según la lógica causal del mapa estratégico, de la base a los resultados.',
      items: ['Aprendizaje y crecimiento', 'Procesos internos', 'Cliente', 'Financiera'],
      explain: 'Las capacidades mejoran los procesos, los procesos satisfacen al cliente y el cliente genera los resultados financieros.' },
    { type: 'match', q: 'Empareja cada palanca de control de Simons con su función.',
      pairs: [['Sistemas de creencias', 'Inspirar con valores y propósito'], ['Sistemas de límites', 'Marcar lo que no se puede hacer'], ['Controles interactivos', 'Debatir a fondo las incertidumbres estratégicas']],
      explain: 'Los controles de diagnóstico, la cuarta palanca, detectan desviaciones.' },
    { type: 'tf', q: 'Según la ley de Goodhart, cuando una medida se convierte en objetivo deja de ser una buena medida.', answer: true,
      explain: 'Las personas tienden a optimizar el indicador, no el resultado que reflejaba.' },
    { type: 'num', q: 'Un equipo fija 4 objetivos con 4 resultados clave cada uno. ¿Cuántos resultados clave revisa cada trimestre?', answer: 16, tol: 0.1,
      explain: '4 × 4 = 16. Más allá de esa cifra, el foco se pierde.' },
    { type: 'mcq', q: '¿Qué caracteriza a los OKR?',
      options: ['Objetivos anuales fijos e inmutables', 'Objetivos ambiciosos y cualitativos con pocos resultados clave medibles, revisados cada trimestre', 'Una lista exhaustiva de tareas', 'Indicadores solo financieros'],
      answer: 1,
      explain: 'Combinan ambición, foco y revisión frecuente.' },
    { type: 'mcq', q: 'En Clínicas Dentales Ézaro, ¿qué rediseño es más coherente?',
      options: ['Añadir otros 50 indicadores financieros', 'Elaborar un mapa estratégico con pocos indicadores por perspectiva: retención de higienistas y formación, tiempos y calidad clínica, satisfacción y fidelidad de pacientes y resultados financieros, y revisarlos con los directores', 'Eliminar todos los indicadores', 'Medir solo la facturación'],
      answer: 1,
      explain: 'Equilibra causas y resultados y conecta el sistema con la estrategia de calidad.' },
    { type: 'open', q: 'Diseña un cuadro de mando con no más de 12 indicadores para tu empresa o tu unidad. ¿Cuáles serían tus controles interactivos?',
      guide: 'tres indicadores por perspectiva, cómo se relacionan causalmente, qué incertidumbres estratégicas vigilarías de cerca y qué riesgo de la ley de Goodhart ves.' }
  ],
  resumen: [
    'El cuadro de mando integral mide cuatro perspectivas ligadas por una lógica causal.',
    'Los OKR combinan objetivos ambiciosos con pocos resultados clave trimestrales.',
    'Las palancas de Simons y la ley de Goodhart ayudan a usar bien los indicadores.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 14,
  concept: `
<p>Una transformación profunda cambia a la vez la <strong>estrategia</strong>, la <strong>organización y la cultura</strong> y las <strong>operaciones</strong>. Si se cambia solo una pieza, las demás la devuelven a su estado anterior.</p>
<h3>Teoría E y teoría O</h3>
<p>Michael Beer y Nitin Nohria (<em>Harvard Business Review</em>, 2000) describieron dos enfoques del cambio:</p>
<ul>
<li><strong>Teoría E</strong> (económica): crear valor para el accionista rápido, con decisiones desde arriba, reestructuraciones, ventas de negocios e incentivos financieros.</li>
<li><strong>Teoría O</strong> (organizativa): desarrollar las capacidades de la organización, con participación, aprendizaje y cambio cultural.</li>
</ul>
<p>Las transformaciones más exitosas <strong>combinan ambas</strong>, a menudo empezando por las decisiones duras (E) y continuando con el desarrollo de capacidades (O).</p>
<h3>Plataforma en llamas o ambición en llamas</h3>
<p>Algunas transformaciones nacen de una crisis evidente (“plataforma en llamas”). Otras deben movilizar a una organización que va bien hacia un futuro distinto (“ambición en llamas”). Estas segundas son más difíciles, porque no hay sensación de urgencia.</p>
<h3>Integrar las tres dimensiones</h3>
<ol>
<li>Una <strong>historia</strong> clara: por qué cambiar, hacia dónde y cómo.</li>
<li>Decisiones de <strong>cartera</strong>: qué negocios entrar, salir o transformar.</li>
<li>Cambios en la <strong>organización</strong>: estructura, personas clave e incentivos.</li>
<li>Cambios en las <strong>operaciones</strong>: procesos, tecnología y costes.</li>
<li>Cambios en la <strong>cultura</strong>: comportamientos que se esperan y que se premian.</li>
<li>Un ritmo sostenido y una medición constante.</li>
</ol>
<div class="example">La danesa DONG Energy obtenía en 2009 alrededor del 85 % de su electricidad y calor de combustibles fósiles. Decidió transformarse en una empresa de energías renovables, vendió sus negocios de petróleo y gas y apostó por la eólica marina. En 2017 cambió su nombre por Ørsted, y hacia 2019 alrededor del 85 % de su producción procedía ya de fuentes renovables.</div>
<div class="key">Una transformación real cambia a la vez estrategia, organización, cultura y operaciones, y combina decisiones económicas rápidas con el desarrollo de capacidades.</div>`,
  caso: {
    titulo: 'Gas del Noroeste: del gas a la energía limpia',
    situacion: `<p>Una distribuidora de gas natural es rentable, pero sabe que la descarbonización reducirá su negocio a largo plazo. Su plantilla es técnica, con mucha antigüedad y orgullosa de su seguridad.</p>`,
    dilema: `<p>El consejo quiere invertir en biometano, hidrógeno y redes de calor. Algunos directivos creen que “todavía queda gas para treinta años” y que no hace falta correr.</p>`,
    pregunta: '¿Cómo plantearías tú la transformación?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada enfoque de Beer y Nohria con sus rasgos.',
      pairs: [['Teoría E', 'Creación rápida de valor económico con decisiones desde arriba'], ['Teoría O', 'Desarrollo de capacidades con participación y aprendizaje'], ['Combinación de E y O', 'Decisiones duras seguidas del desarrollo de capacidades']],
      explain: 'Las transformaciones más exitosas combinan ambos enfoques.' },
    { type: 'tf', q: 'Las transformaciones de una empresa que va bien son más fáciles que las que nacen de una crisis evidente.', answer: false,
      explain: 'Son más difíciles: no hay sensación de urgencia y hay que movilizar con una “ambición en llamas”.' },
    { type: 'num', q: 'DONG Energy pasó de alrededor de un 85 % de producción fósil en 2009 a alrededor de un 85 % renovable hacia 2019. ¿Cuántos puntos porcentuales ganó la producción renovable, si en 2009 era el 15 %?', answer: 70, tol: 0.1, unit: 'puntos',
      explain: 'De 15 % a 85 %: 70 puntos en unos diez años.' },
    { type: 'order', q: 'Ordena una secuencia típica de transformación profunda.',
      items: ['Construir la historia del cambio', 'Decidir la cartera de negocios', 'Cambiar la organización y las personas clave', 'Transformar operaciones y cultura', 'Medir y sostener el ritmo'],
      explain: 'La historia orienta las decisiones; las decisiones se apoyan en la organización y se sostienen con medición.' },
    { type: 'mcq', q: '¿Por qué fracasan las transformaciones que solo cambian la estrategia?',
      options: ['Porque la estrategia es irrelevante', 'Porque la organización, la cultura y las operaciones, si no cambian, devuelven la empresa a su estado anterior', 'Porque los consejos no las aprueban', 'Porque cuestan poco'],
      answer: 1,
      explain: 'Las piezas de una empresa se refuerzan entre sí; hay que moverlas juntas.' },
    { type: 'mcq', q: 'En Gas del Noroeste, ¿qué planteamiento es más sólido?',
      options: ['Esperar a que el negocio del gas caiga', 'Construir una historia de futuro que aproveche el orgullo técnico y de seguridad, decidir inversiones por etapas, crear unidades para los nuevos negocios y formar a la plantilla para ellos', 'Vender la empresa', 'Cambiar solo el logotipo y el nombre'],
      answer: 1,
      explain: 'Conecta la ambición con la identidad de la plantilla y mueve a la vez cartera, organización y capacidades.' },
    { type: 'open', q: '¿Qué transformación necesita tu empresa en los próximos cinco años? ¿Qué debería cambiar en la estrategia, la organización, la cultura y las operaciones?',
      guide: 'por qué cambiar, hacia dónde, las decisiones de cartera, los cambios de estructura y personas, los comportamientos que deberían cambiar y cómo combinarías las teorías E y O.' }
  ],
  resumen: [
    'Una transformación profunda cambia estrategia, organización, cultura y operaciones a la vez.',
    'Las mejores combinan la teoría E (valor económico) con la teoría O (capacidades).',
    'Transformar desde la bonanza exige una “ambición en llamas” que sustituya a la urgencia.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 14,
  concept: `
<p>Un <strong>reflotamiento</strong> (<em>turnaround</em>) es la recuperación de una empresa en dificultades graves. Exige rapidez, foco y comunicación honesta.</p>
<h3>Señales de alerta</h3>
<p>Pérdidas recurrentes, caída de la cuota de mercado, caja que se agota, incumplimiento de las condiciones de la deuda, rotación de directivos clave y retrasos en los pagos a proveedores. Edward Altman desarrolló en 1968 el <strong>Z-score</strong>, una combinación de ratios financieros que ayuda a estimar el riesgo de quiebra.</p>
<h3>Las fases de un reflotamiento</h3>
<ol>
<li><strong>Estabilizar:</strong> controlar la caja (a menudo con una previsión semanal a 13 semanas), frenar las pérdidas y ganar tiempo con los acreedores.</li>
<li><strong>Diagnosticar:</strong> qué negocios, productos y clientes destruyen valor y por qué.</li>
<li><strong>Reestructurar:</strong> en lo operativo (costes, plantas, catálogo) y en lo financiero (renegociar o convertir deuda, aportar capital).</li>
<li><strong>Volver a crecer:</strong> invertir en lo que funciona y reconstruir la confianza.</li>
</ol>
<h3>El marco legal en España</h3>
<p>La reforma de la Ley Concursal de 2022 introdujo los <strong>planes de reestructuración</strong>, que permiten negociar con los acreedores antes de la insolvencia y que un juez apruebe el plan incluso con la oposición de algunas clases de acreedores. Los administradores deben actuar con diligencia cuando la empresa se acerca a la insolvencia.</p>
<div class="example">Cuando Carlos Ghosn llegó a Nissan en 1999, la empresa llevaba años perdiendo dinero. Su Plan de Renacimiento anunció el cierre de cinco plantas, la reducción de unos 21.000 empleos y de proveedores, y compromisos públicos: volver a beneficios en un año o dimitir. Nissan volvió a beneficios en el primer año. En 2004, LEGO, que perdía dinero, se reflotó bajo Jørgen Vig Knudstorp reduciendo su catálogo y volviendo al ladrillo como núcleo del negocio.</div>
<div class="key">En un reflotamiento, la caja manda: estabiliza primero, diagnostica con rigor, reestructura con decisión y comunica con honestidad.</div>`,
  caso: {
    titulo: 'Textiles Laxe: seis semanas de caja',
    situacion: `<p>Un fabricante textil pierde 1 millón de euros al mes y tiene 6 millones de caja. Su deuda bancaria es de 40 millones y ha incumplido las condiciones de sus préstamos. El 30 % de sus productos genera el 90 % de las pérdidas.</p>`,
    dilema: `<p>El consejo te nombra director general. El equipo anterior quiere lanzar una nueva colección para “salir creciendo”.</p>`,
    pregunta: '¿Qué harías en tus primeras semanas?'
  },
  ex: [
    { type: 'order', q: 'Ordena las fases de un reflotamiento.',
      items: ['Estabilizar la caja', 'Diagnosticar dónde se destruye valor', 'Reestructurar operaciones y finanzas', 'Volver a crecer'],
      explain: 'Sin caja no hay tiempo para nada más.' },
    { type: 'num', q: 'Textiles Laxe tiene 6 millones de caja y pierde 1 millón al mes. ¿Cuántos meses de caja le quedan?', answer: 6, tol: 0.1, unit: 'meses',
      explain: '6 / 1 = 6 meses. Es un plazo muy corto para negociar y reestructurar.' },
    { type: 'tf', q: 'En un reflotamiento, lo primero suele ser lanzar nuevos productos para crecer.', answer: false,
      explain: 'Lo primero es estabilizar la caja. Crecer sin rentabilidad acelera las pérdidas.' },
    { type: 'mcq', q: '¿Qué permiten los planes de reestructuración de la Ley Concursal de 2022?',
      options: ['Que la empresa deje de pagar a todos', 'Negociar con los acreedores antes de la insolvencia y que un juez apruebe el plan incluso con la oposición de algunas clases de acreedores', 'Que los administradores no tengan responsabilidad', 'Vender la empresa sin juicio'],
      answer: 1,
      explain: 'Facilitan reestructurar antes de que sea tarde.' },
    { type: 'match', q: 'Empareja cada medida con el tipo de reestructuración.',
      pairs: [['Reducir el catálogo de productos con pérdidas', 'Operativa'], ['Convertir deuda en capital', 'Financiera'], ['Previsión semanal de caja a 13 semanas', 'Estabilización']],
      explain: 'Un reflotamiento combina las tres.' },
    { type: 'mcq', q: 'En Textiles Laxe, ¿qué es lo prioritario?',
      options: ['Lanzar la nueva colección', 'Controlar la caja semana a semana, dejar de producir los productos con más pérdidas, negociar con los bancos un plan de reestructuración y comunicar con transparencia a la plantilla', 'Pedir un préstamo nuevo sin plan', 'Despedir a toda la dirección'],
      answer: 1,
      explain: 'Estabilizar, cortar pérdidas y ganar tiempo con los acreedores es lo primero.' },
    { type: 'open', q: '¿Qué señales de alerta vigilarías en tu empresa o en un cliente o proveedor importante? ¿Qué harías si aparecieran?',
      guide: 'las señales financieras y operativas, cómo las medirías, el umbral de alerta, las primeras medidas de estabilización y con quién negociarías.' }
  ],
  resumen: [
    'Un reflotamiento exige estabilizar la caja, diagnosticar, reestructurar y volver a crecer.',
    'Las señales de alerta deben vigilarse antes de que la caja se agote.',
    'La reforma concursal de 2022 permite reestructurar antes de la insolvencia.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 13,
  concept: `
<p>En el módulo de gobierno corporativo viste la relación entre consejo y primer ejecutivo desde el lado del consejo. Ahora la vemos desde el lado del <strong>director general</strong>.</p>
<h3>Gestionar la relación con el consejo</h3>
<ul>
<li><strong>Sin sorpresas:</strong> las malas noticias deben llegar pronto y de primera mano.</li>
<li><strong>Una relación de trabajo con el presidente:</strong> conversaciones frecuentes para preparar las reuniones y alinear expectativas.</li>
<li><strong>Usar el consejo:</strong> su experiencia, contactos y criterio son un recurso, no solo un control.</li>
<li><strong>Información de calidad:</strong> menos volumen, más análisis y opciones claras para decidir.</li>
<li><strong>Acceso a otros directivos:</strong> permite al consejo conocer a los posibles sucesores.</li>
</ul>
<h3>La presión del corto plazo</h3>
<p>John Graham, Campbell Harvey y Shiva Rajgopal encuestaron en 2005 a más de 400 directores financieros de empresas estadounidenses: alrededor del <strong>78 %</strong> dijo que estaría dispuesto a sacrificar valor económico a largo plazo para suavizar los beneficios trimestrales. Gestionar esa presión es una de las tareas más difíciles del director general.</p>
<h3>Relación con los accionistas</h3>
<ul>
<li>Explicar la estrategia y las métricas a largo plazo, no solo los resultados trimestrales.</li>
<li>Elegir a qué inversores atraer: los que comparten el horizonte de la empresa.</li>
<li>Ser coherente: decir lo mismo a los inversores, a los empleados y al consejo.</li>
</ul>
<div class="example">En su primera carta a los accionistas, en 1997, Jeff Bezos explicó que Amazon tomaría sus decisiones pensando en el largo plazo y en el liderazgo de mercado, aunque eso redujera los beneficios a corto plazo. Durante años adjuntó esa carta a las siguientes, para recordar a los inversores qué tipo de empresa estaban comprando.</div>
<div class="key">Con el consejo, sin sorpresas y con información útil. Con los accionistas, coherencia y una historia de largo plazo que atraiga a inversores con el mismo horizonte.</div>`,
  caso: {
    titulo: 'Electrónica Corrubedo: el trimestre que no llega',
    situacion: `<p>A dos semanas del cierre del trimestre, el director general de una empresa cotizada sabe que no alcanzará la previsión de beneficios. El director financiero propone retrasar un programa de mantenimiento y adelantar ventas a distribuidores con descuentos para cumplir.</p>`,
    dilema: `<p>El consejo no lo sabe todavía. La próxima reunión es dentro de un mes.</p>`,
    pregunta: '¿Qué harías tú?'
  },
  ex: [
    { type: 'num', q: 'En la encuesta de Graham, Harvey y Rajgopal, alrededor del 78 % de unos 400 directores financieros sacrificaría valor a largo plazo para suavizar beneficios. ¿Cuántos son aproximadamente?', answer: 312, tol: 1,
      explain: '400 × 0,78 = 312. La presión del corto plazo es muy real.' },
    { type: 'tf', q: 'Es preferible que el consejo conozca las malas noticias en la reunión formal, cuando estén confirmadas.', answer: false,
      explain: 'La regla es “sin sorpresas”: las malas noticias deben llegar pronto y de primera mano, sobre todo al presidente.' },
    { type: 'match', q: 'Empareja cada práctica con su propósito.',
      pairs: [['Hablar a menudo con el presidente', 'Alinear expectativas y preparar las reuniones'], ['Presentar opciones claras en lugar de grandes volúmenes de datos', 'Facilitar que el consejo decida'], ['Dar acceso a otros directivos', 'Que el consejo conozca a los posibles sucesores']],
      explain: 'Son prácticas de un director general que usa bien su consejo.' },
    { type: 'mcq', q: '¿Por qué Jeff Bezos adjuntaba su carta de 1997 a las siguientes?',
      options: ['Por falta de tiempo', 'Para recordar a los inversores que Amazon decidía pensando en el largo plazo y atraer a accionistas con ese horizonte', 'Por obligación legal', 'Para ocultar los resultados'],
      answer: 1,
      explain: 'La coherencia de la historia ayuda a elegir a los accionistas adecuados.' },
    { type: 'mcq', q: '¿Qué tipo de información debería recibir el consejo?',
      options: ['Todos los informes de gestión, sin filtrar', 'Análisis concisos, con los riesgos y opciones claras para decidir', 'Solo las buenas noticias', 'Solo datos financieros'],
      answer: 1,
      explain: 'Más volumen no significa mejor información.' },
    { type: 'mcq', q: 'En Electrónica Corrubedo, ¿qué es lo correcto?',
      options: ['Aplicar las medidas del director financiero para cumplir', 'Informar al presidente cuanto antes, explicar las causas, no sacrificar el mantenimiento ni forzar ventas, y preparar con el consejo la comunicación al mercado', 'Esperar a la reunión del consejo', 'Culpar a la economía en la presentación de resultados'],
      answer: 1,
      explain: 'Maquillar un trimestre destruye valor y confianza. La transparencia con el consejo es lo primero.' },
    { type: 'open', q: 'Si fueras director general, ¿qué esperarías de tu consejo y qué le darías tú? ¿Cómo gestionarías la presión del corto plazo?',
      guide: 'la relación con el presidente, la información que darías, cómo usarías la experiencia del consejo, qué métricas explicarías a los inversores y una línea roja frente al corto plazo.' }
  ],
  resumen: [
    'Con el consejo: sin sorpresas, relación de trabajo con el presidente e información útil.',
    'La presión del corto plazo lleva a muchos directivos a sacrificar valor.',
    'Una historia coherente de largo plazo atrae a los inversores adecuados.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 13,
  concept: `
<p>El director general es la <strong>voz de la empresa</strong>. Su forma de comunicar influye en la confianza de los empleados, los clientes, los inversores, los reguladores y la sociedad.</p>
<h3>La reputación</h3>
<p>La reputación es la confianza acumulada de los grupos de interés en que la empresa cumplirá lo que promete. Se construye durante años y puede perderse en días. Warren Buffett escribió a sus directivos que se puede perder dinero, pero no reputación.</p>
<h3>Principios de comunicación del director general</h3>
<ul>
<li><strong>Una historia clara</strong>: de dónde venimos, hacia dónde vamos y por qué. Repetida con coherencia.</li>
<li><strong>Coherencia entre audiencias</strong>: lo que se dice a los inversores debe coincidir con lo que se dice a los empleados.</li>
<li><strong>Comunicación interna primero</strong>: los empleados no deberían enterarse por la prensa de las decisiones que les afectan.</li>
<li><strong>Escuchar</strong>: reuniones abiertas, visitas, encuestas y conversaciones sin filtros.</li>
<li><strong>Los hechos comunican más que las palabras</strong>: dónde va el director general, a quién asciende y qué tolera.</li>
</ul>
<h3>La confianza en el empleador</h3>
<p>El Barómetro de Confianza de Edelman muestra desde hace años que, en muchos países, las personas confían más en “su empleador” que en los gobiernos, los medios o las empresas en general. Eso da al director general una responsabilidad especial con su plantilla.</p>
<h3>Posicionarse en temas sociales</h3>
<p>Los directores generales reciben presión para opinar sobre asuntos sociales y políticos. Una regla prudente: pronunciarse cuando el tema está ligado al propósito, a los empleados o al negocio de la empresa, y cuando la empresa actúa de forma coherente con lo que dice.</p>
<div class="key">Comunica una historia clara y coherente, primero hacia dentro, y recuerda que tus hechos comunican más que tus palabras.</div>`,
  caso: {
    titulo: 'Hoteles Fisterra: el cierre que se filtró',
    situacion: `<p>Una cadena hotelera ha decidido cerrar dos hoteles. La noticia se filtra a la prensa antes de que se haya informado a los 200 empleados afectados, que se enteran por las redes sociales.</p>`,
    dilema: `<p>El director de comunicación propone una nota de prensa breve. Los sindicatos han convocado una concentración para el día siguiente.</p>`,
    pregunta: '¿Qué harías tú como director general en las próximas 24 horas?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué principio se incumplió en Hoteles Fisterra?',
      options: ['Escuchar a los inversores', 'Comunicación interna primero: los empleados no deberían enterarse por la prensa', 'Usar las redes sociales', 'Ser breve'],
      answer: 1,
      explain: 'Enterarse por la prensa de una decisión que te afecta destruye la confianza.' },
    { type: 'tf', q: 'Según el Barómetro de Edelman, en muchos países las personas confían más en su empleador que en los gobiernos o los medios.', answer: true,
      explain: 'Eso da al director general una responsabilidad especial con su plantilla.' },
    { type: 'match', q: 'Empareja cada principio con un ejemplo.',
      pairs: [['Coherencia entre audiencias', 'Decir lo mismo a inversores y empleados'], ['Los hechos comunican', 'Visitar la planta afectada en persona'], ['Escuchar', 'Reuniones abiertas con preguntas sin filtrar']],
      explain: 'La comunicación del director general es un sistema, no un comunicado.' },
    { type: 'num', q: 'Una encuesta interna muestra que el 45 % de 2.000 empleados conoce la estrategia de la empresa. ¿Cuántos empleados no la conocen?', answer: 1100, tol: 0.5,
      explain: '2.000 × 55 % = 1.100. Hay que repetir el mensaje muchas más veces de lo que parece necesario.' },
    { type: 'mcq', q: '¿Cuándo es más prudente que un director general se pronuncie sobre un tema social?',
      options: ['Siempre que haya debate en los medios', 'Cuando el tema está ligado al propósito, a los empleados o al negocio, y la empresa actúa de forma coherente', 'Nunca', 'Solo cuando lo pidan los inversores'],
      answer: 1,
      explain: 'Hablar sin coherencia con los hechos daña la reputación.' },
    { type: 'mcq', q: 'En Hoteles Fisterra, ¿qué es lo más adecuado?',
      options: ['Publicar la nota de prensa y no decir nada más', 'Ir en persona a los hoteles, reunirse con los empleados y sus representantes, reconocer el error en la comunicación, explicar las razones y las medidas de apoyo, y después informar a los medios', 'Desmentir la noticia', 'Esperar a que pase la concentración'],
      answer: 1,
      explain: 'La presencia del director general y el reconocimiento del error ayudan a reconstruir la confianza.' },
    { type: 'open', q: 'Resume en tres frases la historia de tu empresa: de dónde viene, hacia dónde va y por qué. ¿La contarían igual tus empleados?',
      guide: 'las tres frases, cómo se comunica hoy, si es coherente entre audiencias, qué hechos la refuerzan o la contradicen y cómo comprobarías si la plantilla la entiende.' }
  ],
  resumen: [
    'La reputación es la confianza acumulada y se pierde mucho más deprisa de lo que se gana.',
    'El director general debe contar una historia clara y coherente, primero hacia dentro.',
    'Los hechos comunican más que las palabras.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 14,
  concept: `
<p>Durante décadas, muchas empresas actuaron como si la globalización fuera irreversible. La pandemia, la guerra de Ucrania, las tensiones entre Estados Unidos y China y las subidas de aranceles han devuelto la <strong>geopolítica</strong> al centro de la estrategia.</p>
<h3>Fuentes de riesgo político</h3>
<ul>
<li><strong>Guerras y sanciones</strong>, que pueden obligar a salir de un país de un día para otro.</li>
<li><strong>Aranceles y controles a la exportación</strong>, como los de semiconductores.</li>
<li><strong>Expropiaciones y cambios regulatorios</strong>.</li>
<li><strong>Política industrial</strong>: subvenciones que atraen inversiones a un país (como las leyes estadounidenses de semiconductores y de reducción de la inflación de 2022).</li>
<li><strong>Inestabilidad social</strong> y cambios de gobierno.</li>
</ul>
<div class="example">Tras la invasión de Ucrania en 2022, más de mil empresas occidentales anunciaron que reducían o abandonaban su actividad en Rusia, según el seguimiento de la Universidad de Yale. Renault vendió su participación mayoritaria en el fabricante ruso AvtoVAZ por un precio simbólico de un rublo y registró una pérdida contable de unos 2.200 millones de euros.</div>
<h3>Cómo integrarlo en la estrategia</h3>
<ol>
<li><strong>Mapear la exposición</strong>: ventas, producción, proveedores, datos y personas por país.</li>
<li>Usar <strong>escenarios</strong> geopolíticos, no previsiones únicas.</li>
<li><strong>Diversificar</strong> proveedores y producción, acercándolos o llevándolos a países aliados (<em>nearshoring</em> y <em>friend-shoring</em>), aceptando costes algo mayores a cambio de resiliencia.</li>
<li>Definir de antemano <strong>umbrales de salida</strong> y planes de contingencia.</li>
<li>Llevar el riesgo geopolítico al <strong>consejo</strong> y al mapa de riesgos.</li>
<li>Mantener relaciones institucionales transparentes con gobiernos y reguladores.</li>
</ol>
<div class="key">La geopolítica ya no es un riesgo remoto: hay que mapear la exposición, pensar en escenarios y pagar por resiliencia cuando lo justifica.</div>`,
  caso: {
    titulo: 'Componentes Noia: un solo país, un solo proveedor',
    situacion: `<p>Un fabricante de componentes electrónicos para automóviles compra el 70 % de sus chips a un único proveedor asiático, en una región con tensiones geopolíticas crecientes. Además, el 35 % de sus ventas va a un país que acaba de subir los aranceles a los productos europeos.</p>`,
    dilema: `<p>Diversificar proveedores encarecería las compras un 8 %. El director financiero cree que “siempre ha funcionado así” y que no merece la pena pagar más.</p>`,
    pregunta: '¿Qué harías tú?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada fuente de riesgo político con un ejemplo.',
      pairs: [['Sanciones', 'Obligación de salir de un país en guerra'], ['Controles a la exportación', 'Restricciones a la venta de semiconductores avanzados'], ['Política industrial', 'Subvenciones para atraer fábricas a un país']],
      explain: 'Cada fuente exige una respuesta distinta.' },
    { type: 'num', q: 'Componentes Noia compra chips por 50 millones al año. Si diversificar proveedores los encarece un 8 %, ¿cuánto cuesta al año, en millones?', answer: 4, tol: 0.01, unit: 'M€',
      explain: '50 × 8 % = 4 millones al año: el precio de la resiliencia.' },
    { type: 'num', q: 'Si una interrupción del suministro tiene un 15 % de probabilidad anual y costaría 60 millones, ¿cuál es su coste esperado anual, en millones?', answer: 9, tol: 0.01, unit: 'M€',
      explain: '0,15 × 60 = 9 millones, más del doble de lo que cuesta diversificar.' },
    { type: 'tf', q: 'Diversificar proveedores en países aliados suele aumentar los costes, pero reduce la vulnerabilidad ante crisis geopolíticas.', answer: true,
      explain: 'Es el intercambio entre eficiencia y resiliencia.' },
    { type: 'mcq', q: '¿Qué enseña el caso de Renault y AvtoVAZ?',
      options: ['Que las inversiones en el extranjero no tienen riesgo', 'Que un acontecimiento geopolítico puede obligar a salir de un país con pérdidas enormes, y que conviene preparar planes de contingencia', 'Que Rusia es un buen mercado', 'Que las sanciones no afectan a las empresas'],
      answer: 1,
      explain: 'La venta por un rublo supuso una pérdida contable de unos 2.200 millones de euros.' },
    { type: 'mcq', q: 'En Componentes Noia, ¿qué decisión es más sólida?',
      options: ['No hacer nada, porque siempre ha funcionado', 'Diversificar progresivamente los proveedores, crear stock de seguridad de los chips críticos, estudiar producir más cerca de los clientes afectados por los aranceles y llevar el riesgo al consejo', 'Cambiar todo el suministro a otro único proveedor', 'Abandonar el mercado del país con aranceles de inmediato'],
      answer: 1,
      explain: 'El coste esperado del riesgo supera al de la diversificación; la respuesta es gradual y planificada.' },
    { type: 'open', q: '¿A qué riesgos geopolíticos está expuesta tu empresa? ¿Qué escenario te preocupa más y qué harías hoy para prepararte?',
      guide: 'la exposición por país en ventas, producción, proveedores y datos, los escenarios posibles, los umbrales de salida, el coste de la resiliencia y quién debe supervisarlo.' }
  ],
  resumen: [
    'La geopolítica ha vuelto al centro de la estrategia empresarial.',
    'Hay que mapear la exposición, usar escenarios y definir planes de contingencia.',
    'La resiliencia tiene un coste que a menudo compensa el riesgo que evita.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 14,
  concept: `
<p>En el módulo de negociación viste cómo se gestiona una crisis: el ciclo de decisión, las prioridades y la comunicación. Aquí nos centramos en el <strong>papel personal del líder</strong> cuando todo parece venirse abajo.</p>
<h3>Problemas técnicos y adaptativos</h3>
<p>Ronald Heifetz, de Harvard, distingue entre <strong>problemas técnicos</strong>, que tienen una solución conocida que pueden aplicar los expertos, y <strong>problemas adaptativos</strong>, que exigen que las personas cambien sus valores, hábitos o expectativas. En una crisis suelen mezclarse: el líder debe resolver lo técnico deprisa y ayudar a la organización a adaptarse a una realidad nueva.</p>
<h3>Lo que necesita la organización de su líder</h3>
<ul>
<li><strong>Presencia:</strong> estar visible y cerca de quienes están en primera línea.</li>
<li><strong>Calma y realismo:</strong> reconocer la gravedad sin dramatizar ni negar.</li>
<li><strong>Sentido:</strong> explicar qué está pasando, qué se va a hacer y por qué.</li>
<li><strong>Esperanza fundada:</strong> James Stockdale, prisionero de guerra durante siete años, contaba que los que no sobrevivían eran a menudo los optimistas que esperaban salir “para Navidad”. La clave era combinar la fe en el resultado final con la disciplina de afrontar la realidad más dura.</li>
<li><strong>Cuidar de sí mismo:</strong> descansar y apoyarse en otros para mantener el juicio.</li>
</ul>
<div class="example">En 1915, el barco de la expedición antártica de Ernest Shackleton, el Endurance, quedó atrapado y destruido por el hielo. Durante casi dos años, Shackleton mantuvo la moral y la unidad de sus 27 hombres, cuidó a los más débiles y se arriesgó personalmente en un viaje de 1.300 kilómetros en un bote para pedir ayuda. Todos sobrevivieron. En marzo de 2020, Arne Sorenson, consejero delegado de Marriott, grabó un vídeo a sus empleados explicando con franqueza el impacto de la pandemia y anunciando que él no cobraría su salario ese año. El mensaje fue ampliamente elogiado por su honestidad y empatía.</div>
<div class="key">En una crisis, el líder debe estar presente, afrontar la realidad con calma, dar sentido y esperanza fundada, y cuidar su propio juicio.</div>`,
  caso: {
    titulo: 'Cerámica Vilagarcía: la noche del incendio',
    situacion: `<p>Un incendio destruye la principal fábrica de una empresa cerámica de 600 empleados. No hay heridos, pero la producción se para por completo durante al menos seis meses. Los clientes empiezan a llamar y los empleados están angustiados por su futuro.</p>`,
    dilema: `<p>El seguro cubrirá parte de las pérdidas, pero no todas. El director general está agotado y tentado de encerrarse con los asesores hasta tener un plan completo.</p>`,
    pregunta: '¿Qué harías tú en los primeros días?'
  },
  ex: [
    { type: 'match', q: 'Clasifica cada problema según Heifetz.',
      pairs: [['Reparar una máquina con un procedimiento conocido', 'Problema técnico'], ['Que la plantilla acepte nuevas formas de trabajar tras la crisis', 'Problema adaptativo'], ['Recuperar la producción en otra planta y cambiar hábitos de trabajo', 'Combinación de ambos']],
      explain: 'Los problemas adaptativos no se resuelven con expertos: exigen cambios en las personas.' },
    { type: 'mcq', q: '¿Qué es la “paradoja de Stockdale”?',
      options: ['Que el optimismo siempre ayuda', 'Combinar la fe en que se superará la situación con la disciplina de afrontar la realidad más dura', 'Que el pesimismo es la mejor estrategia', 'Que no hay que pensar en el futuro'],
      answer: 1,
      explain: 'Los optimistas sin realismo se derrumbaban cuando sus expectativas no se cumplían.' },
    { type: 'num', q: 'La expedición de Shackleton tenía 28 hombres incluido él. ¿Qué porcentaje sobrevivió?', answer: 100, tol: 0.1, unit: '%',
      explain: '28 de 28: todos sobrevivieron, gracias en buena parte a su liderazgo.' },
    { type: 'tf', q: 'En una crisis, lo mejor es que el líder se aísle con sus asesores hasta tener un plan completo antes de comunicar nada.', answer: false,
      explain: 'La organización necesita presencia y sentido desde el primer momento, aunque el plan no esté completo.' },
    { type: 'mcq', q: '¿Por qué fue elogiado el vídeo de Arne Sorenson en 2020?',
      options: ['Por sus efectos especiales', 'Por su franqueza sobre el impacto de la pandemia, su empatía y el gesto de renunciar a su salario', 'Porque prometía que nada cambiaría', 'Porque culpaba al gobierno'],
      answer: 1,
      explain: 'Honestidad, empatía y ejemplo personal son la base del liderazgo en crisis.' },
    { type: 'mcq', q: 'En Cerámica Vilagarcía, ¿qué es lo más importante en los primeros días?',
      options: ['Encerrarse a preparar un plan perfecto', 'Estar presente con los empleados y los clientes, explicar lo que se sabe y lo que no, anunciar las primeras medidas (por ejemplo, producción en otras plantas o subcontratada y apoyo a la plantilla) y organizar un equipo que le permita descansar', 'Esperar el informe del seguro', 'Delegar toda la comunicación en el director de comunicación'],
      answer: 1,
      explain: 'Presencia, realismo, sentido y cuidado del propio juicio.' },
    { type: 'open', q: 'Recuerda una crisis que hayas vivido, profesional o personal. ¿Qué hizo bien o mal quien lideraba? ¿Qué harías tú?',
      guide: 'la situación, la parte técnica y la adaptativa, la presencia del líder, cómo se dio sentido y esperanza, cómo se cuidó el líder y qué aprendiste.' }
  ],
  resumen: [
    'Las crisis combinan problemas técnicos y adaptativos.',
    'El líder debe estar presente, afrontar la realidad con calma y dar sentido y esperanza fundada.',
    'Cuidar el propio juicio forma parte del liderazgo en crisis.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 13,
  concept: `
<p>Una de las responsabilidades más importantes de un director general es preparar a quien le sucederá y dejar una institución más fuerte de la que encontró.</p>
<h3>Construir relojes, no dar la hora</h3>
<p>Collins y Porras usaron una imagen: algunos líderes “dan la hora”, es decir, son tan carismáticos que todo depende de ellos; otros “construyen relojes”, organizaciones que funcionan bien sin ellos. Las empresas que perduran fueron construidas por los segundos.</p>
<h3>El líder de nivel 5 y la sucesión</h3>
<p>En <em>Good to Great</em> (2001), Collins observó que los líderes de “nivel 5”, que combinan humildad personal y voluntad profesional, preparaban a sus sucesores para el éxito. En cambio, muchos líderes egocéntricos elegían sucesores débiles o dejaban la empresa preparada para fracasar sin ellos.</p>
<h3>Un buen proceso de sucesión</h3>
<ol>
<li><strong>Empezar pronto:</strong> entre tres y cinco años antes de la salida prevista.</li>
<li>Definir el <strong>perfil</strong> según la estrategia futura, no según el líder actual.</li>
<li>Desarrollar a varios <strong>candidatos internos</strong> con puestos que pongan a prueba sus capacidades, y compararlos con externos.</li>
<li>Que el <strong>consejo</strong> lidere la decisión, con la comisión de nombramientos.</li>
<li>Tener siempre un plan de <strong>sucesión de emergencia</strong>.</li>
<li>Planificar la <strong>transición</strong> y una salida limpia del predecesor.</li>
</ol>
<div class="example">General Electric preparó durante unos seis años la sucesión de Jack Welch, con tres candidatos internos que dirigían grandes negocios. Jeffrey Immelt fue elegido en 2000. Los otros dos se convirtieron pronto en consejeros delegados de otras grandes empresas. La fortaleza del proceso no garantizó, sin embargo, el éxito posterior de la empresa, que años después atravesó grandes dificultades: la sucesión debe elegir para el futuro, no solo premiar el pasado.</div>
<div class="key">Mide tu legado por lo bien que funciona la organización sin ti. Prepara la sucesión con años, con candidatos probados y liderada por el consejo.</div>`,
  caso: {
    titulo: 'Grupo Ribeira: el fundador imprescindible',
    situacion: `<p>El fundador de un grupo de distribución de 3.000 empleados tiene 68 años. Todas las decisiones importantes pasan por él, y los clientes clave solo hablan con él. No hay un número dos claro.</p>`,
    dilema: `<p>El consejo le pide un plan de sucesión. Él responde que se retirará “cuando encuentre a alguien tan bueno como yo” y que todavía le quedan muchos años.</p>`,
    pregunta: '¿Qué le dirías tú como consejero independiente?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada concepto con su significado.',
      pairs: [['Dar la hora', 'Todo depende del carisma del líder'], ['Construir relojes', 'Crear una organización que funcione sin el líder'], ['Líder de nivel 5', 'Humildad personal y voluntad profesional']],
      explain: 'Las empresas duraderas fueron construidas por líderes que construían relojes.' },
    { type: 'num', q: 'Si un proceso de sucesión debe empezar 4 años antes de la salida, y el fundador quiere retirarse a los 72, ¿a qué edad debería empezar?', answer: 68, tol: 0.1, unit: 'años',
      explain: '72 − 4 = 68 años: es decir, ahora.' },
    { type: 'tf', q: 'El perfil del sucesor debe definirse según la estrategia futura de la empresa, no a imagen del líder actual.', answer: true,
      explain: 'La empresa del futuro puede necesitar capacidades distintas.' },
    { type: 'order', q: 'Ordena los pasos de un buen proceso de sucesión.',
      items: ['Empezar con varios años de antelación', 'Definir el perfil según la estrategia futura', 'Desarrollar y probar a varios candidatos', 'Decidir en el consejo', 'Planificar la transición y la salida del predecesor'],
      explain: 'Además, siempre debe existir un plan de sucesión de emergencia.' },
    { type: 'mcq', q: '¿Qué enseña el caso de la sucesión de Jack Welch?',
      options: ['Que un buen proceso garantiza el éxito', 'Que un proceso riguroso ayuda, pero la sucesión debe elegir para los retos futuros, no solo premiar el pasado', 'Que no hay que tener candidatos internos', 'Que el predecesor debe elegir solo'],
      answer: 1,
      explain: 'GE tuvo un proceso ejemplar, pero años después atravesó grandes dificultades.' },
    { type: 'mcq', q: 'En Grupo Ribeira, ¿qué le recomendarías al fundador?',
      options: ['Esperar a encontrar a alguien igual que él', 'Aceptar que su legado depende de que la empresa funcione sin él, delegar ya decisiones y clientes, desarrollar a dos o tres candidatos y que el consejo lidere un proceso con plazo y un plan de emergencia', 'Vender la empresa inmediatamente', 'Nombrar a un familiar sin proceso'],
      answer: 1,
      explain: 'Hoy la empresa depende de una sola persona: es un riesgo enorme para todos.' },
    { type: 'open', q: '¿Qué pasaría en tu equipo o tu empresa si mañana no estuvieras? ¿Quién podría sucederte y qué necesita para estar preparado?',
      guide: 'las decisiones y relaciones que dependen de ti, los posibles sucesores, sus carencias, las experiencias que les darías y cómo empezarías a delegar desde ahora.' }
  ],
  resumen: [
    'El legado de un líder se mide por lo bien que funciona la organización sin él.',
    'La sucesión debe empezar años antes, con candidatos probados y liderada por el consejo.',
    'El perfil del sucesor depende de la estrategia futura, no del líder actual.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 14,
  concept: `
<p>Al final, lo que distingue a un gran director general es su <strong>juicio</strong>: la capacidad de tomar buenas decisiones importantes cuando la información es incompleta, el tiempo escaso y los intereses contradictorios.</p>
<h3>Tres ámbitos del juicio</h3>
<p>Noel Tichy y Warren Bennis, en <em>Judgment</em> (2007), señalaron que las decisiones más importantes de un líder caen en tres ámbitos: las <strong>personas</strong> (a quién nombrar o apartar), la <strong>estrategia</strong> (hacia dónde ir) y las <strong>crisis</strong>. Y que cada decisión tiene tres fases: la preparación, la decisión en sí y la ejecución, con ajustes posteriores.</p>
<h3>¿Cuándo fiarse de la intuición?</h3>
<p>Daniel Kahneman y Gary Klein, que habían defendido posiciones opuestas, publicaron juntos en 2009 un artículo con una conclusión común: la intuición experta es fiable cuando se dan dos condiciones:</p>
<ul>
<li>Un entorno <strong>suficientemente regular</strong>, con patrones que se repiten.</li>
<li><strong>Muchas oportunidades de practicar</strong> con retroalimentación rápida y clara.</li>
</ul>
<p>Un bombero o una enfermera de cuidados intensivos desarrollan intuiciones fiables. Las decisiones estratégicas de un director general (una adquisición, entrar en un país) suelen ser poco frecuentes y con retroalimentación tardía: ahí la intuición debe contrastarse con análisis.</p>
<h3>Integrar análisis, intuición y valores</h3>
<ol>
<li><strong>Análisis:</strong> hechos, alternativas, escenarios y probabilidades.</li>
<li><strong>Intuición:</strong> qué te dice tu experiencia, y si el entorno permite fiarse de ella.</li>
<li><strong>Valores:</strong> qué decisión es coherente con lo que la empresa y tú queréis ser.</li>
<li><strong>Diversidad de opiniones:</strong> escuchar a quien discrepa antes de decidir.</li>
<li><strong>Aprender:</strong> registrar qué se esperaba y por qué, para comparar después con el resultado.</li>
</ol>
<div class="key">El buen juicio integra análisis, intuición y valores. La intuición es fiable solo en entornos regulares con mucha práctica; en las grandes decisiones estratégicas debe contrastarse.</div>`,
  caso: {
    titulo: 'Energía Sálvora: la adquisición que “se siente bien”',
    situacion: `<p>El consejero delegado de una energética, con treinta años de experiencia, quiere comprar una empresa de renovables en Latinoamérica por 1.200 millones de euros. Dice que “lo ve claro”, aunque es la primera adquisición internacional del grupo.</p>`,
    dilema: `<p>Los análisis muestran escenarios muy dispares según la regulación del país. Dos directivos tienen dudas, pero no se atreven a contradecirle.</p>`,
    pregunta: '¿Qué harías tú como presidente del consejo?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada ámbito del juicio de Tichy y Bennis con un ejemplo.',
      pairs: [['Personas', 'Nombrar al nuevo director de operaciones'], ['Estrategia', 'Decidir entrar en un nuevo mercado'], ['Crisis', 'Responder a un accidente grave']],
      explain: 'Son los tres ámbitos donde se juega el liderazgo.' },
    { type: 'mcq', q: 'Según Kahneman y Klein, ¿cuándo es fiable la intuición experta?',
      options: ['Siempre que el experto tenga muchos años de carrera', 'Cuando el entorno es suficientemente regular y hay mucha práctica con retroalimentación rápida', 'Nunca', 'Cuando el experto está seguro'],
      answer: 1,
      explain: 'La seguridad no es una señal de acierto. Lo que importa es el tipo de entorno.' },
    { type: 'tf', q: 'Las grandes adquisiciones de una empresa son un entorno ideal para fiarse de la intuición del consejero delegado.', answer: false,
      explain: 'Son poco frecuentes y con retroalimentación tardía: la intuición debe contrastarse con análisis.' },
    { type: 'order', q: 'Ordena una forma de integrar el juicio en una gran decisión.',
      items: ['Analizar hechos, alternativas y escenarios', 'Contrastar con la intuición y la experiencia', 'Comprobar la coherencia con los valores', 'Escuchar a quienes discrepan', 'Decidir y registrar lo que se espera para aprender después'],
      explain: 'Registrar lo que se esperaba permite aprender de los resultados.' },
    { type: 'num', q: 'En Energía Sálvora, si la adquisición vale 1.500 millones con regulación favorable (probabilidad 50 %) y 800 millones con regulación desfavorable (50 %), ¿cuál es su valor esperado, en millones?', answer: 1150, tol: 1, unit: 'M€',
      explain: '0,5 × 1.500 + 0,5 × 800 = 1.150 millones, menos que los 1.200 que se pagarían.' },
    { type: 'mcq', q: 'En Energía Sálvora, ¿qué debería hacer el presidente?',
      options: ['Apoyar la intuición del consejero delegado', 'Pedir un análisis de escenarios independiente, escuchar en el consejo a los directivos que dudan, estudiar estructuras que limiten el riesgo, como entrar por etapas, y decidir con todo ello', 'Rechazar la operación sin analizarla', 'Dejar que decidan los directivos'],
      answer: 1,
      explain: 'La experiencia del consejero delegado es valiosa, pero en una decisión así debe contrastarse con análisis y opiniones distintas.' },
    { type: 'open', q: '¿En qué decisiones de tu trabajo es fiable tu intuición y en cuáles no? Piensa en una decisión importante próxima y cómo integrarías análisis, intuición y valores.',
      guide: 'los ámbitos en los que tienes práctica y retroalimentación, los que no, la decisión próxima, el análisis que harías, a quién escucharías, los valores en juego y cómo registrarías tus expectativas.' }
  ],
  resumen: [
    'Las decisiones clave de un líder se refieren a personas, estrategia y crisis.',
    'La intuición es fiable en entornos regulares con mucha práctica; si no, hay que contrastarla.',
    'El buen juicio integra análisis, intuición, valores y opiniones distintas.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 15,
  concept: `
<p>Este programa termina con la pregunta más personal: <strong>¿cómo vas a seguir creciendo como directivo?</strong></p>
<h3>Conocerse a uno mismo</h3>
<p>Peter Drucker, en “Managing Oneself” (<em>Harvard Business Review</em>, 1999), propuso que cada profesional se haga unas preguntas básicas:</p>
<ol>
<li><strong>¿Cuáles son mis fortalezas?</strong> Drucker recomendaba el <strong>análisis de la retroalimentación</strong>: anotar lo que esperas de cada decisión importante y comparar meses después con lo que ocurrió.</li>
<li><strong>¿Cómo trabajo mejor?</strong> ¿Leyendo o escuchando? ¿Solo o en equipo?</li>
<li><strong>¿Cuáles son mis valores?</strong></li>
<li><strong>¿Dónde encajo?</strong></li>
<li><strong>¿Cuál debería ser mi contribución?</strong></li>
</ol>
<h3>Aprender actuando</h3>
<p>Herminia Ibarra, en <em>Act Like a Leader, Think Like a Leader</em> (2015), sostiene que no se cambia pensando primero y actuando después, sino al revés: se aprende a liderar asumiendo nuevos retos, ampliando la red de relaciones y probando nuevas formas de actuar. Lo llama ganar <strong>perspectiva desde fuera</strong>.</p>
<h3>Un plan de desarrollo</h3>
<ul>
<li>Una <strong>visión</strong> de qué tipo de directivo quieres ser dentro de cinco años.</li>
<li>Dos o tres <strong>capacidades</strong> que desarrollar, a partir de una evaluación honesta (360°, feedback, resultados).</li>
<li><strong>Experiencias</strong> que te hagan crecer, siguiendo la proporción orientativa 70-20-10: retos en el trabajo, aprendizaje de otros y formación.</li>
<li>Un <strong>consejo personal</strong>: mentores y personas de confianza que te digan la verdad.</li>
<li><strong>Hábitos</strong> de reflexión, lectura y descanso.</li>
<li><strong>Revisión</strong> periódica, por ejemplo cada seis meses.</li>
</ul>
<p>Bill George, antiguo consejero delegado de Medtronic, insistía en <em>True North</em> (2007) en que el liderazgo auténtico nace de conocer la propia historia y los propios valores, y de mantenerlos bajo presión.</p>
<div class="key">El desarrollo directivo no termina con un programa: es un plan personal, basado en conocerte, actuar fuera de tu zona cómoda, rodearte de quien te diga la verdad y revisar con regularidad.</div>`,
  caso: {
    titulo: 'Tu siguiente etapa',
    situacion: `<p>Has terminado este programa de dirección. Tienes más conocimientos de finanzas, estrategia, operaciones, personas, gobierno, ética y tecnología que hace un año.</p>`,
    dilema: `<p>Sabes que los conocimientos se olvidan si no se aplican, y que el día a día tiende a absorberlo todo. Quieres convertir este año de formación en un cambio real en tu forma de dirigir.</p>`,
    pregunta: '¿Qué plan te harías para los próximos doce meses?'
  },
  ex: [
    { type: 'order', q: 'Ordena las preguntas de “Managing Oneself” de Drucker tal como las presentó.',
      items: ['¿Cuáles son mis fortalezas?', '¿Cómo trabajo mejor?', '¿Cuáles son mis valores?', '¿Dónde encajo?', '¿Cuál debería ser mi contribución?'],
      explain: 'Del autoconocimiento a la contribución.' },
    { type: 'mcq', q: '¿En qué consiste el análisis de la retroalimentación de Drucker?',
      options: ['Pedir opiniones a los compañeros', 'Anotar lo que esperas de cada decisión importante y comparar meses después con lo que ocurrió', 'Leer evaluaciones de desempeño', 'Hacer una encuesta anual'],
      answer: 1,
      explain: 'Revela tus fortalezas reales y tus puntos ciegos.' },
    { type: 'tf', q: 'Según Herminia Ibarra, se aprende a liderar sobre todo actuando de formas nuevas, no solo pensando.', answer: true,
      explain: 'Nuevos retos y nuevas relaciones cambian la forma de pensar.' },
    { type: 'num', q: 'Si dedicas 200 horas al año a tu desarrollo y sigues la proporción 70-20-10, ¿cuántas horas corresponden a formación formal?', answer: 20, tol: 0.1, unit: 'horas',
      explain: '10 % × 200 = 20 horas. Las otras 180 vienen de retos (140) y del aprendizaje con otros (40).' },
    { type: 'match', q: 'Empareja cada elemento del plan con un ejemplo.',
      pairs: [['Experiencia de reto', 'Dirigir un proyecto internacional'], ['Consejo personal', 'Un mentor que te dice la verdad'], ['Revisión periódica', 'Repasar el plan cada seis meses']],
      explain: 'Un plan sin revisión se queda en una intención.' },
    { type: 'mcq', q: '¿Qué plan es más eficaz para convertir este programa en un cambio real?',
      options: ['Releer los apuntes de vez en cuando', 'Elegir dos o tres capacidades, buscar retos concretos para aplicarlas, pedir feedback a un pequeño consejo personal y revisar el avance cada seis meses', 'Apuntarse a otro programa', 'Esperar a que llegue un ascenso'],
      answer: 1,
      explain: 'Foco, práctica, feedback y revisión convierten el aprendizaje en hábito.' },
    { type: 'open', q: 'Escribe tu plan de desarrollo directivo para los próximos doce meses.',
      guide: 'qué directivo quieres ser dentro de cinco años, tus fortalezas y valores, dos o tres capacidades que desarrollar, las experiencias que buscarás, quién formará tu consejo personal, los hábitos que adoptarás y cuándo revisarás el plan.' }
  ],
  resumen: [
    'Conocerse a uno mismo es el punto de partida del desarrollo directivo.',
    'Se aprende a liderar actuando de formas nuevas y ampliando la red de relaciones.',
    'Un buen plan combina foco, experiencias, consejo personal, hábitos y revisión periódica.'
  ]
}

]);
