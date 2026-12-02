/* =========================================================
   Repaso espaciado — SM-2 simplificado
   Cada pregunta fallada se convierte en una "tarjeta" que
   vuelve en días posteriores. Acierto: el intervalo crece
   (1 → 3 → intervalo × facilidad). Fallo: vuelve mañana y
   la facilidad baja (mínimo 1,3).
   ========================================================= */
(function (M) {
  'use strict';

  var S = (M.SRS = {});
  S.MASTERED_DAYS = 21;
  S.SESSION_SIZE = 15;

  S.key = function (lessonId, idx) { return lessonId + '#' + idx; };

  /** Devuelve {lesson, ex, idx} para una clave, o null si ya no existe. */
  S.resolve = function (key) {
    var p = key.split('#');
    var L = M.lessonById[p[0]];
    var idx = Number(p[1]);
    if (!L || !L.content || !L.content.ex || !L.content.ex[idx]) return null;
    return { lesson: L, ex: L.content.ex[idx], idx: idx, key: key };
  };

  function card(key) {
    var c = M.state.srs[key];
    if (!c) {
      c = M.state.srs[key] = { ease: 2.5, interval: 0, reps: 0, lapses: 0, added: M.today(), due: M.today(), last: null };
    }
    return c;
  }

  /** Registra un fallo (en lección, examen o repaso). */
  S.fail = function (key) {
    var c = card(key);
    c.reps = 0;
    c.interval = 1;
    c.ease = Math.max(1.3, Math.round((c.ease - 0.2) * 100) / 100);
    c.lapses += 1;
    c.last = M.today();
    c.due = M.addDays(M.today(), 1);
    return c;
  };

  /** Registra un acierto en el repaso. */
  S.pass = function (key) {
    var c = M.state.srs[key];
    if (!c) return null;
    c.reps += 1;
    if (c.reps === 1) c.interval = 1;
    else if (c.reps === 2) c.interval = 3;
    else c.interval = Math.max(c.interval + 1, Math.round(c.interval * c.ease));
    c.ease = Math.min(3.0, Math.round((c.ease + 0.1) * 100) / 100);
    c.last = M.today();
    c.due = M.addDays(M.today(), c.interval);
    return c;
  };

  S.review = function (key, correct) { return correct ? S.pass(key) : S.fail(key); };

  /** Claves pendientes hoy (vencidas), las más atrasadas primero. */
  S.dueKeys = function () {
    var t = M.today();
    return Object.keys(M.state.srs)
      .filter(function (k) { return M.state.srs[k].due <= t && S.resolve(k); })
      .sort(function (a, b) { return M.state.srs[a].due < M.state.srs[b].due ? -1 : 1; });
  };

  S.stats = function () {
    var keys = Object.keys(M.state.srs).filter(function (k) { return S.resolve(k); });
    var t = M.today();
    var due = 0, mastered = 0, next = null;
    keys.forEach(function (k) {
      var c = M.state.srs[k];
      if (c.due <= t) due++;
      else if (!next || c.due < next) next = c.due;
      if (c.interval >= S.MASTERED_DAYS) mastered++;
    });
    return { total: keys.length, due: due, mastered: mastered, learning: keys.length - mastered, next: next };
  };
})(window.MBA);
