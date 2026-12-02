/* =========================================================
   MÓDULO 1 — Contabilidad financiera y lectura de estados financieros
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(1, [

/* ---------- 1 ---------- */
{
  minutes: 12,
  concept: `
<p>Warren Buffett lo resume así: <em>la contabilidad es el lenguaje de los negocios</em>. Un directivo que no la domina depende siempre de la interpretación de otros. La contabilidad financiera traduce miles de transacciones a un conjunto reducido de estados que permiten responder tres preguntas: <strong>¿qué tiene y qué debe la empresa?</strong>, <strong>¿gana dinero?</strong> y <strong>¿genera caja?</strong></p>
<h3>Contabilidad financiera vs. contabilidad de gestión</h3>
<ul>
<li><strong>Financiera:</strong> dirigida a usuarios externos (accionistas, bancos, Hacienda, reguladores). Está sujeta a normas obligatorias y es auditada.</li>
<li><strong>De gestión (analítica):</strong> dirigida a la dirección. Libre en su forma: costes por producto, márgenes por cliente, presupuestos.</li>
</ul>
<h3>Los marcos normativos</h3>
<p>En la Unión Europea, los grupos cotizados elaboran sus cuentas consolidadas con las <strong>NIIF/IFRS</strong> adoptadas por la UE (Reglamento 1606/2002, obligatorio desde 2005). En España, las cuentas individuales siguen el <strong>Plan General de Contabilidad de 2007</strong>, muy próximo a las NIIF. En EE. UU. rigen los <strong>US GAAP</strong> del FASB.</p>
<h3>Los estados financieros</h3>
<ul>
<li><strong>Balance:</strong> fotografía de activos, pasivos y patrimonio neto en una fecha.</li>
<li><strong>Cuenta de pérdidas y ganancias:</strong> la película de ingresos y gastos de un período.</li>
<li><strong>Estado de flujos de efectivo:</strong> de dónde viene y a dónde va la caja.</li>
<li><strong>Estado de cambios en el patrimonio neto</strong> y <strong>memoria</strong>: las notas, donde se esconde buena parte de la información relevante (políticas contables, riesgos, litigios, partes vinculadas).</li>
</ul>
<div class="example">Inditex publica cada año un informe anual con cuentas consolidadas NIIF auditadas. Un analista experto lee primero el informe de auditoría y la memoria, no la nota de prensa: allí descubre, por ejemplo, el impacto de los arrendamientos de tiendas o el detalle de la caja neta.</div>
<div class="key">Para un director general, la contabilidad no es un fin: es la herramienta para hacer preguntas incómodas. ¿Por qué crece el beneficio y no la caja? ¿Por qué aumentan los días de cobro? ¿Qué hay detrás de un “resultado extraordinario”?</div>`,
  caso: {
    titulo: 'Conservas del Cantábrico: crecer a ciegas',
    situacion: `<p>Acabas de ser nombrado director general de una conservera familiar de 85 millones de euros de facturación. El informe mensual que recibes solo contiene ventas por cliente. El banco principal solicita el cumplimiento trimestral de un <em>covenant</em> (deuda financiera neta/EBITDA &lt; 3,5x) y el director financiero, a punto de jubilarse, prepara las cuentas solo una vez al año con la gestoría.</p>`,
    dilema: `<p>El consejo quiere aprovechar un gran contrato con una cadena europea que exige ampliar capacidad. Tú crees que antes hace falta un sistema de información financiera fiable (cierre mensual, flujos de caja, costes por línea), que costará unos 600.000 euros y un año de trabajo.</p>`,
    pregunta: '¿Qué harías tú como director general: priorizas el crecimiento o el sistema de información? ¿Cómo lo argumentarías ante el consejo?'
  },
  ex: [
    { type: 'mcq', q: '¿Qué normas deben aplicar los grupos cotizados de la UE en sus cuentas consolidadas?',
      options: ['El Plan General de Contabilidad de cada país', 'Las NIIF/IFRS adoptadas por la Unión Europea', 'Los US GAAP del FASB', 'Las normas que elija libremente el consejo'],
      answer: 1,
      explain: 'Desde 2005, el Reglamento (CE) 1606/2002 obliga a los grupos cotizados de la UE a usar las NIIF adoptadas por la UE en sus estados consolidados. El PGC español se aplica a las cuentas individuales.' },
    { type: 'tf', q: 'La contabilidad de gestión está sujeta a normas obligatorias como el Plan General de Contabilidad.', answer: false,
      explain: 'La contabilidad de gestión es interna y su formato es libre: se diseña para decidir (costes, márgenes, presupuestos). Solo la financiera está regulada y auditada.' },
    { type: 'match', q: 'Empareja cada estado financiero con lo que muestra.',
      pairs: [['Balance', 'Activos, pasivos y patrimonio en una fecha'], ['Cuenta de resultados', 'Ingresos y gastos de un período'], ['Flujos de efectivo', 'Entradas y salidas de caja del período'], ['Memoria', 'Políticas contables, riesgos y detalle de partidas']],
      explain: 'El balance es un stock (foto), la cuenta de resultados y los flujos de efectivo son flujos (película), y la memoria aporta el contexto imprescindible para interpretarlos.' },
    { type: 'mcq', q: '¿Qué usuario de la información financiera se centra sobre todo en la capacidad de la empresa para devolver la deuda?',
      options: ['Los acreedores financieros (bancos, bonistas)', 'Los clientes', 'El departamento de marketing', 'Los competidores'],
      answer: 0,
      explain: 'Bancos y bonistas analizan solvencia, liquidez y generación de caja; por eso imponen covenants como deuda neta/EBITDA.' },
    { type: 'num', q: 'Una empresa factura 800.000 € y sus gastos totales son 650.000 €. ¿Cuál es su margen neto (beneficio/ventas) en porcentaje?', answer: 18.75, tol: 0.1, unit: '%',
      explain: 'Beneficio = 800.000 − 650.000 = 150.000 €. Margen = 150.000 / 800.000 = 18,75 %.' },
    { type: 'open', q: 'Piensa en una empresa que conozcas bien (la tuya o una cotizada). ¿Qué tres preguntas le harías a su director financiero después de leer sus cuentas?',
      guide: 'preguntas sobre generación de caja frente a beneficio, sostenibilidad de márgenes, nivel de endeudamiento, partidas no recurrentes y riesgos explicados en la memoria.' }
  ],
  resumen: [
    'La contabilidad financiera es el lenguaje común entre la empresa y sus inversores, acreedores y reguladores; la de gestión sirve para decidir internamente.',
    'Los cotizados de la UE consolidan con NIIF; en España las cuentas individuales siguen el PGC 2007.',
    'Balance, cuenta de resultados y flujos de efectivo responden a tres preguntas distintas: qué tengo y debo, si gano dinero y si genero caja.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 13,
  concept: `
<p>Toda la contabilidad descansa en una identidad:</p>
<div class="formula">Activo = Pasivo + Patrimonio neto</div>
<p>El <strong>activo</strong> son los recursos controlados por la empresa de los que espera obtener beneficios futuros. El lado derecho explica <strong>cómo se han financiado</strong>: con recursos ajenos (<strong>pasivo</strong>) o propios (<strong>patrimonio neto</strong>: capital aportado, reservas y resultado del ejercicio).</p>
<h3>Estructura del balance</h3>
<table>
<tr><th>Activo</th><th>Patrimonio neto y pasivo</th></tr>
<tr><td><strong>No corriente:</strong> inmovilizado material, intangible, fondo de comercio, inversiones a largo plazo</td><td><strong>Patrimonio neto:</strong> capital, reservas, resultado</td></tr>
<tr><td><strong>Corriente:</strong> existencias, clientes, inversiones a corto, efectivo</td><td><strong>Pasivo no corriente:</strong> deuda a más de un año</td></tr>
<tr><td></td><td><strong>Pasivo corriente:</strong> proveedores, deuda a menos de un año</td></tr>
</table>
<h3>La partida doble</h3>
<p>Cada transacción afecta al menos a dos partidas y la igualdad se mantiene siempre. Comprar una máquina de 100 a crédito aumenta el activo (+100) y el pasivo (+100). Pagar 30 de deuda con caja reduce activo (−30) y pasivo (−30). Una ampliación de capital en efectivo aumenta activo y patrimonio neto.</p>
<div class="example">El balance revela el modelo de negocio. Iberdrola tiene la mayor parte de su activo en inmovilizado (redes y centrales) financiado en buena medida con deuda a largo plazo. Inditex, en cambio, mantiene durante años una posición de <strong>caja neta</strong> muy elevada y apenas deuda financiera.</div>
<h3>Atención al patrimonio neto</h3>
<p>En España, la Ley de Sociedades de Capital (art. 363) establece que es causa de disolución que las pérdidas reduzcan el patrimonio neto por debajo de la mitad del capital social, salvo que se aumente o reduzca el capital o se solicite el concurso. Un patrimonio neto negativo no implica cerrar al día siguiente, pero obliga a actuar.</p>
<div class="key">Leer un balance es preguntarse: ¿en qué invierte la empresa? ¿Cómo lo financia? ¿Encajan los plazos (activos a largo financiados con recursos a largo)?</div>`,
  caso: {
    titulo: 'Hoteles Mirador: el balance que preocupa al banco',
    situacion: `<p>Una cadena hotelera mediana tiene 400 millones en activos, casi todos hoteles en propiedad. Tras dos años de pérdidas, su patrimonio neto ha caído a 35 millones y el capital social es de 80 millones. Una parte creciente de la deuda vence en los próximos 12 meses.</p>`,
    dilema: `<p>Puedes vender dos hoteles y alquilarlos de nuevo (<em>sale and leaseback</em>) para reducir deuda, pedir a la familia una ampliación de capital que diluiría a algunas ramas, o renegociar la deuda alargando plazos a cambio de un tipo de interés más alto.</p>`,
    pregunta: '¿Qué harías tú como director general para reequilibrar el balance? ¿Qué riesgos asumes con cada opción?'
  },
  ex: [
    { type: 'num', q: 'Una empresa tiene un activo de 500 y un pasivo de 320. ¿Cuál es su patrimonio neto?', answer: 180, tol: 0,
      explain: 'Patrimonio neto = Activo − Pasivo = 500 − 320 = 180.' },
    { type: 'mcq', q: 'La empresa compra una máquina de 100 a pagar en 18 meses. ¿Cómo afecta al balance?',
      options: ['Activo +100 y patrimonio neto +100', 'Activo +100 y pasivo corriente +100', 'Activo +100 y pasivo no corriente +100', 'No afecta hasta que se pague'],
      answer: 2,
      why: ['El patrimonio neto no cambia: nadie ha aportado capital ni hay resultado.', 'El pago vence a más de 12 meses, así que no es pasivo corriente.', '', 'Contablemente la operación se registra cuando se produce, no cuando se paga (devengo).'],
      explain: 'Aumenta el inmovilizado (activo no corriente) y una deuda con vencimiento superior a un año (pasivo no corriente). La igualdad se mantiene.' },
    { type: 'match', q: 'Clasifica cada partida en el balance.',
      pairs: [['Maquinaria', 'Activo no corriente'], ['Clientes', 'Activo corriente'], ['Préstamo a 5 años', 'Pasivo no corriente'], ['Proveedores', 'Pasivo corriente'], ['Reservas', 'Patrimonio neto']],
      explain: 'La clave es la naturaleza (recurso u obligación) y el plazo: corriente si se espera realizar o liquidar en el ciclo normal de explotación o en menos de 12 meses.' },
    { type: 'tf', q: 'En España, si las pérdidas dejan el patrimonio neto por debajo de la mitad del capital social, la sociedad incurre en causa de disolución salvo que se adopten medidas.', answer: true,
      explain: 'Es el art. 363.1.e) de la Ley de Sociedades de Capital. Los administradores deben convocar junta en dos meses para disolver, reequilibrar el patrimonio o solicitar el concurso, so pena de responsabilidad personal.' },
    { type: 'num', q: 'Activo inicial 1.000 y patrimonio neto 400. La empresa compra existencias por 50 a crédito y después paga 30 de deuda bancaria con caja. ¿Cuál es el activo total final?', answer: 1020, tol: 0,
      explain: 'La compra a crédito suma 50 al activo (y al pasivo). El pago de deuda resta 30 de caja (y 30 de pasivo). 1.000 + 50 − 30 = 1.020.' },
    { type: 'mcq', q: 'Una ampliación de capital de 200 suscrita y desembolsada en efectivo:',
      options: ['Aumenta el activo y el pasivo', 'Aumenta el activo y el patrimonio neto', 'Solo aumenta el patrimonio neto', 'Aumenta el pasivo y reduce el patrimonio neto'],
      answer: 1,
      explain: 'Entra caja (activo +200) y aumenta el capital (patrimonio neto +200). Es financiación propia, no deuda.' },
    { type: 'open', q: 'Elige una empresa cotizada que conozcas. Sin mirar sus cuentas, ¿cómo esperas que sea su balance (peso del inmovilizado, del circulante, nivel de deuda)? ¿Por qué? Después compruébalo.',
      guide: 'relacionar modelo de negocio con estructura del balance: intensidad de capital, ciclo de cobros y pagos, estabilidad de los flujos (que permite más deuda) y equilibrio de plazos.' }
  ],
  resumen: [
    'Activo = Pasivo + Patrimonio neto: el activo dice en qué invierte la empresa; el pasivo y el patrimonio, cómo lo financia.',
    'Cada transacción afecta a dos partidas (partida doble) y la igualdad se mantiene siempre.',
    'El balance revela el modelo de negocio y la solidez financiera; vigila el equilibrio de plazos y el patrimonio neto.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 12,
  concept: `
<p>Los estados financieros deben expresar la <strong>imagen fiel</strong> del patrimonio, la situación financiera y los resultados. Para lograrlo, se apoyan en principios que todo directivo debe conocer porque determinan cuándo y cuánto beneficio se reporta.</p>
<h3>Devengo: la clave de todo</h3>
<p>Los ingresos y gastos se registran <strong>cuando ocurren</strong> (se devengan), con independencia de cuándo se cobran o se pagan. Si una empresa de software cobra el 1 de octubre una suscripción anual de 12.000 €, a 31 de diciembre solo ha devengado 3 meses: reconoce 3.000 € de ingreso y 9.000 € como <strong>ingreso diferido</strong> (un pasivo: debe el servicio).</p>
<h3>Otros principios esenciales</h3>
<ul>
<li><strong>Empresa en funcionamiento:</strong> se presume que la actividad continuará. Si no es así, los activos se valoran a liquidación. Cuando hay dudas significativas, el auditor incluye un párrafo de <em>incertidumbre material</em>.</li>
<li><strong>Prudencia:</strong> no sobrevalorar activos ni ingresos ni infravalorar pasivos. Los riesgos se reconocen en cuanto se conocen; los beneficios, solo cuando son ciertos.</li>
<li><strong>Uniformidad:</strong> mantener los criterios en el tiempo; un cambio de política debe justificarse e informarse.</li>
<li><strong>No compensación:</strong> no se netean activos con pasivos ni ingresos con gastos.</li>
<li><strong>Importancia relativa (materialidad):</strong> puede simplificarse lo que no influye en las decisiones del usuario.</li>
</ul>
<div class="example">Carillion, la gran constructora británica, quebró en enero de 2018. Había reconocido márgenes en contratos a largo plazo con estimaciones muy optimistas; cuando estas se corrigieron, los resultados se desplomaron. El caso provocó una revisión profunda de la auditoría en Reino Unido. La lección: el devengo exige estimaciones, y las estimaciones pueden ser agresivas.</div>
<div class="key">El devengo hace la contabilidad más informativa que una simple cuenta de caja, pero introduce juicio. Donde hay juicio, hay margen para el optimismo… o para la manipulación.</div>`,
  caso: {
    titulo: 'CloudNómina: el bonus y el devengo',
    situacion: `<p>Una empresa SaaS de software de nóminas cobra sus contratos anuales por adelantado. El equipo comercial ha cerrado en diciembre una campaña récord: 6 millones cobrados en contratos que empiezan el 1 de diciembre. El director comercial pide reconocer todo como ingreso del año, porque el bonus de su equipo depende de los ingresos contables.</p>`,
    dilema: `<p>El auditor no lo aceptará y la norma es clara, pero el equipo comercial amenaza con irse a la competencia si no cobra el bonus. Podrías cambiar el sistema de incentivos para medir la contratación (<em>bookings</em>) en lugar de los ingresos devengados.</p>`,
    pregunta: '¿Qué harías tú como director general con el reconocimiento contable y con el sistema de incentivos?'
  },
  ex: [
    { type: 'num', q: 'El 1 de octubre se cobra una suscripción anual de 12.000 €. Con cierre el 31 de diciembre, ¿cuánto ingreso se reconoce en el ejercicio?', answer: 3000, tol: 0, unit: '€',
      explain: 'Se devengan 3 de los 12 meses: 12.000 × 3/12 = 3.000 €. Los 9.000 € restantes son un ingreso diferido (pasivo).' },
    { type: 'tf', q: 'Según el principio de devengo, un ingreso se registra cuando se cobra.', answer: false,
      explain: 'El devengo registra ingresos y gastos cuando se producen económicamente, no cuando se cobran o pagan. Eso es justamente lo que lo diferencia de la contabilidad de caja.' },
    { type: 'match', q: 'Empareja cada principio con su descripción.',
      pairs: [['Empresa en funcionamiento', 'Se presume que la actividad continuará'], ['Prudencia', 'No sobrevalorar activos ni ingresos'], ['Uniformidad', 'Mantener los criterios en el tiempo'], ['No compensación', 'No netear activos con pasivos']],
      explain: 'Estos principios, junto con el devengo y la importancia relativa, sostienen la imagen fiel de las cuentas.' },
    { type: 'mcq', q: 'Si existen dudas significativas sobre la continuidad de la empresa, lo habitual es que el auditor…',
      options: ['Se niegue a firmar el informe', 'Incluya un párrafo de incertidumbre material sobre empresa en funcionamiento', 'Obligue a liquidar la sociedad', 'Valore todos los activos a cero'],
      answer: 1,
      explain: 'El auditor llama la atención sobre la incertidumbre material relacionada con la empresa en funcionamiento. Es una señal de alerta muy relevante para bancos e inversores.' },
    { type: 'mcq', q: 'Una empresa conoce en diciembre que perderá probablemente un litigio, que se resolverá en marzo. Por prudencia debe:',
      options: ['Esperar a la sentencia', 'Reconocer una provisión por la mejor estimación de la pérdida', 'Reconocer un ingreso por si gana', 'Compensarlo con otros beneficios'],
      answer: 1,
      explain: 'Las pérdidas probables y estimables se reconocen en cuanto se conocen (provisión). Los posibles beneficios no se reconocen hasta que son ciertos.' },
    { type: 'open', q: 'El devengo exige estimaciones (vidas útiles, grados de avance, insolvencias). ¿Qué controles pondrías como director general para que esas estimaciones no se vuelvan agresivas cuando se aproxima el cierre?',
      guide: 'separación de funciones, revisión por la comisión de auditoría, consistencia de criterios entre ejercicios, incentivos no ligados solo al beneficio contable y cultura de transparencia.' }
  ],
  resumen: [
    'El devengo registra ingresos y gastos cuando ocurren, no cuando se cobran o pagan: por eso beneficio y caja difieren.',
    'Empresa en funcionamiento, prudencia, uniformidad y no compensación sostienen la imagen fiel.',
    'Donde hay estimaciones hay juicio: los incentivos mal diseñados empujan a estimaciones agresivas.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 13,
  concept: `
<p>La cuenta de resultados explica cómo las ventas se convierten (o no) en beneficio. Analistas y directivos la leen como una <strong>cascada de márgenes</strong>:</p>
<table>
<tr><th>Partida</th><th>Qué indica</th></tr>
<tr><td>Ventas (cifra de negocios)</td><td>Tamaño y crecimiento</td></tr>
<tr><td>− Coste de ventas = <strong>Margen bruto</strong></td><td>Poder de precio y eficiencia productiva</td></tr>
<tr><td>− Gastos operativos (personal, comerciales, I+D, generales) = <strong>EBITDA</strong></td><td>Resultado operativo antes de amortizaciones</td></tr>
<tr><td>− Amortizaciones y deterioros = <strong>EBIT</strong> (resultado de explotación)</td><td>Rentabilidad del negocio</td></tr>
<tr><td>± Resultado financiero = <strong>BAI</strong></td><td>Efecto de la financiación</td></tr>
<tr><td>− Impuesto sobre beneficios = <strong>Beneficio neto</strong></td><td>Lo que corresponde al accionista</td></tr>
</table>
<h3>Leer los márgenes</h3>
<p>Los márgenes dicen mucho del modelo de negocio. Inditex mantiene un margen bruto en torno al 57-58 %, propio de una marca con poder de precio y control de la cadena de suministro. Apple ronda el 45 % en el conjunto de su negocio. Mercadona, con un margen neto en torno al 2-3 %, compite en eficiencia y volumen, no en margen.</p>
<div class="example">En 2022 muchos fabricantes de bienes de consumo mantuvieron sus ventas pero vieron caer su margen bruto: la inflación de materias primas llegó antes que su capacidad de subir precios. El margen bruto es el primer indicador del poder de fijación de precios.</div>
<h3>Recurrente vs. no recurrente</h3>
<p>Distingue lo que se repetirá (operaciones ordinarias) de lo que no (venta de un edificio, multas, costes de reestructuración). Un buen analista normaliza el beneficio, pero desconfía de las empresas que tienen “costes extraordinarios” todos los años.</p>
<div class="key">La pregunta directiva no es solo “¿cuánto ganamos?”, sino “¿en qué escalón de la cascada se nos escapa el margen y por qué?”.</div>`,
  caso: {
    titulo: 'Bebidas Sierra: más ventas, menos beneficio',
    situacion: `<p>Una empresa de bebidas ha crecido un 18 % en ventas gracias a una agresiva campaña de promociones en gran distribución. Sin embargo, su margen bruto ha bajado del 42 % al 35 % y el EBIT ha caído un 10 %. El director comercial celebra el récord de volumen.</p>`,
    dilema: `<p>Puedes mantener la estrategia de volumen para ganar cuota y escala, o recortar promociones aceptando perder un 8 % de ventas para recuperar margen. Los distribuidores presionan para mantener los descuentos.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué datos pedirías antes de decidir?'
  },
  ex: [
    { type: 'order', q: 'Ordena los escalones de la cuenta de resultados, de arriba abajo.',
      items: ['Ventas', 'Margen bruto', 'EBITDA', 'EBIT', 'Beneficio antes de impuestos', 'Beneficio neto'],
      explain: 'De las ventas se restan sucesivamente el coste de ventas, los gastos operativos, las amortizaciones, el resultado financiero y el impuesto.' },
    { type: 'num', q: 'Ventas 1.000; coste de ventas 600; gastos operativos (sin amortizaciones) 200; amortizaciones 50; gastos financieros 30; impuesto del 25 %. ¿Cuál es el beneficio neto?', answer: 90, tol: 0.5,
      explain: 'Margen bruto 400 → EBITDA 200 → EBIT 150 → BAI 120 → impuesto 30 → beneficio neto 90.' },
    { type: 'num', q: 'Con los datos anteriores, ¿cuál es el margen EBIT sobre ventas (en %)?', answer: 15, tol: 0.1, unit: '%',
      explain: 'EBIT = 1.000 − 600 − 200 − 50 = 150. Margen EBIT = 150 / 1.000 = 15 %.' },
    { type: 'mcq', q: '¿Cuál de estas partidas NO forma parte del resultado de explotación (EBIT)?',
      options: ['Gastos de personal', 'Amortización del inmovilizado', 'Intereses de un préstamo bancario', 'Gastos de publicidad'],
      answer: 2,
      explain: 'Los intereses son resultado financiero: dependen de cómo se financia la empresa, no de su actividad operativa. Por eso el EBIT permite comparar negocios con distinta estructura de capital.' },
    { type: 'tf', q: 'Una empresa con un margen bruto alto tendrá necesariamente un margen neto alto.', answer: false,
      explain: 'Un margen bruto alto puede consumirse en gastos comerciales, I+D o estructura. Muchas empresas de software o lujo tienen márgenes brutos del 70-80 % y aun así pierden dinero en fases de expansión.' },
    { type: 'open', q: 'Toma la cuenta de resultados de una empresa que conozcas. ¿En qué escalón de la cascada está su principal palanca de mejora y qué decisiones directivas la moverían?',
      guide: 'identificar si el problema es de precio/mix (margen bruto), de estructura (gastos operativos), de intensidad de capital (amortizaciones) o de financiación, y vincularlo a decisiones concretas.' }
  ],
  resumen: [
    'La cuenta de resultados es una cascada: ventas → margen bruto → EBITDA → EBIT → BAI → beneficio neto.',
    'El margen bruto refleja el poder de precio; el EBIT, la rentabilidad del negocio antes de cómo se financia.',
    'Separa lo recurrente de lo no recurrente, y desconfía de los “extraordinarios” que se repiten.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 14,
  concept: `
<p>Los ingresos son la partida más importante de la cuenta de resultados… y la más manipulada. Según los estudios del COSO sobre fraude contable, el reconocimiento indebido de ingresos aparece en más de la mitad de los casos. La <strong>NIIF 15</strong> (y su equivalente ASC 606 en EE. UU.) establece un modelo único de <strong>cinco pasos</strong>:</p>
<ol>
<li><strong>Identificar el contrato</strong> con el cliente.</li>
<li><strong>Identificar las obligaciones de desempeño</strong> (bienes o servicios distintos prometidos).</li>
<li><strong>Determinar el precio</strong> de la transacción (incluidas contraprestaciones variables, descuentos, rappels).</li>
<li><strong>Asignar el precio</strong> a cada obligación en proporción a sus precios de venta independientes.</li>
<li><strong>Reconocer el ingreso</strong> cuando (o a medida que) se satisface cada obligación: en un momento del tiempo o a lo largo del tiempo.</li>
</ol>
<h3>Ejemplo: móvil con contrato</h3>
<p>Un operador vende un paquete de móvil + 24 meses de servicio por 1.200 €. Por separado, el móvil se vendería a 600 € y el servicio a 900 € (total 1.500 €). Al móvil se le asignan 1.200 × 600/1.500 = <strong>480 €</strong>, reconocidos al entregarlo; los 720 € restantes se reconocen a lo largo de los 24 meses.</p>
<h3>Principal o agente</h3>
<p>Si la empresa controla el bien antes de transferirlo es <strong>principal</strong> y reconoce el ingreso bruto; si solo intermedia, es <strong>agente</strong> y reconoce solo su comisión (neto). Un <em>marketplace</em> como Booking registra como ingreso su comisión, no el precio de la habitación.</p>
<div class="example">En 2011, en su salida a bolsa, Groupon presentaba como ingresos el importe total pagado por los clientes por los cupones, aunque buena parte correspondía a los comercios. La SEC le obligó a presentar solo su parte neta: sus “ingresos” se redujeron a menos de la mitad. El negocio era el mismo; la percepción, muy distinta.</div>
<h3>Prácticas agresivas</h3>
<ul>
<li><strong>Channel stuffing:</strong> forzar ventas a distribuidores al final del período, adelantando ventas futuras.</li>
<li><strong>Bill and hold:</strong> facturar sin entregar.</li>
<li>Reconocer contratos multianuales de golpe o con grados de avance optimistas.</li>
</ul>
<div class="key">Cuando el crecimiento de ingresos no va acompañado de caja, pregunta cómo se reconocen. La NIIF 15 exige desglosar los juicios significativos: léelos en la memoria.</div>`,
  caso: {
    titulo: 'Industrias Ferraz: cerrar el trimestre a toda costa',
    situacion: `<p>Eres director general de un fabricante de maquinaria cotizado. Faltan dos semanas para el cierre del trimestre y las ventas van un 6 % por debajo del consenso de analistas. El director comercial propone ofrecer a los distribuidores descuentos del 15 % y pago a 180 días si compran ahora máquinas que no necesitarán hasta dentro de seis meses.</p>`,
    dilema: `<p>Técnicamente las ventas serían reales, pero adelantarían demanda futura, empeorarían márgenes y alargarían cobros. No cumplir el consenso probablemente hará caer la cotización un 10 %.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo comunicarías tu decisión al mercado?'
  },
  ex: [
    { type: 'order', q: 'Ordena los cinco pasos de la NIIF 15.',
      items: ['Identificar el contrato', 'Identificar las obligaciones de desempeño', 'Determinar el precio de la transacción', 'Asignar el precio a cada obligación', 'Reconocer el ingreso al satisfacer cada obligación'],
      explain: 'El modelo va del contrato a la obligación, del precio a su asignación y, por último, al momento del reconocimiento.' },
    { type: 'num', q: 'Paquete de móvil + 24 meses de servicio por 1.200 €. Precios de venta independientes: móvil 600 €, servicio 900 €. ¿Qué ingreso se asigna al móvil?', answer: 480, tol: 1, unit: '€',
      explain: '1.200 × 600 / (600 + 900) = 480 €, que se reconocen al entregar el terminal. El resto (720 €) se reconoce a lo largo del contrato.' },
    { type: 'mcq', q: 'Un marketplace cobra 200 € por una estancia de hotel y transfiere 170 € al hotel. Si actúa como agente, ¿qué ingreso reconoce?',
      options: ['200 €', '170 €', '30 €', '0 € hasta que el cliente se aloje y nunca más'],
      answer: 2,
      explain: 'Como agente no controla el servicio antes de transferirlo: reconoce solo su comisión neta (200 − 170 = 30 €).' },
    { type: 'tf', q: 'El “channel stuffing” aumenta las ventas del período actual a costa de las ventas de períodos futuros.', answer: true,
      explain: 'Saturar el canal adelanta pedidos que se habrían producido más tarde. Suele dejar huella: aumento de los días de cobro y de las existencias de los distribuidores, y devoluciones posteriores.' },
    { type: 'mcq', q: '¿Cuál de estos ingresos se reconoce típicamente “a lo largo del tiempo”?',
      options: ['La venta de un coche en un concesionario', 'Un contrato de construcción de un puente en el que el cliente controla el activo a medida que se construye', 'La venta de un billete de lotería', 'La venta de un libro en una librería'],
      answer: 1,
      explain: 'Cuando el cliente controla el activo a medida que se crea (o recibe el beneficio a medida que se presta el servicio), el ingreso se reconoce según el grado de avance.' },
    { type: 'open', q: 'Si fueras consejero de una empresa cuyos ingresos crecen al 25 % pero cuyos días de cobro han pasado de 45 a 80, ¿qué preguntas harías en la comisión de auditoría?',
      guide: 'condiciones de pago concedidas, concentración en clientes, ventas de final de trimestre, devoluciones, políticas de reconocimiento (principal/agente, grado de avance) y opinión del auditor.' }
  ],
  resumen: [
    'La NIIF 15 reconoce ingresos en cinco pasos: contrato, obligaciones, precio, asignación y satisfacción de cada obligación.',
    'Ser principal o agente cambia radicalmente la cifra de ingresos (bruto vs. neto), como mostró Groupon.',
    'Crecimiento de ingresos sin caja y días de cobro al alza son señales de alerta clásicas.'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 13,
  concept: `
<p>Los activos no corrientes (maquinaria, edificios, patentes, software) se consumen a lo largo de varios años. La <strong>amortización</strong> reparte su coste durante su vida útil, aplicando el principio de devengo.</p>
<div class="formula">Amortización lineal anual = (Coste − Valor residual) / Vida útil</div>
<p>Una máquina de 100.000 € con valor residual de 10.000 € y 6 años de vida útil se amortiza a 15.000 € al año. Tras dos años, su <strong>valor neto contable</strong> es 70.000 €. Existen también métodos decrecientes o por unidades producidas. La elección de vida útil es un juicio: alargarla reduce la amortización anual y eleva el beneficio.</p>
<h3>Deterioro (impairment)</h3>
<p>Si el valor de un activo cae por debajo de su valor en libros, hay que reconocer una pérdida por deterioro (NIC 36). El valor de referencia es el <strong>importe recuperable</strong>:</p>
<div class="formula">Importe recuperable = máx(valor razonable − costes de venta ; valor en uso)</div>
<p>El <em>valor en uso</em> es el valor actual de los flujos futuros que generará el activo. Si el valor en libros es 500, el valor en uso 420 y el valor razonable neto 380, el recuperable es 420 y el deterioro, 80.</p>
<h3>Fondo de comercio</h3>
<p>Al comprar una empresa por encima del valor razonable de sus activos netos surge el <strong>fondo de comercio</strong> (<em>goodwill</em>). Con NIIF <strong>no se amortiza</strong>, pero se somete a un test de deterioro al menos anual. El PGC español, en cambio, lo amortiza (con carácter general, en 10 años desde 2016).</p>
<div class="example">En febrero de 2019 Kraft Heinz registró un deterioro de unos 15.400 millones de dólares en el valor de marcas como Kraft y Oscar Mayer, y su acción cayó más de un 25 % en un día. El deterioro no consume caja ese día, pero reconoce que la empresa pagó demasiado y que las marcas valen menos de lo que el balance decía.</div>
<div class="key">Un gran deterioro es una confesión: las inversiones o adquisiciones del pasado no van a generar los flujos esperados. Pregunta quién las aprobó y con qué hipótesis.</div>`,
  caso: {
    titulo: 'Grupo Atlas: el fondo de comercio incómodo',
    situacion: `<p>Hace tres años compraste una cadena de gimnasios por 300 millones, generando un fondo de comercio de 180 millones. Tras la entrada de competidores low cost, el plan de negocio no se cumple. El test de deterioro, con hipótesis realistas, indica un valor recuperable 70 millones inferior al valor en libros.</p>`,
    dilema: `<p>El director financiero propone hipótesis de crecimiento más optimistas para evitar el deterioro este año: el resultado caería un 40 % y el consejo, que aprobó la compra a propuesta tuya, quedaría en entredicho. El auditor aún no ha revisado las hipótesis.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo lo presentarías al consejo?'
  },
  ex: [
    { type: 'num', q: 'Máquina de 100.000 €, valor residual 10.000 € y vida útil de 6 años. ¿Cuál es la amortización lineal anual?', answer: 15000, tol: 0, unit: '€',
      explain: '(100.000 − 10.000) / 6 = 15.000 € al año.' },
    { type: 'num', q: '¿Cuál es el valor neto contable de esa máquina al cabo de 2 años?', answer: 70000, tol: 0, unit: '€',
      explain: '100.000 − 2 × 15.000 = 70.000 €.' },
    { type: 'num', q: 'Valor en libros 500; valor en uso 420; valor razonable menos costes de venta 380. ¿Cuál es la pérdida por deterioro?', answer: 80, tol: 0,
      explain: 'Importe recuperable = máx(380; 420) = 420. Deterioro = 500 − 420 = 80.' },
    { type: 'tf', q: 'Con NIIF, el fondo de comercio se amortiza linealmente durante 10 años.', answer: false,
      explain: 'Con NIIF el fondo de comercio no se amortiza: se somete a un test de deterioro al menos anual. La amortización en 10 años es la regla general del PGC español para cuentas individuales.' },
    { type: 'mcq', q: 'Una empresa alarga la vida útil estimada de su flota de 8 a 12 años. ¿Efecto inmediato?',
      options: ['Más amortización y menos beneficio', 'Menos amortización anual y más beneficio contable, sin cambio en la caja', 'Más caja disponible', 'Ningún efecto contable'],
      answer: 1,
      explain: 'La amortización es un gasto que no consume caja. Alargar la vida útil reduce el gasto anual y sube el beneficio, pero la caja no cambia. Por eso hay que vigilar los cambios de estimación.' },
    { type: 'match', q: 'Empareja cada concepto con su definición.',
      pairs: [['Valor en uso', 'Valor actual de los flujos que generará el activo'], ['Valor neto contable', 'Coste menos amortización y deterioro acumulados'], ['Fondo de comercio', 'Exceso pagado sobre el valor razonable de los activos netos'], ['Importe recuperable', 'El mayor entre valor en uso y valor razonable neto']],
      explain: 'Estos conceptos son la base del test de deterioro de la NIC 36.' },
    { type: 'open', q: 'Muchas adquisiciones terminan en deterioros años después. ¿Qué disciplina introducirías en el proceso de aprobación de adquisiciones para evitarlo?',
      guide: 'hipótesis explícitas y revisadas por terceros, análisis de sensibilidad, revisión posterior (post-mortem) de cada adquisición, incentivos de los directivos ligados al rendimiento real y no al tamaño.' }
  ],
  resumen: [
    'La amortización reparte el coste del inmovilizado durante su vida útil; no consume caja, pero reduce el beneficio.',
    'Hay deterioro cuando el valor en libros supera el importe recuperable (máximo entre valor en uso y valor razonable neto).',
    'Con NIIF el fondo de comercio no se amortiza: se testa cada año; un gran deterioro revela que se pagó de más.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 13,
  concept: `
<p>Para comercios e industrias, las existencias son a menudo el mayor activo corriente. Su valoración determina el <strong>coste de ventas</strong> y, por tanto, el margen bruto.</p>
<div class="formula">Coste de ventas = Existencias iniciales + Compras − Existencias finales</div>
<h3>Métodos de valoración</h3>
<ul>
<li><strong>FIFO</strong> (primera entrada, primera salida): lo primero que entra es lo primero que sale. Las existencias finales quedan a precios recientes.</li>
<li><strong>Coste medio ponderado (CMP):</strong> cada unidad se valora al coste medio.</li>
<li><strong>LIFO</strong> (última entrada, primera salida): <strong>prohibido en NIIF</strong> y en el PGC; permitido en US GAAP, donde algunas empresas lo usan por su ventaja fiscal en inflación.</li>
</ul>
<h3>Ejemplo</h3>
<p>Existencias iniciales: 100 u a 10 €. Compra: 200 u a 12 €. Ventas: 250 u.</p>
<table>
<tr><th>Método</th><th class="n">Coste de ventas</th><th class="n">Existencias finales</th></tr>
<tr><td>FIFO</td><td class="n">100×10 + 150×12 = 2.800</td><td class="n">50×12 = 600</td></tr>
<tr><td>Coste medio (3.400/300 = 11,33)</td><td class="n">≈ 2.833</td><td class="n">≈ 567</td></tr>
</table>
<p>Con precios al alza, FIFO da un coste de ventas menor y un beneficio mayor. La caja es la misma: solo cambia el reparto entre resultado y balance.</p>
<h3>Valor neto realizable</h3>
<p>Las existencias se valoran al <strong>menor</strong> entre coste y valor neto realizable (precio de venta estimado menos costes para terminar y vender). Moda pasada de temporada o tecnología obsoleta obligan a reconocer pérdidas.</p>
<div class="example">El modelo de Zara, con producción de proximidad y lotes pequeños, reduce el riesgo de existencias obsoletas: produce cerca de la temporada y repone lo que se vende. Muchas cadenas que fabrican lejos y con meses de antelación necesitan rebajas profundas para liquidar stock, lo que erosiona su margen bruto.</div>
<div class="key">La rotación de existencias es un indicador directivo crítico: inmoviliza caja, genera riesgo de obsolescencia y revela si la planificación de la demanda funciona.</div>`,
  caso: {
    titulo: 'ModaNorte: el almacén lleno',
    situacion: `<p>Una cadena de moda cierra el ejercicio con 40 millones en existencias, un 35 % más que el año anterior, mientras las ventas solo han crecido un 5 %. Una parte importante es colección de invierno que no se ha vendido por un otoño cálido.</p>`,
    dilema: `<p>Si reconoces ahora el deterioro al valor neto realizable (unos 6 millones), el beneficio del año cae a la mitad y se incumple el objetivo del plan estratégico. Si esperas a ver si se vende el próximo invierno, el beneficio se salva este año, pero el riesgo se traslada al siguiente.</p>`,
    pregunta: '¿Qué harías tú como director general con la valoración y con el problema de fondo de la planificación?'
  },
  ex: [
    { type: 'num', q: 'Existencias iniciales 100 u a 10 €; compra 200 u a 12 €; se venden 250 u. ¿Cuál es el coste de ventas con FIFO?', answer: 2800, tol: 0, unit: '€',
      explain: 'Salen primero las 100 u a 10 € (1.000 €) y después 150 u a 12 € (1.800 €): 2.800 €.' },
    { type: 'num', q: 'Con los mismos datos y coste medio ponderado, ¿cuál es el valor de las existencias finales?', answer: 566.67, tol: 1, unit: '€',
      explain: 'Coste medio = (1.000 + 2.400) / 300 = 11,333 €/u. Existencias finales = 50 × 11,333 = 566,67 €.' },
    { type: 'tf', q: 'El método LIFO está prohibido por las NIIF.', answer: true,
      explain: 'La NIC 2 solo admite FIFO y coste medio ponderado (además de identificación específica). LIFO sigue permitido en US GAAP.' },
    { type: 'mcq', q: 'En un contexto de precios crecientes, FIFO frente a coste medio produce:',
      options: ['Mayor coste de ventas y menor beneficio', 'Menor coste de ventas, mayor beneficio y existencias finales más altas', 'Más caja', 'Exactamente el mismo beneficio'],
      answer: 1,
      explain: 'FIFO imputa a ventas las unidades más antiguas y baratas. El beneficio y las existencias son mayores; la caja es idéntica (salvo efectos fiscales).' },
    { type: 'mcq', q: 'Unas existencias costaron 50.000 €. Hoy se venderían por 46.000 € con costes de venta de 3.000 €. ¿A cuánto deben valorarse?',
      options: ['50.000 €', '46.000 €', '43.000 €', '53.000 €'],
      answer: 2,
      explain: 'Valor neto realizable = 46.000 − 3.000 = 43.000 €, inferior al coste. Se valoran a 43.000 € y se reconoce un deterioro de 7.000 €.' },
    { type: 'open', q: '¿Qué indicadores operativos y financieros mirarías cada mes para anticipar un problema de existencias como el de ModaNorte?',
      guide: 'rotación y días de existencias, antigüedad del stock, cobertura en semanas, tasa de venta por colección (sell-through), desviación de la previsión de demanda y peso de las rebajas.' }
  ],
  resumen: [
    'Coste de ventas = existencias iniciales + compras − existencias finales: la valoración del stock mueve el margen.',
    'NIIF admite FIFO y coste medio; LIFO está prohibido. Con inflación, FIFO da más beneficio con la misma caja.',
    'Las existencias se valoran al menor entre coste y valor neto realizable: el stock obsoleto debe aflorar.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 14,
  concept: `
<p>No todas las obligaciones son iguales. El directivo debe distinguir tres categorías:</p>
<ul>
<li><strong>Pasivos ciertos:</strong> deuda bancaria, bonos, proveedores. Importe y vencimiento conocidos.</li>
<li><strong>Provisiones</strong> (NIC 37): obligaciones presentes de importe o vencimiento incierto. Se reconocen si (1) existe una obligación presente por un suceso pasado, (2) la salida de recursos es <strong>probable</strong> y (3) puede estimarse con fiabilidad.</li>
<li><strong>Pasivos contingentes:</strong> si la salida es solo <strong>posible</strong>, no se reconoce, pero se informa en la memoria. Si es <strong>remota</strong>, no se informa.</li>
</ul>
<div class="example">Tras el escándalo del “dieselgate” en 2015, Volkswagen dotó provisiones que superaron los 30.000 millones de euros en multas, recompras y litigios. BP acumuló costes superiores a 60.000 millones de dólares tras el derrame de Deepwater Horizon (2010). Las provisiones pueden cambiar el valor de una empresa más que años de operaciones.</div>
<h3>Arrendamientos: NIIF 16</h3>
<p>Desde 2019, casi todos los arrendamientos se registran en el balance: un <strong>activo por derecho de uso</strong> y un <strong>pasivo por arrendamiento</strong> igual al valor actual de los pagos futuros. Un alquiler de 100 al año durante 5 años, descontado al 5 %, supone un pasivo de unos 433.</p>
<p>Efectos: el gasto por alquiler desaparece y se sustituye por <strong>amortización + intereses</strong>. Por tanto, el <strong>EBITDA sube</strong>, la deuda reportada sube y los ratios de endeudamiento empeoran, aunque el negocio sea el mismo. Retailers, aerolíneas y hoteleras vieron cambiar sus balances de forma radical.</p>
<div class="key">Al comparar empresas o leer covenants, pregunta siempre si las cifras de EBITDA y deuda son “pre” o “post” NIIF 16. Y lee la nota de litigios y contingencias: ahí viven los riesgos que no aparecen en el balance.</div>`,
  caso: {
    titulo: 'Química Levante: el expediente medioambiental',
    situacion: `<p>La autoridad ambiental ha abierto un expediente a una planta química por vertidos. Los abogados estiman un 60 % de probabilidad de sanción, con un importe entre 8 y 14 millones (mejor estimación: 10). La empresa negocia a la vez la renovación de un préstamo sindicado.</p>`,
    dilema: `<p>Reconocer una provisión de 10 millones deterioraría los ratios justo antes de la renovación. Clasificarlo como contingencia “posible” y solo informarlo en la memoria sería más cómodo, pero los abogados han dicho “probable”.</p>`,
    pregunta: '¿Qué harías tú como director general y cómo gestionarías la relación con los bancos?'
  },
  ex: [
    { type: 'match', q: 'Empareja la probabilidad de salida de recursos con su tratamiento contable (NIC 37).',
      pairs: [['Probable y estimable', 'Reconocer una provisión'], ['Posible', 'Informar en la memoria'], ['Remota', 'Ni reconocer ni informar']],
      explain: 'Solo las obligaciones probables y estimables se reconocen en balance. Las posibles se revelan como pasivos contingentes.' },
    { type: 'mcq', q: '¿Qué efecto tuvo la NIIF 16 en el EBITDA de las empresas con muchos arrendamientos?',
      options: ['Lo redujo', 'Lo aumentó, porque el gasto de alquiler se sustituye por amortización e intereses', 'No tuvo efecto', 'Lo eliminó de la cuenta de resultados'],
      answer: 1,
      explain: 'La amortización y los intereses quedan por debajo del EBITDA. Al desaparecer el gasto de alquiler operativo, el EBITDA sube, aunque la caja sea la misma.' },
    { type: 'num', q: 'Un arrendamiento exige pagos de 100 al final de cada año durante 5 años. Con un tipo de descuento del 5 %, ¿qué pasivo por arrendamiento se reconoce inicialmente?', answer: 432.95, tol: 1,
      explain: 'Valor actual de una renta: 100 × [1 − 1,05^−5] / 0,05 = 100 × 4,3295 ≈ 432,95.' },
    { type: 'tf', q: 'Con la NIIF 16, la deuda reportada de una cadena de tiendas en alquiler aumenta aunque su negocio no haya cambiado.', answer: true,
      explain: 'Los compromisos de alquiler pasan a figurar como pasivo. Por eso los covenants suelen definirse expresamente “excluyendo NIIF 16” o recalibrarse.' },
    { type: 'mcq', q: 'Una empresa garantiza un préstamo de una filial participada al 30 %. Hoy la filial es solvente y el impago se considera posible pero no probable. ¿Tratamiento?',
      options: ['Provisión por el importe total del préstamo', 'Informar como pasivo contingente en la memoria', 'Nada, porque la filial no es dependiente', 'Reconocer un ingreso por la comisión de garantía futura'],
      answer: 1,
      explain: 'Una salida posible pero no probable se revela en la memoria como pasivo contingente. Si la situación de la filial empeora y el impago pasa a ser probable, se provisiona.' },
    { type: 'open', q: '¿Qué riesgos “fuera de balance” (litigios, garantías, compromisos) crees que podrían existir en tu sector? ¿Cómo te asegurarías como director general de conocerlos antes que el mercado?',
      guide: 'mapa de riesgos legal y regulatorio, informes periódicos de litigios con probabilidades, registro de garantías y compromisos, revisión por la comisión de auditoría y cultura que no castigue traer malas noticias.' }
  ],
  resumen: [
    'Provisión si la salida es probable y estimable; pasivo contingente (solo memoria) si es posible; nada si es remota.',
    'Con la NIIF 16 los arrendamientos entran en balance: sube la deuda y sube el EBITDA sin cambiar la caja.',
    'La nota de litigios y contingencias contiene riesgos que pueden cambiar el valor de una empresa.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 14,
  concept: `
<p>“El beneficio es una opinión; la caja es un hecho.” El estado de flujos de efectivo (EFE) explica la variación de la tesorería en tres bloques:</p>
<ul>
<li><strong>Explotación (CFO):</strong> caja generada por el negocio.</li>
<li><strong>Inversión (CFI):</strong> compras y ventas de inmovilizado (capex), adquisiciones, inversiones financieras.</li>
<li><strong>Financiación (CFF):</strong> deuda emitida o devuelta, ampliaciones de capital, dividendos, recompra de acciones.</li>
</ul>
<h3>Método indirecto</h3>
<p>Casi todas las empresas presentan el CFO partiendo del beneficio y ajustándolo:</p>
<div class="formula">CFO = Beneficio neto + Amortizaciones y deterioros − Aumento de clientes y existencias + Aumento de proveedores (± otros ajustes)</div>
<p>Ejemplo: beneficio 200, amortización 80, clientes +50, proveedores +30 → CFO = 200 + 80 − 50 + 30 = <strong>260</strong>.</p>
<h3>Flujo de caja libre</h3>
<div class="formula">Flujo de caja libre (FCF) ≈ CFO − Capex</div>
<p>Es la caja disponible para pagar deuda, dividendos o crecer. Jeff Bezos escribió en su carta a los accionistas de 2004 que la métrica financiera que más le importaba era el flujo de caja libre por acción, no el beneficio.</p>
<h3>Patrones típicos de signos (CFO / CFI / CFF)</h3>
<table>
<tr><th>Patrón</th><th>Lectura habitual</th></tr>
<tr><td>+ / − / −</td><td>Empresa madura y sana: el negocio genera caja, invierte y remunera o desapalanca</td></tr>
<tr><td>− / − / +</td><td>Startup o empresa en expansión financiada por inversores o bancos</td></tr>
<tr><td>+ / + / −</td><td>Vende activos para devolver deuda: posible reestructuración</td></tr>
<tr><td>− / + / +</td><td>Señal de alarma: el negocio quema caja y se sostiene vendiendo activos y endeudándose</td></tr>
</table>
<div class="example">Netflix tuvo flujo de caja libre negativo durante años mientras invertía en contenidos propios, financiándose con bonos; en 2020 alcanzó un FCF positivo y a comienzos de 2021 anunció que dejaría de necesitar financiación externa. Su beneficio contable era positivo mucho antes: el contenido se capitaliza y se amortiza.</div>
<div class="key">Una empresa puede ser rentable y quebrar por falta de caja. Compara siempre CFO con beneficio neto durante varios años.</div>`,
  caso: {
    titulo: 'Distribuciones Ebro: beneficio récord, caja vacía',
    situacion: `<p>Un distribuidor de material eléctrico ha ganado 12 millones, un récord, tras crecer un 30 %. Sin embargo, la tesorería ha caído de 8 a 1 millón y la línea de crédito está casi agotada. Para crecer, se concedieron plazos de cobro más largos a instaladores y se acumuló stock.</p>`,
    dilema: `<p>El consejo propone repartir el dividendo habitual de 5 millones “porque el beneficio lo permite”. Tú ves que la empresa necesita la caja y que, si el crecimiento continúa, hará falta más financiación.</p>`,
    pregunta: '¿Qué harías tú como director general con el dividendo y con la política de crecimiento?'
  },
  ex: [
    { type: 'num', q: 'Beneficio neto 200; amortización 80; aumento de clientes 50; aumento de proveedores 30. ¿Cuál es el flujo de explotación (CFO)?', answer: 260, tol: 0,
      explain: 'CFO = 200 + 80 (no es salida de caja) − 50 (cobros pendientes) + 30 (pagos aplazados) = 260.' },
    { type: 'num', q: 'Con ese CFO de 260 y un capex de 150, ¿cuál es el flujo de caja libre?', answer: 110, tol: 0,
      explain: 'FCF ≈ CFO − capex = 260 − 150 = 110.' },
    { type: 'match', q: 'Clasifica cada operación en su bloque del estado de flujos de efectivo.',
      pairs: [['Cobros de clientes', 'Explotación: actividad ordinaria'], ['Compra de maquinaria', 'Inversión: capex'], ['Pago de dividendos', 'Financiación: remuneración al accionista'], ['Emisión de bonos', 'Financiación: nueva deuda'], ['Adquisición de una empresa', 'Inversión: compra de negocios']],
      explain: 'Explotación recoge la actividad ordinaria; inversión, los activos a largo plazo; financiación, las relaciones con accionistas y prestamistas. (Ojo: con NIIF hay cierta opción para clasificar intereses y dividendos, que debe aplicarse con uniformidad.)' },
    { type: 'mcq', q: 'Una empresa presenta CFO negativo, CFI positivo y CFF positivo durante dos años. ¿Lectura más probable?',
      options: ['Empresa madura y sana', 'Startup en expansión', 'El negocio quema caja y se sostiene vendiendo activos y endeudándose', 'Empresa que remunera generosamente al accionista'],
      answer: 2,
      explain: 'Si la operación consume caja y se compensa vendiendo activos y pidiendo financiación, la empresa se está descapitalizando. Es un patrón de alarma.' },
    { type: 'tf', q: 'Una empresa con beneficios contables puede quebrar por falta de liquidez.', answer: true,
      explain: 'El beneficio incluye ventas no cobradas y no descuenta inversiones en circulante ni capex. Muchas empresas en crecimiento rápido han quebrado siendo rentables.' },
    { type: 'open', q: '¿Qué política de dividendos y de crecimiento propondrías para Distribuciones Ebro? Justifícalo con la lógica del estado de flujos de efectivo.',
      guide: 'priorizar la caja frente al beneficio, vincular el dividendo al flujo de caja libre, endurecer condiciones de cobro y existencias, y financiar el crecimiento con recursos estables.' }
  ],
  resumen: [
    'El estado de flujos de efectivo separa la caja de explotación, inversión y financiación.',
    'CFO ≈ beneficio + amortizaciones − inversión en circulante; FCF ≈ CFO − capex.',
    'El patrón de signos y la comparación CFO vs. beneficio revelan la salud real del negocio.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 14,
  concept: `
<p>Entre que una empresa paga a sus proveedores y cobra a sus clientes pasa un tiempo que alguien debe financiar. Esta es una de las ideas más prácticas de la dirección financiera, y en ella la escuela del IESE ha hecho una aportación muy influyente.</p>
<h3>Fondo de maniobra y NOF</h3>
<ul>
<li><strong>Fondo de maniobra (FM):</strong> activo corriente − pasivo corriente. Es la parte del circulante financiada con recursos a largo plazo.</li>
<li><strong>Necesidades operativas de fondos (NOF):</strong> activo circulante operativo (caja mínima, clientes, existencias) − pasivo circulante espontáneo (proveedores, otros acreedores operativos). Son las necesidades de financiación que <em>genera el negocio</em>.</li>
</ul>
<p>Si <strong>NOF &gt; FM</strong>, la diferencia debe cubrirse con deuda a corto plazo. Cuando una empresa crece, sus NOF crecen con las ventas: <strong>crecer consume caja</strong>.</p>
<h3>El ciclo de conversión de caja</h3>
<div class="formula">Ciclo de caja = Días de cobro (DSO) + Días de existencias (DIO) − Días de pago (DPO)</div>
<ul>
<li>DSO = Clientes / Ventas × 365</li>
<li>DIO = Existencias / Coste de ventas × 365</li>
<li>DPO = Proveedores / Coste de ventas × 365 (aproximación habitual)</li>
</ul>
<p>Ejemplo: ventas 3.650, coste de ventas 2.190, clientes 400, existencias 300, proveedores 240 → DSO = 40, DIO = 50, DPO = 40 → <strong>ciclo de caja = 50 días</strong>.</p>
<div class="example">Los supermercados (Mercadona, Carrefour) cobran al contado, rotan el stock en pocas semanas y pagan a proveedores a plazos más largos: su ciclo de caja es <strong>negativo</strong>. Los proveedores financian su circulante, y cuanto más crecen, más caja generan. Dell en los noventa y Amazon han explotado el mismo principio.</div>
<div class="key">Reducir 10 días el ciclo de caja de una empresa que vende 500 millones libera unos 14 millones de caja (500/365 × 10). Es una de las palancas de valor más rápidas para un nuevo director general.</div>`,
  caso: {
    titulo: 'Componentes Duero: el éxito que ahoga',
    situacion: `<p>Un proveedor de componentes para automoción factura 120 millones y ha conseguido un contrato que hará crecer las ventas un 40 %. Su ciclo de caja es de 95 días: cobra a 75 días a los fabricantes, mantiene 60 días de existencias y paga a 40 días.</p>`,
    dilema: `<p>El crecimiento exigirá unos 13 millones adicionales de NOF y la empresa solo tiene 4 de línea disponible. Puedes renegociar plazos (los fabricantes son muy poderosos), usar factoring o confirming, reducir existencias con mejor planificación, pedir capital a los socios… o renunciar a parte del contrato.</p>`,
    pregunta: '¿Qué harías tú como director general para financiar el crecimiento sin poner en riesgo la empresa?'
  },
  ex: [
    { type: 'num', q: 'Ventas 3.650 y clientes 400. ¿Cuántos días de cobro (DSO) tiene la empresa?', answer: 40, tol: 0.5, unit: 'días',
      explain: 'DSO = 400 / 3.650 × 365 = 40 días.' },
    { type: 'num', q: 'Coste de ventas 2.190; existencias 300; proveedores 240; DSO 40 días. ¿Cuál es el ciclo de conversión de caja?', answer: 50, tol: 0.5, unit: 'días',
      explain: 'DIO = 300/2.190 × 365 = 50; DPO = 240/2.190 × 365 = 40. Ciclo = 40 + 50 − 40 = 50 días.' },
    { type: 'tf', q: 'Un ciclo de caja negativo significa que, en la práctica, los proveedores financian el circulante de la empresa.', answer: true,
      explain: 'La empresa cobra antes de pagar. Es la situación típica de la gran distribución alimentaria: el crecimiento genera caja en lugar de consumirla.' },
    { type: 'mcq', q: 'Una empresa tiene NOF de 50 y un fondo de maniobra de 30. ¿Qué implica?',
      options: ['Tiene un exceso de liquidez de 20', 'Necesita 20 de financiación negociada a corto plazo (p. ej., pólizas de crédito)', 'Debe repartir dividendos', 'Su ciclo de caja es negativo'],
      answer: 1,
      explain: 'Las NOF no cubiertas por el fondo de maniobra (recursos a largo) deben financiarse con deuda a corto plazo, con el riesgo de renovación que ello implica.' },
    { type: 'mcq', q: 'Una empresa que vende 730 millones al año reduce sus días de cobro de 60 a 50. ¿Cuánta caja libera aproximadamente?',
      options: ['2 millones', '10 millones', '20 millones', '73 millones'],
      answer: 2,
      explain: 'Ventas diarias = 730/365 = 2 millones. Diez días menos de cobro liberan 2 × 10 = 20 millones.' },
    { type: 'order', q: 'Ordena el razonamiento para financiar el crecimiento de forma prudente.',
      items: ['Estimar las NOF futuras según el plan de ventas', 'Compararlas con el fondo de maniobra disponible', 'Actuar primero sobre plazos y existencias para reducir NOF', 'Cubrir el déficit restante con financiación adecuada al plazo'],
      explain: 'Primero se cuantifica la necesidad, después se compara con la financiación estable, se reduce internamente lo posible y solo entonces se busca financiación externa.' },
    { type: 'open', q: '¿Qué medidas concretas aplicarías en tu empresa (o en una que conozcas) para reducir el ciclo de caja sin dañar la relación con clientes y proveedores?',
      guide: 'facturación y cobro más ágiles, descuentos por pronto pago analizados con su coste, planificación de demanda y reducción de stock, confirming para proveedores, y equilibrio ético en la relación con proveedores pequeños.' }
  ],
  resumen: [
    'Las NOF son la financiación que exige el negocio; si superan el fondo de maniobra, hace falta deuda a corto.',
    'Ciclo de caja = días de cobro + días de existencias − días de pago; crecer con un ciclo positivo consume caja.',
    'Reducir días de ciclo es una de las palancas de caja más rápidas para un director general.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 13,
  concept: `
<p>Los ratios convierten los estados financieros en indicadores comparables. Ningún ratio vale por sí solo: hay que compararlo con el <strong>sector</strong>, con la <strong>historia</strong> de la empresa y con sus <strong>covenants</strong>.</p>
<h3>Liquidez (corto plazo)</h3>
<ul>
<li><strong>Liquidez corriente</strong> = Activo corriente / Pasivo corriente</li>
<li><strong>Prueba ácida</strong> = (Activo corriente − Existencias) / Pasivo corriente</li>
<li><strong>Tesorería inmediata</strong> = Efectivo / Pasivo corriente</li>
</ul>
<h3>Solvencia y endeudamiento (largo plazo)</h3>
<ul>
<li><strong>Deuda financiera neta / EBITDA</strong>: años de EBITDA necesarios para devolver la deuda. Por encima de 3-4x suele considerarse elevado en sectores no regulados.</li>
<li><strong>Cobertura de intereses</strong> = EBIT / Gastos financieros.</li>
<li><strong>Endeudamiento</strong> = Deuda financiera / Patrimonio neto.</li>
</ul>
<p>Ejemplo: activo corriente 600, existencias 200, pasivo corriente 400 → liquidez 1,5 y prueba ácida 1,0. Deuda 900, caja 150, EBITDA 250 → DFN/EBITDA = 3,0x. EBIT 180 e intereses 45 → cobertura 4x.</p>
<h3>Cuidado con las interpretaciones</h3>
<p>Una liquidez corriente alta puede esconder existencias invendibles o clientes morosos. Un supermercado con liquidez de 0,7 puede ser perfectamente solvente porque cobra al contado. Las <em>utilities</em> reguladas soportan deuda/EBITDA de 4-5x porque sus flujos son muy estables.</p>
<div class="example">Abengoa entró en preconcurso en noviembre de 2015. Gran parte de su deuda se presentaba como deuda de proyectos “sin recurso”, lo que hacía parecer moderado el endeudamiento corporativo. Cuando el mercado sumó toda la deuda y vio la dependencia de la financiación a corto, la confianza se evaporó en semanas. Lección: entiende qué deuda está realmente detrás de cada ratio.</div>
<div class="key">Los covenants bancarios suelen fijarse sobre DFN/EBITDA y cobertura de intereses. Un director general debe saber cuánto margen tiene antes de incumplirlos, no enterarse por el banco.</div>`,
  caso: {
    titulo: 'Logística Tajo: a un paso del covenant',
    situacion: `<p>Una empresa logística tiene un covenant de deuda financiera neta/EBITDA ≤ 3,5x. Hoy está en 3,2x. Se presenta la oportunidad de comprar un competidor regional por 40 millones con deuda, lo que llevaría el ratio a 3,9x durante dos años, hasta que se materialicen sinergias.</p>`,
    dilema: `<p>Puedes negociar con los bancos una dispensa (<em>waiver</em>) a cambio de comisiones y un tipo más alto, financiar parte con una ampliación de capital, vender un almacén en propiedad o renunciar a la compra.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cuál es tu tolerancia al riesgo financiero y por qué?'
  },
  ex: [
    { type: 'num', q: 'Activo corriente 600; existencias 200; pasivo corriente 400. ¿Cuál es la liquidez corriente?', answer: 1.5, tol: 0.01,
      explain: '600 / 400 = 1,5.' },
    { type: 'num', q: 'Con esos mismos datos, ¿cuál es la prueba ácida?', answer: 1, tol: 0.01,
      explain: '(600 − 200) / 400 = 1,0. Excluye las existencias, el activo corriente menos líquido.' },
    { type: 'num', q: 'Deuda financiera 900; caja 150; EBITDA 250. ¿Cuál es la ratio deuda financiera neta / EBITDA?', answer: 3, tol: 0.01, unit: 'x',
      explain: 'Deuda neta = 900 − 150 = 750. 750 / 250 = 3,0x.' },
    { type: 'tf', q: 'Una liquidez corriente superior a 1 es siempre una buena señal.', answer: false,
      explain: 'Puede esconder existencias obsoletas o clientes incobrables, o caja ociosa mal empleada. Y muchas empresas con ciclo de caja negativo operan con éxito por debajo de 1.' },
    { type: 'match', q: 'Empareja cada ratio con lo que mide.',
      pairs: [['Prueba ácida', 'Liquidez sin contar existencias'], ['Deuda neta / EBITDA', 'Años de generación operativa para pagar la deuda'], ['Cobertura de intereses', 'Holgura del beneficio operativo frente a los intereses'], ['Deuda / Patrimonio neto', 'Peso de la financiación ajena frente a la propia']],
      explain: 'Liquidez mira el corto plazo; solvencia y endeudamiento, la capacidad de sostener y devolver la deuda.' },
    { type: 'mcq', q: '¿Por qué una eléctrica regulada puede soportar un ratio deuda/EBITDA más alto que una empresa de moda?',
      options: ['Porque sus directivos asumen más riesgo', 'Porque sus flujos de caja son mucho más estables y predecibles', 'Porque no paga impuestos', 'Porque no tiene inmovilizado'],
      answer: 1,
      explain: 'La capacidad de deuda depende de la estabilidad de los flujos. Ingresos regulados y predecibles permiten más apalancamiento que una demanda volátil.' },
    { type: 'open', q: 'Define el “cuadro de mando financiero” de cinco ratios que pedirías cada mes como director general y explica por qué cada uno.',
      guide: 'combinar liquidez (prueba ácida o caja), solvencia (DFN/EBITDA, cobertura), eficiencia del circulante (ciclo de caja), rentabilidad (ROCE o ROE) y generación de caja (FCF), con referencia a covenants y sector.' }
  ],
  resumen: [
    'Liquidez (corriente, ácida) mide el corto plazo; DFN/EBITDA y cobertura de intereses, la solvencia.',
    'Ningún ratio vale solo: compáralo con el sector, la historia y los covenants.',
    'Entiende qué deuda hay realmente detrás de cada ratio: la lección de Abengoa.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 14,
  concept: `
<p>¿Es rentable la empresa? Las dos medidas básicas son:</p>
<ul>
<li><strong>ROA</strong> (rentabilidad del activo) = Beneficio (a menudo EBIT después de impuestos) / Activo total.</li>
<li><strong>ROE</strong> (rentabilidad de los recursos propios) = Beneficio neto / Patrimonio neto.</li>
</ul>
<p>Muchos analistas usan también el <strong>ROCE</strong> o ROIC (rentabilidad del capital empleado), que compara el beneficio operativo con el capital invertido (patrimonio + deuda neta).</p>
<h3>El análisis DuPont</h3>
<p>Desarrollado en DuPont en los años veinte, descompone el ROE en tres palancas:</p>
<div class="formula">ROE = (Beneficio / Ventas) × (Ventas / Activo) × (Activo / Patrimonio neto)<br>ROE = Margen × Rotación × Apalancamiento</div>
<p>Ejemplo: beneficio 60, ventas 1.200, activo 800, patrimonio 300 → margen 5 %, rotación 1,5, apalancamiento 2,67 → <strong>ROE = 20 %</strong>.</p>
<h3>Tres caminos hacia el mismo ROE</h3>
<table>
<tr><th>Modelo</th><th>Ejemplo</th><th>Palanca principal</th></tr>
<tr><td>Bajo margen, alta rotación</td><td>Mercadona, Costco</td><td>Rotación</td></tr>
<tr><td>Alto margen, baja rotación</td><td>Hermès, LVMH, laboratorios farmacéuticos</td><td>Margen</td></tr>
<tr><td>Alto apalancamiento</td><td>Bancos (activo/patrimonio de 10-20x)</td><td>Apalancamiento</td></tr>
</table>
<div class="example">Costco gana muy poco por cada venta (margen neto en torno al 2-3 %), pero su activo rota varias veces al año y su ROE es elevado. Hermès gana más del 30 % de margen neto sobre cada venta. Ambos crean valor, por caminos opuestos.</div>
<h3>La trampa del apalancamiento</h3>
<p>El ROE puede subir aumentando deuda o recomprando acciones sin mejora operativa alguna. Más apalancamiento significa más riesgo: el mismo multiplicador que amplifica las ganancias amplifica las pérdidas. Por eso el ROE debe leerse junto al ROA o ROCE y compararse con el coste del capital.</p>
<div class="key">Un ROE alto solo crea valor si supera al coste de los recursos propios (lo verás en el módulo 2). Y es de mayor calidad si procede de margen y rotación que si procede de apalancamiento.</div>`,
  caso: {
    titulo: 'Electro Hogar: subir el ROE en un año',
    situacion: `<p>El consejo de una cadena de electrodomésticos fija como objetivo pasar de un ROE del 9 % al 15 % en un año, y vincula a ello el bonus del equipo directivo. Margen neto: 3 %; rotación: 1,5; apalancamiento: 2.</p>`,
    dilema: `<p>La forma más rápida es endeudarse para recomprar acciones (apalancamiento a 3,3), lo que no exige cambios operativos. La alternativa, mejorar margen (mix de producto, servicios postventa) y rotación (cerrar tiendas poco productivas), es lenta e incierta.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Propondrías al consejo cambiar el objetivo?'
  },
  ex: [
    { type: 'num', q: 'Beneficio neto 60 y ventas 1.200. ¿Cuál es el margen neto (en %)?', answer: 5, tol: 0.05, unit: '%',
      explain: '60 / 1.200 = 5 %.' },
    { type: 'num', q: 'Beneficio 60; ventas 1.200; activo 800; patrimonio neto 300. Calcula el ROE con DuPont (en %).', answer: 20, tol: 0.1, unit: '%',
      explain: 'Margen 5 % × rotación 1,5 × apalancamiento 2,667 = 20 %. Comprobación: 60 / 300 = 20 %.' },
    { type: 'match', q: 'Empareja cada empresa con la palanca principal de su rentabilidad.',
      pairs: [['Costco', 'Alta rotación'], ['Hermès', 'Alto margen'], ['Un gran banco', 'Alto apalancamiento']],
      explain: 'Rotación, margen y apalancamiento son caminos distintos hacia la rentabilidad, con perfiles de riesgo muy diferentes.' },
    { type: 'tf', q: 'Una empresa puede aumentar su ROE recomprando acciones con deuda sin mejorar en nada su negocio.', answer: true,
      explain: 'Al reducir patrimonio y aumentar deuda, sube el multiplicador de apalancamiento. El ROE mejora, pero también el riesgo financiero; el ROA no cambia (o empeora por los intereses).' },
    { type: 'mcq', q: 'Con margen 3 %, rotación 1,5 y apalancamiento 2, el ROE es del 9 %. ¿Qué cambio por sí solo lleva el ROE al 15 %?',
      options: ['Rotación de 1,5 a 2', 'Margen del 3 % al 5 %', 'Apalancamiento de 2 a 2,5', 'Margen del 3 % al 4 %'],
      answer: 1,
      explain: '5 % × 1,5 × 2 = 15 %. Con rotación 2 sería 12 %; con apalancamiento 2,5, 11,25 %; con margen 4 %, 12 %.' },
    { type: 'open', q: '¿Qué palanca de DuPont tiene más recorrido en tu empresa o sector y qué decisiones estratégicas exigiría moverla?',
      guide: 'vincular cada palanca con decisiones: margen (precio, mix, costes), rotación (activos productivos, circulante, cierre de activos ociosos) y apalancamiento (política financiera y riesgo asumible).' }
  ],
  resumen: [
    'ROE = margen × rotación × apalancamiento: el análisis DuPont diagnostica de dónde viene la rentabilidad.',
    'Hay modelos de bajo margen y alta rotación (Costco) y de alto margen (Hermès); ambos pueden crear valor.',
    'El ROE inflado por apalancamiento es de menor calidad y más arriesgado.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 13,
  concept: `
<p>El <strong>EBITDA</strong> (beneficio antes de intereses, impuestos, amortizaciones y deterioros) se ha convertido en la métrica favorita de banqueros, analistas y fondos de capital riesgo. ¿Por qué?</p>
<ul>
<li>Aproxima la caja operativa antes de inversiones.</li>
<li>Facilita comparar empresas con distinta estructura de capital, fiscalidad o política de amortización.</li>
<li>Es la base de los covenants (DFN/EBITDA) y de los múltiplos de valoración (EV/EBITDA).</li>
</ul>
<h3>Sus limitaciones</h3>
<p>El EBITDA ignora el <strong>capex</strong>, la <strong>inversión en circulante</strong>, los <strong>impuestos</strong> y los <strong>intereses</strong>, que son salidas de caja muy reales. Charlie Munger lo llamaba “beneficio de mentira” y Buffett preguntaba con ironía si la dirección creía que el ratoncito Pérez pagaba el capex. En negocios intensivos en capital (telecomunicaciones, aerolíneas), el EBITDA puede ser elevado y la caja libre, mínima.</p>
<div class="formula">Conversión de caja = Flujo de caja libre / EBITDA</div>
<p>Ejemplo: EBITDA 200, capex 90, aumento de NOF 20, impuestos 25 → FCF operativo 65 → conversión del 32,5 %.</p>
<h3>Medidas alternativas de rendimiento (APM)</h3>
<p>El EBITDA no está definido por las NIIF: es una <strong>APM</strong>. Desde 2016, las directrices de ESMA exigen a los emisores europeos definir sus APM, conciliarlas con las partidas NIIF y aplicarlas con coherencia. El problema son los “ajustes”.</p>
<div class="example">En 2018, WeWork presentó a los inversores un “Community-adjusted EBITDA” que excluía no solo intereses y amortizaciones, sino también gastos de marketing, diseño y desarrollo y otros costes básicos del negocio. Con ese ajuste, unas pérdidas de casi 1.900 millones de dólares se convertían en un “beneficio” de cientos de millones. La OPV fracasó en 2019 y la empresa acabó en concurso en 2023.</div>
<div class="key">Usa el EBITDA como punto de partida, nunca como punto final. Exige la conciliación de cada ajuste y pregunta siempre cuánto EBITDA se convierte en caja.</div>`,
  caso: {
    titulo: 'TeleRed: vender con el EBITDA ajustado',
    situacion: `<p>Eres director general de un operador de fibra participado por un fondo que quiere venderlo el próximo año. El banco de inversión propone presentar un “EBITDA ajustado” que excluya los costes de captación de clientes, los costes de reestructuración (recurrentes desde hace cuatro años) y el efecto de la NIIF 16.</p>`,
    dilema: `<p>Con los ajustes, el EBITDA sube un 35 % y el precio de venta podría crecer en cientos de millones; tu paquete de incentivos depende de ese precio. Pero sabes que esos costes son estructurales y que el comprador los soportará.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué ajustes aceptarías y cuáles no?'
  },
  ex: [
    { type: 'num', q: 'EBIT 120 y amortizaciones 80. ¿Cuál es el EBITDA?', answer: 200, tol: 0,
      explain: 'EBITDA = EBIT + amortizaciones (y deterioros) = 120 + 80 = 200.' },
    { type: 'num', q: 'EBITDA 200; capex 90; aumento de NOF 20; impuestos pagados 25. ¿Qué porcentaje del EBITDA se convierte en caja libre operativa?', answer: 32.5, tol: 0.2, unit: '%',
      explain: 'FCF = 200 − 90 − 20 − 25 = 65. Conversión = 65 / 200 = 32,5 %.' },
    { type: 'tf', q: 'El EBITDA es una magnitud definida y regulada por las NIIF.', answer: false,
      explain: 'Es una medida alternativa de rendimiento (APM). Las directrices de ESMA obligan a definirla y conciliarla, pero cada empresa la calcula a su manera.' },
    { type: 'mcq', q: '¿En qué tipo de negocio es más engañoso el EBITDA como aproximación a la caja?',
      options: ['Una consultora con pocos activos', 'Un operador de telecomunicaciones con fuerte inversión recurrente en red', 'Una empresa de software con muy bajo capex', 'Una agencia de viajes online'],
      answer: 1,
      explain: 'En negocios intensivos en capital, el capex recurrente absorbe gran parte del EBITDA. Mirar solo el EBITDA sobrestima la caja disponible.' },
    { type: 'mcq', q: '¿Qué hizo WeWork con su “Community-adjusted EBITDA”?',
      options: ['Lo calculó según las NIIF', 'Excluyó gastos operativos básicos del negocio para presentar beneficios donde había grandes pérdidas', 'Incluyó el capex para ser más prudente', 'Lo usó solo internamente'],
      answer: 1,
      explain: 'Excluía costes recurrentes esenciales. Es el ejemplo paradigmático de abuso de métricas ajustadas.' },
    { type: 'open', q: 'Como consejero, ¿qué tres reglas impondrías sobre el uso de métricas ajustadas en la comunicación de tu empresa?',
      guide: 'conciliación siempre con NIIF, prohibición de excluir costes recurrentes, consistencia en el tiempo, misma prominencia que las cifras NIIF y revisión por la comisión de auditoría.' }
  ],
  resumen: [
    'El EBITDA es útil para comparar y como base de covenants y múltiplos, pero ignora capex, circulante, impuestos e intereses.',
    'Mide siempre la conversión de EBITDA en caja libre.',
    'Las métricas “ajustadas” son APM: exige su conciliación y desconfía de excluir costes recurrentes (WeWork).'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 14,
  concept: `
<p>La <strong>calidad del beneficio</strong> mide hasta qué punto el resultado reportado es sostenible y está respaldado por caja. Los grandes fraudes contables comparten patrones que un directivo o consejero atento puede detectar.</p>
<h3>Señales de alerta</h3>
<ul>
<li><strong>Flujo de explotación persistentemente inferior al beneficio</strong> (devengos crecientes).</li>
<li><strong>Clientes que crecen más que las ventas</strong> (días de cobro al alza).</li>
<li><strong>Existencias que crecen más que el coste de ventas.</strong></li>
<li><strong>Capitalización agresiva</strong> de gastos (desarrollo, publicidad, mantenimiento).</li>
<li>Resultados “no recurrentes” recurrentes y cambios frecuentes de políticas contables.</li>
<li>Operaciones con <strong>partes vinculadas</strong> y estructuras societarias opacas.</li>
<li>Cambios de auditor, dimisiones del director financiero, salvedades.</li>
<li>Caja elevada que convive con deuda elevada y cara.</li>
</ul>
<h3>Casos que hay que conocer</h3>
<ul>
<li><strong>Enron (2001):</strong> entidades de propósito especial (SPE) fuera de balance para esconder deuda y pérdidas, y valoración a mercado (<em>mark-to-market</em>) de contratos a largo plazo.</li>
<li><strong>WorldCom (2002):</strong> registró como inversión (capex) miles de millones de costes de interconexión que eran gastos; el fraude total rondó los 11.000 millones de dólares.</li>
<li><strong>Pescanova (2013):</strong> deuda no registrada mediante sociedades instrumentales; el pasivo real resultó muy superior al reportado.</li>
<li><strong>Gowex (2014):</strong> la mayor parte de sus ingresos eran ficticios, como denunció el informe de Gotham City Research; el fundador lo confesó días después.</li>
<li><strong>Wirecard (2020):</strong> faltaban 1.900 millones de euros de caja supuestamente depositados en cuentas fiduciarias en Filipinas. El <em>Financial Times</em> llevaba años publicando irregularidades.</li>
</ul>
<div class="example">En Wirecard y Gowex, el mercado y el regulador inicialmente atacaron a quienes denunciaban (periodistas y vendedores en corto). Lección para un consejo: el escepticismo profesional exige escuchar a los críticos, no perseguirlos.</div>
<div class="key">La pregunta más poderosa de un consejero es sencilla: “¿Por qué la caja no acompaña al beneficio?”. Y la segunda: “¿Puedo verificar esa caja de forma independiente?”.</div>`,
  caso: {
    titulo: 'TecnoPagos: demasiado bueno para ser verdad',
    situacion: `<p>Te acaban de nombrar consejero independiente de una fintech cotizada que crece al 40 % anual con márgenes muy superiores a la competencia. Gran parte del negocio se realiza a través de “socios” en Asia cuyas cuentas no audita el auditor del grupo. Un periódico financiero publica que algunos socios no existen en las direcciones declaradas.</p>`,
    dilema: `<p>El CEO, fundador carismático, califica el artículo de ataque especulativo y propone demandar al periódico. La acción ha caído un 20 %. Puedes apoyar al CEO o exigir una investigación forense independiente, que el mercado podría interpretar como una admisión de culpa.</p>`,
    pregunta: '¿Qué harías tú como consejero? ¿Y si fueras el director general?'
  },
  ex: [
    { type: 'match', q: 'Empareja cada caso con la técnica de manipulación principal.',
      pairs: [['Enron', 'Sociedades fuera de balance para esconder deuda'], ['WorldCom', 'Capitalizar gastos como inversión'], ['Wirecard', 'Caja inexistente en cuentas fiduciarias'], ['Gowex', 'Ingresos ficticios']],
      explain: 'Las técnicas varían, pero todas generan una divergencia entre el beneficio reportado y la realidad económica y de caja.' },
    { type: 'num', q: 'Las ventas pasan de 1.000 a 1.100 y los clientes de 100 a 150. ¿Cuántos días de cobro hay al final (DSO)?', answer: 49.77, tol: 0.3, unit: 'días',
      explain: 'DSO = 150 / 1.100 × 365 ≈ 49,8 días (frente a 36,5 al inicio). Los clientes crecen un 50 % con ventas al +10 %: señal de alerta.' },
    { type: 'mcq', q: '¿Cuál de estas señales es más preocupante sobre la calidad del beneficio?',
      options: ['El beneficio y el flujo de explotación crecen al mismo ritmo', 'El beneficio crece año tras año mientras el flujo de explotación es negativo', 'La empresa paga dividendos estables', 'El capex es similar a la amortización'],
      answer: 1,
      explain: 'Un beneficio que no se convierte en caja durante varios años sugiere devengos agresivos, capitalizaciones indebidas o ingresos ficticios.' },
    { type: 'tf', q: 'Capitalizar un gasto (registrarlo como activo) aumenta el beneficio del ejercicio en que se incurre.', answer: true,
      explain: 'El gasto no pasa por la cuenta de resultados ese año; se reparte vía amortización en el futuro. Es lo que hizo WorldCom a gran escala.' },
    { type: 'mcq', q: 'Tras un informe crítico de un analista independiente sobre posibles irregularidades, la mejor práctica de gobierno es:',
      options: ['Demandar al analista inmediatamente', 'Encargar una investigación forense independiente supervisada por consejeros independientes', 'Ignorarlo para no alimentar rumores', 'Que el CEO investigue personalmente'],
      answer: 1,
      explain: 'La independencia de la investigación es clave para la credibilidad. En Wirecard, la auditoría especial de KPMG de 2020 fue el principio del fin del fraude.' },
    { type: 'open', q: 'Diseña tu propia “lista de comprobación” de cinco señales de alerta que revisarías antes de invertir en una empresa o aceptar un puesto en su consejo.',
      guide: 'divergencia beneficio–caja, evolución de DSO y existencias, capitalizaciones, partes vinculadas, calidad y rotación del auditor y del CFO, verificación independiente de la caja, cultura de la dirección ante la crítica.' }
  ],
  resumen: [
    'La calidad del beneficio depende de que sea sostenible y esté respaldado por caja.',
    'Señales de alerta: CFO < beneficio, clientes y stocks que crecen más que las ventas, capitalizaciones agresivas, partes vinculadas.',
    'Enron, WorldCom, Pescanova, Gowex y Wirecard enseñan que el escepticismo del consejo es imprescindible.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 15,
  concept: `
<p>Un informe anual de una gran empresa puede superar las 300 páginas. Un consejero experimentado no lo lee de principio a fin: lo interroga con método.</p>
<h3>Método en siete pasos</h3>
<ol>
<li><strong>Entender el modelo de negocio:</strong> cómo gana dinero, segmentos, geografías, motores de valor.</li>
<li><strong>Leer el informe de auditoría:</strong> tipo de opinión (favorable, con salvedades, desfavorable o denegada), párrafos de incertidumbre y las <strong>cuestiones clave de auditoría</strong> (KAM), que señalan las áreas de mayor juicio.</li>
<li><strong>Analizar los tres estados y sus conexiones.</strong></li>
<li><strong>Calcular ratios y tendencias</strong> a cinco años: crecimiento, márgenes, rotación, ciclo de caja, endeudamiento, conversión de caja.</li>
<li><strong>Leer las notas clave:</strong> políticas contables y cambios, segmentos, deuda y vencimientos, provisiones y contingencias, partes vinculadas, hechos posteriores.</li>
<li><strong>Comparar con competidores.</strong></li>
<li><strong>Formular preguntas</strong> para la dirección.</li>
</ol>
<h3>Cómo se conectan los estados</h3>
<ul>
<li>El <strong>beneficio neto</strong> no distribuido se incorpora al patrimonio neto (reservas).</li>
<li>La <strong>caja final</strong> del estado de flujos coincide con el efectivo del balance.</li>
<li>La <strong>amortización</strong> reduce el activo, aparece como gasto en la cuenta de resultados y se suma en el flujo de explotación.</li>
<li>El <strong>capex</strong> aumenta el inmovilizado y es una salida en el flujo de inversión.</li>
</ul>
<div class="example">Al leer las cuentas de Inditex, un analista verá una posición de caja neta (más caja e inversiones financieras que deuda financiera) de miles de millones de euros, un pasivo por arrendamientos elevado por la NIIF 16 —sus tiendas son mayoritariamente alquiladas— y un ciclo de caja muy favorable. Tres datos que explican buena parte de su resiliencia.</div>
<div class="key">El objetivo de leer cuentas no es acumular datos, sino llegar a la reunión del consejo con las tres o cuatro preguntas que realmente importan.</div>`,
  caso: {
    titulo: 'Tu primera reunión del consejo',
    situacion: `<p>Te han propuesto como consejero independiente de una empresa industrial cotizada de 1.500 millones de facturación. Tienes una semana para preparar tu primera reunión. Recibes el informe anual, el informe de auditoría (opinión favorable con dos cuestiones clave: deterioro del fondo de comercio de una filial latinoamericana y reconocimiento de ingresos en contratos de larga duración) y las presentaciones a analistas.</p>`,
    dilema: `<p>Tu tiempo es limitado y el resto del consejo lleva años en el cargo. Quieres aportar sin parecer desconfiado ni quedarte callado por ser nuevo.</p>`,
    pregunta: '¿Cómo prepararías la reunión y qué tres preguntas llevarías como nuevo consejero?'
  },
  ex: [
    { type: 'order', q: 'Ordena el método para analizar un informe anual.',
      items: ['Entender el modelo de negocio', 'Leer el informe de auditoría y las cuestiones clave', 'Analizar los tres estados y sus conexiones', 'Calcular ratios y tendencias a cinco años', 'Leer las notas clave de la memoria', 'Comparar con competidores', 'Formular preguntas para la dirección'],
      explain: 'Se va de lo general (negocio, auditoría) a lo particular (estados, ratios, notas), se contextualiza con los competidores y se termina con las preguntas.' },
    { type: 'mcq', q: 'Una opinión de auditoría “con salvedades” significa que:',
      options: ['Las cuentas son perfectas', 'Salvo por aspectos concretos descritos, las cuentas expresan la imagen fiel', 'El auditor no ha podido emitir ninguna opinión', 'La empresa está en quiebra'],
      answer: 1,
      explain: 'La salvedad indica incorrecciones o limitaciones materiales pero no generalizadas. Si fueran generalizadas, la opinión sería desfavorable o denegada.' },
    { type: 'tf', q: 'Las cuestiones clave de auditoría (KAM) señalan las áreas que, a juicio del auditor, han sido de mayor significatividad en la auditoría.', answer: true,
      explain: 'Las KAM apuntan a las áreas de mayor riesgo y juicio (deterioros, ingresos, provisiones). Son una guía excelente para las preguntas del consejo.' },
    { type: 'match', q: 'Empareja cada conexión entre estados financieros.',
      pairs: [['Beneficio no distribuido', 'Aumenta las reservas del patrimonio neto'], ['Caja final del EFE', 'Coincide con el efectivo del balance'], ['Amortización', 'Gasto en resultados que se suma en el flujo de explotación'], ['Capex', 'Aumenta el inmovilizado y es salida en el flujo de inversión']],
      explain: 'Los tres estados están integrados: entender sus conexiones permite detectar incoherencias.' },
    { type: 'num', q: 'Una empresa tiene deuda financiera de 500 y caja e inversiones financieras a corto de 700. ¿Cuál es su deuda financiera neta? (Usa signo negativo si es caja neta.)', answer: -200, tol: 0,
      explain: 'Deuda neta = 500 − 700 = −200: la empresa tiene una posición de caja neta de 200.' },
    { type: 'open', q: 'Elige una empresa cotizada real y aplica los siete pasos (aunque sea de forma rápida). Escribe las tres preguntas que harías al consejero delegado.',
      guide: 'preguntas concretas vinculadas a las KAM, a la divergencia entre beneficio y caja, a la evolución del circulante, al endeudamiento y vencimientos y a los riesgos de la memoria.' }
  ],
  resumen: [
    'Lee un informe anual con método: negocio, auditoría, estados, ratios, notas, comparables y preguntas.',
    'Las cuestiones clave de auditoría y la memoria señalan dónde está el juicio y el riesgo.',
    'Los tres estados están conectados; las incoherencias entre ellos son la mejor pista para preguntar.'
  ]
}

]);
