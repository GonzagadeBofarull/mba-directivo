/* =========================================================
   TEMARIO DEL PROGRAMA (12 módulos · ~12 meses)
   ---------------------------------------------------------
   Cada módulo define su temario (t = título, o = objetivo).
   El contenido completo de cada lección vive en
   content/modulo-XX.js y se registra con MBA.addLessons(id, [...])
   en el MISMO orden que el temario.
   ========================================================= */
MBA.defineCurriculum([
  {
    id: 1, icon: '📒', short: 'Contabilidad', badge: 'Lector de balances', periodo: 'Año 1 · Mes 1',
    title: 'Contabilidad financiera y lectura de estados financieros',
    desc: 'El lenguaje de los negocios. Aprende a leer, interpretar y cuestionar balance, cuenta de resultados y flujos de caja como lo haría un consejero.',
    objetivos: [
      'Dominar la ecuación contable y la estructura de los tres estados financieros.',
      'Entender el devengo, el reconocimiento de ingresos y las principales políticas contables.',
      'Analizar liquidez, solvencia y rentabilidad con ratios y el modelo DuPont.',
      'Detectar señales de alerta sobre la calidad del beneficio.'
    ],
    temario: [
      { t: 'El lenguaje de los negocios', o: 'Comprender por qué la contabilidad es la base de toda decisión directiva y quién usa la información financiera.' },
      { t: 'La ecuación contable y el balance', o: 'Aplicar Activo = Pasivo + Patrimonio neto y leer la estructura de un balance.' },
      { t: 'Principios contables: devengo, prudencia y empresa en funcionamiento', o: 'Distinguir devengo de caja y conocer los principios que gobiernan los estados financieros.' },
      { t: 'La cuenta de resultados', o: 'Recorrer la cascada de márgenes desde las ventas hasta el beneficio neto.' },
      { t: 'Reconocimiento de ingresos (NIIF 15)', o: 'Aplicar el modelo de cinco pasos y entender por qué los ingresos son la partida más manipulable.' },
      { t: 'Activos no corrientes: amortización y deterioro', o: 'Calcular amortizaciones y entender el impacto de los deterioros y el fondo de comercio.' },
      { t: 'Existencias y coste de ventas', o: 'Valorar inventarios con FIFO y coste medio, y entender su efecto en margen y balance.' },
      { t: 'Pasivos, provisiones y contingencias', o: 'Distinguir deuda, provisiones y pasivos contingentes, incluidos los arrendamientos (NIIF 16).' },
      { t: 'El estado de flujos de efectivo', o: 'Construir e interpretar los flujos de explotación, inversión y financiación.' },
      { t: 'Fondo de maniobra y ciclo de conversión de caja', o: 'Calcular el ciclo de caja y entender cómo el circulante financia o consume crecimiento.' },
      { t: 'Ratios de liquidez y solvencia', o: 'Evaluar la capacidad de pago a corto y largo plazo con ratios clave.' },
      { t: 'Rentabilidad: ROA, ROE y análisis DuPont', o: 'Descomponer el ROE en margen, rotación y apalancamiento para diagnosticar un negocio.' },
      { t: 'EBITDA y métricas alternativas', o: 'Usar el EBITDA con criterio y reconocer los abusos de las métricas “ajustadas”.' },
      { t: 'Calidad del beneficio y señales de alerta', o: 'Detectar manipulación contable a partir de casos como Enron, Wirecard o Pescanova.' },
      { t: 'Integración: leer un informe anual como un consejero', o: 'Aplicar un método sistemático para analizar las cuentas de una empresa real.' }
    ]
  },
  {
    id: 2, icon: '💶', short: 'Finanzas', badge: 'Creador de valor', periodo: 'Año 1 · Mes 2',
    title: 'Finanzas corporativas y valoración',
    desc: 'Cómo decide una empresa dónde invertir, cómo financiarse y cuánto vale. VAN, TIR, WACC, DCF y múltiplos con rigor de banca de inversión.',
    objetivos: [
      'Aplicar el valor temporal del dinero y los criterios de inversión (VAN, TIR, payback).',
      'Estimar el coste del capital con CAPM y WACC.',
      'Valorar empresas por descuento de flujos y por múltiplos.',
      'Evaluar decisiones de estructura de capital y operaciones de M&A.'
    ],
    temario: [
      { t: 'El objetivo financiero: crear valor', o: 'Entender qué significa crear valor y por qué beneficio contable no es lo mismo que valor.' },
      { t: 'Valor temporal del dinero', o: 'Capitalizar y descontar flujos con interés compuesto.' },
      { t: 'Rentas y perpetuidades', o: 'Valorar rentas, perpetuidades y perpetuidades crecientes (Gordon).' },
      { t: 'El VAN: el criterio rey', o: 'Calcular e interpretar el valor actual neto de un proyecto.' },
      { t: 'La TIR y sus trampas', o: 'Calcular la TIR y reconocer cuándo contradice al VAN.' },
      { t: 'Payback, índice de rentabilidad y racionamiento de capital', o: 'Usar criterios complementarios y priorizar proyectos con capital limitado.' },
      { t: 'Flujos de caja relevantes de un proyecto', o: 'Identificar flujos incrementales: costes hundidos, de oportunidad, circulante y fiscalidad.' },
      { t: 'Riesgo, rentabilidad y diversificación', o: 'Distinguir riesgo sistemático y específico y el papel de la diversificación.' },
      { t: 'CAPM y coste de los recursos propios', o: 'Estimar el coste del equity con beta, tasa libre de riesgo y prima de mercado.' },
      { t: 'Estructura de capital: Modigliani-Miller y el escudo fiscal', o: 'Entender cómo la deuda afecta al valor y al riesgo.' },
      { t: 'El WACC', o: 'Calcular el coste medio ponderado del capital y saber cuándo aplicarlo.' },
      { t: 'Valoración DCF (I): flujos de caja libres', o: 'Proyectar el flujo de caja libre de la empresa a partir de los estados financieros.' },
      { t: 'Valoración DCF (II): valor terminal y sensibilidad', o: 'Calcular el valor terminal, pasar de valor de empresa a valor del equity y analizar sensibilidades.' },
      { t: 'Valoración por múltiplos', o: 'Usar EV/EBITDA, PER y otros múltiplos con comparables homogéneos.' },
      { t: 'Fusiones y adquisiciones', o: 'Evaluar sinergias, prima de control y la maldición del ganador.' }
    ]
  },
  {
    id: 3, icon: '♟️', short: 'Estrategia', badge: 'Estratega', periodo: 'Año 1 · Mes 3',
    title: 'Estrategia competitiva y corporativa',
    desc: 'Por qué unas empresas ganan y otras no. Porter, recursos y capacidades, océano azul, plataformas y estrategia corporativa.',
    objetivos: [
      'Analizar el atractivo de un sector y la posición competitiva de una empresa.',
      'Identificar fuentes de ventaja competitiva sostenible (posicionamiento y recursos).',
      'Diseñar estrategias de crecimiento, diversificación e internacionalización.',
      'Conectar la formulación estratégica con la ejecución.'
    ],
    temario: [
      { t: '¿Qué es (y qué no es) la estrategia?', o: 'Distinguir estrategia de eficacia operativa y entender la estrategia como elección.' },
      { t: 'Análisis del entorno: PESTEL y megatendencias', o: 'Analizar el macroentorno y separar tendencias estructurales de ruido.' },
      { t: 'Las cinco fuerzas de Porter', o: 'Evaluar la rentabilidad estructural de un sector.' },
      { t: 'Estrategias genéricas: coste, diferenciación y enfoque', o: 'Elegir una posición competitiva y evitar quedarse “atrapado en el medio”.' },
      { t: 'Cadena de valor y encaje de actividades', o: 'Analizar cómo un sistema de actividades crea una ventaja difícil de imitar.' },
      { t: 'Recursos y capacidades: el modelo VRIO', o: 'Identificar recursos valiosos, raros, inimitables y aprovechados por la organización.' },
      { t: 'Capacidades dinámicas', o: 'Entender cómo las empresas renuevan sus capacidades en entornos cambiantes.' },
      { t: 'Dinámica competitiva y teoría de juegos', o: 'Anticipar la reacción de los rivales y evitar guerras de precios destructivas.' },
      { t: 'Estrategia del océano azul', o: 'Crear espacios de mercado nuevos con el lienzo estratégico y la matriz ERIC.' },
      { t: 'Plataformas y efectos de red', o: 'Entender la lógica de los negocios de plataforma y el “el ganador se lo lleva todo”.' },
      { t: 'Estrategia corporativa y diversificación', o: 'Evaluar en qué negocios competir y cuándo la matriz añade valor.' },
      { t: 'Integración vertical y externalización', o: 'Decidir qué hacer dentro y qué comprar fuera (costes de transacción).' },
      { t: 'Crecimiento: orgánico, alianzas y adquisiciones', o: 'Elegir la vía de crecimiento adecuada con la matriz de Ansoff y el marco construir-aliarse-comprar.' },
      { t: 'Estrategia internacional', o: 'Analizar la distancia CAGE y el dilema integración global vs. adaptación local.' },
      { t: 'De la formulación a la ejecución', o: 'Traducir la estrategia en objetivos, recursos y seguimiento (mapa estratégico, OKR).' }
    ]
  },
  {
    id: 4, icon: '🎯', short: 'Marketing', badge: 'Voz del cliente', periodo: 'Año 1 · Mes 4',
    title: 'Marketing estratégico y gestión de clientes',
    desc: 'Crear, comunicar y capturar valor para el cliente: segmentación, posicionamiento, marca, precios, canales y valor del cliente.',
    objetivos: [
      'Diseñar estrategias de segmentación, targeting y posicionamiento.',
      'Construir y gestionar marcas con valor.',
      'Fijar precios basados en valor y gestionar el mix de marketing.',
      'Gestionar la cartera de clientes con métricas de valor (CLV, CAC, retención).'
    ],
    temario: [
      { t: 'El marketing como función estratégica', o: 'Entender el marketing como creación de valor para el cliente y no como publicidad.' },
      { t: 'Comportamiento del consumidor y del comprador B2B', o: 'Analizar el proceso de decisión de compra y sus sesgos.' },
      { t: 'Investigación de mercados', o: 'Diseñar investigación cualitativa y cuantitativa útil para decidir.' },
      { t: 'Segmentación y selección de mercados objetivo', o: 'Segmentar con criterios accionables y elegir dónde competir.' },
      { t: 'Posicionamiento y propuesta de valor', o: 'Formular un posicionamiento diferencial y creíble.' },
      { t: 'Jobs to be done', o: 'Entender qué “trabajo” contrata el cliente cuando compra un producto.' },
      { t: 'Gestión de marca y brand equity', o: 'Construir y medir el valor de marca (modelo de Keller).' },
      { t: 'Estrategia de producto e innovación', o: 'Gestionar el ciclo de vida y la cartera de productos.' },
      { t: 'Estrategia de precios', o: 'Fijar precios basados en valor, elasticidad y psicología del precio.' },
      { t: 'Canales y distribución omnicanal', o: 'Diseñar la estrategia de canales y gestionar el conflicto de canal.' },
      { t: 'Comunicación integrada y marketing digital', o: 'Planificar la comunicación en medios propios, pagados y ganados.' },
      { t: 'Valor del cliente: CLV, CAC y retención', o: 'Calcular el valor de vida del cliente y gestionar la cartera de clientes.' },
      { t: 'Experiencia de cliente y NPS', o: 'Diseñar el customer journey y medir la lealtad.' },
      { t: 'Marketing B2B y venta consultiva', o: 'Gestionar cuentas clave y procesos de venta complejos.' },
      { t: 'El plan de marketing y su medición', o: 'Integrar el plan de marketing con métricas de retorno (ROMI).' }
    ]
  },
  {
    id: 5, icon: '⚙️', short: 'Operaciones', badge: 'Maestro de operaciones', periodo: 'Año 1 · Mes 5',
    title: 'Dirección de operaciones y cadena de suministro',
    desc: 'Cómo se produce y entrega valor de forma eficiente: procesos, capacidad, calidad, lean, inventarios y cadenas de suministro globales.',
    objetivos: [
      'Analizar procesos: capacidad, cuellos de botella y la ley de Little.',
      'Aplicar principios lean, gestión de la calidad y mejora continua.',
      'Gestionar inventarios y planificación de la demanda.',
      'Diseñar cadenas de suministro resilientes y sostenibles.'
    ],
    temario: [
      { t: 'Las operaciones como fuente de ventaja competitiva', o: 'Alinear la estrategia de operaciones con la estrategia de negocio.' },
      { t: 'Análisis de procesos y cuellos de botella', o: 'Calcular capacidad, utilización y localizar el cuello de botella.' },
      { t: 'La ley de Little y el flujo', o: 'Relacionar inventario, tiempo de flujo y throughput.' },
      { t: 'Teoría de las restricciones', o: 'Aplicar los cinco pasos de Goldratt.' },
      { t: 'Lean y el Sistema de Producción Toyota', o: 'Eliminar desperdicios con just-in-time y jidoka.' },
      { t: 'Gestión de la calidad y Seis Sigma', o: 'Usar el control estadístico y el ciclo DMAIC.' },
      { t: 'Gestión de inventarios', o: 'Calcular el lote económico, el punto de pedido y el stock de seguridad.' },
      { t: 'Previsión de la demanda y S&OP', o: 'Integrar previsión, ventas y operaciones en un proceso único.' },
      { t: 'Gestión de la capacidad y de las colas', o: 'Entender la variabilidad y la relación entre utilización y espera.' },
      { t: 'Operaciones de servicios', o: 'Diseñar servicios: la línea de visibilidad y la gestión de la experiencia.' },
      { t: 'Diseño de la cadena de suministro', o: 'Decidir localización, red logística y compras estratégicas.' },
      { t: 'El efecto látigo y la coordinación', o: 'Reducir la amplificación de la demanda a lo largo de la cadena.' },
      { t: 'Riesgo y resiliencia de la cadena de suministro', o: 'Gestionar disrupciones: lecciones de la pandemia y de los chips.' },
      { t: 'Sostenibilidad y economía circular', o: 'Integrar criterios ambientales en el diseño de operaciones.' },
      { t: 'Operaciones digitales e Industria 4.0', o: 'Evaluar automatización, IoT y gemelos digitales.' }
    ]
  },
  {
    id: 6, icon: '📐', short: 'Decisiones', badge: 'Pensador cuantitativo', periodo: 'Año 1 · Mes 6',
    title: 'Análisis de decisiones y pensamiento cuantitativo',
    desc: 'Decidir con datos y con criterio: probabilidad, árboles de decisión, estadística para directivos, modelos y sesgos.',
    objetivos: [
      'Estructurar decisiones complejas con árboles de decisión y valor esperado.',
      'Interpretar estadística, regresión y experimentos con espíritu crítico.',
      'Construir modelos de simulación y análisis de sensibilidad.',
      'Reconocer y mitigar sesgos en el uso de datos.'
    ],
    temario: [
      { t: 'Decidir bien vs. tener buenos resultados', o: 'Separar la calidad de la decisión de la suerte del resultado.' },
      { t: 'Probabilidad para directivos', o: 'Aplicar las reglas básicas de probabilidad a problemas de negocio.' },
      { t: 'Teorema de Bayes y actualización de creencias', o: 'Actualizar estimaciones con nueva evidencia.' },
      { t: 'Árboles de decisión y valor esperado', o: 'Estructurar y resolver decisiones secuenciales.' },
      { t: 'Valor de la información', o: 'Calcular cuánto vale reducir la incertidumbre antes de decidir.' },
      { t: 'Actitud ante el riesgo y utilidad', o: 'Entender la aversión al riesgo y el equivalente cierto.' },
      { t: 'Estadística descriptiva y distribuciones', o: 'Resumir datos y reconocer la distribución normal y las colas gruesas.' },
      { t: 'Muestreo e intervalos de confianza', o: 'Interpretar márgenes de error y tamaños muestrales.' },
      { t: 'Contraste de hipótesis y tests A/B', o: 'Diseñar e interpretar experimentos controlados.' },
      { t: 'Regresión y correlación vs. causalidad', o: 'Interpretar una regresión y evitar conclusiones causales falsas.' },
      { t: 'Modelos en hoja de cálculo y sensibilidad', o: 'Construir modelos robustos y análisis de tornado.' },
      { t: 'Simulación de Monte Carlo', o: 'Modelar la incertidumbre con simulación.' },
      { t: 'Optimización y programación lineal', o: 'Plantear problemas de asignación de recursos limitados.' },
      { t: 'Sesgos cognitivos en la decisión', o: 'Reconocer anclaje, confirmación, exceso de confianza y otros sesgos.' },
      { t: 'Decisiones basadas en datos e IA', o: 'Usar analítica avanzada sin abdicar del juicio directivo.' }
    ]
  },
  {
    id: 7, icon: '🧭', short: 'Liderazgo', badge: 'Líder de personas', periodo: 'Año 2 · Mes 7',
    title: 'Liderazgo, dirección de personas y cultura organizativa',
    desc: 'Dirigir personas y organizaciones: motivación, equipos, cultura, diseño organizativo, talento y gestión del cambio.',
    objetivos: [
      'Comprender las teorías de motivación y liderazgo y aplicarlas.',
      'Diseñar estructuras, equipos y sistemas de gestión del talento.',
      'Diagnosticar y transformar la cultura organizativa.',
      'Liderar procesos de cambio y desarrollar a otros líderes.'
    ],
    temario: [
      { t: 'Qué hace un directivo: dirigir personas', o: 'Entender el trabajo directivo como logro de resultados a través de otros.' },
      { t: 'Motivación: extrínseca, intrínseca y trascendente', o: 'Aplicar las teorías de la motivación, incluido el modelo de Pérez López.' },
      { t: 'Estilos y teorías del liderazgo', o: 'Comparar liderazgo situacional, transformacional y de servicio.' },
      { t: 'Inteligencia emocional y autoconocimiento', o: 'Desarrollar autoconciencia y autorregulación como líder.' },
      { t: 'Equipos de alto rendimiento', o: 'Diseñar equipos efectivos y gestionar sus disfunciones.' },
      { t: 'Seguridad psicológica', o: 'Crear entornos donde se aprende del error (Edmondson, Proyecto Aristóteles).' },
      { t: 'Cultura organizativa', o: 'Diagnosticar la cultura con el modelo de Schein.' },
      { t: 'Diseño organizativo', o: 'Elegir entre estructuras funcionales, divisionales y matriciales.' },
      { t: 'Gestión del talento y sucesión', o: 'Atraer, desarrollar y retener talento; planificar la sucesión.' },
      { t: 'Evaluación del desempeño y feedback', o: 'Dar feedback eficaz y diseñar sistemas de evaluación justos.' },
      { t: 'Sistemas de retribución e incentivos', o: 'Diseñar incentivos que no destruyan la motivación intrínseca.' },
      { t: 'Poder e influencia en las organizaciones', o: 'Usar las fuentes de poder de forma legítima.' },
      { t: 'Gestión del cambio', o: 'Aplicar los ocho pasos de Kotter y gestionar resistencias.' },
      { t: 'Diversidad e inclusión', o: 'Gestionar la diversidad como fuente de mejores decisiones.' },
      { t: 'El líder como coach y formador de líderes', o: 'Desarrollar a los colaboradores y construir una cantera directiva.' }
    ]
  },
  {
    id: 8, icon: '🤝', short: 'Negociación', badge: 'Negociador', periodo: 'Año 2 · Mes 8',
    title: 'Negociación y toma de decisiones bajo incertidumbre',
    desc: 'Negociar con método y decidir cuando el futuro es incierto: BATNA, ZOPA, creación de valor, escenarios y opciones reales.',
    objetivos: [
      'Preparar negociaciones con BATNA, precio de reserva y ZOPA.',
      'Crear y reclamar valor en negociaciones multitemáticas.',
      'Gestionar negociaciones difíciles, multipartitas e interculturales.',
      'Decidir bajo incertidumbre con escenarios y opciones reales.'
    ],
    temario: [
      { t: 'Fundamentos de la negociación', o: 'Entender la negociación como proceso de decisión conjunta.' },
      { t: 'BATNA, precio de reserva y ZOPA', o: 'Preparar una negociación con sus elementos estructurales.' },
      { t: 'Negociación distributiva: reclamar valor', o: 'Gestionar primeras ofertas, anclaje y concesiones.' },
      { t: 'Negociación integrativa: crear valor', o: 'Negociar por intereses y no por posiciones (método Harvard).' },
      { t: 'Intercambios y paquetes multitemáticos', o: 'Crear valor con diferencias de prioridades y expectativas.' },
      { t: 'Psicología y sesgos en la negociación', o: 'Reconocer sesgos propios y ajenos en la mesa.' },
      { t: 'Poder, ética y confianza', o: 'Negociar con integridad y gestionar el poder.' },
      { t: 'Negociaciones multipartitas y coaliciones', o: 'Gestionar negociaciones con varias partes.' },
      { t: 'Negociación intercultural', o: 'Adaptar el estilo negociador a contextos culturales diversos.' },
      { t: 'Negociaciones difíciles y gestión de conflictos', o: 'Gestionar emociones, bloqueos y tácticas duras.' },
      { t: 'Riesgo frente a incertidumbre radical', o: 'Distinguir riesgo medible de incertidumbre knightiana.' },
      { t: 'Planificación por escenarios', o: 'Construir escenarios al estilo Shell.' },
      { t: 'Opciones reales', o: 'Valorar la flexibilidad: esperar, ampliar, abandonar.' },
      { t: 'Decisiones en grupo', o: 'Evitar el pensamiento de grupo y usar el disenso constructivo.' },
      { t: 'Gestión de crisis', o: 'Decidir rápido con información incompleta y comunicar en crisis.' }
    ]
  },
  {
    id: 9, icon: '🏛️', short: 'Gobierno', badge: 'Consejero', periodo: 'Año 2 · Mes 9',
    title: 'Gobierno corporativo, consejos y stakeholders',
    desc: 'Cómo se gobierna una empresa: el consejo de administración, la relación con accionistas y stakeholders, riesgos y cumplimiento.',
    objetivos: [
      'Comprender el problema de agencia y los modelos de gobierno corporativo.',
      'Conocer la composición, funciones y dinámica de un consejo eficaz.',
      'Gestionar la relación con accionistas, inversores y stakeholders.',
      'Supervisar riesgos, cumplimiento y sostenibilidad (ESG).'
    ],
    temario: [
      { t: 'Qué es el gobierno corporativo', o: 'Entender la separación entre propiedad y control.' },
      { t: 'Teoría de la agencia', o: 'Analizar conflictos entre accionistas, directivos y acreedores.' },
      { t: 'Modelos de gobierno en el mundo', o: 'Comparar el modelo anglosajón, continental y japonés.' },
      { t: 'El consejo de administración: funciones', o: 'Distinguir supervisión, estrategia y nombramientos.' },
      { t: 'Composición del consejo e independencia', o: 'Diseñar un consejo con la diversidad y competencias adecuadas.' },
      { t: 'Comisiones del consejo', o: 'Conocer las comisiones de auditoría, nombramientos y retribuciones.' },
      { t: 'La relación consejo–CEO', o: 'Gestionar la tensión entre supervisión y apoyo.' },
      { t: 'Retribución de la alta dirección', o: 'Diseñar paquetes retributivos alineados con el largo plazo.' },
      { t: 'Accionistas, activismo e inversores institucionales', o: 'Gestionar la relación con accionistas y activistas.' },
      { t: 'Empresa familiar: gobierno y sucesión', o: 'Gestionar los tres círculos: familia, propiedad y empresa.' },
      { t: 'Teoría de los stakeholders', o: 'Equilibrar los intereses de los distintos grupos de interés.' },
      { t: 'Gestión de riesgos y control interno', o: 'Supervisar el mapa de riesgos y las tres líneas de defensa.' },
      { t: 'Cumplimiento normativo y compliance', o: 'Prevenir riesgos penales y regulatorios.' },
      { t: 'ESG e información no financiera', o: 'Integrar la sostenibilidad en el gobierno (CSRD).' },
      { t: 'Evaluación del consejo y buenas prácticas', o: 'Evaluar y mejorar el funcionamiento del consejo.' }
    ]
  },
  {
    id: 10, icon: '⚖️', short: 'Ética', badge: 'Directivo íntegro', periodo: 'Año 2 · Mes 10',
    title: 'Ética empresarial y visión humanista de la dirección',
    desc: 'La dimensión ética de la dirección: la empresa como comunidad de personas, dilemas morales, responsabilidad social y propósito.',
    objetivos: [
      'Conocer los principales marcos éticos y aplicarlos a dilemas reales.',
      'Entender la visión humanista de la empresa y del trabajo directivo.',
      'Gestionar dilemas éticos y construir culturas íntegras.',
      'Integrar propósito y responsabilidad social en la estrategia.'
    ],
    temario: [
      { t: 'Por qué la ética importa en la dirección', o: 'Entender la ética como dimensión intrínseca de toda decisión directiva.' },
      { t: 'Marcos éticos: consecuencialismo, deontología y virtudes', o: 'Aplicar los grandes marcos éticos a decisiones empresariales.' },
      { t: 'La empresa como comunidad de personas', o: 'Comprender la visión humanista de la empresa.' },
      { t: 'Antropología del trabajo y dignidad de la persona', o: 'Reflexionar sobre el sentido del trabajo.' },
      { t: 'Virtudes del directivo: prudencia, justicia, fortaleza y templanza', o: 'Desarrollar el carácter como base del liderazgo.' },
      { t: 'Dilemas éticos en la empresa', o: 'Resolver dilemas con un método estructurado.' },
      { t: 'Por qué personas buenas hacen cosas malas', o: 'Entender la ética conductual y la presión situacional.' },
      { t: 'Integridad organizativa y códigos éticos', o: 'Diseñar sistemas que fomenten la integridad.' },
      { t: 'Corrupción y soborno', o: 'Gestionar los riesgos de corrupción en mercados internacionales.' },
      { t: 'Ética en marketing, datos y privacidad', o: 'Afrontar dilemas en la relación con el cliente.' },
      { t: 'Responsabilidad social corporativa', o: 'Distinguir RSC estratégica de filantropía y greenwashing.' },
      { t: 'Creación de valor compartido', o: 'Analizar el enfoque de Porter y Kramer y sus críticas.' },
      { t: 'Propósito corporativo', o: 'Definir un propósito auténtico y operativo.' },
      { t: 'Ética de la IA y la tecnología', o: 'Gobernar éticamente el uso de la tecnología.' },
      { t: 'El directivo como persona: unidad de vida', o: 'Integrar vida profesional, familiar y personal.' }
    ]
  },
  {
    id: 11, icon: '🤖', short: 'Digital e IA', badge: 'Transformador digital', periodo: 'Año 2 · Mes 11',
    title: 'Transformación digital, IA e innovación',
    desc: 'Liderar en la era digital: modelos de negocio digitales, datos, inteligencia artificial, innovación y emprendimiento corporativo.',
    objetivos: [
      'Entender los modelos de negocio digitales y su economía.',
      'Diseñar una estrategia de datos e inteligencia artificial.',
      'Gestionar la innovación con método (lean startup, design thinking).',
      'Liderar la transformación digital de una organización establecida.'
    ],
    temario: [
      { t: 'La economía digital', o: 'Entender costes marginales cero, escala y desintermediación.' },
      { t: 'Modelos de negocio digitales', o: 'Analizar suscripción, freemium, marketplace y ecosistemas.' },
      { t: 'Innovación disruptiva', o: 'Aplicar la teoría de Christensen y el dilema del innovador.' },
      { t: 'Design thinking', o: 'Usar el método centrado en el usuario para innovar.' },
      { t: 'Lean startup y experimentación', o: 'Validar hipótesis con producto mínimo viable.' },
      { t: 'Estrategia de datos', o: 'Convertir los datos en un activo estratégico.' },
      { t: 'Fundamentos de inteligencia artificial para directivos', o: 'Entender qué puede y qué no puede hacer la IA.' },
      { t: 'IA generativa en la empresa', o: 'Identificar casos de uso de valor y sus riesgos.' },
      { t: 'Gobierno y riesgos de la IA', o: 'Conocer el marco regulatorio (AI Act) y la gestión de riesgos.' },
      { t: 'Ciberseguridad como riesgo de negocio', o: 'Supervisar el riesgo cibernético desde la dirección.' },
      { t: 'Transformación digital de empresas establecidas', o: 'Liderar el cambio digital en organizaciones tradicionales.' },
      { t: 'Ambidestreza organizativa', o: 'Explotar el negocio actual y explorar el futuro a la vez.' },
      { t: 'Innovación abierta y corporate venturing', o: 'Colaborar con startups y ecosistemas.' },
      { t: 'Métricas de negocios digitales', o: 'Usar cohortes, LTV/CAC, churn y la regla del 40.' },
      { t: 'El futuro del trabajo', o: 'Anticipar el impacto de la automatización en las personas.' }
    ]
  },
  {
    id: 12, icon: '👑', short: 'Dirección general', badge: 'CEO', periodo: 'Año 2 · Mes 12',
    title: 'Dirección general: el rol del CEO',
    desc: 'La integración de todo: la visión del director general, que debe decidir con información incompleta, equilibrando funciones, personas y largo plazo.',
    objetivos: [
      'Integrar las perspectivas funcionales en decisiones de dirección general.',
      'Comprender las responsabilidades y el día a día del CEO.',
      'Gestionar transformaciones, crisis y la relación con el consejo.',
      'Construir un plan personal de desarrollo directivo.'
    ],
    temario: [
      { t: 'El trabajo del director general', o: 'Entender qué hace realmente un CEO y en qué se diferencia de un directivo funcional.' },
      { t: 'Los primeros 90 días', o: 'Planificar la transición a un nuevo puesto directivo.' },
      { t: 'Visión, misión y estrategia integrada', o: 'Conectar propósito, estrategia y organización.' },
      { t: 'Asignación de capital', o: 'Decidir dónde invertir los recursos de la empresa (The Outsiders).' },
      { t: 'El equipo de alta dirección', o: 'Construir y dirigir el comité de dirección.' },
      { t: 'Gestión del rendimiento empresarial', o: 'Diseñar el sistema de control de gestión.' },
      { t: 'Liderar transformaciones', o: 'Integrar estrategia, cultura y operaciones en un cambio profundo.' },
      { t: 'Reestructuraciones y turnarounds', o: 'Gestionar empresas en dificultades.' },
      { t: 'El CEO y el consejo', o: 'Gestionar la relación con el consejo y los accionistas.' },
      { t: 'Comunicación y reputación', o: 'Comunicar con stakeholders, medios y empleados.' },
      { t: 'Geopolítica y entorno institucional', o: 'Integrar el riesgo político en la estrategia.' },
      { t: 'Dirección en crisis', o: 'Liderar en momentos críticos con calma y juicio.' },
      { t: 'Sucesión y legado', o: 'Preparar la sucesión y construir una institución duradera.' },
      { t: 'El juicio directivo', o: 'Integrar análisis, intuición y valores en la decisión.' },
      { t: 'Tu plan de desarrollo directivo', o: 'Diseñar tu propio itinerario de crecimiento como líder.' }
    ]
  }
]);
