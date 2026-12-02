/* =========================================================
   MÓDULO 4 — Marketing estratégico y gestión de clientes
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(4, [

/* ---------- 1 ---------- */
{
  minutes: 12,
  concept: `
<p>Peter Drucker escribió que el propósito de una empresa es <strong>crear un cliente</strong> y que, por eso, tiene dos funciones básicas: el marketing y la innovación. El marketing no es publicidad ni ventas: es la disciplina que decide <strong>qué valor crear, para quién y cómo capturarlo</strong>.</p>
<h3>La miopía del marketing</h3>
<p>En 1960 Theodore Levitt publicó en <em>Harvard Business Review</em> “Marketing Myopia”. Su ejemplo: los ferrocarriles estadounidenses no decayeron porque bajara la demanda de transporte, sino porque se creían en el negocio del ferrocarril y no en el del <strong>transporte</strong>. Dejaron que coches, camiones y aviones se llevaran a sus clientes. Una empresa orientada al producto pregunta “¿cómo vendemos lo que hacemos?”; una orientada al mercado pregunta “¿qué necesita el cliente y cómo lo resolvemos mejor que nadie?”.</p>
<h3>De las 4P a la estrategia</h3>
<p>El marketing mix de McCarthy (1960) —<strong>producto, precio, distribución (place) y promoción</strong>— sigue siendo útil para ordenar decisiones tácticas. Pero las decisiones estratégicas van antes:</p>
<ol>
<li><strong>Análisis:</strong> clientes, competidores, capacidades propias y contexto.</li>
<li><strong>Segmentación, selección del público objetivo y posicionamiento (STP).</strong></li>
<li><strong>Marketing mix</strong> coherente con ese posicionamiento.</li>
<li><strong>Medición</strong> del valor creado y capturado.</li>
</ol>
<h3>Cuota de mercado</h3>
<p>Una métrica básica: la <strong>cuota de mercado</strong> (ventas propias / ventas del mercado) y la <strong>cuota relativa</strong> (cuota propia / cuota del líder o del principal rival). Con ventas de 120 en un mercado de 800, la cuota es del 15 %; si el líder vende 240, la cuota relativa es 0,5.</p>
<div class="example">Netflix nació alquilando DVD por correo, pero se definió como un negocio de <strong>entretenimiento a demanda</strong>, no de DVD. Eso le permitió canibalizar su propio negocio con el streaming en 2007 y después con la producción propia. Blockbuster, que se veía como una cadena de tiendas de alquiler, quebró en 2010.</div>
<div class="key">La pregunta de Levitt sigue vigente para cualquier director general: ¿en qué negocio estamos realmente, visto desde el cliente?</div>`,
  caso: {
    titulo: 'Papelera del Norte: ¿vendemos papel?',
    situacion: `<p>Un fabricante de papel de impresión ve caer su mercado un 5 % al año por la digitalización. Su comité de dirección está formado por ingenieros y su estrategia comercial consiste en bajar precios para mantener volumen frente a los competidores asiáticos.</p>`,
    dilema: `<p>Un análisis de clientes revela que muchos de ellos (editoriales, distribuidores, comercio electrónico) tienen necesidades crecientes de embalaje sostenible. Entrar en ese negocio exige nuevas capacidades comerciales y de diseño y reorientar parte de las inversiones industriales.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿En qué negocio debería estar la empresa?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué tesis defendió Levitt en “Marketing Myopia”?',
      options: ['Que la publicidad es la clave del éxito', 'Que las empresas fracasan cuando definen su negocio por el producto y no por la necesidad del cliente', 'Que el precio es la variable más importante', 'Que los ferrocarriles eran un mal negocio'],
      answer: 1,
      explain: 'Los ferrocarriles se veían en el negocio del tren, no en el del transporte, y perdieron frente a nuevas formas de satisfacer la misma necesidad.' },
    { type: 'tf', q: 'El marketing es, esencialmente, la función de publicidad y promoción de la empresa.', answer: false,
      explain: 'La promoción es solo una de las 4P. El marketing estratégico decide qué valor crear, para qué clientes y cómo capturarlo.' },
    { type: 'match', q: 'Empareja cada P del marketing mix con una decisión típica.',
      pairs: [['Producto', 'Qué gama y funcionalidades ofrecer'], ['Precio', 'Cuánto cobrar y con qué descuentos'], ['Distribución', 'A través de qué canales llegar al cliente'], ['Promoción', 'Cómo y dónde comunicar']],
      explain: 'Las 4P son las palancas tácticas que deben responder a un posicionamiento previo.' },
    { type: 'num', q: 'Tu empresa vende 120 millones en un mercado de 800 millones. ¿Cuál es tu cuota de mercado (en %)?', answer: 15, tol: 0.05, unit: '%',
      explain: '120 / 800 = 15 %.' },
    { type: 'num', q: 'Si el líder del mercado vende 240 millones, ¿cuál es tu cuota de mercado relativa?', answer: 0.5, tol: 0.01,
      explain: 'Cuota relativa = 15 % / 30 % = 0,5. Vendes la mitad que el líder.' },
    { type: 'order', q: 'Ordena la secuencia lógica del marketing estratégico.',
      items: ['Analizar clientes, competidores y capacidades', 'Segmentar el mercado', 'Elegir el público objetivo', 'Definir el posicionamiento', 'Diseñar el marketing mix', 'Medir resultados'],
      explain: 'Las decisiones tácticas (mix) deben derivarse de las estratégicas (STP), no al revés.' },
    { type: 'open', q: 'Define el negocio de tu empresa (o de una que conozcas) en términos de la necesidad del cliente, no del producto. ¿Qué amenazas y oportunidades aparecen con esa definición?',
      guide: 'una definición desde la necesidad (ni tan estrecha que ciegue ni tan amplia que no oriente), sustitutos que antes no se consideraban competidores y oportunidades adyacentes.' }
  ],
  resumen: [
    'El marketing decide qué valor crear, para quién y cómo capturarlo; no es solo publicidad.',
    'La miopía del marketing consiste en definir el negocio por el producto y no por la necesidad del cliente.',
    'Primero análisis y STP; después las 4P; y siempre medición.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 13,
  concept: `
<p>Para diseñar una propuesta de valor hay que entender cómo deciden realmente los compradores. El modelo clásico describe cinco etapas: <strong>reconocimiento de la necesidad, búsqueda de información, evaluación de alternativas, decisión de compra y comportamiento postcompra</strong>.</p>
<h3>El comprador no es tan racional</h3>
<p>Daniel Kahneman (Nobel 2002) distingue el <strong>Sistema 1</strong> (rápido, intuitivo, automático) del <strong>Sistema 2</strong> (lento, deliberado). La mayoría de las compras cotidianas se deciden con el Sistema 1, apoyadas en atajos mentales:</p>
<ul>
<li><strong>Anclaje:</strong> el primer precio visto condiciona la valoración de los siguientes.</li>
<li><strong>Prueba social:</strong> lo que hacen otros (valoraciones, “el más vendido”).</li>
<li><strong>Aversión a la pérdida:</strong> perder duele aproximadamente el doble de lo que alegra ganar lo mismo.</li>
<li><strong>Efecto por defecto:</strong> la opción preseleccionada se elige con mucha más frecuencia.</li>
</ul>
<div class="example">Johnson y Goldstein (2003) compararon la donación de órganos en países europeos. Donde había que <em>apuntarse</em> (Alemania), consentía alrededor del 12 % de la población; donde había que <em>borrarse</em> (Austria), casi el 100 %. La preferencia de fondo era parecida; lo que cambiaba era la opción por defecto. Las empresas usan el mismo principio en renovaciones automáticas, configuraciones recomendadas o seguros añadidos al carrito, con un límite ético y legal claro: no explotar al cliente con “patrones oscuros”.</div>
<h3>El comprador B2B: el centro de compras</h3>
<p>En la empresa, la compra la decide un grupo (Webster y Wind, 1972): el <strong>iniciador</strong> detecta la necesidad, el <strong>usuario</strong> utilizará el producto, el <strong>influenciador</strong> aporta criterio técnico, el <strong>decisor</strong> aprueba, el <strong>comprador</strong> negocia y el <strong>guardián</strong> (gatekeeper) controla el acceso a la información. Vender bien exige identificar a cada uno y sus criterios.</p>
<h3>El embudo</h3>
<p>Cada etapa filtra clientes. Con 10.000 visitas a una tienda online, un 4 % que añade al carrito y un 50 % que completa el pago, se obtienen 200 compras. Mejorar el paso más débil suele ser la palanca más rentable.</p>
<div class="key">Diseñar para el comportamiento real del cliente —no para el cliente ideal racional— multiplica la eficacia del marketing. Hacerlo con transparencia mantiene la confianza.</div>`,
  caso: {
    titulo: 'Seguros Clara: la renovación automática',
    situacion: `<p>Una aseguradora online descubre que el 80 % de sus clientes renueva automáticamente cada año. El equipo de pricing propone subir un 12 % la prima en la renovación a los clientes que nunca comparan, manteniendo precios bajos para captar clientes nuevos.</p>`,
    dilema: `<p>La medida elevaría el beneficio a corto plazo, pero es justamente la práctica (“price walking”) que el regulador británico prohibió en 2022 en seguros de hogar y automóvil. En España no está prohibida expresamente, pero la confianza de los clientes podría verse dañada si se percibe como abusiva.</p>`,
    pregunta: '¿Qué harías tú como director general con la política de renovaciones?'
  },
  ex: [
    { type: 'order', q: 'Ordena las etapas del proceso de decisión de compra.',
      items: ['Reconocimiento de la necesidad', 'Búsqueda de información', 'Evaluación de alternativas', 'Decisión de compra', 'Comportamiento postcompra'],
      explain: 'El marketing puede intervenir en cada etapa; la postcompra determina la repetición y la recomendación.' },
    { type: 'match', q: 'Empareja cada rol del centro de compras B2B con su función.',
      pairs: [['Usuario', 'Utilizará el producto'], ['Influenciador', 'Aporta criterio técnico'], ['Decisor', 'Aprueba la compra'], ['Comprador', 'Negocia las condiciones'], ['Guardián', 'Controla el acceso a la información']],
      explain: 'En B2B no se vende a una persona sino a un grupo con intereses distintos.' },
    { type: 'mcq', q: '¿Qué sesgo explica las diferencias de donación de órganos entre Alemania y Austria?',
      options: ['El anclaje', 'El efecto por defecto', 'La prueba social', 'La aversión a la pérdida'],
      answer: 1,
      explain: 'La opción preseleccionada (consentir o no consentir salvo que se indique lo contrario) cambió radicalmente las tasas.' },
    { type: 'num', q: 'Una tienda online recibe 10.000 visitas; el 4 % añade un producto al carrito y el 50 % de ellos completa el pago. ¿Cuántas compras se producen?', answer: 200, tol: 0,
      explain: '10.000 × 4 % = 400 carritos; 400 × 50 % = 200 compras.' },
    { type: 'tf', q: 'Según la investigación de Kahneman y Tversky, una pérdida suele pesar psicológicamente más que una ganancia del mismo importe.', answer: true,
      explain: 'Es la aversión a la pérdida: en sus estudios, las pérdidas pesan aproximadamente el doble. Por eso “evita perder 50 €” convence más que “ahorra 50 €”.' },
    { type: 'mcq', q: 'Si en la tienda anterior el pago se completa en el 50 % de los carritos y el sector logra un 70 %, ¿cuántas compras más se obtendrían con las mismas visitas igualando al sector?',
      options: ['20', '80', '140', '280'],
      answer: 1,
      explain: '400 carritos × 70 % = 280 compras, frente a 200: 80 compras más sin gastar más en atraer tráfico.' },
    { type: 'open', q: '¿Dónde podría tu empresa ayudar mejor al cliente a decidir usando lo que sabemos del comportamiento real (opciones por defecto, simplificación, prueba social)? ¿Dónde pondrías el límite ético?',
      guide: 'aplicaciones que beneficien al cliente (simplificar, recomendar bien), transparencia, facilidad para darse de baja y rechazo de patrones oscuros que exploten sesgos contra su interés.' }
  ],
  resumen: [
    'La decisión de compra recorre cinco etapas, pero se apoya en atajos mentales del Sistema 1.',
    'Anclaje, prueba social, aversión a la pérdida y efecto por defecto influyen mucho; úsalos con ética.',
    'En B2B decide un centro de compras: identifica a usuario, influenciador, decisor, comprador y guardián.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 14,
  concept: `
<p>La investigación de mercados reduce la incertidumbre antes de decidir. Su primera regla: <strong>empezar por la decisión</strong>, no por el cuestionario. ¿Qué haremos de forma distinta según el resultado?</p>
<h3>Tres tipos de investigación</h3>
<ul>
<li><strong>Exploratoria (cualitativa):</strong> entrevistas en profundidad, grupos de discusión, etnografía (observar al cliente en su contexto). Sirve para descubrir necesidades y generar hipótesis. No es estadísticamente representativa.</li>
<li><strong>Descriptiva (cuantitativa):</strong> encuestas y paneles para medir tamaños, frecuencias y preferencias.</li>
<li><strong>Causal:</strong> experimentos y tests A/B para saber si una acción <em>causa</em> un resultado.</li>
</ul>
<h3>Tamaño muestral y margen de error</h3>
<div class="formula">n = z² × p × (1 − p) / e²</div>
<p>Para un margen de error de ±3 puntos con un 95 % de confianza (z = 1,96) y p = 0,5 (el caso más exigente): n = 1,96² × 0,25 / 0,03² ≈ <strong>1.067</strong> entrevistas. Con 400 entrevistas el margen es de ±4,9 puntos. Atención: el tamaño de la muestra no corrige un mal diseño (preguntas sesgadas, muestra no representativa).</p>
<h3>Lo que la gente dice y lo que hace</h3>
<p>Existe una brecha entre intención declarada y comportamiento real (<em>say-do gap</em>). Muchos consumidores dicen que pagarán más por productos sostenibles y luego no lo hacen. Por eso los datos de comportamiento (ventas, uso, experimentos) suelen ser más fiables que las declaraciones.</p>
<div class="example">En 1985 Coca-Cola sustituyó su fórmula por la “New Coke” tras unas 200.000 pruebas de sabor en las que la nueva bebida ganaba a la original y a Pepsi. La investigación medía el sabor en un sorbo, pero no el vínculo emocional con la marca. Las protestas fueron masivas y, 79 días después, la compañía recuperó la fórmula clásica como “Coca-Cola Classic”. La investigación respondió con precisión a la pregunta equivocada.</div>
<div class="key">Antes de encargar un estudio, escribe qué decisión tomarás con cada posible resultado. Si la decisión no cambia, no necesitas el estudio.</div>`,
  caso: {
    titulo: 'Zumos Verde: la encuesta perfecta',
    situacion: `<p>Una empresa de bebidas planea lanzar un zumo prensado en frío un 40 % más caro que su gama actual. Una encuesta a 1.500 personas muestra que el 62 % “probablemente o seguro lo compraría”. El equipo de marketing quiere lanzarlo a nivel nacional con una inversión de 8 millones.</p>`,
    dilema: `<p>El director financiero desconfía de la intención declarada. Un test de mercado en dos ciudades costaría 600.000 euros y retrasaría el lanzamiento seis meses; un competidor podría adelantarse.</p>`,
    pregunta: '¿Qué harías tú como director general antes de invertir los 8 millones?'
  },
  ex: [
    { type: 'num', q: '¿Cuántas entrevistas necesitas para un margen de error de ±3 puntos con un 95 % de confianza (z = 1,96) y p = 0,5?', answer: 1067, tol: 3,
      explain: 'n = 1,96² × 0,5 × 0,5 / 0,03² = 0,9604 / 0,0009 ≈ 1.067.' },
    { type: 'num', q: 'Con 400 entrevistas (p = 0,5; 95 % de confianza), ¿cuál es el margen de error en puntos porcentuales?', answer: 4.9, tol: 0.05, unit: 'pp',
      explain: 'e = 1,96 × √(0,25 / 400) = 1,96 × 0,025 = 0,049 → ±4,9 puntos.' },
    { type: 'match', q: 'Empareja cada método con su utilidad principal.',
      pairs: [['Etnografía', 'Descubrir necesidades observando al cliente en su contexto'], ['Encuesta representativa', 'Medir tamaños y preferencias'], ['Test A/B', 'Establecer causalidad entre una acción y un resultado'], ['Entrevista en profundidad', 'Entender motivaciones individuales']],
      explain: 'Cada método responde a un tipo de pregunta: descubrir, medir o demostrar causalidad.' },
    { type: 'tf', q: 'Los grupos de discusión (focus groups) proporcionan resultados estadísticamente representativos del mercado.', answer: false,
      explain: 'Con 6-10 participantes por grupo sirven para explorar y generar hipótesis, no para medir. Además, están expuestos a la influencia del grupo.' },
    { type: 'mcq', q: '¿Cuál fue el principal error de la investigación previa a la New Coke?',
      options: ['La muestra era demasiado pequeña', 'Midió con precisión el sabor, pero no el vínculo emocional con la marca', 'No se hicieron pruebas de sabor', 'Se preguntó solo a empleados'],
      answer: 1,
      explain: 'Con unas 200.000 pruebas, la muestra era enorme. El problema fue la pregunta: lo que estaba en juego era la identidad de la marca, no el sabor.' },
    { type: 'mcq', q: 'En el caso de Zumos Verde, ¿por qué conviene desconfiar del 62 % de intención de compra?',
      options: ['Porque la muestra es pequeña', 'Por la brecha entre lo que la gente declara y lo que realmente compra a un precio un 40 % superior', 'Porque los zumos no se venden por encuesta', 'Porque el margen de error es del 20 %'],
      answer: 1,
      explain: 'La intención declarada suele sobrestimar la compra real, sobre todo con precios altos. Los tests de comportamiento son más fiables.' },
    { type: 'open', q: 'Diseña una alternativa más barata y rápida que el test de mercado completo para validar el zumo de Zumos Verde.',
      guide: 'tests de comportamiento con dinero real (venta piloto en pocas tiendas o en online, preventa, test de precio), métricas de repetición y no solo de prueba, y criterios de decisión fijados de antemano.' }
  ],
  resumen: [
    'Empieza por la decisión: la investigación solo vale si puede cambiar lo que harás.',
    'Cualitativa para descubrir, cuantitativa para medir, experimentos para demostrar causalidad; n = z²·p·(1 − p)/e².',
    'Desconfía de la intención declarada: el comportamiento real y los experimentos son más fiables (New Coke).'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 13,
  concept: `
<p>Ninguna empresa puede servir bien a todos los clientes. La <strong>segmentación</strong> divide el mercado en grupos con necesidades o comportamientos similares; el <strong>targeting</strong> elige a cuáles servir.</p>
<h3>Criterios de segmentación</h3>
<ul>
<li><strong>Geográficos:</strong> país, región, tamaño de ciudad, clima.</li>
<li><strong>Demográficos:</strong> edad, renta, tamaño del hogar, profesión. En B2B: sector, tamaño de empresa (firmográficos).</li>
<li><strong>Psicográficos:</strong> valores, estilo de vida, personalidad.</li>
<li><strong>Conductuales:</strong> frecuencia de uso, lealtad, momento de compra, sensibilidad al precio.</li>
<li><strong>Por necesidades o beneficios buscados:</strong> a menudo el más útil estratégicamente.</li>
</ul>
<h3>¿Qué es un buen segmento?</h3>
<p>Según Kotler, debe ser <strong>medible</strong>, <strong>sustancial</strong> (suficientemente grande y rentable), <strong>accesible</strong> (se puede llegar a él), <strong>diferenciable</strong> (responde de forma distinta) y <strong>accionable</strong> (se pueden diseñar programas para él).</p>
<h3>Elegir dónde competir</h3>
<p>La selección cruza dos ejes: el <strong>atractivo del segmento</strong> (tamaño, crecimiento, rentabilidad, intensidad competitiva) y la <strong>capacidad de la empresa</strong> para ganar en él. Un cálculo rápido de tamaño: 2 millones de hogares × 30 % que encajan en el perfil × 200 € de gasto anual = <strong>120 millones de euros</strong> de mercado potencial.</p>
<div class="example">Marriott gestiona más de treinta marcas hoteleras, cada una dirigida a un segmento distinto: desde Ritz-Carlton y St. Regis (lujo) hasta Courtyard (viajero de negocios) o Moxy (viajero joven con presupuesto ajustado). La segmentación permite diseñar experiencias, precios y ubicaciones diferentes sin confundir al cliente.</div>
<div class="key">La segmentación más útil no es la más sofisticada, sino la que permite tomar decisiones distintas para cada grupo. Si todos los segmentos reciben la misma oferta, no has segmentado.</div>`,
  caso: {
    titulo: 'Bancoseguro: un banco para los jóvenes',
    situacion: `<p>Un banco tradicional pierde clientes de entre 18 y 30 años frente a neobancos y fintechs. El equipo de marketing propone segmentar por edad y lanzar una “cuenta joven” con descuentos en conciertos.</p>`,
    dilema: `<p>Un análisis de datos muestra que, dentro de ese grupo, hay perfiles muy distintos: estudiantes con ingresos bajos, jóvenes profesionales que quieren invertir y autónomos que necesitan herramientas de facturación. Atender a los tres exige productos diferentes y más inversión.</p>`,
    pregunta: '¿Qué segmentos elegirías tú como director general y por qué?'
  },
  ex: [
    { type: 'num', q: 'Hay 2 millones de hogares en el mercado, el 30 % encaja en tu perfil objetivo y gastan 200 € al año en la categoría. ¿Cuál es el tamaño del mercado potencial (en millones de €)?', answer: 120, tol: 0, unit: 'M€',
      explain: '2.000.000 × 30 % × 200 € = 120 millones de euros.' },
    { type: 'match', q: 'Clasifica cada criterio de segmentación.',
      pairs: [['Frecuencia de uso del producto', 'Conductual'], ['Estilo de vida y valores', 'Psicográfico'], ['Edad y renta', 'Demográfico'], ['Región y clima', 'Geográfico'], ['Beneficio principal buscado', 'Por necesidades']],
      explain: 'Los criterios conductuales y por necesidades suelen ser los más útiles para diseñar ofertas.' },
    { type: 'mcq', q: '¿Qué significa que un segmento sea “accionable”?',
      options: ['Que es muy grande', 'Que la empresa puede diseñar programas de marketing específicos y eficaces para él', 'Que cotiza en bolsa', 'Que crece rápido'],
      answer: 1,
      explain: 'Un segmento interesante pero que no puede servirse de forma diferenciada no aporta valor práctico.' },
    { type: 'tf', q: 'La segmentación demográfica es siempre la más eficaz porque los datos son fáciles de obtener.', answer: false,
      explain: 'Es fácil de medir, pero personas de la misma edad o renta pueden tener necesidades muy distintas, como muestra el caso de Bancoseguro.' },
    { type: 'order', q: 'Ordena el proceso STP.',
      items: ['Identificar criterios y segmentar el mercado', 'Evaluar el atractivo de cada segmento', 'Seleccionar los segmentos objetivo', 'Definir el posicionamiento en cada segmento'],
      explain: 'Segmentación, targeting y posicionamiento: la base de toda estrategia de marketing.' },
    { type: 'mcq', q: '¿Qué dos ejes se cruzan habitualmente para seleccionar segmentos objetivo?',
      options: ['Precio y coste', 'Atractivo del segmento y capacidad de la empresa para ganar en él', 'Edad y renta', 'Cuota de mercado y crecimiento del PIB'],
      answer: 1,
      explain: 'Un segmento muy atractivo en el que no puedes ganar es una trampa; uno pequeño donde eres imbatible puede ser una gran base.' },
    { type: 'open', q: 'Propón una segmentación por necesidades para los clientes de tu empresa. ¿Qué segmento priorizarías y qué harías distinto para él?',
      guide: 'segmentos definidos por necesidades o comportamientos, criterios de Kotler, tamaño y rentabilidad estimados, ajuste con las capacidades propias y diferencias concretas en la oferta.' }
  ],
  resumen: [
    'Segmenta por criterios geográficos, demográficos, psicográficos, conductuales o por necesidades; estos últimos suelen ser los más útiles.',
    'Un buen segmento es medible, sustancial, accesible, diferenciable y accionable.',
    'Elige segmentos cruzando su atractivo con tu capacidad para ganar en ellos.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 13,
  concept: `
<p>El <strong>posicionamiento</strong> es el lugar que una marca ocupa en la mente del cliente frente a sus alternativas. Al Ries y Jack Trout popularizaron el concepto en los años setenta: la batalla del marketing no se libra en el producto, sino en la percepción.</p>
<h3>La declaración de posicionamiento</h3>
<div class="formula">Para [público objetivo] que [necesidad], [marca] es [marco de referencia] que [punto de diferencia], porque [razón para creer].</div>
<p>Ejemplo: “Para familias que valoran la seguridad por encima de todo, Volvo es la marca de automóviles que ofrece la máxima protección, porque lleva décadas innovando en seguridad (fue pionera en ofrecer de serie el cinturón de tres puntos en 1959)”.</p>
<h3>Puntos de paridad y de diferencia</h3>
<p>Kevin Lane Keller distingue:</p>
<ul>
<li><strong>Puntos de paridad (POP):</strong> lo que hay que tener para ser considerado dentro de la categoría (un banco debe ser seguro; un coche, fiable).</li>
<li><strong>Puntos de diferencia (POD):</strong> atributos que los clientes asocian fuertemente con la marca, valoran y creen que los competidores no igualan.</li>
</ul>
<h3>Mapas perceptuales</h3>
<p>Representan las marcas en dos dimensiones relevantes para el cliente (por ejemplo, precio y calidad percibida, o tradición y modernidad) y ayudan a detectar huecos y posiciones saturadas.</p>
<div class="example">En 1962 Avis, segunda en alquiler de coches tras Hertz, lanzó con la agencia DDB la campaña “We try harder”: convirtió su segunda posición en una razón para creer en un mejor servicio. Es uno de los ejemplos clásicos de posicionamiento: no negó la realidad, la reinterpretó a su favor.</div>
<div class="key">Un posicionamiento fuerte es simple, relevante para el cliente, diferente de los rivales y creíble a partir de lo que la empresa realmente hace. Si no lo puede explicar un vendedor en una frase, no está claro.</div>`,
  caso: {
    titulo: 'Hotel Sierra Alta: ni lujo ni barato',
    situacion: `<p>Un hotel de montaña de 80 habitaciones compite con dos hoteles de lujo y varios alojamientos económicos. Su comunicación dice “calidad, servicio y naturaleza”, lo mismo que todos los demás. La ocupación cae y las valoraciones online lo describen como “correcto”.</p>`,
    dilema: `<p>Puedes reposicionarlo como hotel para familias con niños pequeños (actividades, habitaciones familiares), como hotel para teletrabajo y estancias largas (conectividad, espacios de trabajo, tarifas mensuales) o como destino gastronómico apoyado en su chef.</p>`,
    pregunta: '¿Qué posicionamiento elegirías tú como director general? Escribe su declaración.'
  },
  ex: [
    { type: 'order', q: 'Ordena los elementos de una declaración de posicionamiento.',
      items: ['Público objetivo', 'Necesidad', 'Marco de referencia (categoría)', 'Punto de diferencia', 'Razón para creer'],
      explain: 'Para [quién] que [necesita qué], [marca] es [qué] que [en qué se diferencia], porque [por qué creerlo].' },
    { type: 'mcq', q: '¿Qué es un punto de paridad según Keller?',
      options: ['Un atributo exclusivo de la marca', 'Un atributo necesario para ser considerado en la categoría', 'El precio igual al de la competencia', 'Un error de posicionamiento'],
      answer: 1,
      explain: 'Los puntos de paridad son condiciones de entrada; la diferenciación viene de los puntos de diferencia.' },
    { type: 'tf', q: 'Un buen posicionamiento debe apoyarse en lo que la empresa realmente hace, no solo en la comunicación.', answer: true,
      explain: 'La razón para creer se basa en capacidades y actividades reales. Un posicionamiento sin respaldo se desmorona con la experiencia del cliente.' },
    { type: 'match', q: 'Empareja cada marca con su posicionamiento clásico.',
      pairs: [['Volvo', 'Seguridad'], ['Avis', '“Nos esforzamos más” por ser la número dos'], ['IKEA', 'Diseño accesible para la mayoría'], ['Ryanair', 'El precio más bajo para volar']],
      explain: 'Las marcas fuertes poseen una idea simple y diferencial en la mente del cliente.' },
    { type: 'num', q: 'Un nuevo atributo cuesta 12 € por unidad y los clientes del segmento objetivo lo valoran en 30 €. Si fijas una prima de precio de 20 €, ¿cuánto margen adicional ganas por unidad?', answer: 8, tol: 0, unit: '€',
      explain: '20 € de prima − 12 € de coste = 8 €. Además, el cliente percibe 10 € de valor a su favor (30 − 20), lo que refuerza la elección.' },
    { type: 'mcq', q: 'En el caso de Hotel Sierra Alta, ¿cuál es el principal problema de su comunicación actual?',
      options: ['Que es demasiado cara', 'Que solo transmite puntos de paridad que comparte con todos sus rivales', 'Que no menciona la naturaleza', 'Que usa redes sociales'],
      answer: 1,
      explain: '“Calidad, servicio y naturaleza” son requisitos de la categoría, no diferencias. El hotel no ocupa ningún lugar distintivo en la mente del cliente.' },
    { type: 'open', q: 'Escribe la declaración de posicionamiento de tu empresa o producto con la estructura de la lección. ¿Es realmente diferente de la de tu principal competidor?',
      guide: 'público concreto, necesidad relevante, categoría clara, un punto de diferencia valorado y defendible y una razón para creer basada en capacidades reales.' }
  ],
  resumen: [
    'El posicionamiento es el lugar que ocupa la marca en la mente del cliente frente a sus alternativas.',
    'Usa la declaración: público, necesidad, categoría, punto de diferencia y razón para creer.',
    'Cumple los puntos de paridad y gana con puntos de diferencia valorados y creíbles (Volvo, Avis).'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 12,
  concept: `
<p>Theodore Levitt decía a sus alumnos: “la gente no quiere comprar una broca de un cuarto de pulgada; quiere un agujero de un cuarto de pulgada”. Clayton Christensen desarrolló esta idea en la teoría de los <strong>trabajos por hacer</strong> (<em>jobs to be done</em>, JTBD), expuesta en <em>Competing Against Luck</em> (2016).</p>
<h3>La idea central</h3>
<p>Los clientes no compran productos: los <strong>“contratan”</strong> para que les hagan un trabajo en una circunstancia concreta, y los “despiden” cuando encuentran algo que lo hace mejor. La unidad de análisis no es el cliente ni el producto, sino el <strong>trabajo en su contexto</strong>.</p>
<h3>Las tres dimensiones del trabajo</h3>
<ul>
<li><strong>Funcional:</strong> la tarea práctica (llegar al trabajo, limpiar la casa).</li>
<li><strong>Emocional:</strong> cómo quiere sentirse el cliente (tranquilo, competente).</li>
<li><strong>Social:</strong> cómo quiere ser visto por los demás.</li>
</ul>
<div class="example">Una cadena de comida rápida quería vender más batidos. Mejorar sabor y textura según las encuestas no funcionó. El equipo de Christensen observó que casi la mitad de los batidos se vendían antes de las 8:30 a conductores solos. ¿Para qué trabajo los contrataban? Para hacer entretenido un trayecto largo y aguantar sin hambre hasta media mañana. Sus competidores no eran otros batidos, sino los plátanos, las barritas o los bollos. Un batido más espeso, que durara todo el trayecto y fuera fácil de comprar rápido, respondía mejor a ese trabajo.</div>
<h3>Cómo descubrir el trabajo</h3>
<p>Las entrevistas JTBD reconstruyen el momento real de la compra (“¿qué estaba pasando cuando decidiste buscar una solución?”), las alternativas consideradas y las ansiedades y hábitos que frenaban el cambio. También se estudia la <strong>no compra</strong>: quienes tienen el trabajo pero no contratan ninguna solución.</p>
<div class="key">Pregunta clave para cualquier producto: ¿qué trabajo nos contratan los clientes y contra qué alternativas —incluidas las que no son de nuestra categoría— competimos realmente?</div>`,
  caso: {
    titulo: 'Gimnasios Activa: ¿qué contratan los socios?',
    situacion: `<p>Una cadena de gimnasios pierde al 45 % de sus socios en los primeros seis meses. Las encuestas de salida mencionan “falta de tiempo”. La dirección planea renovar máquinas y bajar cuotas.</p>`,
    dilema: `<p>Entrevistas en profundidad sugieren que muchos socios se apuntaron para “sentirse con energía y bien consigo mismos” y que abandonan cuando no ven progreso ni se sienten acompañados. Competir en ese trabajo exige entrenadores, seguimiento y comunidad, más caros que las máquinas.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué trabajo deberían resolver los gimnasios?'
  },
  ex: [
    { type: 'mcq', q: 'En el ejemplo de los batidos, ¿contra qué competía realmente el batido de la mañana?',
      options: ['Contra los batidos de otras cadenas', 'Contra plátanos, barritas o bollos que se contratan para el mismo trabajo en el trayecto', 'Contra los refrescos', 'Contra los cafés de máquina únicamente'],
      answer: 1,
      explain: 'El trabajo (entretener el trayecto y saciar) define la competencia, no la categoría de producto.' },
    { type: 'match', q: 'Empareja cada dimensión del trabajo con un ejemplo en la compra de un coche.',
      pairs: [['Funcional', 'Llevar a la familia con seguridad'], ['Emocional', 'Sentirse tranquilo al conducir'], ['Social', 'Transmitir éxito profesional']],
      explain: 'Los trabajos combinan dimensiones; a menudo la emocional y la social pesan tanto como la funcional.' },
    { type: 'tf', q: 'Según la teoría JTBD, la unidad de análisis más útil es el perfil demográfico del cliente.', answer: false,
      explain: 'La unidad de análisis es el trabajo en su circunstancia. Personas muy distintas pueden contratar lo mismo para el mismo trabajo.' },
    { type: 'mcq', q: '¿Qué pregunta es más propia de una entrevista JTBD?',
      options: ['¿Qué edad tiene usted?', '¿Qué estaba pasando en su vida cuando decidió buscar una solución?', '¿Del 1 al 10, cuánto le gusta nuestro producto?', '¿Qué precio pagaría?'],
      answer: 1,
      explain: 'JTBD reconstruye el contexto y el detonante de la decisión, las alternativas consideradas y lo que frenaba el cambio.' },
    { type: 'order', q: 'Ordena los pasos para aplicar JTBD a un producto.',
      items: ['Entrevistar a clientes que compraron recientemente', 'Reconstruir el contexto y el detonante de la compra', 'Identificar el trabajo funcional, emocional y social', 'Mapear las alternativas que compiten por ese trabajo', 'Rediseñar la oferta para hacer mejor el trabajo'],
      explain: 'Se parte de casos reales de compra y se termina en decisiones de producto y comunicación.' },
    { type: 'num', q: 'De 1.000 batidos vendidos al día, el 45 % se vende antes de las 8:30. Si un batido rediseñado para el trayecto aumenta esas ventas un 30 %, ¿cuántos batidos adicionales al día se venderían?', answer: 135, tol: 0,
      explain: '1.000 × 45 % = 450 batidos matinales; 450 × 30 % = 135 adicionales.' },
    { type: 'open', q: '¿Qué trabajo contratan los clientes cuando compran el producto principal de tu empresa? ¿Qué alternativas fuera de tu categoría compiten por ese trabajo?',
      guide: 'formular el trabajo con contexto y dimensiones funcional, emocional y social, identificar competidores no evidentes (incluida la no compra) y extraer implicaciones para producto y comunicación.' }
  ],
  resumen: [
    'Los clientes “contratan” productos para hacer un trabajo en una circunstancia concreta.',
    'El trabajo tiene dimensiones funcional, emocional y social, y define quién es la competencia real.',
    'Descúbrelo reconstruyendo el contexto real de compra, no con encuestas de satisfacción.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 13,
  concept: `
<p>Una <strong>marca</strong> es una promesa que reduce el riesgo y el esfuerzo de elegir. El <strong>brand equity</strong> (valor de marca) es el efecto diferencial que el conocimiento de la marca tiene sobre la respuesta del cliente: que pague más, compre más a menudo, perdone errores o la recomiende.</p>
<h3>El modelo de Aaker</h3>
<p>David Aaker (1991) identificó cuatro componentes: <strong>notoriedad</strong>, <strong>calidad percibida</strong>, <strong>asociaciones de marca</strong> y <strong>lealtad</strong>.</p>
<h3>La pirámide de Keller (CBBE)</h3>
<ol>
<li><strong>Prominencia:</strong> ¿quién eres? Notoriedad y facilidad de evocación.</li>
<li><strong>Desempeño e imaginería:</strong> ¿qué eres? Atributos funcionales y simbólicos.</li>
<li><strong>Juicios y sentimientos:</strong> ¿qué opino y siento de ti?</li>
<li><strong>Resonancia:</strong> ¿qué relación tengo contigo? Lealtad, comunidad, implicación activa.</li>
</ol>
<h3>Cómo se mide</h3>
<p>Mediante encuestas (notoriedad espontánea y sugerida, consideración, preferencia), comportamiento (repetición, cuota de cartera) y resultados financieros: la <strong>prima de precio</strong>. Si un producto de marca se vende a 2,40 € y la marca blanca equivalente a 1,60 €, la prima es del 50 %. Consultoras como Interbrand o Kantar BrandZ publican rankings de valor de marca; Apple ocupa el primer puesto del ranking de Interbrand desde 2013.</p>
<div class="example">Las marcas también se dañan. En 2023, tras una campaña con una influencer transgénero, Bud Light sufrió un boicot de parte de su base de clientes y una respuesta errática de la compañía que tampoco contentó a otros grupos. Sus ventas cayeron con fuerza y perdió el primer puesto de cerveza más vendida en EE. UU. frente a Modelo. La lección directiva: la coherencia entre la marca, su público y la respuesta en crisis importa tanto como la campaña.</div>
<div class="key">La marca es un activo que no aparece en el balance (salvo si se adquiere) pero que sostiene márgenes y lealtad. Se construye durante años con coherencia y se destruye en semanas con incoherencia.</div>`,
  caso: {
    titulo: 'Conservas Ría: la tentación de la marca blanca',
    situacion: `<p>Una conservera con una marca premium reconocida (prima de precio del 45 % frente a la marca blanca) recibe una oferta de una gran cadena de supermercados para fabricar su marca propia. El contrato llenaría la fábrica, que está al 65 % de capacidad.</p>`,
    dilema: `<p>Fabricar para la marca blanca mejora la rentabilidad inmediata, pero los consumidores podrían enterarse de que es “lo mismo” más barato, y la cadena ganaría poder negociador. Rechazarlo deja capacidad ociosa y la cadena podría reducir el espacio de tu marca en sus lineales.</p>`,
    pregunta: '¿Qué harías tú como director general para proteger el valor de la marca?'
  },
  ex: [
    { type: 'order', q: 'Ordena los niveles de la pirámide de Keller de la base a la cima.',
      items: ['Prominencia', 'Desempeño e imaginería', 'Juicios y sentimientos', 'Resonancia'],
      explain: 'Primero hay que ser conocido, después significar algo, generar respuestas positivas y, por último, construir una relación.' },
    { type: 'num', q: 'Un producto de marca se vende a 2,40 € y la marca blanca equivalente a 1,60 €. ¿Cuál es la prima de precio de la marca (en %)?', answer: 50, tol: 0.1, unit: '%',
      explain: '(2,40 − 1,60) / 1,60 = 50 %.' },
    { type: 'match', q: 'Empareja cada componente del modelo de Aaker con su descripción.',
      pairs: [['Notoriedad', 'Que el cliente conozca y recuerde la marca'], ['Calidad percibida', 'Juicio del cliente sobre la excelencia del producto'], ['Asociaciones', 'Ideas e imágenes vinculadas a la marca'], ['Lealtad', 'Compromiso de recompra']],
      explain: 'Los cuatro componentes se refuerzan y se traducen en primas de precio y estabilidad de ventas.' },
    { type: 'tf', q: 'Una marca creada internamente por la empresa figura en el balance por su valor de mercado.', answer: false,
      explain: 'Las marcas generadas internamente no se reconocen como activo (NIC 38). Solo aparecen en balance cuando se adquieren, por ejemplo, en una compra de empresas.' },
    { type: 'mcq', q: '¿Cuál es la lección principal del caso Bud Light (2023)?',
      options: ['Que no hay que hacer publicidad', 'Que la coherencia entre marca, público y gestión de la crisis es decisiva para el valor de marca', 'Que las marcas de cerveza no tienen valor', 'Que las ventas no dependen de la marca'],
      answer: 1,
      explain: 'La marca perdió una parte de sus clientes y su respuesta errática no recuperó a nadie. El valor de marca puede caer muy rápido.' },
    { type: 'mcq', q: '¿Qué indicador refleja mejor el nivel de “resonancia” de la pirámide de Keller?',
      options: ['Notoriedad sugerida', 'Clientes que recompran, recomiendan y participan activamente en la comunidad de la marca', 'Número de anuncios emitidos', 'Precio medio de venta'],
      answer: 1,
      explain: 'La resonancia es la cima: lealtad conductual, apego, sentido de comunidad e implicación activa.' },
    { type: 'open', q: 'En el caso de Conservas Ría, ¿aceptarías fabricar la marca blanca? Si lo haces, ¿qué condiciones pondrías para proteger tu marca?',
      guide: 'diferenciación real entre ambos productos, confidencialidad, límite de capacidad dedicada, impacto en la negociación con la cadena, coste de la capacidad ociosa y estrategia de marca a largo plazo.' }
  ],
  resumen: [
    'El valor de marca es el efecto diferencial del conocimiento de la marca en la respuesta del cliente.',
    'Aaker: notoriedad, calidad percibida, asociaciones y lealtad. Keller: prominencia → significado → respuesta → resonancia.',
    'Mídelo con encuestas, comportamiento y prima de precio; protégelo con coherencia, también en las crisis.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 14,
  concept: `
<p>Las decisiones de producto determinan qué valor ofrece la empresa y cómo evoluciona su cartera en el tiempo.</p>
<h3>Niveles de producto</h3>
<p>Un producto tiene un <strong>beneficio central</strong> (lo que el cliente busca), un <strong>producto real</strong> (características, diseño, calidad, marca) y un <strong>producto aumentado</strong> (garantías, servicio, financiación, instalación). En mercados maduros, la diferenciación se juega con frecuencia en el producto aumentado.</p>
<h3>Ciclo de vida</h3>
<p>Los productos y categorías suelen pasar por <strong>introducción</strong> (ventas bajas, costes altos), <strong>crecimiento</strong> (entrada de competidores), <strong>madurez</strong> (presión en precios, foco en eficiencia y segmentación) y <strong>declive</strong>. La estrategia de marketing cambia en cada fase.</p>
<h3>Difusión de innovaciones</h3>
<p>Everett Rogers (1962) clasificó a los adoptantes de una innovación:</p>
<table>
<tr><th>Grupo</th><th class="n">% aprox.</th></tr>
<tr><td>Innovadores</td><td class="n">2,5 %</td></tr>
<tr><td>Primeros adoptantes</td><td class="n">13,5 %</td></tr>
<tr><td>Mayoría temprana</td><td class="n">34 %</td></tr>
<tr><td>Mayoría tardía</td><td class="n">34 %</td></tr>
<tr><td>Rezagados</td><td class="n">16 %</td></tr>
</table>
<p>Geoffrey Moore (<em>Crossing the Chasm</em>, 1991) señaló que en tecnología existe un <strong>abismo</strong> entre los primeros adoptantes (visionarios que aceptan imperfecciones) y la mayoría temprana (pragmáticos que quieren soluciones completas y referencias). Muchas innovaciones mueren en ese salto.</p>
<h3>Gestión de la innovación</h3>
<p>El modelo <strong>stage-gate</strong> de Robert Cooper divide el desarrollo en fases separadas por “puertas” donde se decide continuar, modificar o abandonar, con criterios explícitos.</p>
<div class="example">Las gafas Google Glass (2013) entusiasmaron a innovadores y tecnólogos, pero no cruzaron el abismo: precio alto, utilidad poco clara y rechazo social por la privacidad. La versión para consumidores se retiró en 2015. Nespresso, en cambio, tardó años en despegar hasta que encontró su propuesta en el hogar con un sistema completo: máquinas, cápsulas, club y boutiques.</div>
<div class="key">Ante cada innovación, pregunta: ¿quiénes son los pragmáticos que deben adoptarla para que sea un negocio, y qué “producto completo” necesitan para hacerlo?</div>`,
  caso: {
    titulo: 'AgriSensor: los pioneros no bastan',
    situacion: `<p>Una startup ha desarrollado sensores para medir la humedad del suelo y optimizar el riego. Sus 120 primeros clientes son agricultores entusiastas de la tecnología, que toleran fallos de instalación y una aplicación compleja. Las ventas se han estancado.</p>`,
    dilema: `<p>Las grandes cooperativas agrícolas, que podrían llevar el producto a miles de explotaciones, piden integración con su software, servicio técnico de campo y casos probados de ahorro. Construir esa oferta consumiría la mayor parte de la caja disponible.</p>`,
    pregunta: '¿Qué harías tú como director general para cruzar el abismo?'
  },
  ex: [
    { type: 'order', q: 'Ordena las fases del ciclo de vida del producto.',
      items: ['Introducción', 'Crecimiento', 'Madurez', 'Declive'],
      explain: 'Cada fase exige un énfasis distinto: dar a conocer, ganar cuota, defender márgenes y gestionar la salida.' },
    { type: 'num', q: 'Según Rogers, ¿qué porcentaje del mercado suman los innovadores y los primeros adoptantes?', answer: 16, tol: 0, unit: '%',
      explain: '2,5 % + 13,5 % = 16 %. A partir de ahí empieza la mayoría temprana, donde Moore sitúa el abismo.' },
    { type: 'match', q: 'Empareja cada grupo de adoptantes con su rasgo típico.',
      pairs: [['Innovadores', 'Fascinados por la tecnología en sí'], ['Primeros adoptantes', 'Visionarios que buscan ventaja y toleran fallos'], ['Mayoría temprana', 'Pragmáticos que quieren soluciones probadas'], ['Rezagados', 'Escépticos que adoptan solo cuando no queda otra opción']],
      explain: 'Cada grupo necesita argumentos, productos y canales distintos.' },
    { type: 'mcq', q: '¿Qué es el “abismo” de Geoffrey Moore?',
      options: ['La caída de ventas en el declive', 'El salto entre los primeros adoptantes visionarios y la mayoría temprana pragmática', 'La diferencia entre coste y precio', 'El período de introducción'],
      answer: 1,
      explain: 'Los pragmáticos no compran por entusiasmo: necesitan un producto completo, referencias de otros pragmáticos y bajo riesgo.' },
    { type: 'tf', q: 'En mercados maduros, la diferenciación se juega a menudo en el producto aumentado (servicio, garantías, financiación).', answer: true,
      explain: 'Cuando los productos reales convergen, el servicio y la experiencia marcan la diferencia.' },
    { type: 'mcq', q: '¿Cuál es la principal ventaja del modelo stage-gate?',
      options: ['Acelera todos los proyectos', 'Obliga a decidir en puntos definidos, con criterios explícitos, si continuar, modificar o abandonar', 'Elimina el riesgo', 'Sustituye la investigación de mercados'],
      answer: 1,
      explain: 'Las puertas evitan que los proyectos avancen por inercia y concentran recursos en los más prometedores.' },
    { type: 'open', q: 'Para AgriSensor, ¿qué “cabeza de playa” (segmento inicial de pragmáticos) elegirías y qué producto completo construirías para él?',
      guide: 'un nicho concreto de mayoría temprana con un problema agudo, el producto completo que necesita (integración, servicio, formación), referencias y casos de ahorro, y la gestión de la caja.' }
  ],
  resumen: [
    'Un producto tiene beneficio central, producto real y producto aumentado; en la madurez se diferencia en el aumentado.',
    'Los adoptantes se reparten en innovadores, primeros adoptantes, mayorías y rezagados; el abismo separa visionarios de pragmáticos.',
    'Gestiona la innovación con puertas de decisión explícitas (stage-gate) y producto completo.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 15,
  concept: `
<p>El precio es la única variable del marketing mix que genera ingresos directamente, y la palanca de beneficio más potente. Un estudio clásico de McKinsey (Marn y Rosiello, 1992) estimó que, para una empresa media, subir un 1 % el precio sin perder volumen elevaba el beneficio operativo en torno a un 11 %.</p>
<h3>Tres enfoques</h3>
<ul>
<li><strong>Basado en costes</strong> (coste + margen): sencillo, pero ignora lo que el cliente está dispuesto a pagar.</li>
<li><strong>Basado en la competencia:</strong> útil como referencia, pero puede llevar a guerras de precios.</li>
<li><strong>Basado en el valor:</strong> fija el precio según el valor económico para el cliente (EVC): precio de la mejor alternativa + valor diferencial de tu oferta. El coste marca el suelo y el valor, el techo.</li>
</ul>
<h3>Elasticidad</h3>
<div class="formula">Elasticidad = Δ% cantidad / Δ% precio</div>
<p>Si subes el precio un 10 % y el volumen cae un 5 %, la elasticidad es −0,5 (demanda inelástica): la subida aumenta los ingresos.</p>
<h3>El aritmética de los descuentos</h3>
<p>Con un margen de contribución del 40 %, bajar el precio un 10 % exige vender un <strong>33 % más</strong> para ganar lo mismo: 10 / (40 − 10). En general: aumento de volumen necesario = descuento / (margen − descuento).</p>
<h3>Psicología del precio</h3>
<ul>
<li><strong>Precios psicológicos</strong> (9,99 €).</li>
<li><strong>Efecto señuelo:</strong> Dan Ariely mostró con una oferta de suscripción de <em>The Economist</em> (solo web 59 $, solo papel 125 $, papel + web 125 $) que la opción “solo papel”, que nadie elegía, hacía que el 84 % eligiera el paquete completo; sin ella, la mayoría elegía solo web.</li>
<li><strong>Anclaje</strong> con precios de referencia y versiones premium.</li>
</ul>
<div class="example">Muchas empresas industriales pierden margen en la “cascada de precios”: descuentos por volumen, rappels, pronto pago, transporte gratuito y condiciones especiales que, sumados, reducen el precio realmente cobrado (pocket price) muy por debajo del de tarifa. Hacer visible esa cascada cliente por cliente es una de las palancas de margen más rápidas.</div>
<div class="key">Antes de bajar un precio, calcula cuánto volumen adicional necesitas para compensarlo. Antes de subirlo, entiende el valor que el cliente percibe frente a su mejor alternativa.</div>`,
  caso: {
    titulo: 'Maquinaria Ebro: el descuento de siempre',
    situacion: `<p>Un fabricante de maquinaria industrial tiene un margen de contribución del 35 %. Los comerciales conceden de media un 12 % de descuento sobre tarifa para cerrar operaciones, sin análisis de rentabilidad por cliente. Un estudio revela que la empresa reduce los tiempos de parada de sus clientes un 20 % frente a la competencia.</p>`,
    dilema: `<p>Puedes limitar los descuentos y formar a los comerciales en venta por valor, con el riesgo de perder algunas operaciones, o mantener la política actual, que asegura volumen pero erosiona el margen año tras año.</p>`,
    pregunta: '¿Qué harías tú como director general con la política de precios?'
  },
  ex: [
    { type: 'num', q: 'Subes el precio un 10 % y el volumen cae un 5 %. ¿Cuál es la elasticidad precio de la demanda?', answer: -0.5, tol: 0.01,
      explain: 'Elasticidad = −5 % / +10 % = −0,5. La demanda es inelástica: los ingresos aumentan con la subida.' },
    { type: 'num', q: 'Con un margen de contribución del 40 %, ¿en qué porcentaje debe aumentar el volumen para compensar una bajada de precio del 10 %?', answer: 33.33, tol: 0.2, unit: '%',
      explain: '10 / (40 − 10) = 33,3 %. Los descuentos exigen aumentos de volumen mucho mayores de lo que intuimos.' },
    { type: 'num', q: 'Precio 100 €, coste variable 60 €, 1.000 unidades, costes fijos 30.000 €. Si subes el precio un 5 % y el volumen cae un 4 %, ¿cuál es el nuevo beneficio (en €)?', answer: 13200, tol: 0, unit: '€',
      explain: 'Nuevo margen unitario = 105 − 60 = 45 €; 960 unidades × 45 = 43.200 − 30.000 = 13.200 €, frente a 10.000 € antes (+32 %).' },
    { type: 'mcq', q: '¿Qué demuestra el experimento de Ariely con las suscripciones de The Economist?',
      options: ['Que los clientes siempre eligen la opción más barata', 'Que una opción señuelo que nadie elige puede cambiar radicalmente las elecciones', 'Que el papel ya no se vende', 'Que los precios terminados en 9 funcionan'],
      answer: 1,
      explain: 'La opción “solo papel” al mismo precio que “papel + web” hacía que el paquete pareciera una ganga.' },
    { type: 'tf', q: 'Fijar el precio con coste más un margen garantiza capturar el máximo valor posible del cliente.', answer: false,
      explain: 'El coste solo marca el suelo. Si el cliente valora mucho la oferta, el precio basado en costes deja dinero sobre la mesa; si la valora poco, puede ser invendible.' },
    { type: 'match', q: 'Empareja cada concepto de precios con su definición.',
      pairs: [['Pocket price', 'Precio realmente cobrado tras todos los descuentos'], ['EVC', 'Valor económico de tu oferta para el cliente frente a su mejor alternativa'], ['Señuelo', 'Opción diseñada para hacer más atractiva otra'], ['Demanda inelástica', 'El volumen reacciona poco a los cambios de precio']],
      explain: 'Estos conceptos permiten pasar de fijar precios por inercia a gestionarlos con método.' },
    { type: 'open', q: 'En Maquinaria Ebro, ¿cómo traducirías el 20 % menos de paradas en un argumento de precio? Diseña la nueva política de descuentos.',
      guide: 'cuantificar el valor económico de la reducción de paradas para el cliente, precio basado en valor, bandas de descuento con aprobación escalonada, análisis de rentabilidad por cliente, formación e incentivos comerciales ligados al margen.' }
  ],
  resumen: [
    'El precio es la palanca de beneficio más potente: un 1 % puede suponer en torno a un 11 % más de beneficio operativo.',
    'Fija precios por valor (EVC); el coste es el suelo. Calcula el volumen necesario para compensar un descuento: d / (m − d).',
    'La psicología (señuelo, anclaje) y la cascada de descuentos determinan el precio realmente cobrado.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 13,
  concept: `
<p>Los canales determinan cómo llega el producto al cliente y cómo se reparte el valor a lo largo de la cadena. Son decisiones difíciles de revertir.</p>
<h3>Decisiones de canal</h3>
<ul>
<li><strong>Directo o indirecto:</strong> venta propia (tiendas, web, fuerza de ventas) o a través de intermediarios (distribuidores, minoristas, marketplaces).</li>
<li><strong>Intensidad:</strong> <strong>intensiva</strong> (en todas partes: refrescos), <strong>selectiva</strong> (algunos puntos de venta elegidos: electrodomésticos de gama media) o <strong>exclusiva</strong> (pocos distribuidores: coches de lujo, alta joyería).</li>
<li><strong>Funciones:</strong> quién almacena, financia, asesora, entrega y presta el servicio postventa.</li>
</ul>
<h3>Los márgenes de la cadena</h3>
<p>Si un producto se vende al público a 100 €, el minorista tiene un margen del 40 % sobre su precio de venta y el distribuidor un 20 % sobre el suyo, el fabricante recibe 100 × 0,6 × 0,8 = <strong>48 €</strong>. Saltarse intermediarios (D2C) captura margen, pero obliga a asumir sus funciones y costes.</p>
<h3>Omnicanalidad</h3>
<p>El cliente combina canales: busca online y compra en tienda (<em>webrooming</em>), ve en tienda y compra online (<em>showrooming</em>), o compra online y recoge en tienda (<em>click &amp; collect</em>). La omnicanalidad integra inventario, precios, datos y experiencia para que el cliente no perciba fronteras. El <strong>conflicto de canal</strong> aparece cuando unos canales compiten con otros por el mismo cliente (precios distintos, comisiones, territorio).</p>
<div class="example">Nike lanzó en 2017 su estrategia “Consumer Direct Offense”: redujo drásticamente sus distribuidores mayoristas para vender directamente a través de su web, su app y sus tiendas. Al principio el margen mejoró, pero perdió presencia en tiendas multimarca y dejó espacio a competidores como On y Hoka. Entre 2023 y 2024 la compañía reconoció el problema y empezó a reconstruir relaciones con mayoristas como Foot Locker.</div>
<div class="key">La pregunta de canal no es “¿dónde ganamos más margen por unidad?”, sino “¿dónde y cómo quiere comprar nuestro cliente objetivo y qué funciones necesita que alguien cumpla?”.</div>`,
  caso: {
    titulo: 'Cosmética Brisa: ¿vender directo?',
    situacion: `<p>Una marca de cosmética vende el 85 % a través de perfumerías y grandes almacenes, que se quedan con márgenes del 45-50 %. Su tienda online crece al 40 % anual y tiene márgenes muy superiores. Algunas perfumerías amenazan con retirar la marca si sigue ofreciendo descuentos online.</p>`,
    dilema: `<p>Puedes potenciar el canal directo y arriesgar la relación con las perfumerías, armonizar precios y compartir con ellas parte de las ventas online (por ejemplo, recogida en tienda con comisión), o frenar el canal propio.</p>`,
    pregunta: '¿Qué estrategia de canal propondrías tú como director general?'
  },
  ex: [
    { type: 'num', q: 'Un producto se vende al público a 100 €. El minorista tiene un margen del 40 % sobre su precio de venta y el distribuidor un 20 % sobre el suyo. ¿Cuánto recibe el fabricante?', answer: 48, tol: 0, unit: '€',
      explain: 'El minorista compra a 100 × 0,6 = 60 €; el distribuidor compra a 60 × 0,8 = 48 €, que es lo que cobra el fabricante.' },
    { type: 'match', q: 'Empareja cada tipo de producto con la intensidad de distribución más habitual.',
      pairs: [['Refrescos', 'Intensiva'], ['Electrodomésticos de gama media', 'Selectiva'], ['Coches de lujo', 'Exclusiva']],
      explain: 'La intensidad depende de la frecuencia de compra, la necesidad de asesoramiento y el posicionamiento de la marca.' },
    { type: 'mcq', q: '¿Qué lección deja la estrategia directa de Nike desde 2017?',
      options: ['Que el canal directo siempre es superior', 'Que reducir demasiado la presencia mayorista puede ceder visibilidad y espacio a competidores', 'Que los mayoristas no importan', 'Que la venta online no funciona'],
      answer: 1,
      explain: 'El canal directo mejoró márgenes, pero la pérdida de presencia en multimarca ayudó a crecer a rivales; Nike rectificó parcialmente.' },
    { type: 'tf', q: 'El showrooming consiste en ver el producto en la tienda física y comprarlo después online.', answer: true,
      explain: 'Es lo contrario del webrooming (buscar online, comprar en tienda). Ambos obligan a integrar canales en lugar de enfrentarlos.' },
    { type: 'mcq', q: '¿Qué es el conflicto de canal?',
      options: ['Una avería logística', 'La tensión entre canales que compiten por el mismo cliente con precios, condiciones o territorios diferentes', 'La competencia entre marcas rivales', 'Un problema de stock'],
      answer: 1,
      explain: 'Gestionarlo exige reglas claras de precios, territorio y reparto de valor entre canales.' },
    { type: 'order', q: 'Ordena el razonamiento para diseñar la estrategia de canales.',
      items: ['Entender cómo quiere comprar el cliente objetivo', 'Identificar las funciones que el canal debe cumplir', 'Evaluar alternativas de canal y sus costes', 'Definir reglas de convivencia entre canales', 'Medir la rentabilidad por canal y cliente'],
      explain: 'El diseño parte del cliente y de las funciones necesarias, no del margen unitario.' },
    { type: 'open', q: 'Para Cosmética Brisa, diseña una propuesta que haga crecer el canal directo sin romper con las perfumerías.',
      guide: 'armonización de precios, productos o servicios exclusivos por canal, programas de recogida o venta asistida con comisión, datos compartidos, papel de la tienda física en la experiencia y métricas por canal.' }
  ],
  resumen: [
    'Las decisiones de canal (directo o indirecto, intensidad, funciones) son difíciles de revertir y reparten el valor de la cadena.',
    'Saltar intermediarios captura margen, pero exige asumir sus funciones; Nike aprendió que el D2C puro tiene costes.',
    'La omnicanalidad integra inventario, precios y datos; gestiona el conflicto de canal con reglas claras.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 14,
  concept: `
<p>La <strong>comunicación integrada de marketing</strong> busca que todos los puntos de contacto transmitan un mensaje coherente con el posicionamiento.</p>
<h3>Medios pagados, propios y ganados</h3>
<ul>
<li><strong>Pagados:</strong> publicidad en televisión, buscadores, redes sociales, exterior.</li>
<li><strong>Propios:</strong> web, app, newsletter, redes de la marca, tiendas.</li>
<li><strong>Ganados:</strong> lo que otros dicen de la marca: prensa, reseñas, recomendaciones, contenido viral.</li>
</ul>
<h3>Cómo crecen las marcas</h3>
<p>Byron Sharp (<em>How Brands Grow</em>, 2010), a partir de décadas de datos del Instituto Ehrenberg-Bass, sostiene que las marcas crecen sobre todo ganando <strong>compradores ocasionales</strong> y ampliando su <strong>disponibilidad mental</strong> (ser recordadas en el momento de compra) y <strong>física</strong> (ser fáciles de comprar). Les Binet y Peter Field, analizando cientos de campañas, recomiendan equilibrar construcción de marca a largo plazo y activación de ventas a corto, con una referencia orientativa de <strong>60/40</strong>.</p>
<h3>Métricas digitales</h3>
<ul>
<li><strong>CPM:</strong> coste por mil impresiones. <strong>CTR:</strong> clics / impresiones. <strong>CPC:</strong> coste por clic.</li>
<li><strong>Tasa de conversión:</strong> compras / clics. <strong>ROAS:</strong> ingresos atribuidos / inversión publicitaria.</li>
</ul>
<p>Ejemplo: 5.000 € por 1 millón de impresiones (CPM de 5 €), CTR del 1,2 % (12.000 clics; CPC ≈ 0,42 €), conversión del 2,5 % (300 ventas) a 80 € por venta: ingresos de 24.000 € y ROAS de 4,8.</p>
<h3>El problema de la atribución</h3>
<p>Los modelos de “último clic” atribuyen la venta al último anuncio, aunque el cliente ya hubiera decidido comprar. Por eso muchas campañas de búsqueda de marca parecen muy rentables sin serlo: capturan demanda que ya existía. Los tests de incrementalidad (grupos de control sin publicidad) miden el efecto real.</p>
<div class="example">Procter &amp; Gamble recortó en 2017 más de 200 millones de dólares de publicidad digital que consideraba ineficaz o poco transparente y, según la compañía, sus ventas apenas se resintieron. Uber reveló que desactivó unos 100 millones de dólares de anuncios de instalación de su app sin observar cambios en las instalaciones: una parte del tráfico era fraudulento o se habría producido igualmente.</div>
<div class="key">El ROAS de una plataforma no es el ROI del negocio. Exige medir el efecto incremental de la publicidad y equilibrar marca y activación.</div>`,
  caso: {
    titulo: 'Moda Lumen: el ROAS que engaña',
    situacion: `<p>Una marca de moda online destina el 90 % de su presupuesto a anuncios de búsqueda y redes sociales orientados a la conversión, con un ROAS reportado de 7. Sin embargo, el coste de adquisición de clientes nuevos sube cada trimestre y la notoriedad de marca está estancada.</p>`,
    dilema: `<p>El director de marketing propone destinar un 40 % del presupuesto a construcción de marca (vídeo, exterior, colaboraciones), cuyo efecto es más lento y difícil de medir. El director financiero teme una caída de ventas a corto plazo.</p>`,
    pregunta: '¿Cómo decidirías tú como director general el reparto del presupuesto?'
  },
  ex: [
    { type: 'num', q: 'Inviertes 5.000 € y logras 300 ventas a 80 € cada una atribuidas a la campaña. ¿Cuál es el ROAS?', answer: 4.8, tol: 0.01,
      explain: 'Ingresos = 300 × 80 = 24.000 €. ROAS = 24.000 / 5.000 = 4,8.' },
    { type: 'num', q: 'Con 1 millón de impresiones, un CTR del 1,2 % y una inversión de 5.000 €, ¿cuál es el coste por clic (en €)?', answer: 0.42, tol: 0.01, unit: '€',
      explain: 'Clics = 1.000.000 × 1,2 % = 12.000. CPC = 5.000 / 12.000 ≈ 0,42 €.' },
    { type: 'match', q: 'Clasifica cada medio.',
      pairs: [['Anuncio en buscadores', 'Pagado'], ['Newsletter de la marca', 'Propio'], ['Reseña en un periódico', 'Ganado']],
      explain: 'Los medios pagados compran atención, los propios la retienen y los ganados la multiplican con credibilidad.' },
    { type: 'mcq', q: '¿Qué recomiendan Binet y Field sobre el reparto de la inversión publicitaria?',
      options: ['Todo a activación de ventas, que es medible', 'Un equilibrio orientativo de 60 % construcción de marca y 40 % activación', 'Todo a marca', 'Depende solo del CTR'],
      answer: 1,
      explain: 'La activación genera picos de ventas a corto; la marca hace crecer la base a largo plazo. El 60/40 es una referencia media que varía por sector.' },
    { type: 'tf', q: 'Un ROAS alto en campañas de búsqueda de la propia marca demuestra que esa publicidad genera ventas incrementales.', answer: false,
      explain: 'Muchos de esos clientes ya buscaban la marca y habrían comprado igualmente. Solo un test de incrementalidad mide el efecto real.' },
    { type: 'mcq', q: 'Según Byron Sharp, ¿cómo crecen principalmente las marcas?',
      options: ['Aumentando la lealtad de sus mejores clientes', 'Ganando compradores, sobre todo ocasionales, gracias a una mayor disponibilidad mental y física', 'Bajando precios', 'Con segmentación muy estrecha'],
      answer: 1,
      explain: 'Los datos de Ehrenberg-Bass muestran que el crecimiento procede sobre todo de ampliar la base de compradores.' },
    { type: 'open', q: 'Para Moda Lumen, diseña un experimento para medir el efecto incremental de la publicidad y una propuesta de reparto de presupuesto.',
      guide: 'test con grupos de control geográficos o de audiencia, métricas de incrementalidad y de marca (notoriedad, búsquedas de marca), reparto gradual hacia marca y horizonte de evaluación más largo.' }
  ],
  resumen: [
    'Integra medios pagados, propios y ganados alrededor de un posicionamiento coherente.',
    'Las marcas crecen ganando compradores y disponibilidad mental y física; equilibra marca y activación (≈ 60/40).',
    'CPM, CTR, CPC, conversión y ROAS son útiles, pero solo los tests de incrementalidad miden el efecto real.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 15,
  concept: `
<p>No todos los clientes valen lo mismo. Gestionar la cartera de clientes como un activo exige medir cuánto vale cada uno y cuánto cuesta conseguirlo.</p>
<h3>Valor de vida del cliente (CLV)</h3>
<p>Es el valor actual de los márgenes que generará un cliente durante su relación con la empresa. Una fórmula simplificada (Gupta y Lehmann), con margen anual constante <em>m</em>, tasa de retención <em>r</em> y tipo de descuento <em>i</em>, recibiendo los márgenes al final de cada año:</p>
<div class="formula">CLV = m × r / (1 + i − r)</div>
<p>Con un margen de 100 €, retención del 80 % y descuento del 10 %: CLV = 100 × 0,8 / 0,3 ≈ <strong>266,67 €</strong>. Si la retención sube al 90 %, el CLV es 100 × 0,9 / 0,2 = 450 €: diez puntos de retención aumentan el valor un 69 %.</p>
<h3>Coste de adquisición (CAC) y ratio LTV/CAC</h3>
<p>El CAC es la inversión comercial y de marketing necesaria para conseguir un cliente nuevo. En negocios de suscripción se considera sano un ratio <strong>CLV/CAC de 3 o más</strong> y recuperar el CAC en menos de 12-18 meses.</p>
<h3>Retención y abandono</h3>
<p>Con una tasa de abandono (<em>churn</em>) mensual constante, la vida media esperada del cliente es 1 / churn: un 2 % mensual implica unos 50 meses. Frederick Reichheld (Bain) estimó que aumentar la retención 5 puntos puede elevar los beneficios entre un 25 % y un 95 %, según el sector, porque los clientes fieles cuestan menos de servir, compran más y recomiendan.</p>
<div class="example">Las operadoras de telecomunicaciones y las plataformas de streaming gestionan obsesivamente el churn: segmentan a los clientes por riesgo de abandono y valor, y dirigen ofertas de retención solo a quienes tiene sentido económico retener. Amazon Prime aumenta la frecuencia de compra y la retención de sus miembros, que gastan de media bastante más que los no miembros.</div>
<div class="key">Crecer captando clientes que se van pronto es llenar un cubo con agujeros. Antes de aumentar el presupuesto de captación, mide la retención por cohortes y el CLV/CAC.</div>`,
  caso: {
    titulo: 'FitBox: crecer a cualquier precio',
    situacion: `<p>Una empresa de cajas de comida a domicilio por suscripción ha triplicado sus clientes en un año con descuentos del 60 % en las primeras semanas. Su CAC es de 120 €, el margen mensual por cliente de 15 € y el churn mensual del 12 %.</p>`,
    dilema: `<p>Los inversores celebran el crecimiento de usuarios. Tus cálculos indican que la mayoría de los clientes se van antes de haber recuperado lo que costó captarlos. Reducir los descuentos frenará el crecimiento visible justo antes de la próxima ronda de financiación.</p>`,
    pregunta: '¿Qué harías tú como director general con la estrategia de captación y retención?'
  },
  ex: [
    { type: 'num', q: 'Margen anual por cliente 100 €, retención 80 %, tipo de descuento 10 %. Usando CLV = m × r / (1 + i − r), ¿cuál es el CLV (en €)?', answer: 266.67, tol: 0.5, unit: '€',
      explain: '100 × 0,8 / (1,1 − 0,8) = 80 / 0,3 = 266,67 €.' },
    { type: 'num', q: 'Con un churn mensual del 2 %, ¿cuál es la vida media esperada de un cliente (en meses)?', answer: 50, tol: 0, unit: 'meses',
      explain: 'Vida media ≈ 1 / churn = 1 / 0,02 = 50 meses.' },
    { type: 'num', q: 'En FitBox: margen mensual 15 €, churn mensual 12 % y CAC 120 €. Sin descontar, ¿cuál es el ratio CLV/CAC? (CLV ≈ margen mensual / churn)', answer: 1.04, tol: 0.02,
      explain: 'CLV ≈ 15 / 0,12 = 125 €. CLV/CAC = 125 / 120 ≈ 1,04, muy lejos del 3 recomendado: el crecimiento apenas crea valor.' },
    { type: 'mcq', q: 'Según Reichheld, ¿qué efecto puede tener aumentar la retención de clientes en 5 puntos?',
      options: ['Ninguno relevante', 'Aumentar los beneficios entre un 25 % y un 95 %, según el sector', 'Reducir las ventas', 'Aumentar el CAC'],
      answer: 1,
      explain: 'Los clientes retenidos cuestan menos de servir, compran más con el tiempo y recomiendan.' },
    { type: 'tf', q: 'Un ratio CLV/CAC inferior a 1 significa que, en promedio, cada cliente captado destruye valor.', answer: true,
      explain: 'El cliente genera menos margen del que costó conseguirlo. Crecer en esas condiciones acelera las pérdidas.' },
    { type: 'match', q: 'Empareja cada métrica con su definición.',
      pairs: [['CLV', 'Valor actual de los márgenes futuros del cliente'], ['CAC', 'Coste de conseguir un cliente nuevo'], ['Churn', 'Porcentaje de clientes que abandonan en un período'], ['Payback del CAC', 'Tiempo necesario para recuperar el coste de adquisición']],
      explain: 'Juntas, estas métricas dicen si el crecimiento crea o destruye valor.' },
    { type: 'open', q: '¿Qué tres medidas tomarías en FitBox para mejorar el CLV/CAC antes de la ronda de financiación? ¿Cómo lo explicarías a los inversores?',
      guide: 'reducir descuentos agresivos, mejorar la retención (onboarding, flexibilidad, calidad), segmentar canales por calidad de cliente, métricas por cohortes y un relato de crecimiento rentable.' }
  ],
  resumen: [
    'El CLV es el valor actual de los márgenes de un cliente; la retención lo multiplica.',
    'Compara siempre CLV con CAC (objetivo ≥ 3) y vigila el plazo de recuperación del CAC.',
    'Con churn constante, la vida media es 1/churn; mejorar la retención es a menudo la palanca más rentable.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 13,
  concept: `
<p>La <strong>experiencia de cliente</strong> (CX) es la suma de percepciones que el cliente forma en todas sus interacciones con la empresa, antes, durante y después de la compra.</p>
<h3>Momentos de la verdad</h3>
<p>Jan Carlzon, CEO de la aerolínea SAS, popularizó en los ochenta la idea de los <strong>momentos de la verdad</strong>: cada uno de los breves contactos en los que un empleado puede ganar o perder al cliente. Su libro (1985 en sueco) cuenta cómo SAS volvió a beneficios dando a los empleados de primera línea autoridad para resolver problemas.</p>
<h3>El customer journey</h3>
<p>El mapa del recorrido del cliente identifica fases (descubrimiento, consideración, compra, uso, soporte, renovación), puntos de contacto, emociones y puntos de dolor. Sirve para priorizar mejoras donde más importan.</p>
<h3>La regla del pico y el final</h3>
<p>Kahneman mostró que recordamos una experiencia sobre todo por su <strong>momento más intenso</strong> y por <strong>cómo terminó</strong>, no por su duración ni por la media. Diseñar bien el final de la experiencia (la salida del hotel, la entrega, la resolución de una incidencia) tiene un efecto desproporcionado.</p>
<h3>Net Promoter Score</h3>
<p>Propuesto por Reichheld en 2003 (“The One Number You Need to Grow”). Se pregunta: “¿Con qué probabilidad recomendaría esta empresa a un amigo?” (0-10).</p>
<ul>
<li><strong>Promotores:</strong> 9-10. <strong>Pasivos:</strong> 7-8. <strong>Detractores:</strong> 0-6.</li>
</ul>
<div class="formula">NPS = % promotores − % detractores</div>
<p>Con 200 respuestas (110 promotores, 50 pasivos, 40 detractores): 55 % − 20 % = <strong>35</strong>. El NPS es sencillo y útil para seguir tendencias, pero ha sido criticado: su capacidad para predecir el crecimiento varía mucho por sector y es fácil de manipular si se vincula a incentivos.</p>
<div class="example">Ritz-Carlton autoriza a cada empleado a gastar hasta 2.000 dólares por huésped para resolver un problema sin pedir permiso. La cifra se usa pocas veces, pero el mensaje cultural es claro: el empleado es dueño de la experiencia del cliente.</div>
<div class="key">La experiencia de cliente no es un departamento: depende de procesos, personas y sistemas de toda la empresa. Mide, sí, pero sobre todo cierra el ciclo con el cliente y corrige las causas.</div>`,
  caso: {
    titulo: 'Energía Clara: la factura que nadie entiende',
    situacion: `<p>Una comercializadora de electricidad tiene un NPS de −15. El 40 % de las llamadas al servicio de atención se deben a facturas que los clientes no entienden. Los comerciales cobran un bonus por mejorar el NPS de sus clientes y algunos piden a los clientes “un 10, por favor”.</p>`,
    dilema: `<p>Rediseñar la factura y los sistemas de facturación cuesta 6 millones y llevará un año. A corto plazo, la presión del consejo es mejorar el NPS para la próxima presentación a inversores.</p>`,
    pregunta: '¿Qué harías tú como director general con la experiencia de cliente y con el sistema de medición?'
  },
  ex: [
    { type: 'num', q: '200 respuestas: 110 promotores, 50 pasivos y 40 detractores. ¿Cuál es el NPS?', answer: 35, tol: 0,
      explain: '% promotores = 55 %; % detractores = 20 %. NPS = 55 − 20 = 35.' },
    { type: 'match', q: 'Clasifica cada puntuación de la pregunta NPS.',
      pairs: [['10', 'Promotor'], ['8', 'Pasivo'], ['6', 'Detractor']],
      explain: 'Promotores 9-10, pasivos 7-8, detractores 0-6. Los pasivos no cuentan en la fórmula.' },
    { type: 'mcq', q: '¿Qué implica la regla del pico y el final para el diseño de experiencias?',
      options: ['Que la duración de la experiencia es lo más importante', 'Que hay que cuidar especialmente el momento más intenso y el final', 'Que solo importa el principio', 'Que la media de todos los momentos determina el recuerdo'],
      answer: 1,
      explain: 'El recuerdo se forma sobre todo por el pico emocional y el final. Un mal final puede arruinar una buena experiencia.' },
    { type: 'tf', q: 'La evidencia muestra que el NPS predice el crecimiento con la misma precisión en todos los sectores.', answer: false,
      explain: 'Estudios académicos posteriores encontraron que su capacidad predictiva varía mucho por sector y no siempre supera a otras métricas de satisfacción.' },
    { type: 'order', q: 'Ordena las fases típicas de un customer journey.',
      items: ['Descubrimiento', 'Consideración', 'Compra', 'Uso', 'Soporte', 'Renovación o recomendación'],
      explain: 'Cada fase tiene puntos de contacto y emociones distintos; los puntos de dolor señalan dónde priorizar.' },
    { type: 'mcq', q: 'En Energía Clara, ¿cuál es el principal problema del bonus ligado al NPS?',
      options: ['Que es demasiado bajo', 'Que incentiva manipular la medición en lugar de mejorar la experiencia', 'Que el NPS no se puede calcular', 'Que los clientes no responden'],
      answer: 1,
      explain: 'Cuando una métrica se convierte en objetivo con incentivos, deja de ser una buena métrica (ley de Goodhart).' },
    { type: 'open', q: 'Para Energía Clara, diseña un plan de mejora de la experiencia en tres horizontes (30 días, 6 meses, 1 año) y explica cómo cambiarías la medición.',
      guide: 'acciones rápidas sobre la principal causa de llamadas, rediseño de la factura y procesos, empoderamiento de la primera línea, cierre del ciclo con clientes detractores e incentivos desvinculados de la puntuación directa.' }
  ],
  resumen: [
    'La experiencia de cliente se juega en los momentos de la verdad y a lo largo de todo el customer journey.',
    'Recordamos el pico y el final: cuida especialmente esos momentos.',
    'NPS = % promotores − % detractores: útil para tendencias, pero manipulable si se liga a incentivos.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 14,
  concept: `
<p>En los mercados entre empresas (B2B), las compras son grandes, complejas y las deciden varias personas. La venta deja de ser una transacción y se convierte en un <strong>proceso consultivo</strong>.</p>
<h3>Rasgos del marketing B2B</h3>
<ul>
<li>Ciclos de venta largos (meses o años) y alto valor por operación.</li>
<li>Centros de compra con múltiples participantes y criterios.</li>
<li>Demanda derivada: depende de la demanda de los clientes de tu cliente.</li>
<li>Relaciones a largo plazo, personalización y fuerte peso del servicio.</li>
</ul>
<h3>SPIN Selling</h3>
<p>Neil Rackham, tras analizar unas 35.000 visitas comerciales, publicó <em>SPIN Selling</em> (1988). En las ventas complejas, los mejores vendedores hacen preguntas en cuatro fases: <strong>Situación</strong> (contexto), <strong>Problema</strong> (dificultades), <strong>Implicación</strong> (consecuencias de esos problemas) y <strong>Necesidad de beneficio</strong> (valor de resolverlos). Las preguntas de implicación son las que más diferencian a los mejores vendedores.</p>
<h3>The Challenger Sale</h3>
<p>Matthew Dixon y Brent Adamson (2011), a partir de datos de miles de vendedores, concluyeron que los más eficaces en ventas complejas no son quienes construyen relaciones cómodas, sino los <strong>“challengers”</strong>: enseñan al cliente algo nuevo sobre su negocio, adaptan el mensaje a cada interlocutor y no temen tensionar la conversación.</p>
<h3>Gestión de cuentas clave (KAM)</h3>
<p>Los clientes estratégicos requieren un responsable de cuenta, un plan de cuenta plurianual y equipos multifuncionales. El objetivo es pasar de proveedor a socio.</p>
<h3>El embudo comercial</h3>
<p>El valor esperado de la cartera (pipeline) se estima multiplicando oportunidades, tasa de éxito y tamaño medio: 40 oportunidades × 25 % × 50.000 € = <strong>500.000 €</strong> esperados.</p>
<div class="example">IBM pasó en los noventa, bajo Lou Gerstner, de vender hardware a vender soluciones y servicios integrados. Para ello reorganizó su fuerza comercial por sectores y cuentas clave: el cliente no quería comprar ordenadores, sino resolver problemas de negocio. Los servicios se convirtieron en el gran motor de crecimiento de la compañía.</div>
<div class="key">En B2B, el cliente compra un resultado de negocio. Si tu equipo comercial habla de características y no de impacto en el negocio del cliente, está compitiendo en precio.</div>`,
  caso: {
    titulo: 'Software Logis: vender a las grandes cuentas',
    situacion: `<p>Una empresa de software logístico vende bien a pymes con un proceso comercial rápido. Ahora quiere entrar en grandes distribuidores, donde los ciclos de venta duran 12-18 meses, intervienen compras, sistemas, operaciones y dirección financiera, y los competidores son multinacionales.</p>`,
    dilema: `<p>Los comerciales actuales están acostumbrados a hacer demostraciones del producto y cerrar en semanas. Contratar vendedores de grandes cuentas es caro y tardará en dar frutos; el consejo espera resultados en dos trimestres.</p>`,
    pregunta: '¿Cómo organizarías tú como director general la venta a grandes cuentas?'
  },
  ex: [
    { type: 'order', q: 'Ordena las fases de preguntas del método SPIN.',
      items: ['Situación', 'Problema', 'Implicación', 'Necesidad de beneficio'],
      explain: 'Se pasa del contexto a los problemas, de ahí a sus consecuencias y, por último, al valor de resolverlos.' },
    { type: 'num', q: 'Tu cartera comercial tiene 40 oportunidades con una tasa de éxito del 25 % y un importe medio de 50.000 €. ¿Cuál es el valor esperado (en €)?', answer: 500000, tol: 0, unit: '€',
      explain: '40 × 25 % × 50.000 € = 500.000 €.' },
    { type: 'mcq', q: '¿Qué caracteriza al vendedor “challenger” según Dixon y Adamson?',
      options: ['Construye relaciones cómodas y evita el conflicto', 'Enseña al cliente algo nuevo sobre su negocio, adapta el mensaje y tensiona la conversación', 'Ofrece siempre el precio más bajo', 'Se limita a responder a lo que pide el cliente'],
      answer: 1,
      explain: 'En ventas complejas, aportar una perspectiva nueva sobre el negocio del cliente resulta más eficaz que la relación por sí sola.' },
    { type: 'tf', q: 'En SPIN Selling, las preguntas de implicación son las que más distinguen a los vendedores de alto rendimiento en ventas complejas.', answer: true,
      explain: 'Ayudan al cliente a ver el coste real de sus problemas, lo que justifica soluciones de mayor valor.' },
    { type: 'match', q: 'Empareja cada rasgo con su implicación en B2B.',
      pairs: [['Demanda derivada', 'Depende de las ventas de los clientes de tu cliente'], ['Centro de compras', 'Hay que convencer a varios interlocutores'], ['Ciclo de venta largo', 'Exige gestionar un pipeline y paciencia financiera'], ['Cuenta clave', 'Requiere un plan de cuenta y un equipo multifuncional']],
      explain: 'Cada rasgo exige adaptar la organización comercial y el marketing.' },
    { type: 'mcq', q: '¿Qué hizo IBM bajo Lou Gerstner con su organización comercial?',
      options: ['Eliminó la fuerza de ventas', 'Pasó de vender hardware a soluciones integradas, organizándose por sectores y cuentas clave', 'Vendió solo a pymes', 'Bajó los precios de todos sus productos'],
      answer: 1,
      explain: 'El cliente compraba la solución a un problema de negocio; los servicios se convirtieron en el motor de crecimiento.' },
    { type: 'open', q: 'Para Software Logis, diseña el equipo y el proceso para conquistar sus primeras cinco grandes cuentas.',
      guide: 'selección de cuentas objetivo, perfiles comerciales (challenger, KAM, preventa), mapa del centro de compras, caso de negocio cuantificado para el cliente, referencias, métricas de pipeline y expectativas realistas para el consejo.' }
  ],
  resumen: [
    'La venta B2B es consultiva: ciclos largos, centros de compra y demanda derivada.',
    'SPIN (situación, problema, implicación, necesidad) y el enfoque challenger mejoran la venta compleja.',
    'Gestiona las cuentas clave con planes plurianuales y equipos multifuncionales; vende resultados de negocio.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 15,
  concept: `
<p>El <strong>plan de marketing</strong> traduce la estrategia en decisiones, presupuesto y métricas. Su estructura típica:</p>
<ol>
<li><strong>Análisis de la situación:</strong> mercado, clientes, competidores, capacidades (DAFO).</li>
<li><strong>Objetivos:</strong> específicos, medibles y con plazo (cuota, clientes, ingresos, margen, notoriedad).</li>
<li><strong>Estrategia:</strong> segmentos objetivo, posicionamiento y propuesta de valor.</li>
<li><strong>Marketing mix:</strong> producto, precio, distribución y comunicación.</li>
<li><strong>Presupuesto</strong> y asignación de recursos.</li>
<li><strong>Control:</strong> métricas, calendario de revisión y responsables.</li>
</ol>
<h3>Medir el retorno</h3>
<div class="formula">ROMI = (Margen bruto incremental − Inversión en marketing) / Inversión en marketing</div>
<p>Si inviertes 200.000 € y generas 1 millón de ventas incrementales con un margen bruto del 35 %, el margen incremental es de 350.000 € y el ROMI es del <strong>75 %</strong>. La clave está en la palabra <em>incremental</em>: lo que no habría ocurrido sin la acción.</p>
<h3>Herramientas de medición</h3>
<ul>
<li><strong>Modelos de marketing mix (MMM):</strong> econometría con datos históricos para estimar la contribución de cada palanca, incluidos los medios no digitales.</li>
<li><strong>Experimentos de incrementalidad:</strong> grupos de control geográficos o de audiencia.</li>
<li><strong>Atribución multicanal:</strong> útil para optimizar dentro de lo digital, con cautela.</li>
</ul>
<h3>Métricas de vanidad</h3>
<p>Seguidores, impresiones o “me gusta” son fáciles de mover y de reportar, pero pueden no tener relación con el valor creado. Un cuadro de mando de marketing debe combinar indicadores de <strong>marca</strong> (notoriedad, consideración), de <strong>cliente</strong> (adquisición, retención, CLV) y <strong>financieros</strong> (ventas, margen, ROMI).</p>
<div class="example">El caso de P&amp;G recortando más de 200 millones de dólares de publicidad digital en 2017 sin impacto relevante en ventas, y el de Uber desactivando unos 100 millones en anuncios de instalación sin efecto en las descargas, muestran el coste de no medir la incrementalidad. A la inversa, muchas marcas que recortaron toda su publicidad en recesiones pasadas perdieron cuota que les costó años recuperar.</div>
<div class="key">Un buen director general no pregunta al director de marketing “¿cuánto has gastado?” ni “¿cuántos clics?”, sino “¿qué margen incremental y qué valor de marca y de clientes hemos creado con cada euro?”.</div>`,
  caso: {
    titulo: 'Cervezas Tramontana: recortar el presupuesto',
    situacion: `<p>Una cervecera regional atraviesa un año difícil por la subida de costes. El consejo exige recortar un 30 % el presupuesto de marketing (6 millones). El director de marketing advierte que la marca perderá notoriedad y cuota frente a las multinacionales.</p>`,
    dilema: `<p>No existe una medición fiable del retorno de cada partida: los informes muestran sobre todo impresiones y seguidores. Recortar a ciegas podría eliminar lo que funciona; no recortar comprometería el resultado del año.</p>`,
    pregunta: '¿Qué harías tú como director general con el presupuesto de marketing?'
  },
  ex: [
    { type: 'order', q: 'Ordena las partes de un plan de marketing.',
      items: ['Análisis de la situación', 'Objetivos', 'Estrategia (segmentos y posicionamiento)', 'Marketing mix', 'Presupuesto', 'Control y métricas'],
      explain: 'Del diagnóstico a los objetivos, de la estrategia a las tácticas, y siempre con recursos y control.' },
    { type: 'num', q: 'Inviertes 200.000 € en una campaña que genera 1.000.000 € de ventas incrementales con un margen bruto del 35 %. ¿Cuál es el ROMI (en %)?', answer: 75, tol: 0.1, unit: '%',
      explain: 'Margen incremental = 350.000 €. ROMI = (350.000 − 200.000) / 200.000 = 75 %.' },
    { type: 'mcq', q: '¿Qué enseñan los casos de P&G y Uber con la publicidad digital?',
      options: ['Que la publicidad digital no funciona nunca', 'Que sin medir la incrementalidad se puede gastar mucho en publicidad que no genera ventas adicionales', 'Que hay que gastar más en digital', 'Que la televisión ha muerto'],
      answer: 1,
      explain: 'Una parte de la inversión era ineficaz o fraudulenta, y las métricas habituales no lo detectaban.' },
    { type: 'tf', q: 'Los seguidores en redes sociales y las impresiones son, por sí solos, buenos indicadores del retorno del marketing.', answer: false,
      explain: 'Son métricas de vanidad si no se relacionan con comportamiento de compra, valor de marca o margen incremental.' },
    { type: 'match', q: 'Empareja cada herramienta de medición con su uso principal.',
      pairs: [['Modelo de marketing mix (MMM)', 'Estimar con datos históricos la contribución de cada palanca, incluida la no digital'], ['Experimento de incrementalidad', 'Medir el efecto causal con grupos de control'], ['Atribución multicanal', 'Optimizar dentro de los canales digitales'], ['Tracking de marca', 'Seguir notoriedad y consideración en el tiempo']],
      explain: 'Ninguna herramienta es perfecta; combinarlas da una visión más fiable.' },
    { type: 'mcq', q: 'En el caso de Cervezas Tramontana, ¿cuál es el enfoque más sensato?',
      options: ['Recortar un 30 % proporcionalmente en todas las partidas', 'Recortar primero donde la evidencia de retorno sea menor, proteger la construcción de marca esencial e implantar medición incremental', 'No recortar nada', 'Eliminar toda la publicidad'],
      answer: 1,
      explain: 'Los recortes lineales destruyen lo que funciona junto con lo que no. Hay que priorizar con la mejor evidencia disponible y empezar a medir.' },
    { type: 'open', q: 'Diseña el cuadro de mando de marketing que presentarías al consejo cada trimestre: seis indicadores y por qué cada uno.',
      guide: 'equilibrio entre indicadores de marca (notoriedad, consideración), cliente (adquisición, retención, CLV/CAC) y financieros (ventas, margen, ROMI incremental), con objetivos y comparación con competidores.' }
  ],
  resumen: [
    'El plan de marketing va del análisis a los objetivos, la estrategia, el mix, el presupuesto y el control.',
    'ROMI = (margen incremental − inversión) / inversión: lo decisivo es medir lo incremental.',
    'Combina MMM, experimentos y tracking de marca; huye de las métricas de vanidad.'
  ]
}

]);
