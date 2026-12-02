/* =========================================================
   MÓDULO 11 — Transformación digital, IA e innovación
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(11, [

/* ---------- 1 ---------- */
{
  minutes: 13,
  concept: `
<p>Los productos digitales siguen una economía distinta de la de los productos físicos. Carl Shapiro y Hal Varian la explicaron en <em>Information Rules</em> (1999).</p>
<h3>Coste marginal casi cero</h3>
<p>Desarrollar un programa, una película o una base de datos cuesta mucho; producir una copia más cuesta casi nada. Por eso los negocios digitales tienen <strong>costes fijos altos y costes marginales cercanos a cero</strong>: cada cliente adicional es casi todo margen, y el tamaño es una gran ventaja.</p>
<h3>Efectos de red</h3>
<p>Un producto tiene <strong>efectos de red</strong> cuando vale más cuantos más usuarios tiene. Pueden ser:</p>
<ul>
<li><strong>Directos:</strong> un teléfono, una red social o una aplicación de mensajería valen más si hay más usuarios con quienes comunicarse.</li>
<li><strong>Indirectos o de dos lados:</strong> más compradores atraen a más vendedores, y al revés (un mercado en línea, un sistema operativo y sus aplicaciones).</li>
</ul>
<p>El número de conexiones posibles entre <em>n</em> usuarios es n(n−1)/2: con 100 usuarios hay 4.950. La llamada ley de Metcalfe sugiere que el valor de una red crece aproximadamente con el cuadrado del número de usuarios.</p>
<h3>Consecuencias</h3>
<ul>
<li><strong>El ganador se queda con casi todo:</strong> en muchos mercados digitales, una o dos empresas acaparan la mayor parte del valor.</li>
<li><strong>Desintermediación y reintermediación:</strong> internet eliminó intermediarios (agencias de viajes tradicionales) y creó otros nuevos (plataformas de reservas).</li>
<li><strong>Costes de cambio y dependencia:</strong> los datos, la costumbre y la integración con otros sistemas dificultan cambiar de proveedor.</li>
</ul>
<div class="example">Las plataformas de reservas de alojamiento cobran comisiones a los hoteles a cambio de darles acceso a millones de viajeros. Muchos hoteles se quejan de su dependencia, pero les cuesta prescindir de ellas: es la fuerza de los efectos de red de dos lados.</div>
<div class="key">Coste marginal casi nulo y efectos de red hacen que la escala decida casi todo en la economía digital.</div>`,
  caso: {
    titulo: 'Editorial Lobeira: del papel a lo digital',
    situacion: `<p>Una editorial de libros técnicos vende ediciones impresas a 45 € con un coste de impresión y distribución de 12 € por ejemplar. Estudia lanzar una biblioteca digital por suscripción para universidades y empresas.</p>`,
    dilema: `<p>El director comercial teme canibalizar las ventas en papel. La directora digital argumenta que, si no lo hacen ellos, lo hará una plataforma que agrupe a varias editoriales y se quedará con la relación con los lectores.</p>`,
    pregunta: '¿Qué harías tú? ¿Qué cambia en la economía del negocio?'
  },
  ex: [
    { type: 'num', q: '¿Cuántas conexiones posibles hay entre 100 usuarios de una red?', answer: 4950, tol: 0.5,
      explain: '100 × 99 / 2 = 4.950. El valor potencial crece mucho más deprisa que el número de usuarios.' },
    { type: 'match', q: 'Empareja cada concepto con un ejemplo.',
      pairs: [['Efecto de red directo', 'Una aplicación de mensajería'], ['Efecto de red de dos lados', 'Un mercado en línea de compradores y vendedores'], ['Reintermediación', 'Plataformas de reservas que sustituyen a las agencias tradicionales']],
      explain: 'Los efectos de red y los nuevos intermediarios explican buena parte del poder digital.' },
    { type: 'tf', q: 'En los productos digitales, el coste de producir una unidad adicional suele ser cercano a cero.', answer: true,
      explain: 'Lo caro es desarrollar el producto; replicarlo cuesta muy poco.' },
    { type: 'mcq', q: '¿Por qué en muchos mercados digitales “el ganador se queda con casi todo”?',
      options: ['Porque los reguladores lo permiten', 'Porque la escala y los efectos de red hacen que el líder sea cada vez más atractivo y eficiente', 'Porque los clientes son fieles por naturaleza', 'Porque los productos digitales son caros'],
      answer: 1,
      explain: 'Más usuarios atraen a más usuarios, y los costes fijos se reparten entre más clientes.' },
    { type: 'num', q: 'En Editorial Lobeira, un libro en papel deja un margen de 45 − 12 = 33 € por ejemplar. Si la versión digital se vende a 30 € con un coste marginal de 1 €, ¿cuál es su margen por unidad?', answer: 29, tol: 0.1, unit: '€',
      explain: '30 − 1 = 29 €. Con un precio menor, el margen por unidad es casi el mismo y llegar a más lectores apenas cuesta.' },
    { type: 'mcq', q: 'En Editorial Lobeira, ¿qué decisión es más sensata?',
      options: ['No lanzar lo digital para proteger el papel', 'Lanzar la biblioteca digital, quizá aliándose con otras editoriales, antes de que una plataforma ajena se quede con la relación con los lectores', 'Bajar el precio del papel', 'Vender los derechos digitales al primer comprador'],
      answer: 1,
      explain: 'Si la canibalización va a ocurrir de todos modos, es mejor que la haga la propia empresa.' },
    { type: 'open', q: '¿Qué partes del negocio de tu empresa tienen coste marginal casi nulo o efectos de red? ¿Cómo podrían aprovecharse o quién podría usarlas contra ti?',
      guide: 'los productos o servicios digitales, los efectos de red que existen o podrían crearse, los intermediarios del sector y el riesgo de que una plataforma se quede con el cliente.' }
  ],
  resumen: [
    'Los negocios digitales tienen costes fijos altos y costes marginales casi nulos.',
    'Los efectos de red hacen que un producto valga más cuantos más usuarios tiene.',
    'La escala, la desintermediación y los costes de cambio dominan la competencia digital.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 14,
  concept: `
<p>Lo digital ha multiplicado las formas de ganar dinero. Estos son los modelos más frecuentes.</p>
<h3>Suscripción</h3>
<p>El cliente paga una cuota periódica (programas informáticos, música, vídeo). Da ingresos recurrentes y previsibles, pero exige retener a los clientes mes a mes.</p>
<h3>Freemium</h3>
<p>Una versión básica gratuita atrae a muchos usuarios y una parte paga por la versión completa. Las tasas de conversión suelen ser bajas, a menudo de un pequeño porcentaje de los usuarios, así que el modelo solo funciona si servir a los usuarios gratuitos cuesta muy poco.</p>
<h3>Marketplace</h3>
<p>Conecta a compradores y vendedores y cobra una <strong>comisión</strong> por transacción (<em>take rate</em>). Su gran reto es el problema del huevo y la gallina: sin vendedores no llegan compradores, y sin compradores no llegan vendedores. Suele resolverse empezando en un nicho o subvencionando a uno de los lados.</p>
<h3>Plataformas y ecosistemas</h3>
<p>Geoffrey Parker, Marshall Van Alstyne y Sangeet Paul Choudary (<em>Platform Revolution</em>, 2016) explican que una plataforma crea valor facilitando interacciones entre terceros, no produciendo ella misma. Las tiendas de aplicaciones de Apple y Google cobran a los desarrolladores comisiones que suelen ser del 15 % o el 30 %.</p>
<h3>Otros</h3>
<p>Publicidad (el usuario no paga, pero sus datos y su atención tienen valor), pago por uso (servicios en la nube) y venta de datos o análisis.</p>
<div class="example">En el modelo freemium, si un millón de usuarios usan el producto gratis y el 4 % se pasa a una versión de pago de 60 € al año, los ingresos son de 2,4 millones de euros. Todo depende de que servir a los 960.000 usuarios gratuitos sea barato.</div>
<div class="key">Elegir el modelo de negocio es elegir quién paga, por qué y cuándo. Cada modelo tiene un reto propio: retener, convertir o conseguir masa crítica.</div>`,
  caso: {
    titulo: 'Taller Digital Mandeo: el mercado de reparaciones',
    situacion: `<p>Una startup quiere crear una plataforma que conecte a talleres mecánicos independientes con conductores que buscan reparaciones con precios transparentes. Cobraría una comisión del 10 % por cada reparación.</p>`,
    dilema: `<p>Los talleres no quieren apuntarse si no hay clientes, y los conductores no usarán la aplicación si no hay talleres cerca. El presupuesto alcanza para una sola ciudad.</p>`,
    pregunta: '¿Cómo resolverías el problema del huevo y la gallina?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada modelo con su reto principal.',
      pairs: [['Suscripción', 'Retener a los clientes cada mes'], ['Freemium', 'Convertir usuarios gratuitos en clientes de pago'], ['Marketplace', 'Conseguir a la vez compradores y vendedores']],
      explain: 'Cada modelo exige gestionar una variable crítica distinta.' },
    { type: 'num', q: 'Un millón de usuarios gratuitos, una conversión del 4 % y una cuota de 60 € al año. ¿Cuántos ingresos anuales genera, en millones de euros?', answer: 2.4, tol: 0.01, unit: 'M€',
      explain: '1.000.000 × 4 % × 60 = 2,4 millones de euros.' },
    { type: 'num', q: 'La plataforma de Taller Digital Mandeo cobra un 10 % de comisión. Si gestiona reparaciones por valor de 3 millones de euros al año, ¿cuántos ingresos obtiene, en miles de euros?', answer: 300, tol: 0.5, unit: 'miles de €',
      explain: '10 % × 3.000.000 = 300.000 €. El valor de las transacciones no son los ingresos de la plataforma.' },
    { type: 'tf', q: 'Según Parker, Van Alstyne y Choudary, una plataforma crea valor sobre todo produciendo ella misma los productos que vende.', answer: false,
      explain: 'Crea valor facilitando interacciones entre terceros, como desarrolladores y usuarios.' },
    { type: 'mcq', q: '¿Cuándo funciona bien el modelo freemium?',
      options: ['Cuando servir a cada usuario gratuito cuesta mucho', 'Cuando servir a los usuarios gratuitos cuesta muy poco y una parte suficiente paga por funciones de valor', 'Cuando todos los usuarios pagan', 'Cuando no hay competencia'],
      answer: 1,
      explain: 'Con conversiones bajas, el coste de los usuarios gratuitos decide si el modelo es viable.' },
    { type: 'mcq', q: 'En Taller Digital Mandeo, ¿qué estrategia de arranque es más sensata?',
      options: ['Lanzar en diez ciudades a la vez', 'Empezar en unos pocos barrios de una ciudad, captar primero talleres con condiciones gratuitas los primeros meses y concentrar el marketing en conductores de esa zona', 'Esperar a tener mil talleres', 'Cobrar a los dos lados desde el primer día'],
      answer: 1,
      explain: 'La densidad en un área pequeña permite alcanzar masa crítica; subvencionar un lado rompe el bloqueo inicial.' },
    { type: 'open', q: '¿Qué modelo de negocio digital podría complementar el modelo actual de tu empresa? ¿Quién pagaría y por qué?',
      guide: 'el modelo elegido, el cliente que paga, el valor que recibe, el reto principal (retención, conversión o masa crítica) y cómo lo probarías a pequeña escala.' }
  ],
  resumen: [
    'Suscripción, freemium, marketplace, plataforma, publicidad y pago por uso son los modelos principales.',
    'Las plataformas crean valor facilitando interacciones entre terceros.',
    'Los marketplaces deben resolver el problema del huevo y la gallina.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 14,
  concept: `
<p>Clayton Christensen, en <em>The Innovator's Dilemma</em> (1997), explicó por qué empresas líderes y bien gestionadas pierden su posición ante recién llegados con productos inicialmente peores.</p>
<h3>Innovación sostenida y disruptiva</h3>
<ul>
<li><strong>Innovación sostenida:</strong> mejora los productos para los mejores clientes del mercado actual. Los líderes suelen ganar estas batallas.</li>
<li><strong>Innovación disruptiva:</strong> empieza con un producto más sencillo, barato o cómodo, que no interesa a los mejores clientes, pero sí a clientes poco atendidos o a quienes no consumían. Mejora con el tiempo hasta que satisface también al mercado principal.</li>
</ul>
<h3>Dos tipos de disrupción</h3>
<ul>
<li><strong>Desde abajo:</strong> se dirige a los clientes menos exigentes, a los que el líder ofrece más de lo que necesitan (las acerías de mini-mills frente a las grandes siderúrgicas integradas).</li>
<li><strong>De nuevo mercado:</strong> crea consumo donde antes no lo había (los ordenadores personales frente a los grandes ordenadores corporativos).</li>
</ul>
<h3>El dilema</h3>
<p>Para el líder, ignorar la disrupción es <strong>racional a corto plazo</strong>: los márgenes son bajos, los clientes actuales no la quieren y el mercado es pequeño. Por eso la ignora hasta que es tarde. Christensen estudió este patrón en la industria de los discos duros, donde cada nueva generación de discos más pequeños fue liderada por empresas nuevas.</p>
<h3>Lo que no es disrupción</h3>
<p>Christensen insistía en que no toda innovación que cambia un sector es disruptiva en su sentido. En 2015 argumentó que Uber no lo era: entró en el mercado principal con un servicio igual o mejor que el de los taxis, no desde abajo ni creando un nuevo mercado.</p>
<div class="example">En 2000, Blockbuster tuvo la oportunidad de comprar Netflix por unos 50 millones de dólares y la rechazó. Netflix empezó enviando DVD por correo a clientes que aceptaban esperar a cambio de comodidad y sin recargos por retraso. En 2010 Blockbuster entró en concurso de acreedores.</div>
<div class="key">La disrupción empieza donde el líder no quiere competir. Para responder, hay que separar el nuevo negocio de la lógica del actual.</div>`,
  caso: {
    titulo: 'Ópticas Saja: las gafas por internet',
    situacion: `<p>Una cadena de ópticas con 300 tiendas ve crecer a una empresa que vende gafas graduadas por internet a un tercio del precio, con una prueba visual en línea básica. Hoy atrae sobre todo a jóvenes con graduaciones sencillas.</p>`,
    dilema: `<p>El consejero delegado dice que “no es nuestra competencia: nuestros clientes quieren asesoramiento”. El director de estrategia teme que, a medida que la tecnología mejore, la startup suba hacia el mercado principal.</p>`,
    pregunta: '¿Qué harías tú?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada tipo de innovación con un ejemplo.',
      pairs: [['Sostenida', 'Un coche de gama alta con más prestaciones para los mejores clientes'], ['Disruptiva desde abajo', 'Acerías pequeñas que empiezan con el acero de menor calidad'], ['Disruptiva de nuevo mercado', 'El ordenador personal frente a los grandes ordenadores']],
      explain: 'La disrupción empieza fuera del foco del líder.' },
    { type: 'mcq', q: '¿Por qué los líderes suelen ignorar las innovaciones disruptivas?',
      options: ['Porque están mal gestionados', 'Porque es racional a corto plazo: márgenes bajos, mercado pequeño y clientes actuales que no las quieren', 'Porque no las conocen', 'Porque son ilegales'],
      answer: 1,
      explain: 'Ese es el dilema: las buenas prácticas de gestión llevan a ignorarlas.' },
    { type: 'tf', q: 'Según Christensen, Uber es un ejemplo de innovación disruptiva en su sentido estricto.', answer: false,
      explain: 'Christensen argumentó que no lo era: entró en el mercado principal con un servicio igual o mejor.' },
    { type: 'num', q: 'Blockbuster pudo comprar Netflix por unos 50 millones de dólares en 2000. Si Netflix llegó a valer unos 150.000 millones, ¿cuántas veces más valía que el precio que Blockbuster rechazó pagar?', answer: 3000, tol: 1, unit: 'veces',
      explain: '150.000 / 50 = 3.000 veces. El dilema del innovador puede costar muy caro.' },
    { type: 'mcq', q: '¿Qué recomendaba Christensen para responder a una disrupción?',
      options: ['Ignorarla hasta que sea grande', 'Crear una unidad separada, con su propia estructura de costes y sus propios clientes, para competir en el nuevo mercado', 'Bajar los precios de todo el catálogo', 'Comprar a todos los competidores'],
      answer: 1,
      explain: 'Dentro de la organización principal, la nueva iniciativa siempre parecerá poco rentable.' },
    { type: 'mcq', q: 'En Ópticas Saja, ¿qué respuesta es más coherente con la teoría?',
      options: ['Ignorar a la startup', 'Bajar el precio en todas las tiendas', 'Crear una marca digital separada para clientes con graduaciones sencillas y usar las tiendas para casos complejos y servicios de salud visual', 'Demandar a la startup'],
      answer: 2,
      explain: 'Una unidad separada puede competir con la lógica del nuevo mercado sin destruir el negocio actual.' },
    { type: 'open', q: '¿Qué empresa o producto podría estar disrumpiendo tu sector desde abajo o creando un nuevo mercado? ¿Cómo responderías?',
      guide: 'el competidor, qué clientes atrae, por qué tu empresa lo ignora, cómo podría mejorar con el tiempo y qué estructura separada crearías.' }
  ],
  resumen: [
    'La innovación disruptiva empieza con productos más sencillos para clientes poco atendidos o nuevos.',
    'Ignorarla es racional a corto plazo para el líder, y por eso la ignora.',
    'Para responder, conviene crear una unidad separada con su propia lógica.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 13,
  concept: `
<p>El <strong>design thinking</strong> es un método de innovación centrado en las personas. Lo popularizaron la consultora IDEO y la d.school de la Universidad de Stanford. Su punto de partida es entender en profundidad a quien va a usar el producto o servicio, antes de pensar en soluciones.</p>
<h3>Cinco fases</h3>
<ol>
<li><strong>Empatizar:</strong> observar y entrevistar a los usuarios en su contexto real.</li>
<li><strong>Definir:</strong> formular el problema desde el punto de vista del usuario (“¿cómo podríamos…?”).</li>
<li><strong>Idear:</strong> generar muchas ideas sin juzgarlas al principio.</li>
<li><strong>Prototipar:</strong> construir versiones rápidas y baratas de las mejores ideas.</li>
<li><strong>Probar:</strong> ponerlas a prueba con usuarios reales y aprender.</li>
</ol>
<p>Las fases no son lineales: a menudo se vuelve atrás a medida que se aprende.</p>
<h3>El doble diamante</h3>
<p>El Design Council británico lo representó como un <strong>doble diamante</strong>: primero se abre el problema (descubrir) y se cierra (definir); después se abren las soluciones (desarrollar) y se cierran (entregar). El error más común es saltar directamente a la solución.</p>
<h3>Lo que aporta</h3>
<ul>
<li>Descubre necesidades que los clientes no saben expresar.</li>
<li>Reduce el riesgo, porque prueba con prototipos baratos antes de invertir mucho.</li>
<li>Combina lo deseable para el usuario, lo viable para el negocio y lo factible técnicamente.</li>
</ul>
<div class="example">Doug Dietz, diseñador de equipos de resonancia magnética en GE, vio a una niña llorar aterrorizada antes de entrar en una de sus máquinas. Tras observar a niños y familias, su equipo convirtió las salas en aventuras (un barco pirata, una nave espacial) con historias que explicaban el ruido y la necesidad de estar quietos. Muchos hospitales informaron de que hubo que sedar a muchos menos niños.</div>
<div class="key">Primero entiende a la persona y define bien el problema; después prototipa barato y aprende rápido.</div>`,
  caso: {
    titulo: 'Ayuntamiento de Ribadeo: el trámite imposible',
    situacion: `<p>Un ayuntamiento ha digitalizado la solicitud de licencias de obra menor, pero solo el 20 % de los vecinos la usa. El resto sigue acudiendo en persona y las colas son largas.</p>`,
    dilema: `<p>El departamento de informática propone añadir más funciones a la web. Una técnica propone observar a vecinos intentando hacer el trámite antes de cambiar nada.</p>`,
    pregunta: '¿Cómo aplicarías el design thinking?'
  },
  ex: [
    { type: 'order', q: 'Ordena las cinco fases del design thinking de la d.school.',
      items: ['Empatizar', 'Definir', 'Idear', 'Prototipar', 'Probar'],
      explain: 'Aunque en la práctica se vuelve atrás a menudo, las fases siguen este orden lógico.' },
    { type: 'mcq', q: '¿Cuál es el error más común que el doble diamante intenta evitar?',
      options: ['Probar demasiado', 'Saltar directamente a la solución sin entender y definir bien el problema', 'Hacer demasiadas entrevistas', 'Prototipar demasiado barato'],
      answer: 1,
      explain: 'El primer diamante existe para abrir y cerrar el problema antes de buscar soluciones.' },
    { type: 'match', q: 'Empareja cada criterio de una buena innovación con su pregunta.',
      pairs: [['Deseable', '¿Lo quieren los usuarios?'], ['Viable', '¿Tiene sentido para el negocio?'], ['Factible', '¿Se puede hacer técnicamente?']],
      explain: 'El design thinking busca la intersección de los tres.' },
    { type: 'tf', q: 'En el design thinking, los prototipos deben ser lo más completos posible antes de enseñarlos a los usuarios.', answer: false,
      explain: 'Deben ser rápidos y baratos, para aprender antes de invertir mucho.' },
    { type: 'num', q: 'El ayuntamiento recibe 5.000 solicitudes al año y solo el 20 % se hace en línea. Si un rediseño sube el uso al 60 %, ¿cuántas visitas presenciales se evitan al año?', answer: 2000, tol: 0.5,
      explain: 'En línea pasan de 1.000 a 3.000: se evitan 2.000 visitas presenciales.' },
    { type: 'mcq', q: 'En el Ayuntamiento de Ribadeo, ¿qué primer paso es más coherente?',
      options: ['Añadir funciones a la web', 'Observar y entrevistar a vecinos mientras intentan hacer el trámite, y definir dónde y por qué se atascan', 'Cerrar la atención presencial', 'Hacer una campaña publicitaria'],
      answer: 1,
      explain: 'Sin entender por qué no se usa, añadir funciones puede empeorarlo.' },
    { type: 'open', q: 'Elige un proceso de tu empresa que frustre a clientes o empleados. Formula el problema como “¿cómo podríamos…?” y describe un prototipo barato que podrías probar esta semana.',
      guide: 'el usuario, lo que observarías, el problema bien definido desde su punto de vista, varias ideas, el prototipo y cómo lo probarías.' }
  ],
  resumen: [
    'El design thinking innova a partir de una comprensión profunda de las personas.',
    'Sus fases son empatizar, definir, idear, prototipar y probar.',
    'Busca soluciones deseables, viables y factibles, probadas con prototipos baratos.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 14,
  concept: `
<p>Eric Ries, en <em>The Lean Startup</em> (2011), propuso tratar cada nuevo producto como un <strong>experimento</strong>. Se inspiró en la producción ajustada de Toyota y en el método de desarrollo de clientes de Steve Blank.</p>
<h3>Construir, medir, aprender</h3>
<p>El ciclo básico consiste en:</p>
<ol>
<li>Formular las <strong>hipótesis</strong> críticas: ¿hay un problema real? ¿Pagarán por resolverlo?</li>
<li><strong>Construir</strong> un producto mínimo viable (<strong>PMV</strong>): lo mínimo necesario para probar la hipótesis.</li>
<li><strong>Medir</strong> el comportamiento real de los clientes, no sus opiniones.</li>
<li><strong>Aprender</strong> y decidir: <strong>perseverar</strong> o <strong>pivotar</strong> (cambiar un elemento fundamental del modelo).</li>
</ol>
<h3>Tipos de PMV</h3>
<ul>
<li><strong>Vídeo o página de aterrizaje:</strong> explica el producto y mide cuántos se apuntan.</li>
<li><strong>Mago de Oz:</strong> el cliente cree usar un servicio automatizado, pero detrás lo hacen personas.</li>
<li><strong>Conserje:</strong> se presta el servicio a mano a unos pocos clientes para aprender.</li>
</ul>
<div class="example">Antes de construir su producto, Dropbox publicó un vídeo de unos tres minutos que mostraba cómo funcionaría. La lista de espera para la versión de prueba pasó de unos 5.000 a unos 75.000 interesados en un día. Nick Swinmurn, fundador de Zappos, comprobó si la gente compraría zapatos por internet fotografiando los de las tiendas de su zona y comprándolos allí cuando alguien hacía un pedido.</div>
<h3>Métricas de verdad</h3>
<p>Ries distingue entre <strong>métricas de vanidad</strong> (descargas totales, visitas) y <strong>métricas accionables</strong> (conversión por cohorte, retención, ingresos por cliente), que permiten saber si un cambio ha funcionado.</p>
<div class="key">No construyas lo que crees que quieren: averigua qué quieren con el experimento más barato posible y mide comportamientos, no opiniones.</div>`,
  caso: {
    titulo: 'Seguros Avia: el seguro por días',
    situacion: `<p>Una aseguradora quiere lanzar un seguro de coche que se paga solo los días que se usa el vehículo. El equipo de producto ha presupuestado 2 millones de euros y 18 meses para desarrollar una aplicación completa conectada al coche.</p>`,
    dilema: `<p>Nadie ha comprobado si los clientes lo quieren ni cuánto pagarían. El director general exige “lanzar un producto perfecto”.</p>`,
    pregunta: '¿Cómo aplicarías la lógica lean startup?'
  },
  ex: [
    { type: 'order', q: 'Ordena el ciclo de la lean startup.',
      items: ['Formular las hipótesis críticas', 'Construir un producto mínimo viable', 'Medir el comportamiento real', 'Aprender y decidir si perseverar o pivotar'],
      explain: 'El objetivo es recorrer el ciclo lo más rápido y barato posible.' },
    { type: 'match', q: 'Empareja cada tipo de PMV con su descripción.',
      pairs: [['Página de aterrizaje', 'Explica el producto y mide cuántos se apuntan'], ['Mago de Oz', 'Parece automático, pero detrás lo hacen personas'], ['Conserje', 'Se presta el servicio a mano a unos pocos clientes']],
      explain: 'Todos permiten aprender sin construir el producto completo.' },
    { type: 'num', q: 'La lista de espera de Dropbox pasó de unos 5.000 a unos 75.000 interesados en un día. ¿Cuántas veces se multiplicó?', answer: 15, tol: 0.1,
      explain: '75.000 / 5.000 = 15 veces. Un vídeo bastó para validar el interés.' },
    { type: 'tf', q: 'Las descargas totales de una aplicación son una métrica accionable para decidir si un cambio ha funcionado.', answer: false,
      explain: 'Es una métrica de vanidad: siempre crece. La conversión o la retención por cohorte son accionables.' },
    { type: 'num', q: 'Una página de aterrizaje recibe 4.000 visitas y 120 personas dejan sus datos para contratar el seguro. ¿Cuál es la tasa de conversión, en %?', answer: 3, tol: 0.05, unit: '%',
      explain: '120 / 4.000 = 3 %. Permite comparar con el umbral fijado antes del experimento.' },
    { type: 'mcq', q: 'En Seguros Avia, ¿qué primer paso es más coherente?',
      options: ['Desarrollar la aplicación completa en 18 meses', 'Probar en pocas semanas una página con precio, ofrecer el seguro a mano a un grupo pequeño de clientes y medir cuántos contratan y cuánto usan el coche', 'Hacer una encuesta preguntando si les gusta la idea', 'Copiar a un competidor'],
      answer: 1,
      explain: 'Se valida la hipótesis crítica (que la gente contratará) con poco dinero y comportamientos reales.' },
    { type: 'open', q: 'Elige una idea de nuevo producto o servicio de tu empresa. ¿Cuál es su hipótesis más arriesgada y qué PMV la probaría en menos de un mes?',
      guide: 'la idea, la hipótesis más arriesgada, el PMV, la métrica accionable, el umbral de éxito fijado de antemano y qué harías según el resultado.' }
  ],
  resumen: [
    'La lean startup trata cada producto como un experimento: construir, medir, aprender.',
    'El producto mínimo viable prueba hipótesis con el menor coste posible.',
    'Hay que medir comportamientos con métricas accionables, no con métricas de vanidad.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 13,
  concept: `
<p>Se dice que los datos son el petróleo del siglo XXI. La comparación es incompleta: el petróleo vale por sí mismo, los datos solo valen si se usan para <strong>decidir mejor o crear algo nuevo</strong>.</p>
<h3>Estrategia defensiva y ofensiva</h3>
<p>Leandro DalleMule y Thomas Davenport (2017) distinguieron dos orientaciones:</p>
<ul>
<li><strong>Defensiva:</strong> minimizar riesgos. Calidad de los datos, seguridad, privacidad, cumplimiento normativo, una única versión de la verdad.</li>
<li><strong>Ofensiva:</strong> crear valor. Conocer mejor al cliente, personalizar, optimizar precios y operaciones, crear nuevos productos.</li>
</ul>
<p>Los sectores muy regulados, como la banca, necesitan más defensa; los sectores muy competitivos, como el comercio, más ataque. Todas las empresas necesitan algo de ambas.</p>
<h3>Los elementos de una estrategia de datos</h3>
<ul>
<li><strong>Casos de uso prioritarios</strong> ligados a decisiones de negocio concretas.</li>
<li><strong>Gobierno del dato:</strong> responsables de cada dominio de datos, definiciones comunes y reglas de calidad.</li>
<li><strong>Arquitectura</strong> que permita integrar y acceder a los datos.</li>
<li><strong>Personas y cultura:</strong> analistas, pero también directivos que pregunten “¿qué dicen los datos?”.</li>
</ul>
<h3>La calidad, primero</h3>
<p>Con datos de mala calidad, los modelos y los informes llevan a malas decisiones. Gartner estimó en 2020 que la mala calidad de los datos cuesta a las organizaciones una media de unos 12,9 millones de dólares al año.</p>
<div class="example">Dos responsables de Netflix, Carlos Gómez-Uribe y Neil Hunt, estimaron en 2015 que su sistema de recomendaciones, junto con la personalización, ahorraba a la empresa más de 1.000 millones de dólares al año al reducir las bajas de suscriptores.</div>
<div class="key">Una estrategia de datos empieza por las decisiones que quieres mejorar, no por la tecnología.</div>`,
  caso: {
    titulo: 'Ferreterías Sor: los datos dormidos',
    situacion: `<p>Una cadena de 80 ferreterías tiene diez años de datos de ventas, una tarjeta de fidelización con 400.000 socios y datos de inventario en tres sistemas que no se comunican. Nadie los usa para decidir.</p>`,
    dilema: `<p>El director de sistemas propone una gran plataforma de datos de 3 millones de euros. La directora comercial quiere empezar por algo concreto: reducir las roturas de stock y personalizar las ofertas a los socios.</p>`,
    pregunta: '¿Qué harías tú?'
  },
  ex: [
    { type: 'match', q: 'Clasifica cada iniciativa como defensiva u ofensiva.',
      pairs: [['Unificar la definición de “cliente activo”', 'Defensiva'], ['Personalizar ofertas según el historial de compra', 'Ofensiva'], ['Controlar el acceso a datos personales', 'Defensiva y de cumplimiento']],
      explain: 'La defensa protege y ordena los datos; el ataque los usa para crear valor.' },
    { type: 'tf', q: 'Una estrategia de datos debería empezar eligiendo la tecnología más avanzada disponible.', answer: false,
      explain: 'Debe empezar por las decisiones de negocio que se quieren mejorar.' },
    { type: 'mcq', q: '¿Qué tipo de empresa necesita, en general, una orientación más defensiva?',
      options: ['Una tienda en línea muy competitiva', 'Un banco muy regulado', 'Una startup de consumo', 'Una agencia de publicidad'],
      answer: 1,
      explain: 'La regulación y los riesgos exigen más control, calidad y cumplimiento.' },
    { type: 'num', q: 'Ferreterías Sor vende 60 millones al año. Si mejorar la previsión reduce las ventas perdidas por roturas de stock del 4 % al 2,5 % de las ventas, ¿cuánto se recupera al año, en millones?', answer: 0.9, tol: 0.01, unit: 'M€',
      explain: '(4 % − 2,5 %) × 60 = 0,9 millones de euros al año.' },
    { type: 'mcq', q: '¿Qué es el gobierno del dato?',
      options: ['Comprar más servidores', 'Definir responsables, definiciones comunes y reglas de calidad para los datos', 'Prohibir el uso de datos', 'Contratar a un científico de datos'],
      answer: 1,
      explain: 'Sin gobierno, cada área tiene su propia versión de la verdad.' },
    { type: 'mcq', q: 'En Ferreterías Sor, ¿qué enfoque es más sensato?',
      options: ['Comprar la plataforma de 3 millones antes de definir casos de uso', 'Empezar por los dos casos de uso concretos, integrar solo los datos que necesitan, medir el resultado y ampliar la arquitectura a medida que se demuestre valor', 'No hacer nada con los datos', 'Vender los datos de los socios'],
      answer: 1,
      explain: 'Los casos de uso concretos financian y orientan la inversión en arquitectura.' },
    { type: 'open', q: '¿Qué tres decisiones de tu empresa mejorarían más con mejores datos? ¿Qué datos harían falta y quién sería responsable?',
      guide: 'las decisiones, los datos necesarios, su calidad actual, el responsable de cada dominio, el valor estimado y por cuál empezarías.' }
  ],
  resumen: [
    'Los datos solo valen si mejoran decisiones o crean productos.',
    'Una estrategia de datos combina defensa (calidad, seguridad, cumplimiento) y ataque (crear valor).',
    'Hay que empezar por casos de uso concretos y cuidar la calidad y el gobierno del dato.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 14,
  concept: `
<p>Un directivo no necesita programar modelos de inteligencia artificial, pero sí entender qué hacen, qué necesitan y dónde fallan.</p>
<h3>Qué es el aprendizaje automático</h3>
<p>La mayor parte de la IA actual es <strong>aprendizaje automático</strong>: en lugar de programar reglas, el sistema aprende patrones a partir de ejemplos.</p>
<ul>
<li><strong>Supervisado:</strong> aprende de ejemplos etiquetados (correos marcados como spam o no) para predecir la etiqueta de casos nuevos.</li>
<li><strong>No supervisado:</strong> encuentra estructuras en datos sin etiquetar, como grupos de clientes parecidos.</li>
<li><strong>Por refuerzo:</strong> aprende probando acciones y recibiendo recompensas, como en los juegos o la robótica.</li>
</ul>
<h3>La IA como predicción barata</h3>
<p>Ajay Agrawal, Joshua Gans y Avi Goldfarb, en <em>Prediction Machines</em> (2018), proponen ver la IA como una tecnología que <strong>abarata la predicción</strong>: completar información que falta a partir de la que se tiene. Cuando la predicción se abarata, aumenta el valor de sus complementos: los datos y, sobre todo, el <strong>juicio humano</strong> para decidir qué hacer con la predicción.</p>
<h3>Límites que hay que conocer</h3>
<ul>
<li><strong>Depende de los datos:</strong> si son escasos, sesgados o no representan el futuro, el modelo falla.</li>
<li><strong>Sobreajuste:</strong> un modelo puede memorizar el pasado y fallar con casos nuevos.</li>
<li><strong>Correlación no es causalidad:</strong> el modelo predice, pero no explica por qué.</li>
<li><strong>La precisión engaña con clases raras:</strong> si solo el 1 % de las operaciones son fraude, un modelo que dice siempre “no es fraude” acierta el 99 % de las veces y no sirve para nada.</li>
</ul>
<div class="example">Los bancos usan modelos de aprendizaje supervisado para detectar operaciones con tarjeta sospechosas en milisegundos. El modelo predice la probabilidad de fraude; las reglas de negocio y las personas deciden si se bloquea la tarjeta, se pide confirmación al cliente o se deja pasar.</div>
<div class="key">La IA abarata la predicción. El valor está en combinarla con buenos datos y buen juicio sobre qué hacer con ella.</div>`,
  caso: {
    titulo: 'Clínicas Vidrios: predecir las citas perdidas',
    situacion: `<p>Una red de clínicas pierde el 15 % de sus citas porque los pacientes no acuden. Un proveedor ofrece un modelo de IA que predice qué pacientes faltarán, con una “precisión del 85 %”.</p>`,
    dilema: `<p>El director de operaciones quiere comprarlo ya. La directora médica pregunta qué significa ese 85 % y qué se hará con las predicciones.</p>`,
    pregunta: '¿Qué preguntas harías tú antes de decidir?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada tipo de aprendizaje con un ejemplo.',
      pairs: [['Supervisado', 'Predecir si un correo es spam a partir de correos etiquetados'], ['No supervisado', 'Agrupar clientes con hábitos de compra parecidos'], ['Por refuerzo', 'Un sistema que aprende a jugar probando y recibiendo recompensas']],
      explain: 'Son las tres grandes familias del aprendizaje automático.' },
    { type: 'mcq', q: 'Según Agrawal, Gans y Goldfarb, ¿qué abarata la IA?',
      options: ['El juicio humano', 'La predicción', 'Los datos', 'La energía'],
      answer: 1,
      explain: 'Al abaratarse la predicción, aumenta el valor de sus complementos, como el juicio humano.' },
    { type: 'num', q: 'Si solo el 15 % de las citas se pierden, ¿qué porcentaje de aciertos tendría un modelo que dijera siempre “el paciente acudirá”?', answer: 85, tol: 0.1, unit: '%',
      explain: '100 − 15 = 85 %. ¡La misma “precisión” que ofrece el proveedor, sin detectar ninguna cita perdida!' },
    { type: 'tf', q: 'Un modelo de IA que predice bien también explica las causas de lo que predice.', answer: false,
      explain: 'Predecir no es explicar. El modelo encuentra correlaciones, no necesariamente causas.' },
    { type: 'mcq', q: '¿Qué es el sobreajuste?',
      options: ['Que el modelo es demasiado sencillo', 'Que el modelo memoriza los datos del pasado y falla con casos nuevos', 'Que el modelo tarda mucho en calcular', 'Que los datos son demasiados'],
      answer: 1,
      explain: 'Por eso los modelos se evalúan con datos que no han visto durante el entrenamiento.' },
    { type: 'mcq', q: 'En Clínicas Vidrios, ¿qué pregunta es más importante antes de comprar?',
      options: ['¿De qué color es la interfaz?', '¿Cuántas de las citas que realmente se pierden detecta el modelo, cuántas falsas alarmas da, y qué acción tomaremos con cada predicción (recordatorio, llamada, doble cita)?', '¿Cuántos clientes tiene el proveedor?', '¿Usa la última tecnología?'],
      answer: 1,
      explain: 'El 85 % de aciertos puede no significar nada. Lo que importa es detectar las faltas y saber qué hacer con la predicción.' },
    { type: 'open', q: '¿Qué predicción, si fuera más barata y precisa, cambiaría más una decisión importante de tu empresa? ¿Qué juicio humano seguiría siendo necesario?',
      guide: 'la decisión, lo que habría que predecir, los datos disponibles, cómo se mediría el acierto, qué acción se tomaría y qué parte debe decidir una persona.' }
  ],
  resumen: [
    'La mayor parte de la IA actual es aprendizaje automático: supervisado, no supervisado o por refuerzo.',
    'La IA abarata la predicción y aumenta el valor del juicio humano.',
    'Los modelos dependen de los datos, pueden sobreajustarse y su precisión puede engañar.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 14,
  concept: `
<p>La <strong>IA generativa</strong> crea contenido nuevo (texto, imágenes, código, audio) a partir de instrucciones en lenguaje natural. Se basa en grandes modelos de lenguaje que se apoyan en la arquitectura <em>transformer</em>, presentada por investigadores de Google en 2017. ChatGPT, lanzado en noviembre de 2022, alcanzó unos 100 millones de usuarios en unos dos meses.</p>
<h3>Qué dice la evidencia sobre productividad</h3>
<ul>
<li>Erik Brynjolfsson, Danielle Li y Lindsey Raymond (2023) estudiaron a más de 5.000 agentes de atención al cliente: con un asistente de IA resolvieron de media un <strong>14 % más</strong> de consultas por hora, y los menos experimentados, alrededor de un 34 % más.</li>
<li>Un experimento de Harvard y Boston Consulting Group (Dell'Acqua y otros, 2023) con 758 consultores mostró una <strong>frontera irregular</strong>: en tareas dentro de las capacidades de la IA, quienes la usaban completaban más tareas, más deprisa y con mejor calidad; en una tarea fuera de esas capacidades, acertaban menos que quienes no la usaban.</li>
</ul>
<h3>Casos de uso de valor</h3>
<p>Atención al cliente, redacción de primeros borradores, resumen de documentos, búsqueda en el conocimiento interno, ayuda a la programación, análisis de contratos o generación de contenido de marketing. Los mejores casos combinan <strong>tareas frecuentes</strong>, <strong>errores tolerables o fáciles de revisar</strong> y <strong>una persona que supervisa</strong>.</p>
<h3>Riesgos</h3>
<ul>
<li><strong>Alucinaciones:</strong> respuestas falsas expresadas con seguridad.</li>
<li><strong>Confidencialidad:</strong> datos de la empresa introducidos en herramientas externas.</li>
<li><strong>Propiedad intelectual</strong> del contenido usado y generado.</li>
<li><strong>Exceso de confianza</strong> de los usuarios.</li>
</ul>
<div class="example">En 2023, un abogado de Nueva York presentó ante un tribunal un escrito con sentencias inventadas por ChatGPT, y fue sancionado. En 2024, un tribunal canadiense obligó a Air Canada a respetar una política de reembolsos que su chatbot había inventado: la empresa responde de lo que dice su asistente.</div>
<div class="key">La IA generativa aumenta mucho la productividad dentro de su frontera de capacidades. Fuera de ella, sin supervisión, puede empeorar los resultados.</div>`,
  caso: {
    titulo: 'Asesoría Fiscal Tea: el asistente para clientes',
    situacion: `<p>Una asesoría con 60 profesionales quiere usar IA generativa. Algunos empleados ya usan herramientas gratuitas con documentos de clientes, sin que la dirección lo sepa.</p>`,
    dilema: `<p>El socio director propone lanzar un chatbot que responda directamente a los clientes sobre su declaración. Otra socia propone empezar con usos internos supervisados.</p>`,
    pregunta: '¿Qué harías tú?'
  },
  ex: [
    { type: 'num', q: 'Un equipo resuelve 1.000 consultas por hora. Con un asistente de IA que aumenta la productividad un 14 %, ¿cuántas resolvería?', answer: 1140, tol: 0.5,
      explain: '1.000 × 1,14 = 1.140 consultas por hora, el efecto medio del estudio de Brynjolfsson, Li y Raymond.' },
    { type: 'mcq', q: '¿Qué mostró el experimento de la “frontera irregular” con consultores de BCG?',
      options: ['Que la IA mejora todas las tareas', 'Que la IA mejora mucho las tareas dentro de sus capacidades, pero puede empeorar los resultados en tareas fuera de ellas', 'Que la IA no sirve para consultores', 'Que solo los expertos se benefician'],
      answer: 1,
      explain: 'El reto es saber qué tareas están a cada lado de la frontera.' },
    { type: 'tf', q: 'Según el estudio de Brynjolfsson, Li y Raymond, los agentes menos experimentados fueron los que más mejoraron con la IA.', answer: true,
      explain: 'Mejoraron alrededor de un 34 %, frente al 14 % de media: la IA transmitía buenas prácticas de los mejores.' },
    { type: 'match', q: 'Empareja cada riesgo con un ejemplo.',
      pairs: [['Alucinación', 'Un escrito judicial con sentencias inventadas'], ['Confidencialidad', 'Subir documentos de clientes a una herramienta gratuita externa'], ['Responsabilidad', 'Air Canada obligada a respetar lo que dijo su chatbot']],
      explain: 'Son riesgos reales que ya han tenido consecuencias legales.' },
    { type: 'mcq', q: '¿Qué rasgos tiene un buen caso de uso inicial de IA generativa?',
      options: ['Decisiones únicas e irreversibles', 'Tareas frecuentes, errores fáciles de revisar y una persona que supervisa', 'Respuestas directas a clientes sin revisión', 'Tareas que nadie entiende'],
      answer: 1,
      explain: 'Así se capturan ganancias de productividad con riesgos controlados.' },
    { type: 'mcq', q: 'En Asesoría Fiscal Tea, ¿qué secuencia es más sensata?',
      options: ['Lanzar el chatbot para clientes ya', 'Prohibir toda la IA', 'Ofrecer una herramienta segura con contrato que proteja los datos, aprobar una política de uso, empezar con borradores y resúmenes revisados por profesionales y valorar después usos para clientes', 'Dejar que cada empleado use lo que quiera'],
      answer: 2,
      explain: 'Resuelve el uso no autorizado, protege los datos y empieza por casos con supervisión.' },
    { type: 'open', q: 'Elige tres tareas de tu equipo. ¿Cuáles están dentro de la frontera de la IA generativa y cuáles fuera? ¿Cómo empezarías?',
      guide: 'las tareas, su frecuencia, el coste de un error, cómo se revisaría el resultado, los datos implicados y un piloto concreto con su métrica de éxito.' }
  ],
  resumen: [
    'La IA generativa crea contenido y ya muestra mejoras de productividad medibles.',
    'Su frontera de capacidades es irregular: fuera de ella puede empeorar los resultados.',
    'Hay que gestionar alucinaciones, confidencialidad, propiedad intelectual y responsabilidad.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 14,
  concept: `
<p>En el módulo de ética viste los niveles de riesgo del Reglamento europeo de IA. Aquí vemos cómo se <strong>gobierna</strong> la IA en la práctica.</p>
<h3>El Reglamento europeo: calendario y papeles</h3>
<p>El Reglamento (UE) 2024/1689 entró en vigor en agosto de 2024 y se aplica por etapas: las prácticas prohibidas y la obligación de <strong>alfabetización en IA</strong> del personal, desde febrero de 2025; las obligaciones de los modelos de uso general, desde agosto de 2025; la mayor parte de las obligaciones de alto riesgo, a partir de 2026, aunque la Comisión propuso a finales de 2025 aplazar algunas. Distingue papeles:</p>
<ul>
<li><strong>Proveedor:</strong> quien desarrolla el sistema y lo comercializa. Tiene las obligaciones más exigentes.</li>
<li><strong>Responsable del despliegue:</strong> la empresa que lo usa. Debe usarlo según las instrucciones, asegurar la supervisión humana, vigilar su funcionamiento y, en algunos casos, evaluar su impacto en los derechos fundamentales.</li>
</ul>
<h3>Marcos de gestión de riesgos</h3>
<ul>
<li>El <strong>marco de gestión de riesgos de IA del NIST</strong> (Estados Unidos, 2023) propone cuatro funciones: <strong>gobernar</strong>, <strong>mapear</strong> (entender el contexto y los riesgos), <strong>medir</strong> y <strong>gestionar</strong>.</li>
<li>La norma <strong>ISO/IEC 42001</strong> (2023) permite certificar un sistema de gestión de la IA, como la ISO 27001 en seguridad de la información.</li>
</ul>
<h3>Lo que debe asegurar la dirección</h3>
<ol>
<li>Un <strong>inventario</strong> de todos los sistemas de IA en uso, incluidos los de proveedores.</li>
<li>Una <strong>clasificación por riesgo</strong> de cada uno.</li>
<li><strong>Responsables</strong> claros y un comité que apruebe los usos de mayor riesgo.</li>
<li><strong>Controles</strong> proporcionados: pruebas, supervisión humana, registros, revisión periódica.</li>
<li><strong>Formación</strong> de las personas que usan la IA.</li>
</ol>
<div class="key">Gobernar la IA es saber qué sistemas tienes, cuánto riesgo tiene cada uno, quién responde y qué controles se aplican.</div>`,
  caso: {
    titulo: 'Trabajo Temporal Ladra: la IA que selecciona',
    situacion: `<p>Una empresa de trabajo temporal usa una herramienta de un proveedor que analiza currículos y ordena a los candidatos. También usa IA para redactar ofertas y un chatbot para responder a candidatos. No existe ningún inventario ni política.</p>`,
    dilema: `<p>El director general cree que, como la herramienta es de un proveedor, la responsabilidad es del proveedor.</p>`,
    pregunta: '¿Qué le dirías y qué harías tú?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada papel del Reglamento europeo de IA con una obligación típica.',
      pairs: [['Proveedor', 'Diseñar y documentar el sistema con gestión de riesgos y calidad de datos'], ['Responsable del despliegue', 'Usarlo según las instrucciones con supervisión humana'], ['Toda la organización que usa IA', 'Asegurar la alfabetización en IA de su personal']],
      explain: 'El usuario también tiene obligaciones, no solo quien desarrolla el sistema.' },
    { type: 'order', q: 'Ordena las cuatro funciones del marco de riesgos de IA del NIST tal como se presentan.',
      items: ['Gobernar', 'Mapear', 'Medir', 'Gestionar'],
      explain: 'Gobernar es transversal; mapear, medir y gestionar se aplican a cada sistema.' },
    { type: 'tf', q: 'Si una empresa usa un sistema de IA de alto riesgo desarrollado por un proveedor, no tiene ninguna obligación según el Reglamento europeo.', answer: false,
      explain: 'Como responsable del despliegue debe, entre otras cosas, usarlo correctamente, asegurar la supervisión humana y vigilar su funcionamiento.' },
    { type: 'mcq', q: '¿Qué permite la norma ISO/IEC 42001?',
      options: ['Programar modelos de IA', 'Certificar un sistema de gestión de la IA en la organización', 'Evitar el Reglamento europeo', 'Medir la velocidad de los modelos'],
      answer: 1,
      explain: 'Es para la IA lo que la ISO 27001 es para la seguridad de la información.' },
    { type: 'num', q: 'Una empresa inventaría 40 sistemas de IA: 2 de alto riesgo, 8 de riesgo limitado y el resto mínimo. ¿Qué porcentaje es de alto riesgo?', answer: 5, tol: 0.05, unit: '%',
      explain: '2 / 40 = 5 %. Clasificar permite concentrar los controles donde más importan.' },
    { type: 'mcq', q: 'En Trabajo Temporal Ladra, ¿qué es lo prioritario?',
      options: ['Nada, el proveedor es responsable', 'Hacer un inventario, clasificar la herramienta de selección como alto riesgo, pedir al proveedor su documentación, establecer supervisión humana en las decisiones y formar al personal', 'Prohibir toda la IA', 'Cambiar de proveedor sin analizar nada'],
      answer: 1,
      explain: 'La selección de personal es un uso de alto riesgo, y la empresa que la usa tiene obligaciones propias.' },
    { type: 'open', q: 'Haz un primer inventario de los sistemas de IA que usa tu organización, incluidos los de proveedores. ¿Cuál tiene más riesgo y quién responde de él?',
      guide: 'los sistemas, para qué se usan, a quién afectan, su nivel de riesgo, el responsable, los controles actuales y los que faltan.' }
  ],
  resumen: [
    'El Reglamento europeo de IA se aplica por etapas y distingue proveedores y responsables del despliegue.',
    'El marco del NIST (gobernar, mapear, medir, gestionar) y la ISO/IEC 42001 ayudan a gestionar los riesgos.',
    'La dirección debe asegurar inventario, clasificación, responsables, controles y formación.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 14,
  concept: `
<p>La ciberseguridad ya no es un asunto técnico del departamento de sistemas: es un <strong>riesgo de negocio</strong> que puede paralizar la empresa, y la dirección y el consejo deben supervisarlo.</p>
<h3>La magnitud del riesgo</h3>
<ul>
<li>El informe anual de IBM estimó que el coste medio de una brecha de datos en 2024 fue de unos <strong>4,9 millones de dólares</strong> en el mundo.</li>
<li>El informe de Verizon de 2024 indica que alrededor de dos tercios de las brechas tienen un <strong>componente humano</strong>: errores, robo de credenciales o engaños como el phishing.</li>
</ul>
<div class="example">En 2017, el programa malicioso NotPetya paralizó la naviera Maersk: tuvo que reinstalar miles de ordenadores y servidores, y estimó el coste en unos 300 millones de dólares. En 2021, un ataque de ransomware obligó a parar el oleoducto Colonial Pipeline, que abastece de combustible a buena parte de la costa este de Estados Unidos; la empresa pagó un rescate de unos 4,4 millones de dólares.</div>
<h3>El marco del NIST</h3>
<p>El marco de ciberseguridad del NIST, en su versión 2.0 (2024), organiza la gestión en seis funciones: <strong>gobernar, identificar, proteger, detectar, responder y recuperar</strong>.</p>
<h3>La directiva NIS2</h3>
<p>La directiva europea NIS2 (2022) amplía las obligaciones de ciberseguridad a muchos más sectores y empresas, exige notificar los incidentes significativos en plazos cortos (un primer aviso en 24 horas) y establece que los <strong>órganos de dirección</strong> deben aprobar las medidas de gestión del riesgo, supervisarlas y formarse, con posible responsabilidad si no lo hacen.</p>
<h3>Lo que debe preguntar la dirección</h3>
<ul>
<li>¿Cuáles son nuestros activos más críticos y qué pasaría si dejaran de funcionar?</li>
<li>¿Tenemos copias de seguridad aisladas y probadas?</li>
<li>¿Cuánto tardaríamos en recuperarnos? ¿Lo hemos ensayado?</li>
<li>¿Quién decide si se paga un rescate y con qué criterios?</li>
</ul>
<div class="key">La pregunta no es si sufriremos un ciberataque, sino cuándo y cómo de rápido nos recuperaremos.</div>`,
  caso: {
    titulo: 'Transportes Cubia: el lunes sin sistemas',
    situacion: `<p>Una empresa de transporte de mercancías sufre un ataque de ransomware un lunes a las 6 de la mañana. Los sistemas de planificación de rutas están cifrados y 400 camiones no saben adónde ir. Los atacantes piden 2 millones de euros.</p>`,
    dilema: `<p>Las copias de seguridad están conectadas a la misma red y no se sabe si también están cifradas. Nunca se ha ensayado un plan de respuesta.</p>`,
    pregunta: '¿Qué harías tú en las primeras horas? ¿Y qué cambiarías después?'
  },
  ex: [
    { type: 'order', q: 'Ordena las seis funciones del marco de ciberseguridad del NIST 2.0.',
      items: ['Gobernar', 'Identificar', 'Proteger', 'Detectar', 'Responder', 'Recuperar'],
      explain: 'La versión 2.0 añadió la función de gobernar a las cinco originales.' },
    { type: 'tf', q: 'Según la directiva NIS2, los órganos de dirección deben aprobar y supervisar las medidas de ciberseguridad y pueden responder si no lo hacen.', answer: true,
      explain: 'La ciberseguridad pasa a ser una responsabilidad expresa de la alta dirección.' },
    { type: 'mcq', q: '¿Qué indica el informe de Verizon sobre el origen de las brechas?',
      options: ['Que casi todas son ataques de estados', 'Que alrededor de dos tercios tienen un componente humano: errores, credenciales robadas o engaños', 'Que solo afectan a grandes empresas', 'Que se deben a fallos de hardware'],
      answer: 1,
      explain: 'Por eso la formación y la cultura son tan importantes como la tecnología.' },
    { type: 'num', q: 'Transportes Cubia factura 120 millones al año, unos 0,33 millones al día. Si la recuperación tarda 10 días y se pierde la mitad de la facturación diaria, ¿cuánto se pierde en millones? (Redondea a un decimal.)', answer: 1.7, tol: 0.06, unit: 'M€',
      explain: '0,33 × 0,5 × 10 ≈ 1,65, es decir, unos 1,7 millones, sin contar penalizaciones ni reputación.' },
    { type: 'match', q: 'Empareja cada medida con la función del NIST a la que pertenece.',
      pairs: [['Hacer un inventario de activos críticos', 'Identificar'], ['Activar la autenticación en dos pasos', 'Proteger'], ['Restaurar sistemas desde copias aisladas', 'Recuperar']],
      explain: 'Cada medida refuerza una fase de la gestión del riesgo.' },
    { type: 'mcq', q: 'En Transportes Cubia, ¿cuál es la primera prioridad?',
      options: ['Pagar el rescate de inmediato', 'Aislar los sistemas afectados, activar un equipo de respuesta con expertos, comprobar el estado de las copias, notificar a las autoridades en plazo y mantener la operación con procedimientos manuales', 'Esperar a ver si los atacantes bajan el precio', 'No decir nada a los clientes'],
      answer: 1,
      explain: 'Contener, evaluar y notificar es lo primero. Pagar no garantiza recuperar los datos y financia a los atacantes.' },
    { type: 'open', q: 'Si tu empresa sufriera un ransomware mañana, ¿qué sistemas dejarían de funcionar, cuánto tardaríais en recuperaros y quién tomaría las decisiones?',
      guide: 'los activos críticos, el impacto por día, el estado de las copias de seguridad, el plan de respuesta, quién decide, las notificaciones obligatorias y qué ensayarías.' }
  ],
  resumen: [
    'La ciberseguridad es un riesgo de negocio que la dirección debe supervisar.',
    'El marco del NIST tiene seis funciones: gobernar, identificar, proteger, detectar, responder y recuperar.',
    'La NIS2 hace responsable a la dirección; las copias aisladas y los ensayos son esenciales.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 14,
  concept: `
<p>La transformación digital no consiste en comprar tecnología, sino en <strong>cambiar cómo la empresa crea valor</strong> gracias a ella. Por eso es, sobre todo, un problema de liderazgo y de cambio organizativo.</p>
<h3>Por qué fracasan tantas</h3>
<p>Varias consultoras, como BCG y McKinsey, estiman que alrededor del 70 % de las transformaciones digitales no alcanzan sus objetivos. Las causas más frecuentes no son técnicas:</p>
<ul>
<li>Falta de una ambición clara ligada a la estrategia.</li>
<li>Proyectos tecnológicos aislados, sin cambiar procesos ni formas de trabajar.</li>
<li>Falta de talento digital y de patrocinio de la alta dirección.</li>
<li>Sistemas heredados difíciles de integrar.</li>
</ul>
<h3>Los maestros digitales</h3>
<p>George Westerman, Didier Bonnet y Andrew McAfee, en <em>Leading Digital</em> (2014), estudiaron más de 400 grandes empresas. Las que llamaron <strong>maestros digitales</strong> combinaban dos capacidades: <strong>capacidades digitales</strong> (en la experiencia del cliente, las operaciones y el modelo de negocio) y <strong>capacidades de liderazgo</strong> (visión, compromiso de las personas, gobierno y relación entre negocio y tecnología). Eran más rentables que sus competidores.</p>
<h3>Cómo se lidera</h3>
<ol>
<li>Definir una <strong>ambición</strong> concreta y ligada al cliente.</li>
<li>Elegir pocos <strong>dominios</strong> donde transformar procesos completos, de principio a fin.</li>
<li>Crear <strong>equipos mixtos</strong> de negocio y tecnología con autonomía.</li>
<li>Modernizar la <strong>tecnología</strong> por etapas.</li>
<li>Desarrollar el <strong>talento</strong> y medir resultados de negocio, no proyectos entregados.</li>
</ol>
<div class="example">Domino's Pizza se definió hacia 2010 como “una empresa de tecnología que vende pizzas”. Invirtió en pedidos por internet, aplicaciones y seguimiento del pedido. En pocos años, más de la mitad de sus ventas en Estados Unidos llegaban por canales digitales, y su acción se convirtió en una de las más rentables de la bolsa estadounidense en esa década. El banco DBS, de Singapur, emprendió una transformación parecida con el objetivo de “hacer la banca invisible”.</div>
<div class="key">La transformación digital es un cambio de modelo y de organización, liderado por la dirección, no un proyecto del departamento de sistemas.</div>`,
  caso: {
    titulo: 'Seguros Nervión: veinte proyectos y ningún cambio',
    situacion: `<p>Una aseguradora tradicional lleva tres años con un “plan de transformación digital”: veinte proyectos tecnológicos, una aplicación que pocos clientes usan y un gasto de 40 millones de euros. La experiencia del cliente al dar parte de un siniestro sigue siendo lenta y en papel.</p>`,
    dilema: `<p>El consejo pide resultados. El director de tecnología propone un nuevo plan con otros veinte proyectos. El nuevo consejero delegado quiere replantearlo todo.</p>`,
    pregunta: '¿Cómo replantearías tú la transformación?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada capacidad de los maestros digitales con un ejemplo.',
      pairs: [['Capacidad digital en la experiencia del cliente', 'Dar parte de un siniestro desde el móvil en minutos'], ['Capacidad digital en las operaciones', 'Automatizar la tramitación de siniestros sencillos'], ['Capacidad de liderazgo', 'Una visión clara compartida por la dirección']],
      explain: 'Westerman, Bonnet y McAfee encontraron que hacían falta las dos dimensiones.' },
    { type: 'mcq', q: '¿Cuál es la causa más frecuente del fracaso de las transformaciones digitales?',
      options: ['La tecnología elegida', 'Problemas de liderazgo y organización: ambición poco clara, proyectos aislados y falta de cambio en los procesos', 'El precio del hardware', 'La normativa'],
      answer: 1,
      explain: 'La tecnología rara vez es el problema principal.' },
    { type: 'tf', q: 'Una transformación digital consiste sobre todo en ejecutar muchos proyectos tecnológicos.', answer: false,
      explain: 'Consiste en cambiar cómo se crea valor: procesos, modelo y forma de trabajar.' },
    { type: 'num', q: 'Si el 70 % de las transformaciones no alcanza sus objetivos, ¿cuántas de cada 20 sí los alcanzan?', answer: 6, tol: 0.1,
      explain: '30 % × 20 = 6. La mayoría no llega: hay que gestionarlas como un cambio profundo.' },
    { type: 'mcq', q: '¿Qué significa transformar un dominio “de principio a fin”?',
      options: ['Comprar un programa nuevo para un departamento', 'Rediseñar un proceso completo desde el punto de vista del cliente, con todas las áreas implicadas, por ejemplo, la gestión de un siniestro', 'Digitalizar los documentos en papel', 'Cambiar la web'],
      answer: 1,
      explain: 'El valor aparece cuando cambia toda la experiencia, no una pieza aislada.' },
    { type: 'mcq', q: 'En Seguros Nervión, ¿qué replanteamiento es más sensato?',
      options: ['Aprobar otros veinte proyectos', 'Definir una ambición ligada al cliente, concentrarse en dos o tres dominios como la gestión de siniestros con equipos mixtos y medir resultados de negocio', 'Abandonar lo digital', 'Externalizar toda la tecnología'],
      answer: 1,
      explain: 'Menos proyectos, más profundos y medidos por su impacto en clientes y resultados.' },
    { type: 'open', q: '¿Qué dominio de tu empresa transformarías primero de principio a fin? ¿Qué resultado de negocio medirías?',
      guide: 'el dominio, la experiencia actual del cliente o del empleado, cómo sería la nueva, el equipo mixto necesario, la tecnología, los obstáculos y la métrica de éxito.' }
  ],
  resumen: [
    'La transformación digital es un cambio de modelo y de organización, no un conjunto de proyectos tecnológicos.',
    'Los maestros digitales combinan capacidades digitales y de liderazgo.',
    'Conviene concentrarse en pocos dominios, con equipos mixtos y métricas de negocio.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 13,
  concept: `
<p>Una empresa debe <strong>explotar</strong> su negocio actual (ser eficiente, mejorar, satisfacer a sus clientes) y a la vez <strong>explorar</strong> negocios futuros (experimentar, asumir riesgos, aceptar fracasos). James March (1991) mostró que ambas lógicas compiten por los mismos recursos y que las organizaciones tienden a favorecer la explotación, porque da resultados más seguros y rápidos.</p>
<h3>La organización ambidiestra</h3>
<p>Charles O'Reilly y Michael Tushman (2004) estudiaron 35 intentos de grandes empresas de lanzar innovaciones radicales. Las que usaron una estructura <strong>ambidiestra</strong> (unidades de exploración separadas, con sus propios procesos y cultura, pero integradas en la alta dirección) alcanzaron sus objetivos en más del 90 % de los casos; con otras estructuras, los resultados fueron mucho peores.</p>
<h3>Dos formas de ambidestreza</h3>
<ul>
<li><strong>Estructural:</strong> unidades separadas para explorar y explotar, coordinadas por la alta dirección.</li>
<li><strong>Contextual:</strong> Cristina Gibson y Julian Birkinshaw (2004) describieron organizaciones donde las mismas personas reparten su tiempo entre ambas tareas, gracias a una cultura que combina disciplina y apoyo.</li>
</ul>
<h3>Los tres horizontes</h3>
<p>McKinsey propuso gestionar a la vez tres horizontes: <strong>H1</strong>, defender y ampliar el negocio actual; <strong>H2</strong>, desarrollar negocios emergentes; <strong>H3</strong>, crear opciones para el futuro. Google popularizó una regla parecida para repartir esfuerzos: alrededor del 70 % al negocio principal, el 20 % a negocios adyacentes y el 10 % a apuestas transformadoras.</p>
<div class="example">Cuando la prensa en papel empezó a perder lectores, el periódico estadounidense <em>USA Today</em> creó una unidad digital separada, con su propio equipo y cultura, pero conectada a la redacción a través de la alta dirección, que compartía contenidos y marca. O'Reilly y Tushman lo citan como ejemplo de ambidestreza estructural.</div>
<div class="key">Explotar y explorar exige lógicas distintas. La alta dirección debe protegerlas por separado y a la vez integrarlas.</div>`,
  caso: {
    titulo: 'Agua Mineral Eo: la nueva unidad',
    situacion: `<p>Una empresa de agua embotellada quiere explorar nuevos negocios: dispensadores conectados para oficinas y bebidas funcionales. Ha creado un equipo de cinco personas dentro del departamento comercial.</p>`,
    dilema: `<p>Después de un año, el equipo dedica la mayor parte de su tiempo a apoyar las ventas del negocio actual, sus proyectos se evalúan con los mismos indicadores de margen y no ha lanzado nada.</p>`,
    pregunta: '¿Qué cambiarías tú?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada lógica con sus rasgos.',
      pairs: [['Explotación', 'Eficiencia, mejora continua y resultados previsibles'], ['Exploración', 'Experimentación, riesgo y aprendizaje'], ['Ambidestreza', 'Hacer ambas cosas a la vez con integración en la cúpula']],
      explain: 'March mostró que ambas compiten por los mismos recursos.' },
    { type: 'num', q: 'Una empresa reparte 50 millones de inversión con la regla 70-20-10. ¿Cuántos millones dedica a apuestas transformadoras?', answer: 5, tol: 0.01, unit: 'M€',
      explain: '10 % × 50 = 5 millones. El 70 % (35 millones) va al negocio principal y el 20 % (10 millones) a negocios adyacentes.' },
    { type: 'tf', q: 'Según March, las organizaciones tienden a favorecer la exploración porque da resultados más rápidos.', answer: false,
      explain: 'Tienden a favorecer la explotación, que da resultados más seguros y rápidos.' },
    { type: 'mcq', q: '¿Qué caracteriza a la ambidestreza estructural?',
      options: ['Que todos hacen de todo sin coordinación', 'Unidades separadas para explorar y explotar, integradas por la alta dirección', 'Externalizar toda la innovación', 'Eliminar el negocio actual'],
      answer: 1,
      explain: 'La separación protege a la exploración; la integración permite aprovechar los recursos comunes.' },
    { type: 'order', q: 'Ordena los tres horizontes de McKinsey, del más cercano al más lejano.',
      items: ['Defender y ampliar el negocio actual', 'Desarrollar negocios emergentes', 'Crear opciones para el futuro'],
      explain: 'Hay que gestionar los tres a la vez, no uno detrás de otro.' },
    { type: 'mcq', q: 'En Agua Mineral Eo, ¿qué cambio es más coherente con la ambidestreza?',
      options: ['Disolver el equipo', 'Sacar el equipo del departamento comercial, darle presupuesto y métricas de aprendizaje propias y hacerlo depender de un miembro del comité de dirección', 'Darle más objetivos de ventas', 'Duplicar el equipo dentro del departamento comercial'],
      answer: 1,
      explain: 'Dentro del negocio actual, la exploración siempre pierde. Necesita protección y conexión con la cúpula.' },
    { type: 'open', q: '¿Cómo reparte tu empresa sus recursos entre explotar y explorar? ¿Qué cambiarías?',
      guide: 'el porcentaje aproximado dedicado a cada horizonte, dónde se hace la exploración, con qué métricas se evalúa, quién la protege y qué cambio propondrías.' }
  ],
  resumen: [
    'Explotar y explorar compiten por los recursos, y la explotación suele ganar.',
    'La ambidestreza separa las unidades de exploración y las integra en la alta dirección.',
    'Los tres horizontes y la regla 70-20-10 ayudan a repartir el esfuerzo.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 13,
  concept: `
<p>Henry Chesbrough acuñó en 2003 el término <strong>innovación abierta</strong>: las empresas pueden y deben usar ideas externas además de las internas, y llevar sus propias ideas al mercado también por caminos externos (licencias, empresas derivadas, alianzas).</p>
<h3>Formas de colaborar con el ecosistema</h3>
<ul>
<li><strong>Búsqueda de tecnología y retos abiertos:</strong> publicar problemas para que los resuelvan terceros.</li>
<li><strong>Aceleradoras e incubadoras corporativas:</strong> programas para startups relacionadas con el negocio.</li>
<li><strong>Cliente de startups</strong> (<em>venture client</em>): la empresa compra y prueba productos de startups para resolver problemas propios, sin necesidad de invertir en ellas.</li>
<li><strong>Capital riesgo corporativo:</strong> invertir en startups estratégicas, con fondos propios o junto a otros inversores.</li>
<li><strong>Adquisiciones</strong> de startups para incorporar tecnología o talento.</li>
</ul>
<div class="example">En los años 2000, Procter &amp; Gamble lanzó el programa Connect + Develop con el objetivo de que la mitad de sus innovaciones tuvieran un componente externo. En España, Telefónica creó en 2011 Wayra, una aceleradora que ha invertido en cientos de startups de varios países.</div>
<h3>Por qué fracasan muchas colaboraciones</h3>
<ul>
<li><strong>Diferencias de ritmo:</strong> una startup necesita decisiones en semanas, y la gran empresa tarda meses.</li>
<li>Procesos de compras y jurídicos pensados para grandes proveedores.</li>
<li>Falta de un <strong>problema de negocio claro</strong> y de un responsable interno que adopte la solución.</li>
<li>Programas que buscan imagen de innovación más que resultados.</li>
</ul>
<h3>La ley de potencias</h3>
<p>En capital riesgo, unos pocos éxitos explican la mayor parte de los retornos: la mayoría de las inversiones se pierden o devuelven poco. Por eso hace falta una cartera amplia y paciencia.</p>
<div class="key">La innovación abierta funciona cuando parte de problemas de negocio claros, tiene un responsable interno y adapta los procesos al ritmo de las startups.</div>`,
  caso: {
    titulo: 'Construcciones Limia: el programa de startups',
    situacion: `<p>Una constructora lanzó hace dos años un programa de aceleración de startups con mucha repercusión mediática. Ha trabajado con 30 startups, pero ninguna solución se ha implantado en sus obras.</p>`,
    dilema: `<p>Las startups se quejan de que tardan seis meses en firmar un piloto y de que nadie en las obras se responsabiliza de probar sus soluciones. El consejo duda si mantener el programa.</p>`,
    pregunta: '¿Qué cambiarías tú?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada forma de colaboración con su descripción.',
      pairs: [['Venture client', 'Comprar y probar productos de startups sin invertir en ellas'], ['Capital riesgo corporativo', 'Invertir en startups estratégicas'], ['Reto abierto', 'Publicar un problema para que lo resuelvan terceros']],
      explain: 'Cada forma tiene distinto coste, riesgo y velocidad.' },
    { type: 'tf', q: 'Según Chesbrough, la innovación abierta consiste en usar ideas externas y también llevar las propias ideas al mercado por caminos externos.', answer: true,
      explain: 'Las licencias o las empresas derivadas son ejemplos del segundo camino.' },
    { type: 'num', q: 'Un fondo corporativo invierte 1 millón en cada una de 20 startups. 14 se pierden, 5 devuelven lo invertido y 1 multiplica por 30 su inversión. ¿Cuántos millones recupera en total?', answer: 35, tol: 0.1, unit: 'M€',
      explain: '0 + 5 × 1 + 1 × 30 = 35 millones, frente a 20 invertidos. Casi todo el retorno lo genera una sola startup.' },
    { type: 'mcq', q: '¿Cuál es una causa frecuente del fracaso de la colaboración con startups?',
      options: ['Que las startups son demasiado rápidas', 'La diferencia de ritmos y la falta de un responsable interno con un problema de negocio claro', 'Que las startups no necesitan clientes', 'Que hay demasiadas startups'],
      answer: 1,
      explain: 'Sin un responsable que adopte la solución, los pilotos no se convierten en implantaciones.' },
    { type: 'mcq', q: '¿Qué objetivo tenía el programa Connect + Develop de Procter & Gamble?',
      options: ['Comprar todas las startups del sector', 'Que la mitad de sus innovaciones tuvieran un componente externo', 'Cerrar sus laboratorios', 'Vender sus patentes'],
      answer: 1,
      explain: 'Fue uno de los ejemplos más conocidos de innovación abierta a gran escala.' },
    { type: 'mcq', q: 'En Construcciones Limia, ¿qué cambio es más eficaz?',
      options: ['Ampliar el programa a 60 startups', 'Partir de problemas concretos de las obras, asignar a cada piloto un responsable de negocio con presupuesto, y crear un contrato de piloto estándar que se firme en dos semanas', 'Cerrar el programa sin analizarlo', 'Invertir en todas las startups'],
      answer: 1,
      explain: 'Problemas claros, responsables internos y procesos rápidos convierten los pilotos en resultados.' },
    { type: 'open', q: '¿Qué problema de tu empresa podría resolver mejor una startup que vuestro propio equipo? ¿Cómo organizarías el piloto?',
      guide: 'el problema, el tipo de startup, la forma de colaboración, el responsable interno, el plazo y el contrato del piloto, la métrica de éxito y cómo se implantaría si funciona.' }
  ],
  resumen: [
    'La innovación abierta combina ideas internas y externas.',
    'Las empresas colaboran con startups como clientes, aceleradoras, inversores o compradores.',
    'Funciona con problemas claros, responsables internos y procesos adaptados al ritmo de las startups.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 15,
  concept: `
<p>Los negocios digitales, sobre todo los de suscripción, se gestionan con métricas propias. Un directivo debe saber leerlas.</p>
<h3>Cohortes</h3>
<p>Una <strong>cohorte</strong> es un grupo de clientes que empezaron en el mismo periodo. Analizar cuántos siguen activos mes a mes en cada cohorte muestra si el producto retiene mejor con el tiempo, algo que las cifras totales esconden.</p>
<h3>Churn</h3>
<p>La <strong>tasa de bajas</strong> (<em>churn</em>) es el porcentaje de clientes que se dan de baja en un periodo. Un churn mensual del 2 % significa que la vida media de un cliente es de unos 1 / 0,02 = 50 meses.</p>
<h3>LTV y CAC</h3>
<ul>
<li><strong>LTV</strong> (valor del cliente a lo largo de su vida): margen mensual por cliente / churn mensual. Con 50 € de ingreso al mes, un margen bruto del 80 % y un churn del 2 %: 50 × 0,8 / 0,02 = <strong>2.000 €</strong>.</li>
<li><strong>CAC</strong> (coste de adquisición de un cliente): gasto en marketing y ventas / clientes nuevos.</li>
<li>Una regla habitual es que el <strong>LTV sea al menos tres veces el CAC</strong>, y que el CAC se recupere en menos de 12 a 18 meses.</li>
</ul>
<h3>Retención neta de ingresos</h3>
<p>La <strong>NRR</strong> mide cuánto ingresan hoy los clientes de hace un año respecto a lo que ingresaban entonces, incluidas las bajas, las reducciones y las ampliaciones. Una NRR superior al 100 % significa que la base de clientes crece por sí sola.</p>
<h3>La regla del 40</h3>
<p>En las empresas de software, la suma del <strong>crecimiento de los ingresos</strong> (%) y del <strong>margen</strong> (por ejemplo, el margen de EBITDA o de flujo de caja libre, en %) debería ser al menos <strong>40</strong>. Una empresa que crece un 30 % con un margen del 10 % cumple la regla; una que crece un 50 % con pérdidas del 20 %, no.</p>
<div class="key">Las cifras totales esconden lo esencial. Cohortes, churn, LTV/CAC, NRR y la regla del 40 muestran si el crecimiento es sano.</div>`,
  caso: {
    titulo: 'Software Gestoría Aro: crecer quemando caja',
    situacion: `<p>Una empresa de software para gestorías crece un 60 % al año. Cobra 80 € al mes por cliente con un margen bruto del 75 % y un churn mensual del 3 %. Gasta 1.200 € en captar cada cliente nuevo y su margen de flujo de caja es del −35 %.</p>`,
    dilema: `<p>El fundador quiere duplicar el gasto en marketing para crecer aún más rápido. Un inversor pide revisar antes la economía unitaria.</p>`,
    pregunta: '¿Qué le dirías tú al fundador?'
  },
  ex: [
    { type: 'num', q: 'Un cliente paga 50 € al mes, el margen bruto es del 80 % y el churn mensual del 2 %. ¿Cuál es su LTV en euros?', answer: 2000, tol: 1, unit: '€',
      explain: '50 × 0,8 / 0,02 = 2.000 €.' },
    { type: 'num', q: 'En Software Gestoría Aro: 80 € al mes, margen del 75 % y churn mensual del 3 %. ¿Cuál es el LTV en euros?', answer: 2000, tol: 1, unit: '€',
      explain: '80 × 0,75 / 0,03 = 2.000 €. Con un CAC de 1.200 €, el ratio LTV/CAC es solo de 1,7, lejos de 3.' },
    { type: 'num', q: 'Aplica la regla del 40 a Software Gestoría Aro: crecimiento del 60 % y margen de flujo de caja del −35 %. ¿Cuánto suma?', answer: 25, tol: 0.1,
      explain: '60 + (−35) = 25, por debajo de 40. El crecimiento no compensa las pérdidas.' },
    { type: 'match', q: 'Empareja cada métrica con lo que mide.',
      pairs: [['Churn', 'Porcentaje de clientes que se dan de baja en un periodo'], ['CAC', 'Coste de captar un cliente nuevo'], ['NRR', 'Ingresos actuales de los clientes de hace un año respecto a los de entonces']],
      explain: 'Juntas muestran si el crecimiento es sano o se compra a cualquier precio.' },
    { type: 'tf', q: 'Una retención neta de ingresos superior al 100 % significa que los clientes existentes, en conjunto, gastan más que hace un año pese a las bajas.', answer: true,
      explain: 'Las ampliaciones de los clientes que se quedan compensan con creces las bajas y reducciones.' },
    { type: 'mcq', q: 'En Software Gestoría Aro, ¿qué recomendación es más sensata?',
      options: ['Duplicar el marketing para crecer más', 'Antes de acelerar, reducir el churn (mejor incorporación de clientes, soporte), bajar el CAC y probar subidas de precio, hasta que el LTV supere ampliamente tres veces el CAC', 'Dejar de crecer', 'Bajar el precio para captar más clientes'],
      answer: 1,
      explain: 'Con un LTV/CAC de 1,7, cada cliente nuevo apenas devuelve lo que cuesta captarlo: acelerar multiplica las pérdidas.' },
    { type: 'open', q: '¿Qué métricas de cliente usa tu empresa? ¿Cómo calcularías el LTV y el CAC de tu negocio o de un nuevo producto?',
      guide: 'el ingreso y el margen por cliente, la tasa de bajas, el coste de captación, el ratio LTV/CAC, el plazo de recuperación y qué palanca mejorarías primero.' }
  ],
  resumen: [
    'Las cohortes revelan la retención real; el churn determina la vida media del cliente.',
    'El LTV debería ser al menos tres veces el CAC, y la NRR superior al 100 % es excelente.',
    'La regla del 40 equilibra crecimiento y rentabilidad.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 14,
  concept: `
<p>¿Destruirán la automatización y la IA el empleo? Las estimaciones varían mucho, y su diferencia enseña algo importante.</p>
<h3>Puestos frente a tareas</h3>
<ul>
<li>Carl Benedikt Frey y Michael Osborne (2013) estimaron que alrededor del 47 % del empleo de Estados Unidos estaba en ocupaciones con alto riesgo de automatización.</li>
<li>La OCDE (2019), analizando <strong>tareas</strong> y no ocupaciones completas, estimó que alrededor del 14 % de los empleos de sus países corría un riesgo alto y otro 32 % cambiaría de forma significativa.</li>
</ul>
<p>La diferencia muestra que la tecnología suele automatizar <strong>tareas</strong>, no puestos enteros. David Autor ha mostrado que la automatización sustituye tareas rutinarias y a menudo <strong>complementa</strong> las que requieren juicio, creatividad o trato humano. La IA generativa, a diferencia de oleadas anteriores, afecta también a tareas cognitivas de profesionales cualificados.</p>
<h3>Creación y destrucción</h3>
<p>El informe del Foro Económico Mundial de 2025 sobre el futuro del empleo estimó que entre 2025 y 2030 se crearían unos 170 millones de empleos y se perderían unos 92 millones, con un saldo neto positivo. Pero los empleos nuevos no son los mismos que se pierden, ni están en los mismos lugares, ni los ocupan las mismas personas.</p>
<h3>Qué debe hacer un directivo</h3>
<ul>
<li>Analizar el trabajo por <strong>tareas</strong>: cuáles se automatizarán, cuáles se aumentarán y cuáles serán nuevas.</li>
<li>Invertir en <strong>recualificación</strong> antes de que sea urgente.</li>
<li>Rediseñar los puestos para que las personas hagan lo que mejor hacen.</li>
<li>Comunicar con honestidad y gestionar las transiciones con justicia.</li>
<li>Recordar que la decisión de usar la tecnología para sustituir o para <strong>aumentar</strong> a las personas es una decisión directiva, no un destino.</li>
</ul>
<div class="example">Daron Acemoglu, premio Nobel de Economía en 2024, insiste en que la dirección de la tecnología no está predeterminada: las empresas pueden elegir entre automatizar para recortar costes o desarrollar aplicaciones que hagan a los trabajadores más productivos y creen nuevas tareas.</div>
<div class="key">La tecnología cambia tareas más que puestos. Si sustituye o aumenta a las personas depende, en buena parte, de lo que decidan los directivos.</div>`,
  caso: {
    titulo: 'Banca Ourense: el centro de operaciones',
    situacion: `<p>Un banco tiene un centro de operaciones con 400 empleados que revisan documentos, verifican datos y tramitan préstamos. Un proyecto de IA podría automatizar el 60 % de esas tareas en dos años.</p>`,
    dilema: `<p>El director financiero propone reducir la plantilla a 160 personas. La directora de personas propone recualificar a buena parte del equipo para asesoramiento a clientes y control de riesgos, áreas donde el banco tiene falta de personal.</p>`,
    pregunta: '¿Qué harías tú como director general?'
  },
  ex: [
    { type: 'mcq', q: '¿Por qué la estimación de la OCDE (alrededor del 14 %) es mucho menor que la de Frey y Osborne (alrededor del 47 %)?',
      options: ['Porque la OCDE usa datos más antiguos', 'Porque analiza tareas, no ocupaciones completas, y la mayoría de los puestos combinan tareas automatizables y no automatizables', 'Porque estudia solo a Europa', 'Porque ignora la IA'],
      answer: 1,
      explain: 'La tecnología suele automatizar tareas, no puestos enteros.' },
    { type: 'num', q: 'El Foro Económico Mundial estimó unos 170 millones de empleos creados y unos 92 millones perdidos entre 2025 y 2030. ¿Cuál es el saldo neto, en millones?', answer: 78, tol: 0.1, unit: 'millones',
      explain: '170 − 92 = 78 millones de empleos netos, aunque los nuevos no son los mismos que se pierden.' },
    { type: 'tf', q: 'Según David Autor, la automatización tiende a sustituir tareas rutinarias y a complementar las que requieren juicio, creatividad o trato humano.', answer: true,
      explain: 'Por eso el efecto depende de la combinación de tareas de cada puesto.' },
    { type: 'match', q: 'Clasifica cada tarea del centro de operaciones.',
      pairs: [['Verificar que los datos de un documento coinciden', 'Probablemente automatizable'], ['Asesorar a un cliente sobre su hipoteca', 'Aumentada por la tecnología'], ['Supervisar las decisiones del modelo de IA', 'Tarea nueva']],
      explain: 'Analizar por tareas revela dónde reubicar a las personas.' },
    { type: 'num', q: 'Si se automatiza el 60 % de las tareas de 400 empleados, ¿cuántos puestos equivalentes a tiempo completo quedan liberados?', answer: 240, tol: 0.5,
      explain: '400 × 60 % = 240 puestos equivalentes, que pueden suprimirse o reorientarse.' },
    { type: 'mcq', q: 'En Banca Ourense, ¿qué decisión es más coherente con lo aprendido?',
      options: ['Reducir la plantilla a 160 personas de inmediato', 'Analizar las tareas, recualificar a quienes puedan pasar a asesoramiento y riesgos, aprovechar las jubilaciones y la rotación, y comunicar con honestidad el plan y sus plazos', 'No implantar la IA', 'Implantarla sin decir nada a la plantilla'],
      answer: 1,
      explain: 'Aprovecha la productividad, cubre necesidades del banco y gestiona la transición con justicia.' },
    { type: 'open', q: '¿Qué tareas de tu equipo se automatizarán, cuáles se aumentarán y cuáles serán nuevas en los próximos cinco años? ¿Qué harías hoy para prepararte?',
      guide: 'las tareas actuales, su clasificación, las competencias que harán falta, el plan de recualificación, cómo lo comunicarías y qué decidirías sobre sustituir o aumentar.' }
  ],
  resumen: [
    'La tecnología automatiza tareas más que puestos completos.',
    'Se crean y se destruyen empleos, pero no son los mismos ni los ocupan las mismas personas.',
    'Sustituir o aumentar a las personas es una decisión directiva; la recualificación debe empezar antes de que sea urgente.'
  ]
}

]);
