/* =========================================================
   Gamificación: XP, niveles, rachas, protectores, vidas,
   desbloqueo diario, exámenes e insignias.
   ========================================================= */
(function (M) {
  'use strict';

  var G = (M.Game = {});

  /* ---------- Niveles ---------- */
  G.LEVELS = [
    { name: 'Analista', xp: 0, icon: '📊' },
    { name: 'Gerente', xp: 300, icon: '📋' },
    { name: 'Director', xp: 1000, icon: '🎯' },
    { name: 'Director General', xp: 2200, icon: '🏢' },
    { name: 'Consejero', xp: 3800, icon: '🏛️' },
    { name: 'CEO', xp: 5500, icon: '👑' }
  ];

  G.XP = { lessonNew: 15, lessonRepeat: 5, correctNew: 2, correctRepeat: 1, perfect: 5, examPass: 40, reviewCorrect: 2 };
  G.HEARTS_MAX = 5;
  G.HEART_REGEN_MS = 3 * 60 * 60 * 1000; // 1 vida cada 3 horas
  G.EXAM_PASS = 0.7;
  G.EXAM_SIZE = 15;

  /** Cola de eventos para que la interfaz muestre avisos. */
  G.events = [];
  function emit(type, data) { G.events.push(Object.assign({ type: type }, data || {})); }
  G.takeEvents = function () { var e = G.events; G.events = []; return e; };

  G.level = function (xp) {
    if (xp == null) xp = M.state.xp;
    var i = 0;
    G.LEVELS.forEach(function (l, j) { if (xp >= l.xp) i = j; });
    var cur = G.LEVELS[i], next = G.LEVELS[i + 1] || null;
    return {
      index: i, name: cur.name, icon: cur.icon, xp: cur.xp, next: next,
      progress: next ? (xp - cur.xp) / (next.xp - cur.xp) : 1
    };
  };

  G.activity = function (d) {
    d = d || M.today();
    var a = M.state.activity[d];
    if (!a) a = M.state.activity[d] = { xp: 0, lessons: 0, reviews: 0, exams: 0, minutes: 0 };
    return a;
  };

  G.addXP = function (n) {
    if (!n) return;
    var before = G.level().index;
    M.state.xp += n;
    G.activity().xp += n;
    var after = G.level();
    if (after.index > before) emit('level', { level: after });
  };

  G.recordAnswer = function (modId, correct) {
    var a = M.state.answers[modId] || (M.state.answers[modId] = { c: 0, t: 0 });
    a.t += 1;
    if (correct) a.c += 1;
  };

  /* ---------- Rachas ---------- */
  /**
   * Revisa la racha al abrir la app o cambiar de día.
   * Si faltó exactamente los días que cubren los protectores, se consumen.
   */
  G.checkStreak = function () {
    var s = M.state.streak, t = M.today();
    if (!s.last || s.current === 0) return;
    var gap = M.dayDiff(s.last, t);
    if (gap <= 1) return;
    var missed = gap - 1;
    if (s.freezes >= missed) {
      for (var i = 1; i <= missed; i++) s.frozenDays.push(M.addDays(s.last, i));
      s.freezes -= missed;
      s.last = M.addDays(t, -1);
      emit('freeze-used', { days: missed });
    } else {
      emit('streak-lost', { days: s.current });
      s.current = 0;
    }
    M.save();
  };

  /** Marca el día como activo (lección, examen o repaso completado). */
  G.markActive = function () {
    G.checkStreak();
    var s = M.state.streak, t = M.today();
    if (s.last === t) return;
    if (s.last && M.dayDiff(s.last, t) === 1 && s.current > 0) s.current += 1;
    else s.current = 1;
    s.last = t;
    if (s.current > s.best) s.best = s.current;
    emit('streak', { days: s.current });
    if (s.current % 7 === 0 && s.freezes < 1) {
      s.freezes = 1;
      emit('freeze-earned', {});
    }
    if (s.current >= 7) G.award('streak7');
    if (s.current >= 30) G.award('streak30');
    if (s.current >= 100) G.award('streak100');
  };

  G.isActiveDay = function (d) {
    var a = M.state.activity[d];
    return !!(a && (a.lessons || a.reviews || a.exams));
  };

  /* ---------- Vidas ---------- */
  G.heartsEnabled = function () { return !!M.state.settings.hearts; };
  G.refreshHearts = function () {
    var h = M.state.hearts, t = M.today();
    if (h.day !== t) { h.count = G.HEARTS_MAX; h.day = t; h.ts = Date.now(); return; }
    if (h.count >= G.HEARTS_MAX) { h.count = G.HEARTS_MAX; h.ts = Date.now(); return; }
    var gained = Math.floor((Date.now() - h.ts) / G.HEART_REGEN_MS);
    if (gained > 0) { h.count = Math.min(G.HEARTS_MAX, h.count + gained); h.ts += gained * G.HEART_REGEN_MS; }
  };
  G.loseHeart = function () {
    if (!G.heartsEnabled()) return;
    var h = M.state.hearts;
    if (h.count >= G.HEARTS_MAX) h.ts = Date.now();
    h.count = Math.max(0, h.count - 1);
  };
  G.gainHeart = function (n) {
    var h = M.state.hearts;
    h.count = Math.min(G.HEARTS_MAX, h.count + (n || 1));
  };
  G.hasHearts = function () { G.refreshHearts(); return !G.heartsEnabled() || M.state.hearts.count > 0; };
  G.nextHeartIn = function () {
    var h = M.state.hearts;
    if (h.count >= G.HEARTS_MAX) return 0;
    return Math.max(0, G.HEART_REGEN_MS - (Date.now() - h.ts));
  };

  /* ---------- Desbloqueo ---------- */
  G.isDone = function (id) { var r = M.state.lessons[id]; return !!(r && r.done); };
  G.examPassed = function (modId) { var e = M.state.exams[modId]; return !!(e && e.passed); };
  G.prevModule = function (mod) {
    var i = M.modules.indexOf(mod);
    return i > 0 ? M.modules[i - 1] : null;
  };
  G.moduleUnlocked = function (mod) {
    if (M.state.debug.unlockAll) return true;
    var prev = G.prevModule(mod);
    return !prev || G.examPassed(prev.id);
  };
  G.newLessonDoneToday = function () { return !!M.state.newLessonDates[M.today()]; };
  G.moduleProgress = function (mod) {
    var done = mod.lessons.filter(function (l) { return G.isDone(l.id); }).length;
    return { done: done, total: mod.lessons.length, pct: mod.lessons.length ? done / mod.lessons.length : 0 };
  };

  /**
   * Estado de una lección:
   *  done | available | tomorrow | locked | pending (sin contenido aún)
   */
  G.lessonStatus = function (L) {
    if (G.isDone(L.id)) return 'done';
    if (!L.content) return 'pending';
    if (M.state.debug.unlockAll) return 'available';
    var mod = M.moduleById[L.modId];
    if (!G.moduleUnlocked(mod)) return 'locked';
    var next = mod.lessons.find(function (l) { return !G.isDone(l.id); });
    if (next !== L) return 'locked';
    if (G.newLessonDoneToday()) return 'tomorrow';
    return 'available';
  };

  /** passed | available | locked | pending */
  G.examStatus = function (mod) {
    if (G.examPassed(mod.id)) return 'passed';
    if (!mod.hasContent) return 'pending';
    if (!G.moduleUnlocked(mod)) return 'locked';
    if (M.state.debug.unlockAll) return 'available';
    var allDone = mod.lessons.every(function (l) { return G.isDone(l.id); });
    return allDone ? 'available' : 'locked';
  };

  G.moduleStatus = function (mod) {
    if (G.examPassed(mod.id)) return 'completed';
    if (!G.moduleUnlocked(mod)) return 'locked';
    if (!mod.hasContent && !mod.lessons.some(function (l) { return l.content; })) return 'pending';
    return 'current';
  };

  /** Qué toca hoy: lección nueva, volver mañana, examen, módulo pendiente o fin. */
  G.daily = function () {
    for (var i = 0; i < M.modules.length; i++) {
      var mod = M.modules[i];
      if (G.examPassed(mod.id)) continue;
      if (!G.moduleUnlocked(mod)) return { type: 'locked', mod: mod };
      var nl = mod.lessons.find(function (l) { return !G.isDone(l.id); });
      if (nl) {
        if (!nl.content) return { type: 'pending', mod: mod, lesson: nl };
        var todayId = M.state.newLessonDates[M.today()];
        if (todayId && !M.state.debug.unlockAll) return { type: 'tomorrow', mod: mod, lesson: nl, todayLesson: M.lessonById[todayId] };
        return { type: 'lesson', mod: mod, lesson: nl };
      }
      if (!mod.hasContent) return { type: 'pending', mod: mod };
      return { type: 'exam', mod: mod };
    }
    return { type: 'finished' };
  };

  /* ---------- Registro de resultados ---------- */
  G.completeLesson = function (L, res) {
    var t = M.today();
    var rec = M.state.lessons[L.id] || { done: false, completions: 0, best: 0 };
    var isNew = !rec.done;
    var pct = res.graded ? res.correct / res.graded : 1;
    var xp = isNew ? G.XP.lessonNew + G.XP.correctNew * res.correct : G.XP.lessonRepeat + G.XP.correctRepeat * res.correct;
    if (res.graded && res.correct === res.graded) xp += G.XP.perfect;
    rec.done = true;
    rec.completions += 1;
    rec.best = Math.max(rec.best || 0, pct);
    rec.last = t;
    if (isNew) { rec.first = t; M.state.newLessonDates[t] = L.id; }
    M.state.lessons[L.id] = rec;
    var a = G.activity();
    a.lessons += 1;
    a.minutes += res.minutes || 0;
    G.markActive();
    G.addXP(xp);
    G.award('first-lesson');
    G.checkAchievements();
    M.save();
    return { xp: xp, isNew: isNew, pct: pct };
  };

  G.completeExam = function (mod, res) {
    var e = M.state.exams[mod.id] || { passed: false, best: 0, attempts: 0 };
    var pct = res.total ? res.correct / res.total : 0;
    var passed = pct >= G.EXAM_PASS;
    var firstPass = passed && !e.passed;
    e.attempts += 1;
    e.best = Math.max(e.best, pct);
    if (passed) { e.passed = true; e.date = e.date || M.today(); }
    M.state.exams[mod.id] = e;
    var a = G.activity();
    a.exams += 1;
    a.minutes += res.minutes || 0;
    G.markActive();
    var xp = firstPass ? G.XP.examPass + res.correct : res.correct;
    G.addXP(xp);
    if (firstPass) {
      M.state.badges['mod' + mod.id] = M.today();
      emit('badge', { badge: G.moduleBadge(mod) });
    }
    G.checkAchievements();
    M.save();
    return { xp: xp, passed: passed, pct: pct, firstPass: firstPass };
  };

  G.completeReview = function (res) {
    var a = G.activity();
    a.reviews += 1;
    a.minutes += res.minutes || 0;
    G.markActive();
    G.addXP(G.XP.reviewCorrect * res.correct);
    if (G.heartsEnabled() && res.total > 0) G.gainHeart(1);
    G.checkAchievements();
    M.save();
    return { xp: G.XP.reviewCorrect * res.correct };
  };

  /* ---------- Insignias ---------- */
  G.ACHIEVEMENTS = {
    'first-lesson': { icon: '🚀', name: 'Primer paso', desc: 'Completa tu primera lección.' },
    'streak7': { icon: '🔥', name: 'Constancia', desc: 'Racha de 7 días.' },
    'streak30': { icon: '⚡', name: 'Disciplina directiva', desc: 'Racha de 30 días.' },
    'streak100': { icon: '💎', name: 'Hábito de élite', desc: 'Racha de 100 días.' },
    'answers100': { icon: '🎯', name: 'Criterio', desc: '100 respuestas correctas.' },
    'notebook10': { icon: '📓', name: 'Directivo reflexivo', desc: '10 reflexiones en el Cuaderno.' },
    'perfect5': { icon: '⭐', name: 'Excelencia', desc: '5 lecciones con el 100 % de aciertos.' },
    'reviews10': { icon: '🧠', name: 'Memoria a largo plazo', desc: '10 sesiones de repaso.' }
  };
  G.moduleBadge = function (mod) {
    return { icon: mod.icon, name: mod.badge, desc: 'Examen aprobado del módulo ' + mod.id + ': ' + mod.title };
  };
  G.award = function (key) {
    if (M.state.badges[key]) return;
    M.state.badges[key] = M.today();
    var b = G.ACHIEVEMENTS[key];
    if (b) emit('badge', { badge: b });
  };
  G.checkAchievements = function () {
    var correct = 0;
    Object.keys(M.state.answers).forEach(function (k) { correct += M.state.answers[k].c; });
    if (correct >= 100) G.award('answers100');
    if (M.state.notebook.length >= 10) G.award('notebook10');
    var perfect = Object.keys(M.state.lessons).filter(function (k) { return M.state.lessons[k].best >= 1; }).length;
    if (perfect >= 5) G.award('perfect5');
    var reviews = 0;
    Object.keys(M.state.activity).forEach(function (k) { reviews += M.state.activity[k].reviews || 0; });
    if (reviews >= 10) G.award('reviews10');
  };

  /* ---------- Cuaderno ---------- */
  G.saveReflection = function (L, kind, question, answer) {
    if (!answer || !answer.trim()) return;
    M.state.notebook.push({
      id: M.uid(), date: M.today(), lessonId: L ? L.id : null, modId: L ? L.modId : null,
      lessonTitle: L ? L.title : '', kind: kind, q: question, a: answer.trim()
    });
    G.checkAchievements();
    M.save();
  };

  /* ---------- Estadísticas ---------- */
  G.stats = function () {
    var days = Object.keys(M.state.activity).filter(G.isActiveDay);
    var minutes = 0, reviews = 0;
    Object.keys(M.state.activity).forEach(function (k) {
      minutes += M.state.activity[k].minutes || 0;
      reviews += M.state.activity[k].reviews || 0;
    });
    var c = 0, t = 0;
    Object.keys(M.state.answers).forEach(function (k) { c += M.state.answers[k].c; t += M.state.answers[k].t; });
    var lessonsDone = Object.keys(M.state.lessons).filter(function (k) { return M.state.lessons[k].done; }).length;
    return {
      activeDays: days.length, minutes: minutes, hours: minutes / 60, reviews: reviews,
      correct: c, answered: t, accuracy: t ? c / t : null, lessonsDone: lessonsDone
    };
  };
})(window.MBA);
