/* =========================================================
   MÓDULO 5 — Dirección de operaciones y cadena de suministro
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(5, [

/* ---------- 1 ---------- */
{
  minutes: 12,
  concept: `
<p>En 1969 Wickham Skinner publicó en <em>Harvard Business Review</em> “Manufacturing — Missing Link in Corporate Strategy”. Su tesis: muchas empresas trataban la fábrica como un asunto técnico que se delegaba a ingenieros, cuando en realidad las decisiones de operaciones <strong>condicionan qué estrategia es posible</strong>.</p>
<h3>Las prioridades competitivas</h3>
<p>Una operación puede competir por cinco dimensiones:</p>
<ul>
<li><strong>Coste:</strong> producir y entregar más barato que los rivales.</li>
<li><strong>Calidad:</strong> prestaciones superiores y ausencia de defectos.</li>
<li><strong>Rapidez:</strong> plazos cortos desde el pedido o la idea hasta la entrega.</li>
<li><strong>Fiabilidad:</strong> cumplir siempre lo prometido.</li>
<li><strong>Flexibilidad:</strong> variedad, personalización y capacidad de adaptarse a cambios de volumen.</li>
</ul>
<h3>Trade-offs y fábrica focalizada</h3>
<p>Skinner defendió en 1974 la <strong>fábrica focalizada</strong>: una planta que intenta ser la mejor en todo suele no destacar en nada. Hay que elegir qué prioridades se ganan pedidos (<em>order winners</em>) y cuáles solo son requisitos mínimos (<em>order qualifiers</em>). Las mejores operaciones desplazan la frontera de trade-offs con mejores procesos, pero eso requiere años.</p>
<h3>Productividad</h3>
<p>La medida básica de eficiencia es la <strong>productividad</strong>: producción / recursos utilizados. Si una planta fabrica 1.200 unidades en un turno de 8 horas con 10 operarios, su productividad laboral es 1.200 / 80 = 15 unidades por hora de trabajo.</p>
<div class="example">Inditex (Zara) produce una parte importante de su colección en proveedores cercanos a España (Portugal, Marruecos, Turquía) aunque el coste unitario sea mayor que en Asia. A cambio obtiene <strong>rapidez y flexibilidad</strong>: puede diseñar, fabricar y reponer en pocas semanas, producir lotes pequeños y ajustar la oferta a lo que se vende. Menos rebajas y menos stock obsoleto compensan el mayor coste de fabricación.</div>
<div class="key">La estrategia de operaciones no consiste en ser eficiente en abstracto, sino en ser excelente en las prioridades que el cliente valora y la estrategia exige.</div>`,
  caso: {
    titulo: 'Muebles Abedul: ¿coste o personalización?',
    situacion: `<p>Un fabricante de muebles de 300 empleados compite en precio con grandes cadenas y pierde margen cada año frente a fabricantes de Europa del Este. Su fábrica está diseñada para series largas de pocos modelos.</p>`,
    dilema: `<p>El director comercial detecta que arquitectos e interioristas pagan un 30 % más por muebles a medida entregados en tres semanas. Atender ese mercado exige reorganizar parte de la planta en células flexibles y aceptar un coste unitario mayor.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Por qué prioridad competitiva debería competir la empresa y qué implica para la fábrica?'
  },
  ex: [
    { type: 'mcq', q: '¿Cuál fue la tesis principal de Wickham Skinner en 1969?',
      options: ['Que la fabricación debía externalizarse siempre', 'Que las decisiones de operaciones condicionan la estrategia y no deben delegarse como un asunto solo técnico', 'Que el coste es la única prioridad que importa', 'Que la automatización resuelve los problemas de competitividad'],
      answer: 1,
      explain: 'Skinner llamó a la fabricación el “eslabón perdido” de la estrategia: la alta dirección debía decidir qué prioridades debía cumplir la fábrica.' },
    { type: 'match', q: 'Empareja cada empresa con la prioridad competitiva que mejor la define.',
      pairs: [['Ryanair', 'Coste'], ['Zara', 'Rapidez'], ['Rolex', 'Calidad'], ['Muebles a medida', 'Flexibilidad']],
      explain: 'Cada modelo de negocio exige destacar en unas prioridades y aceptar ser solo suficiente en otras.' },
    { type: 'tf', q: 'Según Skinner, una fábrica focalizada en pocas prioridades suele rendir mejor que una que intenta destacar en todas a la vez.', answer: true,
      explain: 'La focalización evita compromisos contradictorios en equipos, personas y sistemas.' },
    { type: 'num', q: 'Una planta fabrica 1.200 unidades en un turno de 8 horas con 10 operarios. ¿Cuál es su productividad en unidades por hora de trabajo?', answer: 15, tol: 0.05, unit: 'u/h',
      explain: '1.200 / (10 × 8) = 15 unidades por hora de trabajo.' },
    { type: 'num', q: 'Un competidor alcanza 18 unidades por hora de trabajo. ¿Cuánto más productivo es que tu planta de 15 (en %)?', answer: 20, tol: 0.1, unit: '%',
      explain: '(18 − 15) / 15 = 20 %.' },
    { type: 'mcq', q: '¿Por qué Zara produce parte de su colección cerca de España aunque sea más caro por unidad?',
      options: ['Por obligación legal', 'Porque la rapidez y la flexibilidad reducen rebajas y stock obsoleto, lo que compensa el mayor coste', 'Porque en Asia no hay capacidad', 'Para pagar menos aranceles'],
      answer: 1,
      explain: 'El coste total del modelo (incluidas las rebajas y el stock que no se vende) importa más que el coste unitario de fabricación.' },
    { type: 'open', q: '¿Cuáles son los “order winners” y los “order qualifiers” de tu empresa o de una que conozcas? ¿Están las operaciones diseñadas para ganar en lo que importa?',
      guide: 'qué hace que el cliente elija (no solo lo que exige como mínimo), si los procesos, la tecnología y los indicadores están alineados con esa prioridad y dónde hay contradicciones.' }
  ],
  resumen: [
    'Las operaciones condicionan qué estrategia es posible; no son un asunto solo técnico.',
    'Hay cinco prioridades competitivas: coste, calidad, rapidez, fiabilidad y flexibilidad. Hay que elegir.',
    'Lo relevante es el coste total del modelo, no solo el coste unitario de fabricación.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 13,
  concept: `
<p>Todo proceso —fabricar un coche, aprobar un préstamo, atender a un paciente— es una secuencia de actividades que transforma entradas en salidas. Para gestionarlo hay que medir tres cosas: <strong>capacidad, flujo y utilización</strong>.</p>
<h3>Capacidad de cada recurso</h3>
<p>La capacidad de un recurso es el número de unidades que puede procesar por unidad de tiempo: <strong>capacidad = número de recursos / tiempo de actividad</strong>. Una máquina que tarda 2 minutos por pieza procesa 30 piezas por hora; dos operarios que tardan 5 minutos cada uno procesan 24 por hora.</p>
<h3>El cuello de botella</h3>
<p>El <strong>cuello de botella</strong> es el recurso con menor capacidad. Determina la capacidad de todo el proceso: una cadena no es más fuerte que su eslabón más débil.</p>
<table>
<tr><th>Paso</th><th>Tiempo</th><th>Recursos</th><th>Capacidad</th></tr>
<tr><td>Corte</td><td>2 min</td><td>1</td><td>30/h</td></tr>
<tr><td>Soldadura</td><td>5 min</td><td>2</td><td>24/h</td></tr>
<tr><td>Pintura</td><td>3 min</td><td>1</td><td>20/h</td></tr>
</table>
<p>El proceso solo puede producir 20 unidades por hora: la pintura es el cuello de botella. Si la demanda es de 18 por hora, el flujo es 18 y la <strong>utilización</strong> (flujo / capacidad) de la pintura es del 90 %; la de la soldadura, del 75 %.</p>
<h3>Consecuencias prácticas</h3>
<ul>
<li>Mejorar un recurso que <strong>no</strong> es cuello de botella no aumenta la producción.</li>
<li>Cuando se amplía el cuello de botella, otro recurso pasa a serlo.</li>
<li>Si la demanda es menor que la capacidad, el proceso está limitado por la demanda, no por un recurso.</li>
</ul>
<div class="example">Las cadenas de comida rápida con autoservicio en coche estudian sus procesos al segundo. Chick-fil-A, por ejemplo, envía empleados con tabletas a tomar pedidos en la fila de coches: la toma de pedidos era el cuello de botella y, al duplicarla, el flujo de vehículos por hora aumentó.</div>
<div class="key">Antes de invertir en capacidad, localiza el cuello de botella. Una hora ganada en él es una hora ganada para todo el sistema; una hora ganada en otro sitio es un espejismo.</div>`,
  caso: {
    titulo: 'Clínica Arcos: el retraso en las resonancias',
    situacion: `<p>Una clínica privada tiene una lista de espera de seis semanas para resonancias magnéticas. El proceso incluye cita, preparación del paciente, exploración (35 minutos, una máquina) e informe del radiólogo (10 minutos, dos radiólogos).</p>`,
    dilema: `<p>El gerente propone contratar un tercer radiólogo. El jefe de servicio cree que el problema está en la máquina y propone abrir por las tardes, lo que exige técnicos adicionales y negociar turnos.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Dónde está el cuello de botella y qué opción elegirías?'
  },
  ex: [
    { type: 'num', q: 'Dos operarios de soldadura tardan 5 minutos por unidad cada uno. ¿Cuál es la capacidad de la soldadura en unidades por hora?', answer: 24, tol: 0.05, unit: 'u/h',
      explain: '2 recursos / 5 min = 0,4 unidades por minuto = 24 por hora.' },
    { type: 'mcq', q: 'Con corte (30/h), soldadura (24/h) y pintura (20/h), ¿cuál es el cuello de botella?',
      options: ['Corte', 'Soldadura', 'Pintura', 'No hay cuello de botella'],
      answer: 2,
      explain: 'La pintura tiene la menor capacidad y limita el proceso a 20 unidades por hora.' },
    { type: 'num', q: 'Si la demanda es de 18 unidades por hora, ¿cuál es la utilización de la pintura (en %)?', answer: 90, tol: 0.1, unit: '%',
      explain: 'Utilización = flujo / capacidad = 18 / 20 = 90 %.' },
    { type: 'num', q: 'Si se añade una segunda cabina de pintura (40/h), ¿cuál pasa a ser la capacidad del proceso en unidades por hora?', answer: 24, tol: 0.05, unit: 'u/h',
      explain: 'El cuello de botella se desplaza a la soldadura, con 24 unidades por hora.' },
    { type: 'tf', q: 'Reducir a la mitad el tiempo del corte aumenta la producción del proceso.', answer: false,
      explain: 'El corte no es el cuello de botella. La producción sigue limitada por la pintura.' },
    { type: 'order', q: 'Ordena los pasos para analizar la capacidad de un proceso.',
      items: ['Dibujar el diagrama de flujo del proceso', 'Medir el tiempo de cada actividad', 'Calcular la capacidad de cada recurso', 'Identificar el recurso con menor capacidad', 'Comparar la capacidad con la demanda'],
      explain: 'Sin diagrama y tiempos fiables no se puede localizar el cuello de botella ni decidir dónde invertir.' },
    { type: 'open', q: 'Piensa en un proceso de tu organización con retrasos (aprobaciones, entregas, contratación…). ¿Dónde crees que está el cuello de botella y cómo lo comprobarías con datos?',
      guide: 'dónde se acumulan las colas de trabajo pendiente, qué recurso está siempre ocupado, qué datos de tiempos y volúmenes necesitarías y qué pasaría con el siguiente cuello de botella.' }
  ],
  resumen: [
    'Capacidad de un recurso = número de recursos / tiempo de actividad.',
    'El cuello de botella es el recurso de menor capacidad y fija la capacidad del proceso.',
    'Mejorar lo que no es cuello de botella no aumenta la producción.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 12,
  concept: `
<p>En 1961 John Little demostró una relación sencilla que se cumple en cualquier sistema estable, sea una fábrica, un hospital o una cola de clientes:</p>
<div class="key"><strong>Inventario = flujo × tiempo de flujo</strong> (I = R × T)</div>
<ul>
<li><strong>Inventario (I):</strong> unidades que están dentro del sistema en un momento dado (piezas, pacientes, expedientes).</li>
<li><strong>Flujo o throughput (R):</strong> unidades que salen del sistema por unidad de tiempo.</li>
<li><strong>Tiempo de flujo (T):</strong> tiempo medio que una unidad pasa dentro del sistema.</li>
</ul>
<p>Conocidas dos variables, se obtiene la tercera. Si una oficina atiende a 30 clientes por hora y hay de media 6 clientes dentro, cada uno pasa 6 / 30 = 0,2 horas, es decir, 12 minutos. La ley se cumple en promedio, sin necesidad de suponer ninguna distribución estadística concreta.</p>
<h3>Rotación de inventarios</h3>
<p>Aplicada a una empresa, la ley de Little explica la <strong>rotación de inventarios</strong> = coste de las ventas / inventario medio. Con un coste de ventas de 60 millones y un inventario medio de 10 millones, la rotación es 6 veces al año: cada producto pasa de media 365 / 6 ≈ 61 días en el almacén.</p>
<h3>Por qué importa a la dirección</h3>
<p>Menos tiempo de flujo con el mismo throughput significa <strong>menos inventario y menos capital circulante</strong>. Además, el inventario esconde problemas: defectos que se descubren tarde, previsiones erróneas, productos obsoletos.</p>
<div class="example">Cuando Tim Cook llegó a Apple como responsable de operaciones en 1998, la empresa acumulaba inventarios de meses. Cerró almacenes, redujo proveedores y llevó el inventario a pocos días. Con un flujo similar, el tiempo de flujo bajó drásticamente y se liberaron cientos de millones de dólares de capital circulante.</div>
<div class="key">La ley de Little conecta operaciones y finanzas: acortar el tiempo de flujo reduce el inventario y libera caja.</div>`,
  caso: {
    titulo: 'Recambios Ibérica: el almacén que no cabe',
    situacion: `<p>Un distribuidor de recambios de automóvil tiene un inventario medio de 18 millones de euros y un coste de ventas anual de 54 millones. El almacén está lleno y el director de logística pide 4 millones para ampliarlo.</p>`,
    dilema: `<p>El director financiero sostiene que el problema no es el espacio, sino el tiempo que el producto pasa en el almacén. Reducirlo exige racionalizar referencias y renegociar plazos con proveedores, lo que puede causar roturas de stock a corto plazo.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Ampliarías el almacén o atacarías el tiempo de flujo?'
  },
  ex: [
    { type: 'num', q: 'Una oficina atiende a 30 clientes por hora y hay de media 6 clientes dentro. ¿Cuántos minutos pasa cada cliente en la oficina?', answer: 12, tol: 0.05, unit: 'min',
      explain: 'T = I / R = 6 / 30 = 0,2 horas = 12 minutos.' },
    { type: 'num', q: 'A unas urgencias llegan 12 pacientes por hora y la estancia media es de 2,5 horas. ¿Cuántos pacientes hay de media en urgencias?', answer: 30, tol: 0.05, unit: 'pacientes',
      explain: 'I = R × T = 12 × 2,5 = 30 pacientes.' },
    { type: 'num', q: 'Con un coste de ventas de 60 millones y un inventario medio de 10 millones, ¿cuántos días pasa de media el producto en el almacén?', answer: 60.8, tol: 0.6, unit: 'días',
      explain: 'Rotación = 60 / 10 = 6 veces al año. Días = 365 / 6 ≈ 60,8 días.' },
    { type: 'tf', q: 'La ley de Little solo se cumple si las llegadas siguen una distribución de Poisson.', answer: false,
      explain: 'Se cumple en promedio en cualquier sistema estable, sin suponer distribuciones concretas.' },
    { type: 'mcq', q: 'En el caso de Recambios Ibérica (inventario 18 M, coste de ventas 54 M), si se reduce el tiempo en almacén a 2 meses con las mismas ventas, ¿qué inventario medio quedaría?',
      options: ['6 millones', '9 millones', '12 millones', '18 millones'],
      answer: 1,
      explain: 'Ahora el producto pasa 4 meses (18 / 54 × 12). Con 2 meses: 54 × 2 / 12 = 9 millones, lo que libera 9 millones de caja y espacio.' },
    { type: 'match', q: 'Empareja cada variable de la ley de Little con un ejemplo.',
      pairs: [['Inventario', 'Expedientes de préstamo pendientes de resolver'], ['Flujo', 'Préstamos resueltos por semana'], ['Tiempo de flujo', 'Días desde la solicitud hasta la respuesta']],
      explain: 'La ley se aplica también a procesos administrativos y de servicios.' },
    { type: 'open', q: 'Elige un proceso que conozcas y estima su inventario, su flujo y su tiempo de flujo. ¿Qué palanca usarías para reducir el tiempo sin perder throughput?',
      guide: 'una estimación de las tres variables, si el inventario esconde problemas (lotes grandes, esperas, aprobaciones) y qué cambio concreto acortaría el tiempo.' }
  ],
  resumen: [
    'Ley de Little: inventario = flujo × tiempo de flujo, en cualquier sistema estable.',
    'La rotación de inventarios y los días de stock son su aplicación financiera.',
    'Reducir el tiempo de flujo libera capital circulante y saca a la luz problemas ocultos.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 13,
  concept: `
<p>Eliyahu Goldratt popularizó en su novela <em>La meta</em> (1984) la <strong>teoría de las restricciones</strong> (TOC): todo sistema tiene al menos una restricción que limita su rendimiento, y la dirección debe gestionarlo todo en función de ella.</p>
<h3>Los cinco pasos de Goldratt</h3>
<ol>
<li><strong>Identificar</strong> la restricción.</li>
<li><strong>Explotarla:</strong> sacarle el máximo sin invertir (que no pare nunca, que no procese defectos, que no espere material).</li>
<li><strong>Subordinar</strong> todo lo demás a ella: el resto del sistema trabaja al ritmo de la restricción.</li>
<li><strong>Elevarla:</strong> si aún hace falta, invertir para ampliar su capacidad.</li>
<li><strong>Repetir:</strong> si la restricción se ha roto, volver al paso 1 sin dejar que la inercia se convierta en la nueva restricción.</li>
</ol>
<h3>Tambor, amortiguador y cuerda</h3>
<p>El <strong>tambor</strong> es la restricción, que marca el ritmo. El <strong>amortiguador</strong> es un pequeño stock delante de ella para que nunca pare. La <strong>cuerda</strong> limita la entrada de material al sistema al ritmo del tambor, para no llenar la planta de inventario.</p>
<h3>Contabilidad del throughput</h3>
<p>Goldratt propuso medir el <strong>throughput</strong> = ventas − costes totalmente variables (sobre todo materiales). Cuando hay una restricción, conviene priorizar los productos con mayor <strong>throughput por minuto de restricción</strong>, no los de mayor margen unitario.</p>
<table>
<tr><th>Producto</th><th>Throughput unitario</th><th>Minutos en la restricción</th><th>Throughput por minuto</th></tr>
<tr><td>A</td><td>60 €</td><td>3</td><td>20 €</td></tr>
<tr><td>B</td><td>40 €</td><td>1</td><td>40 €</td></tr>
</table>
<div class="example">Muchos hospitales han aplicado la TOC a los quirófanos, que suelen ser su restricción. Empezar puntualmente, preparar al siguiente paciente mientras se limpia y coordinar camas y anestesia para que el quirófano nunca espere permite aumentar las intervenciones sin construir nuevas salas.</div>
<div class="key">Una hora perdida en la restricción es una hora perdida para todo el sistema. Una hora ahorrada en otro recurso no vale nada.</div>`,
  caso: {
    titulo: 'Impresiones Delta: la máquina que nunca descansa',
    situacion: `<p>Una imprenta industrial tiene una impresora de gran formato que trabaja al 100 % y acumula pedidos. El resto de la planta está al 60 %. La impresora para 40 minutos cada día durante el descanso del operario y otros 30 minutos en cambios de trabajo.</p>`,
    dilema: `<p>El director de producción propone comprar una segunda impresora por 1,8 millones. El controller sugiere antes cubrir los descansos con relevos, preparar los cambios fuera de la máquina y dejar de aceptar pedidos de bajo margen que ocupan mucho tiempo de máquina.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿En qué orden aplicarías los cinco pasos?'
  },
  ex: [
    { type: 'order', q: 'Ordena los cinco pasos de la teoría de las restricciones.',
      items: ['Identificar la restricción', 'Explotar la restricción', 'Subordinar todo lo demás a la restricción', 'Elevar la restricción', 'Repetir el ciclo sin caer en la inercia'],
      explain: 'Invertir (elevar) es el cuarto paso: antes hay que exprimir y proteger la capacidad existente.' },
    { type: 'num', q: 'El producto B tiene un throughput de 40 € y usa 1 minuto de la restricción. ¿Cuál es su throughput por minuto de restricción (en €)?', answer: 40, tol: 0.05, unit: '€',
      explain: '40 € / 1 minuto = 40 € por minuto.' },
    { type: 'mcq', q: 'A genera 60 € usando 3 minutos de restricción; B genera 40 € usando 1 minuto. Si la restricción está saturada, ¿qué conviene priorizar?',
      options: ['A, porque tiene mayor margen unitario', 'B, porque genera más throughput por minuto de restricción', 'Ambos por igual', 'Ninguno: hay que comprar otra máquina'],
      answer: 1,
      explain: 'B genera 40 € por minuto de restricción y A solo 20 €. Con capacidad escasa, manda el throughput por minuto.' },
    { type: 'num', q: 'Si la restricción genera 40 € de throughput por minuto, ¿cuánto cuesta a la empresa cada hora de parada de esa máquina (en €)?', answer: 2400, tol: 1, unit: '€',
      explain: '40 € × 60 minutos = 2.400 € de throughput perdido, que no se recupera.' },
    { type: 'tf', q: 'En la lógica de tambor, amortiguador y cuerda, todos los recursos deben trabajar al máximo de su capacidad.', answer: false,
      explain: 'Los recursos que no son restricción deben trabajar al ritmo del tambor. Producir más solo genera inventario.' },
    { type: 'match', q: 'Empareja cada elemento con su función.',
      pairs: [['Tambor', 'Marca el ritmo de todo el sistema'], ['Amortiguador', 'Protege la restricción de paradas'], ['Cuerda', 'Limita la entrada de material al sistema']],
      explain: 'Es la forma de programar la producción alrededor de la restricción.' },
    { type: 'open', q: '¿Cuál es la restricción de tu negocio hoy: una máquina, un equipo, una persona, el mercado o una política interna? ¿Qué harías para explotarla antes de invertir?',
      guide: 'una restricción concreta (a menudo es una política, como aprobaciones o tamaños de lote), cómo evitar que pare o pierda tiempo y qué recursos deberían subordinarse.' }
  ],
  resumen: [
    'Todo sistema tiene una restricción; gestionarla es gestionar el rendimiento global.',
    'Cinco pasos: identificar, explotar, subordinar, elevar y repetir.',
    'Con la restricción saturada, prioriza por throughput por minuto de restricción.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 14,
  concept: `
<p>El <strong>Sistema de Producción Toyota</strong> (TPS), desarrollado por Taiichi Ohno entre los años cincuenta y setenta, es el origen de lo que en Occidente se llamó <strong>lean</strong> tras el libro <em>La máquina que cambió el mundo</em> (Womack, Jones y Roos, 1990).</p>
<h3>Los dos pilares</h3>
<ul>
<li><strong>Just in time (JIT):</strong> producir solo lo que se necesita, cuando se necesita y en la cantidad necesaria. Se apoya en el flujo continuo, el <strong>kanban</strong> (tarjetas que autorizan producir lo que se ha consumido) y el <strong>heijunka</strong> (nivelar la producción).</li>
<li><strong>Jidoka:</strong> automatización con toque humano. Viene del telar de Sakichi Toyoda, que se detenía solo si se rompía un hilo. Cualquier operario puede parar la línea con el <strong>andon</strong> cuando detecta un problema, para resolverlo en su origen.</li>
</ul>
<h3>Los siete desperdicios (muda)</h3>
<p>Sobreproducción, esperas, transporte, procesos innecesarios, inventario, movimientos y defectos. Muchos añaden un octavo: el <strong>talento no aprovechado</strong>.</p>
<h3>Takt time</h3>
<p>El <strong>takt time</strong> es el ritmo que exige la demanda: tiempo disponible / demanda. Con 900 minutos disponibles al día y una demanda de 1.800 unidades, hay que producir una unidad cada 0,5 minutos (30 segundos). Si cada unidad requiere 4 minutos de trabajo, harán falta al menos 4 / 0,5 = 8 puestos.</p>
<div class="example">En 1984 General Motors y Toyota crearon NUMMI en la planta de Fremont (California), que GM había cerrado por su baja calidad y su conflictividad laboral. Con buena parte de la misma plantilla y el sistema de Toyota, en pocos años fue una de las plantas de mayor calidad de GM. Sin embargo, GM no logró trasladar el modelo a sus demás plantas: copió herramientas, pero no la cultura de resolver problemas.</div>
<div class="key">Lean no es recortar costes ni plantilla: es un sistema para hacer visibles los problemas y mejorar cada día (kaizen) con las personas que hacen el trabajo.</div>`,
  caso: {
    titulo: 'Componentes Norte: lean en seis meses',
    situacion: `<p>Un fabricante de componentes eléctricos ha contratado una consultora para “implantar lean” en seis meses. El objetivo comunicado al consejo es reducir costes un 15 %. Los operarios temen que el proyecto acabe en despidos.</p>`,
    dilema: `<p>La consultora propone empezar con 5S, kanban y paneles de indicadores en toda la planta a la vez. El jefe de una línea piloto sugiere empezar por una sola línea, formar a los equipos para resolver problemas y garantizar que nadie perderá su empleo por las mejoras.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo plantearías la transformación lean?'
  },
  ex: [
    { type: 'num', q: 'Una planta dispone de 900 minutos al día y la demanda es de 1.800 unidades diarias. ¿Cuál es el takt time en segundos?', answer: 30, tol: 0.05, unit: 's',
      explain: '900 / 1.800 = 0,5 minutos por unidad = 30 segundos.' },
    { type: 'num', q: 'Si cada unidad requiere 4 minutos de trabajo y el takt time es de 0,5 minutos, ¿cuántos puestos de trabajo hacen falta como mínimo?', answer: 8, tol: 0.05, unit: 'puestos',
      explain: '4 / 0,5 = 8 puestos equilibrados.' },
    { type: 'match', q: 'Empareja cada término del Sistema de Producción Toyota con su significado.',
      pairs: [['Kanban', 'Señal que autoriza reponer lo consumido'], ['Andon', 'Aviso para parar la línea ante un problema'], ['Heijunka', 'Nivelación del volumen y la mezcla de producción'], ['Kaizen', 'Mejora continua en pequeños pasos']],
      explain: 'Son herramientas al servicio de los dos pilares: just in time y jidoka.' },
    { type: 'mcq', q: '¿Cuál es la principal lección de NUMMI?',
      options: ['Que los trabajadores estadounidenses no podían adoptar lean', 'Que el sistema funcionaba con la misma plantilla, pero GM no consiguió extenderlo porque copió herramientas sin cambiar la cultura', 'Que la automatización explicaba la ventaja de Toyota', 'Que la planta debía cerrarse'],
      answer: 1,
      explain: 'La misma planta y casi la misma plantilla dieron resultados muy distintos con otro sistema de gestión.' },
    { type: 'tf', q: 'En el sistema de Toyota, parar la línea ante un defecto se considera un fracaso que hay que evitar.', answer: false,
      explain: 'Parar para resolver el problema en su origen es la esencia de jidoka. Lo grave es dejar pasar el defecto.' },
    { type: 'mcq', q: '¿Cuál de estos NO es uno de los siete desperdicios clásicos?',
      options: ['Sobreproducción', 'Inventario', 'Formación del personal', 'Transporte'],
      answer: 2,
      explain: 'La formación es una inversión. Los desperdicios son sobreproducción, esperas, transporte, procesos innecesarios, inventario, movimientos y defectos.' },
    { type: 'open', q: 'Recorre mentalmente un proceso de tu organización e identifica tres desperdicios concretos. ¿Por cuál empezarías y con quién?',
      guide: 'ejemplos concretos (esperas, reprocesos, informes que nadie lee), la implicación de quienes hacen el trabajo y el compromiso de no convertir la mejora en despidos.' }
  ],
  resumen: [
    'El TPS se apoya en dos pilares: just in time y jidoka.',
    'El takt time marca el ritmo que exige la demanda: tiempo disponible / demanda.',
    'Lean es un sistema para hacer visibles los problemas y mejorar cada día, no un programa de recortes.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 14,
  concept: `
<p>La gestión moderna de la calidad nace con W. Edwards Deming y Joseph Juran, que enseñaron en Japón tras la Segunda Guerra Mundial. Deming sostenía que la mayoría de los problemas de calidad se deben al <strong>sistema</strong>, no a los trabajadores. Philip Crosby resumió la idea en el título de su libro <em>Quality is free</em> (1979): prevenir cuesta menos que corregir.</p>
<h3>El coste de la calidad</h3>
<ul>
<li><strong>Prevención:</strong> formación, diseño robusto, mantenimiento.</li>
<li><strong>Evaluación:</strong> inspecciones, ensayos, auditorías.</li>
<li><strong>Fallos internos:</strong> desechos y reprocesos antes de la entrega.</li>
<li><strong>Fallos externos:</strong> garantías, devoluciones, retiradas de producto y pérdida de reputación, los más caros.</li>
</ul>
<h3>Control estadístico de procesos</h3>
<p>Todo proceso tiene variabilidad. Los <strong>gráficos de control</strong> fijan límites, normalmente en la media ± 3 desviaciones típicas. Si el peso medio de un envase es 50 g con una desviación de 2 g, el límite superior es 56 g. Un punto fuera de los límites indica una <strong>causa especial</strong> que hay que investigar; la variación dentro de ellos es <strong>causa común</strong>, propia del sistema.</p>
<h3>Seis Sigma</h3>
<p>Motorola lanzó Seis Sigma en 1986 y General Electric lo extendió bajo Jack Welch desde 1995. El objetivo es un proceso tan preciso que solo produzca <strong>3,4 defectos por millón de oportunidades</strong> (DPMO). Se mide así: DPMO = defectos / (unidades × oportunidades por unidad) × 1.000.000. Los proyectos siguen el ciclo <strong>DMAIC</strong>: definir, medir, analizar, mejorar (improve) y controlar.</p>
<div class="example">En enero de 2024 un tapón de puerta se desprendió en pleno vuelo de un Boeing 737 MAX 9 de Alaska Airlines. Las investigaciones apuntaron a pernos que no se habían reinstalado en fábrica. La FAA limitó la producción del 737 MAX a 38 aviones al mes y la empresa sufrió años de pérdidas y daño reputacional: el ejemplo extremo del coste de los fallos externos.</div>
<div class="key">La calidad se construye en el proceso, no se inspecciona al final. Cada euro en prevención evita muchos en fallos.</div>`,
  caso: {
    titulo: 'Alimentaria Sur: la retirada de producto',
    situacion: `<p>Una empresa de alimentación ha tenido que retirar un lote de salsas por un defecto de cierre de los envases. El coste directo ha sido de 2 millones y una gran cadena de distribución amenaza con dejar de comprar.</p>`,
    dilema: `<p>El director de calidad propone duplicar los inspectores al final de la línea. El director de operaciones prefiere invertir en sensores en la cerradora, formar a los operarios en control estadístico y lanzar un proyecto Seis Sigma, con resultados más lentos.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Inspección o prevención? ¿Cómo lo explicarías al cliente?'
  },
  ex: [
    { type: 'num', q: 'Se detectan 25 defectos en 5.000 unidades con 4 oportunidades de defecto cada una. ¿Cuál es el DPMO?', answer: 1250, tol: 1,
      explain: '25 / (5.000 × 4) × 1.000.000 = 1.250 defectos por millón de oportunidades.' },
    { type: 'num', q: 'El peso medio de un envase es 50 g y la desviación típica es 2 g. ¿Cuál es el límite de control superior (en g)?', answer: 56, tol: 0.05, unit: 'g',
      explain: 'Media + 3 desviaciones = 50 + 3 × 2 = 56 g.' },
    { type: 'order', q: 'Ordena las fases del ciclo DMAIC.',
      items: ['Definir', 'Medir', 'Analizar', 'Mejorar', 'Controlar'],
      explain: 'DMAIC: define, measure, analyze, improve, control.' },
    { type: 'match', q: 'Empareja cada categoría del coste de la calidad con un ejemplo.',
      pairs: [['Prevención', 'Formación y diseño robusto'], ['Evaluación', 'Inspección y ensayos'], ['Fallos internos', 'Desechos y reprocesos en planta'], ['Fallos externos', 'Garantías y retiradas de producto']],
      explain: 'Los fallos externos suelen ser los más caros, porque incluyen la pérdida de clientes y reputación.' },
    { type: 'tf', q: 'Un punto fuera de los límites de un gráfico de control indica probablemente una causa especial que conviene investigar.', answer: true,
      explain: 'La variación fuera de los límites no se explica por el sistema normal y suele tener una causa identificable.' },
    { type: 'mcq', q: '¿Qué sostenía Deming sobre el origen de los problemas de calidad?',
      options: ['Que se deben sobre todo a la falta de esfuerzo de los trabajadores', 'Que la mayoría se deben al sistema, que es responsabilidad de la dirección', 'Que son inevitables', 'Que se resuelven con más inspectores'],
      answer: 1,
      explain: 'Para Deming, la mayor parte de la variación procede del sistema, y cambiar el sistema es tarea de la dirección.' },
    { type: 'open', q: '¿Qué proporción de los costes de calidad de tu organización se dedica a prevenir y qué proporción a corregir? ¿Qué cambiarías?',
      guide: 'una estimación de las cuatro categorías, dónde aparecen los fallos externos (quejas, devoluciones, garantías) y qué inversión en prevención tendría más retorno.' }
  ],
  resumen: [
    'La calidad se construye en el proceso: prevenir cuesta menos que corregir.',
    'Los gráficos de control distinguen la variación común de las causas especiales.',
    'Seis Sigma busca 3,4 DPMO y trabaja con el ciclo DMAIC.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 14,
  concept: `
<p>El inventario protege frente a la incertidumbre y permite economías de escala, pero inmoviliza caja y genera costes de almacenamiento, seguros y obsolescencia, a menudo entre el 20 % y el 30 % de su valor al año.</p>
<h3>El lote económico (EOQ)</h3>
<p>Pedir mucho de una vez reduce el número de pedidos, pero aumenta el stock medio. El modelo de Harris (1913) encuentra el equilibrio:</p>
<div class="key"><strong>EOQ = √(2 × D × S / H)</strong>, donde D es la demanda anual, S el coste de cada pedido y H el coste anual de mantener una unidad.</div>
<p>Con D = 10.000 unidades, S = 45 € y H = 2,5 €: EOQ = √(900.000 / 2,5) = √360.000 = <strong>600 unidades</strong>. En el óptimo, el coste anual de pedir (10.000 / 600 × 45 = 750 €) es igual al de mantener (600 / 2 × 2,5 = 750 €).</p>
<h3>Punto de pedido y stock de seguridad</h3>
<p>El <strong>punto de pedido</strong> es el nivel de stock al que hay que lanzar un nuevo pedido: demanda diaria × plazo de entrega + stock de seguridad. Con 40 unidades diarias y 5 días de plazo, sin stock de seguridad, se pide al llegar a 200.</p>
<p>El <strong>stock de seguridad</strong> cubre la variabilidad: SS = z × σ diaria × √plazo. Para un nivel de servicio del 95 % (z ≈ 1,65), una desviación de 10 unidades diarias y 4 días de plazo: 1,65 × 10 × 2 = 33 unidades.</p>
<h3>Clasificación ABC</h3>
<p>Por la regla de Pareto, alrededor del 20 % de las referencias suele concentrar el 80 % del valor. Las <strong>A</strong> merecen control estricto; las <strong>C</strong>, reglas simples.</p>
<div class="example">Walmart construyó su ventaja con una logística de <em>cross-docking</em>: la mercancía llega a los centros de distribución y sale hacia las tiendas en horas, casi sin almacenarse. Menos inventario y más rotación permitían precios más bajos.</div>
<div class="key">El nivel de inventario es una decisión económica: equilibra el coste de tener stock con el coste de no tenerlo.</div>`,
  caso: {
    titulo: 'Ferretería Industrial Mar: roturas y exceso a la vez',
    situacion: `<p>Un distribuidor de suministros industriales tiene 12.000 referencias. Sufre roturas de stock en productos clave mientras acumula inventario de artículos que casi no se venden. Todas las referencias se reponen con la misma regla: un mes de ventas.</p>`,
    dilema: `<p>El director de compras quiere subir el stock de todo a dos meses para eliminar las roturas. El director financiero se opone porque el inventario ya supone el 35 % del activo.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo diseñarías la política de inventarios?'
  },
  ex: [
    { type: 'num', q: 'Demanda anual 10.000 unidades, coste por pedido 45 € y coste de mantener 2,5 € por unidad y año. ¿Cuál es el lote económico?', answer: 600, tol: 1, unit: 'u',
      explain: '√(2 × 10.000 × 45 / 2,5) = √360.000 = 600 unidades.' },
    { type: 'num', q: 'Con ese lote de 600 unidades, ¿cuál es el coste anual total de pedir y mantener (en €)?', answer: 1500, tol: 2, unit: '€',
      explain: 'Pedir: 10.000 / 600 × 45 = 750 €. Mantener: 300 × 2,5 = 750 €. Total: 1.500 €.' },
    { type: 'num', q: 'Demanda diaria de 40 unidades, plazo de entrega de 5 días y stock de seguridad de 60 unidades. ¿Cuál es el punto de pedido?', answer: 260, tol: 0.5, unit: 'u',
      explain: '40 × 5 + 60 = 260 unidades.' },
    { type: 'num', q: 'Con z = 1,65, una desviación típica diaria de 10 unidades y un plazo de 4 días, ¿cuál es el stock de seguridad?', answer: 33, tol: 0.5, unit: 'u',
      explain: '1,65 × 10 × √4 = 1,65 × 10 × 2 = 33 unidades.' },
    { type: 'tf', q: 'Duplicar el plazo de entrega del proveedor duplica el stock de seguridad necesario.', answer: false,
      explain: 'El stock de seguridad crece con la raíz cuadrada del plazo: si el plazo se duplica, aumenta alrededor de un 41 %.' },
    { type: 'mcq', q: 'En el caso de la Ferretería Industrial Mar, ¿qué es más sensato?',
      options: ['Subir todo a dos meses de stock', 'Clasificar las referencias por ABC y fijar niveles de servicio y stock de seguridad distintos para cada grupo', 'Eliminar el stock de seguridad', 'Comprar más a menudo todas las referencias'],
      answer: 1,
      explain: 'Una regla única para 12.000 referencias produce a la vez roturas en lo importante y exceso en lo irrelevante.' },
    { type: 'open', q: '¿Qué inventarios tiene tu organización (productos, materiales o incluso trabajo pendiente)? ¿Qué coste tiene tenerlos y qué coste tendría no tenerlos?',
      guide: 'el coste financiero y de obsolescencia del stock, el coste de una rotura (ventas perdidas, paradas, clientes) y si la política es igual para todo o diferenciada.' }
  ],
  resumen: [
    'El lote económico equilibra el coste de pedir con el de mantener: √(2DS/H).',
    'Punto de pedido = demanda durante el plazo + stock de seguridad.',
    'La clasificación ABC permite políticas distintas según el valor de cada referencia.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 13,
  concept: `
<p>Toda la planificación de operaciones depende de una previsión de la demanda. La primera ley de la previsión es que <strong>siempre se equivoca</strong>; la pregunta es cuánto y en qué dirección.</p>
<h3>Métodos</h3>
<ul>
<li><strong>Cualitativos:</strong> opinión de expertos, fuerza de ventas, método Delphi. Útiles para productos nuevos.</li>
<li><strong>Series temporales:</strong> media móvil y suavizado exponencial, que extrapolan el pasado.</li>
<li><strong>Causales:</strong> relacionan la demanda con precio, promociones, clima o variables económicas.</li>
</ul>
<p>Con <strong>suavizado exponencial</strong>, la nueva previsión es α × demanda real + (1 − α) × previsión anterior. Si se preveían 100, se vendieron 120 y α = 0,3, la nueva previsión es 0,3 × 120 + 0,7 × 100 = 106.</p>
<h3>Medir el error</h3>
<p>El <strong>MAPE</strong> (error porcentual absoluto medio) mide la precisión y el <strong>sesgo</strong> mide si se prevé sistemáticamente de más o de menos. Un sesgo persistente suele indicar un problema de incentivos, no de estadística: ventas infla la previsión para asegurar producto, o la reduce para batir objetivos.</p>
<h3>S&OP: un solo plan</h3>
<p>La planificación de ventas y operaciones (<strong>S&OP</strong>) es un proceso mensual en el que comercial, operaciones y finanzas acuerdan <strong>un único plan</strong>. Sus etapas son: recogida de datos, planificación de la demanda, planificación del suministro, reunión previa para resolver conflictos y reunión ejecutiva en la que la dirección decide.</p>
<div class="example">En abril de 2001 Cisco anunció un ajuste de inventario de 2.250 millones de dólares. Había previsto que el crecimiento de la burbuja tecnológica continuaría, había comprometido capacidad con sus fabricantes y no detectó a tiempo que muchos pedidos de clientes estaban duplicados. Cuando la demanda cayó, el inventario quedó obsoleto.</div>
<div class="key">El objetivo no es acertar la previsión, sino tener un proceso que detecte pronto los errores y alinee a toda la empresa con un único plan.</div>`,
  caso: {
    titulo: 'Bebidas Atlántico: dos planes distintos',
    situacion: `<p>En una empresa de bebidas, comercial prevé vender un 15 % más este verano por una nueva campaña. Operaciones planifica con un 5 % más porque “comercial siempre exagera”. El año pasado hubo roturas de stock en julio y producto caducado en septiembre.</p>`,
    dilema: `<p>Cada área tiene sus propios objetivos e incentivos y nadie es responsable del plan conjunto. Implantar un S&OP exige que el comité de dirección dedique una reunión mensual y que se asuma el coste de la capacidad y el stock del escenario elegido.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo diseñarías el proceso para que haya un solo plan?'
  },
  ex: [
    { type: 'num', q: 'La previsión era de 100 unidades, la demanda real fue de 120 y α = 0,3. ¿Cuál es la nueva previsión con suavizado exponencial?', answer: 106, tol: 0.05, unit: 'u',
      explain: '0,3 × 120 + 0,7 × 100 = 36 + 70 = 106.' },
    { type: 'num', q: 'Las ventas de los tres últimos meses fueron 90, 110 y 130. ¿Cuál es la previsión con una media móvil de tres meses?', answer: 110, tol: 0.05, unit: 'u',
      explain: '(90 + 110 + 130) / 3 = 110. Fíjate en que la media móvil va por detrás de una tendencia creciente.' },
    { type: 'num', q: 'Demanda real: 100, 80 y 120. Previsión: 90, 100 y 120. ¿Cuál es el MAPE (en %)?', answer: 11.7, tol: 0.1, unit: '%',
      explain: 'Errores: 10/100 = 10 %, 20/80 = 25 %, 0/120 = 0 %. Media = 35 / 3 ≈ 11,7 %.' },
    { type: 'order', q: 'Ordena las etapas del ciclo mensual de S&OP.',
      items: ['Recogida y revisión de datos', 'Planificación de la demanda', 'Planificación del suministro', 'Reunión previa para resolver conflictos', 'Reunión ejecutiva de decisión'],
      explain: 'Los conflictos se preparan antes para que la dirección decida sobre escenarios, no sobre datos.' },
    { type: 'tf', q: 'Un sesgo persistente en la previsión suele deberse más a los incentivos de las personas que a la técnica estadística.', answer: true,
      explain: 'Si a ventas le conviene inflar o reducir la previsión, el sesgo se mantendrá con cualquier método.' },
    { type: 'mcq', q: '¿Qué explica en buena parte el ajuste de inventario de Cisco en 2001?',
      options: ['Un incendio en su fábrica', 'Previsiones basadas en un crecimiento que no continuó y pedidos duplicados no detectados', 'Un cambio de normativa', 'Un fallo de calidad'],
      answer: 1,
      explain: 'Extrapolar el pasado en el pico de un ciclo y no limpiar la señal de demanda llevó a comprometer demasiada capacidad.' },
    { type: 'open', q: '¿Cuántos planes distintos de demanda conviven en tu organización (presupuesto, ventas, producción, compras)? ¿Qué harías para que haya uno solo?',
      guide: 'quién es responsable del plan conjunto, cómo se resuelven los conflictos, qué incentivos generan sesgos y cómo se mide la precisión.' }
  ],
  resumen: [
    'La previsión siempre se equivoca: hay que medir su precisión (MAPE) y su sesgo.',
    'El sesgo persistente suele ser un problema de incentivos.',
    'El S&OP alinea a comercial, operaciones y finanzas en un único plan mensual.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 13,
  concept: `
<p>Las colas aparecen incluso cuando la capacidad media supera a la demanda media. La causa es la <strong>variabilidad</strong>: los clientes no llegan a intervalos regulares y no todos tardan lo mismo.</p>
<h3>Utilización y espera</h3>
<p>La fórmula de Kingman aproxima el tiempo medio de espera en cola:</p>
<div class="key"><strong>Espera ≈ [u / (1 − u)] × [(ca² + cs²) / 2] × tiempo de servicio</strong></div>
<p>donde <strong>u</strong> es la utilización y <strong>ca</strong> y <strong>cs</strong> son los coeficientes de variación de las llegadas y del servicio. El primer término es el decisivo:</p>
<table>
<tr><th>Utilización</th><th>u / (1 − u)</th></tr>
<tr><td>50 %</td><td>1</td></tr>
<tr><td>80 %</td><td>4</td></tr>
<tr><td>90 %</td><td>9</td></tr>
<tr><td>95 %</td><td>19</td></tr>
</table>
<p>Con un servicio de 5 minutos y variabilidad típica (ca = cs = 1), la espera es de unos 20 minutos al 80 % de utilización y de 45 minutos al 90 %. Cerca del 100 %, la espera se dispara.</p>
<h3>Palancas</h3>
<ul>
<li><strong>Reducir la variabilidad:</strong> citas, estandarización, segmentar casos simples y complejos.</li>
<li><strong>Agrupar recursos (pooling):</strong> una cola única para varios servidores reduce la espera frente a colas separadas.</li>
<li><strong>Ajustar la capacidad</strong> a los picos: turnos flexibles, personal polivalente.</li>
<li><strong>Gestionar la percepción:</strong> David Maister (1985) mostró que la espera desocupada, incierta o injusta se percibe más larga.</li>
</ul>
<div class="example">El aeropuerto de Houston recibía muchas quejas por la espera en la recogida de equipajes. Añadir personal redujo la espera, pero no las quejas. Lo que funcionó fue alejar las puertas de llegada de las cintas: los pasajeros caminaban más y esperaban de pie menos tiempo, y las quejas casi desaparecieron.</div>
<div class="key">Buscar el 100 % de utilización en un sistema con variabilidad garantiza colas. La capacidad ociosa es, en parte, el precio de un buen servicio.</div>`,
  caso: {
    titulo: 'Banco Horizonte: el centro de atención saturado',
    situacion: `<p>El centro de atención telefónica de un banco trabaja con una utilización del 95 % de sus agentes. El tiempo medio de espera es de 18 minutos y el 30 % de los clientes cuelga antes de ser atendido.</p>`,
    dilema: `<p>Finanzas considera que el centro es eficiente porque casi no hay tiempo ocioso. Operaciones propone contratar un 10 % más de agentes y separar las consultas simples, que podrían resolverse con un asistente digital.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo justificarías tener agentes desocupados parte del tiempo?'
  },
  ex: [
    { type: 'num', q: 'Llegan 18 clientes por hora a un único servidor que tarda 3 minutos por cliente. ¿Cuál es su utilización (en %)?', answer: 90, tol: 0.1, unit: '%',
      explain: 'Capacidad = 60 / 3 = 20 clientes por hora. Utilización = 18 / 20 = 90 %.' },
    { type: 'num', q: 'Con un servicio de 5 minutos, ca = cs = 1 y una utilización del 90 %, ¿cuál es la espera media en cola según Kingman (en minutos)?', answer: 45, tol: 0.5, unit: 'min',
      explain: '[0,9 / 0,1] × [(1 + 1) / 2] × 5 = 9 × 1 × 5 = 45 minutos.' },
    { type: 'num', q: 'Si la utilización baja al 80 %, con los mismos datos, ¿cuál es la nueva espera (en minutos)?', answer: 20, tol: 0.5, unit: 'min',
      explain: '[0,8 / 0,2] × 1 × 5 = 4 × 5 = 20 minutos. Diez puntos menos de utilización reducen la espera a menos de la mitad.' },
    { type: 'tf', q: 'Una utilización del 100 % de los recursos es el objetivo ideal en un servicio con llegadas variables.', answer: false,
      explain: 'Con variabilidad, la espera crece sin límite al acercarse al 100 %.' },
    { type: 'mcq', q: '¿Por qué una cola única para varios cajeros suele funcionar mejor que una cola por cajero?',
      options: ['Porque los cajeros trabajan más rápido', 'Porque agrupar la capacidad reduce el efecto de la variabilidad y ningún cajero queda ocioso mientras hay clientes esperando', 'Porque hay menos clientes', 'Porque es más barato'],
      answer: 1,
      explain: 'Es el efecto del pooling: los recursos compartidos absorben mejor la variabilidad.' },
    { type: 'match', q: 'Empareja cada principio de Maister con una forma de aplicarlo.',
      pairs: [['La espera desocupada parece más larga', 'Ofrecer entretenimiento o información mientras se espera'], ['La espera incierta parece más larga', 'Indicar el tiempo estimado de espera'], ['La espera injusta parece más larga', 'Respetar el orden de llegada de forma visible']],
      explain: 'La experiencia de la espera puede mejorar sin cambiar su duración.' },
    { type: 'open', q: '¿Dónde se forman colas en tu organización (clientes, aprobaciones, solicitudes internas)? ¿Qué parte se debe a la utilización y qué parte a la variabilidad?',
      guide: 'la utilización aproximada de los recursos, las fuentes de variabilidad (picos, casos excepcionales), si se podría agrupar capacidad y cómo se percibe la espera.' }
  ],
  resumen: [
    'Las colas se deben a la variabilidad, incluso con capacidad suficiente en promedio.',
    'La espera crece de forma explosiva cuando la utilización se acerca al 100 %.',
    'Reducir variabilidad, agrupar recursos y gestionar la percepción son las palancas.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 13,
  concept: `
<p>Los servicios tienen rasgos que complican su gestión: son <strong>intangibles</strong>, se producen y consumen a la vez, varían según quién los presta y no se pueden almacenar. Además, el cliente participa en la producción.</p>
<h3>El blueprint del servicio</h3>
<p>Lynn Shostack propuso en 1984 el <strong>blueprint</strong>, un mapa del servicio con varias capas:</p>
<ul>
<li><strong>Acciones del cliente</strong> y evidencias físicas que ve.</li>
<li><strong>Front office</strong>: interacciones visibles con el personal.</li>
<li><strong>Línea de visibilidad</strong>: separa lo que el cliente ve de lo que no ve.</li>
<li><strong>Back office</strong> y procesos de soporte: sistemas, logística, administración.</li>
</ul>
<p>El front office debe diseñarse para la experiencia; el back office, para la eficiencia y la estandarización.</p>
<h3>La cadena de beneficio del servicio</h3>
<p>Heskett y sus colegas de Harvard (1994) describieron la <strong>service-profit chain</strong>: empleados satisfechos y capaces generan valor para el cliente, lo que crea lealtad y, a su vez, crecimiento y rentabilidad.</p>
<h3>Capacidad perecedera</h3>
<p>Una hora de consulta no usada se pierde. Una clínica con 4 médicos que dedican 15 minutos por consulta durante 8 horas tiene una capacidad de 128 consultas al día. Si el 10 % de los pacientes no acude, puede programar unas 142 citas (128 / 0,9) para llenar la capacidad, a riesgo de esperas si todos vienen.</p>
<div class="example">El hospital Shouldice de Toronto solo opera hernias abdominales externas en pacientes seleccionados. Su foco le permite estandarizar la técnica, usar anestesia local y lograr recuperaciones rápidas y tasas de recaída muy bajas. En India, Aravind Eye Care opera cataratas a gran escala con un proceso muy estandarizado y un coste muy bajo, y atiende gratis a una gran parte de sus pacientes.</div>
<div class="key">En servicios, la operación es la experiencia: diseñar el proceso es diseñar lo que el cliente vive.</div>`,
  caso: {
    titulo: 'Hoteles Brisa: más eficiencia, peores valoraciones',
    situacion: `<p>Una cadena hotelera urbana ha automatizado el check-in con quioscos y ha reducido el personal de recepción un 40 %. Los costes han bajado, pero las valoraciones de los clientes han caído de 8,7 a 7,9 en un año.</p>`,
    dilema: `<p>El análisis muestra que los quioscos funcionan bien con clientes frecuentes, pero no con familias ni con clientes que llegan con incidencias. Recuperar parte del personal reduciría el ahorro conseguido.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo rediseñarías el servicio a ambos lados de la línea de visibilidad?'
  },
  ex: [
    { type: 'num', q: 'Una clínica tiene 4 médicos que atienden 8 horas al día, con 15 minutos por consulta. ¿Cuántas consultas puede atender al día?', answer: 128, tol: 0.5, unit: 'consultas',
      explain: '4 médicos × (8 × 60 / 15) = 4 × 32 = 128 consultas.' },
    { type: 'num', q: 'Si el 10 % de los pacientes no acude, ¿cuántas citas habría que programar para llenar las 128 consultas?', answer: 142.2, tol: 1, unit: 'citas',
      explain: '128 / 0,9 ≈ 142 citas. Es la lógica del overbooking de aerolíneas y hoteles.' },
    { type: 'match', q: 'Empareja cada elemento del blueprint con un ejemplo en un hotel.',
      pairs: [['Evidencia física', 'Estado del vestíbulo y de la habitación'], ['Front office', 'Recepcionista que hace el check-in'], ['Back office', 'Lavandería y asignación de habitaciones']],
      explain: 'La línea de visibilidad separa lo que el huésped ve de lo que no ve.' },
    { type: 'mcq', q: '¿Qué explica el éxito del hospital Shouldice?',
      options: ['Que trata todas las patologías', 'Su foco en un único tipo de operación y de paciente, que le permite estandarizar y especializarse', 'Que es el hospital más barato', 'Que no tiene médicos especialistas'],
      answer: 1,
      explain: 'Es un ejemplo de operación focalizada en servicios.' },
    { type: 'tf', q: 'La cadena de beneficio del servicio conecta la satisfacción de los empleados con la lealtad del cliente y la rentabilidad.', answer: true,
      explain: 'Heskett y sus colegas defendieron que la calidad interna del trabajo es el primer eslabón de la cadena.' },
    { type: 'mcq', q: 'En el caso de Hoteles Brisa, ¿qué solución es más coherente con el blueprint?',
      options: ['Retirar todos los quioscos', 'Mantener quioscos para clientes frecuentes y reforzar el personal para familias e incidencias', 'Reducir todavía más el personal', 'Bajar los precios'],
      answer: 1,
      explain: 'Segmentar el servicio permite automatizar lo estándar y dedicar personas donde aportan valor.' },
    { type: 'open', q: 'Dibuja mentalmente el blueprint de un servicio de tu organización. ¿Qué momentos de contacto deterioran la experiencia y qué procesos ocultos los causan?',
      guide: 'acciones del cliente, puntos de contacto, la línea de visibilidad, procesos internos que generan fallos visibles y qué estandarizar o personalizar.' }
  ],
  resumen: [
    'Los servicios son intangibles, simultáneos, variables y perecederos.',
    'El blueprint separa front office (experiencia) de back office (eficiencia).',
    'Empleados satisfechos generan clientes leales y rentabilidad.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 14,
  concept: `
<p>Diseñar la cadena de suministro es decidir <strong>qué hacer dentro y qué comprar fuera, dónde producir, dónde almacenar y cómo transportar</strong>. Son decisiones de largo plazo que fijan buena parte de los costes y del servicio.</p>
<h3>¿Cadena eficiente o cadena responsiva?</h3>
<p>Marshall Fisher (<em>HBR</em>, 1997) propuso adaptar la cadena al tipo de producto:</p>
<ul>
<li><strong>Productos funcionales</strong> (demanda estable, márgenes bajos, como pañales o pasta): cadena <strong>eficiente</strong>, centrada en el coste.</li>
<li><strong>Productos innovadores</strong> (demanda incierta, ciclos cortos, márgenes altos, como moda o electrónica): cadena <strong>responsiva</strong>, centrada en la rapidez y la flexibilidad.</li>
</ul>
<h3>Coste total puesto en destino</h3>
<p>Comparar proveedores solo por precio unitario es un error frecuente. Hay que sumar transporte, aranceles, inventario en tránsito y de seguridad, calidad y riesgo. Un proveedor asiático a 10 € puede acabar costando 12,5 € puesto en destino frente a 12 € de uno cercano a 11,4 €.</p>
<h3>Centralizar almacenes</h3>
<p>La <strong>ley de la raíz cuadrada</strong> aproxima el efecto de concentrar inventario: el stock de seguridad total se divide por √n al pasar de n almacenes a uno. Cuatro almacenes con 400 unidades de seguridad cada uno (1.600 en total) necesitarían unas 800 si se centralizan. A cambio, aumentan el coste de transporte y el plazo de entrega.</p>
<h3>Compras estratégicas: la matriz de Kraljic</h3>
<p>Peter Kraljic (1983) clasificó las compras por su impacto en el beneficio y por el riesgo de suministro: artículos <strong>estratégicos</strong> (alianzas), de <strong>apalancamiento</strong> (negociar con fuerza), <strong>cuello de botella</strong> (asegurar el suministro) y <strong>no críticos</strong> (simplificar).</p>
<div class="example">Zara aplica una cadena responsiva para las prendas de moda, fabricadas cerca y en lotes pequeños, y compra en Asia los básicos de demanda estable, que se benefician de una cadena eficiente. Una misma empresa puede necesitar varias cadenas de suministro.</div>
<div class="key">No hay una cadena de suministro óptima en abstracto: hay que diseñarla para el producto, la demanda y la estrategia.</div>`,
  caso: {
    titulo: 'Electrodomésticos Vega: ¿volver a producir cerca?',
    situacion: `<p>Una empresa de pequeños electrodomésticos fabrica todo en China. Tras las disrupciones logísticas de 2021 y el aumento de los fletes, sus plazos de reposición pasaron de 8 a 16 semanas y perdió ventas en campaña de Navidad.</p>`,
    dilema: `<p>Un proveedor en Turquía ofrece fabricar con un precio un 12 % mayor y un plazo de 3 semanas. El director financiero solo ve el sobrecoste; el director comercial, las ventas perdidas.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo compararías ambas opciones y para qué productos?'
  },
  ex: [
    { type: 'num', q: 'Proveedor asiático: precio 10 €, transporte 1,20 €, aranceles del 6 % sobre el precio y 0,70 € de coste de inventario en tránsito y seguridad. ¿Cuál es el coste total por unidad (en €)?', answer: 12.5, tol: 0.01, unit: '€',
      explain: '10 + 1,20 + 0,60 + 0,70 = 12,50 €. Un proveedor cercano a 11,40 € con 0,40 € de transporte y 0,20 € de inventario cuesta 12 €.' },
    { type: 'num', q: 'Cuatro almacenes mantienen 400 unidades de stock de seguridad cada uno. ¿Cuántas harían falta, aproximadamente, si se centralizan en uno solo?', answer: 800, tol: 1, unit: 'u',
      explain: '1.600 / √4 = 800 unidades, según la ley de la raíz cuadrada.' },
    { type: 'mcq', q: 'Según Fisher, ¿qué cadena de suministro necesita un producto de moda con demanda muy incierta?',
      options: ['Eficiente, para minimizar costes', 'Responsiva, para reaccionar rápido a la demanda', 'Cualquiera', 'La más barata disponible'],
      answer: 1,
      explain: 'En productos innovadores, el coste de las roturas y del stock obsoleto supera al ahorro de fabricación.' },
    { type: 'match', q: 'Empareja cada cuadrante de la matriz de Kraljic con su estrategia.',
      pairs: [['Estratégicos', 'Alianzas a largo plazo con el proveedor'], ['Apalancamiento', 'Negociar con fuerza y concentrar volumen'], ['Cuello de botella', 'Asegurar el suministro y buscar alternativas'], ['No críticos', 'Simplificar y automatizar la compra']],
      explain: 'Cada tipo de compra requiere una relación distinta con el proveedor.' },
    { type: 'tf', q: 'Comparar proveedores por el precio unitario es suficiente si la calidad es similar.', answer: false,
      explain: 'Transporte, aranceles, inventario, plazos y riesgo pueden cambiar la decisión.' },
    { type: 'order', q: 'Ordena el proceso para decidir entre fabricar dentro o comprar fuera.',
      items: ['Determinar si la actividad es fuente de ventaja competitiva', 'Calcular el coste total de cada opción', 'Evaluar riesgos y dependencia del proveedor', 'Decidir y diseñar la relación contractual'],
      explain: 'Primero la pregunta estratégica; después los números y los riesgos.' },
    { type: 'open', q: '¿Qué productos o compras de tu organización necesitarían una cadena eficiente y cuáles una responsiva? ¿Se gestionan igual?',
      guide: 'la incertidumbre de la demanda de cada producto, el coste de las roturas frente al del stock, el coste total puesto en destino y los riesgos de cada proveedor.' }
  ],
  resumen: [
    'Productos funcionales: cadena eficiente. Productos innovadores: cadena responsiva.',
    'Compara proveedores por el coste total puesto en destino, no por el precio unitario.',
    'La matriz de Kraljic define la relación adecuada con cada tipo de proveedor.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 12,
  concept: `
<p>A principios de los años noventa, Procter & Gamble observó algo extraño en los pañales Pampers: el consumo de los bebés era muy estable, pero los pedidos de los distribuidores fluctuaban mucho y los de P&G a sus proveedores todavía más. Hau Lee y sus colegas de Stanford llamaron a este fenómeno <strong>efecto látigo</strong> (1997).</p>
<h3>Cómo se produce</h3>
<p>Cada eslabón de la cadena (tienda, distribuidor, fabricante, proveedor) solo ve los pedidos del siguiente y reacciona a ellos, no a la demanda final. Pequeñas variaciones del consumo se amplifican aguas arriba. El “juego de la cerveza”, desarrollado en el MIT a partir de los trabajos de Jay Forrester, lo demuestra en clase: aunque la demanda cambie una sola vez, los participantes generan grandes oscilaciones.</p>
<h3>Las cuatro causas</h3>
<ul>
<li><strong>Actualización de previsiones</strong> basada en los pedidos recibidos, no en el consumo real.</li>
<li><strong>Agrupación de pedidos</strong> en lotes grandes y poco frecuentes.</li>
<li><strong>Fluctuación de precios:</strong> promociones que provocan compras anticipadas.</li>
<li><strong>Racionamiento:</strong> cuando hay escasez, los clientes piden de más para asegurarse su parte.</li>
</ul>
<h3>Soluciones</h3>
<p>Compartir los datos de venta al consumidor, el <strong>inventario gestionado por el proveedor</strong> (VMI), pedidos más pequeños y frecuentes, precios estables (<em>every day low price</em>), asignar la escasez por ventas históricas y reducir los plazos.</p>
<div class="example">En 2020, al inicio de la pandemia, el papel higiénico desapareció de los supermercados aunque el consumo total apenas había cambiado. El acopio de los hogares, los pedidos urgentes de las cadenas y los fabricantes funcionando con capacidad fija produjeron un efecto látigo de manual. Walmart y P&G, que compartían datos de venta desde los años ochenta, son el ejemplo contrario de coordinación.</div>
<div class="key">El efecto látigo se combate con información compartida y coordinación, no con más inventario en cada eslabón.</div>`,
  caso: {
    titulo: 'Lácteos del Valle: promociones que salen caras',
    situacion: `<p>Un fabricante de lácteos hace promociones trimestrales con un 15 % de descuento a las cadenas de distribución. En esas semanas recibe pedidos del triple de lo normal y después, durante un mes, casi nada. La planta alterna horas extra con paradas.</p>`,
    dilema: `<p>Las promociones son la principal herramienta del equipo comercial para cumplir objetivos trimestrales. Sustituirlas por precios estables y reposición basada en los datos de venta de las cadenas exige cambiar incentivos y negociar con clientes que valoran los descuentos.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo reducirías el efecto látigo sin perder a los clientes?'
  },
  ex: [
    { type: 'num', q: 'La desviación típica de la demanda en tienda es de 50 unidades semanales y la de los pedidos que recibe el fabricante es de 400. ¿Cuál es el factor de amplificación?', answer: 8, tol: 0.05, unit: 'veces',
      explain: '400 / 50 = 8. La variabilidad se multiplica por 8 al subir por la cadena.' },
    { type: 'match', q: 'Empareja cada causa del efecto látigo con una solución.',
      pairs: [['Previsiones basadas en pedidos', 'Compartir los datos de venta al consumidor'], ['Pedidos en lotes grandes', 'Pedidos pequeños y frecuentes'], ['Promociones de precio', 'Precios estables todos los días'], ['Racionamiento en escasez', 'Asignar según ventas históricas']],
      explain: 'Cada causa tiene una contramedida basada en información o en reglas de coordinación.' },
    { type: 'order', q: 'Ordena los eslabones desde donde la variabilidad es menor hasta donde es mayor.',
      items: ['Consumidor final', 'Tienda', 'Distribuidor', 'Fabricante', 'Proveedor de materias primas'],
      explain: 'La variabilidad crece al alejarse del consumidor.' },
    { type: 'tf', q: 'El efecto látigo solo aparece cuando la demanda final es muy variable.', answer: false,
      explain: 'Aparece incluso con demanda estable, como mostró el caso de los pañales Pampers.' },
    { type: 'mcq', q: '¿Por qué desapareció el papel higiénico de los supermercados en 2020?',
      options: ['Porque se dejó de fabricar', 'Por el acopio de los hogares, que se amplificó en los pedidos de las cadenas mientras la capacidad de los fabricantes era fija', 'Por una huelga de transporte', 'Por un aumento duradero del consumo'],
      answer: 1,
      explain: 'El consumo total apenas cambió, pero las compras y los pedidos sí.' },
    { type: 'mcq', q: '¿Qué es el VMI?',
      options: ['Un impuesto sobre el inventario', 'Un sistema en el que el proveedor gestiona la reposición del inventario del cliente con sus datos de consumo', 'Una técnica de previsión estadística', 'Un tipo de almacén automatizado'],
      answer: 1,
      explain: 'Con el VMI, el proveedor ve el consumo real y decide la reposición, lo que elimina una capa de distorsión.' },
    { type: 'open', q: '¿Qué prácticas de tu organización o de tus clientes generan oscilaciones artificiales en la demanda (cierres trimestrales, promociones, lotes)? ¿Qué cambiarías?',
      guide: 'qué datos de consumo real se comparten, qué incentivos comerciales generan picos, qué coste tienen las oscilaciones en producción y cómo negociar un cambio con los clientes.' }
  ],
  resumen: [
    'El efecto látigo amplifica la variabilidad de la demanda al subir por la cadena.',
    'Sus causas: previsiones sobre pedidos, lotes, promociones y racionamiento.',
    'Se combate compartiendo información y coordinando, no acumulando stock.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 14,
  concept: `
<p>Las cadenas de suministro globales y ajustadas son eficientes, pero frágiles. La última década ha ofrecido muchos ejemplos de disrupción: el terremoto de Japón de 2011, la pandemia, la escasez de chips de 2021 o el bloqueo del canal de Suez por el portacontenedores <em>Ever Given</em> durante seis días en marzo de 2021.</p>
<h3>Medir la exposición</h3>
<p>El riesgo puede estimarse como <strong>probabilidad × impacto</strong>. Una disrupción con un 5 % de probabilidad anual y un impacto de 40 millones supone una pérdida esperada de 2 millones al año. David Simchi-Levi propuso dos métricas útiles para cada proveedor o instalación:</p>
<ul>
<li><strong>Tiempo de recuperación (TTR):</strong> cuánto tarda en volver a funcionar tras una disrupción.</li>
<li><strong>Tiempo de supervivencia (TTS):</strong> cuánto aguanta la empresa sin ese suministro, con su inventario y alternativas.</li>
</ul>
<p>Si el TTR supera al TTS, hay un riesgo de interrupción de las ventas.</p>
<h3>Estrategias de resiliencia</h3>
<p>Diversificar proveedores, mapear la cadena más allá del primer nivel, mantener stock estratégico de componentes críticos, diseñar productos con componentes intercambiables y tener planes de continuidad ensayados.</p>
<div class="example">En marzo de 2000 un incendio en una planta de Philips en Albuquerque afectó a chips que usaban Nokia y Ericsson. Nokia detectó el problema en días, escaló el asunto a la alta dirección y aseguró capacidad alternativa. Ericsson reaccionó tarde, perdió ventas importantes y al año siguiente dejó de fabricar móviles por su cuenta para crear Sony Ericsson. Tras el terremoto de 2011, Toyota mapeó miles de proveedores de segundo y tercer nivel y acumuló stock de semiconductores; en 2021 sufrió la escasez de chips menos que muchos rivales.</div>
<div class="key">La resiliencia tiene un coste, como un seguro. La pregunta no es si pagarlo, sino dónde: en los puntos donde el tiempo de recuperación supera al de supervivencia.</div>`,
  caso: {
    titulo: 'Equipos Médicos Orión: un único proveedor',
    situacion: `<p>Un fabricante de monitores médicos compra un sensor crítico a un único proveedor en Taiwán. Si ese proveedor fallara, tardaría unas 20 semanas en homologar otro. Con su inventario actual, la empresa aguanta 4 semanas.</p>`,
    dilema: `<p>Homologar un segundo proveedor cuesta 1,5 millones y encarece el sensor un 8 %. Aumentar el stock a 16 semanas inmoviliza 6 millones de euros. El consejo pide una recomendación justificada.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué combinación de medidas propondrías al consejo?'
  },
  ex: [
    { type: 'num', q: 'Una disrupción tiene un 5 % de probabilidad anual y un impacto de 40 millones. ¿Cuál es la pérdida esperada anual (en millones)?', answer: 2, tol: 0.01, unit: 'M€',
      explain: '0,05 × 40 = 2 millones al año.' },
    { type: 'num', q: 'El tiempo de recuperación de un proveedor es de 8 semanas y el de supervivencia de la empresa, de 3. ¿Cuántas semanas quedaría expuesta sin suministro?', answer: 5, tol: 0.05, unit: 'semanas',
      explain: '8 − 3 = 5 semanas sin poder abastecer a los clientes si no hay medidas adicionales.' },
    { type: 'mcq', q: '¿Qué diferenció a Nokia de Ericsson tras el incendio de Philips en 2000?',
      options: ['Nokia tenía más stock de chips', 'Nokia detectó y escaló el problema rápidamente y aseguró capacidad alternativa', 'Ericsson no usaba esos chips', 'Nokia compró la planta de Philips'],
      answer: 1,
      explain: 'La rapidez de detección y de decisión fue la diferencia: la misma disrupción tuvo consecuencias muy distintas.' },
    { type: 'tf', q: 'Tener siempre dos proveedores para cada componente es la mejor estrategia de resiliencia.', answer: false,
      explain: 'La diversificación tiene costes. Conviene aplicarla donde el riesgo y el impacto lo justifican, no en todo.' },
    { type: 'order', q: 'Ordena los pasos de gestión del riesgo de la cadena de suministro.',
      items: ['Mapear la cadena más allá del primer nivel', 'Identificar los puntos críticos', 'Estimar probabilidad, impacto, TTR y TTS', 'Elegir medidas de mitigación', 'Ensayar y actualizar los planes de continuidad'],
      explain: 'Sin mapa no se ven los riesgos de segundo y tercer nivel, que a menudo son los que fallan.' },
    { type: 'match', q: 'Empareja cada disrupción con su lección principal.',
      pairs: [['Terremoto de Japón 2011', 'Mapear proveedores de segundo y tercer nivel'], ['Ever Given en Suez 2021', 'Dependencia de rutas logísticas concentradas'], ['Escasez de chips 2021', 'Stock estratégico de componentes críticos']],
      explain: 'Cada crisis reveló un tipo distinto de fragilidad.' },
    { type: 'open', q: '¿Cuál es el punto más frágil de la cadena de suministro de tu organización? Estima su tiempo de recuperación y su tiempo de supervivencia.',
      guide: 'un proveedor, instalación o ruta concretos, una estimación de TTR y TTS, el impacto en ventas y qué medida mitigaría el riesgo a un coste razonable.' }
  ],
  resumen: [
    'Las cadenas ajustadas y globales son eficientes, pero frágiles.',
    'Si el tiempo de recuperación supera al de supervivencia, hay riesgo de interrupción.',
    'La resiliencia es un seguro: hay que pagarlo donde el riesgo lo justifica.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 13,
  concept: `
<p>Las operaciones concentran gran parte del impacto ambiental de una empresa: energía, materiales, residuos y transporte. Integrar la sostenibilidad ya no es solo reputación: es regulación, coste y acceso a clientes y financiación.</p>
<h3>Medir las emisiones: los tres alcances</h3>
<p>El <strong>GHG Protocol</strong> clasifica las emisiones de gases de efecto invernadero:</p>
<ul>
<li><strong>Alcance 1:</strong> emisiones directas de instalaciones y vehículos propios.</li>
<li><strong>Alcance 2:</strong> emisiones de la electricidad y la energía compradas.</li>
<li><strong>Alcance 3:</strong> emisiones de toda la cadena de valor: proveedores, transporte, uso y fin de vida de los productos. En muchas empresas son la gran mayoría.</li>
</ul>
<p>En la Unión Europea, la directiva de información corporativa sobre sostenibilidad (CSRD) obliga a las grandes empresas a informar de forma auditada, y el régimen de comercio de derechos de emisión pone precio a la tonelada de CO₂ en sectores industriales.</p>
<h3>De lineal a circular</h3>
<p>La economía lineal es “extraer, fabricar, usar y tirar”. La <strong>economía circular</strong>, impulsada por la Fundación Ellen MacArthur, busca mantener productos y materiales en uso. Las estrategias, de mayor a menor valor retenido: <strong>reducir, reutilizar, reparar, remanufacturar y reciclar</strong>.</p>
<div class="example">Caterpillar remanufactura motores y componentes usados con prestaciones de producto nuevo y menos material y energía. Patagonia repara y revende ropa usada con su programa Worn Wear. Philips ofreció en el aeropuerto de Schiphol la iluminación como servicio: el aeropuerto paga por la luz, Philips conserva la propiedad de las lámparas y tiene incentivos para que duren y se reutilicen.</div>
<div class="key">El diseño del producto y de la cadena decide la mayor parte del impacto ambiental. La sostenibilidad se gana en las operaciones, no en el informe anual.</div>`,
  caso: {
    titulo: 'Envases Levante: el cliente exige datos',
    situacion: `<p>Un fabricante de envases de plástico recibe una carta de su mayor cliente, una multinacional de alimentación: en dos años solo comprará a proveedores con objetivos de reducción de emisiones verificados y con al menos un 30 % de material reciclado.</p>`,
    dilema: `<p>Cumplir exige invertir 8 millones en líneas de reciclado y en energía renovable, y el plástico reciclado de calidad alimentaria es hoy más caro que el virgen. No cumplir supone perder el 40 % de las ventas.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Es una amenaza, una oportunidad o ambas?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada alcance de emisiones con su contenido.',
      pairs: [['Alcance 1', 'Emisiones directas de instalaciones y vehículos propios'], ['Alcance 2', 'Electricidad y energía compradas'], ['Alcance 3', 'Proveedores, transporte y uso del producto']],
      explain: 'El alcance 3 suele ser el mayor y el más difícil de medir.' },
    { type: 'num', q: 'Una planta emite 20.000 toneladas de CO₂ al año sujetas a derechos de emisión. Con un precio de 80 € por tonelada, ¿cuál es el coste anual (en millones de €)?', answer: 1.6, tol: 0.01, unit: 'M€',
      explain: '20.000 × 80 = 1.600.000 € = 1,6 millones al año.' },
    { type: 'order', q: 'Ordena las estrategias circulares de mayor a menor valor retenido.',
      items: ['Reducir', 'Reutilizar', 'Reparar', 'Remanufacturar', 'Reciclar'],
      explain: 'Reciclar es mejor que tirar, pero destruye la mayor parte del valor del producto.' },
    { type: 'tf', q: 'Las emisiones de los proveedores de una empresa forman parte de su alcance 3.', answer: true,
      explain: 'El alcance 3 incluye las emisiones de toda la cadena de valor, aguas arriba y aguas abajo.' },
    { type: 'mcq', q: '¿Por qué el modelo de iluminación como servicio de Philips en Schiphol favorece la circularidad?',
      options: ['Porque las lámparas son más baratas', 'Porque Philips conserva la propiedad y gana más si las lámparas duran y se reutilizan', 'Porque el aeropuerto consume más luz', 'Porque elimina la necesidad de mantenimiento'],
      answer: 1,
      explain: 'Cuando el fabricante cobra por el servicio, sus incentivos se alinean con la durabilidad.' },
    { type: 'mcq', q: 'En el caso de Envases Levante, ¿cuál es el argumento estratégico más sólido para invertir?',
      options: ['Mejorar la imagen de la empresa', 'Proteger el 40 % de las ventas y anticiparse a una exigencia que probablemente extenderán otros clientes', 'Recibir subvenciones', 'Ninguno: es mejor esperar'],
      answer: 1,
      explain: 'Cuando los grandes clientes cambian sus criterios de compra, la sostenibilidad se convierte en una condición para competir.' },
    { type: 'open', q: '¿Dónde está la mayor parte del impacto ambiental de tu organización o sector? ¿Qué cambio de diseño de producto u operaciones lo reduciría y qué coste tendría?',
      guide: 'una estimación de los alcances, el peso del alcance 3, opciones circulares concretas, su coste y su posible retorno (ahorros, clientes, financiación, regulación).' }
  ],
  resumen: [
    'Las emisiones se miden en tres alcances; el alcance 3 suele ser el mayor.',
    'La economía circular prioriza reducir, reutilizar, reparar y remanufacturar antes que reciclar.',
    'La regulación y los clientes convierten la sostenibilidad en una condición para competir.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 13,
  concept: `
<p>La <strong>Industria 4.0</strong> integra sensores, conectividad, datos y automatización en las operaciones. Sus tecnologías principales son el internet de las cosas (IoT), los gemelos digitales, la robótica, la fabricación aditiva y la inteligencia artificial.</p>
<h3>Aplicaciones con valor</h3>
<ul>
<li><strong>Mantenimiento predictivo:</strong> sensores que anticipan averías antes de que paren la línea.</li>
<li><strong>Gemelo digital:</strong> modelo virtual de una planta o producto para simular cambios sin riesgo.</li>
<li><strong>Robótica y almacenes automatizados:</strong> en 2012 Amazon compró Kiva Systems por 775 millones de dólares; sus robots llevan las estanterías a los operarios en lugar de que estos recorran el almacén.</li>
<li><strong>Servitización:</strong> los datos permiten vender resultados. Rolls-Royce cobra a las aerolíneas por hora de vuelo de sus motores (“Power by the Hour”) y gestiona su mantenimiento con los datos que envían.</li>
</ul>
<h3>Medir la eficiencia del equipo: OEE</h3>
<p>El <strong>OEE</strong> (eficiencia global del equipo) multiplica tres factores: <strong>disponibilidad × rendimiento × calidad</strong>. Una máquina disponible el 90 % del tiempo, que trabaja al 95 % de su velocidad y con un 98 % de piezas buenas, tiene un OEE del 83,8 %. Muchas plantas que creen estar “a tope” tienen OEE muy inferiores.</p>
<h3>Decidir la inversión</h3>
<p>Una automatización que cuesta 2 millones y ahorra 500.000 € al año tiene un periodo de recuperación de 4 años. Pero el cálculo debe incluir integración, formación, mantenimiento y flexibilidad perdida.</p>
<div class="example">La planta de electrónica de Siemens en Amberg (Alemania) es un referente de Industria 4.0: los productos se comunican con las máquinas, la mayor parte del proceso está automatizada y la tasa de defectos es muy baja. Su éxito se apoya en décadas de mejora de procesos previas a la digitalización.</div>
<div class="key">Bill Gates lo resumió así: la automatización aplicada a una operación eficiente magnifica la eficiencia; aplicada a una ineficiente, magnifica la ineficiencia. Primero mejora el proceso; después digitalízalo.</div>`,
  caso: {
    titulo: 'Plásticos Meridiano: la fábrica inteligente',
    situacion: `<p>Un proveedor de piezas de plástico para automoción tiene un OEE del 58 %, con frecuentes averías imprevistas y cambios de molde de dos horas. Un integrador tecnológico le ofrece una solución de fábrica inteligente con sensores, gemelo digital y robots por 6 millones de euros.</p>`,
    dilema: `<p>El director de planta cree que antes deberían reducir los cambios de molde y mejorar el mantenimiento con métodos lean, con una inversión mucho menor. El consejo, impresionado por la presentación del integrador, presiona para no quedarse atrás tecnológicamente.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿En qué orden plantearías la mejora y la digitalización?'
  },
  ex: [
    { type: 'num', q: 'Una máquina tiene una disponibilidad del 90 %, un rendimiento del 95 % y una calidad del 98 %. ¿Cuál es su OEE (en %)?', answer: 83.8, tol: 0.1, unit: '%',
      explain: '0,90 × 0,95 × 0,98 = 0,8379 ≈ 83,8 %.' },
    { type: 'num', q: 'Una automatización cuesta 2 millones de euros y ahorra 500.000 € al año. ¿Cuál es su periodo de recuperación en años?', answer: 4, tol: 0.05, unit: 'años',
      explain: '2.000.000 / 500.000 = 4 años, sin contar costes de integración ni el valor del dinero en el tiempo.' },
    { type: 'match', q: 'Empareja cada tecnología con su aplicación típica.',
      pairs: [['Sensores IoT', 'Mantenimiento predictivo de máquinas'], ['Gemelo digital', 'Simular cambios en la planta sin riesgo'], ['Fabricación aditiva', 'Prototipos y piezas de bajo volumen'], ['Robots móviles', 'Llevar estanterías a los operarios']],
      explain: 'Cada tecnología resuelve un problema concreto; la pregunta es cuál es el tuyo.' },
    { type: 'mcq', q: '¿Qué modelo de negocio representa “Power by the Hour” de Rolls-Royce?',
      options: ['Venta de motores con descuento', 'Servitización: cobrar por horas de vuelo y gestionar el mantenimiento con datos del motor', 'Alquiler de aviones', 'Fabricación bajo pedido'],
      answer: 1,
      explain: 'Rolls-Royce vende disponibilidad del motor y asume su mantenimiento, apoyándose en los datos de uso.' },
    { type: 'tf', q: 'Automatizar un proceso ineficiente lo hace eficiente.', answer: false,
      explain: 'La automatización magnifica la eficiencia o la ineficiencia del proceso. Primero hay que mejorarlo.' },
    { type: 'mcq', q: 'En el caso de Plásticos Meridiano, ¿qué secuencia es más sensata?',
      options: ['Invertir los 6 millones de inmediato', 'Reducir cambios de molde y averías con lean, medir el OEE y después digitalizar donde aporte más valor', 'No hacer nada', 'Externalizar la producción'],
      answer: 1,
      explain: 'Con un OEE del 58 %, hay mucha mejora posible sin tecnología. Digitalizar después multiplica los resultados.' },
    { type: 'open', q: '¿Qué proyecto de digitalización o automatización tiene sentido en tu organización? ¿Qué proceso habría que mejorar antes y cómo medirías el retorno?',
      guide: 'un problema operativo concreto, el proceso actual y sus ineficiencias, indicadores (OEE, plazos, defectos), costes completos y riesgos de la tecnología.' }
  ],
  resumen: [
    'La Industria 4.0 combina sensores, datos, automatización e IA en las operaciones.',
    'OEE = disponibilidad × rendimiento × calidad: mide la eficiencia real del equipo.',
    'Primero mejora el proceso; después digitalízalo.'
  ]
}

]);
