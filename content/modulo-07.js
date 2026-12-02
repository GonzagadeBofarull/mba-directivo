/* =========================================================
   MÓDULO 7 — Liderazgo, dirección de personas y cultura organizativa
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(7, [

/* ---------- 1 ---------- */
{
  minutes: 12,
  concept: `
<p>Un directivo es alguien que <strong>consigue resultados a través de otras personas</strong>. Eso cambia por completo la naturaleza del trabajo: el mejor ingeniero o el mejor vendedor no se convierte automáticamente en un buen director de ingenieros o de vendedores.</p>
<h3>Lo que hacen realmente los directivos</h3>
<p>Henry Mintzberg observó durante semanas a varios directores generales para su libro <em>The Nature of Managerial Work</em> (1973). Frente a la imagen del directivo que planifica con calma, encontró un trabajo <strong>fragmentado, rápido y oral</strong>: la mitad de sus actividades duraba menos de nueve minutos. Describió diez roles en tres grupos:</p>
<ul>
<li><strong>Interpersonales:</strong> representante, líder y enlace.</li>
<li><strong>Informativos:</strong> monitor, difusor y portavoz.</li>
<li><strong>Decisorios:</strong> emprendedor, gestor de crisis, asignador de recursos y negociador.</li>
</ul>
<h3>El apalancamiento directivo</h3>
<p>Andy Grove, consejero delegado de Intel, escribió en <em>High Output Management</em> (1983) que el resultado de un directivo es <strong>el resultado de su organización y de las organizaciones en las que influye</strong>. Por eso debe dedicar su tiempo a actividades de alto apalancamiento: formar, decidir bien, desbloquear a otros. Si un directivo dedica 4 horas a preparar una formación que mejora un 1 % la productividad de 10 personas que trabajan 2.000 horas al año, gana 200 horas de trabajo para la organización.</p>
<div class="example">En 2008 Google lanzó el Proyecto Oxygen para demostrar que los mandos intermedios no aportaban valor. Los datos mostraron lo contrario: los equipos con mejores jefes tenían menos rotación y mejores resultados. Google identificó los comportamientos de sus mejores directivos; el primero de la lista era <strong>ser un buen coach</strong>, y la pericia técnica aparecía en los últimos lugares.</div>
<div class="key">El paso de colaborador a directivo exige cambiar de fuente de valor: del propio trabajo al trabajo de los demás.</div>`,
  caso: {
    titulo: 'Software Ondina: el mejor programador, nuevo jefe',
    situacion: `<p>Una empresa de software ha ascendido a su mejor programadora a directora de un equipo de doce personas. Seis meses después sigue escribiendo buena parte del código crítico, trabaja sesenta horas a la semana y el equipo se queja de que no tiene tiempo para ellos.</p>`,
    dilema: `<p>Los plazos se cumplen gracias a ella, pero dos programadores valiosos han pedido el traslado. Si deja de programar, los plazos pueden resentirse durante meses mientras el equipo aprende.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo la ayudarías a convertirse en directiva?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué encontró Mintzberg al observar el trabajo de los directores generales?',
      options: ['Que dedicaban la mayor parte del tiempo a planificar con calma', 'Un trabajo fragmentado, rápido y mayoritariamente oral', 'Que delegaban todas las decisiones', 'Que trabajaban sobre todo con informes escritos'],
      answer: 1,
      explain: 'La mitad de sus actividades duraba menos de nueve minutos y la mayor parte de la información circulaba de forma oral.' },
    { type: 'match', q: 'Empareja cada rol de Mintzberg con su grupo.',
      pairs: [['Enlace', 'Interpersonal'], ['Portavoz', 'Informativo'], ['Asignador de recursos', 'Decisorio']],
      explain: 'Los diez roles se agrupan en interpersonales, informativos y decisorios.' },
    { type: 'num', q: 'Un directivo dedica 4 horas a una formación que mejora un 1 % la productividad de 10 personas que trabajan 2.000 horas al año cada una. ¿Cuántas horas de trabajo gana la organización en un año?', answer: 200, tol: 0.5, unit: 'h',
      explain: '10 × 2.000 × 1 % = 200 horas, por 4 horas de inversión: un apalancamiento de 50 a 1.' },
    { type: 'tf', q: 'Según el Proyecto Oxygen de Google, la pericia técnica era el comportamiento más importante de los mejores jefes.', answer: false,
      explain: 'El primer comportamiento era ser un buen coach. La pericia técnica aparecía al final de la lista.' },
    { type: 'mcq', q: 'Según Andy Grove, ¿cuál es el resultado de un directivo?',
      options: ['Las horas que trabaja', 'El resultado de su organización y de las organizaciones en las que influye', 'El número de decisiones que toma', 'Su propia productividad individual'],
      answer: 1,
      explain: 'Por eso las actividades de alto apalancamiento, como formar o desbloquear a otros, valen más que el trabajo individual.' },
    { type: 'mcq', q: 'En Software Ondina, ¿qué recomendación es más coherente con lo aprendido?',
      options: ['Que siga programando para garantizar los plazos', 'Que deje progresivamente el código crítico, delegue con apoyo y dedique tiempo a desarrollar al equipo, aceptando un coste temporal', 'Devolverla a su puesto anterior', 'Contratar más programadores'],
      answer: 1,
      explain: 'Su valor como directiva está en multiplicar la capacidad del equipo, no en sustituirlo.' },
    { type: 'open', q: '¿En qué actividades de alto apalancamiento deberías invertir más tiempo y cuáles de bajo apalancamiento podrías delegar o eliminar?',
      guide: 'un análisis honesto de tu agenda, qué tareas solo puedes hacer tú, cuáles multiplican el trabajo de otros y qué delegarías, con qué apoyo y con qué riesgo.' }
  ],
  resumen: [
    'Un directivo consigue resultados a través de otras personas.',
    'El trabajo directivo real es fragmentado y oral, y combina roles interpersonales, informativos y decisorios.',
    'El valor del directivo está en las actividades de alto apalancamiento, como desarrollar a otros.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 14,
  concept: `
<p>¿Por qué trabajan las personas y por qué ponen más o menos esfuerzo? Las teorías de la motivación dan respuestas complementarias.</p>
<h3>Teorías clásicas</h3>
<ul>
<li><strong>Maslow (1943):</strong> una jerarquía de necesidades, desde las fisiológicas hasta la autorrealización.</li>
<li><strong>Herzberg (1959):</strong> los <strong>factores higiénicos</strong> (salario, condiciones, supervisión) evitan la insatisfacción, pero no motivan; los <strong>motivadores</strong> (logro, reconocimiento, responsabilidad, el propio trabajo) generan satisfacción.</li>
<li><strong>Deci y Ryan, teoría de la autodeterminación:</strong> la motivación intrínseca florece cuando se satisfacen tres necesidades: <strong>autonomía, competencia y relación</strong>. Daniel Pink la popularizó en <em>Drive</em> como autonomía, maestría y propósito.</li>
</ul>
<h3>El modelo de Juan Antonio Pérez López (IESE)</h3>
<p>Pérez López distinguió tres tipos de motivos:</p>
<ul>
<li><strong>Extrínsecos:</strong> lo que se recibe del exterior por actuar (salario, reconocimiento).</li>
<li><strong>Intrínsecos:</strong> lo que la persona obtiene en sí misma al actuar (aprendizaje, satisfacción, dominio de una tarea).</li>
<li><strong>Trascendentes:</strong> el efecto de la acción sobre otras personas (servir a los clientes, a los compañeros, a la sociedad).</li>
</ul>
<p>Paralelamente, propuso evaluar a la organización con tres criterios: <strong>eficacia</strong> (logra resultados), <strong>atractividad</strong> (las personas aprenden y disfrutan con su trabajo) y <strong>unidad</strong> (las personas se identifican con la misión y confían en la dirección). Una empresa que solo atiende a la eficacia puede obtener resultados a corto plazo mientras se debilita por dentro.</p>
<div class="example">Las encuestas anuales de Gallup indican que, en el mundo, solo alrededor de una de cada cinco personas se siente comprometida con su trabajo. La rotación tiene un coste alto: sustituir a un empleado puede costar desde la mitad hasta más de su salario anual en selección, formación y productividad perdida.</div>
<div class="key">El dinero es necesario, pero no basta. Las organizaciones más sólidas cuidan también lo que las personas aprenden y aquello a lo que sirven.</div>`,
  caso: {
    titulo: 'Clínicas Dentales Alba: el bonus que no funciona',
    situacion: `<p>Una cadena de clínicas dentales introdujo un bonus por facturación para sus odontólogos. La facturación ha subido un 8 %, pero las reclamaciones por tratamientos innecesarios han aumentado y tres de los mejores profesionales se han marchado diciendo que “ya no reconocen la empresa”.</p>`,
    dilema: `<p>El director financiero quiere mantener el bonus, que ha mejorado los resultados. El director médico propone sustituirlo por indicadores de calidad clínica y satisfacción del paciente, más tiempo de formación y una mayor participación en las decisiones clínicas.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué motivos estás activando y cuáles estás dañando?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada tipo de motivo de Pérez López con un ejemplo.',
      pairs: [['Extrínseco', 'Cobrar un bonus por objetivos'], ['Intrínseco', 'Aprender a dominar una técnica nueva'], ['Trascendente', 'Mejorar la salud de un paciente']],
      explain: 'Los motivos trascendentes se refieren al efecto de la propia acción sobre otras personas.' },
    { type: 'mcq', q: 'Según Herzberg, ¿qué efecto tiene una subida de salario?',
      options: ['Es el principal motivador a largo plazo', 'Es un factor higiénico: evita la insatisfacción, pero no genera por sí sola motivación duradera', 'No tiene ningún efecto', 'Solo motiva a los directivos'],
      answer: 1,
      explain: 'Los motivadores son el logro, el reconocimiento, la responsabilidad y el propio trabajo.' },
    { type: 'order', q: 'Ordena los niveles de la jerarquía de Maslow, de la base a la cima.',
      items: ['Fisiológicas', 'Seguridad', 'Pertenencia', 'Estima', 'Autorrealización'],
      explain: 'Maslow sostuvo que las necesidades superiores cobran fuerza cuando las inferiores están razonablemente cubiertas.' },
    { type: 'num', q: 'Una empresa de 200 empleados tiene una rotación anual del 15 %. Si cada salida cuesta la mitad de un salario medio de 40.000 €, ¿cuánto cuesta la rotación al año (en €)?', answer: 600000, tol: 1, unit: '€',
      explain: '200 × 15 % = 30 salidas × 20.000 € = 600.000 € al año.' },
    { type: 'tf', q: 'Según la teoría de la autodeterminación, la autonomía, la competencia y la relación con otros favorecen la motivación intrínseca.', answer: true,
      explain: 'Deci y Ryan identificaron esas tres necesidades psicológicas básicas.' },
    { type: 'mcq', q: 'En el modelo de Pérez López, ¿qué mide la “unidad” de una organización?',
      options: ['Su cuota de mercado', 'El grado en que las personas se identifican con la misión y confían en la dirección', 'La uniformidad de los procesos', 'El número de sedes'],
      answer: 1,
      explain: 'Eficacia, atractividad y unidad son los tres criterios para evaluar una organización.' },
    { type: 'open', q: '¿Qué motivos extrínsecos, intrínsecos y trascendentes activa hoy tu organización? ¿Hay algún sistema que esté dañando uno de ellos?',
      guide: 'ejemplos concretos de cada tipo de motivo, sistemas de incentivos o prácticas que los refuerzan o erosionan, y qué cambiarías para mejorar la atractividad y la unidad.' }
  ],
  resumen: [
    'Herzberg: el salario evita la insatisfacción; el logro y la responsabilidad motivan.',
    'Pérez López: motivos extrínsecos, intrínsecos y trascendentes.',
    'Una organización sana es eficaz, atractiva y unida, no solo eficaz.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 13,
  concept: `
<p>El estudio del liderazgo ha pasado de buscar <strong>rasgos</strong> innatos a analizar <strong>comportamientos</strong> y, después, a entender qué estilo funciona en cada <strong>situación</strong>.</p>
<h3>Liderazgo situacional</h3>
<p>Paul Hersey y Ken Blanchard propusieron adaptar el estilo a la madurez del colaborador para una tarea concreta:</p>
<ol>
<li><strong>Dirigir:</strong> mucha orientación y poco apoyo, para quien empieza y está motivado pero no sabe.</li>
<li><strong>Persuadir (entrenar):</strong> mucha orientación y mucho apoyo, para quien está aprendiendo y se desanima.</li>
<li><strong>Participar (apoyar):</strong> poca orientación y mucho apoyo, para quien sabe pero duda.</li>
<li><strong>Delegar:</strong> poca orientación y poco apoyo, para quien sabe y está comprometido.</li>
</ol>
<h3>Liderazgo transformacional</h3>
<p>James MacGregor Burns (1978) distinguió el liderazgo <strong>transaccional</strong> (intercambio de recompensas por resultados) del <strong>transformacional</strong>, que eleva las aspiraciones de los colaboradores. Bernard Bass describió sus cuatro componentes: influencia idealizada, motivación inspiradora, estimulación intelectual y consideración individualizada.</p>
<h3>Liderazgo de servicio y nivel 5</h3>
<p>Robert Greenleaf (1970) propuso el <strong>liderazgo de servicio</strong>: el líder existe para que los demás crezcan. Jim Collins, en <em>Good to Great</em> (2001), encontró que los directivos de las empresas que pasaron de buenas a excelentes combinaban <strong>humildad personal y una voluntad profesional férrea</strong>: el líder de nivel 5.</p>
<h3>Los seis estilos de Goleman</h3>
<p>Daniel Goleman (2000) identificó seis estilos: coercitivo, orientativo, afiliativo, participativo, ejemplarizante y coach. Los mejores líderes no tienen uno, sino que <strong>alternan</strong> según la situación.</p>
<div class="example">Cuando Satya Nadella se convirtió en consejero delegado de Microsoft en 2014, sustituyó una cultura de “saberlo todo” por una de “aprenderlo todo”, inspirada en la mentalidad de crecimiento de Carol Dweck. Combinó una visión clara (la nube primero) con empatía y escucha. En una década, Microsoft multiplicó varias veces su valor en bolsa.</div>
<div class="key">No hay un estilo de liderazgo mejor en abstracto. El buen líder diagnostica la situación y adapta su estilo, sin perder sus valores.</div>`,
  caso: {
    titulo: 'Hoteles Costa Brava: el nuevo director del hotel',
    situacion: `<p>Un director de hotel con un estilo muy directivo ha logrado sacar de pérdidas un establecimiento en dos años. El grupo lo traslada a su hotel de lujo, con un equipo veterano y muy profesional, orgulloso de su autonomía.</p>`,
    dilema: `<p>A los tres meses, el jefe de cocina y la gobernanta, dos referentes del hotel, han amenazado con marcharse. El director sostiene que su método funciona y que solo necesita tiempo para que el equipo se adapte.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué le dirías a este director sobre su estilo?'
  },
  ex: [
    { type: 'order', q: 'Ordena los estilos de Hersey y Blanchard según aumenta la madurez del colaborador.',
      items: ['Dirigir', 'Persuadir', 'Participar', 'Delegar'],
      explain: 'A medida que el colaborador gana competencia y compromiso, el líder reduce la orientación y después el apoyo.' },
    { type: 'mcq', q: 'Un colaborador domina la tarea, pero duda de sí mismo tras un error. ¿Qué estilo situacional es más adecuado?',
      options: ['Dirigir', 'Persuadir', 'Participar (apoyar)', 'Delegar'],
      answer: 2,
      explain: 'Sabe hacerlo; necesita apoyo y confianza, no instrucciones.' },
    { type: 'match', q: 'Empareja cada enfoque de liderazgo con su idea central.',
      pairs: [['Transaccional', 'Recompensas a cambio de resultados'], ['Transformacional', 'Elevar las aspiraciones de los colaboradores'], ['De servicio', 'El líder existe para que los demás crezcan'], ['Nivel 5', 'Humildad personal y voluntad profesional férrea']],
      explain: 'Son enfoques complementarios: un buen directivo combina elementos de varios.' },
    { type: 'tf', q: 'Según Goleman, los líderes más eficaces dominan un único estilo y lo aplican de forma consistente.', answer: false,
      explain: 'Los más eficaces alternan entre varios estilos según la situación.' },
    { type: 'mcq', q: 'En Hoteles Costa Brava, ¿cuál es el principal error del director?',
      options: ['Ser poco exigente', 'Aplicar un estilo directivo a un equipo veterano y competente que necesita autonomía', 'No conocer el sector', 'Tener poca experiencia'],
      answer: 1,
      explain: 'El estilo que funcionó en una crisis no encaja con un equipo maduro. Con profesionales así, conviene participar o delegar.' },
    { type: 'mcq', q: '¿Qué caracterizó el cambio de cultura de Satya Nadella en Microsoft?',
      options: ['Más control y más competencia interna', 'Pasar de una cultura de saberlo todo a una de aprenderlo todo, con una visión clara y más empatía', 'Reducir la inversión en tecnología', 'Centralizar todas las decisiones en el consejero delegado'],
      answer: 1,
      explain: 'Nadella combinó visión estratégica y una cultura basada en la mentalidad de crecimiento.' },
    { type: 'open', q: '¿Cuál es tu estilo de liderazgo predominante? Piensa en dos colaboradores distintos: ¿qué estilo necesitaría cada uno ahora mismo?',
      guide: 'tu estilo por defecto, la competencia y el compromiso de cada colaborador en una tarea concreta, el estilo adecuado y qué te cuesta cambiar.' }
  ],
  resumen: [
    'El liderazgo situacional adapta orientación y apoyo a la madurez del colaborador.',
    'El liderazgo transformacional eleva aspiraciones; el de servicio pone a los demás en el centro.',
    'Los mejores líderes alternan estilos según la situación sin perder sus valores.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 13,
  concept: `
<p>Daniel Goleman popularizó en 1995 el concepto de <strong>inteligencia emocional</strong> y sostuvo después que, en los puestos directivos, pesa tanto o más que la capacidad técnica o intelectual. Sus cinco componentes:</p>
<ul>
<li><strong>Autoconciencia:</strong> conocer las propias emociones, fortalezas, debilidades y su efecto en los demás.</li>
<li><strong>Autorregulación:</strong> controlar los impulsos y pensar antes de actuar.</li>
<li><strong>Motivación:</strong> impulso por lograr metas más allá del dinero o el estatus.</li>
<li><strong>Empatía:</strong> entender el punto de vista y las emociones de los demás.</li>
<li><strong>Habilidades sociales:</strong> construir relaciones y redes, influir y gestionar conflictos.</li>
</ul>
<h3>Nos conocemos peor de lo que creemos</h3>
<p>La psicóloga Tasha Eurich encontró que alrededor del 95 % de las personas cree ser consciente de sí misma, pero solo entre el 10 % y el 15 % lo es realmente. Además, la autoconciencia de los directivos tiende a <strong>disminuir</strong> a medida que ascienden: cada vez reciben menos feedback sincero.</p>
<h3>La ventana de Johari</h3>
<p>Joseph Luft y Harrington Ingham (1955) propusieron una matriz con cuatro áreas: <strong>abierta</strong> (lo que sé de mí y los demás también saben), <strong>ciega</strong> (lo que los demás ven y yo no), <strong>oculta</strong> (lo que sé y no muestro) y <strong>desconocida</strong>. El feedback reduce el área ciega; la apertura reduce la oculta.</p>
<h3>Herramientas</h3>
<p>La <strong>evaluación 360°</strong> compara la autoevaluación con la de jefes, compañeros y colaboradores. Las grandes diferencias entre cómo se ve uno y cómo le ven los demás señalan el área ciega. Otras prácticas: pedir feedback concreto, llevar un diario de decisiones y emociones y crear una pausa entre estímulo y respuesta.</p>
<div class="example">Muchos programas de desarrollo directivo, como los de IESE o Columbia, empiezan con una evaluación 360° precisamente porque los directivos suelen sobrestimar su capacidad de escucha y su impacto positivo en el equipo.</div>
<div class="key">No se puede dirigir bien a otros sin dirigirse antes a uno mismo. La autoconciencia se construye con feedback honesto, no con introspección solitaria.</div>`,
  caso: {
    titulo: 'Ingeniería Torreblanca: el 360° que dolió',
    situacion: `<p>La directora de operaciones de una ingeniería, muy respetada por sus resultados, se valoró con un 4,6 sobre 5 en “escucha y apertura a otras opiniones”. Sus colaboradores le dieron un 2,7. Los comentarios hablaban de reuniones en las que nadie se atreve a contradecirla.</p>`,
    dilema: `<p>Ella considera que el resultado refleja el malestar por las exigencias de un año difícil. Es candidata a dirigir la compañía en dos años, pero el consejo valora mucho la capacidad de crear equipo.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo le plantearías la conversación y qué plan de desarrollo propondrías?'
  },
  ex: [
    { type: 'num', q: 'La directora se valoró con un 4,6 en escucha y sus colaboradores con un 2,7. ¿Cuál es la diferencia entre su autoevaluación y la de su equipo?', answer: 1.9, tol: 0.01, unit: 'puntos',
      explain: '4,6 − 2,7 = 1,9 puntos: una diferencia muy grande, que señala un área ciega importante.' },
    { type: 'match', q: 'Empareja cada área de la ventana de Johari con su descripción.',
      pairs: [['Abierta', 'Lo que yo sé de mí y los demás también saben'], ['Ciega', 'Lo que los demás ven de mí y yo no'], ['Oculta', 'Lo que sé de mí y no muestro'], ['Desconocida', 'Lo que ni yo ni los demás sabemos']],
      explain: 'El feedback reduce el área ciega y la apertura reduce la oculta.' },
    { type: 'tf', q: 'Según Tasha Eurich, la autoconciencia de los directivos tiende a aumentar a medida que ascienden.', answer: false,
      explain: 'Suele disminuir: cuanto más poder, menos feedback sincero se recibe.' },
    { type: 'mcq', q: '¿Cuál de estos NO es uno de los cinco componentes de la inteligencia emocional de Goleman?',
      options: ['Autoconciencia', 'Empatía', 'Coeficiente intelectual', 'Autorregulación'],
      answer: 2,
      explain: 'Los cinco componentes son autoconciencia, autorregulación, motivación, empatía y habilidades sociales.' },
    { type: 'mcq', q: 'En Ingeniería Torreblanca, ¿cuál es la mejor forma de empezar?',
      options: ['Descartar el resultado como fruto de un año difícil', 'Una conversación privada con datos concretos, que la ayude a entender su impacto y a pedir feedback directamente a su equipo', 'Comunicar el resultado al consejo', 'Cambiar a los colaboradores que la evaluaron mal'],
      answer: 1,
      explain: 'Explicar la diferencia como fruto de las circunstancias es una reacción defensiva habitual. El primer paso es entender el impacto real.' },
    { type: 'order', q: 'Ordena los pasos para trabajar un área ciega detectada en un 360°.',
      items: ['Recibir el resultado sin justificarse', 'Pedir ejemplos concretos a personas de confianza', 'Elegir uno o dos comportamientos que cambiar', 'Comunicar al equipo el compromiso de cambio', 'Pedir feedback periódico sobre el avance'],
      explain: 'Comunicar el compromiso hace visible el esfuerzo y ayuda a que los demás perciban el cambio.' },
    { type: 'open', q: '¿Qué crees que forma parte de tu área ciega como directivo? ¿A quién podrías pedir feedback honesto esta semana y qué le preguntarías?',
      guide: 'una hipótesis concreta, personas que te digan la verdad, preguntas específicas sobre comportamientos y cómo recibirías la respuesta sin defenderte.' }
  ],
  resumen: [
    'La inteligencia emocional: autoconciencia, autorregulación, motivación, empatía y habilidades sociales.',
    'Casi todos nos creemos conscientes de nosotros mismos y pocos lo somos.',
    'El feedback honesto, como el 360°, reduce el área ciega.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 13,
  concept: `
<p>Jon Katzenbach y Douglas Smith definieron en <em>The Wisdom of Teams</em> (1993) un equipo como <strong>un pequeño número de personas con habilidades complementarias, comprometidas con un propósito común, unos objetivos y un enfoque de trabajo, de los que se consideran mutuamente responsables</strong>. Un grupo de personas que reportan al mismo jefe no es necesariamente un equipo.</p>
<h3>El tamaño importa</h3>
<p>Los canales de comunicación crecen con n × (n − 1) / 2: un equipo de 6 personas tiene 15; uno de 10, 45. Amazon popularizó la regla de los <strong>equipos de dos pizzas</strong>: si dos pizzas no bastan para alimentar al equipo, es demasiado grande.</p>
<h3>Las etapas de Tuckman</h3>
<p>Bruce Tuckman (1965) describió cómo evolucionan los equipos: <strong>formación</strong> (cortesía e incertidumbre), <strong>conflicto</strong> (choque de ideas y de roles), <strong>normalización</strong> (acuerdos sobre cómo trabajar) y <strong>desempeño</strong>. Más tarde añadió la <strong>disolución</strong>.</p>
<h3>Las cinco disfunciones de Lencioni</h3>
<p>Patrick Lencioni (2002) describió una pirámide de disfunciones, de la base a la cima:</p>
<ol>
<li><strong>Ausencia de confianza:</strong> nadie se muestra vulnerable.</li>
<li><strong>Temor al conflicto:</strong> armonía artificial y debates evitados.</li>
<li><strong>Falta de compromiso:</strong> sin debate real, no hay adhesión a las decisiones.</li>
<li><strong>Evitación de responsabilidades:</strong> nadie exige a los compañeros.</li>
<li><strong>Falta de atención a los resultados:</strong> priman el ego o el área de cada uno.</li>
</ol>
<div class="example">Muchos comités de dirección son, en realidad, reuniones de jefes de área que defienden su presupuesto. Lencioni insistía en que el “primer equipo” de un directivo debe ser el comité al que pertenece con sus pares, no el área que dirige.</div>
<div class="key">Un equipo de alto rendimiento se construye sobre la confianza, que permite el conflicto productivo, el compromiso y la exigencia mutua.</div>`,
  caso: {
    titulo: 'Grupo Editorial Brezo: el comité que no decide',
    situacion: `<p>El comité de dirección de un grupo editorial tiene nueve miembros. Las reuniones son cordiales, pero las decisiones difíciles se aplazan, y después cada director comenta en los pasillos que no estaba de acuerdo. Varios acuerdos no se han llegado a aplicar.</p>`,
    dilema: `<p>El consejero delegado se plantea reducir el comité a cinco personas, lo que molestaría a cuatro directores veteranos. Otra opción es trabajar la dinámica del comité con un facilitador externo durante seis meses.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué disfunciones observas y por cuál empezarías?'
  },
  ex: [
    { type: 'num', q: '¿Cuántos canales de comunicación hay en un equipo de 10 personas?', answer: 45, tol: 0.05, unit: 'canales',
      explain: '10 × 9 / 2 = 45 canales.' },
    { type: 'num', q: '¿Y en un equipo de 6 personas?', answer: 15, tol: 0.05, unit: 'canales',
      explain: '6 × 5 / 2 = 15. Pasar de 10 a 6 personas reduce los canales a un tercio.' },
    { type: 'order', q: 'Ordena las disfunciones de Lencioni desde la base de la pirámide.',
      items: ['Ausencia de confianza', 'Temor al conflicto', 'Falta de compromiso', 'Evitación de responsabilidades', 'Falta de atención a los resultados'],
      explain: 'Cada disfunción se apoya en la anterior. Sin confianza no hay conflicto productivo.' },
    { type: 'order', q: 'Ordena las etapas de desarrollo de un equipo según Tuckman.',
      items: ['Formación', 'Conflicto', 'Normalización', 'Desempeño'],
      explain: 'La etapa de conflicto es necesaria: los equipos que la evitan no alcanzan el desempeño.' },
    { type: 'mcq', q: 'En el comité de Grupo Editorial Brezo, las decisiones se aplazan y se critican después en los pasillos. ¿Qué disfunciones de base revela?',
      options: ['Exceso de conflicto', 'Ausencia de confianza y temor al conflicto, que impiden el compromiso real', 'Falta de talento', 'Exceso de foco en los resultados'],
      answer: 1,
      explain: 'La cordialidad aparente y el desacuerdo en los pasillos son el síntoma típico de la armonía artificial.' },
    { type: 'tf', q: 'Según Katzenbach y Smith, un grupo de personas que dependen del mismo jefe forma necesariamente un equipo.', answer: false,
      explain: 'Un equipo requiere propósito común, objetivos y responsabilidad mutua.' },
    { type: 'open', q: 'Piensa en el equipo más importante del que formas parte. ¿En qué nivel de la pirámide de Lencioni está su principal disfunción y qué harías para corregirla?',
      guide: 'síntomas concretos, la disfunción de base que los explica, una acción del líder para modelar el comportamiento deseado y cómo medir el avance.' }
  ],
  resumen: [
    'Un equipo tiene propósito común, objetivos y responsabilidad mutua; un grupo no.',
    'El tamaño importa: los canales de comunicación crecen con n × (n − 1) / 2.',
    'La base de un equipo de alto rendimiento es la confianza, que permite el conflicto productivo.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 13,
  concept: `
<p>Amy Edmondson, profesora de Harvard, definió la <strong>seguridad psicológica</strong> como la creencia compartida de que en el equipo se puede asumir riesgos interpersonales: preguntar, admitir errores, discrepar o proponer ideas sin temor a ser castigado o humillado.</p>
<h3>El hallazgo inesperado</h3>
<p>En los años noventa, Edmondson estudiaba los errores de medicación en hospitales. Esperaba que los mejores equipos cometieran menos errores, pero encontró que <strong>registraban más</strong>. La razón: en esos equipos la gente se atrevía a informar de ellos y, por tanto, aprendía. En los equipos con miedo, los errores se ocultaban.</p>
<h3>El Proyecto Aristóteles de Google</h3>
<p>Entre 2012 y 2015, Google estudió más de 180 equipos para entender qué los hacía eficaces. La composición del equipo importaba poco; lo decisivo era <strong>cómo trabajaban juntos</strong>. Identificó cinco factores, por orden de importancia: <strong>seguridad psicológica</strong>, fiabilidad, estructura y claridad, significado e impacto.</p>
<h3>Seguridad no es comodidad</h3>
<p>Edmondson cruza seguridad psicológica y exigencia:</p>
<ul>
<li>Baja seguridad y baja exigencia: <strong>apatía</strong>.</li>
<li>Alta seguridad y baja exigencia: <strong>comodidad</strong>.</li>
<li>Baja seguridad y alta exigencia: <strong>ansiedad</strong>.</li>
<li>Alta seguridad y alta exigencia: <strong>aprendizaje y alto rendimiento</strong>.</li>
</ul>
<div class="example">En 2003 el transbordador Columbia se desintegró al regresar a la Tierra. Durante la misión, algunos ingenieros sospechaban que un impacto de espuma había dañado el ala y quisieron obtener imágenes, pero sus dudas no prosperaron en una cultura jerárquica que los desanimaba a insistir. La comisión de investigación señaló que la cultura organizativa de la NASA había contribuido al accidente tanto como la causa técnica.</div>
<div class="key">El líder crea seguridad psicológica cuando enmarca el trabajo como aprendizaje, reconoce su propia falibilidad y responde con aprecio cuando alguien plantea un problema.</div>`,
  caso: {
    titulo: 'Laboratorios Nereida: el error que nadie contó',
    situacion: `<p>En una farmacéutica se descubre que un lote se fabricó con un parámetro fuera de especificación. Dos técnicos lo habían detectado, pero no lo comunicaron porque el último compañero que informó de un error fue sancionado públicamente.</p>`,
    dilema: `<p>El director de planta quiere sancionar a los dos técnicos para “dejar claro que esto no puede repetirse”. La directora de calidad advierte de que eso confirmará a toda la plantilla que es mejor callar.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo distinguirías la responsabilidad individual del problema cultural?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué descubrió Edmondson en su estudio sobre errores en hospitales?',
      options: ['Que los mejores equipos no cometían errores', 'Que los mejores equipos registraban más errores porque se atrevían a informar de ellos y aprendían', 'Que los errores dependían solo de la experiencia', 'Que los equipos con miedo cometían menos errores'],
      answer: 1,
      explain: 'Un mayor número de errores registrados reflejaba un entorno en el que se podía hablar, no peores profesionales.' },
    { type: 'order', q: 'Ordena los cinco factores del Proyecto Aristóteles por orden de importancia.',
      items: ['Seguridad psicológica', 'Fiabilidad', 'Estructura y claridad', 'Significado', 'Impacto'],
      explain: 'La seguridad psicológica era la base sobre la que se apoyaban los demás factores.' },
    { type: 'match', q: 'Empareja cada combinación con la zona de Edmondson.',
      pairs: [['Alta seguridad y baja exigencia', 'Comodidad'], ['Baja seguridad y alta exigencia', 'Ansiedad'], ['Alta seguridad y alta exigencia', 'Aprendizaje'], ['Baja seguridad y baja exigencia', 'Apatía']],
      explain: 'La seguridad psicológica no sustituye a la exigencia: la hace sostenible.' },
    { type: 'tf', q: 'La seguridad psicológica significa que en el equipo no se exigen resultados para que todos estén cómodos.', answer: false,
      explain: 'Eso es la zona de comodidad. El alto rendimiento combina seguridad y exigencia.' },
    { type: 'num', q: 'Cinco miembros de un equipo valoran de 1 a 7 la frase “en este equipo se pueden plantear problemas difíciles”: 5, 6, 4, 3 y 6. ¿Cuál es la media?', answer: 4.8, tol: 0.01,
      explain: '(5 + 6 + 4 + 3 + 6) / 5 = 24 / 5 = 4,8. La dispersión también importa: alguien puntúa 3.' },
    { type: 'mcq', q: 'En Laboratorios Nereida, ¿qué respuesta construye mejor una cultura de calidad?',
      options: ['Sancionar públicamente a los técnicos', 'Analizar por qué callaron, cambiar la respuesta de la dirección ante los errores y separar los errores honestos de las infracciones deliberadas', 'Ignorar lo ocurrido', 'Instalar más controles automáticos y no hablar del tema'],
      answer: 1,
      explain: 'Sancionar refuerza el silencio. Una cultura justa distingue entre errores, conductas de riesgo e infracciones deliberadas.' },
    { type: 'open', q: '¿Qué ocurre en tu equipo cuando alguien comete un error o trae una mala noticia? ¿Qué podrías hacer tú, como líder, para aumentar la seguridad psicológica sin bajar la exigencia?',
      guide: 'cómo reaccionas personalmente ante las malas noticias, ejemplos recientes, cómo enmarcar el trabajo como aprendizaje, cómo reconocer tus propios errores y cómo mantener la exigencia.' }
  ],
  resumen: [
    'La seguridad psicológica permite preguntar, discrepar y admitir errores sin miedo.',
    'Fue el factor más importante de los equipos eficaces en el Proyecto Aristóteles de Google.',
    'Combinada con exigencia, genera aprendizaje y alto rendimiento.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 13,
  concept: `
<p>La cultura organizativa es, en palabras de Edgar Schein (MIT), el conjunto de <strong>supuestos básicos compartidos</strong> que un grupo ha aprendido al resolver sus problemas y que se transmiten a los nuevos miembros como la forma correcta de pensar y actuar.</p>
<h3>Los tres niveles de Schein</h3>
<ol>
<li><strong>Artefactos:</strong> lo visible —oficinas, vestimenta, ritos, lenguaje, procesos—. Fácil de ver, difícil de interpretar.</li>
<li><strong>Valores declarados:</strong> lo que la organización dice que valora —misión, valores, códigos—.</li>
<li><strong>Supuestos básicos:</strong> creencias inconscientes que realmente guían el comportamiento. Es el nivel más profundo y el más difícil de cambiar.</li>
</ol>
<p>Cuando los valores declarados y los supuestos básicos no coinciden, las personas siguen los supuestos. Una empresa puede proclamar “las personas primero” mientras promociona a quien consigue resultados a cualquier precio.</p>
<h3>El marco de valores en competencia</h3>
<p>Kim Cameron y Robert Quinn clasifican las culturas en cuatro tipos: <strong>clan</strong> (colaboración, como una familia), <strong>adhocracia</strong> (innovación y riesgo), <strong>mercado</strong> (competencia y resultados) y <strong>jerarquía</strong> (control, procesos y estabilidad). Ninguna es mejor en abstracto; cada estrategia requiere una combinación distinta.</p>
<h3>Cómo se transmite la cultura</h3>
<p>Schein señaló que los mecanismos más poderosos son <strong>a qué prestan atención los líderes, cómo reaccionan ante las crisis, a quién recompensan y promocionan, y a quién contratan y despiden</strong>. Los documentos de valores importan mucho menos.</p>
<div class="example">En 2017 la ingeniera Susan Fowler publicó un relato sobre el acoso y la cultura tóxica que había sufrido en Uber, donde se toleraba a los empleados de alto rendimiento comportamientos inaceptables. La investigación posterior llevó a la salida de más de veinte empleados y a la dimisión del fundador y consejero delegado, Travis Kalanick. Los supuestos reales de la empresa —crecer a toda costa— pesaban más que cualquier valor escrito.</div>
<div class="key">La cultura es lo que la gente hace cuando nadie la mira. Se cambia con comportamientos de los líderes y decisiones sobre personas, no con carteles.</div>`,
  caso: {
    titulo: 'Seguros Cantábrico: los valores en la pared',
    situacion: `<p>Una aseguradora ha lanzado unos nuevos valores corporativos —“cliente, innovación y colaboración”— con una gran campaña interna. Un año después, la encuesta de clima muestra que los empleados perciben la empresa como jerárquica, lenta y centrada en el control.</p>`,
    dilema: `<p>El director de un área comercial que supera sus objetivos es conocido por maltratar a su equipo y bloquear iniciativas de otras áreas. Acaba de ser propuesto para un ascenso a la dirección comercial de todo el grupo.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué mensaje cultural enviaría cada decisión posible?'
  },
  ex: [
    { type: 'order', q: 'Ordena los niveles de la cultura de Schein, del más visible al más profundo.',
      items: ['Artefactos', 'Valores declarados', 'Supuestos básicos'],
      explain: 'Los supuestos básicos son inconscientes y son los que realmente guían el comportamiento.' },
    { type: 'match', q: 'Empareja cada tipo de cultura de Cameron y Quinn con su rasgo principal.',
      pairs: [['Clan', 'Colaboración y sentido de familia'], ['Adhocracia', 'Innovación y asunción de riesgos'], ['Mercado', 'Competencia y orientación a resultados'], ['Jerarquía', 'Control, procesos y estabilidad']],
      explain: 'Cada estrategia requiere una combinación distinta de estos rasgos.' },
    { type: 'mcq', q: 'Según Schein, ¿cuál es uno de los mecanismos más poderosos para transmitir la cultura?',
      options: ['Publicar un documento de valores', 'A quién recompensan, promocionan y despiden los líderes', 'El diseño de las oficinas', 'Las campañas de comunicación interna'],
      answer: 1,
      explain: 'Las decisiones sobre personas muestran qué se valora de verdad.' },
    { type: 'tf', q: 'Cuando los valores declarados y los supuestos básicos no coinciden, las personas tienden a guiarse por los supuestos básicos.', answer: true,
      explain: 'Los supuestos básicos reflejan lo que realmente funciona y se premia en la organización.' },
    { type: 'mcq', q: 'En Seguros Cantábrico, ¿qué mensaje enviaría ascender al director comercial que maltrata a su equipo?',
      options: ['Que la empresa premia la colaboración', 'Que los resultados justifican cualquier comportamiento y que los nuevos valores no son reales', 'Ninguno: es una decisión individual', 'Que la innovación es prioritaria'],
      answer: 1,
      explain: 'Un ascenso así enseña a toda la organización cuáles son los supuestos reales, por encima de cualquier campaña.' },
    { type: 'mcq', q: '¿Qué ilustra el caso de Uber en 2017?',
      options: ['Que las culturas de alto crecimiento son siempre positivas', 'Que tolerar malos comportamientos en personas de alto rendimiento revela los supuestos reales de la cultura y puede tener consecuencias graves', 'Que los valores escritos evitan los problemas', 'Que el fundador no influye en la cultura'],
      answer: 1,
      explain: 'La cultura real de crecer a toda costa acabó con la salida del fundador y una profunda crisis de reputación.' },
    { type: 'open', q: '¿Qué supuestos básicos guían realmente el comportamiento en tu organización? ¿Coinciden con los valores declarados? Pon un ejemplo de decisión que lo demuestre.',
      guide: 'artefactos visibles, valores declarados, comportamientos que se premian o toleran, decisiones recientes sobre personas y qué cambiarías para alinear ambos niveles.' }
  ],
  resumen: [
    'Schein: artefactos, valores declarados y supuestos básicos.',
    'Cuando valores y supuestos chocan, ganan los supuestos.',
    'La cultura se transmite por lo que los líderes atienden, recompensan y toleran.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 13,
  concept: `
<p>Alfred Chandler estudió en <em>Strategy and Structure</em> (1962) cómo grandes empresas como DuPont y General Motors crearon en los años veinte la <strong>estructura multidivisional</strong> al diversificarse. Su conclusión: <strong>la estructura sigue a la estrategia</strong>.</p>
<h3>Estructuras básicas</h3>
<ul>
<li><strong>Funcional:</strong> por especialidades (producción, ventas, finanzas). Eficiente y con expertos fuertes, pero lenta para coordinar y con silos.</li>
<li><strong>Divisional:</strong> por productos, regiones o clientes, cada división con sus funciones. Responde mejor al mercado, pero duplica recursos.</li>
<li><strong>Matricial:</strong> doble dependencia, por ejemplo de producto y de país. Equilibra ambas dimensiones, pero genera ambigüedad y conflicto si no se gestiona bien.</li>
<li><strong>En red o por equipos:</strong> unidades pequeñas y autónomas coordinadas por objetivos y plataformas comunes.</li>
</ul>
<h3>El modelo de la estrella de Galbraith</h3>
<p>Jay Galbraith advirtió que la estructura es solo una de cinco palancas que deben estar alineadas: <strong>estrategia, estructura, procesos, recompensas y personas</strong>. Cambiar el organigrama sin cambiar procesos ni incentivos rara vez funciona.</p>
<h3>Ámbito de control y niveles</h3>
<p>El <strong>ámbito de control</strong> es el número de personas que dependen de un jefe. Con 800 operarios y un ámbito de 8 hacen falta 100 mandos de primer nivel y unos 13 de segundo nivel. Ámbitos más amplios significan menos niveles y decisiones más rápidas, pero exigen colaboradores más autónomos.</p>
<div class="example">Haier, el fabricante chino de electrodomésticos, se reorganizó en miles de “microempresas” autónomas que contratan entre sí y responden directamente ante el cliente. Spotify popularizó una organización en pequeños equipos autónomos (squads) agrupados en tribus. Ambos modelos inspiran a muchas empresas, aunque copiarlos sin su cultura y sus sistemas suele fracasar.</div>
<div class="key">No hay una estructura ideal. Cada una resuelve unos problemas de coordinación y crea otros: elige la que mejor sirve a tu estrategia y alinea el resto de palancas.</div>`,
  caso: {
    titulo: 'Alimentación Ribera: ¿por producto o por país?',
    situacion: `<p>Un grupo de alimentación con tres líneas de producto (lácteos, zumos y platos preparados) está presente en cinco países. Hoy se organiza por países: cada director de país decide su gama, su marketing y sus proveedores.</p>`,
    dilema: `<p>El grupo pierde economías de escala en compras e innovación porque cada país desarrolla sus propios productos. Reorganizarse por líneas de producto restaría autonomía a los países, que conocen mejor a sus clientes y distribuidores. Una matriz podría combinar ambos, pero el comité teme la complejidad.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué estructura propondrías y qué más cambiarías para que funcione?'
  },
  ex: [
    { type: 'mcq', q: '¿Cuál fue la conclusión principal de Alfred Chandler?',
      options: ['Que la estrategia sigue a la estructura', 'Que la estructura sigue a la estrategia', 'Que todas las empresas deben ser funcionales', 'Que la estructura no influye en los resultados'],
      answer: 1,
      explain: 'Al diversificarse, DuPont y General Motors necesitaron una estructura multidivisional.' },
    { type: 'match', q: 'Empareja cada estructura con su principal ventaja.',
      pairs: [['Funcional', 'Eficiencia y especialización técnica'], ['Divisional', 'Respuesta rápida a cada mercado'], ['Matricial', 'Equilibrio entre dos dimensiones de negocio']],
      explain: 'Cada estructura tiene también sus inconvenientes: silos, duplicación o ambigüedad.' },
    { type: 'num', q: 'Con 800 operarios y un ámbito de control de 8 personas por jefe, ¿cuántos mandos de primer nivel hacen falta?', answer: 100, tol: 0.05, unit: 'mandos',
      explain: '800 / 8 = 100 mandos de primer nivel.' },
    { type: 'num', q: 'Si el ámbito de control se amplía a 10, ¿cuántos mandos de primer nivel hacen falta para los mismos 800 operarios?', answer: 80, tol: 0.05, unit: 'mandos',
      explain: '800 / 10 = 80 mandos: 20 menos, a cambio de exigir más autonomía a los equipos.' },
    { type: 'tf', q: 'Según el modelo de Galbraith, cambiar el organigrama suele bastar para cambiar el funcionamiento de la empresa.', answer: false,
      explain: 'La estructura debe alinearse con la estrategia, los procesos, las recompensas y las personas.' },
    { type: 'mcq', q: 'En Alimentación Ribera, si se opta por una matriz, ¿qué es imprescindible?',
      options: ['Mantener los incentivos actuales por país', 'Definir con claridad qué decide cada eje, crear procesos de resolución de conflictos y alinear incentivos con los resultados de ambos ejes', 'Eliminar a los directores de país', 'Duplicar los equipos de marketing'],
      answer: 1,
      explain: 'Una matriz sin reglas de decisión e incentivos alineados genera parálisis y conflicto.' },
    { type: 'open', q: '¿Qué problema de coordinación crea la estructura actual de tu organización? ¿Qué palanca de la estrella de Galbraith (no necesariamente la estructura) cambiarías primero?',
      guide: 'la estructura actual, los silos o duplicidades que genera, cómo se alinean procesos, recompensas y personas, y la intervención más eficaz.' }
  ],
  resumen: [
    'La estructura sigue a la estrategia (Chandler).',
    'Funcional, divisional y matricial: cada una resuelve unos problemas y crea otros.',
    'La estructura debe alinearse con procesos, recompensas y personas (Galbraith).'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 13,
  concept: `
<p>En 1997 un estudio de McKinsey popularizó la expresión <strong>“la guerra por el talento”</strong>: las empresas que mejor atraen, desarrollan y retienen a las personas con más capacidad obtienen mejores resultados. La gestión del talento es hoy una responsabilidad central de la alta dirección, no solo de recursos humanos.</p>
<h3>La matriz de nueve casillas</h3>
<p>Muchas empresas clasifican a sus profesionales cruzando <strong>desempeño</strong> actual (bajo, medio, alto) y <strong>potencial</strong> (bajo, medio, alto). Las personas de alto desempeño y alto potencial son candidatas a la sucesión; las de alto desempeño y bajo potencial son expertos valiosos en su puesto; las de bajo desempeño y alto potencial pueden estar en el puesto equivocado.</p>
<h3>El modelo 70-20-10</h3>
<p>Según investigaciones del Center for Creative Leadership, los directivos atribuyen su desarrollo aproximadamente en un <strong>70 % a experiencias y retos en el trabajo</strong>, un <strong>20 % a relaciones</strong> (jefes, mentores, compañeros) y solo un <strong>10 % a la formación formal</strong>. Desarrollar talento es, sobre todo, asignar los retos adecuados.</p>
<h3>Planificar la sucesión</h3>
<p>Un buen plan de sucesión identifica los puestos críticos, evalúa a los candidatos internos, define planes de desarrollo con experiencias concretas y se revisa cada año. Para los puestos clave conviene tener sucesores listos ya y otros listos en dos o tres años.</p>
<div class="example">En febrero de 2020 Disney nombró consejero delegado a Bob Chapek como sucesor de Bob Iger. La transición fue conflictiva y, en noviembre de 2022, el consejo despidió a Chapek y pidió a Iger que volviera. La sucesión volvió a ser la gran prioridad del consejo. Procter & Gamble, en cambio, es conocida por formar a sus líderes desde dentro durante décadas.</div>
<div class="key">La sucesión no es un acontecimiento, sino un proceso continuo. Un directivo debe preguntarse cada año quién podría sustituirle y qué experiencia le falta.</div>`,
  caso: {
    titulo: 'Construcciones Atalaya: sin banquillo',
    situacion: `<p>El fundador y consejero delegado de una constructora de 1.500 empleados tiene 66 años y quiere retirarse en tres años. Los cinco directores del comité tienen edades similares y nadie ha preparado a una generación siguiente.</p>`,
    dilema: `<p>El consejo duda entre buscar un consejero delegado externo, con el riesgo de que no encaje en la cultura, o apostar por una directora regional de 41 años, brillante pero sin experiencia en finanzas ni en relación con inversores.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo diseñarías el proceso de sucesión de los próximos tres años?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada perfil de la matriz de nueve casillas con la acción más adecuada.',
      pairs: [['Alto desempeño y alto potencial', 'Preparar como sucesor con retos de mayor alcance'], ['Alto desempeño y bajo potencial', 'Reconocer y retener como experto en su puesto'], ['Bajo desempeño y alto potencial', 'Revisar si está en el puesto o con el apoyo adecuados']],
      explain: 'Cada casilla requiere una estrategia distinta de desarrollo y retención.' },
    { type: 'tf', q: 'Según el modelo 70-20-10, la mayor parte del desarrollo directivo procede de la formación formal.', answer: false,
      explain: 'La formación formal supone alrededor del 10 %. El 70 % procede de experiencias y retos en el trabajo.' },
    { type: 'num', q: 'Una empresa tiene 50 profesionales de alto potencial y pierde cada año el 20 % de los que quedan. ¿Cuántos quedarán al cabo de dos años?', answer: 32, tol: 0.05, unit: 'personas',
      explain: '50 × 0,8 × 0,8 = 32. En dos años se pierde más de un tercio de la cantera.' },
    { type: 'order', q: 'Ordena los pasos de un plan de sucesión.',
      items: ['Identificar los puestos críticos', 'Definir el perfil que necesitará cada puesto en el futuro', 'Evaluar a los candidatos internos', 'Diseñar planes de desarrollo con experiencias concretas', 'Revisar el plan cada año'],
      explain: 'El perfil debe reflejar la estrategia futura, no solo cómo es el puesto hoy.' },
    { type: 'mcq', q: '¿Qué enseña la sucesión de Disney entre 2020 y 2022?',
      options: ['Que la sucesión interna siempre funciona', 'Que una sucesión mal preparada puede generar una crisis que obligue a deshacerla', 'Que los consejeros delegados no deben retirarse', 'Que el consejo no tiene responsabilidad en la sucesión'],
      answer: 1,
      explain: 'El consejo tuvo que despedir al sucesor y pedir al anterior consejero delegado que volviera.' },
    { type: 'mcq', q: 'En Construcciones Atalaya, ¿qué opción aprovecha mejor los tres años disponibles?',
      options: ['Esperar al último año y buscar un externo', 'Dar a la directora regional experiencias que cubran sus carencias, con un mentor, y comparar su evolución con candidatos externos', 'Elegir al director más veterano', 'Que el fundador no se retire'],
      answer: 1,
      explain: 'Tres años permiten desarrollar a un candidato interno con retos reales y mantener una alternativa externa.' },
    { type: 'open', q: '¿Quién podría sustituirte hoy en tu puesto? ¿Qué experiencias le faltan y qué podrías hacer este año para dárselas?',
      guide: 'uno o dos candidatos concretos, sus carencias, retos y experiencias (el 70 %), mentoría y relaciones (el 20 %) y formación (el 10 %).' }
  ],
  resumen: [
    'La matriz de nueve casillas cruza desempeño y potencial.',
    'El desarrollo procede sobre todo de experiencias (70 %), relaciones (20 %) y formación (10 %).',
    'La sucesión es un proceso continuo y una responsabilidad central de la dirección.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 13,
  concept: `
<p>Los sistemas tradicionales de evaluación del desempeño —una valoración anual, una nota y una conversación incómoda— están en crisis. Muchas empresas los han rediseñado.</p>
<h3>Los problemas de la evaluación clásica</h3>
<ul>
<li><strong>Sesgo del evaluador:</strong> un estudio de Scullen, Mount y Goff (2000) encontró que más de la mitad de la variación en las valoraciones reflejaba las características de quien evaluaba, no del evaluado.</li>
<li><strong>Coste:</strong> Deloitte calculó en 2015 que su proceso consumía unos dos millones de horas al año.</li>
<li><strong>Clasificación forzada:</strong> General Electric, bajo Jack Welch, repartía a los empleados en un 20 % mejor, un 70 % medio y un 10 % peor, que debía salir. Microsoft abandonó en 2013 un sistema similar porque fomentaba la competencia interna en lugar de la colaboración.</li>
</ul>
<h3>Hacia conversaciones frecuentes</h3>
<p>Adobe sustituyó en 2012 la evaluación anual por conversaciones periódicas (check-ins) sobre expectativas, feedback y desarrollo. Deloitte pasó a preguntar a los jefes por sus <strong>intenciones</strong> hacia cada colaborador —por ejemplo, si le darían el mayor aumento posible o si lo querrían siempre en su equipo— en lugar de por sus habilidades.</p>
<h3>Cómo dar feedback</h3>
<p>El modelo <strong>SBI</strong> del Center for Creative Leadership tiene tres pasos: <strong>situación</strong> (cuándo y dónde), <strong>comportamiento</strong> (lo que la persona hizo, observable) e <strong>impacto</strong> (el efecto que tuvo). Kim Scott propone en <em>Radical Candor</em> combinar <strong>preocupación personal</strong> por la persona con <strong>franqueza directa</strong>: decir la verdad porque te importa.</p>
<div class="key">El feedback eficaz es frecuente, concreto, sobre comportamientos y orientado al futuro. Una nota anual no sustituye a cincuenta conversaciones.</div>`,
  caso: {
    titulo: 'Consultora Dintel: la curva forzada',
    situacion: `<p>Una consultora de 900 profesionales aplica cada año una curva forzada: el 10 % de cada equipo debe recibir la peor nota, que conlleva no tener aumento y, si se repite, la salida. La colaboración entre equipos es mínima y los mejores evitan los proyectos difíciles.</p>`,
    dilema: `<p>Los socios veteranos defienden que la curva mantiene la exigencia y que eliminarla llevará a la complacencia. Los jóvenes socios proponen conversaciones trimestrales, objetivos compartidos entre equipos y que la retribución dependa de las decisiones de un comité de socios, no de una curva.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo mantendrías la exigencia sin destruir la colaboración?'
  },
  ex: [
    { type: 'order', q: 'Ordena los pasos del modelo de feedback SBI.',
      items: ['Situación: cuándo y dónde ocurrió', 'Comportamiento: lo que la persona hizo, de forma observable', 'Impacto: el efecto que tuvo'],
      explain: 'Describir comportamientos observables, no rasgos de personalidad, reduce la actitud defensiva.' },
    { type: 'num', q: 'Una empresa tiene 500 jefes, cada uno con 10 colaboradores, y cada evaluación anual exige 4 horas del jefe. ¿Cuántas horas consume el proceso al año?', answer: 20000, tol: 1, unit: 'h',
      explain: '500 × 10 × 4 = 20.000 horas de los jefes, sin contar las de los evaluados ni las de recursos humanos.' },
    { type: 'mcq', q: '¿Qué encontraron Scullen, Mount y Goff sobre las valoraciones del desempeño?',
      options: ['Que eran muy precisas', 'Que más de la mitad de la variación reflejaba las características del evaluador', 'Que los evaluados se puntuaban igual que sus jefes', 'Que la clasificación forzada eliminaba los sesgos'],
      answer: 1,
      explain: 'Las notas dicen mucho sobre quien evalúa y bastante menos sobre quien es evaluado.' },
    { type: 'tf', q: 'Microsoft abandonó en 2013 su sistema de clasificación forzada porque fomentaba la competencia interna frente a la colaboración.', answer: true,
      explain: 'Los empleados evitaban trabajar con los mejores para no quedar por debajo en la clasificación.' },
    { type: 'match', q: 'Empareja cada combinación del modelo de Kim Scott con su resultado.',
      pairs: [['Preocupación personal y franqueza directa', 'Franqueza radical'], ['Preocupación personal sin franqueza', 'Empatía ruinosa'], ['Franqueza sin preocupación personal', 'Agresividad desagradable']],
      explain: 'La cuarta combinación, sin preocupación ni franqueza, es la insinceridad manipuladora.' },
    { type: 'mcq', q: '¿Cuál de estos comentarios sigue mejor el modelo SBI?',
      options: ['“Eres poco profesional con los clientes.”', '“En la reunión del martes con el cliente interrumpiste tres veces a su director financiero, y después él me dijo que no se sintió escuchado.”', '“Tienes que mejorar tu actitud.”', '“Todos dicen que eres difícil.”'],
      answer: 1,
      explain: 'Describe una situación, un comportamiento observable y su impacto, sin juicios sobre la personalidad.' },
    { type: 'open', q: 'Piensa en un feedback importante que llevas tiempo sin dar. Escríbelo con el modelo SBI y con franqueza radical.',
      guide: 'una situación concreta, comportamientos observables, el impacto real, por qué te importa la persona, y una pregunta abierta para escuchar su punto de vista.' }
  ],
  resumen: [
    'Las evaluaciones clásicas tienen fuertes sesgos del evaluador y un coste alto.',
    'Las conversaciones frecuentes y orientadas al futuro sustituyen a la nota anual.',
    'El feedback eficaz es concreto (SBI) y combina franqueza y preocupación personal.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 14,
  concept: `
<p>En 1975 Steven Kerr publicó un artículo con un título que resume el problema: “On the folly of rewarding A, while hoping for B”, <strong>la locura de recompensar A esperando B</strong>. Las personas responden a lo que se mide y se paga, no a lo que se desea.</p>
<h3>Cuando los incentivos funcionan</h3>
<p>Los incentivos funcionan bien en tareas sencillas, medibles e individuales. Edward Lazear estudió Safelite, una empresa estadounidense de reparación de lunas de coche que pasó de un salario por hora a un pago por pieza instalada: la productividad subió alrededor de un 44 %. La mitad de la mejora se debía al mayor esfuerzo y la otra mitad a que la empresa atrajo y retuvo a trabajadores más productivos.</p>
<h3>Cuando los incentivos destruyen</h3>
<ul>
<li><strong>Efecto expulsión:</strong> el incentivo externo puede desplazar la motivación intrínseca o moral. En una guardería de Haifa, Gneezy y Rustichini (2000) introdujeron una multa por recoger tarde a los niños: los retrasos aumentaron. Los padres pasaron de sentirse culpables a pagar un servicio.</li>
<li><strong>Medidas incompletas:</strong> se cumple lo que se mide y se descuida lo que no.</li>
<li><strong>Manipulación:</strong> cuanto más dinero depende de una cifra, más incentivos hay para alterarla.</li>
</ul>
<div class="example">En 2016 se supo que empleados de Wells Fargo habían abierto alrededor de dos millones de cuentas y tarjetas sin autorización de los clientes, presionados por objetivos de venta cruzada muy agresivos. La entidad pagó 185 millones de dólares en sanciones iniciales, despidió a unos 5.300 empleados y su consejero delegado dimitió. Las revisiones posteriores elevaron la cifra de cuentas falsas a unos 3,5 millones.</div>
<h3>Diseñar la retribución</h3>
<p>Una retribución equilibrada combina un <strong>fijo</strong> competitivo, un <strong>variable</strong> ligado a pocos objetivos bien elegidos (incluidos los de equipo y los cualitativos) y, para directivos, incentivos a <strong>largo plazo</strong>. Un bonus objetivo del 20 % sobre un salario de 60.000 €, con un cumplimiento del 110 %, supone 13.200 €.</p>
<div class="key">Diseña los incentivos pensando en cómo los usaría la persona más astuta y menos escrupulosa de la organización.</div>`,
  caso: {
    titulo: 'Telecomunicaciones Ártabro: el objetivo de altas',
    situacion: `<p>La red de tiendas de una operadora cobra un bonus por cada alta de línea nueva. Las altas crecen un 25 %, pero el 40 % de los nuevos clientes se da de baja en tres meses y aumentan las reclamaciones por contratos no comprendidos.</p>`,
    dilema: `<p>Cambiar el incentivo para premiar a los clientes que siguen activos a los seis meses retrasará el pago del bonus y reducirá las altas a corto plazo. El director comercial teme perder a sus mejores vendedores.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo rediseñarías el incentivo?'
  },
  ex: [
    { type: 'num', q: 'Un directivo tiene un salario de 60.000 €, un bonus objetivo del 20 % y un cumplimiento del 110 %. ¿Cuánto cobra de bonus (en €)?', answer: 13200, tol: 1, unit: '€',
      explain: '60.000 × 20 % × 110 % = 13.200 €.' },
    { type: 'num', q: 'En Safelite la productividad subió un 44 %. Si la mitad se debió a la selección de trabajadores, ¿qué parte del aumento se debió al mayor esfuerzo (en puntos porcentuales)?', answer: 22, tol: 0.1, unit: 'pp',
      explain: 'La mitad de 44 es 22 puntos. La otra mitad se debió a atraer y retener a trabajadores más productivos.' },
    { type: 'mcq', q: '¿Qué ocurrió en la guardería de Haifa al introducir una multa por recoger tarde a los niños?',
      options: ['Los retrasos desaparecieron', 'Los retrasos aumentaron, porque la multa sustituyó la obligación moral por un precio', 'Los padres cambiaron de guardería', 'No hubo ningún cambio'],
      answer: 1,
      explain: 'Es el efecto expulsión: el incentivo externo desplazó la motivación moral.' },
    { type: 'tf', q: 'Los incentivos individuales por resultados funcionan mejor en tareas sencillas, medibles e individuales.', answer: true,
      explain: 'En tareas complejas, colaborativas o difíciles de medir, aumentan el riesgo de efectos perversos.' },
    { type: 'match', q: 'Empareja cada problema de los incentivos con un ejemplo.',
      pairs: [['Efecto expulsión', 'Una multa convierte una obligación moral en un precio'], ['Medida incompleta', 'Premiar altas sin medir si el cliente se queda'], ['Manipulación', 'Abrir cuentas sin autorización para cumplir objetivos']],
      explain: 'Son los tres riesgos clásicos de los incentivos mal diseñados.' },
    { type: 'mcq', q: 'En Telecomunicaciones Ártabro, ¿qué diseño reduce mejor los efectos perversos?',
      options: ['Doblar el bonus por alta', 'Pagar por clientes activos a los seis meses, con indicadores de satisfacción y penalización por reclamaciones, en lugar de por altas brutas', 'Eliminar todo variable', 'Mantener el bonus y aumentar la supervisión'],
      answer: 1,
      explain: 'El incentivo debe medir lo que realmente crea valor: clientes que se quedan y están satisfechos.' },
    { type: 'open', q: '¿Qué comportamiento indeseado podría estar provocando algún incentivo de tu organización? ¿Cómo lo usaría la persona más astuta y menos escrupulosa?',
      guide: 'qué se mide y se paga, qué se espera realmente, qué queda fuera de la medida, cómo podría manipularse y qué rediseño lo evitaría.' }
  ],
  resumen: [
    'Las personas responden a lo que se mide y se paga, no a lo que se desea (Kerr).',
    'Los incentivos funcionan en tareas simples y medibles; en otras pueden expulsar la motivación intrínseca.',
    'Diseña pensando en cómo se manipularía el sistema.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 13,
  concept: `
<p>Jeffrey Pfeffer, profesor de Stanford, sostiene que muchos directivos subestiman el <strong>poder</strong>: lo consideran algo sucio y prefieren creer que el mérito basta. Sin poder, sin embargo, no se pueden llevar adelante las buenas ideas.</p>
<h3>Las fuentes del poder</h3>
<p>John French y Bertram Raven (1959) distinguieron cinco bases de poder:</p>
<ul>
<li><strong>Legítimo:</strong> derivado del cargo.</li>
<li><strong>De recompensa:</strong> capacidad de dar lo que otros valoran.</li>
<li><strong>Coercitivo:</strong> capacidad de sancionar.</li>
<li><strong>Experto:</strong> conocimiento y competencia.</li>
<li><strong>Referente:</strong> admiración e identificación personal.</li>
</ul>
<p>Raven añadió después el poder de la <strong>información</strong>. Las bases personales (experto y referente) generan compromiso; las posicionales, sobre todo la coercitiva, generan como mucho obediencia.</p>
<h3>La influencia</h3>
<p>Robert Cialdini describió en <em>Influence</em> (1984) seis principios: <strong>reciprocidad, compromiso y coherencia, prueba social, simpatía, autoridad y escasez</strong>. Más tarde añadió un séptimo: la <strong>unidad</strong> o identidad compartida. Usarlos con honestidad es persuadir; usarlos para engañar es manipular.</p>
<h3>Redes y mapa de actores</h3>
<p>Ronald Burt mostró que las personas que conectan grupos que no se relacionan entre sí (que ocupan “agujeros estructurales”) tienen más información y más ideas. Para impulsar un proyecto conviene hacer un <strong>mapa de actores</strong> que cruce poder e interés: gestionar de cerca a quien tiene mucho de ambos, mantener satisfecho a quien tiene poder pero poco interés, mantener informado a quien tiene interés y poco poder.</p>
<div class="example">En los experimentos de Stanley Milgram (1963), alrededor del 65 % de los participantes llegó a administrar lo que creían descargas eléctricas peligrosas a otra persona porque se lo ordenaba una figura de autoridad. El poder de la autoridad es enorme, y por eso exige responsabilidad.</div>
<div class="key">El poder es una herramienta necesaria para que las cosas ocurran. Su legitimidad depende de los fines y de los medios con que se usa.</div>`,
  caso: {
    titulo: 'Hospital Universitario Vega: el proyecto de la directora',
    situacion: `<p>La nueva directora de enfermería de un hospital quiere implantar un sistema de turnos más flexible que reducirá las horas extra y mejorará la conciliación. Tiene el apoyo del gerente, pero los jefes de servicio médicos, muy influyentes, no han sido consultados.</p>`,
    dilema: `<p>Puede imponer el cambio usando el respaldo del gerente, lo que sería rápido. O dedicar dos meses a hablar con cada jefe de servicio, incorporar sus preocupaciones y buscar aliados entre los supervisores con más prestigio.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué fuentes de poder e influencia le recomendarías usar?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada base de poder con un ejemplo.',
      pairs: [['Legítimo', 'Aprobar un presupuesto por ser el director'], ['Experto', 'Ser escuchado por ser el mejor especialista'], ['Referente', 'Ser seguido por la admiración que se inspira'], ['Coercitivo', 'Poder imponer una sanción']],
      explain: 'Las bases personales (experto y referente) generan más compromiso que las posicionales.' },
    { type: 'mcq', q: '¿Qué principio de Cialdini usa un comercial que hace un pequeño favor antes de pedir algo?',
      options: ['Escasez', 'Reciprocidad', 'Autoridad', 'Prueba social'],
      answer: 1,
      explain: 'Tendemos a devolver lo que recibimos. Por eso las muestras gratuitas son tan eficaces.' },
    { type: 'num', q: 'En los experimentos de Milgram, alrededor del 65 % de los participantes obedeció hasta el final. Si participan 40 personas, ¿cuántas cabría esperar que obedezcan hasta el final?', answer: 26, tol: 0.05, unit: 'personas',
      explain: '40 × 65 % = 26 personas.' },
    { type: 'match', q: 'Empareja cada cuadrante del mapa de actores con la estrategia adecuada.',
      pairs: [['Mucho poder y mucho interés', 'Gestionar de cerca e implicar'], ['Mucho poder y poco interés', 'Mantener satisfecho'], ['Poco poder y mucho interés', 'Mantener informado']],
      explain: 'El cuarto cuadrante, poco poder y poco interés, requiere solo seguimiento.' },
    { type: 'tf', q: 'El poder coercitivo suele generar un compromiso más duradero que el poder referente.', answer: false,
      explain: 'La coerción genera como mucho obediencia mientras dura la amenaza. La admiración genera compromiso.' },
    { type: 'mcq', q: 'En el Hospital Universitario Vega, ¿qué estrategia tiene más probabilidad de éxito duradero?',
      options: ['Imponer el cambio con el respaldo del gerente', 'Hacer un mapa de actores, implicar a los jefes de servicio más influyentes y buscar aliados con prestigio, aunque tarde más', 'Esperar a que cambien los jefes de servicio', 'Aplicar el cambio solo en su área sin informar'],
      answer: 1,
      explain: 'Los jefes de servicio tienen mucho poder y mucho interés: imponer el cambio sin ellos lo expone a un bloqueo posterior.' },
    { type: 'open', q: 'Elige un proyecto que quieras impulsar. Dibuja su mapa de actores. ¿Qué fuentes de poder tienes, cuáles te faltan y a quién necesitas de tu lado?',
      guide: 'actores clave según su poder e interés, tus fuentes de poder (incluidas las personales), principios de influencia legítimos y posibles aliados que conecten grupos distintos.' }
  ],
  resumen: [
    'French y Raven: poder legítimo, de recompensa, coercitivo, experto y referente.',
    'Cialdini: reciprocidad, compromiso, prueba social, simpatía, autoridad, escasez y unidad.',
    'El mapa de actores cruza poder e interés para decidir a quién implicar.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 14,
  concept: `
<p>John Kotter publicó en 1995 en <em>HBR</em> “Leading Change: Why Transformation Efforts Fail”. Tras estudiar más de cien empresas, concluyó que la mayoría de las transformaciones fracasaban por errores predecibles y propuso <strong>ocho pasos</strong>:</p>
<ol>
<li><strong>Crear sentido de urgencia.</strong></li>
<li><strong>Formar una coalición</strong> con poder suficiente para guiar el cambio.</li>
<li><strong>Crear una visión</strong> y una estrategia.</li>
<li><strong>Comunicar la visión</strong> de forma constante y con el ejemplo.</li>
<li><strong>Eliminar obstáculos</strong> y empoderar a otros para actuar.</li>
<li><strong>Conseguir victorias a corto plazo</strong> visibles.</li>
<li><strong>Consolidar los avances</strong> y producir más cambio.</li>
<li><strong>Anclar los cambios en la cultura.</strong></li>
</ol>
<p>Kotter observó que muchas transformaciones fracasaban ya en el primer paso: la dirección subestimaba lo difícil que era sacar a la organización de su zona de confort.</p>
<h3>Otras ideas clave</h3>
<ul>
<li><strong>Kurt Lewin:</strong> el cambio tiene tres fases: descongelar, cambiar y recongelar.</li>
<li><strong>La curva del cambio:</strong> ante un cambio no elegido, las personas suelen pasar por negación, resistencia, exploración y compromiso.</li>
<li><strong>Las causas de la resistencia:</strong> pérdida de estatus o control, incertidumbre, falta de confianza en la dirección o desacuerdo razonable. La resistencia es información, no solo un obstáculo.</li>
</ul>
<div class="example">Cuando Louis Gerstner llegó a IBM en 1993, la empresa perdía miles de millones y el plan era dividirla. Gerstner decidió mantenerla unida y orientarla a soluciones integradas para el cliente, rompió con una cultura introvertida y dijo después que la cultura no es un aspecto más del juego, sino el juego mismo. En 2004, al borde de la quiebra, LEGO nombró consejero delegado a Jørgen Vig Knudstorp, que redujo complejidad, se concentró en el ladrillo y en sus clientes y convirtió la empresa en una de las jugueteras más rentables del mundo.</div>
<div class="key">El cambio fracasa más por falta de urgencia, coalición y comunicación que por mala estrategia. Comunica la visión diez veces más de lo que crees necesario.</div>`,
  caso: {
    titulo: 'Banco Regional Duero: la transformación digital',
    situacion: `<p>Un banco regional ha presentado un plan de transformación digital que cerrará un tercio de sus oficinas en tres años y reconvertirá a 600 empleados. El comité lo aprobó en dos reuniones y se comunicó con un correo electrónico y un vídeo del consejero delegado.</p>`,
    dilema: `<p>Seis meses después, el plan avanza muy despacio. Los directores de oficina, que tienen gran influencia sobre los empleados y los clientes, no creen en él. Una encuesta muestra que el 40 % de la plantilla lo apoya, el 35 % es neutral y el 25 % se opone.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué pasos de Kotter se han saltado y cómo relanzarías el plan?'
  },
  ex: [
    { type: 'order', q: 'Ordena los ocho pasos de Kotter.',
      items: ['Crear sentido de urgencia', 'Formar una coalición guía', 'Crear una visión y una estrategia', 'Comunicar la visión', 'Eliminar obstáculos y empoderar', 'Conseguir victorias a corto plazo', 'Consolidar los avances', 'Anclar los cambios en la cultura'],
      explain: 'Saltarse pasos da la sensación de ir más rápido, pero casi siempre retrasa el cambio.' },
    { type: 'num', q: 'En Banco Regional Duero, con 800 empleados en las oficinas afectadas, ¿cuántos son neutrales si el 35 % no apoya ni se opone al plan?', answer: 280, tol: 0.05, unit: 'personas',
      explain: '800 × 35 % = 280 personas: el grupo más importante que convencer.' },
    { type: 'mcq', q: '¿En qué paso fracasan muchas transformaciones, según Kotter?',
      options: ['Anclar los cambios en la cultura', 'Crear sentido de urgencia', 'Conseguir victorias a corto plazo', 'Consolidar los avances'],
      answer: 1,
      explain: 'La dirección subestima lo difícil que es sacar a la organización de su zona de confort.' },
    { type: 'order', q: 'Ordena las fases del cambio según Kurt Lewin.',
      items: ['Descongelar', 'Cambiar', 'Recongelar'],
      explain: 'Sin descongelar los hábitos actuales, el cambio no arraiga; sin recongelar, se vuelve a lo anterior.' },
    { type: 'tf', q: 'La resistencia al cambio siempre es irracional y conviene eliminarla cuanto antes.', answer: false,
      explain: 'La resistencia puede contener información valiosa sobre riesgos o fallos del plan. Conviene entenderla.' },
    { type: 'mcq', q: 'En Banco Regional Duero, ¿qué acción es prioritaria?',
      options: ['Enviar un segundo correo más contundente', 'Incorporar a directores de oficina influyentes a la coalición guía, explicar la urgencia con datos y lograr victorias visibles en oficinas piloto', 'Despedir al 25 % que se opone', 'Retrasar el plan un año'],
      answer: 1,
      explain: 'Se saltaron la urgencia, la coalición y la comunicación. Los directores de oficina son los líderes de opinión que hay que ganar.' },
    { type: 'open', q: 'Piensa en un cambio que hayas vivido o liderado. ¿Qué pasos de Kotter se cumplieron y cuáles se saltaron? ¿Qué harías distinto?',
      guide: 'la urgencia real percibida, quién formaba la coalición, cómo se comunicó la visión, qué obstáculos había, qué victorias tempranas hubo y si el cambio llegó a la cultura.' }
  ],
  resumen: [
    'Kotter: urgencia, coalición, visión, comunicación, obstáculos, victorias, consolidación y cultura.',
    'Muchas transformaciones fracasan por falta de urgencia y de coalición.',
    'La resistencia al cambio es información: hay que entenderla, no solo vencerla.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 13,
  concept: `
<p>La diversidad no es solo una cuestión de justicia o de cumplimiento normativo. Bien gestionada, mejora las decisiones; mal gestionada, genera conflicto y exclusión.</p>
<h3>Por qué la diversidad mejora las decisiones</h3>
<p>Scott Page, de la Universidad de Míchigan, mostró con modelos matemáticos que, en problemas complejos, los grupos <strong>cognitivamente diversos</strong> pueden superar a grupos formados solo por los individuos más capaces pero que piensan de forma parecida. El sociólogo Samuel Sommers encontró en 2006 que los jurados simulados racialmente diversos deliberaban más tiempo, consideraban más hechos y cometían menos errores que los homogéneos.</p>
<h3>Los sesgos en la selección</h3>
<p>Marianne Bertrand y Sendhil Mullainathan (2004) enviaron currículos idénticos con nombres que sonaban afroamericanos o blancos. Los segundos recibieron alrededor de un 50 % más de llamadas: un 9,65 % frente a un 6,45 %. Cuando varias orquestas de Estados Unidos introdujeron audiciones tras una cortina, aumentó la proporción de mujeres seleccionadas.</p>
<h3>Diversidad e inclusión</h3>
<p>La <strong>diversidad</strong> es tener personas distintas; la <strong>inclusión</strong> es que todas puedan participar, ser escuchadas e influir. Sin inclusión, la diversidad no mejora las decisiones: las personas distintas se callan o se marchan.</p>
<h3>El marco normativo</h3>
<p>En España, las empresas de 50 o más trabajadores están obligadas a tener un <strong>plan de igualdad</strong>. La directiva europea de 2022 sobre equilibrio de género en los consejos de las cotizadas fija como objetivo para mediados de 2026 que el sexo menos representado ocupe al menos el 40 % de los puestos de consejeros no ejecutivos.</p>
<div class="example">Muchas empresas han eliminado datos personales de la primera fase de selección, usan entrevistas estructuradas con las mismas preguntas y criterios para todos los candidatos y forman paneles de entrevistadores diversos. Son medidas sencillas que reducen el efecto de los sesgos.</div>
<div class="key">La diversidad aporta perspectivas; la inclusión permite aprovecharlas. Diseña procesos que reduzcan los sesgos en lugar de confiar en las buenas intenciones.</div>`,
  caso: {
    titulo: 'Ingeniería Naval Galaica: el comité idéntico',
    situacion: `<p>El comité de dirección de una ingeniería naval está formado por ocho hombres de entre 52 y 63 años, todos ingenieros de la misma escuela. La empresa ha fracasado en dos intentos de entrar en energía eólica marina, un mercado con clientes y competidores muy distintos.</p>`,
    dilema: `<p>Para cubrir dos vacantes del comité, el consejero delegado tiene candidatos internos de perfil similar al actual y dos candidatas externas: una economista con experiencia en energías renovables y una ingeniera de una empresa tecnológica. Algunos consejeros temen que no encajen.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo plantearías la decisión y la integración de los nuevos miembros?'
  },
  ex: [
    { type: 'num', q: 'Los currículos con nombres que sonaban blancos recibieron un 9,65 % de llamadas y los que sonaban afroamericanos un 6,45 %. ¿Cuánto más alta es la primera tasa (en %)?', answer: 49.6, tol: 0.5, unit: '%',
      explain: '9,65 / 6,45 = 1,496: alrededor de un 50 % más de llamadas con currículos idénticos.' },
    { type: 'num', q: 'Un consejo tiene 10 consejeros no ejecutivos. ¿Cuántos debe ocupar como mínimo el sexo menos representado para cumplir el objetivo europeo del 40 %?', answer: 4, tol: 0.05, unit: 'consejeros',
      explain: '10 × 40 % = 4 consejeros.' },
    { type: 'mcq', q: '¿Qué mostró Scott Page sobre los grupos diversos?',
      options: ['Que siempre son más lentos', 'Que, en problemas complejos, la diversidad cognitiva puede superar a la suma de capacidades individuales similares', 'Que solo funcionan en tareas sencillas', 'Que la diversidad no influye en los resultados'],
      answer: 1,
      explain: 'Perspectivas distintas exploran más soluciones y detectan más errores.' },
    { type: 'tf', q: 'Tener un equipo diverso garantiza por sí solo mejores decisiones.', answer: false,
      explain: 'Sin inclusión, las perspectivas distintas no se expresan o no se escuchan.' },
    { type: 'match', q: 'Empareja cada práctica con el sesgo que reduce.',
      pairs: [['Audiciones tras una cortina', 'Sesgo por el género del candidato'], ['Entrevistas estructuradas', 'Impresiones subjetivas e inconsistentes'], ['Eliminar datos personales del currículo', 'Sesgo por nombre u origen']],
      explain: 'Diseñar el proceso es más eficaz que confiar en la buena voluntad de los evaluadores.' },
    { type: 'mcq', q: 'En Ingeniería Naval Galaica, ¿qué argumento es más sólido para incorporar a las candidatas externas?',
      options: ['Cumplir una cuota', 'Aportar perspectivas y conocimientos que el comité no tiene, en un mercado donde la homogeneidad ha llevado a dos fracasos', 'Mejorar la imagen de la empresa', 'Reducir costes'],
      answer: 1,
      explain: 'El argumento estratégico es la diversidad cognitiva. Hará falta también un plan de integración para que sean escuchadas.' },
    { type: 'open', q: '¿Qué perspectivas faltan en los equipos donde se toman las decisiones importantes de tu organización? ¿Qué proceso cambiarías para reducir sesgos en la selección o en las reuniones?',
      guide: 'la composición actual, perspectivas ausentes relevantes para la estrategia, sesgos en selección y promoción, y prácticas concretas de inclusión en las reuniones.' }
  ],
  resumen: [
    'La diversidad cognitiva mejora las decisiones en problemas complejos.',
    'Los sesgos en la selección son reales y medibles; se reducen con procesos.',
    'Sin inclusión, la diversidad no aporta: las personas distintas deben poder influir.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 13,
  concept: `
<p>El trabajo más duradero de un directivo es <strong>desarrollar a otras personas</strong>. Los mejores líderes se miden también por los líderes que dejan detrás.</p>
<h3>El directivo como coach</h3>
<p>Ser coach no es dar consejos, sino ayudar a la otra persona a pensar mejor y a encontrar sus propias respuestas. El modelo <strong>GROW</strong>, popularizado por John Whitmore, estructura la conversación en cuatro fases:</p>
<ol>
<li><strong>Goal (objetivo):</strong> ¿qué quieres conseguir?</li>
<li><strong>Reality (realidad):</strong> ¿qué está pasando ahora?</li>
<li><strong>Options (opciones):</strong> ¿qué podrías hacer?</li>
<li><strong>Will (voluntad):</strong> ¿qué vas a hacer y cuándo?</li>
</ol>
<p>Las reuniones individuales periódicas (uno a uno) son el espacio natural para hacerlo. Un directivo con 8 colaboradores y 30 minutos semanales con cada uno dedica 4 horas a la semana: alrededor del 10 % de una jornada de 40 horas.</p>
<h3>La cantera de líderes</h3>
<p>Ram Charan, Stephen Drotter y James Noel describieron en <em>The Leadership Pipeline</em> (2001) las <strong>transiciones</strong> de un directivo: de dirigirse a sí mismo a dirigir a otros, de dirigir a otros a dirigir a jefes, y así hasta dirigir la empresa. En cada transición cambian las habilidades, el uso del tiempo y lo que se valora. Muchos fracasos directivos se deben a seguir haciendo lo que funcionaba en el nivel anterior.</p>
<h3>La mentalidad de crecimiento</h3>
<p>Carol Dweck distingue la <strong>mentalidad fija</strong> (las capacidades son innatas) de la <strong>mentalidad de crecimiento</strong> (se desarrollan con esfuerzo y aprendizaje). Los líderes que elogian el esfuerzo y las estrategias, y no solo el talento, favorecen el aprendizaje. Marshall Goldsmith lo resumió en el título de un libro: <em>lo que te ha traído hasta aquí no te llevará hasta allí</em>.</p>
<div class="example">Bill Campbell, antiguo entrenador de fútbol americano universitario, fue durante años coach de directivos de Silicon Valley como Steve Jobs, Eric Schmidt o Larry Page. Sus colaboradores lo describieron en <em>Trillion Dollar Coach</em>: escuchaba con atención, decía la verdad con cariño y se centraba en formar equipos, no estrellas.</div>
<div class="key">El directivo que desarrolla a otros multiplica su impacto y asegura el futuro de la organización. Pregunta más y aconseja menos.</div>`,
  caso: {
    titulo: 'Distribuciones Montaña: el jefe que lo sabe todo',
    situacion: `<p>Un director comercial con veinte años de éxito resuelve personalmente todos los problemas de sus ocho jefes de zona. Cuando le consultan, les da la respuesta en dos minutos. Sus resultados son buenos, pero ninguno de sus jefes de zona está preparado para sustituirle y dos se han ido a la competencia para crecer.</p>`,
    dilema: `<p>Cambiar su estilo exigirá dedicar tiempo a reuniones uno a uno, hacer preguntas en lugar de dar respuestas y tolerar que sus colaboradores se equivoquen. Él teme que los resultados empeoren a corto plazo.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo le ayudarías a convertirse en un formador de líderes?'
  },
  ex: [
    { type: 'order', q: 'Ordena las fases del modelo GROW.',
      items: ['Objetivo: qué quieres conseguir', 'Realidad: qué está pasando ahora', 'Opciones: qué podrías hacer', 'Voluntad: qué vas a hacer y cuándo'],
      explain: 'El coach guía con preguntas; la persona encuentra sus propias respuestas y se compromete con ellas.' },
    { type: 'match', q: 'Empareja cada fase del modelo GROW con una pregunta típica.',
      pairs: [['Objetivo', '¿Cómo sería un buen resultado para ti?'], ['Realidad', '¿Qué has intentado hasta ahora?'], ['Opciones', '¿Qué más podrías hacer?'], ['Voluntad', '¿Cuál será tu primer paso esta semana?']],
      explain: 'Las preguntas abiertas ayudan a pensar; las respuestas dadas por el jefe crean dependencia.' },
    { type: 'num', q: 'Un directivo con 8 colaboradores dedica 30 minutos semanales a una reunión individual con cada uno. ¿Qué porcentaje de una semana de 40 horas supone?', answer: 10, tol: 0.1, unit: '%',
      explain: '8 × 0,5 = 4 horas; 4 / 40 = 10 %.' },
    { type: 'tf', q: 'Según The Leadership Pipeline, muchos fracasos directivos se deben a seguir haciendo lo que funcionaba en el nivel anterior.', answer: true,
      explain: 'Cada transición exige nuevas habilidades, otro uso del tiempo y otros valores de trabajo.' },
    { type: 'mcq', q: '¿Qué comportamiento favorece una mentalidad de crecimiento en el equipo?',
      options: ['Elogiar solo el talento natural', 'Elogiar el esfuerzo, las estrategias y el aprendizaje', 'Evitar los retos difíciles', 'Castigar todos los errores'],
      answer: 1,
      explain: 'Elogiar el talento lleva a evitar retos para no parecer menos capaz.' },
    { type: 'mcq', q: 'En Distribuciones Montaña, ¿qué cambio tendría más impacto?',
      options: ['Que siga resolviendo los problemas para mantener los resultados', 'Que haga reuniones uno a uno con preguntas de coaching, delegue decisiones con un margen de error aceptable y se le evalúe también por el desarrollo de su equipo', 'Sustituir a los jefes de zona', 'Contratar un coach externo para cada jefe de zona'],
      answer: 1,
      explain: 'Hay que cambiar su comportamiento y también lo que se le pide y evalúa.' },
    { type: 'open', q: '¿Qué persona de tu equipo tiene más potencial de crecimiento? Prepara una conversación con el modelo GROW: escribe una pregunta para cada fase.',
      guide: 'una persona concreta y su objetivo de desarrollo, preguntas abiertas para cada fase, qué responsabilidad podrías delegarle y cómo darías seguimiento.' }
  ],
  resumen: [
    'Ser coach es ayudar a pensar con preguntas, no dar respuestas.',
    'El modelo GROW: objetivo, realidad, opciones y voluntad.',
    'Cada transición directiva exige dejar atrás lo que funcionaba antes.'
  ]
}

]);
