/* =========================================================
   MBA Directivo — núcleo
   Espacio de nombres global, registro de contenido,
   utilidades de fecha y persistencia (localStorage).
   ========================================================= */
(function () {
  'use strict';

  var M = (window.MBA = window.MBA || {});
  M.VERSION = '1.0.0';
  M.STORAGE_KEY = 'mba-directivo-progreso-v1';

  /* ---------- Registro de contenido ---------- */
  M.modules = [];   // temario (content/curriculum.js)
  M.content = {};   // lecciones completas por módulo (content/modulo-XX.js)

  /** Registra el temario completo del programa. */
  M.defineCurriculum = function (mods) { M.modules = mods; };

  /**
   * Registra las lecciones completas de un módulo.
   * El orden del array debe coincidir con el del temario del módulo.
   */
  M.addLessons = function (modId, lessons) { M.content[modId] = lessons || []; };

  M.lessonId = function (modId, n) {
    return 'm' + String(modId).padStart(2, '0') + '-l' + String(n).padStart(2, '0');
  };

  /** Une temario y contenido en una estructura navegable. */
  M.buildIndex = function () {
    M.allLessons = [];
    M.lessonById = {};
    M.moduleById = {};
    M.modules.forEach(function (mod) {
      var content = M.content[mod.id] || [];
      M.moduleById[mod.id] = mod;
      mod.lessons = mod.temario.map(function (s, i) {
        var c = content[i] || null;
        var L = {
          id: M.lessonId(mod.id, i + 1),
          modId: mod.id,
          n: i + 1,
          title: (c && c.title) || s.t,
          objective: s.o,
          content: c
        };
        M.allLessons.push(L);
        M.lessonById[L.id] = L;
        return L;
      });
      mod.hasContent = mod.lessons.length > 0 && mod.lessons.every(function (l) { return !!l.content; });
    });
  };

  /* ---------- Fechas (día natural local) ---------- */
  function pad(n) { return String(n).padStart(2, '0'); }
  M.fmtDate = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  M.parseDate = function (s) {
    var p = s.split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2], 12, 0, 0, 0);
  };
  M.addDays = function (s, n) { var d = M.parseDate(s); d.setDate(d.getDate() + n); return M.fmtDate(d); };
  M.dayDiff = function (a, b) { return Math.round((M.parseDate(b) - M.parseDate(a)) / 86400000); };
  /** Fecha de hoy, desplazada por el modo de prueba si está activo. */
  M.today = function () {
    var off = (M.state && M.state.debug && M.state.debug.dayOffset) || 0;
    var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + off);
    return M.fmtDate(d);
  };
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  M.humanDate = function (s, withDay) {
    var d = M.parseDate(s);
    return (withDay ? DIAS[d.getDay()] + ', ' : '') + d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear();
  };
  M.MESES = MESES;

  /* ---------- Estado y persistencia ---------- */
  M.defaultState = function () {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      profile: { name: '' },
      xp: 0,
      settings: { hearts: true, theme: 'auto' },
      hearts: { count: 5, ts: Date.now(), day: null },
      streak: { current: 0, best: 0, last: null, freezes: 0, frozenDays: [] },
      lessons: {},          // id -> {done, first, last, completions, best}
      newLessonDates: {},   // fecha -> id de lección nueva completada ese día
      exams: {},            // modId -> {passed, best, attempts, date}
      badges: {},           // clave -> fecha
      activity: {},         // fecha -> {xp, lessons, reviews, exams, minutes}
      answers: {},          // modId -> {c, t}
      srs: {},              // "lessonId#idx" -> tarjeta de repaso
      notebook: [],         // reflexiones del Cuaderno del directivo
      debug: { dayOffset: 0, unlockAll: false, visible: false }
    };
  };

  function isPlainObject(o) { return o && typeof o === 'object' && !Array.isArray(o); }

  M.mergeState = function (s) {
    var d = M.defaultState();
    if (!isPlainObject(s)) return d;
    Object.keys(d).forEach(function (k) {
      if (s[k] === undefined || s[k] === null) return;
      if (isPlainObject(d[k]) && isPlainObject(s[k])) {
        // Para diccionarios de datos (lessons, srs...) el valor guardado manda.
        d[k] = Object.assign({}, d[k], s[k]);
      } else if (typeof d[k] === typeof s[k]) {
        d[k] = s[k];
      }
    });
    if (!Array.isArray(d.streak.frozenDays)) d.streak.frozenDays = [];
    if (!Array.isArray(d.notebook)) d.notebook = [];
    return d;
  };

  M.storageOk = true;
  M.load = function () {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(M.STORAGE_KEY)); } catch (e) { M.storageOk = false; }
    M.state = M.mergeState(raw);
  };
  M.save = function () {
    try { localStorage.setItem(M.STORAGE_KEY, JSON.stringify(M.state)); M.storageOk = true; }
    catch (e) { M.storageOk = false; }
  };
  M.resetProgress = function () {
    M.state = M.defaultState();
    M.save();
  };

  /* ---------- Copia de seguridad ---------- */
  M.downloadFile = function (filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  };

  M.exportProgress = function () {
    var data = { app: 'mba-directivo', version: M.VERSION, exportedAt: new Date().toISOString(), state: M.state };
    M.downloadFile('mba-directivo-progreso-' + M.fmtDate(new Date()) + '.json', JSON.stringify(data, null, 2));
  };

  M.importProgress = function (file, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        var s = data && data.state ? data.state : data;
        if (!isPlainObject(s) || typeof s.xp !== 'number' || !isPlainObject(s.lessons)) {
          throw new Error('El archivo no contiene un progreso válido de MBA Directivo.');
        }
        M.state = M.mergeState(s);
        M.save();
        cb(null);
      } catch (e) { cb(e); }
    };
    reader.onerror = function () { cb(new Error('No se pudo leer el archivo.')); };
    reader.readAsText(file);
  };

  /* ---------- Utilidades ---------- */
  M.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  M.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  M.fmtNum = function (n, dec) {
    return Number(n).toLocaleString('es-ES', { maximumFractionDigits: dec == null ? 2 : dec });
  };
  M.uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
})();
