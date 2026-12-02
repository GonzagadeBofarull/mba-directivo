/* =========================================================
   MÓDULO 9 — Gobierno corporativo, consejos y stakeholders
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(9, [

/* ---------- 1 ---------- */
{
  minutes: 12,
  concept: `
<p>En una pequeña empresa, el dueño dirige. En una gran sociedad, la <strong>propiedad</strong> está repartida entre muchos accionistas y el <strong>control</strong> lo ejercen directivos profesionales. Adolf Berle y Gardiner Means describieron esta separación en <em>The Modern Corporation and Private Property</em> (1932) y plantearon la pregunta de fondo: ¿cómo se asegura que quienes controlan la empresa actúan en interés de quienes la poseen?</p>
<h3>Una definición</h3>
<p>El Informe Cadbury (Reino Unido, 1992) definió el gobierno corporativo como <strong>el sistema por el que las empresas se dirigen y controlan</strong>. Incluye el reparto de derechos y responsabilidades entre la junta de accionistas, el consejo de administración y la dirección, y las reglas para tomar decisiones y rendir cuentas.</p>
<h3>Por qué importa</h3>
<ul>
<li>Reduce el riesgo de abusos y de fraudes.</li>
<li>Facilita el acceso a capital: los inversores pagan más por empresas bien gobernadas.</li>
<li>Mejora las decisiones estratégicas con supervisión y contraste.</li>
</ul>
<h3>Cómo se regula</h3>
<p>Combina normas obligatorias (en España, la Ley de Sociedades de Capital) con <strong>códigos de buen gobierno</strong> voluntarios que siguen el principio de <strong>“cumplir o explicar”</strong>: la empresa puede no seguir una recomendación, pero debe explicar por qué. En España, el Código de buen gobierno de las sociedades cotizadas de la CNMV (2015, revisado en 2020) cumple esa función. A escala internacional, la referencia son los Principios de Gobierno Corporativo de la OCDE y el G20, revisados en 2023.</p>
<div class="example">El hundimiento de Enron en 2001, con un consejo que aprobó estructuras fuera de balance que ocultaban deuda, llevó a Estados Unidos a aprobar en 2002 la ley Sarbanes-Oxley, que obliga a los directivos a certificar las cuentas y refuerza los comités de auditoría.</div>
<div class="key">El gobierno corporativo responde a una pregunta: cómo se dirige y controla una empresa cuando quien la posee no es quien la dirige.</div>`,
  caso: {
    titulo: 'Talleres Navia: de empresa del fundador a sociedad con inversores',
    situacion: `<p>Una empresa de componentes industriales, dirigida durante treinta años por su fundador, acaba de dar entrada a un fondo de capital riesgo con el 35 % del capital. Hasta ahora no había consejo: el fundador era administrador único.</p>`,
    dilema: `<p>El fondo exige un consejo con reuniones periódicas, información mensual y derecho de veto sobre grandes inversiones. El fundador lo vive como una pérdida de confianza.</p>`,
    pregunta: '¿Qué le dirías tú al fundador? ¿Qué gobierno necesita ahora la empresa?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué problema describieron Berle y Means en 1932?',
      options: ['La falta de financiación de las empresas', 'La separación entre la propiedad y el control en las grandes sociedades', 'El exceso de regulación', 'La concentración del poder en los sindicatos'],
      answer: 1,
      explain: 'Cuando la propiedad está dispersa, el control pasa a los directivos y surge la pregunta de cómo supervisarlos.' },
    { type: 'tf', q: 'El principio de “cumplir o explicar” obliga a seguir todas las recomendaciones de un código de buen gobierno.', answer: false,
      explain: 'Permite no seguir una recomendación siempre que se explique públicamente el motivo.' },
    { type: 'match', q: 'Empareja cada hito con su aportación.',
      pairs: [['Informe Cadbury (1992)', 'Definió el gobierno como el sistema de dirección y control'], ['Ley Sarbanes-Oxley (2002)', 'Respuesta legal a Enron en Estados Unidos'], ['Código de la CNMV', 'Recomendaciones para las cotizadas españolas']],
      explain: 'Son tres referencias básicas del gobierno corporativo.' },
    { type: 'mcq', q: '¿Qué tres órganos se reparten los derechos y responsabilidades en una sociedad anónima?',
      options: ['Clientes, proveedores y empleados', 'Junta de accionistas, consejo de administración y dirección', 'Auditor, regulador y banco', 'Presidente, secretario y tesorero'],
      answer: 1,
      explain: 'La junta elige al consejo, el consejo supervisa y nombra a la dirección, y la dirección gestiona.' },
    { type: 'num', q: 'Un fondo compra el 35 % de una empresa y el fundador conserva el resto. ¿Qué porcentaje mantiene el fundador?', answer: 65, tol: 0.1, unit: '%',
      explain: '100 − 35 = 65 %. Mantiene la mayoría, pero ahora rinde cuentas ante un socio relevante.' },
    { type: 'mcq', q: 'En Talleres Navia, ¿qué argumento es más sólido para convencer al fundador?',
      options: ['Que la ley le obliga a tener un consejo', 'Que un consejo con información y supervisión protege al nuevo socio, mejora las decisiones y prepara la empresa para crecer y para su sucesión', 'Que el fondo manda', 'Que así trabajará menos'],
      answer: 1,
      explain: 'El buen gobierno no es desconfianza: es la estructura que permite crecer con socios.' },
    { type: 'open', q: '¿Quién controla y quién posee la empresa en la que trabajas? ¿Qué mecanismos aseguran que el control se ejerce en interés de los propietarios?',
      guide: 'la estructura de propiedad, quién toma las decisiones, cómo se rinde cuentas (consejo, informes, auditoría) y qué mejorarías.' }
  ],
  resumen: [
    'El gobierno corporativo es el sistema por el que las empresas se dirigen y controlan.',
    'Nace de la separación entre la propiedad y el control.',
    'Combina leyes obligatorias con códigos de “cumplir o explicar”.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 14,
  concept: `
<p>Michael Jensen y William Meckling formalizaron en 1976 la <strong>teoría de la agencia</strong>. Un <strong>principal</strong> (el accionista) encarga una tarea a un <strong>agente</strong> (el directivo) que tiene sus propios intereses y más información. El resultado son los <strong>costes de agencia</strong>:</p>
<ul>
<li><strong>Supervisión:</strong> lo que gasta el principal en vigilar (auditorías, consejo, informes).</li>
<li><strong>Garantía:</strong> lo que gasta el agente en demostrar que es fiable.</li>
<li><strong>Pérdida residual:</strong> el valor que se pierde aun así.</li>
</ul>
<h3>Tres conflictos de agencia</h3>
<ul>
<li><strong>Accionistas frente a directivos:</strong> gastos excesivos en privilegios, construcción de imperios, aversión al riesgo o exceso de riesgo. Jensen (1986) advirtió del riesgo del <strong>flujo de caja libre</strong>: los directivos con mucha caja tienden a invertirla en proyectos que no crean valor en lugar de devolverla.</li>
<li><strong>Mayoritarios frente a minoritarios:</strong> muy frecuente en Europa y en España, donde la propiedad está concentrada. El accionista de control puede extraer valor con operaciones vinculadas.</li>
<li><strong>Accionistas frente a acreedores:</strong> en empresas muy endeudadas, los accionistas pueden preferir proyectos muy arriesgados, porque se quedan con las ganancias y los acreedores soportan buena parte de las pérdidas.</li>
</ul>
<h3>Mecanismos de alineación</h3>
<p>Consejo independiente, retribución ligada al valor, auditoría externa, mercado de control corporativo (la amenaza de una opa), deuda que disciplina el uso de la caja y transparencia.</p>
<div class="example">Si un directivo posee el 5 % de la empresa y gasta un millón en un avión corporativo innecesario, solo soporta 50.000 € de ese coste: el 95 % restante lo pagan los demás accionistas. Esa asimetría es el corazón del problema de agencia.</div>
<div class="key">Cuando quien decide no soporta todo el coste de sus decisiones, hacen falta mecanismos que alineen sus intereses con los del propietario.</div>`,
  caso: {
    titulo: 'Grupo Ercina: la caja que quema',
    situacion: `<p>Una empresa madura de envases genera 80 millones de euros de caja al año y apenas tiene deuda. El consejero delegado propone comprar una empresa de software para “diversificar”, sin experiencia previa en el sector.</p>`,
    dilema: `<p>Los accionistas minoritarios prefieren un dividendo extraordinario o una recompra de acciones. El consejero delegado cobra un bonus ligado al tamaño de la cifra de negocio.</p>`,
    pregunta: '¿Qué harías tú como consejero independiente?'
  },
  ex: [
    { type: 'num', q: 'Un directivo posee el 5 % de la empresa y gasta 1.000.000 € en privilegios innecesarios. ¿Qué parte del coste soporta él, en euros?', answer: 50000, tol: 1, unit: '€',
      explain: '5 % × 1.000.000 = 50.000 €. El 95 % restante lo pagan los demás accionistas.' },
    { type: 'match', q: 'Empareja cada coste de agencia con un ejemplo.',
      pairs: [['Supervisión', 'Pagar una auditoría externa'], ['Garantía', 'El directivo acepta cobrar en acciones bloqueadas'], ['Pérdida residual', 'El valor que se pierde a pesar de todos los controles']],
      explain: 'Son los tres componentes de Jensen y Meckling.' },
    { type: 'mcq', q: '¿Qué conflicto de agencia es más típico en las empresas españolas cotizadas?',
      options: ['Accionistas dispersos frente a directivos', 'Accionista mayoritario frente a minoritarios', 'Clientes frente a proveedores', 'Empleados frente a sindicatos'],
      answer: 1,
      explain: 'Con propiedad concentrada, el riesgo principal es que el accionista de control extraiga valor a costa de los minoritarios.' },
    { type: 'tf', q: 'En una empresa muy endeudada, los accionistas pueden tener incentivos para asumir proyectos demasiado arriesgados.', answer: true,
      explain: 'Si sale bien, ganan ellos; si sale mal, buena parte de la pérdida recae en los acreedores.' },
    { type: 'mcq', q: '¿Qué advirtió Jensen sobre el flujo de caja libre?',
      options: ['Que siempre debe reinvertirse', 'Que los directivos con mucha caja tienden a invertirla en proyectos que no crean valor en lugar de devolverla', 'Que no influye en el valor', 'Que solo afecta a las empresas pequeñas'],
      answer: 1,
      explain: 'Por eso la deuda, los dividendos o las recompras pueden disciplinar a la dirección.' },
    { type: 'mcq', q: 'En Grupo Ercina, ¿qué cambio corrige mejor el problema de agencia?',
      options: ['Aprobar la compra para no contrariar al consejero delegado', 'Exigir que cualquier adquisición supere el coste del capital, estudiar devolver la caja sobrante y ligar el bonus a la rentabilidad sobre el capital, no al tamaño', 'Prohibir todas las inversiones', 'Subir el bonus por tamaño'],
      answer: 1,
      explain: 'El bonus por tamaño premia construir imperios. Hay que alinear incentivos con la creación de valor.' },
    { type: 'open', q: '¿Qué conflicto de agencia ves en tu organización (entre accionistas, directivos, mandos o áreas)? ¿Qué mecanismo lo reduciría?',
      guide: 'quién es el principal, quién el agente, qué intereses divergen, qué información tiene cada uno y qué incentivo o control propondrías.' }
  ],
  resumen: [
    'La teoría de la agencia estudia los conflictos entre quien delega y quien decide.',
    'Hay conflictos entre accionistas y directivos, mayoritarios y minoritarios, y accionistas y acreedores.',
    'Consejo, incentivos, auditoría, deuda y mercado de control alinean intereses.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 13,
  concept: `
<p>No hay un único modelo de gobierno. Cada país ha desarrollado el suyo según su estructura de propiedad, su sistema financiero y su historia.</p>
<h3>Modelo anglosajón</h3>
<p>Estados Unidos y Reino Unido. Propiedad <strong>dispersa</strong> entre muchos inversores, gran peso de los mercados de capitales, consejo <strong>único</strong> con mayoría de consejeros independientes y un activo <strong>mercado de control corporativo</strong> (opas hostiles). El foco está en el valor para el accionista.</p>
<h3>Modelo continental o renano</h3>
<p>Alemania es el ejemplo clásico. Consejo <strong>dual</strong>: un consejo de dirección (<em>Vorstand</em>) que gestiona y un consejo de supervisión (<em>Aufsichtsrat</em>) que lo nombra y vigila. Con la <strong>cogestión</strong> (<em>Mitbestimmung</em>), en las empresas de más de 2.000 empleados la mitad del consejo de supervisión la eligen los trabajadores. Los bancos y las familias tienen participaciones estables.</p>
<h3>Modelo japonés</h3>
<p>Grupos empresariales (<em>keiretsu</em>) con participaciones cruzadas y un <strong>banco principal</strong> que financia y supervisa. Consejos tradicionalmente grandes y formados por directivos internos. Desde el Código de gobierno corporativo de 2015, Japón presiona para aumentar los consejeros independientes y reducir las participaciones cruzadas.</p>
<h3>España</h3>
<p>Consejo único, como en el modelo anglosajón, pero con propiedad <strong>concentrada</strong>, como en el continental: familias, accionistas industriales y, cada vez más, fondos internacionales. Por eso aquí el gobierno se preocupa mucho por la protección del minoritario.</p>
<div class="example">El escándalo de las emisiones de Volkswagen (2015) abrió un debate sobre el modelo alemán: un consejo de supervisión con fuerte peso de la familia, del estado de Baja Sajonia y de los sindicatos, y pocos consejeros realmente independientes.</div>
<div class="key">Cada modelo resuelve problemas distintos. El que importa en cada empresa depende de quién tiene la propiedad.</div>`,
  caso: {
    titulo: 'Maquinaria Iregua: la filial alemana',
    situacion: `<p>Una empresa española compra una empresa alemana de 2.500 empleados. El equipo directivo español quiere integrarla rápido y nombrar a su propio director general.</p>`,
    dilema: `<p>Descubren que el nombramiento depende del consejo de supervisión, donde la mitad de los miembros son representantes de los trabajadores. Algunos directivos españoles proponen “saltarse” ese órgano.</p>`,
    pregunta: '¿Qué harías tú? ¿Cómo gestionarías el gobierno de la filial?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada modelo con un rasgo distintivo.',
      pairs: [['Anglosajón', 'Propiedad dispersa y mercado de control activo'], ['Alemán', 'Consejo dual y cogestión con los trabajadores'], ['Japonés', 'Keiretsu y banco principal']],
      explain: 'Cada modelo refleja una estructura de propiedad y un sistema financiero distintos.' },
    { type: 'mcq', q: '¿Qué órgano gestiona la empresa en el modelo dual alemán?',
      options: ['El Aufsichtsrat', 'El Vorstand', 'La junta de accionistas', 'El comité de empresa'],
      answer: 1,
      explain: 'El Vorstand es el consejo de dirección; el Aufsichtsrat lo nombra y lo supervisa.' },
    { type: 'num', q: 'Una empresa alemana de más de 2.000 empleados tiene un consejo de supervisión de 20 miembros. ¿Cuántos eligen los trabajadores?', answer: 10, tol: 0.1,
      explain: 'Con la cogestión paritaria, la mitad: 10 de 20.' },
    { type: 'tf', q: 'España combina un consejo único con una propiedad mayoritariamente concentrada.', answer: true,
      explain: 'Por eso la protección del accionista minoritario es central en el gobierno español.' },
    { type: 'mcq', q: '¿Qué ha impulsado Japón desde su código de gobierno de 2015?',
      options: ['Más participaciones cruzadas', 'Más consejeros independientes y menos participaciones cruzadas', 'La eliminación de los consejos', 'La cogestión obligatoria'],
      answer: 1,
      explain: 'El objetivo es mejorar la rentabilidad y la atención al accionista.' },
    { type: 'mcq', q: 'En Maquinaria Iregua, ¿qué es lo más sensato?',
      options: ['Saltarse el consejo de supervisión', 'Respetar el sistema alemán, preparar el nombramiento con los representantes de los trabajadores y explicar el plan industrial', 'Cerrar la filial', 'Trasladar la sede a España para evitar la cogestión'],
      answer: 1,
      explain: 'La cogestión es obligatoria. Implicar a los trabajadores suele facilitar la integración.' },
    { type: 'open', q: '¿A qué modelo de gobierno se parece más tu empresa o una que conozcas bien? ¿Qué ventajas y riesgos tiene?',
      guide: 'la estructura de propiedad, el tipo de consejo, quién supervisa a la dirección, qué conflictos son más probables y qué mejorarías.' }
  ],
  resumen: [
    'El modelo anglosajón tiene propiedad dispersa y consejo único con independientes.',
    'El alemán usa consejo dual y cogestión; el japonés, keiretsu y banco principal.',
    'España combina consejo único con propiedad concentrada.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 13,
  concept: `
<p>El consejo de administración es el órgano que <strong>dirige y supervisa</strong> la sociedad en nombre de los accionistas. No gestiona el día a día: lo delega en la dirección, pero conserva la responsabilidad última.</p>
<h3>Tres grandes funciones</h3>
<ul>
<li><strong>Supervisión:</strong> controlar la gestión, la información financiera, los riesgos y el cumplimiento.</li>
<li><strong>Estrategia:</strong> aprobar y cuestionar la estrategia, el presupuesto y las grandes inversiones.</li>
<li><strong>Nombramientos:</strong> nombrar, evaluar, retribuir y, si hace falta, cesar al primer ejecutivo, y asegurar su sucesión.</li>
</ul>
<h3>Facultades que no se pueden delegar</h3>
<p>En España, la Ley de Sociedades de Capital reserva al consejo, entre otras, la supervisión de las comisiones y de los directivos, la determinación de las políticas y estrategias generales, la formulación de las cuentas anuales y el nombramiento de los consejeros delegados. En las cotizadas se añaden, por ejemplo, la política de control y gestión de riesgos y la aprobación de las operaciones vinculadas relevantes. La ley exige además que el consejo se reúna <strong>al menos una vez al trimestre</strong>.</p>
<h3>Los deberes de los consejeros</h3>
<ul>
<li><strong>Deber de diligencia:</strong> dedicar tiempo, informarse y decidir con criterio. La regla de la <strong>discrecionalidad empresarial</strong> protege las decisiones de negocio tomadas de buena fe, con información suficiente y sin conflicto de interés, aunque salgan mal.</li>
<li><strong>Deber de lealtad:</strong> actuar en interés de la sociedad, evitar conflictos de interés y no aprovechar oportunidades de negocio de la empresa.</li>
</ul>
<div class="example">Ram Charan, asesor de consejos, insiste en que el valor de un consejo se juega en tres decisiones: la estrategia, la elección del primer ejecutivo y la supervisión de los riesgos que pueden hundir la empresa. El resto es importante, pero secundario.</div>
<div class="key">El consejo no gestiona: supervisa, decide la estrategia y elige a quien gestiona.</div>`,
  caso: {
    titulo: 'Hoteles Sella: un consejo que solo aprueba',
    situacion: `<p>El consejo de una cadena hotelera se reúne cuatro veces al año durante dos horas. La documentación llega la noche anterior. Las reuniones consisten en presentaciones del consejero delegado que se aprueban sin debate.</p>`,
    dilema: `<p>La empresa ha entrado en pérdidas por una expansión rápida que el consejo aprobó sin análisis de riesgos. Un consejero independiente quiere cambiar el funcionamiento; el presidente cree que “las cosas siempre se han hecho así”.</p>`,
    pregunta: '¿Qué cambiarías tú en el funcionamiento del consejo?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada función del consejo con un ejemplo.',
      pairs: [['Supervisión', 'Revisar los estados financieros y el mapa de riesgos'], ['Estrategia', 'Debatir y aprobar el plan a cinco años'], ['Nombramientos', 'Elegir al nuevo consejero delegado']],
      explain: 'Son las tres funciones básicas de cualquier consejo.' },
    { type: 'num', q: 'Si la ley exige que el consejo se reúna al menos una vez al trimestre, ¿cuántas reuniones mínimas debe celebrar al año?', answer: 4, tol: 0.1,
      explain: 'Cuatro trimestres, cuatro reuniones como mínimo. Muchos consejos cotizados celebran entre ocho y doce.' },
    { type: 'tf', q: 'La regla de la discrecionalidad empresarial protege a los consejeros que toman de buena fe, informados y sin conflicto de interés una decisión que después sale mal.', answer: true,
      explain: 'El derecho no castiga el error de negocio, sino la falta de diligencia o de lealtad.' },
    { type: 'mcq', q: '¿Qué conducta vulnera el deber de lealtad?',
      options: ['Votar en contra de una propuesta del presidente', 'Aprovechar personalmente una oportunidad de negocio que correspondía a la sociedad', 'Pedir más información antes de decidir', 'Faltar a una reunión justificadamente'],
      answer: 1,
      explain: 'El deber de lealtad exige anteponer el interés de la sociedad y evitar conflictos.' },
    { type: 'mcq', q: '¿Cuál de estas tareas no debería hacer el consejo?',
      options: ['Aprobar la estrategia', 'Nombrar al primer ejecutivo', 'Decidir cada contratación de personal', 'Formular las cuentas anuales'],
      answer: 2,
      explain: 'El consejo supervisa y decide lo esencial; la gestión diaria corresponde a la dirección.' },
    { type: 'mcq', q: 'En Hoteles Sella, ¿qué cambio es más eficaz?',
      options: ['Reducir las reuniones a dos al año', 'Enviar la documentación con al menos una semana de antelación, reservar tiempo para debatir la estrategia y los riesgos, y que los consejeros puedan pedir información y reunirse sin ejecutivos', 'Que el presidente apruebe todo por correo', 'Sustituir el consejo por un administrador único'],
      answer: 1,
      explain: 'Sin información a tiempo ni espacio para el debate, el consejo no puede ejercer su diligencia.' },
    { type: 'open', q: 'Si fueras consejero de tu empresa, ¿qué tres preguntas harías en la próxima reunión del consejo?',
      guide: 'preguntas sobre la estrategia, el desempeño del primer ejecutivo y su sucesión, y los riesgos principales, con la información que pedirías para responderlas.' }
  ],
  resumen: [
    'El consejo supervisa, define la estrategia y nombra al primer ejecutivo.',
    'Hay facultades que la ley reserva al consejo y no puede delegar.',
    'Los consejeros tienen deberes de diligencia y de lealtad.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 14,
  concept: `
<p>Un buen consejo combina <strong>independencia, competencias y diversidad</strong>.</p>
<h3>Tipos de consejeros en España</h3>
<ul>
<li><strong>Ejecutivos:</strong> tienen funciones de dirección en la empresa.</li>
<li><strong>Dominicales:</strong> representan a accionistas significativos.</li>
<li><strong>Independientes:</strong> elegidos por su prestigio y competencia, sin vínculos relevantes con la sociedad, sus accionistas o su dirección. Dejan de considerarse independientes tras <strong>12 años</strong> en el cargo.</li>
<li><strong>Otros externos:</strong> los que no encajan en las categorías anteriores.</li>
</ul>
<h3>Recomendaciones del Código de la CNMV</h3>
<ul>
<li>Un consejo de entre <strong>5 y 15 miembros</strong>, para combinar variedad y eficacia.</li>
<li>Los independientes deben ser <strong>al menos la mitad</strong> del consejo; si la empresa no es de gran capitalización o tiene un accionista de control, al menos un tercio.</li>
<li>Una <strong>matriz de competencias</strong> que muestre qué conocimientos aporta cada consejero: sector, finanzas, tecnología, internacional, riesgos, sostenibilidad.</li>
</ul>
<h3>Diversidad</h3>
<p>La directiva europea de 2022 sobre equilibrio de género exige a las cotizadas que, a mediados de 2026, el sexo menos representado ocupe al menos el <strong>40 % de los puestos de consejeros no ejecutivos</strong> o el 33 % del total. España la incorporó con la Ley Orgánica 2/2024 de representación paritaria. La diversidad útil va más allá del género: edad, nacionalidad, trayectoria y forma de pensar.</p>
<div class="example">Tras la crisis financiera de 2008, varios estudios sobre bancos europeos encontraron que muchos consejeros carecían de experiencia financiera o en gestión de riesgos. Los supervisores bancarios empezaron a evaluar la idoneidad de cada consejero y la del consejo en su conjunto.</div>
<div class="key">El consejo necesita personas con criterio propio, competencias complementarias y perspectivas distintas.</div>`,
  caso: {
    titulo: 'Telecomunicaciones Órbigo: renovar el consejo',
    situacion: `<p>Una empresa cotizada mediana tiene un consejo de 14 miembros: 3 ejecutivos, 6 dominicales, 4 independientes (dos de ellos con 13 años en el cargo) y 1 otro externo. Solo hay dos mujeres y ningún consejero con experiencia en tecnología o ciberseguridad.</p>`,
    dilema: `<p>Los accionistas dominicales no quieren perder puestos. La comisión de nombramientos debe proponer cambios para la próxima junta.</p>`,
    pregunta: '¿Qué composición propondrías tú?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada tipo de consejero con su descripción.',
      pairs: [['Ejecutivo', 'Tiene funciones de dirección en la empresa'], ['Dominical', 'Representa a un accionista significativo'], ['Independiente', 'Sin vínculos relevantes con la sociedad ni sus accionistas']],
      explain: 'Son las categorías de la Ley de Sociedades de Capital y del Código de la CNMV.' },
    { type: 'num', q: 'Una cotizada de gran capitalización tiene un consejo de 12 miembros. ¿Cuántos independientes recomienda, como mínimo, el Código de la CNMV?', answer: 6, tol: 0.1,
      explain: 'Al menos la mitad: 12 / 2 = 6.' },
    { type: 'num', q: 'En Telecomunicaciones Órbigo, ¿cuántos de los 4 independientes siguen siéndolo realmente según la regla de los 12 años?', answer: 2, tol: 0.1,
      explain: 'Los dos con 13 años en el cargo ya no pueden considerarse independientes.' },
    { type: 'tf', q: 'El Código de la CNMV recomienda consejos de entre 5 y 15 miembros.', answer: true,
      explain: 'Menos de 5 limita la variedad; más de 15 dificulta el debate.' },
    { type: 'mcq', q: '¿Para qué sirve una matriz de competencias del consejo?',
      options: ['Para calcular la retribución de cada consejero', 'Para ver qué conocimientos aporta cada consejero y detectar carencias', 'Para fijar el orden del día', 'Para elegir al presidente'],
      answer: 1,
      explain: 'Ayuda a planificar los nombramientos según las necesidades estratégicas.' },
    { type: 'mcq', q: 'En Telecomunicaciones Órbigo, ¿qué propuesta es más coherente?',
      options: ['Mantener el consejo tal como está', 'Sustituir a los dos independientes con más de 12 años por perfiles en tecnología y ciberseguridad, mejorando el equilibrio de género, y reducir algún puesto dominical si su peso supera su participación', 'Añadir cinco consejeros más', 'Eliminar a los independientes'],
      answer: 1,
      explain: 'Corrige la falta de independencia, las carencias de competencias y el desequilibrio de género.' },
    { type: 'open', q: 'Dibuja la matriz de competencias ideal para el consejo de tu empresa. ¿Qué perfiles faltan hoy?',
      guide: 'las competencias necesarias según la estrategia, los perfiles actuales, las carencias, la diversidad y qué dos nombramientos propondrías primero.' }
  ],
  resumen: [
    'Los consejeros pueden ser ejecutivos, dominicales, independientes u otros externos.',
    'El Código de la CNMV recomienda entre 5 y 15 consejeros y al menos la mitad independientes en las grandes cotizadas.',
    'Una matriz de competencias y la diversidad mejoran la calidad del consejo.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 13,
  concept: `
<p>Los consejos trabajan con <strong>comisiones</strong> especializadas que preparan las decisiones del pleno. En las sociedades cotizadas españolas son obligatorias, como mínimo, la comisión de auditoría y la de nombramientos y retribuciones (que pueden separarse en dos).</p>
<h3>Comisión de auditoría</h3>
<ul>
<li>Formada solo por consejeros no ejecutivos, en su mayoría independientes; su presidente debe ser independiente.</li>
<li>Supervisa la <strong>información financiera</strong>, la eficacia del <strong>control interno</strong> y de la gestión de riesgos, y la <strong>auditoría interna</strong>.</li>
<li>Propone el nombramiento del <strong>auditor externo</strong> y vela por su independencia.</li>
<li>Suele supervisar también el canal de denuncias.</li>
</ul>
<h3>Comisión de nombramientos y retribuciones</h3>
<ul>
<li>Evalúa las competencias del consejo, propone o informa los nombramientos de consejeros y prepara los <strong>planes de sucesión</strong>.</li>
<li>Propone la política de retribuciones de los consejeros y de la alta dirección.</li>
</ul>
<h3>Otras comisiones</h3>
<p>Muchas empresas crean comisiones de <strong>riesgos</strong> (obligatoria en los grandes bancos), de <strong>sostenibilidad</strong>, de estrategia o de tecnología. La comisión ejecutiva o delegada, cuando existe, ejerce facultades del consejo entre reuniones.</p>
<div class="example">En 2020, la empresa alemana de pagos Wirecard reconoció que 1.900 millones de euros que figuraban en sus cuentas probablemente no existían. Los auditores no habían verificado durante años los saldos bancarios directamente con los bancos, y el consejo de supervisión no había exigido esas comprobaciones pese a las informaciones periodísticas.</div>
<div class="key">Las comisiones hacen el trabajo técnico; el pleno decide. La de auditoría es la primera defensa del consejo frente al fraude.</div>`,
  caso: {
    titulo: 'Logística Esla: la alerta del auditor',
    situacion: `<p>El auditor externo de una empresa logística cotizada comunica a la comisión de auditoría que no ha podido verificar unos ingresos de 30 millones de euros de una filial en el extranjero. El director financiero asegura que es un problema de documentación.</p>`,
    dilema: `<p>Faltan tres semanas para formular las cuentas. El consejero delegado presiona para no retrasarlas, porque afectaría a la cotización y a la financiación.</p>`,
    pregunta: '¿Qué harías tú como presidente de la comisión de auditoría?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada tarea con la comisión que la asume.',
      pairs: [['Proponer el auditor externo', 'Comisión de auditoría'], ['Preparar el plan de sucesión del primer ejecutivo', 'Comisión de nombramientos'], ['Proponer la política de remuneraciones', 'Comisión de retribuciones']],
      explain: 'Cada comisión prepara un tipo de decisión para el pleno.' },
    { type: 'tf', q: 'El presidente de la comisión de auditoría de una cotizada española debe ser un consejero independiente.', answer: true,
      explain: 'La independencia del presidente refuerza la supervisión de la información financiera.' },
    { type: 'mcq', q: '¿Qué falló, entre otras cosas, en el caso Wirecard?',
      options: ['La empresa tenía demasiados consejeros independientes', 'No se verificaron directamente con los bancos unos saldos de caja que no existían', 'La comisión de nombramientos eligió mal al presidente', 'La empresa no cotizaba'],
      answer: 1,
      explain: 'Verificar la caja con terceros es una prueba básica que se omitió durante años.' },
    { type: 'mcq', q: '¿Qué comisión es obligatoria en los grandes bancos además de las de auditoría y nombramientos?',
      options: ['Comisión de marketing', 'Comisión de riesgos', 'Comisión de innovación', 'Comisión de clientes'],
      answer: 1,
      explain: 'La regulación bancaria exige una comisión de riesgos en las entidades significativas.' },
    { type: 'num', q: 'Los ingresos dudosos son 30 millones de un total de 600 millones. ¿Qué porcentaje de los ingresos representan?', answer: 5, tol: 0.1, unit: '%',
      explain: '30 / 600 = 5 %. Es una cifra material, que no se puede pasar por alto.' },
    { type: 'mcq', q: 'En Logística Esla, ¿qué debería hacer la comisión de auditoría?',
      options: ['Aceptar la explicación del director financiero', 'Exigir una verificación independiente, reunirse a solas con el auditor y con auditoría interna, e informar al consejo aunque haya que retrasar las cuentas', 'Cambiar de auditor', 'Ocultar el problema hasta el año siguiente'],
      answer: 1,
      explain: 'La comisión debe proteger la fiabilidad de la información financiera por encima de la presión de los plazos.' },
    { type: 'open', q: 'Si presidieras la comisión de auditoría de tu empresa, ¿qué tres cosas revisarías primero?',
      guide: 'los riesgos de la información financiera, la independencia del auditor, la eficacia del control interno, el canal de denuncias y las reuniones sin ejecutivos.' }
  ],
  resumen: [
    'Las comisiones de auditoría y de nombramientos y retribuciones son obligatorias en las cotizadas.',
    'La comisión de auditoría supervisa la información financiera, el control interno y al auditor.',
    'El pleno decide; las comisiones preparan y profundizan.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 13,
  concept: `
<p>La relación entre el consejo y el primer ejecutivo es la más delicada del gobierno corporativo. El consejo debe <strong>apoyar y supervisar</strong> a la vez: dar consejo, abrir puertas y respaldar las decisiones difíciles, pero también cuestionar, evaluar y, si es necesario, cesar.</p>
<h3>Presidente y consejero delegado</h3>
<p>Separar los cargos de presidente del consejo y consejero delegado reparte el poder: el presidente dirige el consejo y el consejero delegado dirige la empresa. Si coinciden en la misma persona, la ley española exige en las cotizadas nombrar un <strong>consejero coordinador</strong> entre los independientes, que puede convocar el consejo, coordinar a los externos y dirigir la evaluación del presidente.</p>
<h3>Información y confianza</h3>
<p>El primer ejecutivo controla la información que llega al consejo. Un buen consejo pide información sin filtros, habla con otros directivos y visita la empresa. Un buen primer ejecutivo comparte las malas noticias pronto.</p>
<h3>Los extremos que hay que evitar</h3>
<ul>
<li><strong>El consejo complaciente</strong>, que aprueba todo por lealtad o por falta de información.</li>
<li><strong>El consejo intervencionista</strong>, que se mete en la gestión y quita autoridad al ejecutivo.</li>
</ul>
<div class="example">En noviembre de 2023, el consejo de OpenAI destituyó a su consejero delegado, Sam Altman, alegando que no había sido “consistentemente sincero” en sus comunicaciones. En cinco días, casi toda la plantilla amenazó con marcharse, Altman volvió y la mayoría del consejo fue sustituida. El caso mostró qué ocurre cuando la confianza se rompe y el consejo no ha preparado ni explicado una decisión tan grave.</div>
<div class="key">El consejo debe apoyar sin someterse y supervisar sin gestionar. La confianza se construye con información franca en ambas direcciones.</div>`,
  caso: {
    titulo: 'Alimentaria Pisuerga: el consejero delegado estrella',
    situacion: `<p>El consejero delegado de una empresa alimentaria, que además preside el consejo, ha duplicado el valor de la compañía en seis años. Últimamente decide adquisiciones antes de llevarlas al consejo y presenta la información en el último momento.</p>`,
    dilema: `<p>Varios consejeros independientes están incómodos, pero temen que, si lo cuestionan, se marche. Los resultados siguen siendo buenos.</p>`,
    pregunta: '¿Qué harías tú como consejero coordinador?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué exige la ley española si el presidente de una cotizada es también consejero ejecutivo?',
      options: ['Nada', 'Nombrar un consejero coordinador entre los independientes', 'Que la junta lo apruebe cada año', 'Que el consejo tenga solo independientes'],
      answer: 1,
      explain: 'El consejero coordinador equilibra el poder del presidente ejecutivo.' },
    { type: 'tf', q: 'Un consejo eficaz debe limitarse a apoyar al primer ejecutivo para no restarle autoridad.', answer: false,
      explain: 'Debe apoyar y supervisar a la vez. Solo apoyar es complacencia.' },
    { type: 'match', q: 'Empareja cada conducta con el riesgo que representa.',
      pairs: [['Aprobar todo sin preguntas', 'Consejo complaciente'], ['Decidir la contratación de mandos intermedios', 'Consejo intervencionista'], ['Pedir información y debatir antes de decidir', 'Supervisión equilibrada']],
      explain: 'El equilibrio está entre ambos extremos.' },
    { type: 'mcq', q: '¿Qué lección deja el caso de OpenAI en 2023?',
      options: ['Que los consejos nunca deben cesar al primer ejecutivo', 'Que una decisión tan grave necesita preparación, razones claras y un plan de comunicación, o el consejo pierde legitimidad', 'Que los empleados deben elegir al consejo', 'Que el primer ejecutivo debe presidir siempre el consejo'],
      answer: 1,
      explain: 'El consejo tenía la facultad de cesarlo, pero no preparó ni explicó la decisión.' },
    { type: 'num', q: 'Un consejo de 11 miembros tiene 2 ejecutivos y 4 dominicales. El resto son independientes. ¿Qué porcentaje del consejo representan los independientes? (Redondea a un decimal.)', answer: 45.5, tol: 0.2, unit: '%',
      explain: '11 − 2 − 4 = 5 independientes; 5 / 11 = 45,5 %.' },
    { type: 'mcq', q: 'En Alimentaria Pisuerga, ¿qué es lo más sensato?',
      options: ['No decir nada mientras haya buenos resultados', 'Hablar en privado con el presidente, acordar reglas claras sobre qué decisiones requieren aprobación previa y con qué antelación llega la información, y revisarlo en la evaluación anual', 'Pedir su cese inmediato', 'Dimitir'],
      answer: 1,
      explain: 'El consejero coordinador debe proteger las funciones del consejo sin romper una relación que funciona.' },
    { type: 'open', q: '¿Cómo describirías la relación entre la dirección y el órgano que la supervisa en tu organización? ¿Está más cerca de la complacencia o del intervencionismo?',
      guide: 'qué información llega, cómo se debate, qué decisiones se cuestionan, cómo se evalúa al primer ejecutivo y qué cambiarías.' }
  ],
  resumen: [
    'El consejo debe apoyar y supervisar al primer ejecutivo a la vez.',
    'Si el presidente es ejecutivo, un consejero coordinador equilibra el poder.',
    'La confianza depende de información franca en ambas direcciones.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 14,
  concept: `
<p>La retribución de la alta dirección es una de las herramientas más potentes para alinear intereses, y una de las más polémicas.</p>
<h3>Componentes habituales</h3>
<ul>
<li><strong>Retribución fija:</strong> según la responsabilidad y el mercado.</li>
<li><strong>Variable anual:</strong> ligada a objetivos del año, financieros y no financieros.</li>
<li><strong>Incentivo a largo plazo:</strong> acciones u opciones que se consolidan en tres a cinco años si se cumplen objetivos como la rentabilidad total para el accionista o el retorno sobre el capital.</li>
<li><strong>Beneficios y previsión social:</strong> seguros, planes de pensiones.</li>
</ul>
<h3>Buenas prácticas</h3>
<ul>
<li>Un peso relevante de la retribución a <strong>largo plazo</strong> y en acciones.</li>
<li>Cláusulas de <strong>malus</strong> (reducir variables no pagados) y <strong>clawback</strong> (recuperar los ya pagados) si se descubren errores o conductas graves.</li>
<li>Obligación de <strong>mantener acciones</strong> durante un tiempo.</li>
<li>Métricas que no se puedan manipular fácilmente y que incluyan riesgos y sostenibilidad.</li>
</ul>
<h3>El voto de los accionistas</h3>
<p>En España, la junta de una cotizada vota de forma <strong>vinculante</strong> la política de remuneraciones de los consejeros, al menos cada tres años, y de forma <strong>consultiva</strong> el informe anual de remuneraciones. En inglés se conoce como <em>say on pay</em>.</p>
<div class="example">Lucian Bebchuk y Jesse Fried, en <em>Pay Without Performance</em> (2004), argumentaron que muchos paquetes retributivos de Estados Unidos no reflejaban una negociación entre iguales, sino la influencia de los propios directivos sobre consejos poco independientes, con bonus garantizados e indemnizaciones generosas incluso tras malos resultados.</div>
<div class="key">La buena retribución premia el valor a largo plazo, se puede recuperar si se demuestra que no se merecía y se explica con transparencia.</div>`,
  caso: {
    titulo: 'Energía Cares: el bonus del consejero delegado',
    situacion: `<p>El consejero delegado de una energética cobra un variable anual ligado solo al beneficio por acción. Este año el beneficio por acción ha subido un 15 % gracias, sobre todo, a una recompra de acciones financiada con deuda y a un recorte del mantenimiento de las plantas.</p>`,
    dilema: `<p>Según la fórmula, le corresponde el bonus máximo. Un consejero independiente cree que el resultado no refleja una mejora real y que ha aumentado el riesgo.</p>`,
    pregunta: '¿Qué harías tú como presidente de la comisión de retribuciones?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada cláusula con su efecto.',
      pairs: [['Malus', 'Reducir o cancelar variables aún no pagados'], ['Clawback', 'Recuperar variables ya pagados'], ['Mantenimiento de acciones', 'Obligar a conservar acciones durante un tiempo']],
      explain: 'Son tres herramientas para alinear la retribución con el largo plazo.' },
    { type: 'num', q: 'Un consejero delegado cobra 800.000 € de fijo, un variable anual del 100 % del fijo y un incentivo a largo plazo de 1.200.000 €. ¿Qué porcentaje de su retribución total es variable?', answer: 71.4, tol: 0.2, unit: '%',
      explain: 'Variable: 800.000 + 1.200.000 = 2.000.000 €. Total: 2.800.000 €. 2.000.000 / 2.800.000 = 71,4 %.' },
    { type: 'tf', q: 'En España, la junta de accionistas de una cotizada vota de forma vinculante la política de remuneraciones de los consejeros.', answer: true,
      explain: 'La política se aprueba al menos cada tres años con voto vinculante; el informe anual, con voto consultivo.' },
    { type: 'mcq', q: '¿Qué critican Bebchuk y Fried en Pay Without Performance?',
      options: ['Que los directivos cobran poco', 'Que muchos paquetes reflejan la influencia de los directivos sobre consejos poco independientes, no una negociación entre iguales', 'Que no se debe pagar en acciones', 'Que las juntas votan demasiado'],
      answer: 1,
      explain: 'Bonus garantizados e indemnizaciones generosas tras malos resultados eran síntomas de ese problema.' },
    { type: 'mcq', q: '¿Qué métrica es más difícil de manipular a corto plazo?',
      options: ['El beneficio por acción de un año', 'La rentabilidad sobre el capital empleado durante tres años, ajustada por riesgos', 'Las ventas trimestrales', 'El número de empleados'],
      answer: 1,
      explain: 'Las métricas a varios años y ligadas al capital empleado reflejan mejor la creación de valor.' },
    { type: 'mcq', q: 'En Energía Cares, ¿qué recomendación es más coherente?',
      options: ['Pagar el bonus máximo porque lo dice la fórmula', 'Usar la discrecionalidad prevista en la política para ajustar el bonus, y rediseñar las métricas incluyendo rentabilidad sobre el capital, deuda y seguridad de las plantas', 'No pagar ningún variable nunca más', 'Duplicar el fijo'],
      answer: 1,
      explain: 'La fórmula premia una mejora aparente que aumenta el riesgo. La comisión debe corregirlo y aprender para el futuro.' },
    { type: 'open', q: '¿Cómo diseñarías la retribución del primer ejecutivo de tu empresa para que premie el largo plazo?',
      guide: 'la proporción de fijo y variable, las métricas a uno y a varios años, el pago en acciones, las cláusulas de malus y clawback y cómo se explicaría a los accionistas.' }
  ],
  resumen: [
    'La retribución combina fijo, variable anual e incentivos a largo plazo.',
    'Malus, clawback y mantenimiento de acciones alinean con el largo plazo.',
    'Los accionistas votan la política de remuneraciones.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 13,
  concept: `
<p>Los accionistas no son un grupo uniforme. Tienen horizontes, intereses y formas de influir distintos.</p>
<h3>Los inversores institucionales</h3>
<p>Los fondos de inversión, fondos de pensiones y aseguradoras poseen la mayor parte del capital de las grandes cotizadas. Las tres grandes gestoras de fondos indexados (BlackRock, Vanguard y State Street) controlan juntas alrededor de una quinta parte de los votos en las juntas de las empresas del índice S&amp;P 500. Muchas siguen las recomendaciones de los <strong>asesores de voto</strong> (<em>proxy advisors</em>), como ISS y Glass Lewis.</p>
<h3>El activismo accionarial</h3>
<p>Los fondos activistas compran participaciones en empresas que creen infravaloradas y presionan para cambiar la estrategia, vender negocios, devolver caja o renovar el consejo. Usan cartas públicas, campañas en los medios y, si hace falta, <strong>batallas de delegaciones de voto</strong> en la junta.</p>
<div class="example">En 2021, el pequeño fondo Engine No. 1, con alrededor del 0,02 % de ExxonMobil, consiguió colocar a tres de sus cuatro candidatos en el consejo con el argumento de que la empresa no tenía un plan creíble para la transición energética. Lo logró porque convenció a grandes inversores institucionales.</div>
<h3>Derechos de los accionistas en España</h3>
<p>En las sociedades cotizadas, los accionistas que representen al menos el <strong>3 %</strong> del capital pueden pedir que se incluyan puntos en el orden del día de la junta y presentar propuestas de acuerdo.</p>
<h3>Cómo gestionar la relación</h3>
<ul>
<li>Diálogo continuo con los principales accionistas, no solo cuando hay una crisis.</li>
<li>Una estrategia explicada con claridad y objetivos medibles.</li>
<li>Escuchar a los activistas: a veces aciertan en el diagnóstico.</li>
</ul>
<div class="key">El consejo debe conocer a sus accionistas y dialogar con ellos antes de que lleguen las campañas.</div>`,
  caso: {
    titulo: 'Papelera del Tormes: la carta del activista',
    situacion: `<p>Un fondo activista ha comprado el 4 % de una papelera cotizada y publica una carta: pide vender la división de embalajes, que considera infravalorada dentro del grupo, y nombrar dos consejeros propuestos por él.</p>`,
    dilema: `<p>El consejero delegado quiere ignorar la carta. Algunos grandes inversores institucionales han empezado a llamar a la empresa para preguntar.</p>`,
    pregunta: '¿Qué harías tú como presidente del consejo?'
  },
  ex: [
    { type: 'num', q: 'Engine No. 1 consiguió tres puestos en el consejo de ExxonMobil con alrededor del 0,02 % del capital. Si la empresa valía unos 250.000 millones de dólares, ¿cuánto valía su participación, en millones?', answer: 50, tol: 1, unit: 'M$',
      explain: '0,02 % × 250.000 millones = 50 millones de dólares. La clave fue convencer a los grandes inversores.' },
    { type: 'mcq', q: '¿Qué papel tienen los asesores de voto como ISS o Glass Lewis?',
      options: ['Gestionan las empresas', 'Recomiendan a los inversores institucionales cómo votar en las juntas', 'Auditan las cuentas', 'Fijan el precio de las acciones'],
      answer: 1,
      explain: 'Muchos inversores siguen sus recomendaciones, lo que les da gran influencia.' },
    { type: 'tf', q: 'En una cotizada española, un accionista con el 3 % del capital puede pedir que se incluyan puntos en el orden del día de la junta.', answer: true,
      explain: 'Es uno de los derechos de las minorías en las sociedades cotizadas.' },
    { type: 'match', q: 'Empareja cada tipo de accionista con su comportamiento típico.',
      pairs: [['Fondo indexado', 'Mantiene la inversión a largo plazo y vota según sus políticas'], ['Fondo activista', 'Compra una participación para forzar cambios'], ['Accionista familiar de control', 'Busca continuidad y control a largo plazo']],
      explain: 'Cada tipo de accionista requiere una relación distinta.' },
    { type: 'order', q: 'Ordena una respuesta sensata del consejo ante una campaña activista.',
      items: ['Analizar con rigor las propuestas del activista', 'Reunirse con el activista para entender sus argumentos', 'Hablar con los principales inversores institucionales', 'Decidir qué propuestas aceptar, rechazar o modificar', 'Explicar públicamente la posición del consejo'],
      explain: 'Primero se escucha y se analiza; después se decide y se comunica.' },
    { type: 'mcq', q: 'En Papelera del Tormes, ¿qué es lo más sensato?',
      options: ['Ignorar la carta', 'Analizar con asesores independientes si la división vale más fuera del grupo, reunirse con el activista y con los grandes inversores, y responder con datos', 'Aceptar todas las peticiones', 'Demandar al fondo'],
      answer: 1,
      explain: 'Ignorar al activista suele empujar a los inversores hacia él. El consejo debe decidir con datos.' },
    { type: 'open', q: '¿Quiénes son los accionistas principales de tu empresa o de una cotizada que sigas? ¿Qué espera cada uno?',
      guide: 'los tipos de accionistas, su horizonte, sus intereses, cómo se comunica la empresa con ellos y qué riesgo de activismo existe.' }
  ],
  resumen: [
    'Los inversores institucionales y los asesores de voto tienen gran influencia en las juntas.',
    'Los activistas presionan para cambiar la estrategia, a veces con poco capital.',
    'El consejo debe dialogar con los accionistas antes de que lleguen las crisis.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 14,
  concept: `
<p>La mayoría de las empresas del mundo son familiares, también en España, donde el Instituto de la Empresa Familiar estima que representan cerca del 90 % de las empresas. Su gobierno tiene una complicación propia: hay que gestionar a la vez la familia, la propiedad y la empresa.</p>
<h3>El modelo de los tres círculos</h3>
<p>Renato Tagiuri y John Davis (1982) representaron la empresa familiar como tres círculos superpuestos: <strong>familia</strong>, <strong>propiedad</strong> y <strong>empresa</strong>. Sus intersecciones forman <strong>siete sectores</strong>, y cada persona ocupa uno según si es familiar, accionista, empleado o una combinación. Cada sector tiene intereses legítimos distintos: un familiar accionista que no trabaja en la empresa quiere dividendos; uno que trabaja en ella quiere reinvertir y crecer.</p>
<h3>Órganos de gobierno</h3>
<ul>
<li><strong>Junta de accionistas y consejo de administración</strong>, para la propiedad y la empresa.</li>
<li><strong>Consejo de familia</strong> y <strong>asamblea familiar</strong>, para los asuntos de la familia.</li>
<li><strong>Protocolo familiar:</strong> un acuerdo que regula, entre otras cosas, la entrada de familiares en la empresa, la transmisión de acciones, los dividendos y la resolución de conflictos.</li>
</ul>
<h3>La sucesión</h3>
<p>Se suele citar que solo alrededor de un tercio de las empresas familiares llega a la segunda generación y una pequeña parte a la tercera. Una sucesión bien gestionada se prepara durante años: formación y experiencia fuera de la empresa del sucesor, criterios claros, un consejo con independientes y la retirada ordenada del predecesor.</p>
<div class="example">En Inditex, Amancio Ortega dejó la presidencia en 2011 en manos de un directivo no familiar, Pablo Isla. En 2022, su hija Marta Ortega, que había trabajado durante años en distintas áreas del grupo, asumió la presidencia, con un consejero delegado profesional al frente de la gestión.</div>
<div class="key">En la empresa familiar hay que separar los foros: la familia decide como familia, los propietarios como propietarios y la empresa se dirige como empresa.</div>`,
  caso: {
    titulo: 'Conservas Ortigueira: la tercera generación',
    situacion: `<p>Una conservera fundada hace sesenta años tiene hoy 14 accionistas familiares de tres ramas. Cinco trabajan en la empresa. Los que no trabajan piden más dividendos; los que trabajan quieren invertir en una nueva planta.</p>`,
    dilema: `<p>El presidente, de 74 años, no ha designado sucesor. Dos primos aspiran al puesto y las ramas empiezan a dividirse.</p>`,
    pregunta: '¿Qué harías tú como consejero independiente invitado a ayudar?'
  },
  ex: [
    { type: 'num', q: '¿Cuántos sectores forman las intersecciones de los tres círculos de Tagiuri y Davis?', answer: 7, tol: 0.1,
      explain: 'Tres círculos superpuestos forman siete sectores, cada uno con intereses propios.' },
    { type: 'match', q: 'Empareja cada persona con sus intereses típicos.',
      pairs: [['Familiar accionista que no trabaja en la empresa', 'Dividendos y liquidez'], ['Familiar accionista que dirige la empresa', 'Reinversión y crecimiento'], ['Directivo no familiar sin acciones', 'Carrera profesional y reglas claras']],
      explain: 'Todos los intereses son legítimos; el gobierno debe equilibrarlos.' },
    { type: 'mcq', q: '¿Qué es el protocolo familiar?',
      options: ['Un manual de cortesía', 'Un acuerdo que regula la relación entre familia, propiedad y empresa: entrada de familiares, transmisión de acciones, dividendos y conflictos', 'El testamento del fundador', 'Los estatutos de la sociedad'],
      answer: 1,
      explain: 'Ordena las reglas de juego antes de que surjan los conflictos.' },
    { type: 'tf', q: 'En una empresa familiar, el consejo de familia sustituye al consejo de administración.', answer: false,
      explain: 'Son órganos distintos: el consejo de familia trata asuntos familiares; el de administración, los de la empresa.' },
    { type: 'order', q: 'Ordena los pasos de una sucesión bien gestionada.',
      items: ['Definir el perfil y los criterios para el puesto', 'Formar a los candidatos, también fuera de la empresa', 'Evaluar a los candidatos con apoyo del consejo y de independientes', 'Nombrar al sucesor y planificar la transición', 'Retirada ordenada del predecesor'],
      explain: 'La sucesión es un proceso de años, no una decisión de un día.' },
    { type: 'mcq', q: 'En Conservas Ortigueira, ¿qué propuesta es más sólida?',
      options: ['Que el presidente elija al primo que prefiera', 'Crear un consejo de familia, negociar un protocolo con una política de dividendos, incorporar independientes al consejo y diseñar un proceso de sucesión con criterios objetivos', 'Vender la empresa', 'Repartir todo el beneficio como dividendo'],
      answer: 1,
      explain: 'Separar los foros y fijar reglas reduce los conflictos entre ramas y prepara la sucesión.' },
    { type: 'open', q: 'Piensa en una empresa familiar que conozcas. ¿En qué sector de los tres círculos está cada persona clave y dónde surgen los conflictos?',
      guide: 'las personas clave, su posición en los círculos, sus intereses, los conflictos actuales o probables y qué órgano o regla los ayudaría a resolver.' }
  ],
  resumen: [
    'La empresa familiar combina tres círculos: familia, propiedad y empresa.',
    'El consejo de familia y el protocolo familiar ordenan la relación entre ellos.',
    'La sucesión se prepara durante años con criterios claros.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 13,
  concept: `
<p>¿A quién debe servir la empresa: solo a sus accionistas o a todos los que se ven afectados por ella?</p>
<h3>Dos visiones</h3>
<p>En 1970, Milton Friedman escribió en <em>The New York Times</em> que la responsabilidad social de la empresa es <strong>aumentar sus beneficios</strong>, dentro de las reglas del juego. En 1984, R. Edward Freeman publicó <em>Strategic Management: A Stakeholder Approach</em>: la empresa debe tener en cuenta a todos los <strong>grupos de interés</strong> (<em>stakeholders</em>) que pueden afectar o ser afectados por sus objetivos: empleados, clientes, proveedores, comunidades, financiadores y accionistas.</p>
<p>En 2019, la Business Roundtable, que reúne a los primeros ejecutivos de grandes empresas estadounidenses, firmó una declaración en la que 181 de ellos se comprometían a crear valor para todos los grupos de interés, no solo para el accionista.</p>
<h3>¿Cómo priorizar?</h3>
<p>Ronald Mitchell, Bradley Agle y Donna Wood (1997) propusieron valorar la <strong>relevancia</strong> de cada grupo según tres atributos: <strong>poder</strong> (capacidad de influir en la empresa), <strong>legitimidad</strong> (su relación con la empresa es apropiada) y <strong>urgencia</strong> (su reclamación requiere atención inmediata). Cuantos más atributos reúne un grupo, más atención necesita.</p>
<h3>Una síntesis práctica</h3>
<p>Michael Jensen propuso la <strong>maximización ilustrada del valor</strong>: no se puede crear valor sostenible a largo plazo maltratando a empleados, clientes o comunidades, pero la empresa necesita un único criterio para decidir, el valor a largo plazo, para no quedar paralizada por objetivos contradictorios.</p>
<div class="example">En España, el artículo 225 de la Ley de Sociedades de Capital exige a los administradores actuar en el mejor interés de la sociedad. El Código de la CNMV lo describe como el logro de un negocio rentable y sostenible a largo plazo, que tenga en cuenta a los demás grupos de interés.</div>
<div class="key">Crear valor para el accionista a largo plazo exige cuidar a los demás grupos de interés, pero hace falta un criterio claro para decidir entre ellos.</div>`,
  caso: {
    titulo: 'Minas del Bierzo: la ampliación',
    situacion: `<p>Una empresa minera quiere ampliar una explotación que aumentaría su beneficio un 20 %. Los vecinos temen por el agua, una asociación ecologista ha anunciado un recurso y el ayuntamiento ve con buenos ojos los 150 empleos nuevos.</p>`,
    dilema: `<p>El consejero delegado propone seguir adelante con el permiso que ya tienen. El director de sostenibilidad propone abrir un proceso de diálogo de seis meses y un estudio hidrológico independiente.</p>`,
    pregunta: '¿Qué harías tú? ¿Qué grupos de interés priorizarías y por qué?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada autor con su posición.',
      pairs: [['Milton Friedman (1970)', 'La responsabilidad de la empresa es aumentar sus beneficios'], ['R. Edward Freeman (1984)', 'La empresa debe atender a todos los grupos de interés'], ['Michael Jensen', 'Maximización ilustrada del valor a largo plazo']],
      explain: 'Son las tres posiciones clásicas del debate.' },
    { type: 'order', q: 'Ordena los atributos del modelo de relevancia de Mitchell, Agle y Wood tal como se presentan habitualmente.',
      items: ['Poder', 'Legitimidad', 'Urgencia'],
      explain: 'Cuantos más atributos reúne un grupo de interés, mayor es su relevancia.' },
    { type: 'tf', q: 'En 2019, la Business Roundtable declaró que las empresas deben crear valor para todos los grupos de interés, no solo para el accionista.', answer: true,
      explain: 'La firmaron 181 primeros ejecutivos de grandes empresas estadounidenses.' },
    { type: 'num', q: 'Puntúas a un grupo de interés de 0 a 5 en poder (4), legitimidad (5) y urgencia (3). Si das el mismo peso a los tres atributos, ¿cuál es su puntuación media?', answer: 4, tol: 0.05,
      explain: '(4 + 5 + 3) / 3 = 4. Es un grupo muy relevante que requiere atención.' },
    { type: 'mcq', q: '¿Qué critica Jensen de una visión de los stakeholders sin criterio único?',
      options: ['Que ignora a los empleados', 'Que deja a los directivos sin un criterio para decidir entre objetivos contradictorios y difumina la rendición de cuentas', 'Que reduce los beneficios', 'Que es ilegal'],
      answer: 1,
      explain: 'Propone usar el valor a largo plazo como criterio, cuidando a todos los grupos.' },
    { type: 'mcq', q: 'En Minas del Bierzo, ¿qué decisión es más coherente con la creación de valor a largo plazo?',
      options: ['Seguir adelante sin diálogo porque hay permiso', 'Abrir el diálogo, encargar el estudio hidrológico independiente y diseñar compromisos verificables con los vecinos', 'Abandonar la ampliación', 'Pagar a la asociación para que retire el recurso'],
      answer: 1,
      explain: 'Ignorar a vecinos y ecologistas puede costar años de recursos y la licencia social para operar.' },
    { type: 'open', q: 'Haz un mapa de los grupos de interés de tu empresa con los tres atributos de relevancia. ¿A cuáles se está prestando menos atención de la debida?',
      guide: 'los grupos, su poder, legitimidad y urgencia, cómo se relaciona hoy la empresa con cada uno y qué cambiarías.' }
  ],
  resumen: [
    'Friedman defendía el beneficio; Freeman, la atención a todos los grupos de interés.',
    'La relevancia de cada grupo depende de su poder, legitimidad y urgencia.',
    'El valor a largo plazo exige cuidar a todos los grupos con un criterio claro para decidir.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 14,
  concept: `
<p>Supervisar los riesgos es una de las responsabilidades centrales del consejo. No se trata de eliminarlos, sino de <strong>decidir cuánto riesgo se quiere asumir</strong> y de comprobar que se gestiona.</p>
<h3>El mapa de riesgos</h3>
<p>Cada riesgo se valora por su <strong>probabilidad</strong> y su <strong>impacto</strong>. La pérdida esperada es probabilidad × impacto, pero los riesgos de impacto catastrófico necesitan atención aunque sean poco probables. El consejo fija el <strong>apetito de riesgo</strong>: cuánto riesgo está dispuesto a asumir para alcanzar sus objetivos.</p>
<h3>El marco COSO</h3>
<p>El Committee of Sponsoring Organizations (COSO) publicó en 1992 el marco de referencia del <strong>control interno</strong>, actualizado en 2013, con cinco componentes:</p>
<ol>
<li>Entorno de control.</li>
<li>Evaluación de riesgos.</li>
<li>Actividades de control.</li>
<li>Información y comunicación.</li>
<li>Actividades de supervisión.</li>
</ol>
<h3>Las tres líneas</h3>
<p>El Instituto de Auditores Internos propone el modelo de las <strong>tres líneas</strong> (revisado en 2020):</p>
<ul>
<li><strong>Primera línea:</strong> las áreas de negocio, que asumen y gestionan los riesgos en su día a día.</li>
<li><strong>Segunda línea:</strong> funciones como gestión de riesgos y cumplimiento, que fijan políticas y vigilan.</li>
<li><strong>Tercera línea:</strong> la auditoría interna, que evalúa de forma independiente y reporta a la comisión de auditoría.</li>
</ul>
<div class="example">En 2012, un operador de JPMorgan en Londres, apodado “la ballena de Londres”, acumuló posiciones en derivados que causaron pérdidas de más de 6.000 millones de dólares. Los límites de riesgo se habían superado repetidamente y se cambió el modelo de cálculo del riesgo de forma que las pérdidas potenciales parecían menores.</div>
<div class="key">El consejo fija el apetito de riesgo y comprueba que las tres líneas funcionan. Los riesgos catastróficos merecen atención aunque sean poco probables.</div>`,
  caso: {
    titulo: 'Farmacéutica Nalón: el mapa de riesgos',
    situacion: `<p>Una farmacéutica mediana presenta al consejo su mapa de riesgos: 45 riesgos, todos valorados como “medios”. No hay un apetito de riesgo aprobado. La auditoría interna depende del director financiero.</p>`,
    dilema: `<p>Un consejero pregunta qué pasaría si fallara su único proveedor de un principio activo crítico. Nadie sabe responder.</p>`,
    pregunta: '¿Qué cambiarías tú en la gestión de riesgos?'
  },
  ex: [
    { type: 'num', q: 'Un riesgo tiene un 5 % de probabilidad anual y un impacto de 40 millones de euros. ¿Cuál es la pérdida esperada anual, en millones?', answer: 2, tol: 0.01, unit: 'M€',
      explain: '0,05 × 40 = 2 millones. Pero con 40 millones de impacto, puede merecer atención aunque la pérdida esperada sea baja.' },
    { type: 'order', q: 'Ordena los cinco componentes del control interno según COSO.',
      items: ['Entorno de control', 'Evaluación de riesgos', 'Actividades de control', 'Información y comunicación', 'Actividades de supervisión'],
      explain: 'Es el orden del marco COSO, de la base cultural a la supervisión.' },
    { type: 'match', q: 'Empareja cada línea con su función.',
      pairs: [['Primera línea', 'Las áreas de negocio que gestionan los riesgos'], ['Segunda línea', 'Gestión de riesgos y cumplimiento que vigilan'], ['Tercera línea', 'Auditoría interna que evalúa de forma independiente']],
      explain: 'Es el modelo de las tres líneas del Instituto de Auditores Internos.' },
    { type: 'tf', q: 'La auditoría interna debería depender del director financiero para garantizar su independencia.', answer: false,
      explain: 'Debe reportar funcionalmente a la comisión de auditoría para poder evaluar también al área financiera.' },
    { type: 'mcq', q: '¿Qué es el apetito de riesgo?',
      options: ['La suma de todos los riesgos', 'La cantidad y el tipo de riesgo que la empresa está dispuesta a asumir para alcanzar sus objetivos', 'El presupuesto de seguros', 'El número de riesgos del mapa'],
      answer: 1,
      explain: 'Lo fija el consejo y orienta las decisiones de la dirección.' },
    { type: 'mcq', q: 'En Farmacéutica Nalón, ¿qué cambio es prioritario?',
      options: ['Añadir más riesgos al mapa', 'Aprobar un apetito de riesgo, priorizar los riesgos críticos como la dependencia de un único proveedor con planes de contingencia, y hacer depender la auditoría interna de la comisión de auditoría', 'Contratar más seguros', 'Eliminar el mapa de riesgos'],
      answer: 1,
      explain: 'Un mapa en el que todo es “medio” no ayuda a decidir. Hay que priorizar y asegurar la independencia de la tercera línea.' },
    { type: 'open', q: '¿Cuáles son los tres riesgos que podrían hundir tu empresa? ¿Quién los gestiona y quién lo supervisa?',
      guide: 'los riesgos, su probabilidad e impacto, los controles actuales, las tres líneas que intervienen y qué información debería ver el consejo.' }
  ],
  resumen: [
    'Los riesgos se valoran por probabilidad e impacto, y el consejo fija el apetito de riesgo.',
    'El marco COSO define cinco componentes del control interno.',
    'Las tres líneas reparten la gestión, la vigilancia y la evaluación independiente.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 14,
  concept: `
<p>El <strong>cumplimiento normativo</strong> (<em>compliance</em>) es el conjunto de políticas y controles para que la empresa cumpla las leyes y sus propias normas, y para detectar y corregir los incumplimientos.</p>
<h3>La responsabilidad penal de la empresa en España</h3>
<p>Desde la reforma del Código Penal de 2010 (artículo 31 bis), las personas jurídicas pueden ser <strong>penalmente responsables</strong> de ciertos delitos cometidos en su beneficio por sus directivos o empleados, como la corrupción, el blanqueo, los delitos fiscales o contra el medio ambiente. La reforma de 2015 estableció que la empresa puede quedar <strong>exenta</strong> si había adoptado y ejecutado eficazmente, antes del delito, un modelo de prevención adecuado.</p>
<h3>Elementos de un buen programa</h3>
<ul>
<li>Un <strong>mapa de riesgos penales</strong> por actividades.</li>
<li>Un <strong>código ético</strong> y políticas concretas (regalos, conflictos de interés, terceros).</li>
<li>Un <strong>órgano de cumplimiento</strong> con autonomía, recursos y acceso al consejo.</li>
<li>Un <strong>canal de denuncias</strong>. La Ley 2/2023 obliga a tenerlo a las empresas de 50 o más trabajadores y protege a los informantes frente a represalias.</li>
<li>Formación, controles, investigación de denuncias y un régimen disciplinario.</li>
<li>Revisión periódica. Normas como la UNE 19601 (2017) o la ISO 37301 permiten certificar el sistema.</li>
</ul>
<div class="example">En 2008, Siemens pagó unos 1.600 millones de dólares en multas en Estados Unidos y Alemania por un sistema de sobornos que había funcionado durante años. La empresa renovó su dirección, creó un programa de cumplimiento con cientos de profesionales y se convirtió en un referente en la materia.</div>
<div class="key">Un programa de cumplimiento eficaz no es un papel: es cultura, controles y consecuencias. En España, además, puede eximir a la empresa de responsabilidad penal.</div>`,
  caso: {
    titulo: 'Ingeniería Deva: el contrato en el extranjero',
    situacion: `<p>Una ingeniería española opta a un gran contrato público en otro país. Un intermediario local ofrece “facilitar” la adjudicación a cambio de una comisión del 8 % del contrato, muy por encima de lo habitual, y no quiere explicar a qué se destinará.</p>`,
    dilema: `<p>El director del proyecto dice que “así funcionan las cosas allí” y que, sin el intermediario, el contrato se lo llevará un competidor. La empresa tiene un código ético, pero nunca ha evaluado a sus intermediarios.</p>`,
    pregunta: '¿Qué harías tú como consejero delegado?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué permite el artículo 31 bis del Código Penal español desde la reforma de 2015?',
      options: ['Que las empresas nunca respondan penalmente', 'Que la empresa quede exenta si tenía un modelo de prevención adecuado y eficaz antes del delito', 'Que los directivos no respondan si la empresa paga una multa', 'Que las denuncias sean anónimas'],
      answer: 1,
      explain: 'Un programa de cumplimiento eficaz puede eximir o atenuar la responsabilidad de la empresa.' },
    { type: 'num', q: 'Según la Ley 2/2023, ¿a partir de cuántos trabajadores es obligatorio un canal interno de denuncias en las empresas privadas?', answer: 50, tol: 0.1, unit: 'trabajadores',
      explain: 'Las empresas de 50 o más trabajadores deben tener un sistema interno de información.' },
    { type: 'tf', q: 'Tener un código ético firmado basta para quedar exento de responsabilidad penal.', answer: false,
      explain: 'El modelo debe ser adecuado y ejecutarse de forma eficaz: controles, formación, canal de denuncias, investigación y sanciones.' },
    { type: 'match', q: 'Empareja cada elemento del programa con su función.',
      pairs: [['Mapa de riesgos penales', 'Identificar dónde pueden cometerse delitos'], ['Canal de denuncias', 'Detectar incumplimientos y proteger a quien informa'], ['Órgano de cumplimiento', 'Vigilar el funcionamiento del modelo con autonomía']],
      explain: 'Cada elemento cubre una fase: prevenir, detectar y vigilar.' },
    { type: 'num', q: 'El contrato vale 50 millones de euros. ¿Cuánto supondría la comisión del 8 % del intermediario, en millones?', answer: 4, tol: 0.01, unit: 'M€',
      explain: '8 % × 50 = 4 millones. Una comisión tan alta y sin justificar es una señal de alerta de soborno.' },
    { type: 'mcq', q: 'En Ingeniería Deva, ¿qué es lo correcto?',
      options: ['Aceptar al intermediario porque es costumbre local', 'Rechazar la comisión sin justificar, someter al intermediario a una evaluación de diligencia debida y, si no la supera, renunciar al contrato', 'Pagar a través de otra filial', 'Dejar que lo decida el director del proyecto'],
      answer: 1,
      explain: 'Pagar podría suponer un delito de corrupción con responsabilidad para la empresa y para las personas.' },
    { type: 'open', q: '¿Cuáles son los tres riesgos de cumplimiento más relevantes en tu sector? ¿Cómo se previenen hoy en tu empresa?',
      guide: 'los riesgos concretos (corrupción, competencia, datos, medio ambiente, fiscal), los controles existentes, el canal de denuncias, la formación y qué falta.' }
  ],
  resumen: [
    'En España, las empresas pueden responder penalmente por delitos cometidos en su beneficio.',
    'Un modelo de prevención adecuado y eficaz puede eximir de esa responsabilidad.',
    'Mapa de riesgos, código ético, órgano de cumplimiento y canal de denuncias son la base.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 14,
  concept: `
<p>Las siglas <strong>ESG</strong> (<em>Environmental, Social, Governance</em>) agrupan los factores ambientales, sociales y de gobierno que afectan al valor y al impacto de una empresa. Los inversores, los reguladores y los clientes piden cada vez más información sobre ellos.</p>
<h3>La CSRD</h3>
<p>La Directiva europea sobre información corporativa en materia de sostenibilidad (<strong>CSRD</strong>, 2022) sustituye a la antigua directiva de información no financiera, que España había incorporado con la Ley 11/2018. Sus principales novedades:</p>
<ul>
<li>Informes según las <strong>normas europeas de sostenibilidad (ESRS)</strong>, comparables entre empresas.</li>
<li><strong>Doble materialidad:</strong> la empresa debe informar tanto de cómo la sostenibilidad afecta a su valor (<strong>materialidad financiera</strong>) como de cómo su actividad afecta a las personas y al medio ambiente (<strong>materialidad de impacto</strong>).</li>
<li>La información debe <strong>verificarse</strong> externamente y se integra en el informe de gestión.</li>
</ul>
<p>En 2025 la Unión Europea aplazó la entrada en vigor para buena parte de las empresas y propuso reducir su alcance dentro del paquete de simplificación “Ómnibus”, por lo que conviene revisar los requisitos que aplican a cada empresa.</p>
<h3>El papel del consejo</h3>
<p>El consejo debe integrar la sostenibilidad en la estrategia y en el control de riesgos, aprobar la información de sostenibilidad con el mismo rigor que la financiera y vigilar el <strong>greenwashing</strong>, es decir, presentar una imagen más sostenible de lo que justifican los hechos.</p>
<div class="example">En 2022 la policía alemana registró las oficinas de la gestora DWS, filial de Deutsche Bank, por sospechas de exagerar los criterios ESG de sus fondos. En 2023 la SEC estadounidense le impuso una multa de 19 millones de dólares por esos hechos. El primer ejecutivo de DWS había dimitido en 2022.</div>
<div class="key">La información de sostenibilidad se rige ya por normas y verificación como la financiera. La doble materialidad mira en ambas direcciones.</div>`,
  caso: {
    titulo: 'Textil Arnoia: el primer informe de sostenibilidad',
    situacion: `<p>Una empresa textil con 1.500 empleados debe preparar su primer informe de sostenibilidad según las ESRS. Marketing ha preparado una campaña que presenta la marca como “100 % sostenible”.</p>`,
    dilema: `<p>El análisis de doble materialidad muestra impactos relevantes en el uso de agua de sus proveedores y en las condiciones laborales de algunas fábricas subcontratadas. Marketing teme que publicarlo dañe la marca.</p>`,
    pregunta: '¿Qué harías tú como presidente de la comisión de sostenibilidad?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada tipo de materialidad con su pregunta.',
      pairs: [['Materialidad financiera', '¿Cómo afecta la sostenibilidad al valor de la empresa?'], ['Materialidad de impacto', '¿Cómo afecta la empresa a las personas y al medio ambiente?'], ['Doble materialidad', 'Las dos preguntas a la vez']],
      explain: 'La CSRD exige mirar en las dos direcciones.' },
    { type: 'mcq', q: '¿Qué son las ESRS?',
      options: ['Un índice bursátil', 'Las normas europeas de información de sostenibilidad de la CSRD', 'Un sello voluntario de calidad', 'Un impuesto ambiental'],
      answer: 1,
      explain: 'Hacen que la información de sostenibilidad sea comparable entre empresas.' },
    { type: 'tf', q: 'Con la CSRD, la información de sostenibilidad debe ser verificada por un tercero.', answer: true,
      explain: 'La verificación externa acerca su rigor al de la información financiera.' },
    { type: 'mcq', q: '¿Qué es el greenwashing?',
      options: ['Reducir el consumo de agua', 'Presentar una imagen más sostenible de lo que justifican los hechos', 'Invertir en energías renovables', 'Publicar un informe de sostenibilidad'],
      answer: 1,
      explain: 'Además del daño reputacional, puede acarrear sanciones de los reguladores.' },
    { type: 'num', q: 'Una empresa evalúa 20 temas de sostenibilidad. 6 son materiales solo por impacto, 4 solo financieramente y 3 por ambas razones. ¿Cuántos temas debe incluir en su informe según la doble materialidad?', answer: 13, tol: 0.1,
      explain: '6 + 4 + 3 = 13. Basta con que un tema sea material en una de las dos dimensiones.' },
    { type: 'mcq', q: 'En Textil Arnoia, ¿qué recomendación es más sólida?',
      options: ['Publicar la campaña “100 % sostenible” y omitir los impactos', 'Retirar la campaña, informar con transparencia de los impactos materiales y presentar un plan de mejora con objetivos y plazos', 'Retrasar el informe indefinidamente', 'Publicar solo los datos positivos'],
      answer: 1,
      explain: 'Ocultar impactos materiales incumple la normativa y expone a la empresa a acusaciones de greenwashing.' },
    { type: 'open', q: '¿Cuáles serían los tres temas de sostenibilidad más materiales para tu empresa en cada una de las dos dimensiones?',
      guide: 'los temas de materialidad financiera, los de impacto, cómo se miden hoy, quién los supervisa en el consejo y qué objetivos propondrías.' }
  ],
  resumen: [
    'La CSRD exige informar con normas europeas, doble materialidad y verificación externa.',
    'La doble materialidad combina el efecto de la sostenibilidad en la empresa y el de la empresa en su entorno.',
    'El consejo debe supervisar la información de sostenibilidad y evitar el greenwashing.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 13,
  concept: `
<p>Un consejo que exige evaluar a los demás también debe <strong>evaluarse a sí mismo</strong>.</p>
<h3>Qué recomienda el Código de la CNMV</h3>
<ul>
<li>Evaluar <strong>cada año</strong> el funcionamiento del consejo, de sus comisiones, del presidente, del primer ejecutivo y la diversidad de su composición.</li>
<li>Contar con un <strong>consultor externo</strong> al menos <strong>cada tres años</strong>.</li>
<li>Aprobar un plan de acción para corregir las deficiencias detectadas.</li>
</ul>
<h3>Qué se evalúa</h3>
<ul>
<li>Composición, competencias y diversidad.</li>
<li>Calidad y antelación de la información.</li>
<li>Tiempo dedicado a la estrategia, los riesgos y la sucesión, frente al dedicado a temas rutinarios.</li>
<li>Calidad del debate: si se discrepa, si se escucha a todos, si el presidente dirige bien.</li>
<li>Contribución individual de cada consejero.</li>
</ul>
<h3>La cultura del consejo</h3>
<p>Jeffrey Sonnenfeld, en “What Makes Great Boards Great” (<em>Harvard Business Review</em>, 2002), observó que el consejo de Enron cumplía casi todas las buenas prácticas formales: consejeros prestigiosos, comisiones, independencia. Lo que distingue a los buenos consejos, concluyó, no es la estructura, sino un <strong>sistema social sólido</strong>: confianza, franqueza, discrepancia respetuosa, responsabilidad individual y evaluación del propio desempeño.</p>
<div class="example">Algunos consejos reservan unos minutos al final de cada reunión para una sesión sin ejecutivos y para preguntarse: ¿hemos dedicado el tiempo a lo importante? ¿Hemos discrepado lo suficiente? ¿Qué información nos ha faltado?</div>
<div class="key">Las buenas prácticas formales son necesarias, pero no bastan. Lo que hace grande a un consejo es su cultura de franqueza y responsabilidad.</div>`,
  caso: {
    titulo: 'Seguros Adaja: la primera evaluación externa',
    situacion: `<p>Un consultor externo ha evaluado el consejo de una aseguradora cotizada. Conclusiones: el consejo dedica el 70 % del tiempo a revisar informes de resultados y apenas un 10 % a la estrategia; dos consejeros casi nunca intervienen; no existe un plan de sucesión del primer ejecutivo.</p>`,
    dilema: `<p>El presidente quiere resumir el informe en un párrafo positivo para el informe anual de gobierno corporativo y “seguir adelante”.</p>`,
    pregunta: '¿Qué harías tú como presidente de la comisión de nombramientos?'
  },
  ex: [
    { type: 'num', q: 'Si un consejo sigue la recomendación de la CNMV de contar con un consultor externo al menos cada tres años, ¿cuántas evaluaciones externas tendrá, como mínimo, en 9 años?', answer: 3, tol: 0.1,
      explain: '9 / 3 = 3 evaluaciones externas. Los demás años, la evaluación es interna.' },
    { type: 'tf', q: 'Según Sonnenfeld, el consejo de Enron incumplía la mayoría de las buenas prácticas formales.', answer: false,
      explain: 'Las cumplía casi todas. Lo que fallaba era su sistema social: falta de franqueza y de cuestionamiento.' },
    { type: 'mcq', q: '¿Qué distingue a los buenos consejos según Sonnenfeld?',
      options: ['El número de comisiones', 'Un sistema social sólido: confianza, franqueza, discrepancia respetuosa y responsabilidad individual', 'La remuneración de los consejeros', 'La duración de las reuniones'],
      answer: 1,
      explain: 'La estructura es necesaria, pero la cultura es lo que marca la diferencia.' },
    { type: 'match', q: 'Empareja cada hallazgo de una evaluación con la medida correctora.',
      pairs: [['Poco tiempo para la estrategia', 'Sesión anual monográfica de estrategia y orden del día priorizado'], ['Consejeros que no intervienen', 'Evaluación individual y conversación del presidente con cada uno'], ['No hay plan de sucesión', 'Encargar a la comisión de nombramientos un plan con candidatos internos y externos']],
      explain: 'Cada hallazgo debe convertirse en una acción concreta con responsable y plazo.' },
    { type: 'order', q: 'Ordena el ciclo de evaluación del consejo.',
      items: ['Definir el alcance y elegir si será interna o externa', 'Recoger información con cuestionarios y entrevistas', 'Analizar los resultados y debatirlos en el consejo', 'Aprobar un plan de acción', 'Revisar el avance en la siguiente evaluación'],
      explain: 'La evaluación solo sirve si termina en un plan de acción y se revisa su cumplimiento.' },
    { type: 'mcq', q: 'En Seguros Adaja, ¿qué es lo más adecuado?',
      options: ['Resumir el informe en un párrafo positivo', 'Debatir el informe completo en el consejo, aprobar un plan de acción con responsables y plazos, e informar con transparencia de los hallazgos y las medidas', 'Cambiar de consultor', 'No publicar nada'],
      answer: 1,
      explain: 'Ocultar los hallazgos convierte la evaluación en un trámite y desaprovecha su valor.' },
    { type: 'open', q: 'Evalúa el último comité de dirección o consejo en el que participaste con los criterios de esta lección. ¿Qué tres mejoras propondrías?',
      guide: 'el tiempo dedicado a lo importante, la calidad de la información, la calidad del debate, la contribución de cada miembro y un plan de acción concreto.' }
  ],
  resumen: [
    'El consejo debe evaluarse cada año y con un consultor externo al menos cada tres años.',
    'La evaluación solo sirve si termina en un plan de acción.',
    'La cultura de franqueza y responsabilidad distingue a los grandes consejos.'
  ]
}

]);
