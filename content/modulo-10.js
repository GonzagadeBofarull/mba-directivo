/* =========================================================
   MÓDULO 10 — Ética empresarial y visión humanista de la dirección
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(10, [

/* ---------- 1 ---------- */
{
  minutes: 12,
  concept: `
<p>A menudo se presenta la ética como un límite externo a la empresa: algo que se tiene en cuenta “después” de decidir. Es un error. <strong>Toda decisión directiva tiene una dimensión ética</strong>, porque afecta a personas y porque cambia a quien la toma.</p>
<h3>Tres efectos de cada decisión</h3>
<p>Juan Antonio Pérez López (IESE) explicaba que cualquier decisión produce tres tipos de resultados:</p>
<ul>
<li><strong>Externos:</strong> lo que se consigue (ventas, beneficios, un contrato).</li>
<li><strong>Internos en quien decide:</strong> lo que aprende y en lo que se convierte. Quien miente una vez aprende a mentir.</li>
<li><strong>Externos en los demás:</strong> cómo cambian la confianza y las capacidades de las personas afectadas.</li>
</ul>
<p>Una decisión puede ser buena en lo económico y mala en lo humano, y a la larga ese deterioro termina afectando también a los resultados.</p>
<h3>Por qué importa también para el negocio</h3>
<ul>
<li>La <strong>confianza</strong> reduce costes de transacción: contratos, controles y litigios.</li>
<li>Los escándalos destruyen valor a gran velocidad.</li>
<li>Las personas íntegras quieren trabajar en organizaciones íntegras.</li>
</ul>
<div class="example">En los años setenta, documentos internos de Ford mostraron que la empresa había comparado el coste de modificar el depósito de combustible del Pinto con el de indemnizar posibles muertes y quemaduras, y había concluido que no compensaba cambiarlo. En 2015, el escándalo de las emisiones de Volkswagen terminó costando a la empresa más de 30.000 millones de euros en multas, indemnizaciones y reparaciones.</div>
<div class="key">La ética no es un añadido a la decisión directiva: es una de sus dimensiones, y también configura a quien decide.</div>`,
  caso: {
    titulo: 'Química Lérez: el informe que nadie quiere leer',
    situacion: `<p>Un técnico de una empresa química advierte de que un aditivo usado en un producto de limpieza podría causar irritaciones graves en algunos usuarios. Los datos no son concluyentes y la normativa vigente permite usarlo.</p>`,
    dilema: `<p>Cambiar la fórmula costaría 2 millones de euros y retrasaría seis meses el lanzamiento en un nuevo mercado. El director comercial propone esperar a que la normativa cambie.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué aprenderías tú y qué aprendería la organización con cada opción?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada tipo de resultado de una decisión, según Pérez López, con un ejemplo.',
      pairs: [['Externo', 'Conseguir el contrato'], ['Interno en quien decide', 'Acostumbrarse a ocultar información'], ['Externo en los demás', 'Que el equipo deje de confiar en el jefe']],
      explain: 'Las decisiones no solo producen resultados: también cambian a las personas.' },
    { type: 'tf', q: 'La ética solo aparece en algunas decisiones excepcionales; la mayoría de las decisiones directivas son puramente técnicas.', answer: false,
      explain: 'Toda decisión que afecta a personas tiene una dimensión ética, aunque no siempre se vea.' },
    { type: 'mcq', q: '¿Qué mostraron los documentos internos del caso Ford Pinto?',
      options: ['Que el coche era el más seguro de su categoría', 'Que se comparó el coste de mejorar la seguridad con el de indemnizar víctimas y se decidió no cambiar el diseño', 'Que el fallo se debía a un proveedor', 'Que la empresa retiró el coche de inmediato'],
      answer: 1,
      explain: 'Es un ejemplo clásico de análisis coste-beneficio que trata la vida humana como un coste más.' },
    { type: 'mcq', q: '¿Por qué la confianza tiene valor económico?',
      options: ['Porque sube los precios', 'Porque reduce costes de transacción: contratos, controles y litigios', 'Porque elimina la competencia', 'No tiene valor económico'],
      answer: 1,
      explain: 'Cuando se puede confiar, hacen falta menos salvaguardas para cooperar.' },
    { type: 'num', q: 'Cambiar la fórmula cuesta 2 millones. Si no se cambia, hay un 20 % de probabilidad de un problema que costaría 25 millones. ¿Cuál es el coste esperado de no cambiarla, en millones?', answer: 5, tol: 0.01, unit: 'M€',
      explain: '0,2 × 25 = 5 millones, más del doble del coste del cambio. Y el daño a las personas no se mide solo en dinero.' },
    { type: 'mcq', q: 'En Química Lérez, ¿qué decisión es más coherente con lo aprendido?',
      options: ['Esperar a que cambie la normativa', 'Investigar a fondo el riesgo y, mientras haya dudas razonables sobre daños graves, cambiar la fórmula aunque retrase el lanzamiento', 'Lanzar el producto con una advertencia pequeña', 'Despedir al técnico'],
      answer: 1,
      explain: 'Lo legal no siempre es suficiente. La decisión también enseña a la organización qué se valora.' },
    { type: 'open', q: 'Recuerda una decisión reciente que tomaste por motivos técnicos o económicos. ¿Qué dimensión ética tenía y cómo te cambió a ti y a los demás?',
      guide: 'la decisión, sus resultados externos, lo que aprendiste tú, cómo afectó a la confianza de otros y si la tomarías igual.' }
  ],
  resumen: [
    'Toda decisión directiva tiene una dimensión ética.',
    'Cada decisión produce resultados externos y cambia a quien decide y a los demás.',
    'La confianza tiene valor económico y los escándalos destruyen valor muy deprisa.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 14,
  concept: `
<p>La filosofía ofrece varios marcos para razonar sobre lo que está bien. Cada uno ilumina un aspecto distinto de la decisión.</p>
<h3>Consecuencialismo</h3>
<p>Juzga las acciones por sus <strong>consecuencias</strong>. El utilitarismo de Jeremy Bentham y John Stuart Mill propone elegir lo que produce el mayor bien para el mayor número. Es intuitivo y se parece al análisis coste-beneficio, pero puede justificar sacrificar a unos pocos por el bien de muchos.</p>
<h3>Deontología</h3>
<p>Juzga las acciones por su conformidad con <strong>deberes y principios</strong>, con independencia de sus consecuencias. Immanuel Kant formuló el <strong>imperativo categórico</strong>: actúa solo según la máxima que puedas querer que se convierta en ley universal, y trata a la humanidad siempre como un fin y nunca solo como un medio. Mentir para cerrar un contrato no pasa la prueba: si todos mintieran, los contratos no tendrían sentido.</p>
<h3>Ética de las virtudes</h3>
<p>Aristóteles se pregunta <strong>qué tipo de persona quiero ser</strong>. La buena vida consiste en desarrollar virtudes, hábitos estables de obrar bien, mediante la práctica. La pregunta no es solo “¿qué hago?”, sino “¿en qué me convierto si lo hago?”.</p>
<h3>Justicia</h3>
<p>John Rawls propuso el <strong>velo de la ignorancia</strong>: elige las reglas como si no supieras qué lugar ocuparás tú en la sociedad. Sirve para evaluar si una política es equitativa.</p>
<div class="example">Una prueba rápida combina los marcos: ¿qué consecuencias tiene y para quién? ¿Respeta los derechos y la dignidad de todos? ¿Qué diría de mí que lo hiciera? ¿Lo aceptaría si estuviera en el lugar del más perjudicado?</div>
<div class="key">Ningún marco basta solo. Usarlos juntos ayuda a ver la decisión completa.</div>`,
  caso: {
    titulo: 'Fábrica Sorbe: cerrar una planta',
    situacion: `<p>Una empresa de electrodomésticos estudia cerrar una planta de 400 empleados en una comarca con pocas alternativas de empleo. Trasladar la producción a otra planta ahorraría 12 millones de euros al año y aseguraría la viabilidad del grupo, que emplea a 3.000 personas.</p>`,
    dilema: `<p>El consejo quiere anunciarlo la próxima semana con la indemnización legal mínima. El director de personas propone un plan de recolocación, formación y apoyo a nuevas empresas en la comarca, que costaría 8 millones.</p>`,
    pregunta: '¿Qué harías tú? Analiza la decisión con los distintos marcos éticos.'
  },
  ex: [
    { type: 'match', q: 'Empareja cada marco ético con su pregunta central.',
      pairs: [['Consecuencialismo', '¿Qué opción produce mejores consecuencias?'], ['Deontología', '¿Qué deberes y principios debo respetar?'], ['Ética de las virtudes', '¿Qué tipo de persona quiero ser?']],
      explain: 'Son los tres grandes marcos de la ética normativa.' },
    { type: 'mcq', q: '¿Qué dice la segunda formulación del imperativo categórico de Kant?',
      options: ['Busca el mayor bien para el mayor número', 'Trata a la humanidad siempre como un fin y nunca solo como un medio', 'Haz lo que haría una persona virtuosa', 'Obedece siempre la ley'],
      answer: 1,
      explain: 'Usar a las personas solo como instrumentos vulnera su dignidad.' },
    { type: 'tf', q: 'Según Aristóteles, las virtudes se adquieren sobre todo mediante la práctica repetida.', answer: true,
      explain: 'Nos hacemos justos haciendo actos justos, igual que nos hacemos músicos tocando.' },
    { type: 'mcq', q: '¿Qué propone el velo de la ignorancia de Rawls?',
      options: ['Ignorar las consecuencias de las decisiones', 'Elegir las reglas sin saber qué lugar ocuparás en la sociedad', 'No informar a los empleados', 'Decidir sin datos'],
      answer: 1,
      explain: 'Si no sabes si serás el más favorecido o el más perjudicado, elegirás reglas más justas.' },
    { type: 'num', q: 'En Fábrica Sorbe, el traslado ahorra 12 millones al año. Si se gastan 8 millones una vez en el plan de recolocación, ¿cuántos meses de ahorro cuesta el plan?', answer: 8, tol: 0.1, unit: 'meses',
      explain: '12 millones al año son 1 millón al mes: el plan equivale a 8 meses de ahorro.' },
    { type: 'mcq', q: 'En Fábrica Sorbe, ¿qué decisión integra mejor los distintos marcos?',
      options: ['Cerrar con la indemnización mínima: la ley lo permite', 'No cerrar nunca, aunque peligre todo el grupo', 'Cerrar si es necesario para la viabilidad, pero con el plan de recolocación, comunicación honesta y apoyo a la comarca', 'Retrasar la decisión indefinidamente'],
      answer: 2,
      explain: 'Atiende a las consecuencias para los 3.000 empleados, respeta la dignidad de los 400 afectados y refleja el carácter de la empresa.' },
    { type: 'open', q: 'Elige un dilema de tu trabajo y analízalo con los cuatro marcos: consecuencias, deberes, virtudes y justicia. ¿Llegan a la misma conclusión?',
      guide: 'el dilema, el análisis con cada marco, dónde coinciden y dónde difieren, y la decisión que tomarías al integrarlos.' }
  ],
  resumen: [
    'El consecuencialismo mira los resultados; la deontología, los deberes; las virtudes, el carácter.',
    'Kant pide tratar a las personas siempre como fines; Rawls, elegir reglas tras el velo de la ignorancia.',
    'Usar los marcos juntos da una visión completa de la decisión.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 13,
  concept: `
<p>¿Qué es una empresa? Para la visión contractual, un conjunto de contratos entre propietarios de recursos que buscan su propio interés. Para la visión humanista, además, una <strong>comunidad de personas</strong> que cooperan para conseguir algo que no podrían lograr por separado.</p>
<h3>La visión humanista</h3>
<ul>
<li>Las personas no son un recurso más: son <strong>fines en sí mismas</strong> y tienen capacidad de aprender, de comprometerse y de dar sentido a lo que hacen.</li>
<li>La empresa tiene una <strong>finalidad económica</strong> (crear valor y ser rentable), pero también una <strong>finalidad humana</strong>: que las personas se desarrollen trabajando en ella.</li>
<li>El beneficio es necesario, como el alimento para una persona, pero no es el único fin.</li>
</ul>
<p>La encíclica <em>Centesimus annus</em> (1991) lo expresó así: la finalidad de la empresa no es solo producir beneficios, sino su propia existencia como <strong>comunidad de hombres</strong> que buscan satisfacer sus necesidades y que constituyen un grupo al servicio de la sociedad.</p>
<h3>Consecuencias prácticas</h3>
<ul>
<li>Diseñar puestos que permitan aprender y decidir.</li>
<li>Comunicar con honestidad, también las malas noticias.</li>
<li>Repartir con justicia los resultados y los sacrificios.</li>
<li>Recordar los tres criterios de Pérez López: eficacia, atractividad y unidad.</li>
</ul>
<div class="example">Robert Bosch dejó dispuesto que la mayor parte de su empresa pasara a manos de una fundación. Hoy la Fundación Robert Bosch posee alrededor del 94 % del capital de Bosch y dedica los dividendos a proyectos sociales, mientras la empresa mantiene una gestión profesional orientada al largo plazo.</div>
<div class="key">La empresa es una comunidad de personas con una finalidad económica y una finalidad humana. Ambas se refuerzan.</div>`,
  caso: {
    titulo: 'Panaderías Odiel: crecer sin perder el alma',
    situacion: `<p>Una cadena de panaderías ha pasado de 20 a 120 tiendas en cinco años. Antes, el fundador conocía a todos los empleados. Ahora la rotación ha subido al 45 % y muchos encargados dicen que se sienten “un número”.</p>`,
    dilema: `<p>Un fondo propone automatizar más procesos y reducir la formación para mejorar el margen. El fundador teme perder lo que hacía especial a la empresa.</p>`,
    pregunta: '¿Qué harías tú para crecer sin dejar de ser una comunidad de personas?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué diferencia la visión humanista de la empresa de la visión puramente contractual?',
      options: ['Que no busca beneficios', 'Que entiende la empresa como una comunidad de personas con una finalidad económica y una finalidad humana', 'Que no tiene contratos', 'Que rechaza la tecnología'],
      answer: 1,
      explain: 'La visión humanista no niega el beneficio, pero no lo considera el único fin.' },
    { type: 'tf', q: 'Según la visión humanista, el beneficio es innecesario.', answer: false,
      explain: 'El beneficio es necesario para que la empresa sobreviva, pero no es su único fin.' },
    { type: 'num', q: 'La Fundación Robert Bosch posee alrededor del 94 % de Bosch. ¿Qué porcentaje queda para la familia y otros accionistas?', answer: 6, tol: 0.1, unit: '%',
      explain: '100 − 94 = 6 %. La estructura de propiedad favorece la orientación a largo plazo.' },
    { type: 'match', q: 'Empareja cada criterio de Pérez López con su pregunta.',
      pairs: [['Eficacia', '¿Conseguimos resultados?'], ['Atractividad', '¿Las personas aprenden y disfrutan con su trabajo?'], ['Unidad', '¿Las personas se identifican con la misión y confían en la dirección?']],
      explain: 'Una empresa sana atiende a los tres criterios a la vez.' },
    { type: 'mcq', q: '¿Qué práctica refleja mejor la visión de la empresa como comunidad de personas?',
      options: ['Comunicar solo las buenas noticias', 'Diseñar puestos que permitan aprender y decidir, y comunicar con honestidad', 'Reducir la formación para ahorrar', 'Centralizar todas las decisiones'],
      answer: 1,
      explain: 'Tratar a las personas como fines implica ayudarlas a crecer y ser honesto con ellas.' },
    { type: 'mcq', q: 'En Panaderías Odiel, ¿qué propuesta es más coherente?',
      options: ['Aplicar el plan del fondo sin cambios', 'Automatizar lo repetitivo, pero mantener la formación, dar más autonomía a los encargados y crear rituales que mantengan la cercanía', 'Dejar de crecer', 'Subir los sueldos y no cambiar nada más'],
      answer: 1,
      explain: 'Crecer exige estructura, pero se puede hacer cuidando lo que da sentido al trabajo.' },
    { type: 'open', q: '¿Hasta qué punto tu organización funciona como una comunidad de personas? ¿Qué cambiarías para que lo fuera más?',
      guide: 'cómo se trata a las personas, cómo se comunican las decisiones, si se aprende en el trabajo, cómo se reparten resultados y sacrificios, y dos cambios concretos.' }
  ],
  resumen: [
    'La empresa es una comunidad de personas, no solo un conjunto de contratos.',
    'Tiene una finalidad económica y una finalidad humana.',
    'Eficacia, atractividad y unidad son las tres medidas de su salud.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 13,
  concept: `
<p>¿Para qué trabajamos? La respuesta condiciona cómo se dirige a las personas.</p>
<h3>Dos dimensiones del trabajo</h3>
<p>La encíclica <em>Laborem exercens</em> (1981) distinguió entre la dimensión <strong>objetiva</strong> del trabajo (lo que se produce: un producto, un servicio) y la <strong>subjetiva</strong> (lo que el trabajo hace en la persona que trabaja: la desarrolla o la degrada). La dignidad del trabajo procede, sobre todo, de que lo realiza una persona.</p>
<h3>Trabajo, carrera o vocación</h3>
<p>Amy Wrzesniewski y otros investigadores (1997) encontraron que las personas viven su trabajo de tres formas: como un <strong>empleo</strong> (una fuente de ingresos), como una <strong>carrera</strong> (un camino de ascenso) o como una <strong>vocación</strong> (algo con sentido en sí mismo). En su muestra, cada orientación representaba aproximadamente un tercio, y aparecían las tres incluso entre personas con el mismo puesto.</p>
<h3>El rediseño del trabajo</h3>
<p>En un estudio en un hospital, Wrzesniewski y Jane Dutton observaron que algunas limpiadoras se veían a sí mismas como parte del equipo que cura a los pacientes: hablaban con ellos, ayudaban a las familias y adaptaban su trabajo. Lo llamaron <strong>job crafting</strong>: las personas pueden rediseñar sus tareas, sus relaciones y la forma de entender su trabajo para darle más sentido.</p>
<h3>El sentido</h3>
<p>Viktor Frankl, psiquiatra superviviente de los campos de concentración, sostuvo en <em>El hombre en busca de sentido</em> (1946) que la búsqueda de sentido es la motivación más profunda del ser humano. Un directivo puede ayudar a que las personas vean <strong>a quién sirve</strong> su trabajo.</p>
<div class="example">Adam Grant comprobó que los teleoperadores de un centro de recaudación de fondos para becas universitarias conseguían mucho más dinero después de conocer a un estudiante que había recibido una beca gracias a su trabajo.</div>
<div class="key">El trabajo no solo produce cosas: hace crecer o empequeñece a quien lo realiza. El directivo puede ayudar a darle sentido.</div>`,
  caso: {
    titulo: 'Residencias Tambre: el cuidado que no se ve',
    situacion: `<p>Una empresa de residencias de mayores tiene dificultades para retener a sus auxiliares. Las encuestas muestran que sienten que su trabajo “no se valora” y que solo se mide el tiempo dedicado a cada tarea.</p>`,
    dilema: `<p>El director financiero propone un bonus por productividad. Una directora de centro propone dar a los equipos más margen para organizar el cuidado, contar historias de residentes y familias y reconocer públicamente el buen trato.</p>`,
    pregunta: '¿Qué harías tú? ¿Qué dimensión del trabajo estás cuidando con cada propuesta?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada orientación de Wrzesniewski con su descripción.',
      pairs: [['Empleo', 'El trabajo como fuente de ingresos'], ['Carrera', 'El trabajo como camino de ascenso'], ['Vocación', 'El trabajo como algo con sentido en sí mismo']],
      explain: 'Las tres orientaciones aparecen incluso entre personas con el mismo puesto.' },
    { type: 'mcq', q: '¿Qué es la dimensión subjetiva del trabajo?',
      options: ['El producto o servicio que se obtiene', 'Lo que el trabajo hace en la persona que lo realiza', 'La opinión del jefe sobre el trabajo', 'El salario'],
      answer: 1,
      explain: 'El trabajo puede desarrollar a la persona o degradarla. Por eso su dignidad procede de quien lo realiza.' },
    { type: 'tf', q: 'El job crafting consiste en que las personas rediseñan sus tareas, relaciones o forma de entender el trabajo para darle más sentido.', answer: true,
      explain: 'Wrzesniewski y Dutton lo observaron, entre otros, en limpiadoras de un hospital.' },
    { type: 'mcq', q: '¿Qué mostró el experimento de Adam Grant con los teleoperadores?',
      options: ['Que el dinero es el único motivador', 'Que conocer a un beneficiario de su trabajo aumentó mucho su rendimiento', 'Que el trabajo telefónico no tiene sentido', 'Que los bonus funcionan mejor que el reconocimiento'],
      answer: 1,
      explain: 'Ver a quién sirve el propio trabajo es un motivador muy potente.' },
    { type: 'num', q: 'En una plantilla de 300 personas, si las tres orientaciones se reparten a partes iguales, como en el estudio de Wrzesniewski, ¿cuántas personas viven su trabajo como vocación?', answer: 100, tol: 0.5,
      explain: '300 / 3 = 100 personas. Y muchas de las demás podrían encontrar más sentido con un buen liderazgo.' },
    { type: 'mcq', q: 'En Residencias Tambre, ¿qué propuesta atiende mejor a la dimensión subjetiva del trabajo?',
      options: ['El bonus por productividad', 'Dar margen a los equipos, mostrar el impacto de su trabajo en residentes y familias y reconocer el buen trato', 'Medir más tareas', 'Reducir el personal'],
      answer: 1,
      explain: 'El problema no es solo económico: las auxiliares no ven reconocido el sentido de su trabajo.' },
    { type: 'open', q: '¿A quién sirve tu trabajo? ¿Cómo podrías ayudar a tu equipo a ver mejor el sentido del suyo?',
      guide: 'los beneficiarios directos e indirectos de tu trabajo, cómo vive tu equipo el suyo, y acciones concretas para mostrar el impacto y permitir el job crafting.' }
  ],
  resumen: [
    'El trabajo tiene una dimensión objetiva (lo que se produce) y otra subjetiva (lo que hace en la persona).',
    'Las personas viven el trabajo como empleo, carrera o vocación.',
    'Mostrar a quién sirve el trabajo y permitir rediseñarlo le da sentido.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 14,
  concept: `
<p>La tradición clásica identificó cuatro <strong>virtudes cardinales</strong>, sobre las que “giran” las demás. Son especialmente relevantes para quien dirige.</p>
<ul>
<li><strong>Prudencia:</strong> la sabiduría práctica para decidir bien en cada situación concreta. Incluye pedir consejo, informarse, considerar las consecuencias y, al final, decidir. No es timidez: el prudente actúa.</li>
<li><strong>Justicia:</strong> dar a cada uno lo que le corresponde: un salario justo, un trato equitativo, el reconocimiento merecido, la verdad.</li>
<li><strong>Fortaleza:</strong> resistir la presión y emprender lo difícil cuando es necesario: decir que no, asumir un riesgo justo, sostener una decisión impopular.</li>
<li><strong>Templanza:</strong> el dominio de uno mismo frente al afán de poder, dinero, reconocimiento o placer.</li>
</ul>
<h3>El término medio</h3>
<p>Para Aristóteles, la virtud es un <strong>término medio</strong> entre dos vicios: la valentía está entre la cobardía y la temeridad; la generosidad, entre la tacañería y el derroche. No es una media aritmética, sino lo adecuado en cada caso.</p>
<h3>El carácter como base del liderazgo</h3>
<p>Las virtudes son <strong>hábitos</strong>: se forman con actos repetidos, sobre todo en las decisiones pequeñas. Quien no es honrado en lo pequeño difícilmente lo será cuando haya mucho en juego.</p>
<div class="example">En diciembre de 1995 un incendio destruyó la mayor parte de la fábrica de Malden Mills, en Massachusetts. Su propietario, Aaron Feuerstein, decidió reconstruirla allí y siguió pagando los salarios de sus empleados durante meses mientras no podían trabajar. Fue admirado como ejemplo de justicia y fortaleza, aunque la empresa, muy endeudada, entró en concurso de acreedores en 2001: la prudencia también exige cuidar la viabilidad.</div>
<div class="key">Prudencia, justicia, fortaleza y templanza son hábitos que se forman en las decisiones pequeñas y sostienen las grandes.</div>`,
  caso: {
    titulo: 'Consultora Aranda: el socio que vende humo',
    situacion: `<p>El socio que más factura en una consultora promete a los clientes resultados que el equipo sabe que no puede entregar. Los proyectos terminan con clientes descontentos, pero él sigue cerrando contratos y cobrando el mayor bonus.</p>`,
    dilema: `<p>Eres el socio director. Si le enfrentas, puede marcharse con su cartera de clientes, que supone el 25 % de la facturación.</p>`,
    pregunta: '¿Qué virtudes te exige esta situación y qué harías?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada virtud cardinal con su definición.',
      pairs: [['Prudencia', 'Sabiduría práctica para decidir bien en cada caso'], ['Justicia', 'Dar a cada uno lo que le corresponde'], ['Templanza', 'Dominio de uno mismo frente al afán de poder o dinero']],
      explain: 'La cuarta, la fortaleza, permite resistir la presión y emprender lo difícil.' },
    { type: 'mcq', q: 'Según Aristóteles, la valentía es el término medio entre…',
      options: ['La prudencia y la justicia', 'La cobardía y la temeridad', 'La fortaleza y la templanza', 'El miedo y la alegría'],
      answer: 1,
      explain: 'La virtud está entre dos vicios, uno por defecto y otro por exceso.' },
    { type: 'tf', q: 'La prudencia consiste en evitar decidir cuando hay incertidumbre.', answer: false,
      explain: 'El prudente se informa y pide consejo, pero al final decide y actúa.' },
    { type: 'mcq', q: '¿Qué virtud se manifiesta sobre todo al sostener una decisión justa pero impopular?',
      options: ['Templanza', 'Fortaleza', 'Prudencia', 'Generosidad'],
      answer: 1,
      explain: 'La fortaleza permite resistir la presión y emprender lo difícil.' },
    { type: 'num', q: 'En Consultora Aranda, la facturación total es de 20 millones y el socio aporta el 25 %. Si se marchara con todos sus clientes, ¿cuánto se perdería, en millones?', answer: 5, tol: 0.01, unit: 'M€',
      explain: '25 % × 20 = 5 millones. Es un riesgo serio, pero también lo es el daño reputacional de los proyectos fallidos.' },
    { type: 'mcq', q: 'En Consultora Aranda, ¿qué decisión refleja mejor las cuatro virtudes?',
      options: ['No decir nada para no perder su facturación', 'Hablar con él con franqueza, exigir propuestas realistas, ligar su bonus a la satisfacción de los clientes y aceptar el riesgo de que se marche', 'Despedirle sin hablar con él', 'Repartir sus clientes sin avisarle'],
      answer: 1,
      explain: 'Prudencia al preparar la conversación, justicia con clientes y equipo, fortaleza ante el riesgo y templanza frente a la tentación de la facturación.' },
    { type: 'open', q: '¿Cuál de las cuatro virtudes cardinales necesitas desarrollar más en tu trabajo? ¿Qué pequeño hábito podrías empezar mañana?',
      guide: 'la virtud, situaciones en que la echas en falta, el vicio en que tiendes a caer (por exceso o por defecto) y un hábito concreto y diario.' }
  ],
  resumen: [
    'Las virtudes cardinales son prudencia, justicia, fortaleza y templanza.',
    'La virtud es un término medio entre dos vicios.',
    'El carácter se forma con hábitos en las decisiones pequeñas.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 14,
  concept: `
<p>Los dilemas más difíciles no son los que enfrentan el bien con el mal, sino <strong>el bien con el bien</strong>. Rushworth Kidder los llamó dilemas de “correcto contra correcto” y los agrupó en cuatro tipos:</p>
<ul>
<li><strong>Verdad frente a lealtad:</strong> decir la verdad o proteger a un compañero.</li>
<li><strong>Individuo frente a comunidad:</strong> el interés de una persona o el del grupo.</li>
<li><strong>Corto frente a largo plazo:</strong> el resultado de este trimestre o la salud de la empresa.</li>
<li><strong>Justicia frente a compasión:</strong> aplicar la norma o tener en cuenta las circunstancias.</li>
</ul>
<h3>Un método para resolverlos</h3>
<ol>
<li><strong>Aclarar los hechos:</strong> qué se sabe y qué no.</li>
<li><strong>Identificar a los afectados</strong> y sus intereses legítimos.</li>
<li><strong>Generar opciones</strong>, incluidas las creativas, más allá del sí o el no.</li>
<li><strong>Evaluarlas</strong> con los distintos marcos: consecuencias, deberes, virtudes y justicia.</li>
<li><strong>Decidir</strong> y planificar cómo ejecutar la decisión y comunicarla.</li>
<li><strong>Revisar</strong> después qué se aprendió.</li>
</ol>
<h3>Pruebas rápidas</h3>
<ul>
<li><strong>Prueba del periódico:</strong> ¿me importaría que esto apareciera en la portada mañana?</li>
<li><strong>Prueba del espejo:</strong> ¿podré mirarme con respeto?</li>
<li><strong>Prueba del mentor:</strong> ¿qué haría la persona más íntegra que conozco?</li>
</ul>
<div class="example">Joseph Badaracco, de Harvard, llamó <em>momentos decisivos</em> a los dilemas que revelan y forman el carácter de quien decide. Su consejo: no buscar una respuesta perfecta, sino una que se pueda defender y ejecutar con integridad.</div>
<div class="key">Los dilemas difíciles enfrentan el bien con el bien. Un método estructurado y varias pruebas ayudan a decidir con integridad.</div>`,
  caso: {
    titulo: 'Seguros Narcea: el error del compañero',
    situacion: `<p>Una analista descubre que un compañero, amigo suyo y padre de familia en una situación personal difícil, ha cometido un error en un informe a un cliente. El error no es fraudulento, pero ha llevado al cliente a contratar una cobertura insuficiente.</p>`,
    dilema: `<p>El compañero le pide que no diga nada: corregirá el informe discretamente en la próxima revisión, dentro de seis meses. Si lo comunica, podría perder el empleo.</p>`,
    pregunta: '¿Qué harías tú en el lugar de la analista?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada situación con el tipo de dilema de Kidder.',
      pairs: [['Contar un error de un amigo o protegerle', 'Verdad frente a lealtad'], ['Recortar inversión para cumplir el trimestre', 'Corto frente a largo plazo'], ['Aplicar la sanción o tener en cuenta las circunstancias personales', 'Justicia frente a compasión']],
      explain: 'Los cuatro tipos de Kidder enfrentan dos valores legítimos.' },
    { type: 'order', q: 'Ordena los pasos del método para resolver dilemas éticos.',
      items: ['Aclarar los hechos', 'Identificar a los afectados', 'Generar opciones', 'Evaluar las opciones con los distintos marcos', 'Decidir y planificar la ejecución', 'Revisar lo aprendido'],
      explain: 'De los hechos a la decisión, y de la decisión al aprendizaje.' },
    { type: 'tf', q: 'Los dilemas éticos más difíciles suelen enfrentar dos valores legítimos.', answer: true,
      explain: 'Kidder los llamó dilemas de “correcto contra correcto”.' },
    { type: 'mcq', q: '¿En qué consiste la prueba del periódico?',
      options: ['Leer la prensa antes de decidir', 'Preguntarse si te importaría que la decisión apareciera publicada en la portada', 'Consultar a un periodista', 'Publicar todas las decisiones'],
      answer: 1,
      explain: 'Es una prueba rápida de transparencia y reputación.' },
    { type: 'mcq', q: 'En Seguros Narcea, ¿qué opción combina mejor verdad, lealtad y compasión?',
      options: ['No decir nada', 'Denunciarle directamente a dirección sin hablar con él', 'Hablar con él y animarle a comunicarlo de inmediato juntos, ofreciéndole apoyo, y comunicarlo ella si él no lo hace', 'Corregir ella el informe en secreto'],
      answer: 2,
      explain: 'El cliente no puede quedar desprotegido seis meses. Se puede ser leal a la persona sin encubrir el error.' },
    { type: 'num', q: 'Si el cliente tiene un 3 % de probabilidad mensual de sufrir un siniestro no cubierto, ¿cuál es aproximadamente la probabilidad acumulada en 6 meses? (Usa 6 × 3 % como aproximación; responde en %.)', answer: 18, tol: 0.5, unit: '%',
      explain: '6 × 3 % ≈ 18 % (el cálculo exacto da algo menos, 16,7 %). Esperar seis meses expone al cliente a un riesgo serio.' },
    { type: 'open', q: 'Describe un dilema de “correcto contra correcto” que hayas vivido. Aplica el método de seis pasos y las tres pruebas rápidas.',
      guide: 'los hechos, los afectados, las opciones (incluidas las creativas), el análisis con los marcos, la decisión, cómo la ejecutarías y el resultado de las pruebas del periódico, del espejo y del mentor.' }
  ],
  resumen: [
    'Los dilemas difíciles enfrentan el bien con el bien: verdad y lealtad, individuo y comunidad, corto y largo plazo, justicia y compasión.',
    'Un método en seis pasos ayuda a resolverlos.',
    'Las pruebas del periódico, del espejo y del mentor sirven como control rápido.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 14,
  concept: `
<p>La mayoría de los escándalos empresariales no los protagonizan villanos, sino personas normales que, poco a poco, hacen cosas que nunca habrían imaginado. La <strong>ética conductual</strong> estudia por qué.</p>
<h3>La fuerza de la situación</h3>
<p>En el experimento del “buen samaritano” de John Darley y Daniel Batson (1973), estudiantes de un seminario de teología debían ir a otro edificio a dar una charla, algunos precisamente sobre la parábola del buen samaritano. Por el camino encontraban a un hombre caído que pedía ayuda. De los que iban sin prisa, ayudó alrededor del <strong>63 %</strong>; de los que iban con mucha prisa, solo alrededor del <strong>10 %</strong>. La presión del tiempo pesaba más que los valores.</p>
<h3>Ética limitada</h3>
<p>Max Bazerman y Ann Tenbrunsel, en <em>Blind Spots</em> (2011), describen mecanismos que nos impiden ver la dimensión ética de una decisión:</p>
<ul>
<li><strong>Desvanecimiento ético:</strong> la decisión se enmarca como “de negocio” o “técnica” y la dimensión moral desaparece.</li>
<li><strong>Pendiente resbaladiza:</strong> Francesca Gino y Max Bazerman (2009) mostraron que aceptamos más fácilmente faltas que crecen poco a poco que una falta grande de golpe.</li>
<li><strong>Racionalizaciones:</strong> “todos lo hacen”, “nadie sale perjudicado”, “me lo merezco”, “es temporal”.</li>
<li><strong>Presión de objetivos:</strong> metas muy exigentes aumentan las conductas deshonestas para alcanzarlas.</li>
</ul>
<h3>Qué hacer</h3>
<ul>
<li>Nombrar la dimensión ética de las decisiones.</li>
<li>Detectar las primeras faltas pequeñas y corregirlas pronto.</li>
<li>Revisar los objetivos y los incentivos que empujan a hacer trampas.</li>
<li>Decidir de antemano las líneas rojas, antes de la presión.</li>
</ul>
<div class="key">Las personas buenas hacen cosas malas bajo presión, de forma gradual y con buenas excusas. Hay que diseñar las situaciones, no solo confiar en las intenciones.</div>`,
  caso: {
    titulo: 'Concesionarios Ulla: el cierre de mes',
    situacion: `<p>Una red de concesionarios ha fijado objetivos de ventas muy altos. Algunos vendedores empezaron registrando como vendidos coches reservados el último día del mes. Ahora algunos registran ventas que luego se anulan, y un jefe de zona lo tolera “porque todos lo hacen”.</p>`,
    dilema: `<p>Los resultados de la red son los mejores de su historia. El director comercial cree que se trata de “unos pocos casos aislados”.</p>`,
    pregunta: '¿Qué harías tú como director general?'
  },
  ex: [
    { type: 'num', q: 'En el experimento del buen samaritano, si 30 estudiantes iban sin prisa y ayudó el 63 %, ¿cuántos ayudaron aproximadamente? (Redondea al entero.)', answer: 19, tol: 0.6,
      explain: '30 × 0,63 ≈ 19. Con mucha prisa, solo habrían ayudado unos 3 de cada 30.' },
    { type: 'mcq', q: '¿Qué es el desvanecimiento ético?',
      options: ['La pérdida gradual de los valores con la edad', 'Que la dimensión moral de una decisión desaparece al enmarcarla como técnica o de negocio', 'Olvidar el código ético', 'El cese de un directivo por conducta inmoral'],
      answer: 1,
      explain: 'Si se ve como “una decisión de negocio”, la pregunta ética ni siquiera se plantea.' },
    { type: 'tf', q: 'Según Gino y Bazerman, aceptamos más fácilmente faltas que crecen poco a poco que una falta grande de golpe.', answer: true,
      explain: 'Es el efecto de la pendiente resbaladiza.' },
    { type: 'match', q: 'Empareja cada racionalización con su forma típica.',
      pairs: [['Difusión', '“Todos lo hacen”'], ['Negación del daño', '“Nadie sale perjudicado”'], ['Compensación', '“Me lo merezco por lo que trabajo”']],
      explain: 'Reconocer las racionalizaciones ayuda a detenerse a tiempo.' },
    { type: 'mcq', q: '¿Qué conclusión práctica se deriva del experimento del buen samaritano?',
      options: ['Que los valores no importan', 'Que la presión de la situación puede pesar más que los valores, y por eso hay que diseñar situaciones que no empujen a actuar mal', 'Que los estudiantes de teología son poco solidarios', 'Que no hay que tener prisa nunca'],
      answer: 1,
      explain: 'Los valores son necesarios, pero el contexto también decide.' },
    { type: 'mcq', q: 'En Concesionarios Ulla, ¿qué es lo más eficaz?',
      options: ['Felicitar a la red por los resultados', 'Investigar, corregir los registros, revisar los objetivos e incentivos que empujan a la trampa y dejar claro que la tolerancia termina', 'Despedir solo a los vendedores', 'Subir aún más los objetivos'],
      answer: 1,
      explain: 'Es una pendiente resbaladiza alimentada por los objetivos. Hay que actuar sobre las personas y sobre el sistema.' },
    { type: 'open', q: '¿Qué situaciones de tu organización empujan a personas buenas a hacer cosas que no deberían? ¿Cómo las rediseñarías?',
      guide: 'objetivos, plazos, incentivos o presiones concretas, las racionalizaciones que se oyen, las pequeñas faltas que se toleran y los cambios que harías.' }
  ],
  resumen: [
    'La presión situacional puede pesar más que los valores.',
    'El desvanecimiento ético, la pendiente resbaladiza y las racionalizaciones explican muchas faltas.',
    'Hay que diseñar situaciones e incentivos que no empujen a actuar mal.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 13,
  concept: `
<p>Si la conducta depende en buena parte del contexto, la integridad no puede dejarse solo a la conciencia de cada persona: hay que <strong>diseñar sistemas</strong> que la favorezcan.</p>
<h3>Cumplimiento frente a integridad</h3>
<p>Lynn Sharp Paine, de Harvard, distinguió en 1994 dos estrategias:</p>
<ul>
<li><strong>Estrategia de cumplimiento:</strong> se centra en evitar conductas ilegales mediante reglas, controles y sanciones. Es necesaria, pero por sí sola transmite que lo importante es no ser descubierto.</li>
<li><strong>Estrategia de integridad:</strong> se basa en valores compartidos, en el ejemplo de los directivos y en la responsabilidad personal. Busca que las personas quieran hacer lo correcto.</li>
</ul>
<h3>Elementos de un sistema de integridad</h3>
<ul>
<li><strong>El ejemplo de arriba</strong> y, sobre todo, <strong>el de en medio</strong>: los empleados se fijan en lo que hace su jefe directo.</li>
<li>Un <strong>código ético</strong> breve, claro y con ejemplos, que se use para decidir.</li>
<li>Una cultura en la que se pueda <strong>hablar</strong> sin miedo a represalias.</li>
<li><strong>Coherencia</strong> entre los valores declarados y lo que se premia, se asciende y se sanciona.</li>
<li><strong>Formación con dilemas reales</strong>, no solo con normas.</li>
</ul>
<div class="example">En 1943, Robert Wood Johnson redactó el Credo de Johnson &amp; Johnson, que ordena las responsabilidades de la empresa: primero los pacientes, médicos y clientes; después los empleados; después las comunidades; y por último los accionistas. En la crisis del Tylenol de 1982, los directivos dijeron que el Credo les había guiado al decidir retirar el producto.</div>
<div class="key">La integridad necesita reglas, pero se sostiene en valores vividos, en el ejemplo de los jefes y en la coherencia de lo que se premia.</div>`,
  caso: {
    titulo: 'Distribuciones Arlanza: el código en el cajón',
    situacion: `<p>Una distribuidora tiene un código ético de 40 páginas que nadie ha leído. El año pasado se ascendió a un director de ventas con excelentes resultados pese a varias quejas por presionar a su equipo para inflar pedidos.</p>`,
    dilema: `<p>La dirección quiere relanzar el código con una campaña interna. Un consejero opina que, mientras ese ascenso siga sin explicación, la campaña no servirá de nada.</p>`,
    pregunta: '¿Qué harías tú para construir integridad de verdad?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada estrategia de Paine con su enfoque.',
      pairs: [['Cumplimiento', 'Reglas, controles y sanciones para evitar conductas ilegales'], ['Integridad', 'Valores compartidos, ejemplo y responsabilidad personal'], ['Combinación de ambas', 'Reglas claras sostenidas por valores vividos']],
      explain: 'El cumplimiento es necesario; la integridad lo hace eficaz.' },
    { type: 'tf', q: 'Según la investigación, los empleados se fijan sobre todo en la conducta de su jefe directo, más que en los mensajes de la alta dirección.', answer: true,
      explain: 'Por eso importa tanto “el tono de en medio”.' },
    { type: 'order', q: 'Ordena las prioridades del Credo de Johnson & Johnson, de la primera a la última.',
      items: ['Pacientes, médicos y clientes', 'Empleados', 'Comunidades', 'Accionistas'],
      explain: 'El Credo sostiene que, si se atiende bien a los demás, los accionistas obtendrán una rentabilidad justa.' },
    { type: 'mcq', q: '¿Qué destruye más la credibilidad de un código ético?',
      options: ['Que sea breve', 'Que la empresa premie o ascienda a personas que actúan en contra de él', 'Que incluya ejemplos', 'Que se forme con dilemas'],
      answer: 1,
      explain: 'Las personas aprenden de lo que se premia, no de lo que se escribe.' },
    { type: 'num', q: 'Una encuesta interna indica que el 30 % de los 500 empleados ha visto conductas indebidas y que solo un tercio de ellos las comunicó. ¿Cuántos empleados las comunicaron?', answer: 50, tol: 0.5,
      explain: '500 × 30 % = 150 las vieron; 150 / 3 = 50 las comunicaron. Los otros 100 callaron: hay un problema de confianza para hablar.' },
    { type: 'mcq', q: 'En Distribuciones Arlanza, ¿qué medida es prioritaria?',
      options: ['Lanzar la campaña de comunicación', 'Revisar el caso del director de ventas, actuar de forma coherente, reescribir un código breve con dilemas reales y ligar las evaluaciones y ascensos a cómo se consiguen los resultados', 'Alargar el código', 'Contratar a un consultor de imagen'],
      answer: 1,
      explain: 'Sin coherencia entre lo que se predica y lo que se premia, ningún código funciona.' },
    { type: 'open', q: '¿Qué valores declara tu organización? ¿Qué valores premia en realidad? ¿Dónde está la mayor distancia?',
      guide: 'los valores declarados, ejemplos de lo que se premia, asciende o tolera, la distancia entre ambos y tres medidas para reducirla.' }
  ],
  resumen: [
    'Paine distingue entre la estrategia de cumplimiento y la de integridad.',
    'El ejemplo de los jefes directos y la coherencia de los premios pesan más que los códigos.',
    'Un buen sistema combina reglas claras con valores vividos.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 14,
  concept: `
<p>La corrupción distorsiona la competencia, encarece los servicios públicos y destruye la confianza. Para la empresa supone además riesgos penales, multas y exclusión de contratos.</p>
<h3>El marco legal</h3>
<ul>
<li><strong>Foreign Corrupt Practices Act</strong> (Estados Unidos, 1977): prohíbe sobornar a funcionarios extranjeros. Se aplica a muchas empresas no estadounidenses que cotizan o operan en Estados Unidos.</li>
<li><strong>Convenio de la OCDE contra el soborno</strong> (1997): obliga a los países firmantes, entre ellos España, a castigar el soborno de funcionarios extranjeros.</li>
<li><strong>UK Bribery Act</strong> (Reino Unido, 2010): castiga también el soborno entre empresas privadas y crea el delito de <strong>no prevenir el soborno</strong>, del que la empresa solo se libera si tenía procedimientos adecuados.</li>
<li>En España, el Código Penal castiga el cohecho, la corrupción en los negocios y la corrupción en las transacciones internacionales, con responsabilidad de la persona jurídica.</li>
</ul>
<h3>Zonas grises</h3>
<ul>
<li><strong>Pagos de facilitación:</strong> pequeños pagos para agilizar trámites rutinarios. La ley estadounidense los admite con condiciones; la británica y la española, no.</li>
<li><strong>Regalos y hospitalidad:</strong> aceptables si son modestos, transparentes y no buscan influir en una decisión.</li>
<li><strong>Intermediarios:</strong> la mayoría de los casos de soborno internacional pasan por agentes o consultores. Hay que conocerlos (diligencia debida), justificar sus honorarios y controlar sus pagos.</li>
</ul>
<h3>Señales de alerta</h3>
<p>Comisiones muy superiores a las de mercado, pagos a terceros o a paraísos fiscales, intermediarios recomendados por el funcionario y resistencia a explicar los servicios prestados.</p>
<div class="example">En 2016, la constructora brasileña Odebrecht admitió ante autoridades de Estados Unidos, Brasil y Suiza haber pagado unos 788 millones de dólares en sobornos en doce países de América Latina y África, a través de un departamento creado específicamente para ello. El caso provocó investigaciones a presidentes y ministros en varios países.</div>
<div class="key">La corrupción se previene con reglas claras, control de intermediarios y la disposición a perder un contrato antes que pagar un soborno.</div>`,
  caso: {
    titulo: 'Equipos Médicos Jalón: la licitación del hospital',
    situacion: `<p>Una empresa de equipos médicos participa en una licitación de un hospital público en otro país. Un funcionario sugiere que la oferta tendría “más posibilidades” si la empresa invita a la comisión evaluadora a un congreso en una ciudad turística, con todos los gastos pagados para ellos y sus parejas.</p>`,
    dilema: `<p>El director regional dice que es una práctica habitual en el sector y que el congreso tiene contenido científico real. El contrato supondría el 15 % de las ventas del año.</p>`,
    pregunta: '¿Qué harías tú como responsable de cumplimiento?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada norma con su rasgo distintivo.',
      pairs: [['FCPA (1977)', 'Prohíbe sobornar a funcionarios extranjeros y admite algunos pagos de facilitación'], ['UK Bribery Act (2010)', 'Castiga a la empresa por no prevenir el soborno'], ['Convenio de la OCDE (1997)', 'Obliga a los países firmantes a castigar el soborno internacional']],
      explain: 'Son las tres grandes referencias internacionales contra el soborno.' },
    { type: 'tf', q: 'La ley británica y la española admiten los pagos de facilitación de pequeña cuantía.', answer: false,
      explain: 'Solo la ley estadounidense los admite, con condiciones. Las políticas de muchas empresas los prohíben en todo el mundo.' },
    { type: 'mcq', q: '¿Por qué los intermediarios son el principal riesgo de soborno internacional?',
      options: ['Porque cobran poco', 'Porque la mayoría de los sobornos pasan por agentes o consultores que ocultan el destino de los pagos', 'Porque no hablan el idioma', 'Porque son funcionarios'],
      answer: 1,
      explain: 'Por eso hay que conocerlos, justificar sus honorarios y controlar sus pagos.' },
    { type: 'num', q: 'Odebrecht admitió unos 788 millones de dólares en sobornos en doce países. ¿Cuál es el promedio por país, en millones? (Redondea al entero.)', answer: 66, tol: 0.6, unit: 'M$',
      explain: '788 / 12 ≈ 66 millones de dólares por país.' },
    { type: 'mcq', q: '¿Cuál de estas es una señal de alerta de soborno?',
      options: ['Un intermediario con contrato detallado y honorarios de mercado', 'Una comisión muy superior a la de mercado pagada a una sociedad en un paraíso fiscal', 'Un regalo de empresa de escaso valor', 'Una factura con el detalle de los servicios'],
      answer: 1,
      explain: 'Las comisiones desproporcionadas y los pagos a terceros opacos son las alertas más típicas.' },
    { type: 'mcq', q: 'En Equipos Médicos Jalón, ¿qué es lo correcto?',
      options: ['Pagar el viaje porque el congreso es real', 'Rechazar la invitación a la comisión evaluadora y a sus parejas durante la licitación, documentar la propuesta del funcionario y valorar si comunicarla', 'Pagar solo a los evaluadores, sin parejas', 'Pagarlo a través del distribuidor local'],
      answer: 1,
      explain: 'Una invitación así a quien decide una licitación busca influir en la decisión: es un riesgo claro de cohecho.' },
    { type: 'open', q: '¿Qué zonas grises de corrupción existen en tu sector o en los países donde opera tu empresa? ¿Cómo las gestionarías?',
      guide: 'regalos, hospitalidad, intermediarios, pagos de facilitación, donaciones o patrocinios, las señales de alerta y las reglas concretas que aplicarías.' }
  ],
  resumen: [
    'La FCPA, el Convenio de la OCDE, la UK Bribery Act y el Código Penal español castigan el soborno.',
    'Los intermediarios, los regalos y los pagos de facilitación son las principales zonas grises.',
    'Hay que estar dispuesto a perder un contrato antes que pagar un soborno.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 14,
  concept: `
<p>La relación con el cliente plantea dilemas éticos nuevos, sobre todo con los datos y la tecnología.</p>
<h3>Ética en marketing</h3>
<ul>
<li><strong>Veracidad:</strong> no prometer lo que el producto no da ni ocultar información relevante.</li>
<li><strong>Clientes vulnerables:</strong> niños, personas mayores o en situación de dificultad económica merecen especial cuidado.</li>
<li><strong>Patrones oscuros</strong> (<em>dark patterns</em>): diseños de páginas web o aplicaciones que empujan al usuario a decisiones que no tomaría con información clara, como suscripciones difíciles de cancelar o casillas premarcadas.</li>
</ul>
<h3>Datos y privacidad</h3>
<p>El <strong>Reglamento General de Protección de Datos</strong> (RGPD), aplicable desde 2018, exige una base legal para tratar datos, informar con claridad, recoger solo los datos necesarios y respetar los derechos de las personas. Las multas pueden llegar a <strong>20 millones de euros o el 4 % de la facturación mundial anual</strong>, la cifra que sea mayor.</p>
<p>Pero lo legal no agota lo ético. Una pregunta útil es si el cliente se sorprendería, o se sentiría traicionado, si supiera qué se hace con sus datos.</p>
<div class="example">En 2018 se supo que la consultora Cambridge Analytica había obtenido datos de hasta 87 millones de usuarios de Facebook a través de una aplicación de test de personalidad, y que los había usado con fines de propaganda política. En 2023, la autoridad irlandesa de protección de datos impuso a Meta una multa de 1.200 millones de euros por transferir datos de usuarios europeos a Estados Unidos sin garantías suficientes.</div>
<div class="key">Trata los datos de tus clientes como te gustaría que trataran los tuyos: con transparencia, solo para lo necesario y sin sorpresas.</div>`,
  caso: {
    titulo: 'Supermercados Valira: el algoritmo que sabe demasiado',
    situacion: `<p>El equipo de datos de una cadena de supermercados ha desarrollado un modelo que detecta, por los cambios en la cesta de la compra, clientes que probablemente atraviesan un divorcio, una enfermedad o problemas económicos. Marketing quiere enviarles ofertas personalizadas.</p>`,
    dilema: `<p>Los clientes aceptaron en su día una política de privacidad genérica. El equipo jurídico cree que el uso podría ser legal; el responsable de protección de datos tiene dudas.</p>`,
    pregunta: '¿Qué harías tú como director general?'
  },
  ex: [
    { type: 'num', q: 'Una empresa factura 2.000 millones de euros al año en todo el mundo. ¿Cuál es la multa máxima que podría imponerle el RGPD, en millones?', answer: 80, tol: 0.1, unit: 'M€',
      explain: 'El 4 % de 2.000 millones son 80 millones, mayor que 20 millones, así que se aplica esa cifra.' },
    { type: 'mcq', q: '¿Qué es un patrón oscuro (dark pattern)?',
      options: ['Un diseño web en modo oscuro', 'Un diseño que empuja al usuario a decisiones que no tomaría con información clara', 'Un fallo de seguridad', 'Una campaña de publicidad nocturna'],
      answer: 1,
      explain: 'Suscripciones difíciles de cancelar o casillas premarcadas son ejemplos típicos.' },
    { type: 'tf', q: 'Si un uso de datos es legal, es necesariamente ético.', answer: false,
      explain: 'La ley marca un mínimo. La pregunta ética es si el cliente se sentiría respetado o traicionado.' },
    { type: 'match', q: 'Empareja cada principio del RGPD con su significado.',
      pairs: [['Minimización', 'Recoger solo los datos necesarios'], ['Transparencia', 'Informar con claridad de qué se hace con los datos'], ['Limitación de la finalidad', 'Usar los datos solo para los fines informados']],
      explain: 'Son principios básicos del tratamiento de datos personales.' },
    { type: 'mcq', q: '¿Qué mostró el caso Cambridge Analytica?',
      options: ['Que las redes sociales protegen bien los datos', 'Que los datos obtenidos con un fin aparentemente inocente pueden usarse para fines que los usuarios nunca habrían aceptado', 'Que las aplicaciones de test son ilegales', 'Que la propaganda política no usa datos'],
      answer: 1,
      explain: 'Hasta 87 millones de usuarios vieron usados sus datos sin un consentimiento real para ese fin.' },
    { type: 'mcq', q: 'En Supermercados Valira, ¿qué decisión es más coherente?',
      options: ['Usar el modelo: la política de privacidad lo cubre', 'No usar el modelo para detectar situaciones personales sensibles sin un consentimiento claro y específico, y revisar con el responsable de protección de datos qué usos son aceptables', 'Vender los datos a terceros', 'Usarlo solo con los clientes con problemas económicos'],
      answer: 1,
      explain: 'Inferir situaciones personales sensibles sorprendería y molestaría a muchos clientes, y puede vulnerar el RGPD.' },
    { type: 'open', q: '¿Qué datos de clientes usa tu empresa? ¿Hay algún uso que sorprendería o molestaría a los clientes si lo conocieran?',
      guide: 'los datos que se recogen, para qué se usan, qué se informa al cliente, qué usos podrían sorprenderle y qué cambiarías.' }
  ],
  resumen: [
    'La ética en marketing exige veracidad, cuidado de los vulnerables y evitar patrones oscuros.',
    'El RGPD exige base legal, transparencia y minimización, con multas de hasta el 4 % de la facturación.',
    'Pregúntate si el cliente se sentiría traicionado si supiera qué haces con sus datos.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 13,
  concept: `
<p>La <strong>responsabilidad social corporativa</strong> (RSC) es la responsabilidad de la empresa por sus efectos en la sociedad y el medio ambiente. No todas las iniciativas que se presentan como RSC lo son de verdad.</p>
<h3>La pirámide de Carroll</h3>
<p>Archie Carroll (1991) describió cuatro niveles de responsabilidad, de la base a la cima:</p>
<ol>
<li><strong>Económica:</strong> ser rentable, producir bienes y servicios que la sociedad necesita.</li>
<li><strong>Legal:</strong> cumplir la ley.</li>
<li><strong>Ética:</strong> hacer lo correcto, justo y equitativo, aunque la ley no lo exija.</li>
<li><strong>Filantrópica:</strong> contribuir a la comunidad, de forma voluntaria.</li>
</ol>
<h3>RSC reactiva y estratégica</h3>
<p>Michael Porter y Mark Kramer (2006) distinguieron entre una <strong>RSC reactiva</strong>, que responde a presiones y mitiga daños, y una <strong>RSC estratégica</strong>, que elige pocos temas sociales muy ligados al negocio, donde la empresa puede generar un impacto real y a la vez reforzar su competitividad.</p>
<h3>Lo que no es RSC</h3>
<ul>
<li><strong>Filantropía desconectada:</strong> donaciones sin relación con el negocio, que se recortan en cuanto hay crisis.</li>
<li><strong>Greenwashing y socialwashing:</strong> comunicar más compromiso del que existe.</li>
<li><strong>Compensar daños con donaciones:</strong> una donación no corrige un impacto negativo del negocio.</li>
</ul>
<div class="example">Una empresa que paga mal a sus proveedores y patrocina a la vez un gran evento solidario invierte la pirámide de Carroll: presume en la cima mientras falla en la base ética. Por eso los analistas de sostenibilidad miran primero la cadena de valor y después la filantropía.</div>
<div class="key">La RSC empieza en el negocio, no en las donaciones. Lo estratégico es elegir pocos temas ligados a la actividad donde se puede tener un impacto real.</div>`,
  caso: {
    titulo: 'Bebidas Esgueva: la fundación y el agua',
    situacion: `<p>Una empresa de bebidas dedica un millón de euros al año a una fundación que patrocina actividades culturales. Al mismo tiempo, sus plantas consumen mucha agua en zonas con sequía, y los vecinos han empezado a protestar.</p>`,
    dilema: `<p>El departamento de comunicación propone aumentar el presupuesto de la fundación y hacer una campaña sobre su compromiso social. El director de operaciones propone invertir en reducir el consumo de agua.</p>`,
    pregunta: '¿Qué harías tú?'
  },
  ex: [
    { type: 'order', q: 'Ordena los niveles de la pirámide de Carroll, de la base a la cima.',
      items: ['Responsabilidad económica', 'Responsabilidad legal', 'Responsabilidad ética', 'Responsabilidad filantrópica'],
      explain: 'La filantropía es la cima, pero no compensa fallar en los niveles inferiores.' },
    { type: 'mcq', q: '¿Qué caracteriza a la RSC estratégica de Porter y Kramer?',
      options: ['Donar a muchas causas distintas', 'Elegir pocos temas sociales muy ligados al negocio donde la empresa puede tener un impacto real', 'Responder a cada crítica de los medios', 'Delegar la RSC en una fundación'],
      answer: 1,
      explain: 'Concentrar el esfuerzo donde la empresa sabe y puede hacer más.' },
    { type: 'tf', q: 'Una donación generosa compensa un impacto negativo del negocio principal.', answer: false,
      explain: 'Hay que corregir el impacto en el negocio. La donación no lo elimina.' },
    { type: 'match', q: 'Clasifica cada iniciativa.',
      pairs: [['Patrocinar un festival sin relación con el negocio', 'Filantropía desconectada'], ['Reducir el consumo de agua en plantas en zonas con sequía', 'RSC estratégica'], ['Campaña que exagera el compromiso ambiental', 'Greenwashing']],
      explain: 'La RSC real se nota en la cadena de valor.' },
    { type: 'num', q: 'Una planta consume 2 millones de metros cúbicos de agua al año. Una inversión reduciría el consumo un 35 %. ¿Cuántos miles de metros cúbicos ahorraría al año?', answer: 700, tol: 1, unit: 'miles de m³',
      explain: '2.000 × 35 % = 700 miles de metros cúbicos al año.' },
    { type: 'mcq', q: 'En Bebidas Esgueva, ¿qué decisión es más coherente?',
      options: ['Hacer la campaña y aumentar el presupuesto de la fundación', 'Invertir en reducir el consumo de agua, dialogar con los vecinos y reorientar parte de la fundación a proyectos de agua en las zonas afectadas', 'No hacer nada', 'Trasladar las plantas sin avisar'],
      answer: 1,
      explain: 'Corrige el impacto del negocio y alinea la acción social con él.' },
    { type: 'open', q: '¿Cuál es el principal impacto social o ambiental del negocio de tu empresa? ¿Su RSC se ocupa de ese impacto o de otros temas?',
      guide: 'el impacto más relevante, las iniciativas de RSC actuales, si están conectadas con el negocio y qué cambio estratégico propondrías.' }
  ],
  resumen: [
    'La pirámide de Carroll tiene cuatro niveles: económico, legal, ético y filantrópico.',
    'La RSC estratégica elige pocos temas ligados al negocio.',
    'La filantropía desconectada y el greenwashing no son RSC real.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 14,
  concept: `
<p>En 2011, Michael Porter y Mark Kramer publicaron en <em>Harvard Business Review</em> el artículo “Creating Shared Value”. Proponían que la empresa puede crear valor económico <strong>creando a la vez valor para la sociedad</strong>, al resolver problemas sociales con un modelo de negocio rentable.</p>
<h3>Tres formas de crear valor compartido</h3>
<ol>
<li><strong>Repensar productos y mercados:</strong> atender necesidades sociales no cubiertas, como alimentos más sanos, productos financieros para personas sin acceso a la banca o soluciones de eficiencia energética.</li>
<li><strong>Redefinir la productividad de la cadena de valor:</strong> reducir el consumo de energía y agua, mejorar las condiciones de los proveedores o la salud de los empleados, lo que también reduce costes.</li>
<li><strong>Desarrollar clústeres locales:</strong> fortalecer proveedores, formación e infraestructuras en las regiones donde opera la empresa.</li>
</ol>
<div class="example">Nestlé es el ejemplo que usaban Porter y Kramer. Con su programa AAA para el café de Nespresso, la empresa forma a pequeños agricultores, les paga primas por calidad y sostenibilidad y obtiene a cambio un suministro estable de café de alta calidad.</div>
<h3>Las críticas</h3>
<p>Andrew Crane y otros autores (2014) señalaron varios problemas:</p>
<ul>
<li>No es tan original: retoma ideas de la RSC estratégica y de la teoría de los stakeholders.</li>
<li><strong>Ignora las tensiones</strong>: muchas decisiones no benefician a la vez a la empresa y a la sociedad, y hay que elegir.</li>
<li>Es ingenuo sobre el <strong>cumplimiento</strong>: da por supuesto que las empresas ya cumplen la ley y las normas éticas básicas.</li>
<li>Se basa en una visión limitada del papel de la empresa en la sociedad.</li>
</ul>
<div class="key">El valor compartido es una herramienta poderosa cuando hay coincidencia entre negocio y sociedad, pero no sustituye a la ética cuando esos intereses chocan.</div>`,
  caso: {
    titulo: 'Lácteos Caldo: el precio de la leche',
    situacion: `<p>Una empresa láctea compra leche a 600 ganaderos pequeños. El precio que les paga apenas cubre sus costes y muchos están abandonando la actividad. La empresa empieza a tener problemas de suministro y de calidad.</p>`,
    dilema: `<p>El director de compras quiere importar leche más barata. La directora de sostenibilidad propone un programa con los ganaderos: formación, primas por calidad, contratos a largo plazo y una marca que destaque el origen local.</p>`,
    pregunta: '¿Qué harías tú? ¿Hay aquí una oportunidad de valor compartido?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada forma de crear valor compartido con un ejemplo.',
      pairs: [['Repensar productos y mercados', 'Microcréditos para personas sin acceso a la banca'], ['Redefinir la productividad de la cadena de valor', 'Reducir el consumo de agua y energía de las plantas'], ['Desarrollar clústeres locales', 'Formar a proveedores de la región']],
      explain: 'Son las tres vías de Porter y Kramer.' },
    { type: 'tf', q: 'Según Porter y Kramer, crear valor compartido significa redistribuir el valor que la empresa ya genera mediante donaciones.', answer: false,
      explain: 'Se trata de crear valor nuevo resolviendo problemas sociales con un modelo de negocio rentable.' },
    { type: 'mcq', q: '¿Cuál es una de las principales críticas de Crane y otros autores al valor compartido?',
      options: ['Que es demasiado radical', 'Que ignora las tensiones entre los intereses de la empresa y los de la sociedad', 'Que prohíbe los beneficios', 'Que solo sirve para empresas públicas'],
      answer: 1,
      explain: 'No todas las decisiones benefician a la vez a ambos; a veces hay que elegir.' },
    { type: 'mcq', q: '¿Qué consigue Nestlé con el programa AAA de Nespresso?',
      options: ['Pagar menos a los agricultores', 'Un suministro estable de café de calidad mientras mejora los ingresos y las prácticas de pequeños agricultores', 'Dejar de comprar café', 'Producir el café en sus propias fincas'],
      answer: 1,
      explain: 'Es el ejemplo clásico de redefinir la productividad de la cadena de valor.' },
    { type: 'num', q: 'Lácteos Caldo paga una prima de 0,02 € por litro a 600 ganaderos que entregan 400.000 litros al año cada uno. ¿Cuánto cuesta la prima al año, en millones de euros?', answer: 4.8, tol: 0.01, unit: 'M€',
      explain: '600 × 400.000 = 240 millones de litros; × 0,02 € = 4,8 millones de euros.' },
    { type: 'mcq', q: 'En Lácteos Caldo, ¿qué decisión aprovecha mejor la lógica del valor compartido?',
      options: ['Importar leche más barata', 'Lanzar el programa con los ganaderos y la marca de origen local, financiando la prima con un mejor precio y menos problemas de calidad', 'Bajar aún más el precio a los ganaderos', 'Hacer una donación a una asociación agraria'],
      answer: 1,
      explain: 'Asegura el suministro, mejora la calidad y la diferenciación, y sostiene a los ganaderos.' },
    { type: 'open', q: '¿Qué problema social o ambiental relacionado con tu negocio podría convertirse en una oportunidad de valor compartido? ¿Y dónde hay una tensión real que no se resuelve así?',
      guide: 'el problema, cómo podría resolverlo la empresa de forma rentable, a qué vía de Porter y Kramer corresponde, y una tensión donde haya que elegir.' }
  ],
  resumen: [
    'El valor compartido crea valor económico resolviendo problemas sociales.',
    'Tiene tres vías: productos y mercados, cadena de valor y clústeres locales.',
    'Sus críticos señalan que ignora las tensiones y da por supuesto el cumplimiento.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 13,
  concept: `
<p>El <strong>propósito corporativo</strong> responde a la pregunta: ¿por qué existe esta empresa y qué problema resuelve para quién? No es un eslogan, sino una guía para decidir.</p>
<h3>Una definición</h3>
<p>Colin Mayer, de la Universidad de Oxford, propone en <em>Prosperity</em> (2018) que el propósito de una empresa es <strong>producir soluciones rentables a los problemas de las personas y del planeta</strong>, sin beneficiarse de causar problemas.</p>
<h3>¿Mejora los resultados?</h3>
<p>Claudine Gartenberg, Andrea Prat y George Serafeim (2019) analizaron encuestas a cientos de miles de empleados de Estados Unidos. Encontraron que el propósito por sí solo no se asocia con mejores resultados; sí lo hace cuando va acompañado de <strong>claridad</strong> sobre cómo llevarlo a la práctica, sobre todo entre los <strong>mandos intermedios</strong>.</p>
<h3>Un propósito auténtico y operativo</h3>
<ul>
<li>Es <strong>concreto</strong>: dice qué problema resuelve y para quién.</li>
<li>Es <strong>creíble</strong>: se refleja en la historia y en las decisiones de la empresa.</li>
<li><strong>Orienta decisiones</strong>: ayuda a decir que no a negocios rentables pero incoherentes.</li>
<li>Está integrado en la estrategia, los indicadores, los incentivos y el gobierno.</li>
</ul>
<div class="example">En 2020 Danone se convirtió en la primera cotizada francesa en adoptar la figura de “empresa con misión”. Un año después, su consejo destituyó a su presidente y consejero delegado, Emmanuel Faber, impulsor del cambio, tras la presión de inversores por los malos resultados. En 2022, Yvon Chouinard transfirió la propiedad de Patagonia a un fideicomiso y a una organización sin ánimo de lucro, para que los beneficios no reinvertidos se dedicaran a combatir la crisis climática.</div>
<div class="key">Un propósito sirve si es concreto, creíble y guía las decisiones, también las que cuestan dinero, y si los mandos intermedios saben cómo aplicarlo.</div>`,
  caso: {
    titulo: 'Gimnasios Vero: el propósito en la pared',
    situacion: `<p>Una cadena de gimnasios ha aprobado el propósito “Ayudar a las personas a vivir más sanas”. Al mismo tiempo, su principal fuente de beneficio son las cuotas de clientes que se apuntan y no vuelven, y el proceso de baja es deliberadamente complicado.</p>`,
    dilema: `<p>Un estudio interno estima que, si la baja fuera fácil y se acompañara mejor a los nuevos clientes, el beneficio caería un 15 % el primer año, aunque la retención de los clientes activos mejoraría.</p>`,
    pregunta: '¿Qué harías tú para que el propósito no se quede en la pared?'
  },
  ex: [
    { type: 'mcq', q: '¿Cómo define Colin Mayer el propósito de la empresa?',
      options: ['Maximizar el valor para el accionista', 'Producir soluciones rentables a los problemas de las personas y del planeta, sin beneficiarse de causar problemas', 'Crecer lo más rápido posible', 'Cumplir la ley'],
      answer: 1,
      explain: 'Combina la rentabilidad con la contribución a resolver problemas reales.' },
    { type: 'tf', q: 'Según Gartenberg, Prat y Serafeim, el propósito se asocia con mejores resultados cuando va acompañado de claridad sobre cómo aplicarlo, sobre todo entre los mandos intermedios.', answer: true,
      explain: 'El propósito sin claridad operativa no basta.' },
    { type: 'match', q: 'Empareja cada rasgo de un propósito eficaz con su prueba.',
      pairs: [['Concreto', 'Dice qué problema resuelve y para quién'], ['Creíble', 'Se refleja en la historia y las decisiones de la empresa'], ['Operativo', 'Ayuda a rechazar negocios rentables pero incoherentes']],
      explain: 'Un propósito que no orienta decisiones es solo un eslogan.' },
    { type: 'mcq', q: '¿Qué enseña el caso de Danone y Emmanuel Faber?',
      options: ['Que el propósito garantiza buenos resultados', 'Que el propósito no protege a la dirección si los resultados no acompañan: hay que integrarlo con un modelo de negocio rentable', 'Que las empresas con misión son ilegales', 'Que los inversores siempre apoyan el propósito'],
      answer: 1,
      explain: 'Propósito y rentabilidad deben ir juntos; ninguno sustituye al otro.' },
    { type: 'num', q: 'Gimnasios Vero gana 10 millones al año. Si el beneficio cae un 15 % el primer año, ¿cuánto ganaría, en millones?', answer: 8.5, tol: 0.01, unit: 'M€',
      explain: '10 × (1 − 0,15) = 8,5 millones. Es el coste de ser coherente con el propósito a corto plazo.' },
    { type: 'mcq', q: 'En Gimnasios Vero, ¿qué decisión es más coherente?',
      options: ['Mantener el proceso de baja complicado', 'Facilitar la baja, acompañar a los nuevos clientes para que entrenen de verdad y medir el éxito por clientes activos y su salud', 'Cambiar el propósito por otro menos exigente', 'Subir las cuotas'],
      answer: 1,
      explain: 'Un modelo que gana dinero con clientes que no van contradice el propósito. Hay que cambiar el modelo, no el lema.' },
    { type: 'open', q: 'Escribe en una frase el propósito de tu empresa o equipo. ¿Qué decisión reciente lo contradijo y qué decisión futura debería guiar?',
      guide: 'la frase (qué problema resuelve y para quién), una decisión incoherente, una decisión futura difícil y cómo lo trasladarías a indicadores e incentivos.' }
  ],
  resumen: [
    'El propósito explica qué problema resuelve la empresa y para quién.',
    'Mejora los resultados cuando va acompañado de claridad operativa.',
    'Debe orientar decisiones, también las que cuestan dinero.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 14,
  concept: `
<p>La inteligencia artificial y la tecnología digital plantean problemas éticos nuevos: decisiones automatizadas que afectan a personas, sesgos difíciles de ver, opacidad y concentración de poder.</p>
<h3>Riesgos éticos habituales</h3>
<ul>
<li><strong>Sesgos:</strong> los modelos aprenden de datos históricos que pueden reflejar discriminaciones. En 2018 se supo que Amazon había abandonado una herramienta de selección que penalizaba los currículos con la palabra “women's”, porque se había entrenado con contrataciones pasadas, mayoritariamente de hombres.</li>
<li><strong>Opacidad:</strong> es difícil explicar por qué un modelo complejo decide lo que decide.</li>
<li><strong>Privacidad y vigilancia</strong> de clientes y empleados.</li>
<li><strong>Responsabilidad difusa:</strong> cuando decide un algoritmo, nadie parece responsable.</li>
<li><strong>Efectos en el empleo</strong> y en la calidad del trabajo.</li>
</ul>
<h3>El Reglamento europeo de inteligencia artificial</h3>
<p>El Reglamento (UE) 2024/1689 clasifica los sistemas de IA según su <strong>riesgo</strong>:</p>
<ul>
<li><strong>Inaceptable:</strong> prohibidos, como la puntuación social de ciudadanos o la manipulación que explota vulnerabilidades.</li>
<li><strong>Alto:</strong> permitidos con requisitos estrictos (gestión de riesgos, calidad de datos, supervisión humana, transparencia). Incluye, por ejemplo, sistemas de selección de personal o de concesión de créditos.</li>
<li><strong>Limitado:</strong> obligaciones de transparencia, como avisar de que se habla con un chatbot o de que un contenido ha sido generado por IA.</li>
<li><strong>Mínimo:</strong> sin obligaciones específicas, como los filtros de correo no deseado.</li>
</ul>
<p>Las multas por usar prácticas prohibidas pueden llegar a <strong>35 millones de euros o el 7 % de la facturación mundial</strong>.</p>
<h3>Gobernar la tecnología</h3>
<p>Inventario de los sistemas de IA de la empresa, evaluación de riesgos antes de implantarlos, supervisión humana en las decisiones importantes, pruebas de sesgo periódicas, explicaciones comprensibles para los afectados y un responsable claro de cada sistema.</p>
<div class="key">Que una decisión la tome un algoritmo no reduce la responsabilidad de la empresa: la aumenta, porque se repite a gran escala.</div>`,
  caso: {
    titulo: 'Banca Cabe: el modelo de crédito',
    situacion: `<p>Un banco ha implantado un modelo de IA para conceder préstamos personales. Es más rápido y reduce la morosidad un 12 %. Una revisión interna detecta que rechaza a solicitantes de algunos barrios con mucha más frecuencia, incluso con ingresos similares.</p>`,
    dilema: `<p>El equipo de riesgos propone mantener el modelo porque “solo refleja los datos”. El equipo jurídico recuerda que la concesión de créditos es un uso de alto riesgo según el Reglamento europeo.</p>`,
    pregunta: '¿Qué harías tú como director general?'
  },
  ex: [
    { type: 'order', q: 'Ordena los niveles de riesgo del Reglamento europeo de IA, del más grave al menos grave.',
      items: ['Riesgo inaceptable', 'Riesgo alto', 'Riesgo limitado', 'Riesgo mínimo'],
      explain: 'Las obligaciones se gradúan según el riesgo.' },
    { type: 'match', q: 'Empareja cada sistema con su nivel de riesgo.',
      pairs: [['Puntuación social de ciudadanos', 'Inaceptable: prohibido'], ['Selección automática de candidatos a un empleo', 'Alto: requisitos estrictos'], ['Chatbot de atención al cliente', 'Limitado: obligación de transparencia']],
      explain: 'Los filtros de correo no deseado serían un ejemplo de riesgo mínimo.' },
    { type: 'num', q: 'Una empresa factura 1.000 millones de euros. ¿Cuál es la multa máxima por usar una práctica de IA prohibida, en millones?', answer: 70, tol: 0.1, unit: 'M€',
      explain: 'El 7 % de 1.000 millones son 70 millones, mayor que 35 millones.' },
    { type: 'mcq', q: '¿Por qué la herramienta de selección de Amazon penalizaba a las mujeres?',
      options: ['Porque se programó así a propósito', 'Porque aprendió de contrataciones pasadas, mayoritariamente de hombres', 'Porque las mujeres enviaban menos currículos', 'Porque fue un error de un empleado'],
      answer: 1,
      explain: 'Los modelos reproducen los sesgos de los datos con los que se entrenan.' },
    { type: 'tf', q: 'Si una decisión la toma un algoritmo, la responsabilidad de la empresa se reduce.', answer: false,
      explain: 'La empresa sigue siendo responsable, y el impacto de un error se multiplica por la escala.' },
    { type: 'mcq', q: 'En Banca Cabe, ¿qué es lo correcto?',
      options: ['Mantener el modelo porque reduce la morosidad', 'Analizar las causas del sesgo, corregir el modelo o sus variables, establecer supervisión humana en los rechazos y cumplir los requisitos de alto riesgo antes de seguir usándolo', 'Dejar de dar préstamos en esos barrios', 'Ocultar la revisión interna'],
      answer: 1,
      explain: '“Solo refleja los datos” no es una excusa: el modelo puede estar discriminando y la ley exige controles.' },
    { type: 'open', q: '¿Qué sistemas de IA o algoritmos usa tu empresa para decidir sobre personas? ¿Cómo se controla que sean justos y explicables?',
      guide: 'los sistemas, a quién afectan, su nivel de riesgo, los posibles sesgos, la supervisión humana, quién es responsable y qué controles añadirías.' }
  ],
  resumen: [
    'La IA plantea riesgos de sesgo, opacidad, privacidad y responsabilidad difusa.',
    'El Reglamento europeo clasifica los sistemas en riesgo inaceptable, alto, limitado y mínimo.',
    'La empresa sigue siendo responsable de lo que deciden sus algoritmos.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 14,
  concept: `
<p>La última lección del módulo mira al directivo como persona. ¿Se puede ser un buen profesional y, a la vez, un buen padre o madre, amigo, ciudadano? La tradición humanista habla de <strong>unidad de vida</strong>: ser la misma persona, con los mismos valores, en el trabajo, en la familia y en la sociedad.</p>
<h3>El riesgo de la vida fragmentada</h3>
<p>Quien tiene unos valores en casa y otros en la oficina acaba perdiendo los dos. Y quien invierte todo su tiempo en lo que da resultados inmediatos (el trabajo) descuida lo que da frutos a largo plazo (la familia, los amigos, la salud, la vida interior).</p>
<h3>¿Cómo medirás tu vida?</h3>
<p>Clayton Christensen, profesor de Harvard, escribió en 2010 “How Will You Measure Your Life?” en <em>Harvard Business Review</em>. Algunas de sus ideas:</p>
<ul>
<li>Las personas con gran impulso de logro tienden a invertir su tiempo y energía en lo que da resultados visibles y rápidos, como el trabajo, y descuidan lo que los da tarde, como la familia.</li>
<li>Es <strong>más fácil cumplir los principios el 100 % de las veces que el 98 %</strong>: la lógica del “solo esta vez” es la que lleva a cruzar líneas.</li>
<li>La forma de medir una vida no es el dinero ni el cargo, sino las personas a las que has ayudado a crecer.</li>
</ul>
<h3>Algunas prácticas</h3>
<ul>
<li>Definir <strong>prioridades</strong> y reflejarlas en la agenda, no solo en las intenciones.</li>
<li>Fijar <strong>líneas rojas</strong> antes de que llegue la presión.</li>
<li>Cuidar la <strong>salud</strong>, el descanso y la vida interior.</li>
<li>Pedir a alguien de confianza que te diga cuándo te estás desviando.</li>
</ul>
<div class="example">Christensen contaba que, al llegar a Harvard, decidió no trabajar los domingos, por convicciones personales. Le pareció que una única excepción lo cambiaría todo, y mantuvo la regla durante décadas sin que su carrera sufriera por ello.</div>
<div class="key">Ser la misma persona en todos los ámbitos de la vida da coherencia, libertad y fuerza. Tu agenda dice más de tus prioridades que tus intenciones.</div>`,
  caso: {
    titulo: 'Un nuevo puesto en Singapur',
    situacion: `<p>A una directora le ofrecen dirigir la región de Asia desde Singapur: un ascenso importante y el doble de salario. Su pareja tiene un trabajo estable en Madrid y sus dos hijos están en plena adolescencia. Su padre está enfermo.</p>`,
    dilema: `<p>Su jefe le dice que “una oportunidad así no vuelve”. Ella siente que, si la rechaza, se estancará; si la acepta, puede pagar un precio alto en lo personal.</p>`,
    pregunta: '¿Qué harías tú? ¿Cómo tomarías una decisión así?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué significa unidad de vida?',
      options: ['Trabajar todas las horas posibles', 'Ser la misma persona, con los mismos valores, en el trabajo, la familia y la sociedad', 'Separar por completo la vida profesional de la personal', 'Dedicarse solo a la familia'],
      answer: 1,
      explain: 'La coherencia entre los ámbitos de la vida da integridad y libertad.' },
    { type: 'tf', q: 'Según Christensen, es más fácil cumplir los principios el 100 % de las veces que el 98 %.', answer: true,
      explain: 'La lógica del “solo esta vez” es la que lleva a cruzar las líneas.' },
    { type: 'mcq', q: '¿Por qué, según Christensen, las personas con impulso de logro descuidan la familia?',
      options: ['Porque no les importa', 'Porque invierten su tiempo en lo que da resultados visibles y rápidos, y la familia los da a largo plazo', 'Porque no tienen tiempo libre', 'Porque la empresa se lo exige'],
      answer: 1,
      explain: 'La diferencia en el ritmo de los resultados sesga la asignación del tiempo.' },
    { type: 'num', q: 'Una semana tiene 168 horas. Si duermes 49, trabajas 60 y dedicas 14 a desplazamientos y tareas básicas, ¿cuántas horas quedan para la familia, los amigos, la salud y la vida interior?', answer: 45, tol: 0.1, unit: 'horas',
      explain: '168 − 49 − 60 − 14 = 45 horas. La pregunta es cómo se usan de verdad.' },
    { type: 'match', q: 'Empareja cada práctica con su objetivo.',
      pairs: [['Fijar líneas rojas por adelantado', 'No ceder bajo presión'], ['Revisar la agenda semanal', 'Comprobar que refleja tus prioridades'], ['Pedir a alguien de confianza que te avise', 'Detectar cuándo te estás desviando']],
      explain: 'Son hábitos sencillos que sostienen la coherencia.' },
    { type: 'mcq', q: 'En el caso de Singapur, ¿qué enfoque es más coherente con la unidad de vida?',
      options: ['Aceptar sin hablarlo, porque la oportunidad no vuelve', 'Rechazar sin pensarlo', 'Decidirlo con su familia, valorar las consecuencias para cada uno, explorar alternativas como aplazar la incorporación o un puesto regional desde Madrid, y decidir según sus prioridades reales', 'Dejar que decida su jefe'],
      answer: 2,
      explain: 'Es una decisión que afecta a varias personas y a todos los ámbitos de su vida. Las opciones creativas suelen existir.' },
    { type: 'open', q: '¿Cómo quieres medir tu vida dentro de veinte años? ¿Qué dice tu agenda actual sobre tus prioridades y qué cambiarías?',
      guide: 'tus prioridades en el trabajo, la familia, la amistad, la salud y la vida interior, cómo se reflejan hoy en tu agenda, una línea roja que quieras fijar y un cambio concreto para la próxima semana.' }
  ],
  resumen: [
    'La unidad de vida es ser la misma persona en todos los ámbitos.',
    'Es más fácil cumplir los principios siempre que casi siempre.',
    'La agenda revela las verdaderas prioridades.'
  ]
}

]);
