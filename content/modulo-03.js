/* =========================================================
   MÓDULO 3 — Estrategia competitiva y corporativa
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(3, [

/* ---------- 1 ---------- */
{
  minutes: 13,
  concept: `
<p>En 1996 Michael Porter publicó en <em>Harvard Business Review</em> “What Is Strategy?”, uno de los artículos más influyentes de la dirección de empresas. Su tesis: muchas empresas confunden la <strong>eficacia operativa</strong> con la <strong>estrategia</strong>.</p>
<h3>Eficacia operativa no es estrategia</h3>
<ul>
<li><strong>Eficacia operativa:</strong> hacer las mismas actividades mejor que los rivales (calidad total, lean, benchmarking, digitalización). Es necesaria, pero se imita rápido: todos convergen y los márgenes se erosionan.</li>
<li><strong>Estrategia:</strong> realizar actividades <em>diferentes</em>, o las mismas de forma diferente, para ofrecer una combinación única de valor.</li>
</ul>
<h3>Los tres pilares de Porter</h3>
<ol>
<li><strong>Posición única y valiosa</strong>, basada en variedades, necesidades o acceso.</li>
<li><strong>Renuncias (trade-offs):</strong> elegir qué <em>no</em> hacer. Sin renuncias, cualquier rival puede imitar la posición.</li>
<li><strong>Encaje (fit)</strong> entre actividades que se refuerzan mutuamente.</li>
</ol>
<div class="example">Southwest Airlines eligió vuelos cortos punto a punto, sin comida, sin asientos asignados, con un único modelo de avión (Boeing 737) y rotaciones de 15 minutos en aeropuertos secundarios. Continental intentó imitarla con “Continental Lite” en 1993-1995 sin renunciar a su modelo tradicional: mantuvo agencias de viaje, clase business y programa de fidelización. El híbrido fracasó y generó cientos de millones de pérdidas. Porter lo llama <em>straddling</em>: querer estar en dos posiciones a la vez.</div>
<h3>El núcleo de una buena estrategia</h3>
<p>Richard Rumelt (<em>Good Strategy/Bad Strategy</em>, 2011) define el “kernel” de toda buena estrategia: (1) un <strong>diagnóstico</strong> que explica el desafío, (2) una <strong>política guía</strong> que define el enfoque para afrontarlo y (3) un conjunto de <strong>acciones coherentes</strong>. La mala estrategia es palabrería, objetivos financieros disfrazados de estrategia o listas de deseos sin elecciones.</p>
<div class="key">Una estrategia que no obliga a renunciar a nada no es una estrategia. La pregunta clave: ¿qué clientes, productos o actividades hemos decidido no perseguir?</div>`,
  caso: {
    titulo: 'Banco Regional: “queremos ser todo para todos”',
    situacion: `<p>Un banco regional presenta su plan estratégico: “ser el banco líder en banca de particulares, empresas, banca privada y banca digital, con la mejor experiencia de cliente y la máxima eficiencia”. Sus márgenes caen frente a los grandes bancos (más eficientes) y los neobancos (mejor experiencia digital).</p>`,
    dilema: `<p>El consejo no quiere renunciar a ningún segmento por miedo a perder clientes. Tu análisis muestra que el banco tiene una ventaja clara en pymes industriales de su región, gracias al conocimiento local y a la relación personal de sus gestores.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿A qué renunciarías y cómo lo explicarías?'
  },
  ex: [
    { type: 'mcq', q: 'Según Porter, ¿por qué la eficacia operativa no basta como estrategia?',
      options: ['Porque es demasiado cara', 'Porque las mejores prácticas se difunden y los rivales convergen, erosionando la ventaja', 'Porque no mejora los costes', 'Porque solo sirve en la industria'],
      answer: 1,
      explain: 'La eficacia operativa es necesaria, pero las mejoras se imitan. La ventaja sostenible exige una posición diferente apoyada en renuncias.' },
    { type: 'tf', q: 'Una buena estrategia implica decidir explícitamente qué no hacer.', answer: true,
      explain: 'Las renuncias (trade-offs) protegen la posición: si un rival quiere imitarla, debe abandonar parte de lo que hace.' },
    { type: 'order', q: 'Ordena los elementos del “kernel” de una buena estrategia según Rumelt.',
      items: ['Diagnóstico del desafío', 'Política guía', 'Acciones coherentes'],
      explain: 'Primero se entiende el problema, después se define el enfoque y finalmente se coordinan acciones que se refuerzan.' },
    { type: 'mcq', q: '¿Qué ilustra el fracaso de Continental Lite?',
      options: ['Que el low cost no funciona', 'El straddling: intentar combinar dos posiciones incompatibles sin hacer renuncias', 'Que las aerolíneas no pueden competir en precio', 'Un problema de financiación'],
      answer: 1,
      explain: 'Continental mantuvo actividades incompatibles con el bajo coste. El híbrido no fue ni barato ni de calidad.' },
    { type: 'match', q: 'Empareja cada afirmación con lo que representa.',
      pairs: [['“Seremos el líder con un ROE del 15 %”', 'Objetivo financiero, no estrategia'], ['Vuelos cortos, un solo avión, sin comida', 'Sistema de actividades con renuncias'], ['Aplicar lean como los rivales', 'Eficacia operativa'], ['“Ser el mejor en todo para todos”', 'Ausencia de elección']],
      explain: 'La estrategia se reconoce por las elecciones y renuncias concretas, no por las aspiraciones.' },
    { type: 'open', q: 'Escribe en tres frases la estrategia de tu empresa (o de una que conozcas) con la estructura de Rumelt: diagnóstico, política guía y acciones coherentes. ¿Aparecen renuncias claras?',
      guide: 'un diagnóstico concreto del desafío competitivo, una política guía que implique elecciones, acciones que se refuerzan entre sí y al menos una renuncia explícita.' }
  ],
  resumen: [
    'La eficacia operativa es necesaria pero imitable; la estrategia es una posición única apoyada en actividades diferentes.',
    'Sin renuncias no hay estrategia: el straddling (Continental Lite) suele fracasar.',
    'Una buena estrategia tiene diagnóstico, política guía y acciones coherentes (Rumelt).'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 12,
  concept: `
<p>Antes de decidir cómo competir, el directivo debe entender las fuerzas que moldean el entorno. El análisis <strong>PESTEL</strong> ordena los factores del macroentorno:</p>
<ul>
<li><strong>Políticos:</strong> estabilidad, política industrial, aranceles, sanciones.</li>
<li><strong>Económicos:</strong> crecimiento, tipos de interés, inflación, tipo de cambio.</li>
<li><strong>Sociales:</strong> demografía, valores, hábitos de consumo.</li>
<li><strong>Tecnológicos:</strong> innovaciones, digitalización, inteligencia artificial.</li>
<li><strong>Ecológicos:</strong> cambio climático, descarbonización, escasez de recursos.</li>
<li><strong>Legales:</strong> regulación sectorial, laboral, de competencia, de protección de datos.</li>
</ul>
<h3>Megatendencias</h3>
<p>Son fuerzas de largo plazo, lentas pero casi imparables: el <strong>envejecimiento</strong> de la población en Europa, Japón y China; la <strong>descarbonización</strong>; la <strong>IA y la automatización</strong>; la <strong>fragmentación geopolítica</strong> y la reconfiguración de las cadenas de suministro; la <strong>urbanización</strong> en las economías emergentes.</p>
<h3>Tendencia o moda</h3>
<p>El error más común es confundir ruido con tendencia. Una tendencia tiene causas estructurales (demografía, tecnología con curva de costes descendente, regulación) y datos sostenidos en el tiempo. Una moda se apoya en el entusiasmo y en indicadores de corto plazo.</p>
<div class="example">La industria europea del automóvil vivió durante una década la transición al vehículo eléctrico como una amenaza lejana. La combinación de regulación (objetivos de CO₂ de la UE), caída del coste de las baterías (más de un 80 % en la década de 2010) y competencia china convirtió la tendencia en una urgencia. Fabricantes como BYD pasaron en pocos años de actores locales a líderes mundiales en ventas de eléctricos.</div>
<p>El PESTEL no es una lista para rellenar: su valor está en identificar los dos o tres factores que cambian la rentabilidad del sector y en traducirlos en <strong>implicaciones</strong> y <strong>opciones</strong>.</p>
<div class="key">Para cada tendencia relevante pregúntate: ¿afecta a la demanda, a los costes o a las reglas del juego? ¿Cuándo? ¿Qué haríamos hoy si la diéramos por segura?</div>`,
  caso: {
    titulo: 'Residencias Serena: el negocio del envejecimiento',
    situacion: `<p>Diriges un grupo de residencias de mayores con 40 centros. España es uno de los países con mayor esperanza de vida del mundo y la población mayor de 80 años crecerá con fuerza en las próximas décadas. Al mismo tiempo, las nuevas generaciones de mayores prefieren vivir en casa y la escasez de personal sanitario se agrava.</p>`,
    dilema: `<p>El consejo quiere duplicar el número de residencias. Tú te preguntas si el futuro está en más residencias o en servicios de atención domiciliaria, teleasistencia y viviendas con servicios.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo traducirías las tendencias en decisiones?'
  },
  ex: [
    { type: 'match', q: 'Clasifica cada factor en su categoría PESTEL.',
      pairs: [['Subida de tipos de interés del BCE', 'Económico'], ['Envejecimiento de la población', 'Social'], ['Nuevos aranceles a la importación', 'Político'], ['Reglamento europeo de IA', 'Legal'], ['Objetivos de reducción de CO₂', 'Ecológico']],
      explain: 'Algunos factores tocan varias categorías; lo importante es analizar su impacto sobre la demanda, los costes y las reglas del sector.' },
    { type: 'mcq', q: '¿Qué distingue una tendencia estructural de una moda?',
      options: ['Que aparece en los medios', 'Que tiene causas estructurales y datos sostenidos en el tiempo', 'Que la siguen los competidores', 'Que crece muy rápido al principio'],
      answer: 1,
      explain: 'Demografía, curvas de coste tecnológicas o regulación son motores estructurales. El crecimiento rápido inicial también caracteriza a muchas modas.' },
    { type: 'tf', q: 'El valor del análisis PESTEL está en listar exhaustivamente todos los factores posibles.', answer: false,
      explain: 'Su valor está en identificar los pocos factores que de verdad alteran la rentabilidad del sector y en extraer implicaciones y opciones.' },
    { type: 'num', q: 'Un mercado de 10.000 millones crece al 8 % anual. ¿Qué tamaño tendrá dentro de 5 años? (en millones)', answer: 14693.28, tolPct: 0.5, unit: 'M€',
      explain: '10.000 × 1,08^5 = 14.693 millones. Las tendencias, compuestas en el tiempo, transforman los sectores.' },
    { type: 'mcq', q: '¿Qué factor fue decisivo para acelerar el coche eléctrico en Europa?',
      options: ['Solo la moda entre consumidores', 'La combinación de regulación de CO₂, caída del coste de las baterías y competencia china', 'La subida de los tipos de interés', 'La reducción de impuestos a la gasolina'],
      answer: 1,
      explain: 'Cuando regulación, tecnología y competencia empujan en la misma dirección, una tendencia lenta se convierte en disrupción.' },
    { type: 'open', q: 'Identifica las dos tendencias del entorno que más pueden cambiar tu sector en los próximos diez años. Para cada una, ¿qué harías hoy si la dieras por segura?',
      guide: 'tendencias concretas con sus motores, impacto en demanda, costes y reglas del juego, horizonte temporal y decisiones sin arrepentimiento (no-regret moves) frente a apuestas.' }
  ],
  resumen: [
    'El PESTEL ordena los factores políticos, económicos, sociales, tecnológicos, ecológicos y legales.',
    'Las megatendencias (envejecimiento, descarbonización, IA, geopolítica) tienen causas estructurales; distínguelas de las modas.',
    'El valor está en las implicaciones: qué cambia en la demanda, los costes o las reglas del juego.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 14,
  concept: `
<p>¿Por qué unos sectores son mucho más rentables que otros? Porter (1979, actualizado en 2008) propuso que la rentabilidad estructural de un sector depende de <strong>cinco fuerzas</strong>:</p>
<ol>
<li><strong>Rivalidad entre competidores:</strong> intensa si hay muchos rivales similares, crecimiento lento, costes fijos altos, productos indiferenciados o barreras de salida.</li>
<li><strong>Amenaza de nuevos entrantes:</strong> depende de las barreras de entrada (economías de escala, efectos de red, capital necesario, acceso a canales, regulación, marca).</li>
<li><strong>Poder de negociación de los clientes:</strong> alto si están concentrados, compran en grandes volúmenes, el producto es estándar o pueden integrarse hacia atrás.</li>
<li><strong>Poder de negociación de los proveedores:</strong> alto si están concentrados o venden insumos únicos y críticos.</li>
<li><strong>Amenaza de sustitutos:</strong> productos que satisfacen la misma necesidad de otra forma (videollamada frente a viaje de negocios).</li>
</ol>
<div class="example">Las aerolíneas son el ejemplo clásico de sector poco rentable: rivalidad feroz, costes fijos enormes, proveedores muy poderosos (Boeing y Airbus, sindicatos de pilotos, aeropuertos), clientes sensibles al precio que comparan en segundos y sustitutos como el tren de alta velocidad. Buffett bromeó con que un capitalista visionario debería haber derribado el avión de los hermanos Wright. En cambio, el negocio del concentrado de refrescos de Coca-Cola y PepsiCo tiene proveedores débiles, marcas que actúan como barrera de entrada y una rivalidad tradicionalmente contenida.</div>
<h3>Medir la concentración</h3>
<p>El <strong>índice de Herfindahl-Hirschman</strong> (HHI) suma los cuadrados de las cuotas de mercado. Con cuotas de 40 %, 30 %, 20 % y 10 %: 1.600 + 900 + 400 + 100 = <strong>3.000</strong>. Las autoridades de competencia de EE. UU. consideran muy concentrado un mercado por encima de 1.800 (guías de fusiones de 2023).</p>
<h3>Complementarios</h3>
<p>Los productos complementarios (software para un sistema operativo, recarga para el coche eléctrico) influyen en el atractivo de un sector, pero Porter insiste en que no son una “sexta fuerza”: actúan a través de las cinco.</p>
<div class="key">El análisis de las cinco fuerzas no sirve para decir si un sector “es bueno”, sino para entender de dónde viene la presión sobre los márgenes y qué posición o movimiento puede protegerte de ella.</div>`,
  caso: {
    titulo: 'Gimnasios Vital: ¿entrar en el low cost?',
    situacion: `<p>Diriges una cadena de gimnasios premium. El sector low cost crece con fuerza: cuotas de 20-30 € al mes, apertura 24 horas y mínimo personal. Las barreras de entrada son bajas, los clientes cambian con facilidad y las aplicaciones de entrenamiento en casa actúan como sustituto.</p>`,
    dilema: `<p>El consejo propone lanzar una marca low cost propia para no perder el crecimiento. Tu análisis de las cinco fuerzas sugiere que el segmento low cost será muy poco rentable cuando madure.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Entrarías en el low cost, reforzarías el premium o buscarías otra posición?'
  },
  ex: [
    { type: 'num', q: 'Un mercado tiene cuatro empresas con cuotas del 40 %, 30 %, 20 % y 10 %. ¿Cuál es su índice HHI?', answer: 3000, tol: 0,
      explain: '40² + 30² + 20² + 10² = 1.600 + 900 + 400 + 100 = 3.000: mercado muy concentrado.' },
    { type: 'match', q: 'Empareja cada situación con la fuerza que intensifica.',
      pairs: [['Los grandes supermercados concentran el 60 % de las compras de un fabricante', 'Poder de los clientes'], ['Solo hay un fabricante mundial de una máquina crítica', 'Poder de los proveedores'], ['La videollamada reduce los viajes de negocios', 'Amenaza de sustitutos'], ['Abrir un negocio exige poco capital y no hay regulación', 'Amenaza de nuevos entrantes'], ['Muchos rivales iguales con altos costes fijos', 'Rivalidad']],
      explain: 'Cada fuerza presiona los márgenes desde una dirección distinta.' },
    { type: 'mcq', q: '¿Por qué el sector aéreo ha sido históricamente poco rentable?',
      options: ['Por la falta de demanda', 'Porque casi todas las fuerzas son desfavorables: rivalidad, proveedores poderosos, clientes sensibles al precio y sustitutos', 'Porque no hay barreras de salida', 'Por la regulación de precios'],
      answer: 1,
      explain: 'Cuando las cinco fuerzas son intensas, incluso empresas bien gestionadas tienen dificultades para ganar más que su coste de capital.' },
    { type: 'tf', q: 'Según Porter, los productos complementarios constituyen una sexta fuerza competitiva.', answer: false,
      explain: 'Porter reconoce su importancia, pero sostiene que actúan a través de las cinco fuerzas, no como una fuerza independiente.' },
    { type: 'mcq', q: '¿Cuál de estos factores constituye una barrera de entrada?',
      options: ['Un producto muy estandarizado', 'Fuertes efectos de red y economías de escala', 'Clientes muy concentrados', 'Bajo crecimiento del mercado'],
      answer: 1,
      explain: 'Escala, efectos de red, marca, capital, acceso a canales y regulación dificultan la entrada de nuevos competidores.' },
    { type: 'open', q: 'Analiza tu sector con las cinco fuerzas. ¿Cuál es la fuerza que más presiona los márgenes y qué podría hacer una empresa para protegerse de ella?',
      guide: 'una evaluación argumentada de cada fuerza, identificación de la más relevante, su evolución futura y movimientos defensivos (diferenciación, integración, contratos, cambio de segmento).' }
  ],
  resumen: [
    'La rentabilidad de un sector depende de rivalidad, entrantes, clientes, proveedores y sustitutos.',
    'Las aerolíneas sufren casi todas las fuerzas; el concentrado de refrescos, casi ninguna.',
    'El HHI mide la concentración; los complementarios influyen a través de las cinco fuerzas.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 13,
  concept: `
<p>Porter (1980) propuso que una empresa puede obtener ventaja competitiva de dos formas: con <strong>costes más bajos</strong> o con una <strong>diferenciación</strong> por la que el cliente pague más. Y puede hacerlo en todo el mercado o en un segmento (<strong>enfoque</strong>).</p>
<table>
<tr><th></th><th>Coste</th><th>Diferenciación</th></tr>
<tr><td><strong>Mercado amplio</strong></td><td>Liderazgo en costes (Ryanair, Walmart)</td><td>Diferenciación (Apple, BMW)</td></tr>
<tr><td><strong>Segmento</strong></td><td>Enfoque en costes (aerolíneas regionales low cost)</td><td>Enfoque en diferenciación (Ferrari, Hermès)</td></tr>
</table>
<h3>La economía de la ventaja</h3>
<p>La ventaja competitiva es la capacidad de generar una diferencia mayor que los rivales entre la <strong>disposición a pagar</strong> del cliente y el <strong>coste</strong>. Supongamos que un rival vende a 100 con un coste de 80 (margen 20). Si la diferenciación eleva el coste a 88 pero permite cobrar una prima del 15 % (115), el margen unitario sube a <strong>27</strong>. La diferenciación compensa si la prima supera al sobrecoste.</p>
<h3>Atrapado en el medio</h3>
<p>Porter advirtió que la empresa que no es ni la más barata ni la más diferenciada queda “atrapada en el medio” y obtiene rentabilidades mediocres. La investigación posterior ha matizado esta idea: algunas empresas combinan bajo coste y diferenciación cuando su sistema de actividades lo permite.</p>
<div class="example">IKEA combina precios bajos con un diseño reconocible: el cliente monta y transporta los muebles, los paquetes planos reducen la logística y el diseño se crea pensando en el coste desde el inicio. Toyota logró a la vez menores costes y mayor calidad gracias a su sistema de producción. Mercadona combina precios competitivos con marcas propias (Hacendado, Deliplus) apreciadas por su calidad. No son excepciones a la estrategia: son sistemas de actividades muy bien integrados.</div>
<div class="key">Elegir una estrategia genérica no es elegir una etiqueta: es decidir qué palanca del valor (precio o coste) vas a dominar y alinear toda la organización con ella.</div>`,
  caso: {
    titulo: 'Café Origen: entre Starbucks y la cafetería de barrio',
    situacion: `<p>Diriges una cadena de 60 cafeterías urbanas. Tus precios son un 10 % inferiores a los de las grandes cadenas internacionales y un 30 % superiores a los de las cafeterías de barrio. Las encuestas muestran que los clientes no tienen claro qué os diferencia.</p>`,
    dilema: `<p>Puedes reposicionarte hacia el café de especialidad (más caro, baristas formados, café de origen trazable) o hacia el café rápido y barato para llevar (automatización, locales pequeños). Mantenerte en el medio es cómodo pero los márgenes caen año tras año.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué actividades cambiarías en cada opción?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada empresa con su estrategia genérica predominante.',
      pairs: [['Ryanair', 'Liderazgo en costes'], ['Apple', 'Diferenciación'], ['Ferrari', 'Enfoque en diferenciación'], ['Una aerolínea regional low cost', 'Enfoque en costes']],
      explain: 'La matriz combina la fuente de ventaja (coste o diferenciación) y el alcance (mercado amplio o segmento).' },
    { type: 'num', q: 'Un rival vende a 100 con coste unitario 80. Tu producto diferenciado cuesta 88 y se vende con una prima del 15 % sobre el precio del rival. ¿Cuál es tu margen unitario?', answer: 27, tol: 0,
      explain: 'Precio = 100 × 1,15 = 115. Margen = 115 − 88 = 27, frente a 20 del rival: la diferenciación compensa.' },
    { type: 'mcq', q: '¿Cuándo compensa una estrategia de diferenciación?',
      options: ['Siempre, porque el cliente aprecia la calidad', 'Cuando la prima de precio que paga el cliente supera el sobrecoste de diferenciarse', 'Cuando el producto es más caro de fabricar', 'Cuando la publicidad es mayor que la de los rivales'],
      answer: 1,
      explain: 'Diferenciarse cuesta. Solo crea ventaja si aumenta la disposición a pagar más de lo que aumenta el coste.' },
    { type: 'tf', q: 'Según la investigación posterior a Porter, ninguna empresa puede combinar con éxito bajos costes y diferenciación.', answer: false,
      explain: 'IKEA, Toyota o Mercadona muestran que un sistema de actividades bien integrado puede lograr ambas. Lo que suele fracasar es la indefinición, no la combinación.' },
    { type: 'mcq', q: 'Una empresa “atrapada en el medio” se caracteriza por:',
      options: ['Ser la más barata del mercado', 'No tener ni el menor coste ni una diferenciación por la que el cliente pague más', 'Estar en un nicho muy rentable', 'Operar en varios países'],
      answer: 1,
      explain: 'Sin una fuente clara de ventaja, la empresa sufre la presión de los líderes en coste y de los diferenciados a la vez.' },
    { type: 'open', q: 'Para Café Origen, elige una de las dos opciones de reposicionamiento y describe cinco actividades que cambiarías para hacerla creíble.',
      guide: 'coherencia entre propuesta de valor y actividades (producto, personal, formato de local, precio, comunicación, tecnología), renuncias explícitas y cómo financiar la transición.' }
  ],
  resumen: [
    'La ventaja competitiva procede de costes menores o de una diferenciación que eleve la disposición a pagar, en todo el mercado o en un segmento.',
    'La diferenciación compensa si la prima de precio supera el sobrecoste.',
    'Quedar atrapado en el medio es peligroso, pero sistemas muy integrados (IKEA, Toyota) combinan coste y diferenciación.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 14,
  concept: `
<p>La <strong>cadena de valor</strong> (Porter, 1985) descompone la empresa en las actividades que crean valor para el cliente, para identificar dónde nace la ventaja competitiva.</p>
<ul>
<li><strong>Actividades primarias:</strong> logística de entrada, operaciones, logística de salida, marketing y ventas, servicio postventa.</li>
<li><strong>Actividades de apoyo:</strong> infraestructura (dirección, finanzas, legal), gestión de recursos humanos, desarrollo tecnológico y aprovisionamiento.</li>
</ul>
<h3>El encaje entre actividades</h3>
<p>Porter identifica tres niveles de encaje (fit): (1) <strong>consistencia</strong> entre cada actividad y la estrategia, (2) actividades que <strong>se refuerzan</strong> mutuamente y (3) <strong>optimización del esfuerzo</strong> mediante coordinación e intercambio de información.</p>
<p>El encaje hace la ventaja difícil de imitar. Si un rival tiene un 90 % de probabilidad de copiar cada actividad por separado, la probabilidad de copiar un sistema de 5 actividades interdependientes es 0,9<sup>5</sup> ≈ <strong>59 %</strong>; con 10 actividades, apenas un 35 %. Imitar una pieza no sirve: hay que imitar el sistema entero.</p>
<div class="example">Zara (Inditex) es un sistema de actividades extraordinariamente coherente: diseño en La Coruña cerca de producción, fabricación de proximidad para buena parte de las prendas de moda, lotes pequeños, envíos a tiendas dos veces por semana, información diaria de ventas de las tiendas al equipo de diseño, poca publicidad, ubicaciones premium y escasez deliberada que impulsa la visita frecuente. Cada pieza refuerza a las demás. Muchos competidores han copiado elementos sueltos —la logística rápida, el diseño a partir de tendencias—, pero replicar el conjunto ha resultado mucho más difícil.</div>
<div class="key">Dibujar el mapa del sistema de actividades de tu empresa es uno de los ejercicios estratégicos más reveladores: muestra qué actividades son centrales, cuáles sobran y dónde hay incoherencias.</div>`,
  caso: {
    titulo: 'Muebles Nórdica: copiar a IKEA a medias',
    situacion: `<p>Una cadena de muebles ha copiado los paquetes planos y el autoservicio de IKEA, pero mantiene tiendas pequeñas en el centro de las ciudades, un catálogo con miles de referencias de proveedores distintos y un servicio de montaje gratuito para competir con las tiendas tradicionales.</p>`,
    dilema: `<p>Los costes son altos, los clientes no perciben un precio especialmente bajo y el servicio de montaje gratuito anula el ahorro de los paquetes planos. El consejo te pide un plan para recuperar la rentabilidad.</p>`,
    pregunta: '¿Qué harías tú como director general para construir un sistema de actividades coherente?'
  },
  ex: [
    { type: 'num', q: 'Si un rival tiene un 90 % de probabilidad de imitar con éxito cada una de las 5 actividades interdependientes de tu sistema, ¿qué probabilidad tiene de imitar el sistema completo (en %)?', answer: 59.05, tol: 0.2, unit: '%',
      explain: '0,9^5 = 0,5905 → 59 %. Cuantas más actividades se refuerzan, más difícil es copiar el sistema entero.' },
    { type: 'match', q: 'Clasifica cada actividad en la cadena de valor.',
      pairs: [['Fabricación', 'Actividad primaria: operaciones'], ['Servicio postventa', 'Actividad primaria: servicio'], ['Selección y formación del personal', 'Actividad de apoyo: recursos humanos'], ['Compras de materias primas', 'Actividad de apoyo: aprovisionamiento'], ['I+D de producto', 'Actividad de apoyo: desarrollo tecnológico']],
      explain: 'Las primarias transforman y entregan el producto; las de apoyo las hacen posibles.' },
    { type: 'mcq', q: '¿Por qué el encaje entre actividades hace sostenible una ventaja competitiva?',
      options: ['Porque reduce los impuestos', 'Porque el rival debe imitar el sistema completo, no una actividad aislada', 'Porque garantiza la calidad', 'Porque elimina la competencia'],
      answer: 1,
      explain: 'Las actividades interdependientes se refuerzan; copiar solo una no reproduce la ventaja.' },
    { type: 'tf', q: 'En Muebles Nórdica, el montaje gratuito es coherente con una estrategia de bajo coste basada en paquetes planos.', answer: false,
      explain: 'Es una incoherencia: el paquete plano traslada el montaje al cliente para ahorrar costes. Ofrecerlo gratis anula esa ventaja.' },
    { type: 'order', q: 'Ordena las actividades primarias de la cadena de valor de Porter.',
      items: ['Logística de entrada', 'Operaciones', 'Logística de salida', 'Marketing y ventas', 'Servicio postventa'],
      explain: 'Siguen el flujo físico del producto: desde los insumos hasta el servicio al cliente.' },
    { type: 'open', q: 'Dibuja mentalmente (o en papel) el sistema de actividades de tu empresa con 5-6 actividades clave. ¿Cuáles se refuerzan? ¿Cuál es incoherente con la estrategia?',
      guide: 'identificar actividades centrales ligadas a la propuesta de valor, relaciones de refuerzo, incoherencias heredadas y qué renuncia permitiría eliminarlas.' }
  ],
  resumen: [
    'La cadena de valor descompone la empresa en actividades primarias y de apoyo.',
    'El encaje (consistencia, refuerzo y optimización) hace la ventaja difícil de imitar: el rival debe copiar el sistema.',
    'Zara e IKEA son sistemas coherentes; copiar piezas sueltas no basta.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 13,
  concept: `
<p>Mientras el enfoque de Porter mira hacia fuera (sector y posición), la <strong>visión basada en recursos</strong> (Wernerfelt 1984, Barney 1991) mira hacia dentro: la ventaja procede de recursos y capacidades heterogéneos y difíciles de trasladar.</p>
<ul>
<li><strong>Recursos:</strong> activos tangibles (fábricas, caja), intangibles (marca, patentes, datos, reputación) y humanos (talento, conocimiento).</li>
<li><strong>Capacidades:</strong> lo que la organización sabe hacer combinando recursos (desarrollo de producto, logística, gestión de tiendas).</li>
</ul>
<h3>El modelo VRIO</h3>
<p>Jay Barney propone cuatro preguntas secuenciales para cada recurso:</p>
<table>
<tr><th>Pregunta</th><th>Si la respuesta es “no”…</th></tr>
<tr><td><strong>V</strong>aliosa: ¿permite aprovechar oportunidades o neutralizar amenazas?</td><td>Desventaja competitiva</td></tr>
<tr><td><strong>R</strong>ara: ¿la poseen pocos competidores?</td><td>Paridad competitiva</td></tr>
<tr><td><strong>I</strong>nimitable: ¿es costosa de imitar o sustituir?</td><td>Ventaja temporal</td></tr>
<tr><td><strong>O</strong>rganización: ¿está la empresa organizada para aprovecharla?</td><td>Ventaja no aprovechada</td></tr>
</table>
<p>Solo si se cumplen las cuatro hay <strong>ventaja competitiva sostenida</strong>.</p>
<h3>¿Qué hace inimitable un recurso?</h3>
<ul>
<li><strong>Condiciones históricas únicas</strong> (dependencia de la trayectoria): la red de Disney de personajes construida durante un siglo.</li>
<li><strong>Ambigüedad causal:</strong> ni los rivales ni la propia empresa saben exactamente por qué funciona.</li>
<li><strong>Complejidad social:</strong> cultura, relaciones de confianza, reputación.</li>
<li>Protección legal (patentes) y escala.</li>
</ul>
<div class="example">Xerox PARC inventó a finales de los setenta la interfaz gráfica, el ratón moderno y la red Ethernet. Eran recursos valiosos, raros e inimitables, pero Xerox no estaba organizada para explotarlos fuera de las fotocopiadoras: Apple y Microsoft capturaron gran parte de ese valor. Es el ejemplo clásico del fallo en la “O” de VRIO.</div>
<div class="key">Pregunta incómoda para el comité de dirección: de todo lo que consideramos “nuestras fortalezas”, ¿qué pasaría el test VRIO completo?</div>`,
  caso: {
    titulo: 'Laboratorios Ébano: la patente que caduca',
    situacion: `<p>Un laboratorio farmacéutico obtiene el 55 % de su beneficio de un medicamento cuya patente expira en tres años. Tiene además una red comercial muy valorada por los médicos y una planta con certificaciones difíciles de obtener para fabricar productos inyectables complejos.</p>`,
    dilema: `<p>Puedes invertir masivamente en I+D para encontrar el siguiente gran medicamento, apostar por fabricar inyectables complejos para terceros o comprar licencias de productos de otros laboratorios para tu red comercial.</p>`,
    pregunta: '¿Qué harías tú como director general? Analiza con VRIO los recursos de la empresa.'
  },
  ex: [
    { type: 'order', q: 'Ordena las preguntas del modelo VRIO.',
      items: ['¿Es valioso?', '¿Es raro?', '¿Es costoso de imitar?', '¿Está la organización preparada para explotarlo?'],
      explain: 'Las preguntas son secuenciales: cada “sí” acerca un paso más a la ventaja sostenida.' },
    { type: 'match', q: 'Empareja el resultado del test VRIO con su consecuencia.',
      pairs: [['No es valioso', 'Desventaja competitiva'], ['Valioso pero no raro', 'Paridad competitiva'], ['Valioso y raro, pero imitable', 'Ventaja temporal'], ['V, R, I y bien organizado', 'Ventaja sostenida']],
      explain: 'La sostenibilidad exige que el recurso sea difícil de imitar y que la empresa sepa aprovecharlo.' },
    { type: 'mcq', q: '¿Qué ilustra el caso de Xerox PARC?',
      options: ['Que la I+D no sirve', 'Un fallo en la “O”: recursos valiosos, raros e inimitables que la organización no supo explotar', 'Que las patentes son siempre suficientes', 'Una desventaja competitiva'],
      answer: 1,
      explain: 'Xerox creó tecnologías revolucionarias, pero su organización estaba centrada en las fotocopiadoras. Otros capturaron el valor.' },
    { type: 'tf', q: 'La cultura organizativa y las relaciones de confianza pueden ser fuentes de ventaja sostenible porque son socialmente complejas y difíciles de imitar.', answer: true,
      explain: 'La complejidad social y la ambigüedad causal protegen la ventaja: el rival no puede comprar ni copiar fácilmente una cultura.' },
    { type: 'mcq', q: 'En Laboratorios Ébano, ¿qué recurso tiene más probabilidades de superar el test VRIO completo a largo plazo?',
      options: ['La patente actual, que caduca en tres años', 'La capacidad certificada para fabricar inyectables complejos, si se organiza para explotarla', 'La marca del medicamento tras la expiración', 'La caja disponible'],
      answer: 1,
      explain: 'La patente da una ventaja temporal. La planta certificada, con conocimiento acumulado difícil de replicar, puede ser valiosa, rara e inimitable si la empresa se organiza para explotarla.' },
    { type: 'open', q: 'Elige tres “fortalezas” que tu empresa suele citar. Pásalas por el test VRIO. ¿Cuántas sobreviven?',
      guide: 'aplicar las cuatro preguntas con honestidad, distinguir fortalezas reales de requisitos mínimos del sector y pensar cómo reforzar la organización para explotar los recursos que sí superan el test.' }
  ],
  resumen: [
    'La visión basada en recursos busca la ventaja en recursos y capacidades heterogéneos y difíciles de trasladar.',
    'VRIO: solo hay ventaja sostenida si el recurso es valioso, raro, inimitable y la empresa está organizada para explotarlo.',
    'La historia, la ambigüedad causal y la complejidad social hacen inimitables los recursos; Xerox PARC muestra el fallo de la “O”.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 13,
  concept: `
<p>Los recursos que hoy dan ventaja pueden convertirse mañana en lastre. David Teece introdujo el concepto de <strong>capacidades dinámicas</strong>: la habilidad de una empresa para integrar, construir y reconfigurar sus competencias ante entornos cambiantes.</p>
<h3>Los tres microfundamentos de Teece</h3>
<ol>
<li><strong>Detectar (sensing):</strong> identificar oportunidades y amenazas (exploración tecnológica, escucha de clientes, vigilancia de startups).</li>
<li><strong>Aprovechar (seizing):</strong> movilizar recursos para capturarlas (decisiones de inversión, modelos de negocio, alianzas).</li>
<li><strong>Transformar (transforming):</strong> reconfigurar la organización, sus activos y su cultura.</li>
</ol>
<h3>Rigideces nucleares</h3>
<p>Dorothy Leonard-Barton (1992) mostró que las capacidades centrales de una empresa pueden convertirse en <strong>rigideces nucleares</strong>: los procesos, valores y sistemas que la hicieron triunfar le impiden adaptarse.</p>
<div class="example">Kodak y Fujifilm afrontaron la misma amenaza: la fotografía digital destruyó el negocio de la película. Kodak (que había construido una de las primeras cámaras digitales en 1975) protegió su negocio tradicional y quebró en 2012. Fujifilm aplicó su conocimiento en química, películas finas y antioxidantes (el colágeno y los compuestos de la película fotográfica) a nuevos negocios: materiales para pantallas, imagen médica, farmacia y cosmética (línea Astalift). Hoy es una empresa diversificada y rentable. Otro ejemplo: Microsoft, con Satya Nadella desde 2014, pasó de defender Windows a priorizar la nube (Azure) y una cultura de “aprender”.</div>
<div class="key">Las capacidades dinámicas no son un departamento: son decisiones del director general sobre en qué invertir antes de que el negocio actual entre en declive, y la cultura que permite cuestionar el modelo propio.</div>`,
  caso: {
    titulo: 'Enciclopedias Saber: el negocio que se evapora',
    situacion: `<p>Una editorial líder en libros de texto y obras de referencia ve caer sus ventas en papel un 8 % anual. Tiene un enorme fondo de contenidos, relaciones con miles de centros educativos y una red de comerciales. Sus intentos digitales han sido tímidos y dependen de la división de papel.</p>`,
    dilema: `<p>Puedes crear una unidad digital independiente con presupuesto y dirección propios, aunque canibalice el papel; adquirir una startup de plataformas educativas; o gestionar el declive del papel maximizando la caja y devolviéndola a los accionistas.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo desarrollarías capacidades dinámicas?'
  },
  ex: [
    { type: 'order', q: 'Ordena los microfundamentos de las capacidades dinámicas según Teece.',
      items: ['Detectar oportunidades y amenazas', 'Aprovecharlas movilizando recursos', 'Transformar la organización'],
      explain: 'Sensing, seizing y transforming: ver antes, actuar con decisión y reconfigurar la empresa.' },
    { type: 'mcq', q: '¿Qué diferencia principal explica los destinos opuestos de Kodak y Fujifilm?',
      options: ['Fujifilm tenía mejor tecnología digital', 'Fujifilm reaplicó sus capacidades químicas a nuevos negocios mientras Kodak protegió su negocio tradicional', 'Kodak no conocía la fotografía digital', 'Fujifilm recibió ayudas públicas'],
      answer: 1,
      explain: 'Kodak inventó una de las primeras cámaras digitales, pero no se transformó. Fujifilm reconfiguró sus recursos hacia nuevos mercados.' },
    { type: 'tf', q: 'Según Leonard-Barton, las capacidades centrales de una empresa pueden convertirse en rigideces que dificultan su adaptación.', answer: true,
      explain: 'Procesos, valores y sistemas optimizados para el negocio actual pueden bloquear el desarrollo del siguiente.' },
    { type: 'match', q: 'Empareja cada acción con el microfundamento que representa.',
      pairs: [['Vigilar startups y patentes emergentes', 'Detectar'], ['Invertir en un nuevo modelo de negocio', 'Aprovechar'], ['Cambiar la estructura y la cultura', 'Transformar']],
      explain: 'Las tres capacidades son necesarias: detectar sin aprovechar o aprovechar sin transformar no basta.' },
    { type: 'mcq', q: '¿Qué hizo Microsoft bajo el liderazgo de Satya Nadella?',
      options: ['Reforzar Windows como prioridad absoluta', 'Priorizar la nube (Azure) y cambiar la cultura hacia el aprendizaje', 'Salir del software', 'Centrarse en el hardware de teléfonos'],
      answer: 1,
      explain: 'Nadella reorientó la estrategia hacia la nube y la colaboración, y promovió una cultura de “growth mindset”.' },
    { type: 'open', q: '¿Qué capacidad central de tu empresa podría convertirse en una rigidez en los próximos cinco años? ¿Qué harías hoy para evitarlo?',
      guide: 'identificar la capacidad y el cambio de entorno que la amenaza, señales tempranas, unidades exploratorias con autonomía, métricas distintas para lo nuevo y patrocinio del primer nivel directivo.' }
  ],
  resumen: [
    'Las capacidades dinámicas permiten detectar, aprovechar y transformar ante entornos cambiantes (Teece).',
    'Las capacidades que hoy dan ventaja pueden ser mañana rigideces nucleares (Leonard-Barton).',
    'Fujifilm se reinventó reaplicando su química; Kodak protegió el pasado y quebró.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 14,
  concept: `
<p>La estrategia no se decide en el vacío: cada movimiento provoca reacciones. La <strong>teoría de juegos</strong> ayuda a anticiparlas.</p>
<h3>El dilema del prisionero de los precios</h3>
<p>Dos empresas pueden mantener precios altos o bajarlos. Beneficios (empresa A, empresa B):</p>
<table>
<tr><th></th><th>B: precio alto</th><th>B: precio bajo</th></tr>
<tr><td><strong>A: precio alto</strong></td><td>50 / 50</td><td>20 / 70</td></tr>
<tr><td><strong>A: precio bajo</strong></td><td>70 / 20</td><td>30 / 30</td></tr>
</table>
<p>Para cada empresa, bajar el precio es la <strong>estrategia dominante</strong>: gana más haga lo que haga la otra. El resultado, el <strong>equilibrio de Nash</strong>, es que ambas bajan precios y el beneficio del sector cae de 100 a 60, aunque ambas estarían mejor cooperando.</p>
<h3>Cómo escapar del dilema (legalmente)</h3>
<ul>
<li><strong>Juego repetido:</strong> cuando se compite durante años, la reacción futura disciplina el presente (estrategias tipo “ojo por ojo”).</li>
<li><strong>Diferenciación:</strong> reduce la sustituibilidad y la tentación de competir solo en precio.</li>
<li><strong>Compromisos creíbles:</strong> inversiones irreversibles que señalan cómo responderás (capacidad, contratos de igualación de precios).</li>
<li><strong>Señales:</strong> anuncios públicos de estrategia, aunque cuidado: los acuerdos o el intercambio de información sobre precios entre competidores son ilegales (cártel).</li>
</ul>
<div class="example">Las guerras de precios suelen destruir valor para todo el sector. En la telefonía móvil española, la competencia de las marcas low cost y las ofertas convergentes presionaron durante años los ingresos por cliente de los operadores. Al mismo tiempo, la Comisión Europea y la CNMC han multado cárteles en sectores como los camiones (2016, casi 3.000 millones de euros) o la distribución de coches: la colusión no es una salida legal al dilema.</div>
<h3>Mover primero o esperar</h3>
<p>La ventaja del primero en mover existe cuando hay efectos de red, economías de escala o recursos escasos que se pueden capturar. Pero los seguidores aprenden de los errores del pionero: Google no fue el primer buscador ni Facebook la primera red social.</p>
<div class="key">Antes de cada gran movimiento competitivo, ponte en el lugar del rival: ¿cuál será su mejor respuesta? Si la respuesta anula tu ganancia, replantea el movimiento.</div>`,
  caso: {
    titulo: 'Cementos del Sur: la tentación de bajar precios',
    situacion: `<p>Eres director general de una de las tres cementeras de una región. La demanda ha caído un 15 % y tienes capacidad ociosa. Tu director comercial propone bajar los precios un 10 % para ganar cuota antes de que lo hagan los rivales.</p>`,
    dilema: `<p>Los costes fijos son enormes y cada tonelada adicional aporta margen. Pero si los rivales responden igual, el sector entrará en una guerra de precios. Un directivo de un competidor te sugiere en una feria “mantener la calma en precios”.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo responderías al comentario del competidor?'
  },
  ex: [
    { type: 'mcq', q: 'En la matriz de la lección, ¿cuál es la estrategia dominante de cada empresa?',
      options: ['Mantener precio alto', 'Bajar el precio', 'Alternar', 'No existe estrategia dominante'],
      answer: 1,
      explain: 'Si B mantiene, A gana 70 bajando frente a 50; si B baja, A gana 30 bajando frente a 20. Bajar siempre es mejor individualmente.' },
    { type: 'num', q: 'En esa matriz, ¿cuánto beneficio total pierde el sector en el equilibrio de Nash frente a la cooperación (ambos precio alto)?', answer: 40, tol: 0,
      explain: 'Cooperación: 50 + 50 = 100. Nash (ambos bajan): 30 + 30 = 60. Pérdida: 40.' },
    { type: 'tf', q: 'Acordar con los competidores mantener los precios es una forma legal de salir del dilema del prisionero si beneficia al sector.', answer: false,
      explain: 'Es un cártel, prohibido por el art. 101 del TFUE y la Ley de Defensa de la Competencia, con multas de hasta el 10 % de la facturación mundial y posibles consecuencias penales en algunos países.' },
    { type: 'match', q: 'Empareja cada concepto con su definición.',
      pairs: [['Estrategia dominante', 'La mejor opción haga lo que haga el rival'], ['Equilibrio de Nash', 'Nadie gana cambiando su decisión unilateralmente'], ['Compromiso creíble', 'Acción irreversible que condiciona la respuesta del rival'], ['Juego repetido', 'Interacción continuada que permite disciplinar conductas']],
      explain: 'Estos conceptos permiten anticipar la dinámica competitiva.' },
    { type: 'mcq', q: '¿Qué estrategia legal reduce el riesgo de guerras de precios?',
      options: ['Intercambiar listas de precios con los rivales', 'Diferenciar la oferta para reducir la sustituibilidad', 'Repartir clientes con los rivales', 'Bajar siempre los precios primero'],
      answer: 1,
      explain: 'La diferenciación, la segmentación y la mejora de la propuesta de valor reducen la competencia basada únicamente en precio.' },
    { type: 'open', q: 'En el caso de Cementos del Sur, ¿cuál sería tu estrategia comercial y cómo gestionarías el comentario del competidor desde el punto de vista legal y ético?',
      guide: 'rechazar cualquier coordinación y documentarlo con el área legal, analizar la reacción probable de los rivales, buscar diferenciación (servicio, logística, productos especiales), ajustar capacidad y evitar una guerra de precios unilateral.' }
  ],
  resumen: [
    'En el dilema del prisionero de precios, bajar es la estrategia dominante y el equilibrio de Nash destruye valor.',
    'La repetición, la diferenciación y los compromisos creíbles ayudan a evitar guerras de precios; la colusión es ilegal.',
    'Antes de mover, anticipa la mejor respuesta del rival.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 13,
  concept: `
<p>W. Chan Kim y Renée Mauborgne (INSEAD) publicaron en 2005 <em>La estrategia del océano azul</em>. Su idea: en lugar de competir en <strong>océanos rojos</strong> (mercados saturados donde se lucha por la cuota), crear <strong>océanos azules</strong>: espacios de mercado nuevos que hacen irrelevante la competencia.</p>
<h3>Innovación en valor</h3>
<p>El núcleo es la <strong>innovación en valor</strong>: aumentar el valor para el comprador y, a la vez, reducir costes, rompiendo el dilema entre diferenciación y coste.</p>
<h3>Herramientas</h3>
<ul>
<li><strong>Lienzo estratégico:</strong> gráfico que muestra cómo compiten las empresas en los factores clave del sector.</li>
<li><strong>Matriz ERIC</strong> (eliminar, reducir, incrementar, crear): ¿qué factores que el sector da por sentados hay que eliminar? ¿Cuáles reducir muy por debajo del estándar? ¿Cuáles incrementar muy por encima? ¿Cuáles crear que nunca se han ofrecido?</li>
<li><strong>No clientes:</strong> mirar a quienes hoy no compran en el sector y por qué.</li>
</ul>
<div class="example">Cirque du Soleil reinventó el circo en un sector en declive. <strong>Eliminó</strong> los animales (caros y criticados) y las estrellas de pista; <strong>redujo</strong> el humor tosco y el peligro; <strong>incrementó</strong> el carácter único de la carpa y la calidad artística; <strong>creó</strong> espectáculos con argumento, música original y danza, propios del teatro. Atrajo a un público adulto que pagaba precios de teatro. Otro ejemplo: Nintendo Wii (2006) atrajo a no jugadores con controles por movimiento en lugar de competir en potencia gráfica con PlayStation y Xbox.</div>
<h3>Críticas</h3>
<p>Los océanos azules no permanecen azules mucho tiempo: si el éxito es visible, llegan imitadores. Además, el método se ilustra con casos de éxito seleccionados (sesgo de supervivencia); muchos intentos de crear mercados nuevos fracasan. Y Cirque du Soleil se declaró en concurso de acreedores en 2020, durante la pandemia, tras endeudarse fuertemente.</p>
<div class="key">El valor práctico de la matriz ERIC es obligar a cuestionar los supuestos del sector: ¿qué damos por sentado que el cliente quiere y en realidad no valora?</div>`,
  caso: {
    titulo: 'Bodegas Llano: competir contra miles de vinos',
    situacion: `<p>Una bodega mediana compite en un mercado con miles de etiquetas que luchan por denominaciones de origen, añadas, puntuaciones de críticos y terminología técnica. La mayoría de los consumidores jóvenes se sienten intimidados por el vino y prefieren cerveza o combinados.</p>`,
    dilema: `<p>El equipo enológico quiere subir la calidad para lograr mejores puntuaciones. El director comercial propone algo distinto, inspirado en [yellow tail], el vino australiano que conquistó EE. UU. con un producto sencillo, afrutado y una etiqueta simpática, sin hablar de añadas ni de crianza.</p>`,
    pregunta: '¿Qué harías tú como director general? Aplica la matriz ERIC.'
  },
  ex: [
    { type: 'match', q: 'Clasifica cada decisión de Cirque du Soleil en la matriz ERIC.',
      pairs: [['Los espectáculos con animales', 'Eliminar'], ['El peligro y el humor tosco', 'Reducir'], ['El carácter único del recinto', 'Incrementar'], ['Argumento, música original y danza', 'Crear']],
      explain: 'Al eliminar y reducir, bajó costes; al incrementar y crear, aumentó el valor para un público nuevo.' },
    { type: 'mcq', q: '¿Qué es la “innovación en valor” según Kim y Mauborgne?',
      options: ['Innovar en tecnología', 'Aumentar el valor para el comprador reduciendo a la vez los costes', 'Subir precios por innovar', 'Copiar al líder con menores costes'],
      answer: 1,
      explain: 'La innovación en valor rompe el dilema entre coste y diferenciación: es la piedra angular del océano azul.' },
    { type: 'tf', q: 'Un océano azul, una vez creado, permanece libre de competencia de forma indefinida.', answer: false,
      explain: 'El éxito atrae imitadores. La ventaja depende de la dificultad para copiar el sistema y de seguir innovando.' },
    { type: 'mcq', q: '¿Por qué los autores recomiendan analizar a los “no clientes”?',
      options: ['Porque son más fáciles de convencer', 'Porque revelan las razones por las que el sector no atiende a grandes grupos de demanda potencial', 'Porque pagan más', 'Para copiar a la competencia'],
      answer: 1,
      explain: 'Los no clientes muestran qué supuestos del sector excluyen a mucha gente: ahí suelen estar los océanos azules.' },
    { type: 'order', q: 'Ordena un proceso típico para buscar un océano azul.',
      items: ['Dibujar el lienzo estratégico actual del sector', 'Analizar a los no clientes', 'Aplicar la matriz ERIC', 'Dibujar la nueva curva de valor', 'Probar la propuesta con clientes'],
      explain: 'Se parte del diagnóstico del sector, se buscan supuestos a romper y se valida la nueva propuesta antes de escalarla.' },
    { type: 'open', q: 'Aplica la matriz ERIC a tu sector: escribe un factor que eliminarías, uno que reducirías, uno que incrementarías y uno que crearías.',
      guide: 'cuestionar supuestos que el sector da por sentados, conectar cada cambio con el ahorro de costes o el aumento de valor, pensar en no clientes y valorar la dificultad de imitación.' }
  ],
  resumen: [
    'El océano azul busca crear espacios de mercado nuevos mediante la innovación en valor.',
    'La matriz ERIC (eliminar, reducir, incrementar, crear) y el análisis de no clientes ayudan a romper los supuestos del sector.',
    'Los océanos azules atraen imitadores y el método tiene sesgo de supervivencia: úsalo para cuestionar, no como receta.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 14,
  concept: `
<p>Las empresas más valiosas del mundo en la última década —Apple, Microsoft, Alphabet, Amazon, Meta— comparten un rasgo: operan <strong>plataformas</strong> que conectan a distintos grupos de usuarios y se benefician de <strong>efectos de red</strong>.</p>
<h3>Efectos de red</h3>
<ul>
<li><strong>Directos:</strong> el valor para cada usuario aumenta con el número de usuarios del mismo tipo (WhatsApp, teléfono).</li>
<li><strong>Indirectos (cruzados):</strong> más usuarios de un lado atraen a más del otro lado (más compradores atraen a más vendedores en Amazon Marketplace o Wallapop; más conductores reducen la espera en Uber).</li>
</ul>
<p>La <strong>ley de Metcalfe</strong> sugiere que el número de conexiones posibles crece con n(n − 1)/2: 10 usuarios tienen 45 conexiones posibles; 20 usuarios, 190. El valor no crece de forma lineal.</p>
<h3>El problema del huevo y la gallina</h3>
<p>Una plataforma vacía no atrae a nadie. Las estrategias para resolverlo: subvencionar el lado más sensible al precio (las tarjetas de crédito no cobran al titular y sí al comercio), empezar en un nicho denso (Facebook en Harvard), aportar valor en solitario antes de que haya red o atraer usuarios “ancla”.</p>
<h3>¿El ganador se lo lleva todo?</h3>
<p>No siempre. Un mercado tiende a un solo ganador cuando: los efectos de red son fuertes, el <strong>multihoming</strong> (usar varias plataformas a la vez) es costoso y la demanda de funcionalidades diferenciadas es baja. En el transporte con conductor, muchos conductores y pasajeros usan varias aplicaciones a la vez, lo que limita la concentración y la rentabilidad. Además, los efectos de red pueden ser locales (los conductores de Madrid no ayudan a un usuario de Sevilla).</p>
<div class="example">Airbnb resolvió el arranque de su plataforma con trucos poco escalables: sus fundadores visitaban a anfitriones en Nueva York para fotografiar profesionalmente sus pisos, lo que aumentó las reservas. En el otro extremo, Google+ (2011-2019) tenía cientos de millones de cuentas, pero poca actividad real: sin interacción, no hay efecto de red.</div>
<div class="key">En un negocio de plataforma, la pregunta estratégica no es “¿cuántos usuarios tenemos?”, sino “¿cuánto valor aporta cada nuevo usuario a los demás y cuánto cuesta que se vayan?”.</div>`,
  caso: {
    titulo: 'AgroConecta: el marketplace agrícola',
    situacion: `<p>Has lanzado una plataforma que conecta a agricultores con restaurantes y tiendas de proximidad. Tras un año tienes 300 agricultores y 150 compradores repartidos por toda España, pero pocas transacciones: los compradores no encuentran oferta cerca y los agricultores no ven pedidos suficientes.</p>`,
    dilema: `<p>Los inversores piden crecer en número de usuarios a nivel nacional. Tú crees que habría que concentrarse en una sola provincia hasta lograr densidad, aunque eso suponga ralentizar el crecimiento visible.</p>`,
    pregunta: '¿Qué harías tú como director general para activar los efectos de red?'
  },
  ex: [
    { type: 'num', q: 'Según la fórmula n(n − 1)/2, ¿cuántas conexiones posibles hay entre 10 usuarios?', answer: 45, tol: 0,
      explain: '10 × 9 / 2 = 45. Con 20 usuarios serían 190: el valor potencial crece más que proporcionalmente.' },
    { type: 'num', q: '¿Y entre 20 usuarios?', answer: 190, tol: 0,
      explain: '20 × 19 / 2 = 190. Duplicar usuarios multiplica por más de cuatro las conexiones posibles.' },
    { type: 'match', q: 'Empareja cada ejemplo con el tipo de efecto de red.',
      pairs: [['WhatsApp', 'Directo: más usuarios del mismo tipo'], ['Wallapop', 'Indirecto: compradores atraen vendedores'], ['Tarjeta de crédito que no cobra al titular', 'Subvención al lado sensible al precio'], ['Facebook empezando en Harvard', 'Empezar en un nicho denso']],
      explain: 'Las plataformas combinan efectos de red y tácticas para resolver el problema del huevo y la gallina.' },
    { type: 'mcq', q: '¿Qué condición limita la tendencia a que un único ganador domine un mercado de plataforma?',
      options: ['Efectos de red fuertes', 'Que sea barato y habitual usar varias plataformas a la vez (multihoming)', 'Costes de cambio altos', 'Poca diferenciación de la demanda'],
      answer: 1,
      explain: 'Si usuarios y proveedores usan varias plataformas sin coste, ninguna logra capturar el mercado.' },
    { type: 'tf', q: 'Un gran número de usuarios registrados garantiza efectos de red fuertes.', answer: false,
      explain: 'Lo que crea efectos de red es la interacción. Google+ tuvo cientos de millones de cuentas con escasa actividad.' },
    { type: 'mcq', q: 'En el caso de AgroConecta, ¿qué estrategia es más coherente con la lógica de los efectos de red locales?',
      options: ['Crecer en todo el país lo más rápido posible', 'Concentrarse en una zona hasta lograr densidad de oferta y demanda', 'Cobrar más a ambos lados', 'Reducir el número de agricultores'],
      answer: 1,
      explain: 'Si el valor depende de la proximidad, la densidad local importa más que el número total de usuarios.' },
    { type: 'open', q: '¿Tiene tu empresa (o tu sector) algún componente de plataforma o efecto de red que podría aprovecharse? ¿Cómo lo activarías?',
      guide: 'identificar grupos que se benefician mutuamente, el lado a subvencionar, la densidad necesaria, los costes de multihoming y cómo capturar valor sin destruir la red.' }
  ],
  resumen: [
    'Las plataformas crean valor conectando grupos de usuarios; los efectos de red pueden ser directos o indirectos.',
    'El arranque exige resolver el problema del huevo y la gallina: subvencionar un lado, empezar en un nicho denso.',
    'El “ganador se lo lleva todo” solo ocurre con efectos de red fuertes, multihoming costoso y poca diferenciación.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 14,
  concept: `
<p>La estrategia competitiva responde a “¿cómo competimos en este negocio?”. La <strong>estrategia corporativa</strong> responde a “¿en qué negocios debemos estar?” y “¿cómo añade valor el grupo a cada uno?”.</p>
<h3>Los tres tests de Porter (1987)</h3>
<ol>
<li><strong>Test del atractivo:</strong> el sector al que se entra debe ser estructuralmente atractivo (o poder hacerse atractivo).</li>
<li><strong>Test del coste de entrada:</strong> el coste de entrar no debe capitalizar todos los beneficios futuros.</li>
<li><strong>Test de la mejora (better-off):</strong> o la nueva unidad gana ventaja por pertenecer al grupo, o el grupo la gana por tener la nueva unidad.</li>
</ol>
<h3>Ventaja de matriz</h3>
<p>Goold, Campbell y Alexander introdujeron el concepto de <strong>ventaja de matriz</strong> (parenting advantage): un grupo solo debe poseer un negocio si es el “mejor propietario” posible, es decir, si le añade más valor que cualquier otro dueño. Una matriz puede añadir valor compartiendo recursos (marca, canales, tecnología), transfiriendo capacidades directivas o asignando capital mejor que el mercado. Pero también puede destruirlo con burocracia, subvenciones cruzadas o decisiones alejadas del negocio.</p>
<h3>Diversificación relacionada y no relacionada</h3>
<p>La investigación muestra que la diversificación <strong>relacionada</strong> (que comparte recursos o capacidades) tiende a rendir más que la no relacionada. Los conglomerados suelen cotizar con un <strong>descuento de conglomerado</strong>: valen menos que la suma de sus partes. Si las partes valen 1.000 por separado y el grupo cotiza a 850, el descuento es del 15 %.</p>
<div class="example">General Electric fue durante décadas el conglomerado modelo. Tras la crisis de su división financiera (GE Capital) y años de pérdida de valor, el grupo se dividió en tres empresas cotizadas: GE HealthCare (2023), GE Vernova (energía, 2024) y GE Aerospace. Berkshire Hathaway es la excepción más citada: un conglomerado que ha creado enorme valor gracias a una asignación de capital excepcional y a una matriz muy ligera que da gran autonomía a sus negocios.</div>
<div class="key">Para cada negocio de la cartera, pregunta: ¿somos el mejor propietario posible? Si la respuesta es no, alguien pagará más por él que lo que vale en nuestras manos.</div>`,
  caso: {
    titulo: 'Grupo Mediterráneo: hoteles, energía y alimentación',
    situacion: `<p>Diriges un grupo familiar con tres divisiones: hoteles, energía solar y alimentación. Comparten poco más allá del propietario. La bolsa valora el grupo un 25 % por debajo de la suma de las partes. Un fondo ofrece comprar la división de energía por un precio superior a su valor contable.</p>`,
    dilema: `<p>La familia valora la diversificación como protección del patrimonio y la división de energía es la de mayor crecimiento. Venderla permitiría reducir deuda e invertir en hoteles, donde el grupo tiene ventajas claras.</p>`,
    pregunta: '¿Qué harías tú como director general con la cartera de negocios?'
  },
  ex: [
    { type: 'order', q: 'Ordena los tres tests de Porter para la diversificación.',
      items: ['Test del atractivo del sector', 'Test del coste de entrada', 'Test de la mejora (better-off)'],
      explain: 'Un movimiento de diversificación solo crea valor si supera los tres.' },
    { type: 'num', q: 'Las divisiones de un grupo valen 1.000 por separado y el grupo cotiza por 850. ¿Cuál es el descuento de conglomerado (en %)?', answer: 15, tol: 0.05, unit: '%',
      explain: '(1.000 − 850) / 1.000 = 15 %.' },
    { type: 'mcq', q: '¿Qué significa la “ventaja de matriz”?',
      options: ['Que la matriz es más grande que las filiales', 'Que el grupo añade a un negocio más valor que cualquier otro propietario posible', 'Que la matriz cobra cuotas de gestión', 'Que el grupo está diversificado'],
      answer: 1,
      explain: 'Si otro propietario puede añadir más valor, lo racional es vender el negocio a ese propietario.' },
    { type: 'tf', q: 'La evidencia empírica sugiere que la diversificación relacionada tiende a crear más valor que la no relacionada.', answer: true,
      explain: 'Compartir recursos y capacidades genera sinergias reales; en la no relacionada, la matriz suele añadir poco y burocracia.' },
    { type: 'mcq', q: '¿Por qué una diversificación para “reducir el riesgo” no suele crear valor para los accionistas de una cotizada?',
      options: ['Porque el riesgo no importa', 'Porque los accionistas pueden diversificar por sí mismos a un coste mucho menor', 'Porque aumenta los impuestos', 'Porque reduce los beneficios'],
      answer: 1,
      explain: 'Un inversor diversifica comprando acciones de distintos sectores. En una empresa familiar con patrimonio concentrado el razonamiento puede ser distinto.' },
    { type: 'match', q: 'Empareja cada caso con su lección de estrategia corporativa.',
      pairs: [['General Electric', 'Conglomerado que se dividió para liberar valor'], ['Berkshire Hathaway', 'Matriz ligera con asignación de capital excepcional'], ['Fujifilm', 'Diversificación relacionada basada en capacidades']],
      explain: 'El éxito corporativo depende de cómo y por qué la matriz añade valor.' },
    { type: 'open', q: 'Para Grupo Mediterráneo, ¿qué harías con cada división? Usa la idea de “mejor propietario” y considera la perspectiva familiar.',
      guide: 'análisis de ventaja de matriz por división, valor de mercado frente a valor en el grupo, uso de los fondos, riesgos patrimoniales de la familia y gobierno de la decisión.' }
  ],
  resumen: [
    'La estrategia corporativa decide en qué negocios estar y cómo añade valor la matriz.',
    'Porter propone tres tests: atractivo, coste de entrada y mejora; Goold y Campbell, la ventaja de matriz.',
    'La diversificación relacionada suele rendir más; los conglomerados cotizan con descuento salvo matrices excepcionales.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 13,
  concept: `
<p>¿Qué debe hacer la empresa dentro y qué debe comprar fuera? Ronald Coase (1937) planteó la pregunta y Oliver Williamson (Nobel 2009) desarrolló la <strong>economía de los costes de transacción</strong>: se integra una actividad cuando organizarla dentro es más barato que contratarla en el mercado.</p>
<h3>¿Cuándo integrar?</h3>
<ul>
<li><strong>Especificidad de los activos:</strong> si una inversión solo sirve para una relación concreta (un molde para un único cliente), la parte que invierte queda expuesta al <strong>hold-up</strong>: la otra parte puede renegociar condiciones aprovechando su dependencia.</li>
<li><strong>Incertidumbre:</strong> cuanto más difícil es redactar contratos completos, más conviene integrar.</li>
<li><strong>Frecuencia:</strong> las transacciones recurrentes justifican mejor una estructura propia.</li>
<li><strong>Importancia estratégica:</strong> las actividades que sostienen la ventaja competitiva suelen mantenerse dentro.</li>
</ul>
<h3>Ventajas e inconvenientes</h3>
<table>
<tr><th>Integrar</th><th>Externalizar</th></tr>
<tr><td>Control, coordinación, protección del conocimiento</td><td>Flexibilidad, escala del proveedor, menos capital</td></tr>
<tr><td>Menor flexibilidad, más capital, menos presión competitiva interna</td><td>Riesgo de dependencia, pérdida de capacidades, hold-up</td></tr>
</table>
<div class="example">Apple externaliza el ensamblaje de sus iPhones a fabricantes como Foxconn, pero desde 2020 diseña sus propios procesadores (chips de la serie M para el Mac, tras años diseñando los de la serie A para el iPhone), porque el rendimiento por vatio es central en su diferenciación. Zara integra buena parte de la producción de moda rápida para ganar velocidad, mientras externaliza los básicos. Tesla integró la producción de baterías con sus gigafactorías para asegurarse un insumo crítico y escaso.</div>
<h3>Formas intermedias</h3>
<p>Entre el mercado y la integración existen contratos a largo plazo, alianzas, joint ventures y participaciones minoritarias. Toyota gestiona su red de proveedores (keiretsu) con relaciones de largo plazo y confianza mutua sin integrarlos por completo.</p>
<div class="key">Externaliza lo que no te diferencia y en lo que otros tienen escala; mantén dentro —o controla estrechamente— lo que sostiene tu ventaja competitiva.</div>`,
  caso: {
    titulo: 'BiciUrbana: ¿fabricar los motores?',
    situacion: `<p>Un fabricante de bicicletas eléctricas compra los motores y baterías a un proveedor asiático que también suministra a sus competidores. El motor representa el 35 % del coste y es lo que más valoran los clientes. El proveedor ha subido precios un 20 % en dos años y retrasó entregas durante la crisis de suministros.</p>`,
    dilema: `<p>Puedes desarrollar tu propio motor (inversión de 25 millones, tres años), firmar un contrato a largo plazo con un segundo proveedor europeo o comprar una pequeña empresa de motores en Alemania.</p>`,
    pregunta: '¿Qué harías tú como director general? Aplica la lógica de los costes de transacción.'
  },
  ex: [
    { type: 'mcq', q: 'Según Williamson, ¿qué factor hace más probable la integración vertical?',
      options: ['Activos poco específicos y fáciles de reutilizar', 'Alta especificidad de los activos y alta incertidumbre', 'Muchos proveedores alternativos', 'Transacciones esporádicas'],
      answer: 1,
      explain: 'Cuando los activos son específicos y los contratos difíciles de completar, el riesgo de hold-up hace preferible integrar.' },
    { type: 'match', q: 'Empareja cada decisión con su lógica.',
      pairs: [['Apple diseña sus propios chips', 'Integrar lo que sostiene la diferenciación'], ['Apple externaliza el ensamblaje', 'Aprovechar la escala de un proveedor especializado'], ['Tesla fabrica baterías', 'Asegurar un insumo crítico y escaso'], ['Toyota y su keiretsu', 'Relación intermedia de largo plazo']],
      explain: 'No hay una regla única: depende de la importancia estratégica, la especificidad y la escala.' },
    { type: 'tf', q: 'El “hold-up” se produce cuando una parte que ha hecho inversiones específicas queda expuesta a que la otra renegocie condiciones aprovechando su dependencia.', answer: true,
      explain: 'Es la principal razón económica para integrar o para diseñar contratos que protejan las inversiones específicas.' },
    { type: 'num', q: 'Fabricar un componente cuesta 42 €/u en variables más 600.000 € anuales de costes fijos específicos. Comprarlo cuesta 50 €/u. ¿A partir de cuántas unidades anuales es más barato fabricar?', answer: 75000, tol: 0, unit: 'unidades',
      explain: 'Ahorro variable = 50 − 42 = 8 €/u. Punto de indiferencia = 600.000 / 8 = 75.000 unidades. Pero la decisión también depende de factores estratégicos.' },
    { type: 'mcq', q: '¿Cuál es un riesgo típico de externalizar una actividad estratégica?',
      options: ['Más capital inmovilizado', 'Pérdida de capacidades y dependencia de un proveedor que puede servir a los competidores', 'Menor flexibilidad', 'Mayor burocracia interna'],
      answer: 1,
      explain: 'Si el proveedor domina la actividad que te diferencia, puede capturar el valor o ponerlo al alcance de tus rivales.' },
    { type: 'open', q: '¿Qué actividad de tu empresa externalizarías y cuál traerías dentro? Justifícalo con especificidad, incertidumbre, frecuencia e importancia estratégica.',
      guide: 'aplicar los criterios de costes de transacción, distinguir actividades centrales de las de apoyo, considerar formas intermedias y el impacto en las personas y capacidades.' }
  ],
  resumen: [
    'Se integra cuando organizar dentro cuesta menos que contratar fuera (Coase, Williamson).',
    'Especificidad de activos, incertidumbre, frecuencia e importancia estratégica empujan a integrar; el hold-up es el gran riesgo de no hacerlo.',
    'Externaliza lo que no te diferencia; controla lo que sostiene tu ventaja (Apple y sus chips).'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 13,
  concept: `
<p>Crecer es una de las responsabilidades centrales del director general, pero no todo crecimiento crea valor. Dos marcos ayudan a decidir <strong>hacia dónde</strong> y <strong>cómo</strong> crecer.</p>
<h3>Hacia dónde: la matriz de Ansoff (1957)</h3>
<table>
<tr><th></th><th>Productos actuales</th><th>Productos nuevos</th></tr>
<tr><td><strong>Mercados actuales</strong></td><td>Penetración de mercado</td><td>Desarrollo de producto</td></tr>
<tr><td><strong>Mercados nuevos</strong></td><td>Desarrollo de mercado</td><td>Diversificación</td></tr>
</table>
<p>El riesgo aumenta al alejarse del núcleo. Chris Zook (Bain) mostró en <em>Profit from the Core</em> que muchas de las empresas que crecen de forma sostenida lo hacen con expansiones adyacentes a un núcleo fuerte.</p>
<h3>Cómo: construir, aliarse o comprar</h3>
<p>Laurence Capron y Will Mitchell (<em>Build, Borrow or Buy</em>, 2012) proponen elegir la vía según los recursos que se necesitan:</p>
<ul>
<li><strong>Construir (orgánico):</strong> si los recursos internos son relevantes y la empresa puede desarrollarlos a tiempo.</li>
<li><strong>Aliarse (contratos, alianzas, joint ventures):</strong> si se necesitan recursos externos pero la colaboración puede delimitarse.</li>
<li><strong>Comprar (adquisición):</strong> si se necesita control profundo de recursos externos y la integración es viable.</li>
</ul>
<p>Muchas empresas tienen un sesgo hacia una sola vía (“aquí todo se hace en casa” o “compramos todo”), y eso las lleva a errores.</p>
<div class="example">La alianza Renault-Nissan (1999) permitió compartir plataformas y compras sin una fusión completa; funcionó durante años, pero sufrió tensiones de gobierno tras la detención de Carlos Ghosn en 2018 y se reequilibró en 2023. Telefónica creció en Latinoamérica en los noventa con adquisiciones de operadores privatizados. Mercadona entró en Portugal en 2019 de forma orgánica, replicando su modelo con tiendas propias.</div>
<div class="formula">Tasa de crecimiento anual compuesto (TACC) = (Valor final / Valor inicial)<sup>1/n</sup> − 1</div>
<div class="key">Antes de discutir “qué empresa compramos”, decide qué recursos necesitas para crecer y cuál es la vía más eficiente para obtenerlos.</div>`,
  caso: {
    titulo: 'Snacks Ibéricos: crecer fuera de España',
    situacion: `<p>Un fabricante de aperitivos líder en España quiere crecer. Opciones: lanzar nuevos productos saludables en España, exportar sus productos actuales a Francia y Portugal, o entrar en bebidas funcionales, un mercado nuevo para la empresa.</p>`,
    dilema: `<p>Para entrar en Francia podría construir una red comercial propia (lento), aliarse con un distribuidor francés o comprar una marca local de tamaño medio que está en venta. El consejo quiere duplicar las ventas en cinco años.</p>`,
    pregunta: '¿Qué vía de crecimiento elegirías tú como director general y cómo la ejecutarías?'
  },
  ex: [
    { type: 'match', q: 'Clasifica cada iniciativa en la matriz de Ansoff.',
      pairs: [['Vender más aperitivos actuales en España', 'Penetración de mercado'], ['Lanzar aperitivos saludables en España', 'Desarrollo de producto'], ['Exportar los aperitivos actuales a Francia', 'Desarrollo de mercado'], ['Entrar en bebidas funcionales en México', 'Diversificación']],
      explain: 'El riesgo crece al alejarse de productos y mercados conocidos.' },
    { type: 'num', q: 'Las ventas pasan de 100 a 161 millones en 5 años. ¿Cuál es la tasa de crecimiento anual compuesto (en %)?', answer: 10, tol: 0.1, unit: '%',
      explain: '(161 / 100)^(1/5) − 1 = 1,61^0,2 − 1 ≈ 10 %.' },
    { type: 'mcq', q: 'Según Capron y Mitchell, ¿cuándo es preferible una alianza a una adquisición?',
      options: ['Siempre, porque es más barata', 'Cuando se necesitan recursos externos y la colaboración puede delimitarse sin necesidad de control profundo', 'Cuando la integración es fácil', 'Cuando los recursos internos bastan'],
      answer: 1,
      explain: 'Si no hace falta integrar organizaciones y la colaboración puede definirse bien, aliarse es más rápido y menos arriesgado que comprar.' },
    { type: 'tf', q: 'La diversificación (productos nuevos en mercados nuevos) es la opción de menor riesgo de la matriz de Ansoff.', answer: false,
      explain: 'Es la de mayor riesgo, porque la empresa no conoce ni el producto ni el mercado.' },
    { type: 'order', q: 'Ordena el razonamiento para elegir la vía de crecimiento.',
      items: ['Definir hacia dónde crecer (Ansoff)', 'Identificar los recursos necesarios', 'Evaluar si los recursos internos son suficientes y relevantes', 'Elegir entre construir, aliarse o comprar', 'Planificar la ejecución y la integración'],
      explain: 'La elección del vehículo depende de los recursos necesarios, no al revés.' },
    { type: 'open', q: 'Para Snacks Ibéricos, ¿qué opción de crecimiento elegirías y por qué vía? Justifica con Ansoff y con el marco construir-aliarse-comprar.',
      guide: 'priorizar adyacencias al núcleo, recursos necesarios (marca, distribución, conocimiento del consumidor), plazos frente al objetivo del consejo, riesgos de integración y alternativas por fases.' }
  ],
  resumen: [
    'La matriz de Ansoff ordena las direcciones de crecimiento; el riesgo aumenta al alejarse del núcleo.',
    'Capron y Mitchell: elige construir, aliarse o comprar según los recursos que necesitas.',
    'Evita el sesgo de una sola vía: el vehículo de crecimiento depende de los recursos, no de la costumbre.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 14,
  concept: `
<p>La globalización no ha eliminado las fronteras. Pankaj Ghemawat (IESE) mostró que el mundo está “semiglobalizado” y que la <strong>distancia</strong> entre países sigue determinando el éxito internacional.</p>
<h3>El marco CAGE (Ghemawat, 2001)</h3>
<ul>
<li><strong>C</strong>ultural: idioma, religión, normas sociales, gustos.</li>
<li><strong>A</strong>dministrativa: lazos históricos y coloniales, acuerdos comerciales, moneda, instituciones, corrupción.</li>
<li><strong>G</strong>eográfica: kilómetros, husos horarios, clima, infraestructuras.</li>
<li><strong>E</strong>conómica: diferencias de renta, costes, recursos.</li>
</ul>
<p>Por eso las empresas españolas se han internacionalizado tanto en Latinoamérica (menor distancia cultural y administrativa) y en Portugal.</p>
<h3>Integración global frente a adaptación local</h3>
<p>Bartlett y Ghoshal distinguen cuatro modelos según la presión por la eficiencia global y por la adaptación local:</p>
<table>
<tr><th>Modelo</th><th>Lógica</th></tr>
<tr><td>Global</td><td>Producto estándar, escala mundial</td></tr>
<tr><td>Multidoméstico</td><td>Filiales muy adaptadas a cada país</td></tr>
<tr><td>Internacional</td><td>Transferir capacidades de la matriz al exterior</td></tr>
<tr><td>Transnacional</td><td>Eficiencia global, adaptación local y aprendizaje en red a la vez</td></tr>
</table>
<p>Ghemawat propone también la <strong>estrategia AAA</strong>: <strong>adaptación</strong> (ajustarse a las diferencias), <strong>agregación</strong> (aprovechar similitudes para lograr escala) y <strong>arbitraje</strong> (explotar las diferencias, como los costes laborales).</p>
<div class="example">Walmart salió de Alemania en 2006 tras perder cientos de millones: intentó trasladar prácticas estadounidenses (empleados que sonreían obligatoriamente, embolsado de la compra) a consumidores que las percibían como extrañas, chocó con la regulación y con competidores de descuento muy eficientes como Aldi y Lidl. En el otro lado, Zara aplica un modelo muy estandarizado en todo el mundo, con adaptaciones menores de tallas y colecciones según el clima.</div>
<div class="key">Antes de entrar en un país, mide la distancia CAGE y decide conscientemente qué vas a adaptar, qué vas a estandarizar y qué diferencias vas a aprovechar.</div>`,
  caso: {
    titulo: 'Clínicas Dentales Sonríe: ¿México o Alemania?',
    situacion: `<p>Una cadena de clínicas dentales con 150 centros en España quiere internacionalizarse. Opciones: México (mercado grande, idioma común, clase media creciente, más inseguridad jurídica) o Alemania (renta alta, regulación sanitaria muy exigente, idioma distinto y competencia consolidada).</p>`,
    dilema: `<p>El consejo prefiere Alemania por su seguridad y su poder adquisitivo. El equipo de expansión prefiere México por la menor distancia cultural y la posibilidad de crecer rápido.</p>`,
    pregunta: '¿Qué mercado elegirías tú como director general? Usa el marco CAGE.'
  },
  ex: [
    { type: 'match', q: 'Clasifica cada factor de distancia en el marco CAGE.',
      pairs: [['Diferencia de idioma', 'Cultural'], ['Ausencia de acuerdo comercial', 'Administrativa'], ['Ocho husos horarios de diferencia', 'Geográfica'], ['Renta per cápita muy diferente', 'Económica']],
      explain: 'Cada dimensión afecta de forma distinta según el sector: el idioma pesa mucho en servicios, la geografía en productos pesados.' },
    { type: 'mcq', q: '¿Qué estrategia de Bartlett y Ghoshal combina eficiencia global, adaptación local y aprendizaje en red?',
      options: ['Global', 'Multidoméstica', 'Internacional', 'Transnacional'],
      answer: 3,
      explain: 'La transnacional es la más ambiciosa y compleja de gestionar: requiere estructuras matriciales y una cultura de colaboración entre filiales.' },
    { type: 'tf', q: 'El fracaso de Walmart en Alemania se explica en parte por trasladar prácticas estadounidenses sin adaptarlas a la cultura y la regulación locales.', answer: true,
      explain: 'Walmart subestimó la distancia cultural y administrativa, y la fuerza de los discounters locales.' },
    { type: 'match', q: 'Empareja cada elemento de la estrategia AAA con su lógica.',
      pairs: [['Adaptación', 'Ajustarse a las diferencias locales'], ['Agregación', 'Aprovechar similitudes para ganar escala'], ['Arbitraje', 'Explotar las diferencias entre países']],
      explain: 'Las empresas combinan las tres, pero normalmente una domina su modelo internacional.' },
    { type: 'mcq', q: '¿Por qué tantas empresas españolas eligieron Latinoamérica como primer gran destino internacional?',
      options: ['Por su menor tamaño de mercado', 'Por la menor distancia cultural y administrativa', 'Por la cercanía geográfica', 'Por la ausencia de competencia'],
      answer: 1,
      explain: 'El idioma, los lazos históricos y la familiaridad institucional reducen la distancia CAGE pese a la lejanía geográfica.' },
    { type: 'open', q: 'Para Clínicas Dentales Sonríe, analiza la distancia CAGE de México y Alemania y escribe tu recomendación.',
      guide: 'evaluación de cada dimensión para un servicio sanitario, tamaño y rentabilidad del mercado, riesgos regulatorios y de seguridad, modo de entrada (orgánico, franquicia, adquisición) y aprendizaje para futuros países.' }
  ],
  resumen: [
    'La distancia sigue importando: el marco CAGE mide la distancia cultural, administrativa, geográfica y económica.',
    'Las empresas equilibran integración global y adaptación local (global, multidoméstica, internacional, transnacional).',
    'La estrategia AAA combina adaptación, agregación y arbitraje; Walmart en Alemania enseña el coste de ignorar la distancia.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 15,
  concept: `
<p>Una estrategia brillante mal ejecutada no vale nada. Diversos estudios sugieren que una gran parte del valor previsto en los planes estratégicos nunca se materializa por fallos de ejecución: objetivos ambiguos, recursos mal asignados y falta de seguimiento.</p>
<h3>Estrategia deliberada y emergente</h3>
<p>Henry Mintzberg distinguió la estrategia <strong>deliberada</strong> (planificada) de la <strong>emergente</strong> (patrones que surgen de la acción y el aprendizaje). La estrategia realizada combina ambas. Joseph Bower añadió una idea poderosa: la estrategia real es la que reciben los recursos; <em>la asignación de recursos es la estrategia</em>.</p>
<h3>El cuadro de mando integral</h3>
<p>Robert Kaplan y David Norton (1992) propusieron el <strong>Balanced Scorecard</strong> para traducir la estrategia en objetivos e indicadores en cuatro perspectivas, enlazadas en un <strong>mapa estratégico</strong> de causa-efecto:</p>
<ol>
<li><strong>Aprendizaje y crecimiento:</strong> personas, sistemas, cultura.</li>
<li><strong>Procesos internos:</strong> lo que debemos hacer excelentemente.</li>
<li><strong>Clientes:</strong> la propuesta de valor y su resultado (cuota, satisfacción, retención).</li>
<li><strong>Financiera:</strong> crecimiento, rentabilidad, valor.</li>
</ol>
<h3>OKR</h3>
<p>Los <strong>OKR</strong> (Objectives and Key Results), creados por Andy Grove en Intel y popularizados por John Doerr en Google, combinan un objetivo cualitativo inspirador con 3-5 resultados clave medibles. Suelen fijarse trimestralmente y se diseñan para ser ambiciosos: alcanzar alrededor de un 70 % se considera un buen resultado.</p>
<div class="example">Cuando Satya Nadella asumió la dirección de Microsoft en 2014, la estrategia “mobile first, cloud first” solo se hizo real cuando la asignación de capital, la estructura, los incentivos y la cultura se alinearon con ella: inversión masiva en centros de datos, priorización de Azure y Office 365, y abandono de la apuesta por los teléfonos tras la compra de Nokia. El consejo y el mercado vieron la estrategia en las decisiones, no en las presentaciones.</div>
<div class="key">Tres preguntas de ejecución para el director general: ¿sabe cada directivo qué tres cosas son prioritarias este año? ¿Reflejan el presupuesto y los incentivos esas prioridades? ¿Revisamos el avance cada mes y corregimos rápido?</div>`,
  caso: {
    titulo: 'Seguros Horizonte: el plan que nadie sigue',
    situacion: `<p>Una aseguradora aprobó hace dos años un plan estratégico para convertirse en líder digital del seguro de hogar. Hoy, el 80 % del presupuesto sigue destinado a la red de agentes tradicional, los incentivos comerciales premian solo el volumen de primas y el proyecto digital depende de un comité que se reúne cada trimestre.</p>`,
    dilema: `<p>Los resultados del negocio tradicional siguen siendo buenos, pero los nuevos competidores digitales crecen al 30 % anual. Reasignar recursos hacia lo digital generará conflictos con la red de agentes, que aporta casi todo el beneficio actual.</p>`,
    pregunta: '¿Qué harías tú como director general para que la estrategia se ejecute de verdad?'
  },
  ex: [
    { type: 'order', q: 'Ordena las perspectivas del mapa estratégico de Kaplan y Norton de la base (causa) a la cima (efecto).',
      items: ['Aprendizaje y crecimiento', 'Procesos internos', 'Clientes', 'Financiera'],
      explain: 'Las capacidades de las personas y sistemas permiten procesos excelentes, que generan valor para el cliente y, finalmente, resultados financieros.' },
    { type: 'match', q: 'Empareja cada autor con su aportación.',
      pairs: [['Mintzberg', 'Estrategia emergente frente a deliberada'], ['Bower', 'La asignación de recursos es la estrategia real'], ['Kaplan y Norton', 'Cuadro de mando integral y mapa estratégico'], ['Grove y Doerr', 'OKR']],
      explain: 'Todos ellos abordan el puente entre formular y ejecutar.' },
    { type: 'mcq', q: '¿Qué indica que en Seguros Horizonte la estrategia digital no se está ejecutando?',
      options: ['Que el negocio tradicional va bien', 'Que presupuesto, incentivos y gobierno siguen alineados con el modelo anterior', 'Que hay competidores digitales', 'Que el plan tiene dos años'],
      answer: 1,
      explain: 'La estrategia real se ve en la asignación de recursos y en los incentivos. Si no cambian, el plan es solo un documento.' },
    { type: 'tf', q: 'En la metodología OKR, alcanzar el 100 % de todos los resultados clave cada trimestre es la señal de que los objetivos estaban bien fijados.', answer: false,
      explain: 'Los OKR se diseñan ambiciosos; un logro sistemático del 100 % sugiere objetivos poco exigentes. En torno al 70 % se considera un buen resultado.' },
    { type: 'num', q: 'Un OKR tiene tres resultados clave con un logro del 80 %, 60 % y 70 %. ¿Cuál es la puntuación media (en %)?', answer: 70, tol: 0.1, unit: '%',
      explain: '(80 + 60 + 70) / 3 = 70 %: un resultado sólido en la lógica OKR.' },
    { type: 'open', q: 'Diseña para Seguros Horizonte un objetivo y tres resultados clave (OKR) para el próximo trimestre, y una decisión de asignación de recursos que demuestre que la estrategia va en serio.',
      guide: 'un objetivo inspirador y concreto, resultados clave medibles (clientes digitales, conversión, coste de adquisición, satisfacción), una reasignación visible de presupuesto o talento y un plan para gestionar a la red de agentes.' }
  ],
  resumen: [
    'La estrategia realizada combina lo deliberado y lo emergente; la asignación de recursos es la estrategia real (Bower).',
    'El cuadro de mando integral conecta aprendizaje, procesos, clientes y finanzas en un mapa de causa-efecto.',
    'Los OKR traducen prioridades en resultados medibles trimestrales; la ejecución exige alinear presupuesto, incentivos y seguimiento.'
  ]
}

]);
