/* =========================================================
   MÓDULO 2 — Finanzas corporativas y valoración
   15 lecciones completas (mismo orden que el temario).
   ========================================================= */
MBA.addLessons(2, [

/* ---------- 1 ---------- */
{
  minutes: 12,
  concept: `
<p>¿Para qué existe la función financiera? Para responder a tres decisiones: <strong>dónde invertir</strong> (presupuesto de capital), <strong>cómo financiarse</strong> (estructura de capital) y <strong>qué hacer con la caja generada</strong> (dividendos, recompras, reinversión). El criterio que las unifica es la <strong>creación de valor</strong>.</p>
<h3>Valor no es beneficio</h3>
<p>El valor de una empresa es el valor actual de los flujos de caja que generará en el futuro, descontados a una tasa que refleja su riesgo. Una empresa puede aumentar su beneficio y destruir valor si para lograrlo invierte capital que rinde menos de lo que cuesta.</p>
<div class="formula">Se crea valor cuando ROIC &gt; WACC<br>EVA = NOPAT − WACC × Capital invertido</div>
<p>El <strong>ROIC</strong> es la rentabilidad del capital invertido (NOPAT / capital). El <strong>WACC</strong> es lo que cuesta ese capital a accionistas y acreedores. Con un NOPAT de 120, un capital de 1.000 y un WACC del 9 %, el ROIC es del 12 % y el EVA (beneficio económico) es 120 − 90 = 30.</p>
<h3>Crecer no siempre es bueno</h3>
<p>Si el ROIC es inferior al WACC, cada euro adicional invertido destruye valor: crecer empeora las cosas. Si el ROIC es superior, crecer multiplica el valor. Por eso el crecimiento debe evaluarse siempre junto a la rentabilidad del capital.</p>
<div class="example">Amazon tuvo beneficios contables muy reducidos durante casi dos décadas y, sin embargo, su valor bursátil se multiplicó: el mercado descontaba flujos futuros enormes procedentes de inversiones con alta rentabilidad esperada (logística, AWS). En el extremo opuesto, muchas compañías aéreas han crecido durante décadas con un ROIC inferior a su coste de capital.</div>
<h3>¿Valor para quién?</h3>
<p>Jack Welch, el CEO que encarnó la maximización del valor para el accionista, declaró en 2009 al <em>Financial Times</em> que el valor para el accionista era “la idea más tonta del mundo” como estrategia: es un <em>resultado</em>, no un objetivo. Se logra sirviendo bien a clientes, empleados y sociedad durante mucho tiempo. La visión del IESE añade que la empresa crea valor económico, pero también humano y social.</p>
<div class="key">La pregunta financiera del director general no es “¿cuánto ganamos?” sino “¿rendimos más de lo que nos cuesta el capital que usamos?”.</div>`,
  caso: {
    titulo: 'Cementos Ibéricos: crecer o devolver caja',
    situacion: `<p>Una cementera genera 80 millones de caja libre al año. Su ROIC es del 7 % y su WACC, del 8,5 %. El equipo directivo propone una adquisición en Latinoamérica que duplicaría el tamaño del grupo, con un ROIC esperado del 8 % a cinco años vista.</p>`,
    dilema: `<p>Un fondo activista con el 6 % del capital pide que, en lugar de comprar, se recompren acciones y se reduzca la capacidad en mercados maduros. Los empleados temen que la recompra sea el preludio de cierres de plantas.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Cómo equilibrarías el valor para el accionista con el resto de stakeholders?'
  },
  ex: [
    { type: 'num', q: 'NOPAT 120, capital invertido 1.000. ¿Cuál es el ROIC (en %)?', answer: 12, tol: 0.05, unit: '%',
      explain: 'ROIC = 120 / 1.000 = 12 %.' },
    { type: 'num', q: 'Con ese NOPAT de 120, capital de 1.000 y WACC del 9 %, ¿cuál es el EVA (beneficio económico)?', answer: 30, tol: 0,
      explain: 'EVA = 120 − 9 % × 1.000 = 120 − 90 = 30. La empresa gana 30 más de lo que le cuesta el capital.' },
    { type: 'mcq', q: 'Una empresa con ROIC del 6 % y WACC del 9 % decide crecer invirtiendo más capital con la misma rentabilidad. ¿Qué ocurre con el valor?',
      options: ['Aumenta, porque crece el beneficio', 'Se destruye valor: cada euro invertido rinde menos de lo que cuesta', 'No cambia', 'Aumenta solo si se financia con deuda'],
      answer: 1,
      explain: 'Crecer con ROIC < WACC amplía la destrucción de valor, aunque el beneficio contable aumente.' },
    { type: 'tf', q: 'Si el beneficio contable aumenta, el valor de la empresa siempre aumenta.', answer: false,
      explain: 'El beneficio no descuenta el coste del capital ni el riesgo ni el momento de los flujos. Se puede aumentar el beneficio invirtiendo mucho capital mal remunerado.' },
    { type: 'match', q: 'Empareja cada concepto con su definición.',
      pairs: [['NOPAT', 'Beneficio operativo después de impuestos'], ['ROIC', 'NOPAT / capital invertido'], ['WACC', 'Coste medio del capital de accionistas y acreedores'], ['EVA', 'NOPAT menos el cargo por el capital']],
      explain: 'Estos cuatro conceptos forman el núcleo de la gestión basada en valor.' },
    { type: 'open', q: '¿En qué unidad de negocio o línea de producto de tu empresa (o de una que conozcas) sospechas que el ROIC es inferior al coste del capital? ¿Qué harías con ella?',
      guide: 'cuantificar capital y rentabilidad, distinguir problemas coyunturales de estructurales, y considerar opciones: mejorar margen o rotación, reducir capital, reestructurar o desinvertir, con atención a las personas afectadas.' }
  ],
  resumen: [
    'Se crea valor cuando la rentabilidad del capital invertido (ROIC) supera su coste (WACC).',
    'Crecer con ROIC inferior al WACC destruye valor, aunque suba el beneficio.',
    'El valor para el accionista es un resultado de servir bien a clientes, empleados y sociedad, no un fin en sí mismo.'
  ]
},

/* ---------- 2 ---------- */
{
  minutes: 12,
  concept: `
<p>Un euro hoy vale más que un euro mañana: puede invertirse, la inflación erosiona su poder de compra y el futuro es incierto. Este principio, el <strong>valor temporal del dinero</strong>, sostiene toda la valoración.</p>
<h3>Capitalización y descuento</h3>
<div class="formula">Valor futuro: VF = VA × (1 + r)<sup>n</sup><br>Valor actual: VA = VF / (1 + r)<sup>n</sup></div>
<p>10.000 € invertidos al 5 % durante 10 años se convierten en 10.000 × 1,05<sup>10</sup> = <strong>16.288,95 €</strong>. A la inversa, 100.000 € a recibir dentro de 5 años, descontados al 8 %, valen hoy 100.000 / 1,08<sup>5</sup> = <strong>68.058 €</strong>.</p>
<h3>Interés compuesto y frecuencia</h3>
<p>Cuando los intereses se capitalizan más de una vez al año, el tipo efectivo supera al nominal:</p>
<div class="formula">TAE = (1 + r<sub>nominal</sub>/m)<sup>m</sup> − 1</div>
<p>Un 12 % nominal con capitalización mensual equivale a una TAE del 12,68 %. Por eso en España la normativa obliga a informar de la TAE en los productos bancarios.</p>
<h3>La regla del 72</h3>
<p>Para estimar en cuántos años se duplica una inversión, divide 72 entre el tipo de interés en porcentaje: al 6 %, unos 12 años; al 9 %, unos 8.</p>
<div class="example">Warren Buffett acumuló la inmensa mayoría de su fortuna (más del 90 %, según los cálculos habituales) después de cumplir 65 años. No porque invirtiera mejor a esa edad, sino por el efecto del interés compuesto durante décadas sobre una rentabilidad sostenida. Para una empresa ocurre lo mismo: pequeñas diferencias de rentabilidad mantenidas en el tiempo generan diferencias de valor enormes.</div>
<div class="key">Descontar no es un tecnicismo: es la forma de comparar flujos que ocurren en momentos distintos. Cuanto mayor es el tipo de descuento o más lejano el flujo, menor es su valor actual.</div>`,
  caso: {
    titulo: 'El pago de la indemnización',
    situacion: `<p>Tu empresa ha ganado un arbitraje internacional. La contraparte ofrece dos alternativas: 50 millones hoy o 62 millones pagaderos dentro de 3 años, garantizados por un banco de primer nivel. Tu coste de capital es del 8 % y tienes una oportunidad de inversión urgente en una nueva planta.</p>`,
    dilema: `<p>El director jurídico prefiere los 62 millones (“es más dinero”). El director financiero insiste en que hay que comparar valores actuales y considerar el riesgo de crédito y la necesidad de caja para la planta.</p>`,
    pregunta: '¿Qué opción elegirías como director general y con qué argumentos?'
  },
  ex: [
    { type: 'num', q: '¿En cuánto se convierten 10.000 € invertidos al 5 % anual compuesto durante 10 años?', answer: 16288.95, tolPct: 0.1, unit: '€',
      explain: '10.000 × 1,05^10 = 10.000 × 1,62889 = 16.288,95 €.' },
    { type: 'num', q: '¿Cuál es el valor actual de 100.000 € a recibir dentro de 5 años, con un tipo de descuento del 8 %?', answer: 68058.32, tolPct: 0.1, unit: '€',
      explain: '100.000 / 1,08^5 = 100.000 / 1,46933 = 68.058 €.' },
    { type: 'num', q: 'Un préstamo tiene un tipo nominal del 12 % anual con capitalización mensual. ¿Cuál es la TAE (en %)?', answer: 12.68, tol: 0.02, unit: '%',
      explain: '(1 + 0,12/12)^12 − 1 = 1,01^12 − 1 = 12,68 %.' },
    { type: 'mcq', q: 'Según la regla del 72, ¿en cuántos años aproximadamente se duplica una inversión al 6 % anual?',
      options: ['6 años', '12 años', '18 años', '72 años'],
      answer: 1,
      explain: '72 / 6 = 12 años. Comprobación: 1,06^12 = 2,01.' },
    { type: 'tf', q: 'Cuanto mayor es el tipo de descuento, mayor es el valor actual de un flujo futuro.', answer: false,
      explain: 'Es al revés: un tipo de descuento más alto reduce el valor actual. Por eso, cuando suben los tipos de interés, caen las valoraciones, sobre todo de empresas cuyos flujos están lejos en el tiempo.' },
    { type: 'num', q: 'Caso del arbitraje: ¿cuál es el valor actual de 62 millones a recibir en 3 años, descontados al 8 %? (en millones)', answer: 49.22, tol: 0.05, unit: 'M€',
      explain: '62 / 1,08^3 = 62 / 1,259712 = 49,22 M€, algo menos que los 50 M€ de hoy. Y eso sin considerar la necesidad de caja para la planta.' },
    { type: 'open', q: '¿Dónde ves en tu entorno profesional decisiones que se toman comparando importes nominales de distintos años sin descontarlos? ¿Qué cambiarías?',
      guide: 'ejemplos como comparar ofertas con pagos aplazados, evaluar ahorros plurianuales, planes de pensiones o condiciones comerciales, y la necesidad de usar valor actual y un tipo acorde al riesgo.' }
  ],
  resumen: [
    'Un euro hoy vale más que un euro mañana: capitaliza con (1 + r)^n y descuenta dividiendo por (1 + r)^n.',
    'La TAE recoge la frecuencia de capitalización; la regla del 72 estima cuándo se duplica una inversión.',
    'Tipos de descuento más altos y flujos más lejanos reducen el valor actual.'
  ]
},

/* ---------- 3 ---------- */
{
  minutes: 13,
  concept: `
<p>Muchos activos generan flujos regulares: préstamos, alquileres, cupones, dividendos. Existen fórmulas para valorarlos rápidamente.</p>
<h3>Renta constante (anualidad)</h3>
<div class="formula">VA = C × [1 − (1 + r)<sup>−n</sup>] / r</div>
<p>1.000 € al año durante 10 años al 6 % valen hoy 1.000 × 7,3601 = <strong>7.360 €</strong>. La misma fórmula, despejando C, da la cuota de un préstamo (sistema francés): un préstamo de 200.000 € al 3 % a 25 años con pagos anuales exige una cuota de unos <strong>11.486 €</strong>.</p>
<h3>Perpetuidad</h3>
<div class="formula">VA = C / r</div>
<p>Un flujo de 50 € anuales para siempre al 5 % vale 1.000 €.</p>
<h3>Perpetuidad creciente (modelo de Gordon)</h3>
<div class="formula">VA = C<sub>1</sub> / (r − g), con g &lt; r</div>
<p>Si una acción pagará un dividendo de 2 € el próximo año, creciente al 3 % anual, y la rentabilidad exigida es del 8 %, su valor es 2 / (0,08 − 0,03) = <strong>40 €</strong>. La fórmula solo tiene sentido si g es inferior a r; y es muy sensible a la diferencia entre ambas.</p>
<div class="example">El Gobierno británico emitió durante siglos <em>consols</em>, bonos perpetuos sin vencimiento que pagaban un cupón fijo para siempre. Algunos se remontaban a la financiación de las guerras napoleónicas y de la Primera Guerra Mundial; el Tesoro los amortizó definitivamente en 2015, aprovechando los tipos bajos. Su precio se calculaba exactamente como C / r.</div>
<p>El modelo de Gordon se usa con frecuencia para valorar empresas maduras y estables con dividendos predecibles, como las <em>utilities</em>, y es la base del valor terminal en los DCF.</p>
<div class="key">Con tres fórmulas (anualidad, perpetuidad y perpetuidad creciente) puedes valorar en una servilleta la mayor parte de los activos financieros… y detectar hipótesis absurdas en un plan de negocio.</div>`,
  caso: {
    titulo: 'Vender el edificio de la sede',
    situacion: `<p>Tu empresa es propietaria de su sede. Un fondo inmobiliario ofrece comprarla por 30 millones y alquilártela a 20 años por 1,8 millones anuales, actualizables con el IPC. Tu coste de capital es del 7 % y necesitas recursos para una adquisición estratégica.</p>`,
    dilema: `<p>El director financiero calcula que el valor actual de los alquileres es inferior a 30 millones; el director de recursos humanos teme que en 20 años tengáis que mudaros. El consejo pide una recomendación.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué cálculos y qué factores cualitativos considerarías?'
  },
  ex: [
    { type: 'num', q: '¿Cuál es el valor actual de una perpetuidad de 50 € anuales con un tipo del 5 %?', answer: 1000, tol: 0, unit: '€',
      explain: 'VA = 50 / 0,05 = 1.000 €.' },
    { type: 'num', q: 'Una acción pagará 2 € de dividendo el próximo año, creciente al 3 % anual para siempre. Con una rentabilidad exigida del 8 %, ¿cuánto vale?', answer: 40, tol: 0.01, unit: '€',
      explain: 'Gordon: 2 / (0,08 − 0,03) = 40 €.' },
    { type: 'num', q: '¿Cuál es el valor actual de 1.000 € anuales durante 10 años al 6 %?', answer: 7360.09, tolPct: 0.1, unit: '€',
      explain: '1.000 × [1 − 1,06^−10] / 0,06 = 1.000 × 7,3601 = 7.360 €.' },
    { type: 'num', q: 'Préstamo de 200.000 € al 3 % anual a 25 años, con pagos anuales constantes. ¿Cuál es la cuota anual?', answer: 11485.6, tolPct: 0.5, unit: '€',
      explain: 'C = 200.000 × 0,03 / [1 − 1,03^−25] = 6.000 / 0,52239 ≈ 11.486 €.' },
    { type: 'mcq', q: '¿Qué ocurre con el modelo de Gordon si la tasa de crecimiento g se acerca a la rentabilidad exigida r?',
      options: ['El valor tiende a cero', 'El valor se dispara hacia infinito: el modelo deja de ser fiable', 'No cambia nada', 'El valor se vuelve negativo al instante'],
      answer: 1,
      explain: 'El denominador (r − g) tiende a cero y el valor explota. Por eso pequeñas variaciones de g cambian mucho el valor terminal en un DCF.' },
    { type: 'tf', q: 'El valor de una perpetuidad aumenta cuando suben los tipos de interés.', answer: false,
      explain: 'VA = C / r: si r sube, el valor baja. Los activos de larga duración son los más sensibles a los tipos.' },
    { type: 'open', q: 'En el caso de la sede, ¿qué riesgos y beneficios no financieros pondrías en la balanza frente al cálculo del valor actual?',
      guide: 'flexibilidad futura, control del activo, riesgo de renovación, señal al mercado, uso alternativo del capital y su rentabilidad, impacto fiscal y contable (NIIF 16).' }
  ],
  resumen: [
    'Anualidad: VA = C × [1 − (1 + r)^−n] / r; sirve también para calcular cuotas de préstamos.',
    'Perpetuidad: C / r. Perpetuidad creciente (Gordon): C₁ / (r − g), solo si g < r.',
    'Estas fórmulas permiten valorar rápido y detectar hipótesis irreales; Gordon es muy sensible a r − g.'
  ]
},

/* ---------- 4 ---------- */
{
  minutes: 14,
  concept: `
<p>El <strong>valor actual neto</strong> (VAN) es el criterio de inversión más sólido de las finanzas corporativas. Mide cuánto valor crea (o destruye) un proyecto hoy.</p>
<div class="formula">VAN = −I<sub>0</sub> + Σ FC<sub>t</sub> / (1 + r)<sup>t</sup></div>
<p>donde r es el coste de oportunidad del capital para un proyecto de ese riesgo. <strong>Regla:</strong> acepta los proyectos con VAN &gt; 0.</p>
<h3>Ejemplo</h3>
<p>Inversión de 1.000; flujos de 300, 400 y 500 en los años 1 a 3; coste de capital del 10 %:</p>
<table>
<tr><th>Año</th><th class="n">Flujo</th><th class="n">Factor</th><th class="n">Valor actual</th></tr>
<tr><td>0</td><td class="n">−1.000</td><td class="n">1</td><td class="n">−1.000,00</td></tr>
<tr><td>1</td><td class="n">300</td><td class="n">1/1,10</td><td class="n">272,73</td></tr>
<tr><td>2</td><td class="n">400</td><td class="n">1/1,21</td><td class="n">330,58</td></tr>
<tr><td>3</td><td class="n">500</td><td class="n">1/1,331</td><td class="n">375,66</td></tr>
<tr><th>VAN</th><th></th><th></th><th class="n">−21,04</th></tr>
</table>
<p>Aunque los flujos suman 1.200, el proyecto <strong>destruye valor</strong>: no rinde el 10 % exigido. Con un coste del capital del 8 %, el VAN sería +17,6.</p>
<h3>Por qué el VAN es superior</h3>
<ul>
<li>Considera todos los flujos y el momento en que ocurren.</li>
<li>Incorpora el riesgo a través del tipo de descuento.</li>
<li>Es <strong>aditivo</strong>: el VAN de dos proyectos es la suma de sus VAN.</li>
<li>Mide directamente el aumento de riqueza de los propietarios.</li>
</ul>
<div class="example">El Airbus A380, el mayor avión de pasajeros de la historia, costó más de 20.000 millones de euros de desarrollo. Airbus anunció en 2019 el fin de su producción, con entregas hasta 2021, tras vender muchas menos unidades de las previstas. Con una demanda que se desplazó hacia aviones de dos motores más eficientes, el programa nunca recuperó su inversión: un VAN muy negativo que en su momento se justificó también por razones estratégicas y de prestigio.</div>
<div class="key">El VAN es tan bueno como sus hipótesis. El valor del análisis está en hacer explícitos los supuestos (volúmenes, precios, costes, tasa) y discutirlos.</div>`,
  caso: {
    titulo: 'Lácteos del Norte: la nueva línea de yogures',
    situacion: `<p>Tu equipo propone una línea de yogures proteicos con una inversión de 12 millones. El plan prevé flujos de 2, 3, 4, 4 y 4 millones en los cinco primeros años. El VAN al 9 % es de +1,9 millones. El director de marketing asegura que las ventas serán aún mayores.</p>`,
    dilema: `<p>Detectas que el plan supone una cuota de mercado del 15 % en el tercer año, cuando el líder actual tiene el 12 %, y que no incluye la canibalización de tus yogures tradicionales.</p>`,
    pregunta: '¿Qué harías tú como director general antes de aprobar o rechazar el proyecto?'
  },
  ex: [
    { type: 'num', q: 'Inversión 1.000; flujos 300, 400 y 500 en los años 1, 2 y 3; coste del capital 10 %. ¿Cuál es el VAN?', answer: -21.04, tol: 0.5,
      explain: '272,73 + 330,58 + 375,66 − 1.000 = −21,04. El proyecto no alcanza la rentabilidad exigida.' },
    { type: 'num', q: 'El mismo proyecto descontado al 8 %. ¿Cuál es el VAN?', answer: 17.63, tol: 0.5,
      explain: '277,78 + 342,94 + 396,92 − 1.000 = 17,63. La decisión depende críticamente del coste del capital.' },
    { type: 'mcq', q: '¿Qué significa un VAN de +5 millones?',
      options: ['El proyecto genera 5 millones de beneficio contable al año', 'El proyecto aumenta hoy el valor de la empresa en unos 5 millones, tras remunerar el coste del capital', 'La TIR es del 5 %', 'La inversión se recupera en 5 años'],
      answer: 1,
      explain: 'El VAN es la riqueza adicional creada hoy, después de cubrir la rentabilidad exigida por quienes aportan el capital.' },
    { type: 'tf', q: 'El VAN es aditivo: el VAN de dos proyectos independientes es la suma de sus VAN.', answer: true,
      explain: 'Esta propiedad permite valorar carteras de proyectos y es una de las grandes ventajas del VAN frente a la TIR.' },
    { type: 'order', q: 'Ordena los pasos para evaluar un proyecto con el VAN.',
      items: ['Estimar los flujos de caja incrementales', 'Determinar el coste del capital según el riesgo del proyecto', 'Descontar los flujos y sumar', 'Restar la inversión inicial', 'Analizar la sensibilidad a las hipótesis clave'],
      explain: 'El cálculo es mecánico; el valor está en estimar bien los flujos, elegir una tasa coherente con el riesgo y estresar las hipótesis.' },
    { type: 'open', q: 'En el caso de Lácteos del Norte, ¿qué tres hipótesis del plan pondrías a prueba y cómo?',
      guide: 'cuota de mercado y tamaño del segmento, precio y margen frente a competidores, canibalización, inversión en circulante y marketing, y escenarios pesimista/base/optimista.' }
  ],
  resumen: [
    'VAN = valor actual de los flujos menos la inversión; acepta si VAN > 0.',
    'Sumar flujos sin descontarlos engaña: un proyecto con flujos totales mayores que la inversión puede destruir valor.',
    'El VAN es aditivo e incorpora tiempo y riesgo, pero depende de la calidad de las hipótesis.'
  ]
},

/* ---------- 5 ---------- */
{
  minutes: 14,
  concept: `
<p>La <strong>tasa interna de rentabilidad</strong> (TIR) es el tipo de descuento que hace el VAN igual a cero. Es muy popular porque se expresa como un porcentaje fácil de comparar con el coste del capital.</p>
<div class="formula">0 = −I<sub>0</sub> + Σ FC<sub>t</sub> / (1 + TIR)<sup>t</sup></div>
<p>Si inviertes 1.000 y recibes 1.210 dentro de dos años, la TIR es del 10 % (1,10² = 1,21). Si inviertes 100 y recibes 60 en cada uno de los dos años siguientes, la TIR es del 13,07 %. <strong>Regla:</strong> acepta si TIR &gt; coste del capital.</p>
<h3>Las trampas de la TIR</h3>
<ul>
<li><strong>Proyectos mutuamente excluyentes:</strong> la TIR ignora la escala. El proyecto A (−100; +150 en un año) tiene una TIR del 50 % y un VAN al 10 % de 36,4. El proyecto B (−1.000; +1.300) tiene una TIR del 30 % pero un VAN de 181,8. Si solo puedes hacer uno, elige B: crea cinco veces más valor.</li>
<li><strong>Flujos no convencionales:</strong> si los signos cambian más de una vez (por ejemplo, costes de desmantelamiento al final), puede haber varias TIR o ninguna.</li>
<li><strong>Hipótesis de reinversión:</strong> la TIR asume implícitamente que los flujos intermedios se reinvierten a la propia TIR, algo poco realista si es muy alta. La <strong>TIR modificada</strong> (TIRM) corrige este problema reinvirtiendo al coste del capital.</li>
<li><strong>Calendario:</strong> la TIR premia recuperar pronto, aunque se cree menos valor total.</li>
</ul>
<div class="example">Los fondos de capital riesgo reportan su rendimiento con la TIR. Muchos usan líneas de crédito de suscripción para retrasar las aportaciones de los inversores: el dinero sale más tarde, la TIR mejora, pero el múltiplo sobre el capital invertido (MOIC) apenas cambia. Por eso los inversores institucionales exigen ver ambos indicadores.</div>
<div class="key">Usa la TIR como lenguaje para comunicar, pero decide con el VAN, sobre todo al elegir entre alternativas excluyentes.</div>`,
  caso: {
    titulo: 'Hoteles Costa: reformar o construir',
    situacion: `<p>Tienes un solar junto a tu hotel. Opción A: reformar el hotel actual (8 millones, TIR del 24 %). Opción B: construir un nuevo resort en el solar (40 millones, TIR del 15 %). Tu coste de capital es del 9 %. Solo puedes acometer una de las dos por limitaciones de licencia y de equipo directivo.</p>`,
    dilema: `<p>El consejo, entusiasmado con el 24 %, se inclina por la reforma. El VAN de A es de 6 millones y el de B, de 14 millones, pero B es más arriesgado y tarda más en madurar.</p>`,
    pregunta: '¿Qué recomendarías tú como director general y cómo explicarías al consejo la diferencia entre TIR y VAN?'
  },
  ex: [
    { type: 'num', q: 'Inviertes 1.000 hoy y recibes 1.210 dentro de 2 años. ¿Cuál es la TIR (en %)?', answer: 10, tol: 0.05, unit: '%',
      explain: '1.000 × (1 + TIR)² = 1.210 → (1 + TIR) = √1,21 = 1,10 → TIR = 10 %.' },
    { type: 'num', q: 'Inviertes 100 y recibes 60 al final de cada uno de los dos años siguientes. ¿Cuál es la TIR (en %)?', answer: 13.07, tol: 0.1, unit: '%',
      explain: 'Resolviendo 100 = 60/(1 + r) + 60/(1 + r)² se obtiene r ≈ 13,07 %.' },
    { type: 'mcq', q: 'Proyectos excluyentes: A (−100; +150 en el año 1; TIR 50 %) y B (−1.000; +1.300; TIR 30 %). Coste del capital 10 %. ¿Cuál eliges?',
      options: ['A, porque su TIR es mayor', 'B, porque su VAN (181,8) es mucho mayor que el de A (36,4)', 'Ninguno', 'Da igual, ambos tienen TIR > 10 %'],
      answer: 1,
      explain: 'Ante proyectos excluyentes, manda el VAN. La TIR no considera la escala del valor creado.' },
    { type: 'tf', q: 'Un proyecto cuyos flujos cambian de signo varias veces puede tener más de una TIR.', answer: true,
      explain: 'Es el caso, por ejemplo, de una mina con un gran coste de cierre al final. En esos casos la TIR no es un criterio fiable.' },
    { type: 'mcq', q: '¿Qué supuesto implícito critica la TIR modificada (TIRM)?',
      options: ['Que el coste del capital es constante', 'Que los flujos intermedios se reinvierten a la propia TIR', 'Que no hay impuestos', 'Que el proyecto dura para siempre'],
      answer: 1,
      explain: 'La TIRM reinvierte los flujos intermedios al coste del capital, lo que da una medida más realista para proyectos con TIR muy elevadas.' },
    { type: 'match', q: 'Empareja cada indicador con su principal debilidad.',
      pairs: [['TIR', 'Ignora la escala del proyecto'], ['Payback', 'Ignora los flujos posteriores a la recuperación'], ['Beneficio contable', 'No considera el valor temporal ni la caja'], ['VAN', 'Depende de la tasa y las hipótesis elegidas']],
      explain: 'Ningún indicador es perfecto, pero el VAN tiene la debilidad más manejable: sus hipótesis pueden explicitarse y estresarse.' },
    { type: 'open', q: 'Redacta en cinco líneas cómo explicarías al consejo de Hoteles Costa por qué la opción con menor TIR podría ser la mejor.',
      guide: 'diferencia entre porcentaje y valor absoluto, escala, VAN como riqueza creada, ajuste por riesgo (quizás una tasa mayor para B) y análisis de escenarios.' }
  ],
  resumen: [
    'La TIR es el tipo que anula el VAN; acepta si supera el coste del capital.',
    'Ante proyectos excluyentes, flujos no convencionales o TIR muy altas, decide con el VAN.',
    'En capital riesgo, mira la TIR junto con el múltiplo del capital (MOIC).'
  ]
},

/* ---------- 6 ---------- */
{
  minutes: 13,
  concept: `
<p>Además del VAN y la TIR, las empresas usan criterios complementarios. Una conocida encuesta de Graham y Harvey (2001) a directores financieros estadounidenses mostró que en torno al 75 % usaba siempre o casi siempre el VAN y la TIR, pero más de la mitad utilizaba también el <strong>plazo de recuperación</strong>.</p>
<h3>Plazo de recuperación (payback)</h3>
<p>Tiempo necesario para recuperar la inversión. Con una inversión de 1.000 y flujos de 300, 400 y 500, tras dos años se han recuperado 700; faltan 300 de los 500 del tercer año: payback = 2 + 300/500 = <strong>2,6 años</strong>.</p>
<ul>
<li><strong>Ventajas:</strong> simple, intuitivo, aproxima el riesgo y la liquidez.</li>
<li><strong>Limitaciones:</strong> ignora el valor temporal (salvo en su versión descontada) y todo lo que ocurre después de la recuperación. Penaliza los proyectos de largo plazo, como la I+D.</li>
</ul>
<h3>Índice de rentabilidad</h3>
<div class="formula">IR = Valor actual de los flujos futuros / Inversión inicial</div>
<p>Un IR de 1,2 significa que cada euro invertido genera 1,2 € de valor actual. Es útil cuando el capital es escaso.</p>
<h3>Racionamiento de capital</h3>
<p>Con un presupuesto limitado, el objetivo es <strong>maximizar el VAN total</strong> dentro del presupuesto. Con presupuesto de 1.000 y tres proyectos: A (inversión 600, VAN 180), B (400, VAN 100) y C (1.000, VAN 250), la mejor combinación es A + B (VAN 280), aunque C sea el proyecto con mayor VAN individual. El índice de rentabilidad ayuda a ordenar, pero con proyectos indivisibles hay que comparar combinaciones.</p>
<div class="example">Muchas startups y empresas en crisis priorizan el payback porque su restricción real es la caja: sobrevivir hasta la siguiente ronda importa más que el VAN teórico. En cambio, las farmacéuticas evalúan proyectos de I+D a diez o quince años, donde el payback sería un criterio absurdo.</div>
<div class="key">El racionamiento de capital suele ser autoimpuesto (límites de deuda, de equipo directivo, de capacidad de ejecución). Pregúntate si la restricción es real o si estás dejando pasar proyectos que crean valor.</div>`,
  caso: {
    titulo: 'El presupuesto de inversiones 2027',
    situacion: `<p>El comité de inversiones tiene un presupuesto de 30 millones. Las divisiones presentan proyectos por 55 millones, todos con VAN positivo. La división industrial exige que solo se aprueben proyectos con payback inferior a 3 años, lo que excluiría un proyecto de digitalización de 12 millones con el mayor VAN de todos.</p>`,
    dilema: `<p>Puedes aplicar la regla del payback, ordenar por índice de rentabilidad, buscar financiación adicional o replantear el presupuesto. Cada director de división defiende sus proyectos con vehemencia.</p>`,
    pregunta: '¿Qué criterio y qué proceso de decisión propondrías tú como director general?'
  },
  ex: [
    { type: 'num', q: 'Inversión de 1.000; flujos de 300, 400 y 500 en los años 1, 2 y 3. ¿Cuál es el plazo de recuperación simple (en años)?', answer: 2.6, tol: 0.02, unit: 'años',
      explain: 'Tras 2 años se recuperan 700; faltan 300, que se cubren con 300/500 = 0,6 del tercer año. Payback = 2,6 años.' },
    { type: 'num', q: 'Un proyecto exige 500 de inversión y el valor actual de sus flujos es 650. ¿Cuál es su índice de rentabilidad?', answer: 1.3, tol: 0.01,
      explain: 'IR = 650 / 500 = 1,3. Su VAN es 150.' },
    { type: 'mcq', q: 'Presupuesto de 1.000. Proyectos indivisibles: A (inversión 600, VAN 180), B (400, VAN 100), C (1.000, VAN 250). ¿Qué eliges?',
      options: ['Solo C, el de mayor VAN', 'A + B, con VAN total de 280', 'Solo A, el de mayor índice de rentabilidad', 'Ninguno'],
      answer: 1,
      explain: 'Con racionamiento, se maximiza el VAN total dentro del presupuesto: A + B = 280 > 250.' },
    { type: 'tf', q: 'El plazo de recuperación ignora los flujos que se producen después de recuperar la inversión.', answer: true,
      explain: 'Por eso puede rechazar proyectos muy valiosos a largo plazo y aceptar otros que recuperan rápido pero crean poco valor.' },
    { type: 'match', q: 'Empareja cada criterio con la situación en que resulta más útil.',
      pairs: [['VAN', 'Decisión general de inversión'], ['Índice de rentabilidad', 'Ordenar proyectos con capital escaso'], ['Payback', 'Empresa con fuerte restricción de liquidez'], ['TIR', 'Comunicar la rentabilidad en porcentaje']],
      explain: 'Los criterios son complementarios, pero el VAN debe ser el criterio de referencia.' },
    { type: 'open', q: 'Diseña las reglas del comité de inversiones de tu empresa: qué criterios usaríais, qué información exigiríais y cómo evitaríais que gane el director de división más persuasivo.',
      guide: 'VAN como criterio principal, tasas ajustadas al riesgo, plantillas homogéneas, revisión independiente de hipótesis, análisis de escenarios y revisiones posteriores (post-auditorías) de los proyectos aprobados.' }
  ],
  resumen: [
    'El payback es simple y aproxima riesgo y liquidez, pero ignora el valor temporal y los flujos posteriores.',
    'El índice de rentabilidad (VA/inversión) ayuda a priorizar cuando el capital es escaso.',
    'Con racionamiento, maximiza el VAN total del conjunto de proyectos, no el VAN individual.'
  ]
},

/* ---------- 7 ---------- */
{
  minutes: 14,
  concept: `
<p>Un VAN es tan bueno como los flujos que descuenta. La regla de oro: solo cuentan los <strong>flujos de caja incrementales</strong>, es decir, la diferencia entre la empresa <em>con</em> el proyecto y <em>sin</em> él.</p>
<h3>Qué incluir y qué no</h3>
<ul>
<li><strong>Costes hundidos:</strong> los ya incurridos e irrecuperables (estudios de mercado pagados, I+D pasada) <strong>no</strong> se incluyen.</li>
<li><strong>Costes de oportunidad:</strong> si el proyecto usa un terreno propio que podría venderse, su valor de venta <strong>sí</strong> se incluye.</li>
<li><strong>Canibalización:</strong> las ventas que el nuevo producto quita a los existentes <strong>sí</strong> se restan.</li>
<li><strong>Inversión en circulante (NOF):</strong> se incluye como salida al inicio y se recupera al final.</li>
<li><strong>Costes generales asignados:</strong> solo cuentan si aumentan realmente por el proyecto.</li>
<li><strong>Costes financieros:</strong> <strong>no</strong> se restan de los flujos; la financiación se recoge en la tasa de descuento (WACC). Restarlos sería contarlos dos veces.</li>
<li><strong>Impuestos:</strong> sí, incluido el <strong>escudo fiscal de la amortización</strong>.</li>
</ul>
<div class="formula">Flujo operativo = (Ingresos − Costes) × (1 − t) + t × Amortización</div>
<p>Con ingresos de 500, costes de 300, amortización de 100 y un tipo impositivo del 25 %: (500 − 300) × 0,75 + 0,25 × 100 = 150 + 25 = <strong>175</strong>.</p>
<div class="example">El Concorde se convirtió en el ejemplo clásico de la <em>falacia del coste hundido</em>: los gobiernos británico y francés siguieron financiando el programa en parte porque ya se había invertido demasiado como para abandonarlo. En psicología económica, el sesgo se conoce incluso como “efecto Concorde”. La decisión racional debe mirar solo los flujos futuros.</div>
<div class="key">Cuando un director dice “ya hemos invertido demasiado para parar”, está razonando con costes hundidos. La pregunta correcta es: “desde hoy, ¿los flujos futuros justifican la inversión pendiente?”.</div>`,
  caso: {
    titulo: 'El software que nunca termina',
    situacion: `<p>Hace tres años se lanzó un proyecto de ERP propio. Se han gastado 18 millones y el equipo pide 9 millones más para terminarlo. Una solución de mercado costaría 6 millones de implantación, con licencias anuales de 1 millón, y estaría lista en un año.</p>`,
    dilema: `<p>El director de sistemas, que lideró el proyecto, argumenta que abandonarlo sería “tirar 18 millones”. El consejo teme el impacto reputacional de reconocer el fracaso.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Qué flujos son relevantes para decidir?'
  },
  ex: [
    { type: 'num', q: 'Ingresos 500, costes operativos 300, amortización 100, impuesto 25 %. ¿Cuál es el flujo de caja operativo del proyecto?', answer: 175, tol: 0,
      explain: '(500 − 300) × 0,75 + 0,25 × 100 = 150 + 25 = 175. La amortización no es salida de caja, pero reduce impuestos.' },
    { type: 'match', q: 'Indica cómo tratar cada partida al evaluar un proyecto.',
      pairs: [['Estudio de mercado ya pagado', 'Ignorar: es un coste hundido'], ['Terreno propio que podría venderse', 'Incluir su valor como coste de oportunidad'], ['Aumento de existencias por el proyecto', 'Incluir como inversión en NOF'], ['Intereses del préstamo que lo financia', 'Excluir: se recogen en la tasa de descuento']],
      explain: 'Solo cuentan los flujos incrementales de caja, y la financiación se refleja en el WACC.' },
    { type: 'mcq', q: 'Un nuevo modelo de coche quitará 2.000 ventas anuales a un modelo existente de la empresa. ¿Qué haces al evaluarlo?',
      options: ['Ignorarlo, porque son ventas de otro producto', 'Restar el margen perdido de esas ventas canibalizadas', 'Sumarlo como sinergia', 'Restarlo solo si el modelo antiguo es rentable en libros'],
      answer: 1,
      explain: 'La canibalización es un efecto incremental negativo: con el proyecto, la empresa deja de ganar ese margen. (Salvo que, sin el proyecto, esas ventas se fueran a perder igualmente frente a la competencia.)' },
    { type: 'tf', q: 'Los costes hundidos deben incluirse en la evaluación de un proyecto porque reflejan su coste total real.', answer: false,
      explain: 'Son irrecuperables decidas lo que decidas. Incluirlos distorsiona la decisión, como en el “efecto Concorde”.' },
    { type: 'num', q: 'Un proyecto aumentará las ventas en 400 y la empresa necesita NOF equivalentes al 15 % de las ventas. ¿Qué inversión en circulante requiere?', answer: 60, tol: 0,
      explain: '15 % × 400 = 60, que se invierten al inicio y, normalmente, se recuperan al final del proyecto.' },
    { type: 'open', q: 'Recuerda un proyecto en tu experiencia que continuó “porque ya se había invertido mucho”. ¿Cómo debería haberse planteado la decisión?',
      guide: 'separar costes hundidos de flujos futuros, comparar con la mejor alternativa, establecer puntos de revisión y criterios de abandono por adelantado, y crear una cultura donde parar a tiempo no se castigue.' }
  ],
  resumen: [
    'Solo cuentan los flujos incrementales: con el proyecto frente a sin él.',
    'Ignora los costes hundidos; incluye costes de oportunidad, canibalización, circulante e impuestos.',
    'No restes los intereses: la financiación va en la tasa de descuento.'
  ]
},

/* ---------- 8 ---------- */
{
  minutes: 14,
  concept: `
<p>En finanzas, <strong>riesgo</strong> es la variabilidad de los resultados posibles respecto a lo esperado. Se mide habitualmente con la desviación típica (volatilidad) de la rentabilidad.</p>
<h3>Rentabilidad esperada</h3>
<p>Si una inversión puede rendir un 30 % (probabilidad 25 %), un 10 % (50 %) o un −10 % (25 %), su rentabilidad esperada es 0,25 × 30 + 0,5 × 10 + 0,25 × (−10) = <strong>10 %</strong>.</p>
<h3>Diversificación</h3>
<p>La rentabilidad esperada de una cartera es la media ponderada de sus activos (60 % en un activo del 12 % y 40 % en otro del 6 % dan un 9,6 %). Pero el riesgo de la cartera es <strong>menor</strong> que la media ponderada de los riesgos, salvo que la correlación sea perfecta:</p>
<div class="formula">σ<sub>p</sub>² = w<sub>A</sub>²σ<sub>A</sub>² + w<sub>B</sub>²σ<sub>B</sub>² + 2w<sub>A</sub>w<sub>B</sub>ρσ<sub>A</sub>σ<sub>B</sub></div>
<p>Con dos activos de volatilidad 20 % y 10 %, al 50 % cada uno y correlación cero, la volatilidad de la cartera es √(0,25×0,04 + 0,25×0,01) ≈ <strong>11,18 %</strong>, frente al 15 % de la media simple. Esta es la intuición de Harry Markowitz (Nobel 1990): la diversificación es lo más parecido a una comida gratis en finanzas.</p>
<h3>Riesgo sistemático y específico</h3>
<ul>
<li><strong>Riesgo específico (diversificable):</strong> propio de una empresa (una huelga, un juicio, el éxito de un producto). Desaparece en una cartera amplia.</li>
<li><strong>Riesgo sistemático (de mercado):</strong> afecta a todas las empresas (recesiones, tipos de interés, inflación). No se puede diversificar.</li>
</ul>
<p>Como los inversores pueden diversificar, el mercado solo remunera el <strong>riesgo sistemático</strong>. Esta idea es la base del CAPM.</p>
<div class="example">Cuando Enron quebró en 2001, muchos de sus empleados tenían buena parte de sus planes de pensiones (401k) invertidos en acciones de la propia empresa. Perdieron a la vez su empleo y sus ahorros: el ejemplo más dramático de falta de diversificación.</div>
<div class="key">Para el directivo hay una lección doble: los accionistas diversificados no pagan por reducir el riesgo específico (diversificar la empresa no crea valor por sí mismo), pero los empleados y directivos, que no pueden diversificar su capital humano, sí lo sufren.</div>`,
  caso: {
    titulo: 'La tesorería de la fundación',
    situacion: `<p>Presides el patronato de la fundación de tu empresa, con 50 millones invertidos casi en su totalidad en acciones de la propia compañía, donadas por el fundador. Los dividendos financian programas de becas. El fundador, aún vivo, considera que vender sería una traición.</p>`,
    dilema: `<p>Una caída fuerte de la cotización pondría en riesgo los programas justo cuando la empresa estuviera en dificultades. Diversificar reduciría el riesgo, pero podría dañar la relación con el fundador y enviar una mala señal al mercado.</p>`,
    pregunta: '¿Qué harías tú como presidente del patronato? ¿Cómo lo plantearías al fundador?'
  },
  ex: [
    { type: 'num', q: 'Escenarios: +30 % (prob. 25 %), +10 % (prob. 50 %), −10 % (prob. 25 %). ¿Cuál es la rentabilidad esperada (en %)?', answer: 10, tol: 0.05, unit: '%',
      explain: '0,25 × 30 + 0,5 × 10 + 0,25 × (−10) = 7,5 + 5 − 2,5 = 10 %.' },
    { type: 'num', q: 'Cartera: 60 % en un activo con rentabilidad esperada del 12 % y 40 % en otro del 6 %. ¿Rentabilidad esperada de la cartera (en %)?', answer: 9.6, tol: 0.05, unit: '%',
      explain: '0,6 × 12 + 0,4 × 6 = 7,2 + 2,4 = 9,6 %.' },
    { type: 'num', q: 'Dos activos con volatilidades del 20 % y 10 %, invertidos al 50 % cada uno, con correlación cero. ¿Volatilidad de la cartera (en %)?', answer: 11.18, tol: 0.1, unit: '%',
      explain: '√(0,5²×0,2² + 0,5²×0,1²) = √(0,01 + 0,0025) = √0,0125 = 11,18 %. Menor que la media simple (15 %).' },
    { type: 'mcq', q: '¿Qué tipo de riesgo elimina la diversificación?',
      options: ['El riesgo sistemático o de mercado', 'El riesgo específico de cada empresa', 'Todo el riesgo', 'Ninguno'],
      answer: 1,
      explain: 'El riesgo específico se compensa entre activos. El sistemático (recesiones, tipos, inflación) permanece.' },
    { type: 'tf', q: 'Los mercados remuneran con mayor rentabilidad esperada el riesgo específico de una empresa.', answer: false,
      explain: 'Como puede eliminarse diversificando, el mercado no paga una prima por él. Solo se remunera el riesgo sistemático.' },
    { type: 'open', q: 'Si los accionistas diversificados no valoran que la empresa reduzca su riesgo específico, ¿tiene sentido que una empresa gestione riesgos (coberturas, seguros, diversificación de negocios)? Argumenta.',
      guide: 'sí cuando reduce costes de dificultades financieras, protege la capacidad de invertir, estabiliza la plantilla y proveedores o aprovecha ventajas fiscales; no cuando solo busca suavizar resultados a coste elevado o justifica conglomerados.' }
  ],
  resumen: [
    'El riesgo es la variabilidad de los resultados; la rentabilidad de una cartera es la media ponderada, pero su riesgo es menor.',
    'La diversificación elimina el riesgo específico; el sistemático permanece.',
    'El mercado solo remunera el riesgo sistemático, base del CAPM.'
  ]
},

/* ---------- 9 ---------- */
{
  minutes: 14,
  concept: `
<p>¿Qué rentabilidad exigen los accionistas? El <strong>modelo de valoración de activos de capital</strong> (CAPM), desarrollado por Sharpe, Lintner y Mossin en los años sesenta, responde:</p>
<div class="formula">K<sub>e</sub> = R<sub>f</sub> + β × (R<sub>m</sub> − R<sub>f</sub>)</div>
<ul>
<li><strong>R<sub>f</sub>:</strong> tasa libre de riesgo, normalmente la rentabilidad del bono del Estado a 10 años en la moneda de los flujos.</li>
<li><strong>β (beta):</strong> sensibilidad de la acción a los movimientos del mercado. β = 1 se mueve como el mercado; β = 1,5 amplifica sus movimientos un 50 %; β = 0,6 los amortigua.</li>
<li><strong>Prima de riesgo de mercado (R<sub>m</sub> − R<sub>f</sub>):</strong> rentabilidad adicional exigida por invertir en acciones. Las encuestas que Pablo Fernández (IESE) publica cada año entre analistas y académicos sitúan la prima utilizada en España y EE. UU. habitualmente en torno al 5-6,5 %.</li>
</ul>
<p>Con R<sub>f</sub> = 3 %, β = 1,2 y prima del 5,5 %: K<sub>e</sub> = 3 + 1,2 × 5,5 = <strong>9,6 %</strong>.</p>
<h3>Beta apalancada y desapalancada</h3>
<p>La beta observada refleja el riesgo del negocio <em>y</em> el riesgo financiero. Para comparar empresas con distinta deuda se usa la fórmula de Hamada:</p>
<div class="formula">β<sub>L</sub> = β<sub>U</sub> × [1 + (1 − t) × D/E]</div>
<p>Con una beta del negocio (desapalancada) de 0,8, D/E = 0,5 y t = 25 %: β<sub>L</sub> = 0,8 × 1,375 = <strong>1,1</strong>.</p>
<div class="example">Las eléctricas reguladas como Iberdrola o Red Eléctrica suelen tener betas inferiores a 1, porque su demanda y sus ingresos dependen poco del ciclo. Las tecnológicas de crecimiento, los bancos y las empresas de bienes de lujo suelen tener betas superiores. Una beta alta implica un mayor coste del capital y, por tanto, menor valor para los mismos flujos.</div>
<div class="key">El CAPM es criticado (betas inestables, primas discutibles), pero sigue siendo el estándar de la práctica. Su mayor valor directivo: obliga a usar una tasa de descuento acorde con el riesgo de cada negocio.</div>`,
  caso: {
    titulo: 'La tasa del 15 % para todo',
    situacion: `<p>En tu grupo industrial se usa desde hace veinte años una tasa de descuento única del 15 % para todos los proyectos, “por prudencia”. El grupo tiene una división de distribución eléctrica regulada (beta desapalancada 0,4) y otra de electrónica de consumo (beta desapalancada 1,3).</p>`,
    dilema: `<p>Con el 15 %, casi ningún proyecto de distribución eléctrica se aprueba, mientras que los de electrónica, con riesgos enormes, pasan el filtro con hipótesis optimistas. Cambiar la tasa supone reconocer que se han tomado malas decisiones durante años.</p>`,
    pregunta: '¿Qué harías tú como director general con la política de tasas de descuento?'
  },
  ex: [
    { type: 'num', q: 'Tasa libre de riesgo 3 %, beta 1,2, prima de riesgo de mercado 5,5 %. ¿Coste de los recursos propios (en %)?', answer: 9.6, tol: 0.05, unit: '%',
      explain: 'Ke = 3 + 1,2 × 5,5 = 3 + 6,6 = 9,6 %.' },
    { type: 'num', q: 'Beta desapalancada 0,8; D/E = 0,5; tipo impositivo 25 %. ¿Cuál es la beta apalancada?', answer: 1.1, tol: 0.01,
      explain: 'βL = 0,8 × [1 + 0,75 × 0,5] = 0,8 × 1,375 = 1,1.' },
    { type: 'mcq', q: 'Una acción tiene beta 1,5. Si el mercado sube un 10 %, ¿qué cabe esperar en promedio?',
      options: ['Que suba un 10 %', 'Que suba en torno a un 15 %', 'Que baje un 15 %', 'Que suba un 1,5 %'],
      answer: 1,
      explain: 'La beta mide la sensibilidad media al mercado: 1,5 × 10 % = 15 %. También amplifica las caídas.' },
    { type: 'tf', q: 'La beta mide el riesgo total de una acción, incluido el específico.', answer: false,
      explain: 'La beta mide solo el riesgo sistemático (la covariación con el mercado). El riesgo total incluye también el específico, que no se remunera.' },
    { type: 'match', q: 'Empareja cada componente del CAPM con su referencia habitual.',
      pairs: [['Tasa libre de riesgo', 'Bono del Estado a 10 años'], ['Beta', 'Sensibilidad de la acción al mercado'], ['Prima de riesgo de mercado', 'Rentabilidad adicional exigida a la renta variable'], ['Beta desapalancada', 'Riesgo del negocio sin efecto de la deuda']],
      explain: 'Combinando estos elementos se obtiene la rentabilidad exigida por el accionista.' },
    { type: 'mcq', q: 'En el caso del grupo industrial, ¿cuál es el principal error de usar una tasa única del 15 %?',
      options: ['Ninguno, la prudencia siempre es buena', 'Rechaza proyectos de bajo riesgo que crean valor y favorece proyectos arriesgados', 'Es demasiado baja para todos los proyectos', 'Solo afecta a la contabilidad'],
      answer: 1,
      explain: 'Una tasa única penaliza los negocios de bajo riesgo y subsidia los de alto riesgo, desplazando el capital hacia donde menos conviene.' },
    { type: 'open', q: '¿Cómo implantarías tasas de descuento por división sin que cada director de división “negocie” su propia tasa a la baja?',
      guide: 'metodología centralizada y transparente, betas de comparables cotizados por sector, revisión anual por finanzas corporativas, aprobación del comité y coherencia con la estructura de capital objetivo.' }
  ],
  resumen: [
    'CAPM: Ke = Rf + β × prima de riesgo de mercado.',
    'La beta mide el riesgo sistemático; se desapalanca y reapalanca para comparar empresas con distinta deuda.',
    'Cada negocio debe evaluarse con una tasa acorde a su riesgo, no con una tasa única.'
  ]
},

/* ---------- 10 ---------- */
{
  minutes: 14,
  concept: `
<p>¿Importa cómo se financia una empresa? Franco Modigliani y Merton Miller (ambos premios Nobel) demostraron en 1958 que, en un mercado perfecto, <strong>no</strong>: el valor depende de los activos y sus flujos, no de cómo se reparta el pastel entre deuda y capital.</p>
<h3>Modigliani-Miller</h3>
<ul>
<li><strong>Sin impuestos:</strong> V<sub>L</sub> = V<sub>U</sub>. La deuda es más barata, pero al aumentarla el capital se vuelve más arriesgado y caro, y ambos efectos se compensan.</li>
<li><strong>Con impuestos (1963):</strong> los intereses son deducibles, lo que genera un <strong>escudo fiscal</strong>.</li>
</ul>
<div class="formula">V<sub>L</sub> = V<sub>U</sub> + t × D (si la deuda es permanente)</div>
<p>Con V<sub>U</sub> = 1.000, deuda de 400 y t = 25 %, V<sub>L</sub> = 1.100. (En España, la deducibilidad de los gastos financieros netos está limitada, con carácter general, al 30 % del beneficio operativo fiscal, lo que reduce este efecto.)</p>
<h3>Teorías de la estructura de capital</h3>
<ul>
<li><strong>Teoría del equilibrio (trade-off):</strong> la deuda aporta escudo fiscal pero aumenta los costes de dificultades financieras (quiebra, pérdida de clientes y talento, inversiones abandonadas). Existe una estructura óptima.</li>
<li><strong>Teoría de la jerarquía (pecking order, Myers y Majluf 1984):</strong> por asimetrías de información, las empresas prefieren financiarse primero con fondos internos, después con deuda y, en último lugar, con ampliaciones de capital, porque emitir acciones se interpreta como señal de que la dirección las considera sobrevaloradas.</li>
<li><strong>Disciplina de la deuda (Jensen):</strong> la deuda obliga a la dirección a pagar caja y reduce el despilfarro del flujo de caja libre.</li>
</ul>
<div class="example">En 2013 Apple, con más de 100.000 millones de dólares en caja, emitió 17.000 millones en bonos, entonces la mayor emisión corporativa de la historia. ¿Por qué endeudarse con tanta caja? Gran parte estaba fuera de EE. UU. y repatriarla tributaba; la deuda, barata y deducible, permitía financiar dividendos y recompras de forma más eficiente.</div>
<div class="key">La pregunta directiva no es “¿cuánta deuda podemos conseguir?”, sino “¿cuánta deuda podemos soportar en el peor escenario razonable sin comprometer la estrategia?”.</div>`,
  caso: {
    titulo: 'Recapitalización en Grupo Alimentario Rioja',
    situacion: `<p>Una empresa familiar de alimentación, sin deuda y con flujos muy estables, recibe la propuesta de un banco: endeudarse hasta 2,5 veces EBITDA para pagar un dividendo extraordinario a la familia, aprovechando el escudo fiscal.</p>`,
    dilema: `<p>La segunda generación quiere liquidez; la tercera, que trabaja en la empresa, teme perder flexibilidad para invertir en una planta nueva y en adquisiciones. El sector está consolidándose rápidamente.</p>`,
    pregunta: '¿Qué estructura de capital recomendarías tú como director general y por qué?'
  },
  ex: [
    { type: 'num', q: 'Valor de la empresa sin deuda 1.000; deuda permanente 400; tipo impositivo 25 %. Según MM con impuestos, ¿cuál es el valor de la empresa apalancada?', answer: 1100, tol: 0,
      explain: 'VL = VU + t × D = 1.000 + 0,25 × 400 = 1.100.' },
    { type: 'tf', q: 'Según Modigliani-Miller sin impuestos, en un mercado perfecto la estructura de capital no afecta al valor de la empresa.', answer: true,
      explain: 'El valor depende solo de los flujos de los activos. Las imperfecciones (impuestos, quiebra, información asimétrica) son las que hacen relevante la estructura de capital.' },
    { type: 'order', q: 'Ordena las fuentes de financiación según la teoría de la jerarquía (pecking order), de la preferida a la menos preferida.',
      items: ['Fondos generados internamente', 'Deuda', 'Ampliación de capital'],
      explain: 'Por las asimetrías de información, emitir acciones envía una señal negativa; se recurre a ella en último lugar.' },
    { type: 'mcq', q: 'Según la teoría del equilibrio (trade-off), la estructura de capital óptima se alcanza cuando…',
      options: ['La deuda es cero', 'El beneficio marginal del escudo fiscal se iguala al coste marginal esperado de las dificultades financieras', 'La deuda es máxima', 'El capital iguala a la deuda'],
      answer: 1,
      explain: 'Más deuda aporta ahorro fiscal pero aumenta la probabilidad y el coste de las dificultades financieras. El óptimo equilibra ambos.' },
    { type: 'num', q: 'Una empresa tiene una deuda permanente de 400 al 5 % y un tipo impositivo del 25 %. Si el escudo fiscal se descuenta al coste de la deuda, ¿cuál es su valor actual?', answer: 100, tol: 0,
      explain: 'Ahorro anual = 400 × 5 % × 25 % = 5. Valor de la perpetuidad = 5 / 0,05 = 100 = t × D.' },
    { type: 'mcq', q: '¿Por qué una empresa con flujos muy estables puede soportar más deuda?',
      options: ['Porque paga menos impuestos', 'Porque la probabilidad de no poder atender la deuda es menor', 'Porque su beta es mayor', 'Porque MM no se aplica a ella'],
      answer: 1,
      explain: 'Flujos estables reducen el riesgo de dificultades financieras, lo que desplaza el óptimo hacia más deuda.' },
    { type: 'open', q: 'Para Grupo Alimentario Rioja, ¿qué nivel de deuda propondrías y qué condiciones (covenants, plazos, usos) exigirías? Considera también la dimensión familiar.',
      guide: 'escenario de estrés, capacidad de inversión futura, flexibilidad para adquisiciones, equilibrio entre generaciones, alternativas como un dividendo más moderado o recompra parcial, y gobierno familiar.' }
  ],
  resumen: [
    'Sin imperfecciones, la estructura de capital es irrelevante (MM); con impuestos, la deuda aporta un escudo fiscal (t × D).',
    'La teoría del equilibrio balancea escudo fiscal y costes de dificultades financieras; la jerarquía explica la preferencia por la financiación interna.',
    'La deuda adecuada es la que la empresa soporta en el peor escenario razonable sin comprometer su estrategia.'
  ]
},

/* ---------- 11 ---------- */
{
  minutes: 14,
  concept: `
<p>El <strong>coste medio ponderado del capital</strong> (WACC) es la rentabilidad mínima que debe obtener la empresa para remunerar a todos sus financiadores. Es la tasa de descuento de los flujos de caja libres de la empresa.</p>
<div class="formula">WACC = E/(D+E) × K<sub>e</sub> + D/(D+E) × K<sub>d</sub> × (1 − t)</div>
<p>Con capital (E) de 600, deuda (D) de 400, K<sub>e</sub> = 10 %, K<sub>d</sub> = 5 % y t = 25 %: WACC = 0,6 × 10 % + 0,4 × 5 % × 0,75 = 6 % + 1,5 % = <strong>7,5 %</strong>.</p>
<h3>Reglas prácticas</h3>
<ul>
<li>Usa <strong>valores de mercado</strong> (capitalización bursátil, valor de la deuda), no valores contables, y preferiblemente la estructura de capital <strong>objetivo</strong>.</li>
<li>El coste de la deuda es el que pagaría hoy la empresa por endeudarse (no el tipo histórico), y se toma <strong>después de impuestos</strong>.</li>
<li>El WACC refleja el riesgo de los activos <em>actuales</em>. Solo es válido para proyectos de riesgo similar.</li>
</ul>
<h3>El error del WACC único</h3>
<p>Si un conglomerado aplica un único WACC a todas sus divisiones, sobrevalora los proyectos arriesgados (que deberían usar una tasa mayor) e infravalora los seguros. Con el tiempo, el capital fluye hacia las divisiones más arriesgadas y el grupo se vuelve más arriesgado sin haberlo decidido.</p>
<h3>¿Más deuda abarata el WACC?</h3>
<p>La deuda es más barata que el capital, pero al aumentarla sube K<sub>e</sub> (más riesgo para el accionista) y, a partir de cierto nivel, también K<sub>d</sub>. El WACC suele tener forma de U: baja al principio por el escudo fiscal y sube cuando los costes de dificultades financieras pesan más.</p>
<div class="example">En los periodos de tipos de interés cercanos a cero (2015-2021), los WACC estimados por muchas empresas europeas bajaron al 5-7 %, lo que elevó las valoraciones y justificó adquisiciones a múltiplos muy altos. Con la subida de tipos de 2022-2023, el WACC subió uno o dos puntos y muchas de esas valoraciones se corrigieron con fuerza.</div>
<div class="key">El WACC no es un número que se calcula una vez: debe revisarse cuando cambian los tipos, el riesgo del negocio o la estructura de capital, y diferenciarse por división.</div>`,
  caso: {
    titulo: 'Grupo Meridiano: un WACC para dos negocios',
    situacion: `<p>Tu grupo tiene dos divisiones: concesiones de autopistas (ingresos estables, beta desapalancada 0,5) y construcción internacional (muy cíclica, beta desapalancada 1,3). El WACC del grupo, del 8 %, se aplica a todos los proyectos.</p>`,
    dilema: `<p>La división de construcción presenta un megaproyecto en un país emergente con una TIR del 9,5 %. Con el WACC del grupo se aprobaría, pero con un WACC específico de construcción (en torno al 11 %) se rechazaría. El director de construcción tiene gran influencia en el consejo.</p>`,
    pregunta: '¿Qué harías tú como director general con el proyecto y con la política de tasas?'
  },
  ex: [
    { type: 'num', q: 'E = 600, D = 400, Ke = 10 %, Kd = 5 %, t = 25 %. ¿Cuál es el WACC (en %)?', answer: 7.5, tol: 0.02, unit: '%',
      explain: '0,6 × 10 % + 0,4 × 5 % × 0,75 = 6 % + 1,5 % = 7,5 %.' },
    { type: 'num', q: 'Una empresa paga un 6 % por su deuda y su tipo impositivo es el 25 %. ¿Cuál es su coste de la deuda después de impuestos (en %)?', answer: 4.5, tol: 0.02, unit: '%',
      explain: '6 % × (1 − 0,25) = 4,5 %. Los intereses son deducibles (dentro de los límites fiscales).' },
    { type: 'mcq', q: '¿Qué ponderaciones deben usarse para calcular el WACC?',
      options: ['Valores contables de deuda y patrimonio', 'Valores de mercado, preferiblemente según la estructura de capital objetivo', 'Las cifras del primer año de la empresa', 'Siempre 50 % deuda y 50 % capital'],
      answer: 1,
      explain: 'El WACC es el coste de oportunidad actual de los financiadores, por lo que se usan valores de mercado y la estructura que la empresa pretende mantener.' },
    { type: 'tf', q: 'Como la deuda es más barata que el capital, aumentar la deuda siempre reduce el WACC.', answer: false,
      explain: 'Al aumentar la deuda sube el coste del capital propio y, a partir de cierto nivel, el de la deuda. El WACC suele tener forma de U.' },
    { type: 'mcq', q: 'Un conglomerado aplica un único WACC del 8 % a todas sus divisiones. ¿Qué tenderá a ocurrir?',
      options: ['Asignará capital de forma óptima', 'Sobreinvertirá en las divisiones más arriesgadas e infrainvertirá en las más seguras', 'Infrainvertirá en todas', 'No afecta a las decisiones'],
      answer: 1,
      explain: 'Los proyectos arriesgados se descuentan a una tasa demasiado baja y los seguros a una demasiado alta. El grupo deriva hacia más riesgo.' },
    { type: 'open', q: 'En el caso de Grupo Meridiano, redacta la recomendación que llevarías al consejo sobre el megaproyecto y sobre la política de WACC divisional.',
      guide: 'WACC por división basado en betas de comparables, posible prima por riesgo país, análisis del proyecto con escenarios, gobernanza del comité de inversiones y gestión de la influencia política interna.' }
  ],
  resumen: [
    'WACC = E/(D+E)·Ke + D/(D+E)·Kd·(1 − t), con valores de mercado y estructura objetivo.',
    'El WACC solo vale para proyectos de riesgo similar al de la empresa: usa tasas divisionales.',
    'Más deuda no siempre abarata el WACC; los tipos de interés lo mueven y con él, las valoraciones.'
  ]
},

/* ---------- 12 ---------- */
{
  minutes: 15,
  concept: `
<p>El <strong>descuento de flujos de caja</strong> (DCF) es el método de valoración más sólido conceptualmente: el valor de una empresa es el valor actual de los flujos de caja libres que generará, descontados al WACC.</p>
<h3>El flujo de caja libre de la empresa (FCFF)</h3>
<div class="formula">FCFF = EBIT × (1 − t) + Amortizaciones − Capex − Δ NOF</div>
<p>Es la caja que genera el negocio, disponible para <em>todos</em> los financiadores (accionistas y acreedores), antes de pagar intereses. Con EBIT de 200, t = 25 %, amortizaciones de 50, capex de 70 y un aumento de NOF de 10: FCFF = 150 + 50 − 70 − 10 = <strong>120</strong>.</p>
<p>Si se quiere valorar directamente las acciones, se usa el <strong>flujo para el accionista</strong> (FCFE = FCFF − intereses × (1 − t) + nueva deuda neta), descontado al K<sub>e</sub>.</p>
<h3>Proceso de proyección</h3>
<ol>
<li>Entender el negocio y sus motores de valor (volumen, precio, cuota, margen, intensidad de capital).</li>
<li>Proyectar ventas a partir de hipótesis de mercado y posición competitiva.</li>
<li>Proyectar márgenes operativos.</li>
<li>Proyectar inversiones: capex y circulante (coherentes con el crecimiento).</li>
<li>Calcular los FCFF del período explícito (normalmente 5-10 años).</li>
<li>Estimar el valor terminal y descontar todo al WACC.</li>
</ol>
<h3>Coherencia interna</h3>
<p>El error más frecuente es proyectar fuerte crecimiento de ventas sin la inversión necesaria para lograrlo. Una regla útil: crecimiento = tasa de reinversión × ROIC. Si una empresa crece al 8 % con un ROIC del 12 %, debe reinvertir dos tercios de su NOPAT.</p>
<div class="example">Las valoraciones DCF publicadas por bancos de inversión sobre una misma empresa pueden diferir un 30-50 % con información idéntica. La diferencia casi nunca está en la fórmula, sino en tres hipótesis: crecimiento a largo plazo, márgenes sostenibles y WACC. Un consejero no debe discutir la hoja de cálculo, sino esas tres hipótesis.</div>
<div class="key">Un DCF es una herramienta para pensar el negocio: obliga a explicitar qué hay que creerse para justificar un precio.</div>`,
  caso: {
    titulo: 'La compra de Software Ágora',
    situacion: `<p>Estudias adquirir una empresa de software de gestión. El vendedor presenta un DCF con crecimiento de ventas del 25 % anual durante 10 años, margen EBIT del 35 % desde el año 3 y capex mínimo. Su valoración: 600 millones.</p>`,
    dilema: `<p>Tu equipo cree que un 15 % de crecimiento y un 25 % de margen son más realistas, lo que daría unos 320 millones. El vendedor tiene otra oferta y presiona para cerrar en dos semanas.</p>`,
    pregunta: '¿Cómo abordarías tú como director general la negociación y la validación de hipótesis?'
  },
  ex: [
    { type: 'num', q: 'EBIT 200; impuesto 25 %; amortizaciones 50; capex 70; aumento de NOF 10. ¿Cuál es el flujo de caja libre de la empresa (FCFF)?', answer: 120, tol: 0,
      explain: 'FCFF = 200 × 0,75 + 50 − 70 − 10 = 150 + 50 − 80 = 120.' },
    { type: 'order', q: 'Ordena los pasos de una valoración por DCF.',
      items: ['Entender el negocio y sus motores de valor', 'Proyectar ventas', 'Proyectar márgenes operativos', 'Proyectar capex y circulante', 'Calcular los flujos de caja libres', 'Estimar el valor terminal y descontar al WACC'],
      explain: 'La lógica va del negocio a los números: sin entender los motores de valor, la hoja de cálculo es solo aritmética.' },
    { type: 'tf', q: 'El flujo de caja libre de la empresa (FCFF) debe descontarse al coste de los recursos propios (Ke).', answer: false,
      explain: 'El FCFF pertenece a todos los financiadores y se descuenta al WACC. El flujo para el accionista (FCFE) se descuenta al Ke.' },
    { type: 'mcq', q: '¿Por qué no se restan los intereses al calcular el FCFF?',
      options: ['Porque no son relevantes', 'Porque el FCFF es el flujo disponible para todos los financiadores y el coste de la deuda ya está en el WACC', 'Porque no son deducibles', 'Por simplificación contable'],
      answer: 1,
      explain: 'Restarlos y además descontar al WACC contaría dos veces el coste de la financiación.' },
    { type: 'num', q: 'Una empresa tiene un ROIC del 12 % y quiere crecer al 6 % anual de forma sostenida. ¿Qué porcentaje de su NOPAT debe reinvertir?', answer: 50, tol: 0.5, unit: '%',
      explain: 'Crecimiento = tasa de reinversión × ROIC → tasa = 6 % / 12 % = 50 %.' },
    { type: 'match', q: 'Empareja cada flujo con su tasa de descuento y lo que valora.',
      pairs: [['FCFF', 'WACC → valor de la empresa'], ['FCFE', 'Ke → valor de las acciones'], ['Dividendos', 'Ke → valor de las acciones (modelo de dividendos)']],
      explain: 'Cada flujo debe descontarse a la tasa de quienes tienen derecho sobre él.' },
    { type: 'open', q: 'En la compra de Software Ágora, ¿qué tres preguntas harías al vendedor para contrastar su plan de negocio?',
      guide: 'base de clientes y tasa de abandono (churn), coste de adquisición de clientes, capacidad comercial para crecer al 25 %, margen de comparables, inversión necesaria en I+D y coherencia entre crecimiento y reinversión.' }
  ],
  resumen: [
    'FCFF = EBIT·(1 − t) + amortizaciones − capex − ΔNOF, descontado al WACC.',
    'Proyecta a partir de los motores de valor y mantén la coherencia entre crecimiento e inversión (g = reinversión × ROIC).',
    'Las diferencias entre valoraciones están en las hipótesis de crecimiento, márgenes y WACC, no en la fórmula.'
  ]
},

/* ---------- 13 ---------- */
{
  minutes: 15,
  concept: `
<p>Una empresa no deja de existir al final del período de proyección. El <strong>valor terminal</strong> (VT) recoge el valor de todos los flujos posteriores y suele representar entre el 60 % y el 80 % del valor total en un DCF.</p>
<h3>Modelo de crecimiento perpetuo</h3>
<div class="formula">VT<sub>n</sub> = FCFF<sub>n+1</sub> / (WACC − g)</div>
<p>Si el FCFF del año 5 es 100, g = 2 % y WACC = 8 %: VT<sub>5</sub> = 102 / 0,06 = <strong>1.700</strong>. Su valor actual es 1.700 / 1,08<sup>5</sup> ≈ <strong>1.157</strong>.</p>
<p>La tasa g debe ser moderada: a largo plazo, ninguna empresa puede crecer indefinidamente por encima de la economía nominal. Para empresas europeas maduras se usan habitualmente tasas entre el 1,5 % y el 2,5 %. La alternativa es un <strong>múltiplo de salida</strong> (por ejemplo, 8x EBITDA), que debe ser coherente con el crecimiento implícito.</p>
<h3>Del valor de empresa al valor de las acciones</h3>
<div class="formula">Valor de las acciones = Valor de empresa (EV) − Deuda financiera neta − Minoritarios + Activos no operativos</div>
<p>Con un EV de 2.000 y una deuda neta de 600, el valor de las acciones es 1.400; con 100 millones de acciones, <strong>14 € por acción</strong>.</p>
<h3>Análisis de sensibilidad</h3>
<p>Como el VT es tan importante, cualquier DCF serio incluye una tabla de sensibilidad con WACC y g. En el ejemplo, pasar de g = 2 % a g = 3 % eleva el VT de 1.700 a 2.060 (+21 %); pasar de un WACC del 8 % al 9 % lo reduce a 1.457 (−14 %).</p>
<div class="example">En 2021, con tipos cercanos a cero, muchas tecnológicas cotizaban a valoraciones que implicaban décadas de crecimiento elevado: casi todo su valor era valor terminal. Cuando en 2022 los tipos subieron con fuerza, las acciones de muchas de ellas cayeron un 50-80 %. Sus flujos esperados apenas habían cambiado; lo que cambió fue la tasa de descuento aplicada a flujos muy lejanos.</div>
<div class="key">Si más del 75 % del valor está en el valor terminal, no estás valorando el plan de negocio: estás valorando una hipótesis sobre el largo plazo. Hazlo explícito.</div>`,
  caso: {
    titulo: 'La valoración para la ampliación de capital',
    situacion: `<p>Tu empresa de energías renovables va a ampliar capital con un nuevo inversor. El DCF del banco asesor arroja un valor de 1.200 millones, con un valor terminal que supone el 82 % del total, calculado con g = 3,5 % y WACC = 7 %.</p>`,
    dilema: `<p>Una valoración alta reduce la dilución de los accionistas actuales, pero el inversor ya ha señalado que considera la g irreal. Si la ronda fracasa, el plan de inversión se retrasará un año.</p>`,
    pregunta: '¿Qué harías tú como director general? ¿Defenderías la valoración o la ajustarías?'
  },
  ex: [
    { type: 'num', q: 'FCFF del año 5 = 100; crecimiento perpetuo 2 %; WACC 8 %. ¿Cuál es el valor terminal en el año 5?', answer: 1700, tol: 1,
      explain: 'VT5 = 100 × 1,02 / (0,08 − 0,02) = 102 / 0,06 = 1.700.' },
    { type: 'num', q: '¿Cuál es el valor actual (hoy) de ese valor terminal de 1.700 en el año 5, descontado al 8 %?', answer: 1156.98, tolPct: 0.5,
      explain: '1.700 / 1,08^5 = 1.700 / 1,46933 ≈ 1.157.' },
    { type: 'num', q: 'Valor de empresa 2.000; deuda financiera neta 600; 100 millones de acciones. ¿Valor por acción (en €)?', answer: 14, tol: 0.01, unit: '€',
      explain: '(2.000 − 600) / 100 = 14 € por acción.' },
    { type: 'mcq', q: 'En el ejemplo, si g pasa del 2 % al 3 % (WACC 8 %), ¿qué ocurre con el valor terminal?',
      options: ['Sube un 1 %', 'Sube en torno a un 21 % (de 1.700 a 2.060)', 'Baja un 21 %', 'No cambia'],
      answer: 1,
      explain: 'VT = 103 / 0,05 = 2.060. Un punto de g cambia el valor un 21 %: de ahí la importancia de la sensibilidad.' },
    { type: 'tf', q: 'En un modelo de crecimiento perpetuo es razonable usar una tasa g superior al WACC si la empresa crece mucho.', answer: false,
      explain: 'Con g ≥ WACC la fórmula da valores infinitos o negativos. Además, ninguna empresa puede crecer para siempre más que la economía.' },
    { type: 'order', q: 'Ordena el puente del valor de empresa al valor por acción.',
      items: ['Valor de empresa (EV)', 'Restar la deuda financiera neta', 'Restar los intereses minoritarios', 'Sumar los activos no operativos', 'Dividir entre el número de acciones'],
      explain: 'El EV pertenece a todos los financiadores: se resta lo que no es del accionista y se suma lo que no está en los flujos operativos.' },
    { type: 'open', q: 'Si fueras el nuevo inversor del caso, ¿qué rango de g y WACC te parecería razonable para una empresa de renovables? ¿Cómo negociarías la valoración?',
      guide: 'g ligada a la inflación y al crecimiento a largo plazo, WACC coherente con tipos y riesgo regulatorio, tabla de sensibilidad, mecanismos como tramos condicionados (earn-outs) o preferencias de liquidación.' }
  ],
  resumen: [
    'El valor terminal suele ser el 60-80 % del DCF: VT = FCFFn+1 / (WACC − g), con g moderada.',
    'Valor de las acciones = EV − deuda neta − minoritarios + activos no operativos.',
    'Pequeños cambios en g o WACC mueven mucho el valor: presenta siempre una tabla de sensibilidad.'
  ]
},

/* ---------- 14 ---------- */
{
  minutes: 13,
  concept: `
<p>La <strong>valoración por múltiplos</strong> estima el valor de una empresa a partir de cómo valora el mercado a empresas comparables. Es rápida, intuitiva y refleja el sentimiento del mercado; por eso se usa en casi todas las operaciones, normalmente junto al DCF.</p>
<h3>Los múltiplos más usados</h3>
<table>
<tr><th>Múltiplo</th><th>Uso típico</th></tr>
<tr><td><strong>EV/EBITDA</strong></td><td>El más usado en operaciones corporativas; neutral a la estructura de capital</td></tr>
<tr><td><strong>EV/EBIT</strong></td><td>Mejor que EV/EBITDA cuando la intensidad de capital difiere</td></tr>
<tr><td><strong>PER</strong> (precio/beneficio por acción)</td><td>Perspectiva del accionista; afectado por la deuda</td></tr>
<tr><td><strong>EV/Ventas</strong></td><td>Empresas en crecimiento sin beneficios</td></tr>
<tr><td><strong>Precio/valor contable</strong></td><td>Bancos y aseguradoras</td></tr>
</table>
<h3>Coherencia: numerador y denominador</h3>
<p>Los múltiplos de <strong>EV</strong> se relacionan con magnitudes para todos los financiadores (EBITDA, EBIT, ventas); los múltiplos de <strong>precio</strong> (PER, P/VC) con magnitudes del accionista. Si un comparable cotiza a 8x EV/EBITDA y tu empresa tiene un EBITDA de 50, su EV es 400; con deuda neta de 120, el valor de las acciones es 280. Aplicar el 8x y llamar al resultado “valor de las acciones” es un error frecuente y caro.</p>
<h3>Elegir comparables</h3>
<p>Los buenos comparables comparten sector, modelo de negocio, crecimiento, rentabilidad, riesgo y tamaño. Los múltiplos de <strong>transacciones</strong> (precios pagados en adquisiciones) suelen ser superiores a los de <strong>cotización</strong> porque incluyen una prima de control.</p>
<div class="example">Un PER alto no significa que una acción esté cara: refleja expectativas de crecimiento y bajo riesgo. Durante años Inditex ha cotizado con un PER sustancialmente superior al de H&amp;M, en línea con su mayor rentabilidad y crecimiento. El múltiplo “justo” depende de los fundamentales; por eso, el DCF y los múltiplos deben contarse la misma historia.</div>
<div class="key">Los múltiplos son un atajo del DCF: un EV/EBITDA implica supuestos de crecimiento, ROIC y riesgo. Pregunta siempre qué hay que creerse para justificar un múltiplo.</div>`,
  caso: {
    titulo: 'Vender la división de envases',
    situacion: `<p>Vas a vender la división de envases de tu grupo, con un EBITDA de 60 millones. El banco asesor propone un múltiplo de 11x, basado en tres transacciones recientes del sector. Los comparables cotizados se negocian a 7,5x.</p>`,
    dilema: `<p>Las tres transacciones fueron compras de empresas con mayor crecimiento y realizadas por fondos en 2021, en pleno auge de valoraciones. Un precio de salida demasiado alto puede ahuyentar a los compradores; uno bajo puede costarte el puesto ante el consejo.</p>`,
    pregunta: '¿Qué rango de valoración defenderías tú como director general y cómo lo argumentarías?'
  },
  ex: [
    { type: 'num', q: 'Un comparable cotiza a 8x EV/EBITDA. Tu empresa tiene un EBITDA de 50 y una deuda financiera neta de 120. ¿Cuál es el valor de sus acciones?', answer: 280, tol: 0,
      explain: 'EV = 8 × 50 = 400. Valor de las acciones = 400 − 120 = 280.' },
    { type: 'num', q: 'El beneficio por acción es de 2 € y el PER de los comparables es 15x. ¿Qué precio por acción implica?', answer: 30, tol: 0, unit: '€',
      explain: 'Precio = PER × BPA = 15 × 2 = 30 €.' },
    { type: 'match', q: 'Empareja cada múltiplo con su uso más habitual.',
      pairs: [['PER', 'Perspectiva del accionista'], ['EV/EBITDA', 'Comparar empresas con distinta deuda'], ['Precio/valor contable', 'Bancos y aseguradoras'], ['EV/Ventas', 'Empresas en crecimiento sin beneficios']],
      explain: 'Cada múltiplo encaja mejor con un tipo de negocio y de pregunta.' },
    { type: 'mcq', q: '¿Cuál es un error de coherencia en el uso de múltiplos?',
      options: ['Aplicar EV/EBITDA y restar la deuda neta para obtener el valor de las acciones', 'Aplicar un PER al beneficio neto por acción', 'Aplicar un EV/EBITDA y presentar el resultado directamente como valor de las acciones', 'Usar varios múltiplos a la vez'],
      answer: 2,
      explain: 'El EV/EBITDA da valor de empresa; hay que restar la deuda neta para llegar al valor de las acciones.' },
    { type: 'tf', q: 'Los múltiplos de transacciones suelen ser más altos que los de empresas cotizadas comparables porque incluyen una prima de control.', answer: true,
      explain: 'El comprador paga por el control y por las sinergias esperadas. Por eso no deben mezclarse sin ajuste ambos tipos de múltiplos.' },
    { type: 'mcq', q: '¿Por qué dos empresas del mismo sector pueden cotizar con PER muy diferentes de forma justificada?',
      options: ['Por error del mercado siempre', 'Por diferencias de crecimiento esperado, rentabilidad y riesgo', 'Porque tienen distinto número de acciones', 'Porque una paga dividendos'],
      answer: 1,
      explain: 'El múltiplo justo refleja los fundamentales: más crecimiento, más ROIC y menos riesgo justifican múltiplos más altos.' },
    { type: 'open', q: 'Para vender la división de envases, ¿cómo combinarías DCF, múltiplos cotizados y de transacciones para definir un rango de precio defendible?',
      guide: 'triangulación de métodos, ajuste de comparables por crecimiento y momento del ciclo, valor de sinergias para distintos tipos de comprador, precio mínimo de reserva y estrategia del proceso de venta.' }
  ],
  resumen: [
    'Los múltiplos valoran por comparación: EV/EBITDA, EV/EBIT, PER, EV/Ventas, P/VC.',
    'Coherencia: los múltiplos de EV dan valor de empresa; resta la deuda neta para llegar a las acciones.',
    'Los múltiplos de transacciones incluyen prima de control; el múltiplo justo depende de crecimiento, ROIC y riesgo.'
  ]
},

/* ---------- 15 ---------- */
{
  minutes: 15,
  concept: `
<p>Las fusiones y adquisiciones (M&amp;A) son las decisiones de inversión más grandes y visibles que toma un director general. Y, según numerosos estudios académicos y de consultoras, una mayoría de ellas no crea valor para los accionistas del comprador.</p>
<h3>La aritmética del valor</h3>
<div class="formula">VAN de la adquisición = Valor independiente del objetivo + Sinergias − Precio pagado − Costes de la operación</div>
<p>Si el objetivo vale 500 por sí solo, las sinergias valen 150 y se pagan 600, el VAN para el comprador es 50 (antes de costes). La <strong>prima de control</strong> pagada es 100 (20 %). Si la prima supera las sinergias, el valor se transfiere íntegramente al vendedor.</p>
<h3>Sinergias</h3>
<ul>
<li><strong>De costes:</strong> eliminación de duplicidades, compras, escala. Más fiables y rápidas.</li>
<li><strong>De ingresos:</strong> venta cruzada, nuevos mercados. Más inciertas: con frecuencia no se materializan.</li>
<li><strong>Costes de integración:</strong> sistemas, indemnizaciones, pérdida de talento y de clientes. Se infravaloran casi siempre.</li>
</ul>
<h3>La maldición del ganador</h3>
<p>En una subasta, gana quien más ha sobrestimado el valor. A ello se suman el exceso de confianza del CEO (la “hipótesis de la arrogancia” de Richard Roll, 1986), la presión de los asesores y el impulso de no “perder” la operación.</p>
<div class="example">La fusión de AOL y Time Warner (anunciada en 2000, valorada en unos 165.000 millones de dólares) es el ejemplo de destrucción de valor por excelencia: en 2002 el grupo registró una pérdida de unos 99.000 millones, en gran parte por el deterioro del fondo de comercio. En cambio, la compra de Pixar por Disney en 2006 (7.400 millones) se considera un éxito: Disney preservó la cultura creativa de Pixar y revitalizó su propia animación.</div>
<h3>Forma de pago</h3>
<p>Pagar en efectivo concentra el riesgo en el comprador; pagar en acciones lo comparte con los accionistas del vendedor y suele indicar que el comprador considera sus acciones caras.</p>
<div class="key">El valor de una adquisición se decide tres veces: al elegir el objetivo, al fijar el precio y, sobre todo, en la integración. Ten preparada la integración antes de firmar.</div>`,
  caso: {
    titulo: 'La subasta por Distribuidora Atlántica',
    situacion: `<p>Compites en una subasta por un distribuidor que vale unos 800 millones como empresa independiente. Tu equipo estima sinergias de costes de 120 millones y de ingresos de 100 millones (en valor actual). Tu última oferta fue de 900 millones. Un competidor ha ofrecido 980.</p>`,
    dilema: `<p>Tu banco te anima a subir a 1.020 millones “porque es una oportunidad única y estratégica”. Tu equipo de integración advierte que las sinergias de ingresos son muy inciertas. El consejo ha manifestado públicamente su intención de crecer.</p>`,
    pregunta: '¿Subirías la oferta como director general? ¿Cuál es tu precio máximo y por qué?'
  },
  ex: [
    { type: 'num', q: 'Valor independiente del objetivo 500; valor de las sinergias 150; precio pagado 600. ¿Cuál es el VAN de la adquisición para el comprador (antes de costes)?', answer: 50, tol: 0,
      explain: 'VAN = 500 + 150 − 600 = 50.' },
    { type: 'num', q: 'En esa operación, ¿qué prima de control (en %) se paga sobre el valor independiente?', answer: 20, tol: 0.05, unit: '%',
      explain: 'Prima = (600 − 500) / 500 = 20 %.' },
    { type: 'mcq', q: '¿Qué describe la “maldición del ganador” en una subasta de M&A?',
      options: ['El ganador siempre paga un precio justo', 'Quien gana tiende a ser quien más ha sobrestimado el valor del objetivo', 'El vendedor siempre pierde', 'Las sinergias se duplican'],
      answer: 1,
      explain: 'Si todos estiman con error, la oferta ganadora suele ser la del postor más optimista, que probablemente paga de más.' },
    { type: 'tf', q: 'Las sinergias de ingresos suelen ser más fiables que las de costes.', answer: false,
      explain: 'Las de costes dependen en gran medida de decisiones internas; las de ingresos dependen de clientes y competidores, y a menudo no se materializan.' },
    { type: 'match', q: 'Empareja cada operación con su resultado.',
      pairs: [['AOL–Time Warner (2000)', 'Destrucción masiva de valor y gran deterioro del fondo de comercio'], ['Disney–Pixar (2006)', 'Integración que preservó la cultura creativa y creó valor'], ['Daimler–Chrysler (1998)', 'Choque cultural y separación en 2007']],
      explain: 'La cultura y la integración son, con frecuencia, más decisivas que el precio.' },
    { type: 'order', q: 'Ordena las fases de un proceso de adquisición.',
      items: ['Definir la estrategia y los criterios de búsqueda', 'Identificar y analizar objetivos', 'Valorar y estimar sinergias', 'Due diligence', 'Negociar y firmar', 'Integrar y hacer seguimiento de sinergias'],
      explain: 'La integración no empieza tras la firma: debe planificarse durante la due diligence.' },
    { type: 'open', q: 'En la subasta por Distribuidora Atlántica, ¿cuál sería tu precio máximo (walk-away price) y cómo lo comunicarías a tu consejo y a tu equipo?',
      guide: 'valor independiente + sinergias de costes + una fracción prudente de las de ingresos − costes de integración; fijar el precio de retirada por adelantado; disciplina frente a la presión de asesores; alternativas estratégicas.' }
  ],
  resumen: [
    'VAN de una adquisición = valor independiente + sinergias − precio − costes; si la prima supera las sinergias, gana el vendedor.',
    'Las sinergias de costes son más fiables que las de ingresos; los costes de integración se infravaloran.',
    'Fija tu precio de retirada antes de pujar: la maldición del ganador y la arrogancia directiva destruyen valor.'
  ]
}

]);
