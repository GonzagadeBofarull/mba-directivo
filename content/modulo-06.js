/* =========================================================
   MÓDULO 6 — Análisis de decisiones y pensamiento cuantitativo
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(6, [

/* ---------- 1 ---------- */
{
  minutes: 12,
  concept: `
<p>En la final de la Super Bowl de 2015, a 26 segundos del final, el entrenador de los Seattle Seahawks, Pete Carroll, ordenó un pase en lugar de una carrera. El pase fue interceptado y perdieron. La prensa lo llamó “la peor decisión de la historia”. Muchos analistas, sin embargo, mostraron que la decisión era razonable: la probabilidad de intercepción en esa situación era muy baja y el pase dejaba tiempo para más jugadas.</p>
<h3>Decisión frente a resultado</h3>
<p>Annie Duke, jugadora profesional de póquer, llama <strong>resulting</strong> al error de juzgar una decisión por su resultado. En un mundo incierto, una buena decisión puede salir mal y una mala puede salir bien.</p>
<table>
<tr><th></th><th>Buen resultado</th><th>Mal resultado</th></tr>
<tr><td><strong>Buena decisión</strong></td><td>Merecido</td><td>Mala suerte</td></tr>
<tr><td><strong>Mala decisión</strong></td><td>Buena suerte</td><td>Merecido</td></tr>
</table>
<h3>¿Qué es una buena decisión?</h3>
<p>Ronald Howard (Stanford) y el Strategic Decisions Group describen la <strong>calidad de la decisión</strong> con seis elementos: un <strong>marco</strong> adecuado, <strong>alternativas</strong> creativas, <strong>información</strong> relevante y fiable, <strong>valores</strong> y criterios claros, <strong>razonamiento</strong> sólido y <strong>compromiso</strong> con la acción. La decisión es tan buena como su eslabón más débil.</p>
<h3>Valor esperado</h3>
<p>La herramienta básica para comparar opciones inciertas es el <strong>valor esperado</strong>: la suma de cada resultado por su probabilidad. Una apuesta con un 60 % de ganar 100 y un 40 % de perder 50 vale 0,6 × 100 − 0,4 × 50 = 40 de media.</p>
<div class="example">Jeff Bezos explicaba en sus cartas a los accionistas que Amazon debía hacer apuestas con baja probabilidad de éxito pero enorme recompensa, y aceptar que la mayoría fracasarían. El Fire Phone fue un fracaso costoso; la misma lógica produjo AWS. Juzgar cada apuesta solo por su resultado habría impedido ambas.</div>
<div class="key">Evalúa las decisiones por el proceso y la información disponible en su momento, no por el resultado. Si no, aprenderás lecciones equivocadas de la suerte.</div>`,
  caso: {
    titulo: 'Distribuciones Sierra: el director que acertó',
    situacion: `<p>Un director regional compró, sin análisis y saltándose el procedimiento de inversiones, un gran lote de material a un proveedor en dificultades. Meses después los precios subieron un 40 % y la operación generó un beneficio extraordinario.</p>`,
    dilema: `<p>El comité de dirección quiere premiarle y proponerle como ejemplo. La directora financiera advierte de que, si los precios hubieran bajado, la pérdida habría puesto en riesgo los resultados del año.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Premiarías la decisión, el resultado o ninguno de los dos?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué es el “resulting” según Annie Duke?',
      options: ['Medir los resultados con precisión', 'Juzgar la calidad de una decisión por su resultado', 'Centrarse en los resultados a corto plazo', 'Decidir solo con datos'],
      answer: 1,
      explain: 'En condiciones de incertidumbre, el resultado depende de la decisión y de la suerte. Confundirlas lleva a aprender mal.' },
    { type: 'match', q: 'Empareja cada combinación con su interpretación.',
      pairs: [['Buena decisión, buen resultado', 'Merecido'], ['Buena decisión, mal resultado', 'Mala suerte'], ['Mala decisión, buen resultado', 'Buena suerte']],
      explain: 'La cuarta casilla, mala decisión y mal resultado, también es merecida.' },
    { type: 'num', q: 'Una apuesta tiene un 60 % de probabilidad de ganar 100 y un 40 % de perder 50. ¿Cuál es su valor esperado?', answer: 40, tol: 0.05,
      explain: '0,6 × 100 − 0,4 × 50 = 60 − 20 = 40.' },
    { type: 'num', q: 'Si la probabilidad de ganar baja al 30 %, con los mismos importes, ¿cuál es el valor esperado?', answer: -5, tol: 0.05, hint: 'Si el resultado es negativo, escribe el signo menos.',
      explain: '0,3 × 100 − 0,7 × 50 = 30 − 35 = −5. La apuesta deja de convenir en promedio.' },
    { type: 'tf', q: 'Si una decisión ha producido un mal resultado, necesariamente fue una mala decisión.', answer: false,
      explain: 'Una buena decisión puede salir mal por azar. Hay que revisar el proceso y la información disponible.' },
    { type: 'mcq', q: '¿Cuál de estos NO es uno de los seis elementos de la calidad de la decisión?',
      options: ['Alternativas creativas', 'Información fiable', 'Un buen resultado final', 'Compromiso con la acción'],
      answer: 2,
      explain: 'Los seis elementos son marco, alternativas, información, valores, razonamiento y compromiso. El resultado no forma parte de la decisión.' },
    { type: 'open', q: 'Recuerda una decisión importante tuya que salió bien o mal. Sepárala del resultado: ¿era buena con la información que tenías? ¿Qué parte fue suerte?',
      guide: 'qué sabías en su momento, qué alternativas consideraste, qué probabilidades estimaste, qué aprendiste del proceso y no solo del resultado.' }
  ],
  resumen: [
    'Una buena decisión puede salir mal y una mala puede salir bien.',
    'La calidad de la decisión depende de marco, alternativas, información, valores, razonamiento y compromiso.',
    'El valor esperado es la herramienta básica para comparar opciones inciertas.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 13,
  concept: `
<p>Los directivos usan la probabilidad constantemente —“es probable que el cliente renueve”, “hay riesgo de retraso”— pero pocas veces con números. Cuantificar obliga a pensar con precisión y permite combinar riesgos.</p>
<h3>Reglas básicas</h3>
<ul>
<li><strong>Complemento:</strong> P(no A) = 1 − P(A).</li>
<li><strong>Unión:</strong> P(A o B) = P(A) + P(B) − P(A y B).</li>
<li><strong>Sucesos independientes:</strong> P(A y B) = P(A) × P(B).</li>
<li><strong>Probabilidad condicionada:</strong> P(A | B) = P(A y B) / P(B), la probabilidad de A sabiendo que ha ocurrido B.</li>
</ul>
<h3>Cadenas de probabilidades</h3>
<p>Un proyecto que necesita tres aprobaciones independientes, cada una con un 90 % de probabilidad, solo tiene un 0,9 × 0,9 × 0,9 = 72,9 % de salir adelante. Y si dependes de cinco proveedores con un 2 % de probabilidad de fallo cada uno, la probabilidad de que falle al menos uno es 1 − 0,98⁵ ≈ 9,6 %. Los planes con muchos pasos “casi seguros” son mucho más frágiles de lo que parecen.</p>
<h3>La falacia de la conjunción</h3>
<p>Tversky y Kahneman (1983) describieron a “Linda”, una mujer comprometida con causas sociales, y preguntaron qué era más probable: que fuera cajera de banco, o cajera de banco y feminista activa. La mayoría eligió la segunda, aunque <strong>la conjunción de dos sucesos nunca puede ser más probable que uno solo</strong>. Las historias detalladas resultan más creíbles, pero son menos probables.</p>
<div class="example">Tras el accidente del Challenger en 1986, Richard Feynman descubrió que los directivos de la NASA estimaban la probabilidad de perder un transbordador en 1 entre 100.000, mientras que los ingenieros hablaban de alrededor de 1 entre 100. La diferencia no era técnica: era la presión institucional por presentar el programa como seguro.</div>
<div class="key">Pon números a la incertidumbre. Multiplicar probabilidades revela fragilidades que las palabras “probable” y “seguro” esconden.</div>`,
  caso: {
    titulo: 'Telecom Andina: el lanzamiento “seguro”',
    situacion: `<p>El plan de lanzamiento de un nuevo servicio depende de seis hitos: licencia, red, sistemas de facturación, acuerdo con el principal distribuidor, campaña y formación de la red comercial. Cada responsable asegura que su hito está “prácticamente garantizado”, alrededor del 90 %.</p>`,
    dilema: `<p>El consejo ha comunicado al mercado la fecha de lanzamiento. El director del proyecto pide recursos adicionales para reducir riesgos, pero el director financiero considera que el plan ya es sólido.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cuál es la probabilidad real de cumplir la fecha y qué harías con ella?'
  },
  ex: [
    { type: 'num', q: 'Un proyecto necesita tres aprobaciones independientes, cada una con un 90 % de probabilidad. ¿Cuál es la probabilidad de obtener las tres (en %)?', answer: 72.9, tol: 0.1, unit: '%',
      explain: '0,9 × 0,9 × 0,9 = 0,729 = 72,9 %.' },
    { type: 'num', q: 'Dependes de cinco proveedores independientes con un 2 % de probabilidad de fallo cada uno. ¿Cuál es la probabilidad de que falle al menos uno (en %)?', answer: 9.6, tol: 0.1, unit: '%',
      explain: '1 − 0,98⁵ = 1 − 0,904 ≈ 9,6 %.' },
    { type: 'num', q: 'De 200 clientes, 80 presentaron una queja y 40 de ellos se dieron de baja. ¿Cuál es la probabilidad de baja condicionada a haber presentado una queja (en %)?', answer: 50, tol: 0.1, unit: '%',
      explain: 'P(baja | queja) = 40 / 80 = 50 %.' },
    { type: 'num', q: 'En el caso de Telecom Andina, con seis hitos independientes al 90 %, ¿cuál es la probabilidad de cumplirlos todos (en %)?', answer: 53.1, tol: 0.2, unit: '%',
      explain: '0,9⁶ ≈ 0,531. Seis hitos “prácticamente garantizados” dan poco más de una probabilidad entre dos.' },
    { type: 'tf', q: 'La probabilidad de que ocurran a la vez A y B puede ser mayor que la probabilidad de A.', answer: false,
      explain: 'P(A y B) ≤ P(A) siempre. Creer lo contrario es la falacia de la conjunción.' },
    { type: 'mcq', q: '¿Qué enseña el problema de Linda?',
      options: ['Que las mujeres suelen trabajar en banca', 'Que una historia más detallada parece más probable aunque matemáticamente sea menos probable', 'Que la intuición suele acertar', 'Que la probabilidad no sirve para describir personas'],
      answer: 1,
      explain: 'Cada detalle añadido hace la historia más verosímil y, a la vez, menos probable.' },
    { type: 'open', q: 'Elige un plan o proyecto que conozcas y enumera los hitos de los que depende. Asigna una probabilidad a cada uno y calcula la probabilidad conjunta. ¿Te sorprende?',
      guide: 'los hitos críticos, si son independientes o están relacionados, la probabilidad conjunta y qué hitos conviene reforzar o tener alternativas para ellos.' }
  ],
  resumen: [
    'Complemento, unión, independencia y probabilidad condicionada son las reglas básicas.',
    'Muchos pasos “casi seguros” producen planes frágiles: las probabilidades se multiplican.',
    'Una conjunción nunca es más probable que cada uno de sus sucesos.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 14,
  concept: `
<p>El reverendo Thomas Bayes describió en el siglo XVIII cómo actualizar una creencia con nueva evidencia. Su teorema es la base del razonamiento con datos:</p>
<div class="key"><strong>P(H | E) = P(E | H) × P(H) / P(E)</strong></div>
<ul>
<li><strong>P(H):</strong> probabilidad inicial (a priori) de la hipótesis.</li>
<li><strong>P(E | H):</strong> probabilidad de observar la evidencia si la hipótesis es cierta.</li>
<li><strong>P(E):</strong> probabilidad total de observar la evidencia.</li>
<li><strong>P(H | E):</strong> probabilidad actualizada (a posteriori).</li>
</ul>
<h3>El ejemplo clásico</h3>
<p>Una enfermedad afecta al 2 % de la población. Una prueba la detecta en el 90 % de los enfermos y da falso positivo en el 5 % de los sanos. Si alguien da positivo, ¿qué probabilidad tiene de estar enfermo? De cada 1.000 personas, 20 están enfermas y 18 dan positivo; de las 980 sanas, 49 dan falso positivo. Solo 18 de 67 positivos están enfermos: <strong>alrededor del 27 %</strong>, no el 90 %.</p>
<h3>Ignorar la tasa base</h3>
<p>El error habitual es ignorar la <strong>tasa base</strong> (el 2 %). Ocurre en los negocios: un sistema antifraude con alta precisión, aplicado a operaciones donde el fraude es rarísimo, genera sobre todo falsas alarmas. Un candidato brillante en la entrevista puede no serlo en el puesto si la entrevista predice poco.</p>
<h3>Actualizar poco a poco</h3>
<p>Philip Tetlock estudió durante años a miles de pronosticadores. Los mejores, los <strong>superpronosticadores</strong>, partían de una tasa base y actualizaban sus estimaciones con frecuencia y en pequeños pasos al llegar nueva información, en lugar de aferrarse a su primera opinión o reaccionar en exceso.</p>
<div class="example">Una empresa estima en un 30 % la probabilidad de que un competidor lance un producto rival este año. Descubre que está contratando comerciales especializados, algo que haría con un 80 % de probabilidad si va a lanzarlo y con un 20 % si no. La probabilidad actualizada es 0,24 / (0,24 + 0,14) ≈ 63 %.</div>
<div class="key">Empieza siempre por la tasa base y pregúntate: ¿con qué frecuencia vería esta evidencia si mi hipótesis fuera falsa?</div>`,
  caso: {
    titulo: 'Banco Meridional: las alertas de fraude',
    situacion: `<p>Un banco ha implantado un sistema de detección de fraude que identifica correctamente el 95 % de las operaciones fraudulentas y marca por error el 2 % de las legítimas. El fraude afecta a 1 de cada 1.000 operaciones.</p>`,
    dilema: `<p>El sistema bloquea automáticamente las operaciones marcadas. Las quejas de clientes se han disparado y el equipo comercial pide desactivarlo. El equipo de riesgos defiende que detecta casi todo el fraude.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué proporción de las alertas son fraude real y cómo cambiarías el proceso?'
  },
  ex: [
    { type: 'num', q: 'Prevalencia del 2 %, la prueba detecta el 90 % de los enfermos y da falso positivo en el 5 % de los sanos. Si alguien da positivo, ¿qué probabilidad tiene de estar enfermo (en %)?', answer: 26.9, tol: 0.4, unit: '%',
      explain: '0,02 × 0,9 = 0,018. Falsos positivos: 0,98 × 0,05 = 0,049. Probabilidad = 0,018 / 0,067 ≈ 26,9 %.' },
    { type: 'num', q: 'Probabilidad inicial de un lanzamiento rival: 30 %. La señal aparece con un 80 % de probabilidad si lo lanza y con un 20 % si no. ¿Cuál es la probabilidad actualizada (en %)?', answer: 63.2, tol: 0.4, unit: '%',
      explain: '0,3 × 0,8 = 0,24; 0,7 × 0,2 = 0,14. Probabilidad = 0,24 / 0,38 ≈ 63,2 %.' },
    { type: 'mcq', q: 'En el caso del Banco Meridional (fraude 1 de cada 1.000, detección del 95 %, falsas alarmas del 2 %), ¿qué proporción aproximada de las alertas es fraude real?',
      options: ['Alrededor del 95 %', 'Alrededor del 50 %', 'Alrededor del 5 %', 'Menos del 1 %'],
      answer: 2,
      explain: 'De 100.000 operaciones: 95 fraudes detectados y unas 2.000 falsas alarmas. 95 / 2.095 ≈ 4,5 %. Bloquear automáticamente castiga a miles de clientes legítimos.' },
    { type: 'tf', q: 'Si una prueba acierta el 90 % de las veces, un resultado positivo implica un 90 % de probabilidad de tener la condición.', answer: false,
      explain: 'Depende de la tasa base. Con una condición poco frecuente, la mayoría de los positivos pueden ser falsos.' },
    { type: 'order', q: 'Ordena los pasos para actualizar una creencia con el razonamiento bayesiano.',
      items: ['Fijar la probabilidad inicial a partir de la tasa base', 'Estimar la probabilidad de la evidencia si la hipótesis es cierta', 'Estimar la probabilidad de la evidencia si la hipótesis es falsa', 'Calcular la probabilidad actualizada', 'Repetir cuando llegue nueva evidencia'],
      explain: 'La pregunta clave es el tercer paso, que casi siempre se olvida.' },
    { type: 'mcq', q: '¿Qué caracterizaba a los superpronosticadores estudiados por Tetlock?',
      options: ['Eran expertos con mucha experiencia en el sector', 'Partían de tasas base y actualizaban con frecuencia y en pequeños pasos', 'Confiaban en su intuición inicial', 'Usaban modelos matemáticos complejos'],
      answer: 1,
      explain: 'La disciplina de actualizar, más que la experiencia o la sofisticación técnica, explicaba su precisión.' },
    { type: 'open', q: '¿En qué decisión de tu trabajo se ignora la tasa base (contratación, alertas, previsiones, nuevos proyectos)? ¿Cómo cambiaría el análisis si la tuvieras en cuenta?',
      guide: 'cuál es la tasa base real del suceso, qué evidencia se usa, con qué frecuencia aparece esa evidencia cuando la hipótesis es falsa y qué decisión cambiaría.' }
  ],
  resumen: [
    'El teorema de Bayes actualiza una creencia inicial con nueva evidencia.',
    'Ignorar la tasa base lleva a sobrestimar enormemente lo que indica una señal.',
    'Los mejores pronosticadores actualizan con frecuencia y en pequeños pasos.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 14,
  concept: `
<p>Un <strong>árbol de decisión</strong> representa una decisión compleja como una secuencia de elecciones y sucesos inciertos. Obliga a explicitar alternativas, probabilidades y consecuencias.</p>
<h3>Notación</h3>
<ul>
<li><strong>Cuadrado:</strong> nodo de decisión, donde eliges.</li>
<li><strong>Círculo:</strong> nodo de azar, donde ocurre algo incierto con probabilidades.</li>
<li><strong>Extremos:</strong> resultados finales de cada camino.</li>
</ul>
<h3>Resolver hacia atrás</h3>
<p>Se resuelve de derecha a izquierda: en cada nodo de azar se calcula el valor esperado; en cada nodo de decisión se elige la rama de mayor valor.</p>
<div class="example">Lanzar un producto exige invertir 10 millones. Con un 40 % de probabilidad tendrá éxito y generará 40 millones; con un 60 %, solo 5 millones. Valor esperado de lanzar: 0,4 × 40 + 0,6 × 5 − 10 = 16 + 3 − 10 = <strong>9 millones</strong>, frente a 0 de no lanzar. Conviene lanzar.</div>
<h3>Probabilidad de indiferencia</h3>
<p>Cuando las probabilidades son dudosas, es útil calcular el <strong>umbral</strong> en el que la decisión cambia. En el ejemplo, lanzar conviene si p × 40 + (1 − p) × 5 &gt; 10, es decir, si p &gt; 5 / 35 ≈ 14,3 %. Si el equipo está seguro de que la probabilidad supera claramente ese umbral, no hace falta discutir si es el 35 % o el 45 %.</p>
<h3>Decisiones secuenciales</h3>
<p>Los árboles permiten valorar la <strong>flexibilidad</strong>: invertir por fases, abandonar si las cosas van mal o ampliar si van bien. En el desarrollo de fármacos, donde solo alrededor del 10 % de los candidatos que entran en ensayos clínicos llega a aprobarse, las farmacéuticas deciden por fases: cada resultado de ensayo es un nodo de azar seguido de una decisión de continuar o abandonar.</p>
<div class="key">El árbol no da la respuesta por sí solo, pero hace explícito lo que se supone y muestra qué incertidumbres importan de verdad.</div>`,
  caso: {
    titulo: 'Farmacéutica Lyra: ¿licenciar o desarrollar?',
    situacion: `<p>Una farmacéutica mediana tiene un fármaco que ha superado la fase II. Completar la fase III cuesta 60 millones, con un 50 % de probabilidad de éxito. Si tiene éxito, el fármaco valdría 200 millones; si fracasa, nada.</p>`,
    dilema: `<p>Una gran farmacéutica ofrece 35 millones ahora por la licencia, sin riesgo. El consejo está dividido: unos quieren el dinero seguro y otros creen que la empresa debe asumir el riesgo para crecer.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué dice el árbol de decisión y qué factores no recoge?'
  },
  ex: [
    { type: 'num', q: 'Invertir 10 millones da 40 millones con un 40 % de probabilidad y 5 millones con un 60 %. ¿Cuál es el valor esperado neto de invertir (en millones)?', answer: 9, tol: 0.05, unit: 'M€',
      explain: '0,4 × 40 + 0,6 × 5 − 10 = 16 + 3 − 10 = 9 millones.' },
    { type: 'num', q: 'Con los mismos importes, ¿a partir de qué probabilidad de éxito conviene invertir (en %)?', answer: 14.3, tol: 0.2, unit: '%',
      explain: 'p × 40 + (1 − p) × 5 = 10 → 35p = 5 → p ≈ 14,3 %.' },
    { type: 'num', q: 'En Farmacéutica Lyra, ¿cuál es el valor esperado neto de desarrollar la fase III por su cuenta (en millones)?', answer: 40, tol: 0.05, unit: 'M€',
      explain: '0,5 × 200 − 60 = 100 − 60 = 40 millones, frente a 35 millones seguros de la licencia.' },
    { type: 'match', q: 'Empareja cada elemento del árbol con su significado.',
      pairs: [['Cuadrado', 'Nodo de decisión'], ['Círculo', 'Nodo de azar'], ['Extremo de una rama', 'Resultado final']],
      explain: 'Distinguir lo que controlas de lo que no controlas es la base del análisis.' },
    { type: 'order', q: 'Ordena los pasos para construir y resolver un árbol de decisión.',
      items: ['Definir la decisión y las alternativas', 'Identificar los sucesos inciertos', 'Asignar probabilidades y resultados', 'Calcular valores esperados de derecha a izquierda', 'Elegir la rama de mayor valor y analizar la sensibilidad'],
      explain: 'Primero la estructura; después los números; al final, la resolución hacia atrás.' },
    { type: 'tf', q: 'Si el valor esperado de desarrollar (40 M) supera a la licencia (35 M), la decisión de desarrollar es obvia para cualquier empresa.', answer: false,
      explain: 'Hay un 50 % de perder 60 millones. Para una empresa mediana, ese riesgo puede ser inasumible. La actitud ante el riesgo también cuenta.' },
    { type: 'open', q: 'Dibuja el árbol de una decisión pendiente en tu organización: alternativas, incertidumbres principales, probabilidades y resultados. ¿Qué rama elegirías y a partir de qué umbral cambiarías de opinión?',
      guide: 'alternativas reales (incluida la de esperar o hacerlo por fases), las dos o tres incertidumbres clave, probabilidades razonadas, el valor esperado y el umbral de indiferencia.' }
  ],
  resumen: [
    'Un árbol de decisión distingue lo que eliges (cuadrados) de lo que no controlas (círculos).',
    'Se resuelve hacia atrás: valor esperado en el azar, máximo en las decisiones.',
    'El umbral de indiferencia muestra si la discusión sobre probabilidades es relevante.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 13,
  concept: `
<p>Antes de decidir casi siempre se puede obtener más información: un estudio de mercado, un piloto, un prototipo, un informe de expertos. La pregunta es <strong>cuánto vale</strong>.</p>
<h3>La regla fundamental</h3>
<p>La información solo tiene valor si <strong>puede cambiar la decisión</strong>. Si vas a lanzar el producto pase lo que pase, ningún estudio vale nada para esa decisión.</p>
<h3>Valor esperado de la información perfecta (VEIP)</h3>
<p>Es lo máximo que tendría sentido pagar por eliminar toda la incertidumbre: VEIP = valor esperado si supieras de antemano el resultado − valor esperado decidiendo ahora.</p>
<div class="example">Recupera el lanzamiento de la lección anterior: invertir 10 para obtener 40 (40 %) o 5 (60 %). Sin información, el valor esperado es 9. Con información perfecta, lanzarías solo si va a tener éxito: 0,4 × (40 − 10) + 0,6 × 0 = 12. El VEIP es 12 − 9 = <strong>3 millones</strong>. Ningún estudio, por bueno que sea, vale más de 3 millones para esta decisión.</div>
<h3>Información imperfecta</h3>
<p>Los estudios reales se equivocan, así que valen menos que el VEIP. Su valor depende de su fiabilidad, que se calcula con el teorema de Bayes. Además, la información tiene un coste en tiempo: esperar puede permitir que un competidor se adelante.</p>
<h3>Buscar la información que importa</h3>
<p>Douglas Hubbard sostiene en <em>How to Measure Anything</em> que las empresas suelen medir con detalle lo que es fácil y poco relevante, y no miden las variables más inciertas y decisivas. El análisis del valor de la información indica dónde merece la pena invertir en medir.</p>
<div class="example">En 2011 Netflix encargó dos temporadas de <em>House of Cards</em> por una cifra cercana a los 100 millones de dólares sin pedir el habitual episodio piloto. Su argumento: sus datos sobre lo que veían sus suscriptores (el director, el actor principal, la serie británica original) ya aportaban buena parte de la información que daría un piloto.</div>
<div class="key">Antes de pedir otro estudio, pregúntate: ¿qué resultado me haría cambiar de decisión? Si ninguno, decide ya.</div>`,
  caso: {
    titulo: 'Cervezas Altamira: ¿probar antes de lanzar?',
    situacion: `<p>Una cervecera va a lanzar una nueva marca en todo el país con una inversión de 12 millones. El equipo de marketing propone una prueba de mercado en dos ciudades durante seis meses, que cuesta 1,5 millones.</p>`,
    dilema: `<p>El director comercial teme que la prueba alerte a la competencia y retrase el lanzamiento a la temporada de verano siguiente. El análisis muestra que el VEIP de la decisión es de 2 millones, y la prueba solo predice correctamente el éxito en el 70 % de los casos.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Merece la pena la prueba de mercado?'
  },
  ex: [
    { type: 'num', q: 'Sin información el valor esperado es 9 millones; con información perfecta sería 12 millones. ¿Cuál es el VEIP (en millones)?', answer: 3, tol: 0.05, unit: 'M€',
      explain: 'VEIP = 12 − 9 = 3 millones: el máximo que tendría sentido pagar por eliminar la incertidumbre.' },
    { type: 'num', q: 'Invertir 20 da 50 con un 50 % de probabilidad y 10 con un 50 %. Sin información, el valor esperado es 10. Con información perfecta, solo invertirías si el resultado es 50. ¿Cuál es el VEIP?', answer: 5, tol: 0.05,
      explain: 'Con información perfecta: 0,5 × (50 − 20) + 0,5 × 0 = 15. VEIP = 15 − 10 = 5.' },
    { type: 'tf', q: 'Más información siempre tiene valor para una decisión.', answer: false,
      explain: 'Solo tiene valor si puede cambiar la decisión. Si decidirías lo mismo con cualquier resultado, no vale nada.' },
    { type: 'mcq', q: 'En Cervezas Altamira, el VEIP es de 2 millones y la prueba cuesta 1,5 millones, es imperfecta y retrasa el lanzamiento. ¿Qué es más razonable?',
      options: ['Hacer la prueba, porque cuesta menos que el VEIP', 'Probablemente no hacerla: una prueba imperfecta vale bastante menos que el VEIP y además tiene costes de retraso y de exposición a la competencia', 'Hacer dos pruebas para tener más seguridad', 'Pagar hasta 2 millones por cualquier estudio'],
      answer: 1,
      explain: 'El VEIP es un techo. Con un 70 % de fiabilidad y el coste del retraso, el valor neto de la prueba es dudoso. Podrían buscarse fuentes de información más rápidas y baratas.' },
    { type: 'mcq', q: '¿Qué sostiene Douglas Hubbard sobre la medición en las empresas?',
      options: ['Que se mide demasiado poco en general', 'Que se suele medir lo fácil y poco relevante, y no las variables más inciertas y decisivas', 'Que las variables intangibles no se pueden medir', 'Que la medición debe dejarse a los expertos'],
      answer: 1,
      explain: 'El valor de la información indica qué variables merece la pena medir: las más inciertas y con más impacto en la decisión.' },
    { type: 'order', q: 'Ordena los pasos para decidir si comprar información.',
      items: ['Identificar qué resultado cambiaría la decisión', 'Calcular el valor esperado decidiendo ahora', 'Calcular el VEIP', 'Estimar la fiabilidad y el coste real del estudio', 'Comparar su valor con su coste y el del retraso'],
      explain: 'Si ningún resultado cambia la decisión, el proceso termina en el primer paso.' },
    { type: 'open', q: '¿Qué estudio o informe se está esperando en tu organización antes de decidir algo? ¿Qué resultado haría cambiar la decisión? ¿Vale lo que cuesta, incluido el tiempo?',
      guide: 'la decisión concreta, qué resultados del estudio la cambiarían, el coste directo y el del retraso, y si hay formas más rápidas o baratas de reducir la incertidumbre clave.' }
  ],
  resumen: [
    'La información solo vale si puede cambiar la decisión.',
    'El VEIP es el máximo que tendría sentido pagar por eliminar la incertidumbre.',
    'La información imperfecta vale menos, y el retraso también tiene un coste.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 13,
  concept: `
<p>¿Preferirías 500.000 € seguros o una moneda al aire en la que puedes ganar 1 millón o nada? Ambas opciones tienen el mismo valor esperado, pero casi todo el mundo elige el dinero seguro. El valor esperado no basta: importa la <strong>actitud ante el riesgo</strong>.</p>
<h3>Utilidad y equivalente cierto</h3>
<p>Daniel Bernoulli explicó en 1738 que el valor de cada euro adicional disminuye a medida que se tiene más: <strong>utilidad marginal decreciente</strong>. El <strong>equivalente cierto</strong> es la cantidad segura que consideras igual de buena que una opción incierta. La <strong>prima de riesgo</strong> es la diferencia entre el valor esperado y el equivalente cierto.</p>
<p>Si para ti la moneda al aire (valor esperado de 500.000 €) equivale a 350.000 € seguros, tu prima de riesgo es de 150.000 €. Con una función de utilidad raíz cuadrada, una apuesta al 50 % entre 100 y 0 da una utilidad esperada de 0,5 × √100 = 5, que equivale a 25 seguros.</p>
<h3>La teoría prospectiva</h3>
<p>Kahneman y Tversky (1979) mostraron que las personas no se comportan como predice la utilidad clásica:</p>
<ul>
<li>Valoran <strong>ganancias y pérdidas</strong> respecto a un punto de referencia, no la riqueza total.</li>
<li>Las pérdidas pesan alrededor del <strong>doble</strong> que las ganancias equivalentes.</li>
<li>Son aversas al riesgo en las ganancias, pero <strong>buscan riesgo en las pérdidas</strong>: prefieren apostar a aceptar una pérdida segura.</li>
</ul>
<h3>El riesgo en la empresa</h3>
<p>Una gran empresa con accionistas diversificados debería ser casi neutral al riesgo en apuestas pequeñas en relación con su tamaño. Sin embargo, Kahneman y Lovallo (1993) observaron que los directivos tienden a <strong>decisiones tímidas</strong>: rechazan proyectos uno a uno por miedo a la pérdida, aunque en conjunto una cartera de esos proyectos sería claramente rentable.</p>
<div class="example">Se cuenta que un consejero delegado preguntó a sus directivos si aceptarían un proyecto con un 50 % de probabilidad de ganar el 300 % de la inversión y un 50 % de perderla. Casi todos lo rechazaron por miedo a perder su puesto. Él quería que lo aceptaran todos, porque para la empresa, con muchos proyectos así, el resultado era excelente.</div>
<div class="key">Distingue el riesgo para la empresa del riesgo para quien decide. Agrupar decisiones en carteras corrige gran parte de la timidez.</div>`,
  caso: {
    titulo: 'Grupo Rías: la cartera de innovación',
    situacion: `<p>Un grupo industrial facturó 2.000 millones el año pasado. Su comité de inversiones ha rechazado diez proyectos de innovación de 2 millones cada uno, con un 30 % de probabilidad de multiplicar por cinco la inversión y un 70 % de perderla.</p>`,
    dilema: `<p>Los directores que los proponían serían evaluados por el resultado de cada proyecto, y ninguno quiere asociarse a un fracaso. El director financiero subraya que siete de cada diez fracasarían.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo cambiarías la forma de decidir y de evaluar estos proyectos?'
  },
  ex: [
    { type: 'num', q: 'Una apuesta tiene un valor esperado de 500.000 € y tu equivalente cierto es de 350.000 €. ¿Cuál es tu prima de riesgo (en €)?', answer: 150000, tol: 1, unit: '€',
      explain: 'Prima de riesgo = valor esperado − equivalente cierto = 150.000 €.' },
    { type: 'num', q: 'Con una función de utilidad raíz cuadrada, ¿cuál es el equivalente cierto de una apuesta al 50 % entre 100 y 0?', answer: 25, tol: 0.05,
      explain: 'Utilidad esperada = 0,5 × √100 + 0,5 × 0 = 5. Equivalente cierto = 5² = 25.' },
    { type: 'num', q: 'En Grupo Rías, cada proyecto cuesta 2 millones y tiene un 30 % de probabilidad de devolver 10 millones. ¿Cuál es el valor esperado neto de cada proyecto (en millones)?', answer: 1, tol: 0.05, unit: 'M€',
      explain: '0,3 × 10 − 2 = 3 − 2 = 1 millón. Diez proyectos: 10 millones de valor esperado neto para un grupo de 2.000 millones de facturación.' },
    { type: 'tf', q: 'Según la teoría prospectiva, las personas tienden a buscar riesgo cuando se enfrentan a pérdidas.', answer: true,
      explain: 'Preferimos apostar antes que aceptar una pérdida segura, lo que explica que se mantengan proyectos fallidos.' },
    { type: 'match', q: 'Empareja cada concepto con su definición.',
      pairs: [['Equivalente cierto', 'Cantidad segura igual de atractiva que una apuesta'], ['Prima de riesgo', 'Diferencia entre valor esperado y equivalente cierto'], ['Aversión a la pérdida', 'Las pérdidas pesan más que las ganancias equivalentes']],
      explain: 'Son los conceptos básicos para incorporar la actitud ante el riesgo a las decisiones.' },
    { type: 'mcq', q: '¿Qué solución aborda mejor la timidez de los directivos de Grupo Rías?',
      options: ['Exigir más análisis a cada proyecto', 'Evaluar los proyectos como cartera y valorar a los directivos por la calidad de sus decisiones, no por el resultado de cada apuesta', 'Aprobar solo proyectos con más del 50 % de probabilidad de éxito', 'Rechazar todos los proyectos de innovación'],
      answer: 1,
      explain: 'Agrupar decisiones y separar decisión de resultado corrige la aversión al riesgo individual.' },
    { type: 'open', q: '¿Qué proyectos razonables se rechazan en tu organización porque nadie quiere asumir un posible fracaso? ¿Cómo cambiarías incentivos y proceso?',
      guide: 'el tamaño del riesgo en relación con la empresa, la diferencia entre riesgo para la empresa y para quien decide, cómo agrupar en cartera y cómo evaluar el proceso y no solo el resultado.' }
  ],
  resumen: [
    'El equivalente cierto y la prima de riesgo incorporan la actitud ante el riesgo.',
    'La teoría prospectiva: las pérdidas pesan el doble y buscamos riesgo para evitarlas.',
    'Las empresas deberían decidir sobre carteras para evitar la timidez de cada directivo.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 13,
  concept: `
<p>Antes de cualquier análisis sofisticado, un directivo debe saber resumir y leer datos. Las medidas básicas responden a dos preguntas: <strong>dónde está el centro</strong> y <strong>cuánto varían</strong> los datos.</p>
<h3>Centro: media, mediana y moda</h3>
<p>La <strong>media</strong> es sensible a valores extremos; la <strong>mediana</strong> (el valor central) no. Con salarios de 30, 32, 35, 38 y 165 mil euros, la media es 60 mil, pero la mediana es 35 mil. Cuando la distribución es asimétrica —ingresos, tamaño de clientes, ventas por producto—, la mediana suele describir mejor el caso típico.</p>
<h3>Dispersión</h3>
<p>La <strong>desviación típica</strong> mide la distancia media de los datos a la media. Los <strong>percentiles</strong> indican qué proporción queda por debajo de un valor: el percentil 90 de los plazos de entrega dice cuánto esperan los clientes peor atendidos, algo que la media oculta.</p>
<h3>La distribución normal</h3>
<p>Muchos fenómenos se parecen a una campana. En una distribución normal, alrededor del <strong>68 %</strong> de los datos está a menos de una desviación típica de la media, el <strong>95 %</strong> a menos de dos y el <strong>99,7 %</strong> a menos de tres.</p>
<h3>Colas gruesas</h3>
<p>Otros fenómenos —rentabilidades financieras, ventas de éxitos editoriales, pérdidas por catástrofes— tienen <strong>colas gruesas</strong>: los valores extremos son mucho más frecuentes que en una normal. Nassim Taleb llamó <strong>cisnes negros</strong> a esos sucesos raros y de enorme impacto.</p>
<div class="example">En agosto de 2007, el director financiero de Goldman Sachs, David Viniar, declaró que estaban viendo movimientos de “25 desviaciones típicas, varios días seguidos”. En una distribución normal, un movimiento así no ocurriría ni una vez en la historia del universo. El problema no era la mala suerte, sino unos modelos de riesgo que suponían normalidad donde había colas gruesas.</div>
<div class="key">Mira siempre la distribución, no solo la media. Y pregúntate si los extremos pueden ser más frecuentes de lo que supone tu modelo.</div>`,
  caso: {
    titulo: 'Logística Faro: el plazo medio engañoso',
    situacion: `<p>Una empresa de paquetería anuncia un plazo medio de entrega de 1,8 días, mejor que el de sus rivales. Sin embargo, su índice de satisfacción es el peor del sector y pierde grandes clientes.</p>`,
    dilema: `<p>El análisis de datos muestra que el 85 % de los envíos llega en un día, pero el 5 % tarda más de siete. El equipo de operaciones propone seguir mejorando el plazo medio; el de clientes quiere un objetivo sobre el percentil 95.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué indicador gestionarías y por qué?'
  },
  ex: [
    { type: 'num', q: 'Los salarios de un equipo son 30, 32, 35, 38 y 165 mil euros. ¿Cuál es la media (en miles)?', answer: 60, tol: 0.05, unit: 'mil €',
      explain: '(30 + 32 + 35 + 38 + 165) / 5 = 300 / 5 = 60. La mediana es 35: un valor extremo distorsiona la media.' },
    { type: 'num', q: 'Una variable normal tiene media 100 y desviación típica 15. ¿Qué porcentaje aproximado de los datos está entre 70 y 130?', answer: 95, tol: 0.5, unit: '%',
      explain: '70 y 130 están a dos desviaciones típicas de la media: alrededor del 95 %.' },
    { type: 'num', q: 'Las ventas diarias siguen una normal de media 200 y desviación típica 20. ¿Qué porcentaje aproximado de días se venden más de 240 unidades?', answer: 2.5, tol: 0.2, unit: '%',
      explain: '240 está a dos desviaciones por encima. Fuera de ± 2σ queda el 5 %, la mitad por arriba: 2,5 %.' },
    { type: 'tf', q: 'En una distribución muy asimétrica, la media es siempre la mejor medida del caso típico.', answer: false,
      explain: 'Con asimetría, la media se desplaza hacia los extremos. La mediana suele representar mejor el caso típico.' },
    { type: 'mcq', q: 'En Logística Faro, ¿qué indicador refleja mejor la experiencia de los clientes insatisfechos?',
      options: ['El plazo medio', 'El percentil 95 del plazo de entrega', 'La moda', 'El número de envíos'],
      answer: 1,
      explain: 'La media de 1,8 días esconde que 1 de cada 20 envíos tarda más de una semana. Los clientes recuerdan los extremos.' },
    { type: 'mcq', q: '¿Qué revelaba la declaración de David Viniar sobre los movimientos de “25 desviaciones típicas”?',
      options: ['Que Goldman Sachs había tenido una mala suerte extraordinaria', 'Que sus modelos suponían una distribución normal donde había colas gruesas', 'Que los mercados eran perfectamente predecibles', 'Que la desviación típica era muy pequeña'],
      answer: 1,
      explain: 'Cuando un suceso “imposible” ocurre varios días seguidos, el modelo está mal.' },
    { type: 'open', q: '¿Qué indicador de tu organización se gestiona por su media y esconde una distribución problemática? ¿Qué medida usarías en su lugar?',
      guide: 'un indicador concreto (plazos, ventas por cliente, tiempos de respuesta), la forma de su distribución, qué esconde la media y qué percentil o medida de dispersión reflejaría mejor el problema.' }
  ],
  resumen: [
    'La mediana resiste los extremos; la media no.',
    'En una normal, el 68 %, el 95 % y el 99,7 % de los datos están a 1, 2 y 3 desviaciones típicas.',
    'Muchos riesgos tienen colas gruesas: los extremos son más frecuentes de lo que supone la normal.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 13,
  concept: `
<p>Casi nunca se puede observar a toda la población: se toma una <strong>muestra</strong>. La estadística permite saber cuánto se puede confiar en lo que dice esa muestra.</p>
<h3>El intervalo de confianza</h3>
<p>Para una media, el intervalo de confianza del 95 % es aproximadamente: <strong>media ± 1,96 × s / √n</strong>, donde s es la desviación típica y n el tamaño de la muestra. Con 400 clientes, un gasto medio de 50 € y una desviación de 20 €, el error típico es 20 / 20 = 1 €, y el margen de error es ± 1,96 €.</p>
<p>Para una proporción, el margen es 1,96 × √[p(1 − p) / n]. Una encuesta de 1.000 personas con un resultado del 50 % tiene un margen de error de unos ± 3,1 puntos.</p>
<h3>El tamaño importa, pero con rendimientos decrecientes</h3>
<p>El margen depende de la raíz de n: para <strong>reducirlo a la mitad hay que cuadruplicar la muestra</strong>. Y, sorprendentemente, no depende del tamaño de la población: 1.000 encuestas sirven igual para una ciudad que para un país.</p>
<h3>Más grave que el tamaño: el sesgo</h3>
<p>Una muestra enorme pero sesgada es peor que una pequeña y representativa.</p>
<div class="example">En 1936 la revista <em>Literary Digest</em> recibió unos 2,4 millones de respuestas a su encuesta electoral y predijo una victoria clara de Alf Landon. George Gallup, con una muestra de unas 50.000 personas bien seleccionadas, predijo la victoria de Franklin D. Roosevelt, que ganó por amplio margen. La revista había obtenido sus direcciones de listas de propietarios de coches y teléfonos, más ricos que la media en plena Gran Depresión.</div>
<p>Otro sesgo frecuente es el de <strong>supervivencia</strong>. En la Segunda Guerra Mundial, el estadístico Abraham Wald recomendó reforzar los aviones donde los que volvían <em>no</em> tenían impactos: los que recibían disparos en esas zonas no regresaban.</p>
<div class="key">Antes de preguntar si la muestra es grande, pregunta si es representativa y quién falta en ella.</div>`,
  caso: {
    titulo: 'Seguros Atalaya: la encuesta de satisfacción',
    situacion: `<p>Una aseguradora envía una encuesta por correo electrónico a todos sus clientes tras cada siniestro. Responde el 8 % y la satisfacción media es de 8,9 sobre 10. El comité de dirección la usa para fijar los bonus del área de siniestros.</p>`,
    dilema: `<p>Mientras tanto, las bajas de clientes que han tenido un siniestro duplican las del resto. Un analista sugiere llamar a una muestra aleatoria de 400 clientes, incluidos los que se han dado de baja, con un coste mayor y unos resultados probablemente peores.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué dato usarías para decidir y para pagar bonus?'
  },
  ex: [
    { type: 'num', q: 'Una muestra de 400 clientes tiene un gasto medio de 50 € y una desviación típica de 20 €. ¿Cuál es el margen de error al 95 % (en €)?', answer: 1.96, tol: 0.02, unit: '€',
      explain: 'Error típico = 20 / √400 = 1. Margen = 1,96 × 1 = 1,96 €.' },
    { type: 'num', q: 'Una encuesta de 1.000 personas da un 50 % de apoyo. ¿Cuál es el margen de error al 95 % (en puntos porcentuales)?', answer: 3.1, tol: 0.1, unit: 'pp',
      explain: '1,96 × √(0,25 / 1.000) = 1,96 × 0,0158 ≈ 3,1 puntos.' },
    { type: 'mcq', q: 'Si quieres reducir el margen de error a la mitad, ¿cuánto tiene que crecer la muestra?',
      options: ['El doble', 'Cuatro veces', 'Diez veces', 'Depende del tamaño de la población'],
      answer: 1,
      explain: 'El margen depende de 1 / √n: dividirlo por 2 exige multiplicar n por 4.' },
    { type: 'tf', q: 'Una muestra de 2,4 millones de respuestas es siempre más fiable que una de 50.000.', answer: false,
      explain: 'El caso del Literary Digest demuestra que el sesgo de selección pesa más que el tamaño.' },
    { type: 'mcq', q: '¿Por qué Abraham Wald recomendó reforzar las zonas de los aviones que volvían sin impactos?',
      options: ['Porque eran las zonas más débiles por diseño', 'Porque los aviones alcanzados en esas zonas no regresaban, así que no aparecían en la muestra', 'Porque eran las más baratas de reforzar', 'Porque los pilotos lo pedían'],
      answer: 1,
      explain: 'Es el sesgo de supervivencia: la muestra solo contenía a los que sobrevivieron.' },
    { type: 'match', q: 'Empareja cada sesgo de muestreo con un ejemplo.',
      pairs: [['Sesgo de selección', 'Encuestar solo a propietarios de teléfono en 1936'], ['Sesgo de supervivencia', 'Estudiar solo las empresas que siguen existiendo'], ['Sesgo de no respuesta', 'Solo contestan la encuesta los clientes satisfechos']],
      explain: 'Los tres hacen que la muestra no represente a la población, sea cual sea su tamaño.' },
    { type: 'open', q: '¿Qué dato de tu organización se basa en una muestra que podría estar sesgada (encuestas, casos de éxito, clientes que se quejan)? ¿Quién falta en esa muestra?',
      guide: 'cómo se obtiene la muestra, quién tiene más probabilidad de aparecer o de faltar, en qué dirección sesgaría el resultado y cómo obtener una muestra aleatoria.' }
  ],
  resumen: [
    'Intervalo de confianza: media ± 1,96 × s / √n.',
    'Para reducir el margen de error a la mitad hay que cuadruplicar la muestra.',
    'El sesgo de la muestra es más peligroso que su tamaño: pregunta quién falta.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 14,
  concept: `
<p>Un <strong>contraste de hipótesis</strong> evalúa si una diferencia observada es real o puede deberse al azar. Su aplicación más extendida en los negocios es el <strong>test A/B</strong>: comparar dos versiones de algo asignando a los clientes al azar.</p>
<h3>La lógica</h3>
<ul>
<li><strong>Hipótesis nula:</strong> no hay diferencia entre A y B.</li>
<li><strong>Valor p:</strong> probabilidad de observar una diferencia al menos tan grande como la observada <em>si la hipótesis nula fuera cierta</em>.</li>
<li>Si el valor p es menor que el nivel de significación (normalmente el 5 %), se rechaza la hipótesis nula. Para un contraste bilateral, eso equivale a un estadístico z mayor que 1,96 en valor absoluto.</li>
</ul>
<p>El valor p <strong>no</strong> es la probabilidad de que la hipótesis nula sea cierta, ni mide el tamaño o la importancia del efecto.</p>
<h3>Dos tipos de error</h3>
<p><strong>Error tipo I</strong> (falso positivo): concluir que hay efecto cuando no lo hay. <strong>Error tipo II</strong> (falso negativo): no detectar un efecto real. La <strong>potencia</strong> de un test es la probabilidad de detectar un efecto que existe; aumenta con el tamaño de la muestra.</p>
<h3>Errores frecuentes</h3>
<ul>
<li><strong>Mirar antes de tiempo</strong> y parar el test en cuanto “sale significativo”: multiplica los falsos positivos.</li>
<li>Probar muchas variantes y quedarse con la que sale bien por azar.</li>
<li>Confundir significación estadística con importancia económica.</li>
</ul>
<div class="example">Ronny Kohavi contó en <em>HBR</em> (2017) que un ingeniero de Bing propuso un cambio menor en cómo se mostraban los titulares de los anuncios. La idea estuvo meses aparcada; cuando por fin se probó con un test A/B, aumentó los ingresos un 12 %, más de 100 millones de dólares al año en Estados Unidos. Empresas como Booking.com realizan miles de experimentos al año y la mayoría de las ideas no mejoran nada.</div>
<div class="key">Los experimentos aleatorios son la mejor forma de saber si algo funciona. Defínelos antes de empezar y no los detengas cuando te guste el resultado.</div>`,
  caso: {
    titulo: 'Moda Cierzo: el nuevo proceso de pago',
    situacion: `<p>Una tienda online ha probado un nuevo proceso de pago con 10.000 visitantes por versión. La conversión pasó del 5,0 % al 5,6 %. El estadístico z es 1,89. El equipo de producto quiere implantarlo ya y anunciarlo como “un 12 % más de ventas”.</p>`,
    dilema: `<p>El analista de datos recuerda que el test se diseñó para durar cuatro semanas y solo lleva dos. Alargarlo retrasa una mejora que podría ser real; implantarlo ahora puede basarse en ruido.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Implantarías el cambio, seguirías probando o lo descartarías?'
  },
  ex: [
    { type: 'num', q: 'La conversión pasa del 5,0 % al 5,6 %. ¿Cuál es el aumento relativo (en %)?', answer: 12, tol: 0.1, unit: '%',
      explain: '(5,6 − 5,0) / 5,0 = 12 %. En términos absolutos son 0,6 puntos.' },
    { type: 'mcq', q: 'En Moda Cierzo, con un estadístico z de 1,89 en un contraste bilateral al 5 %, ¿qué se concluye?',
      options: ['La diferencia es significativa', 'La diferencia no es significativa al 5 %: no se puede descartar que sea azar', 'El nuevo proceso es peor', 'El test está mal hecho'],
      answer: 1,
      explain: '1,89 es menor que 1,96. Además, el test se ha mirado antes de tiempo. Lo prudente es completar las cuatro semanas.' },
    { type: 'tf', q: 'Un valor p de 0,03 significa que hay un 3 % de probabilidad de que la hipótesis nula sea cierta.', answer: false,
      explain: 'Es la probabilidad de observar un resultado así o más extremo si la hipótesis nula fuera cierta. No es la probabilidad de la hipótesis.' },
    { type: 'match', q: 'Empareja cada concepto con su significado.',
      pairs: [['Error tipo I', 'Concluir que hay efecto cuando no lo hay'], ['Error tipo II', 'No detectar un efecto que sí existe'], ['Potencia', 'Probabilidad de detectar un efecto real']],
      explain: 'Aumentar la muestra reduce el error tipo II y aumenta la potencia.' },
    { type: 'order', q: 'Ordena los pasos de un test A/B bien diseñado.',
      items: ['Formular la hipótesis y la métrica principal', 'Calcular el tamaño de muestra y la duración necesarios', 'Asignar a los usuarios al azar entre A y B', 'Esperar al final del periodo previsto', 'Analizar la significación y el impacto económico'],
      explain: 'Decidir la duración antes de empezar evita el error de parar el test cuando el resultado gusta.' },
    { type: 'mcq', q: '¿Qué ilustra el ejemplo de los titulares de anuncios de Bing?',
      options: ['Que las grandes ideas siempre se reconocen enseguida', 'Que pequeños cambios pueden tener grandes efectos y que solo un experimento permite saberlo', 'Que los tests A/B no sirven para cambios pequeños', 'Que la intuición de los directivos es fiable'],
      answer: 1,
      explain: 'La idea estuvo meses aparcada porque nadie creía en ella. El experimento demostró su valor.' },
    { type: 'open', q: '¿Qué decisión de tu organización se toma por intuición o por opinión del más veterano y podría someterse a un experimento? ¿Cómo lo diseñarías?',
      guide: 'la hipótesis, la métrica principal, cómo asignar al azar, el tamaño y la duración, y cómo evitar los errores de mirar antes de tiempo o de probar demasiadas variantes.' }
  ],
  resumen: [
    'El valor p mide la compatibilidad de los datos con la hipótesis nula, no la probabilidad de que sea cierta.',
    'Los tests A/B aleatorios son la mejor forma de saber si algo funciona.',
    'Define la duración antes de empezar y distingue significación de importancia económica.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 14,
  concept: `
<p>La <strong>regresión</strong> estima la relación entre una variable que queremos explicar y una o varias variables explicativas. Una regresión simple tiene la forma <strong>y = a + b × x</strong>.</p>
<h3>Interpretar una regresión</h3>
<p>Si un análisis da <em>ventas = 120 + 3,5 × publicidad</em> (ambas en miles de euros), cada mil euros adicionales de publicidad se <strong>asocian</strong> con 3.500 € más de ventas, y con 40.000 € de publicidad se predicen ventas de 260.000 €. El <strong>R²</strong> indica qué proporción de la variación de y explica el modelo: un R² de 0,64 corresponde a una correlación de 0,8.</p>
<h3>Correlación no es causalidad</h3>
<p>Que dos variables se muevan juntas no significa que una cause la otra. Las trampas habituales:</p>
<ul>
<li><strong>Variable omitida (confusora):</strong> las ventas de helados y los ahogamientos se correlacionan porque ambos suben en verano.</li>
<li><strong>Causalidad inversa:</strong> las empresas que más invierten en publicidad pueden hacerlo porque ya venden más.</li>
<li><strong>Selección:</strong> los clientes que usan una nueva función pueden ser distintos de los que no la usan.</li>
<li><strong>Correlación espuria:</strong> con suficientes variables, siempre aparecen coincidencias sin sentido.</li>
</ul>
<h3>Cómo acercarse a la causalidad</h3>
<p>El método más fiable es el <strong>experimento aleatorio</strong>. Cuando no es posible, existen técnicas como los experimentos naturales o las diferencias en diferencias, y sobre todo el razonamiento sobre el mecanismo.</p>
<div class="example">Durante años, los estudios observacionales sugerían que la terapia hormonal reducía el riesgo cardiovascular de las mujeres tras la menopausia. En 2002 un gran ensayo aleatorio, el Women’s Health Initiative, encontró lo contrario: un aumento del riesgo. Las mujeres que tomaban la terapia eran, de media, más sanas y de mayor nivel socioeconómico. Google Flu Trends, que predecía la gripe a partir de búsquedas, llegó a estimar casi el doble de casos que los datos oficiales en la temporada 2012–2013: correlaciones sin modelo causal que dejaron de funcionar.</div>
<div class="key">Ante una correlación, pregunta siempre: ¿qué otra cosa podría explicarla? ¿Podemos hacer un experimento?</div>`,
  caso: {
    titulo: 'Gimnasios Pulso: la aplicación que retiene',
    situacion: `<p>Una cadena de gimnasios descubre que los socios que usan su aplicación móvil tienen una tasa de baja anual del 15 %, frente al 40 % de los que no la usan. Marketing propone invertir 3 millones en promocionar la aplicación para reducir las bajas.</p>`,
    dilema: `<p>El analista advierte de que los socios que descargan la aplicación pueden ser, simplemente, los más motivados. Propone primero un experimento: ofrecer incentivos para descargarla a un grupo aleatorio de socios y comparar las bajas con un grupo de control.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Invertirías ya o harías el experimento primero?'
  },
  ex: [
    { type: 'num', q: 'Con el modelo ventas = 120 + 3,5 × publicidad (en miles de €), ¿qué ventas se predicen con 40 mil € de publicidad (en miles de €)?', answer: 260, tol: 0.05, unit: 'mil €',
      explain: '120 + 3,5 × 40 = 120 + 140 = 260 mil euros.' },
    { type: 'num', q: 'Una regresión simple tiene un R² de 0,64 y pendiente positiva. ¿Cuál es el coeficiente de correlación?', answer: 0.8, tol: 0.01,
      explain: 'En una regresión simple, la correlación es la raíz de R²: √0,64 = 0,8.' },
    { type: 'match', q: 'Empareja cada trampa con un ejemplo.',
      pairs: [['Variable omitida', 'Helados y ahogamientos suben en verano'], ['Causalidad inversa', 'Las empresas que venden más invierten más en publicidad'], ['Selección', 'Los socios más motivados descargan la aplicación']],
      explain: 'Todas producen correlaciones que no implican que una variable cause la otra.' },
    { type: 'tf', q: 'Un coeficiente de regresión significativo demuestra que la variable explicativa causa los cambios en la variable explicada.', answer: false,
      explain: 'La regresión muestra asociación. La causalidad requiere un diseño adecuado, idealmente un experimento.' },
    { type: 'mcq', q: '¿Qué lección deja el caso de la terapia hormonal y el ensayo de 2002?',
      options: ['Que los ensayos aleatorios no son fiables', 'Que los estudios observacionales pueden mostrar una relación incluso opuesta a la real si los grupos son distintos', 'Que la medicina no puede usar estadística', 'Que el R² era bajo'],
      answer: 1,
      explain: 'Las mujeres que tomaban la terapia eran distintas de las que no. El ensayo aleatorio eliminó esa diferencia.' },
    { type: 'mcq', q: 'En Gimnasios Pulso, ¿qué es lo más sensato?',
      options: ['Invertir los 3 millones de inmediato', 'Hacer primero un experimento aleatorio para medir el efecto causal de la aplicación sobre las bajas', 'Descartar la aplicación', 'Hacer una regresión con más variables y decidir con ella'],
      answer: 1,
      explain: 'El experimento separa el efecto de la aplicación del perfil de quienes la usan. Puede costar poco y evitar una inversión basada en una correlación.' },
    { type: 'open', q: '¿Qué conclusión causal se da por buena en tu organización a partir de una correlación? ¿Qué otra explicación podría tener y cómo la comprobarías?',
      guide: 'la correlación concreta, posibles variables omitidas, causalidad inversa o selección, y un experimento o comparación que permitiría separar la causa.' }
  ],
  resumen: [
    'La regresión estima asociaciones; el R² mide qué parte de la variación explica.',
    'Correlación no es causalidad: variables omitidas, causalidad inversa y selección.',
    'El experimento aleatorio es la forma más fiable de establecer causalidad.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 13,
  concept: `
<p>La hoja de cálculo es la herramienta de análisis más usada en la empresa y también una de las más peligrosas. Diversos estudios han encontrado errores en la gran mayoría de las hojas de cálculo complejas revisadas.</p>
<h3>Errores célebres</h3>
<div class="example">En 2010 los economistas Reinhart y Rogoff publicaron que los países con deuda pública superior al 90 % del PIB crecían mucho menos. El estudio influyó en el debate sobre la austeridad. En 2013 un estudiante de doctorado, Thomas Herndon, descubrió un error de rango en su hoja de cálculo que excluía varios países, entre otros problemas; corregido, el efecto era mucho menor. En 2012, en el caso de la “ballena de Londres”, JPMorgan perdió más de 6.000 millones de dólares; su informe interno señaló, entre otros fallos, un modelo de riesgo con operaciones copiadas a mano en hojas de cálculo y una fórmula que dividía por la suma en lugar de por la media, lo que infravaloraba el riesgo.</div>
<h3>Buenas prácticas</h3>
<ul>
<li>Separar <strong>supuestos</strong> (entradas), <strong>cálculos</strong> y <strong>resultados</strong>.</li>
<li>No escribir números dentro de las fórmulas: todo supuesto en una celda identificada.</li>
<li>Documentar las fuentes y hacer comprobaciones cruzadas.</li>
<li>Pedir que otra persona revise el modelo.</li>
</ul>
<h3>Análisis de sensibilidad</h3>
<p>Un modelo da un número, pero lo valioso es saber <strong>qué supuestos lo mueven</strong>. Con beneficio = unidades × (precio − coste variable) − costes fijos, y 10.000 unidades, precio de 50 €, coste variable de 30 € y fijos de 120.000 €, el beneficio es de 80.000 €. Si el precio baja un 10 %, el beneficio cae a 30.000 €, un 62,5 % menos. El punto muerto es 120.000 / 20 = 6.000 unidades.</p>
<p>El <strong>gráfico de tornado</strong> muestra, para cada supuesto, cuánto cambia el resultado al moverlo entre un valor pesimista y uno optimista, ordenados de mayor a menor impacto. Indica dónde concentrar el análisis y la gestión.</p>
<div class="key">Un modelo es una herramienta para pensar, no una máquina de producir respuestas. Lo más útil que dice es qué supuestos importan.</div>`,
  caso: {
    titulo: 'Energías Tramontana: el modelo del parque eólico',
    situacion: `<p>El equipo de desarrollo presenta al comité un modelo de 40 pestañas para un parque eólico de 150 millones, con una rentabilidad del 11 %. Nadie fuera del equipo lo ha revisado y los supuestos están repartidos por las fórmulas.</p>`,
    dilema: `<p>El consejo debe decidir en dos semanas. El director financiero propone que un equipo independiente revise el modelo y haga un análisis de tornado sobre precio de la energía, horas de viento, coste de construcción y tipos de interés, aunque eso retrase la decisión.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué pedirías antes de aprobar la inversión?'
  },
  ex: [
    { type: 'num', q: 'Con 10.000 unidades, precio de 50 €, coste variable de 30 € y costes fijos de 120.000 €, ¿cuál es el beneficio (en €)?', answer: 80000, tol: 1, unit: '€',
      explain: '10.000 × (50 − 30) − 120.000 = 200.000 − 120.000 = 80.000 €.' },
    { type: 'num', q: 'Si el precio baja un 10 % (a 45 €) y todo lo demás se mantiene, ¿cuál es el nuevo beneficio (en €)?', answer: 30000, tol: 1, unit: '€',
      explain: '10.000 × (45 − 30) − 120.000 = 30.000 €. Una bajada del 10 % del precio reduce el beneficio un 62,5 %.' },
    { type: 'num', q: '¿Cuántas unidades hay que vender para no perder dinero con precio de 50 €, coste variable de 30 € y fijos de 120.000 €?', answer: 6000, tol: 1, unit: 'u',
      explain: 'Punto muerto = costes fijos / margen unitario = 120.000 / 20 = 6.000 unidades.' },
    { type: 'order', q: 'Ordena las buenas prácticas para construir un modelo fiable.',
      items: ['Definir la pregunta que debe responder el modelo', 'Separar supuestos, cálculos y resultados', 'Documentar las fuentes de cada supuesto', 'Revisar el modelo con otra persona', 'Hacer el análisis de sensibilidad'],
      explain: 'Un modelo empieza por la pregunta, no por la hoja de cálculo.' },
    { type: 'mcq', q: '¿Qué muestra un gráfico de tornado?',
      options: ['La evolución del resultado en el tiempo', 'Los supuestos ordenados según cuánto mueven el resultado entre sus valores pesimista y optimista', 'La probabilidad de cada escenario', 'El organigrama del proyecto'],
      answer: 1,
      explain: 'Las barras más largas, arriba, señalan los supuestos en los que hay que concentrar el análisis.' },
    { type: 'tf', q: 'Escribir números directamente dentro de las fórmulas es una buena práctica porque simplifica el modelo.', answer: false,
      explain: 'Esconde los supuestos, dificulta la revisión y provoca errores cuando cambian los datos.' },
    { type: 'open', q: '¿Qué modelo o presupuesto de tu organización se usa para decidir sin que nadie haya revisado sus supuestos? ¿Cuáles crees que dominarían su gráfico de tornado?',
      guide: 'el modelo concreto, sus tres o cuatro supuestos clave, valores pesimistas y optimistas razonables, y quién debería revisarlo.' }
  ],
  resumen: [
    'Las hojas de cálculo complejas casi siempre tienen errores: separa supuestos, cálculos y resultados.',
    'El análisis de sensibilidad muestra qué supuestos mueven el resultado.',
    'El gráfico de tornado indica dónde concentrar el análisis y la gestión.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 13,
  concept: `
<p>La <strong>simulación de Monte Carlo</strong> nació en Los Álamos en los años cuarenta, cuando Stanislaw Ulam y John von Neumann buscaban modelar procesos demasiado complejos para resolverlos con ecuaciones. El nombre alude al casino de Mónaco.</p>
<h3>Cómo funciona</h3>
<ol>
<li>Construir el modelo (por ejemplo, el flujo de caja de un proyecto).</li>
<li>Sustituir cada supuesto incierto por una <strong>distribución de probabilidad</strong>.</li>
<li>Repetir el cálculo miles de veces con valores aleatorios de esas distribuciones.</li>
<li>Analizar la distribución de los resultados: media, probabilidad de pérdida, percentiles.</li>
</ol>
<p>En lugar de un número, se obtiene un rango. El <strong>P90</strong> es el valor que no se supera en el 90 % de las simulaciones; las petroleras, por ejemplo, expresan así sus estimaciones de reservas.</p>
<h3>La falacia de los promedios</h3>
<p>Sam Savage la resumió así: los planes basados en supuestos medios están equivocados de media.</p>
<ul>
<li>Si dos tareas paralelas tienen cada una un 50 % de probabilidad de acabar a tiempo y el proyecto necesita ambas, la probabilidad de terminar a tiempo es del 25 %, no del 50 %.</li>
<li>Si una fábrica tiene capacidad para 100 unidades y la demanda será de 80 o 120 con igual probabilidad, con un margen de 10 € por unidad, el beneficio con la demanda media es de 1.000 €, pero el beneficio esperado es 0,5 × 800 + 0,5 × 1.000 = 900 €.</li>
</ul>
<div class="example">Las aseguradoras y reaseguradoras usan simulaciones de miles de huracanes o terremotos posibles para fijar precios y capital. Las empresas de energía simulan precios, demanda y producción para valorar centrales. En ambos casos, lo que importa no es el escenario medio, sino la probabilidad de los escenarios extremos.</div>
<div class="key">La simulación no elimina la incertidumbre: la hace visible. Y sus resultados solo son tan buenos como las distribuciones y las relaciones del modelo.</div>`,
  caso: {
    titulo: 'Constructora Ébano: la fecha comprometida',
    situacion: `<p>Una constructora ha presentado una oferta para un hospital con un plazo de 24 meses, calculado sumando la duración media de cada fase. La penalización por retraso es de 200.000 € al mes.</p>`,
    dilema: `<p>Una simulación de Monte Carlo del equipo técnico muestra que la probabilidad de terminar en 24 meses es solo del 30 % y que el P80 es de 28 meses. Comunicar un plazo más largo podría hacer perder el concurso.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué plazo y qué precio ofrecerías?'
  },
  ex: [
    { type: 'num', q: 'Dos tareas paralelas e independientes tienen cada una un 50 % de probabilidad de acabar a tiempo. El proyecto necesita ambas. ¿Cuál es la probabilidad de terminar a tiempo (en %)?', answer: 25, tol: 0.05, unit: '%',
      explain: '0,5 × 0,5 = 25 %. Planificar con la duración media de cada tarea es demasiado optimista.' },
    { type: 'num', q: 'Capacidad de 100 unidades, demanda de 80 o 120 con igual probabilidad y margen de 10 € por unidad. ¿Cuál es el beneficio esperado (en €)?', answer: 900, tol: 0.5, unit: '€',
      explain: '0,5 × 80 × 10 + 0,5 × 100 × 10 = 400 + 500 = 900 €, no los 1.000 € de la demanda media.' },
    { type: 'order', q: 'Ordena los pasos de una simulación de Monte Carlo.',
      items: ['Construir el modelo determinista', 'Asignar distribuciones a los supuestos inciertos', 'Ejecutar miles de iteraciones aleatorias', 'Analizar la distribución de resultados'],
      explain: 'La calidad del resultado depende sobre todo del modelo y de las distribuciones elegidas.' },
    { type: 'mcq', q: '¿Qué significa que el P90 del coste de un proyecto sea de 50 millones?',
      options: ['Que el coste será de 50 millones', 'Que en el 90 % de las simulaciones el coste no supera los 50 millones', 'Que hay un 90 % de probabilidad de superar los 50 millones', 'Que el coste medio es de 50 millones'],
      answer: 1,
      explain: 'El P90 es el valor que no se supera en el 90 % de los escenarios simulados.' },
    { type: 'tf', q: 'Aumentar el número de iteraciones de una simulación corrige los errores del modelo y de las distribuciones elegidas.', answer: false,
      explain: 'Más iteraciones solo reducen el error de muestreo. Si el modelo o las distribuciones están mal, el resultado seguirá siéndolo.' },
    { type: 'mcq', q: 'En Constructora Ébano, ¿qué opción refleja mejor el análisis?',
      options: ['Mantener 24 meses porque es el plazo medio', 'Ofrecer un plazo y un precio que reflejen el riesgo de retraso, por ejemplo cercanos al P80, y explicar la fiabilidad de la oferta', 'Ofrecer 20 meses para ganar el concurso', 'No presentarse'],
      answer: 1,
      explain: 'Con un 70 % de probabilidad de retraso y 200.000 € al mes de penalización, el plazo medio no es una promesa prudente.' },
    { type: 'open', q: '¿Qué plan de tu organización se basa en supuestos medios? ¿Qué incertidumbres simularías y qué percentil usarías para comprometerte?',
      guide: 'las variables inciertas clave, sus rangos razonables, posibles relaciones entre ellas, la falacia de los promedios y qué percentil es adecuado según el coste de incumplir.' }
  ],
  resumen: [
    'Monte Carlo sustituye supuestos fijos por distribuciones y simula miles de escenarios.',
    'Los planes basados en supuestos medios están equivocados de media.',
    'Más iteraciones no corrigen un modelo o unas distribuciones equivocados.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 14,
  concept: `
<p>Muchas decisiones directivas consisten en <strong>asignar recursos limitados</strong>: capacidad de producción, presupuesto, personas, rutas. La <strong>programación lineal</strong>, cuyo método de resolución (el símplex) desarrolló George Dantzig en 1947, es la herramienta clásica para ello.</p>
<h3>Los elementos de un problema</h3>
<ul>
<li><strong>Variables de decisión:</strong> lo que se decide (cuánto producir de cada producto).</li>
<li><strong>Función objetivo:</strong> lo que se quiere maximizar o minimizar (margen total, coste).</li>
<li><strong>Restricciones:</strong> los límites (horas de máquina, mano de obra, demanda).</li>
</ul>
<h3>Un ejemplo</h3>
<p>Una empresa fabrica A (margen de 40 €) y B (margen de 30 €). A necesita 2 horas de máquina y 1 de mano de obra; B, 1 y 1. Hay 100 horas de máquina y 80 de mano de obra. Las combinaciones posibles forman la <strong>región factible</strong>, y el óptimo está siempre en uno de sus <strong>vértices</strong>:</p>
<table>
<tr><th>Vértice</th><th>A</th><th>B</th><th>Margen</th></tr>
<tr><td>Solo B</td><td>0</td><td>80</td><td>2.400 €</td></tr>
<tr><td>Ambas restricciones</td><td>20</td><td>60</td><td>2.600 €</td></tr>
<tr><td>Solo A</td><td>50</td><td>0</td><td>2.000 €</td></tr>
</table>
<p>El óptimo es fabricar 20 de A y 60 de B. No es obvio: A tiene más margen unitario, pero consume más horas de máquina.</p>
<h3>Precio sombra</h3>
<p>El <strong>precio sombra</strong> de una restricción indica cuánto mejoraría el objetivo con una unidad más de ese recurso. Con 101 horas de máquina, el óptimo pasa a 21 de A y 59 de B, con un margen de 2.610 €: la hora de máquina vale 10 €. Es la cifra que hay que comparar con el coste de ampliar capacidad.</p>
<div class="example">UPS desarrolló el sistema ORION para optimizar las rutas de sus repartidores. Según la empresa, ahorra unos 100 millones de millas recorridas al año, con el correspondiente ahorro de combustible y emisiones. Las aerolíneas usan modelos similares para asignar tripulaciones y aviones a miles de vuelos.</div>
<div class="key">Cuando los recursos son escasos y las opciones muchas, la intuición falla. La optimización encuentra la mejor combinación y dice cuánto vale cada recurso adicional.</div>`,
  caso: {
    titulo: 'Panificadora Robles: ¿más hornos o mejor mezcla?',
    situacion: `<p>Una panificadora industrial trabaja al límite de su capacidad de horneado y de su plantilla. Fabrica pan de molde, bollería y productos sin gluten, con márgenes y necesidades de horno muy distintos. Comercial vende lo que puede y producción fabrica lo que le piden.</p>`,
    dilema: `<p>El director industrial pide 3 millones para un nuevo horno. El controller propone primero optimizar la mezcla de productos con un modelo de programación lineal y calcular el precio sombra de la hora de horno para saber si la inversión se justifica.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo decidirías la mezcla y la inversión?'
  },
  ex: [
    { type: 'num', q: 'En el ejemplo de la lección (A: margen 40 €, 2 h de máquina y 1 h de mano de obra; B: margen 30 €, 1 h y 1 h; 100 h de máquina y 80 h de mano de obra), ¿cuál es el margen máximo (en €)?', answer: 2600, tol: 1, unit: '€',
      explain: 'Los vértices dan 2.400 €, 2.600 € y 2.000 €. El óptimo es 20 de A y 60 de B: 800 + 1.800 = 2.600 €.' },
    { type: 'num', q: 'En ese óptimo, ¿cuántas unidades de A se fabrican?', answer: 20, tol: 0.05, unit: 'u',
      explain: 'Resolviendo 2A + B = 100 y A + B = 80: A = 20 y B = 60.' },
    { type: 'num', q: 'Si las horas de máquina pasan de 100 a 101, el margen óptimo sube a 2.610 €. ¿Cuál es el precio sombra de la hora de máquina (en €)?', answer: 10, tol: 0.05, unit: '€',
      explain: '2.610 − 2.600 = 10 €. Ampliar capacidad solo compensa si la hora adicional cuesta menos de 10 €.' },
    { type: 'match', q: 'Empareja cada elemento de un problema de optimización con un ejemplo.',
      pairs: [['Variable de decisión', 'Unidades a fabricar de cada producto'], ['Función objetivo', 'Maximizar el margen total'], ['Restricción', 'Horas de horno disponibles por semana']],
      explain: 'Plantear bien el problema es la parte más difícil y la que más aporta.' },
    { type: 'tf', q: 'En un problema de programación lineal, la solución óptima se encuentra en un vértice de la región factible.', answer: true,
      explain: 'Si existe un óptimo, al menos uno está en un vértice. El método símplex recorre los vértices de forma eficiente.' },
    { type: 'mcq', q: '¿Por qué el óptimo del ejemplo no es fabricar solo A, que tiene más margen unitario?',
      options: ['Por un error del modelo', 'Porque A consume el doble de horas de máquina, que son el recurso escaso; lo relevante es el margen por unidad de recurso limitante', 'Porque B tiene más demanda', 'Porque la mano de obra es gratis'],
      answer: 1,
      explain: 'Como en la teoría de las restricciones, con recursos escasos manda el margen por unidad de recurso, no el margen unitario.' },
    { type: 'open', q: '¿Qué decisión de asignación de recursos de tu organización podría plantearse como un problema de optimización? Define variables, objetivo y restricciones.',
      guide: 'las variables de decisión, el objetivo (margen, coste, servicio), las restricciones principales, qué recurso probablemente tendría un precio sombra alto y qué decisión de inversión informaría.' }
  ],
  resumen: [
    'Un problema de optimización tiene variables de decisión, función objetivo y restricciones.',
    'El óptimo de la programación lineal está en un vértice de la región factible.',
    'El precio sombra dice cuánto vale una unidad adicional de cada recurso escaso.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 14,
  concept: `
<p>Kahneman y Tversky mostraron desde los años setenta que el juicio humano se aparta de forma <strong>sistemática y predecible</strong> de la racionalidad. Los directivos no son inmunes: la experiencia y la confianza pueden incluso agravar algunos sesgos.</p>
<h3>Los sesgos más dañinos en la empresa</h3>
<ul>
<li><strong>Anclaje:</strong> un número inicial, aunque sea irrelevante, condiciona las estimaciones. En un experimento de 1974, una ruleta amañada influyó en las estimaciones de los participantes sobre el porcentaje de países africanos en la ONU.</li>
<li><strong>Confirmación:</strong> buscar y valorar más la información que confirma lo que ya creemos.</li>
<li><strong>Exceso de confianza:</strong> cuando se pide a directivos intervalos de confianza del 90 %, el valor real suele quedar fuera con mucha más frecuencia de la que su confianza sugiere.</li>
<li><strong>Falacia de la planificación:</strong> subestimar plazos y costes de los propios proyectos.</li>
<li><strong>Coste hundido:</strong> seguir invirtiendo por lo ya gastado. Se le llama también “falacia del Concorde”.</li>
<li><strong>Disponibilidad:</strong> sobrestimar lo que recordamos con facilidad.</li>
<li><strong>Pensamiento de grupo:</strong> Irving Janis lo estudió en la invasión de bahía de Cochinos (1961), aprobada por un equipo brillante que no quiso discrepar.</li>
</ul>
<div class="example">La Ópera de Sídney se presupuestó en 1957 en 7 millones de dólares australianos, con inauguración prevista en 1963. Se inauguró en 1973 y costó 102 millones. Bent Flyvbjerg, que ha estudiado miles de grandes proyectos, encontró que la gran mayoría supera su presupuesto o su plazo.</div>
<h3>Cómo corregirlos</h3>
<ul>
<li><strong>Visión externa:</strong> comparar con una clase de referencia de proyectos similares en lugar de construir la estimación desde dentro.</li>
<li><strong>Premortem</strong> (Gary Klein): imaginar que el proyecto ha fracasado y explicar por qué.</li>
<li><strong>Abogado del diablo</strong> y discrepancia explícita en las reuniones.</li>
<li><strong>Listas de control</strong> de la decisión antes de aprobar.</li>
</ul>
<p>Un estudio de McKinsey sobre más de mil decisiones de inversión (Lovallo y Sibony, 2010) concluyó que la calidad del <strong>proceso</strong> de decisión influía en los resultados unas seis veces más que la calidad del análisis.</p>
<div class="key">No basta con conocer los sesgos para evitarlos: hay que diseñar procesos de decisión que los contrarresten.</div>`,
  caso: {
    titulo: 'Grupo Hostelero Mistral: el hotel que no despega',
    situacion: `<p>Un grupo hotelero lleva invertidos 45 millones en un resort que acumula dos años de retraso y un 60 % de sobrecoste. Terminarlo requiere 20 millones más. El consejero delegado, que impulsó el proyecto, insiste en continuar “para no tirar lo invertido”.</p>`,
    dilema: `<p>Un análisis independiente estima que el resort terminado valdría 25 millones; venderlo hoy, en su estado actual, reportaría 12 millones. Varios consejeros dudan, pero nadie quiere contradecir al consejero delegado en la reunión.</p>`,
    pregunta: '¿Qué harías tú como presidente del consejo? ¿Qué sesgos están presentes y cómo organizarías la decisión?'
  },
  ex: [
    { type: 'num', q: 'La Ópera de Sídney se presupuestó en 7 millones y costó 102 millones. ¿Por cuánto se multiplicó el coste?', answer: 14.6, tol: 0.1, unit: 'veces',
      explain: '102 / 7 ≈ 14,6 veces el presupuesto inicial.' },
    { type: 'num', q: 'En Grupo Hostelero Mistral, terminar cuesta 20 millones y el resort terminado valdría 25; venderlo ahora daría 12. ¿Cuánto valor neto adicional aporta terminarlo frente a vender (en millones)?', answer: -7, tol: 0.05, unit: 'M€', hint: 'Si el resultado es negativo, escribe el signo menos.',
      explain: 'Terminar: 25 − 20 = 5 millones. Vender: 12 millones. Terminar aporta 5 − 12 = −7 millones. Los 45 invertidos son coste hundido y no cuentan.' },
    { type: 'match', q: 'Empareja cada sesgo con un ejemplo.',
      pairs: [['Anclaje', 'Negociar a partir del primer precio propuesto'], ['Coste hundido', 'Seguir invirtiendo por lo ya gastado'], ['Confirmación', 'Buscar solo datos que apoyan la propia tesis'], ['Pensamiento de grupo', 'Nadie discrepa del jefe en la reunión']],
      explain: 'Todos son sistemáticos: no desaparecen con la experiencia ni con la inteligencia.' },
    { type: 'order', q: 'Ordena los pasos de un premortem.',
      items: ['Presentar el plan al equipo', 'Pedir que imaginen que, dentro de un año, el proyecto ha fracasado', 'Cada persona escribe por su cuenta las causas del fracaso', 'Se ponen en común todas las causas', 'Se ajusta el plan para prevenir las más relevantes'],
      explain: 'Escribir por separado antes de compartir evita que el grupo se ancle en las primeras opiniones.' },
    { type: 'mcq', q: '¿Qué es la visión externa para corregir la falacia de la planificación?',
      options: ['Contratar a un consultor externo', 'Estimar a partir de los resultados reales de una clase de referencia de proyectos similares', 'Preguntar a los clientes', 'Revisar el presupuesto cada mes'],
      answer: 1,
      explain: 'En lugar de construir la estimación desde los detalles del propio proyecto, se parte de lo que ocurrió en proyectos comparables.' },
    { type: 'tf', q: 'Según Lovallo y Sibony, la calidad del proceso de decisión influía en los resultados más que la calidad del análisis.', answer: true,
      explain: 'Su estudio de más de mil decisiones encontró que el proceso pesaba unas seis veces más que el análisis.' },
    { type: 'open', q: '¿Qué sesgo crees que afecta más a las decisiones de tu equipo directivo? Propón un cambio concreto de proceso para contrarrestarlo.',
      guide: 'un sesgo concreto con un ejemplo real, por qué persiste (incentivos, jerarquía, cultura) y un mecanismo de proceso (premortem, clase de referencia, abogado del diablo, lista de control).' }
  ],
  resumen: [
    'Los sesgos son sistemáticos y afectan también a los directivos con experiencia.',
    'Anclaje, confirmación, exceso de confianza, planificación y coste hundido son los más dañinos.',
    'Se corrigen con procesos: visión externa, premortem, discrepancia y listas de control.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 14,
  concept: `
<p>Los datos y la inteligencia artificial permiten decidir mejor, pero no sustituyen al juicio directivo. La pregunta clave es <strong>qué decisiones delegar en un modelo y cuáles no</strong>.</p>
<h3>Niveles de analítica</h3>
<ul>
<li><strong>Descriptiva:</strong> ¿qué ha pasado?</li>
<li><strong>Diagnóstica:</strong> ¿por qué ha pasado?</li>
<li><strong>Predictiva:</strong> ¿qué va a pasar?</li>
<li><strong>Prescriptiva:</strong> ¿qué deberíamos hacer?</li>
</ul>
<h3>Evaluar un modelo predictivo</h3>
<p>Un modelo de abandono marca a 100 clientes como “en riesgo”; 70 se dan de baja realmente. Su <strong>precisión</strong> es del 70 %. Si en total se dieron de baja 140 clientes, el modelo detectó 70 de 140: su <strong>sensibilidad</strong> (recall) es del 50 %. Mejorar una suele empeorar la otra; el equilibrio depende del coste de cada error.</p>
<p>Lo que importa es el <strong>valor de la decisión</strong>: si una oferta de retención cuesta 20 € y salva al 30 % de los que iban a irse, con un valor de vida del cliente de 300 €, actuar sobre esos 100 clientes rinde 21 × 300 − 100 × 20 = 4.300 €.</p>
<h3>Riesgos</h3>
<ul>
<li><strong>Sesgo de los datos:</strong> en 2018 se supo que Amazon había abandonado una herramienta experimental de selección de personal que penalizaba los currículos con la palabra “women’s”, porque había aprendido de una plantilla técnica mayoritariamente masculina.</li>
<li><strong>Cambio del entorno:</strong> un modelo entrenado con el pasado falla cuando cambian las condiciones.</li>
<li><strong>Ley de Goodhart:</strong> cuando una medida se convierte en objetivo, deja de ser una buena medida.</li>
<li><strong>Errores plausibles:</strong> los modelos de lenguaje pueden producir respuestas convincentes pero falsas.</li>
</ul>
<div class="example">Zillow usó su algoritmo de valoración de viviendas para comprarlas y revenderlas a gran escala. En 2021, con un mercado cambiante, compró demasiadas casas a precios excesivos, registró una amortización de más de 300 millones de dólares en un trimestre, cerró el negocio y recortó alrededor del 25 % de su plantilla. El modelo funcionaba para estimar precios, pero no para apostar el balance en un mercado en el que los vendedores sabían más que él.</div>
<div class="key">Usa los modelos para lo que hacen bien —predecir a escala— y reserva el juicio humano para definir el objetivo, vigilar los errores y responder de las consecuencias.</div>`,
  caso: {
    titulo: 'Financiera Boreal: el modelo de riesgo de crédito',
    situacion: `<p>Una financiera de consumo puede sustituir a sus analistas de riesgo por un modelo de aprendizaje automático que, en pruebas, reduce la morosidad un 20 % y decide en segundos. El modelo es difícil de explicar a los clientes rechazados.</p>`,
    dilema: `<p>El área legal advierte de que la normativa europea exige explicar las decisiones automatizadas y evitar discriminaciones. El área de negocio quiere implantarlo ya. Los analistas proponen un sistema mixto: el modelo decide los casos claros y las personas revisan los dudosos.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué decidiría el modelo, qué decidirían las personas y cómo lo vigilarías?'
  },
  ex: [
    { type: 'num', q: 'Un modelo marca a 100 clientes como en riesgo de baja y 70 se dan de baja realmente. ¿Cuál es su precisión (en %)?', answer: 70, tol: 0.1, unit: '%',
      explain: 'Precisión = aciertos / casos marcados = 70 / 100 = 70 %.' },
    { type: 'num', q: 'Si en total se dieron de baja 140 clientes y el modelo detectó 70, ¿cuál es su sensibilidad (en %)?', answer: 50, tol: 0.1, unit: '%',
      explain: 'Sensibilidad = detectados / total de casos reales = 70 / 140 = 50 %.' },
    { type: 'num', q: 'Una oferta de retención cuesta 20 € por cliente marcado y salva al 30 % de los que iban a irse, con un valor de 300 € por cliente. Actuando sobre los 100 marcados (70 en riesgo real), ¿cuál es el beneficio neto (en €)?', answer: 4300, tol: 1, unit: '€',
      explain: 'Clientes salvados: 0,3 × 70 = 21. Valor: 21 × 300 = 6.300 €. Coste: 100 × 20 = 2.000 €. Neto: 4.300 €.' },
    { type: 'order', q: 'Ordena los niveles de analítica de menor a mayor madurez.',
      items: ['Descriptiva: qué ha pasado', 'Diagnóstica: por qué ha pasado', 'Predictiva: qué va a pasar', 'Prescriptiva: qué deberíamos hacer'],
      explain: 'Cada nivel se apoya en el anterior y exige más datos, modelos y criterio.' },
    { type: 'mcq', q: '¿Qué enseña el caso de la herramienta de selección de Amazon?',
      options: ['Que la IA no sirve para recursos humanos', 'Que un modelo entrenado con datos históricos sesgados reproduce y amplifica esos sesgos', 'Que hay que usar más datos', 'Que los currículos no predicen nada'],
      answer: 1,
      explain: 'El modelo aprendió de decisiones pasadas con una plantilla mayoritariamente masculina. Los datos llevaban el sesgo dentro.' },
    { type: 'tf', q: 'Según la ley de Goodhart, cuando una medida se convierte en objetivo deja de ser una buena medida.', answer: true,
      explain: 'Las personas y los sistemas aprenden a mejorar la métrica sin mejorar lo que medía.' },
    { type: 'open', q: '¿Qué decisión de tu organización podría apoyarse en un modelo predictivo? ¿Qué decidiría el modelo, qué reservarías al juicio humano y cómo vigilarías sus errores?',
      guide: 'la decisión y su objetivo, los datos disponibles y sus posibles sesgos, el coste de cada tipo de error, la supervisión humana, la explicabilidad y cómo detectar que el entorno ha cambiado.' }
  ],
  resumen: [
    'La analítica va de lo descriptivo a lo prescriptivo; cada nivel exige más criterio.',
    'Evalúa los modelos por precisión, sensibilidad y, sobre todo, por el valor de la decisión.',
    'Los modelos predicen; las personas definen el objetivo, vigilan y responden.'
  ]
}

]);
