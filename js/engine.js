/* =========================================================
   Motor de lecciones: renderizado de ejercicios y ejecución
   de lecciones, exámenes y sesiones de repaso.

   Tipos de ejercicio admitidos (en content/modulo-XX.js):
   - mcq:   {type, q, options:[...], answer: índice, explain, why?:[por opción]}
   - tf:    {type, q, answer: true|false, explain}
   - order: {type, q, items:[en orden correcto], explain}
   - num:   {type, q, answer: número, tol?: absoluta, tolPct?: % relativa, unit?, explain}
   - match: {type, q, pairs:[[concepto, definición], ...], explain}
   - open:  {type, q, guide}  → se guarda en el Cuaderno del directivo
   ========================================================= */
(function (M) {
  'use strict';

  var E = (M.Engine = {});
  var esc = M.esc;
  var GRADED = { mcq: 1, tf: 1, order: 1, num: 1, match: 1 };
  E.isGraded = function (ex) { return !!GRADED[ex.type]; };

  var TYPE_LABEL = {
    mcq: 'Elige la respuesta correcta', tf: 'Verdadero o falso', order: 'Ordena los pasos',
    num: 'Calcula', match: 'Empareja los conceptos', open: 'Reflexión para tu Cuaderno'
  };

  /* ---------- Parseo numérico tolerante (formato español) ---------- */
  E.parseNumber = function (str) {
    if (str == null) return NaN;
    var s = String(str).trim().replace(/\s/g, '').replace(/[€$%x]/gi, '');
    if (!s) return NaN;
    var hasComma = s.indexOf(',') >= 0, hasDot = s.indexOf('.') >= 0;
    if (hasComma && hasDot) {
      // El último separador es el decimal
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.');
      else s = s.replace(/,/g, '');
    } else if (hasComma) {
      s = s.replace(',', '.');
    } else if (hasDot && /^-?\d{1,3}(\.\d{3})+$/.test(s)) {
      s = s.replace(/\./g, ''); // 1.250.000 → miles
    }
    return Number(s);
  };

  E.numCorrect = function (ex, value) {
    if (isNaN(value)) return false;
    var tol = ex.tol != null ? ex.tol : Math.abs(ex.answer) * ((ex.tolPct != null ? ex.tolPct : 1) / 100);
    if (tol === 0) tol = 1e-9;
    return Math.abs(value - ex.answer) <= tol + 1e-9;
  };

  /* =========================================================
     Renderizadores. Cada uno devuelve {check()} y llama a
     onReady(bool) cuando la respuesta está lista para comprobar.
     check() → {correct: true|false|null, html}
     ========================================================= */
  var R = {};

  R.mcq = function (ex, root, onReady) {
    var sel = null;
    root.innerHTML = '<div class="options">' + ex.options.map(function (o, i) {
      return '<button class="option" data-i="' + i + '"><span class="opt-key">' + String.fromCharCode(65 + i) + '</span><span>' + o + '</span></button>';
    }).join('') + '</div>';
    var btns = root.querySelectorAll('.option');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (root.classList.contains('locked')) return;
        btns.forEach(function (x) { x.classList.remove('selected'); });
        b.classList.add('selected');
        sel = Number(b.dataset.i);
        onReady(true);
      });
    });
    return {
      check: function () {
        var ok = sel === ex.answer;
        btns.forEach(function (b, i) {
          if (i === ex.answer) b.classList.add('correct');
          else if (i === sel) b.classList.add('wrong');
        });
        var html = '';
        if (ex.why && ex.why[sel] && !ok) html += '<p><strong>Tu respuesta:</strong> ' + ex.why[sel] + '</p>';
        if (!ok) html += '<p><strong>Correcta:</strong> ' + ex.options[ex.answer] + '</p>';
        html += '<p>' + (ex.explain || '') + '</p>';
        return { correct: ok, html: html };
      }
    };
  };

  R.tf = function (ex, root, onReady) {
    var sel = null;
    root.innerHTML = '<div class="options tf">' +
      '<button class="option" data-v="1"><span class="opt-key">V</span><span>Verdadero</span></button>' +
      '<button class="option" data-v="0"><span class="opt-key">F</span><span>Falso</span></button></div>';
    var btns = root.querySelectorAll('.option');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (root.classList.contains('locked')) return;
        btns.forEach(function (x) { x.classList.remove('selected'); });
        b.classList.add('selected');
        sel = b.dataset.v === '1';
        onReady(true);
      });
    });
    return {
      check: function () {
        var ok = sel === ex.answer;
        btns.forEach(function (b) {
          var v = b.dataset.v === '1';
          if (v === ex.answer) b.classList.add('correct');
          else if (v === sel) b.classList.add('wrong');
        });
        return { correct: ok, html: '<p><strong>Es ' + (ex.answer ? 'verdadero' : 'falso') + '.</strong> ' + (ex.explain || '') + '</p>' };
      }
    };
  };

  R.num = function (ex, root, onReady) {
    root.innerHTML = '<div class="num-wrap"><input class="num-input" type="text" inputmode="decimal" autocomplete="off" placeholder="Tu respuesta">' +
      (ex.unit ? '<span class="num-unit">' + esc(ex.unit) + '</span>' : '') + '</div>' +
      '<p class="hint">Usa coma o punto para los decimales. ' + (ex.hint ? esc(ex.hint) : '') + '</p>';
    var input = root.querySelector('input');
    input.addEventListener('input', function () { onReady(!isNaN(E.parseNumber(input.value))); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); E._enter && E._enter(); } });
    setTimeout(function () { input.focus(); }, 50);
    return {
      check: function () {
        var v = E.parseNumber(input.value);
        var ok = E.numCorrect(ex, v);
        input.disabled = true;
        input.classList.add(ok ? 'correct' : 'wrong');
        var ans = M.fmtNum(ex.answer, ex.dec != null ? ex.dec : 2) + (ex.unit ? ' ' + ex.unit : '');
        return { correct: ok, html: '<p><strong>Resultado:</strong> ' + esc(ans) + '</p><p>' + (ex.explain || '') + '</p>' };
      }
    };
  };

  R.order = function (ex, root, onReady) {
    var n = ex.items.length;
    var pool = M.shuffle(ex.items.map(function (_, i) { return i; }));
    // Evita que salga ya ordenado
    if (n > 1 && pool.every(function (v, i) { return v === i; })) pool.reverse();
    var picked = [];
    function draw() {
      root.innerHTML =
        '<ol class="order-answer">' + (picked.length ? picked.map(function (i, k) {
          return '<li><button class="chip picked" data-i="' + i + '"><span class="chip-n">' + (k + 1) + '</span>' + ex.items[i] + '</button></li>';
        }).join('') : '<li class="order-empty">Toca los elementos en el orden correcto</li>') + '</ol>' +
        '<div class="order-pool">' + pool.map(function (i) {
          var used = picked.indexOf(i) >= 0;
          return '<button class="chip' + (used ? ' used' : '') + '" data-i="' + i + '"' + (used ? ' disabled' : '') + '>' + ex.items[i] + '</button>';
        }).join('') + '</div>';
      root.querySelectorAll('.order-pool .chip').forEach(function (b) {
        b.addEventListener('click', function () {
          if (root.classList.contains('locked')) return;
          picked.push(Number(b.dataset.i)); draw(); onReady(picked.length === n);
        });
      });
      root.querySelectorAll('.order-answer .chip').forEach(function (b) {
        b.addEventListener('click', function () {
          if (root.classList.contains('locked')) return;
          var i = Number(b.dataset.i);
          picked = picked.filter(function (x) { return x !== i; }); draw(); onReady(picked.length === n);
        });
      });
    }
    draw();
    return {
      check: function () {
        var ok = picked.every(function (v, i) { return v === i; });
        root.querySelectorAll('.order-answer .chip').forEach(function (b, k) {
          b.classList.add(Number(b.dataset.i) === k ? 'correct' : 'wrong');
        });
        var html = ok ? '' : '<p><strong>Orden correcto:</strong></p><ol class="sol-list">' + ex.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ol>';
        return { correct: ok, html: html + '<p>' + (ex.explain || '') + '</p>' };
      }
    };
  };

  R.match = function (ex, root, onReady) {
    var n = ex.pairs.length;
    var rightOrder = M.shuffle(ex.pairs.map(function (_, i) { return i; }));
    var pairs = {};     // izquierda -> derecha
    var selLeft = null;
    root.innerHTML = '<div class="match"><div class="match-col left">' +
      ex.pairs.map(function (p, i) { return '<button class="chip m-left" data-i="' + i + '">' + p[0] + '</button>'; }).join('') +
      '</div><div class="match-col right">' +
      rightOrder.map(function (i) { return '<button class="chip m-right" data-i="' + i + '">' + ex.pairs[i][1] + '</button>'; }).join('') +
      '</div></div><p class="hint">Toca un concepto y después su pareja. Toca una pareja ya formada para deshacerla.</p>';
    var lefts = root.querySelectorAll('.m-left'), rights = root.querySelectorAll('.m-right');
    function paint() {
      var colorOf = {}, k = 0;
      Object.keys(pairs).forEach(function (l) { colorOf[l] = (k++ % 6) + 1; });
      lefts.forEach(function (b) {
        var i = b.dataset.i;
        b.className = 'chip m-left' + (selLeft === i ? ' selected' : '') + (pairs[i] != null ? ' paired c' + colorOf[i] : '');
      });
      rights.forEach(function (b) {
        var j = b.dataset.i, owner = null;
        Object.keys(pairs).forEach(function (l) { if (pairs[l] === j) owner = l; });
        b.className = 'chip m-right' + (owner != null ? ' paired c' + colorOf[owner] : '');
      });
      onReady(Object.keys(pairs).length === n);
    }
    lefts.forEach(function (b) {
      b.addEventListener('click', function () {
        if (root.classList.contains('locked')) return;
        var i = b.dataset.i;
        if (pairs[i] != null) { delete pairs[i]; selLeft = null; }
        else selLeft = selLeft === i ? null : i;
        paint();
      });
    });
    rights.forEach(function (b) {
      b.addEventListener('click', function () {
        if (root.classList.contains('locked')) return;
        var j = b.dataset.i;
        Object.keys(pairs).forEach(function (l) { if (pairs[l] === j) delete pairs[l]; });
        if (selLeft != null) { pairs[selLeft] = j; selLeft = null; }
        paint();
      });
    });
    return {
      check: function () {
        var good = function (l) { return pairs[l] != null && ex.pairs[pairs[l]][1] === ex.pairs[l][1]; };
        var ok = ex.pairs.every(function (_, l) { return good(String(l)); });
        lefts.forEach(function (b) { b.classList.add(good(b.dataset.i) ? 'correct' : 'wrong'); });
        var html = ok ? '' : '<p><strong>Parejas correctas:</strong></p><ul class="sol-list">' +
          ex.pairs.map(function (p) { return '<li><strong>' + p[0] + '</strong> → ' + p[1] + '</li>'; }).join('') + '</ul>';
        return { correct: ok, html: html + '<p>' + (ex.explain || '') + '</p>' };
      }
    };
  };

  R.open = function (ex, root, onReady) {
    root.innerHTML = '<textarea class="open-input" rows="7" placeholder="Escribe tu reflexión como si fueras el director general (mínimo 15 caracteres)…"></textarea>' +
      '<p class="hint">📓 Se guardará en tu Cuaderno del directivo.</p>';
    var ta = root.querySelector('textarea');
    ta.addEventListener('input', function () { onReady(ta.value.trim().length >= 15); });
    return {
      value: function () { return ta.value; },
      check: function () {
        ta.disabled = true;
        return { correct: null, html: '<p><strong>Guardado en tu Cuaderno.</strong></p>' + (ex.guide ? '<p><strong>Una buena respuesta debería considerar:</strong> ' + ex.guide + '</p>' : '') };
      }
    };
  };

  E.renderers = R;

  /* =========================================================
     Runner
     ========================================================= */
  var runner, state;

  function $(sel) { return runner.querySelector(sel); }

  function shell() {
    runner = document.getElementById('runner');
    runner.innerHTML =
      '<header class="runner-top">' +
      '<button class="icon-btn r-close" aria-label="Salir">✕</button>' +
      '<div class="progress"><div class="progress-bar"></div></div>' +
      '<div class="r-hearts"></div>' +
      '</header>' +
      '<div class="runner-scroll"><div class="runner-body"></div></div>' +
      '<footer class="runner-foot"><div class="feedback" hidden></div>' +
      '<div class="foot-actions"><button class="btn btn-ghost r-skip" hidden>Saltar</button><button class="btn btn-primary r-main" disabled>Comprobar</button></div></footer>';
    runner.hidden = false;
    document.body.classList.add('runner-open');
    $('.r-close').addEventListener('click', function () {
      if (state.finished || confirm('¿Salir? Se perderá el progreso de esta sesión.')) close();
    });
    $('.r-main').addEventListener('click', function () { state.onMain && state.onMain(); });
    E._enter = function () { var b = $('.r-main'); if (b && !b.disabled) b.click(); };
  }

  function close() {
    runner.hidden = true;
    runner.innerHTML = '';
    document.body.classList.remove('runner-open');
    E._enter = null;
    var cb = state && state.onClose;
    state = null;
    if (cb) cb();
  }
  E.close = function () { if (state) close(); };

  function drawHearts() {
    var el = $('.r-hearts');
    if (!el) return;
    if (state.mode !== 'lesson' || !M.Game.heartsEnabled()) { el.innerHTML = ''; return; }
    el.innerHTML = '<span class="heart">❤️</span> ' + M.state.hearts.count;
  }

  function setProgress() {
    var total = state.queue.length;
    $('.progress-bar').style.width = Math.round((state.pos / total) * 100) + '%';
  }

  function setMain(label, enabled, cls) {
    var b = $('.r-main');
    b.textContent = label;
    b.disabled = !enabled;
    b.className = 'btn r-main ' + (cls || 'btn-primary');
  }

  function feedback(kind, html) {
    var f = $('.feedback');
    var foot = $('.runner-foot');
    foot.classList.remove('ok', 'ko', 'info');
    if (!kind) { f.hidden = true; f.innerHTML = ''; return; }
    foot.classList.add(kind);
    var title = kind === 'ok' ? M.shuffle(['¡Correcto!', '¡Excelente criterio!', '¡Bien visto!', '¡Exacto!'])[0]
      : kind === 'ko' ? 'No es correcto' : 'Reflexión guardada';
    f.innerHTML = '<div class="fb-title">' + (kind === 'ok' ? '✅ ' : kind === 'ko' ? '❌ ' : '📓 ') + title + '</div><div class="fb-body">' + html + '</div>';
    f.hidden = false;
  }

  function scrollTop() { var s = $('.runner-scroll'); if (s) s.scrollTop = 0; }

  function start(opts) {
    shell();
    state = Object.assign({ pos: 0, results: {}, correct: 0, graded: 0, started: Date.now(), retried: {} }, opts);
    drawHearts();
    next();
  }

  function next() {
    feedback(null);
    $('.r-skip').hidden = true;
    if (state.pos >= state.queue.length) return;
    setProgress();
    scrollTop();
    var step = state.queue[state.pos];
    var body = $('.runner-body');
    body.className = 'runner-body anim-in';
    if (step.kind === 'concept') return stepConcept(step, body);
    if (step.kind === 'case') return stepCase(step, body);
    if (step.kind === 'ex') return stepExercise(step, body);
    if (step.kind === 'summary') return stepSummary(step, body);
    if (step.kind === 'result') return stepResult(step, body);
  }

  function advance() { state.pos += 1; next(); }

  /* ---------- Pasos ---------- */
  function stepConcept(step, body) {
    var L = state.lesson, c = L.content;
    body.innerHTML = '<div class="kicker">Módulo ' + L.modId + ' · Lección ' + L.n + ' · Concepto clave</div>' +
      '<h1 class="r-title">' + esc(L.title) + '</h1>' +
      '<p class="objective">🎯 ' + esc(L.objective) + '</p>' +
      '<article class="prose">' + c.concept + '</article>';
    setMain('Continuar al caso', true);
    state.onMain = advance;
  }

  function stepCase(step, body) {
    var cs = state.lesson.content.caso;
    body.innerHTML = '<div class="kicker">Método del caso</div>' +
      '<h1 class="r-title">' + esc(cs.titulo) + '</h1>' +
      '<div class="case"><h3>Situación</h3><div class="prose">' + cs.situacion + '</div>' +
      '<h3>Dilema directivo</h3><div class="prose">' + cs.dilema + '</div>' +
      '<div class="case-q">🤔 ' + (cs.pregunta || '¿Qué harías tú como director general?') + '</div></div>' +
      '<label class="lbl" for="case-answer">Tu decisión (opcional, se guarda en el Cuaderno)</label>' +
      '<textarea id="case-answer" class="open-input" rows="4" placeholder="Decisión, argumentos y riesgos que asumirías…"></textarea>';
    setMain('Empezar ejercicios', true);
    state.onMain = function () {
      var v = body.querySelector('#case-answer').value;
      if (v.trim()) M.Game.saveReflection(state.lesson, 'caso', cs.titulo + ' — ' + (cs.pregunta || '¿Qué harías tú como director general?'), v);
      advance();
    };
  }

  function stepExercise(step, body) {
    var ex = step.ex;
    var meta = '';
    if (state.mode !== 'lesson' && step.lesson) meta = '<div class="ex-source">' + esc('M' + step.lesson.modId + ' · ' + step.lesson.title) + '</div>';
    body.innerHTML = '<div class="kicker">' + (step.retry ? '🔁 Segunda oportunidad · ' : '') + TYPE_LABEL[ex.type] + '</div>' + meta +
      '<h2 class="ex-q">' + ex.q + '</h2><div class="ex-area"></div>';
    var area = body.querySelector('.ex-area');
    var r = R[ex.type](ex, area, function (ready) { setMain(ex.type === 'open' ? 'Guardar reflexión' : 'Comprobar', ready); });
    setMain(ex.type === 'open' ? 'Guardar reflexión' : 'Comprobar', false);
    state.onMain = function () {
      area.classList.add('locked');
      var res = r.check();
      if (ex.type === 'open') {
        var L = step.lesson || state.lesson;
        M.Game.saveReflection(L, 'reflexion', stripTags(ex.q), r.value());
        feedback('info', res.html);
      } else {
        onGraded(step, res.correct);
        feedback(res.correct ? 'ok' : 'ko', res.html);
      }
      setMain('Continuar', true, res.correct === false ? 'btn-danger' : 'btn-success');
      state.onMain = function () {
        if (state.mode === 'lesson' && M.Game.heartsEnabled() && M.state.hearts.count <= 0) return outOfHearts();
        advance();
      };
      var foot = $('.runner-foot');
      if (foot) foot.scrollIntoView({ block: 'end' });
    };
  }

  function onGraded(step, correct) {
    var key = M.SRS.key(step.lesson.id, step.idx);
    var first = !step.retry;
    if (first) {
      state.graded += 1;
      if (correct) state.correct += 1;
      M.Game.recordAnswer(step.lesson.modId, correct);
    }
    if (state.mode === 'review') {
      M.SRS.review(key, correct);
    } else if (!correct) {
      M.SRS.fail(key);
    }
    if (state.mode === 'lesson' && !correct) {
      M.Game.loseHeart();
      drawHearts();
      if (first && !state.retried[key]) {
        state.retried[key] = true;
        // Reintento antes del resumen final
        state.queue.splice(state.queue.length - 1, 0, Object.assign({}, step, { retry: true }));
      }
    }
    M.save();
  }

  function outOfHearts() {
    state.finished = true;
    var body = $('.runner-body');
    feedback(null);
    body.innerHTML = '<div class="center-block"><div class="big-emoji">💔</div><h1 class="r-title">Te has quedado sin vidas</h1>' +
      '<p>Un buen directivo sabe cuándo parar y revisar. Recupera vidas completando una sesión de <strong>Repaso</strong> (+1 vida) o espera: recuperas 1 vida cada 3 horas y todas al día siguiente.</p>' +
      '<p class="muted">Puedes desactivar las vidas en Ajustes.</p></div>';
    setMain('Volver', true);
    state.onMain = close;
  }

  function stepSummary(step, body) {
    var L = state.lesson;
    var minutes = Math.min(30, Math.max(1, Math.round((Date.now() - state.started) / 60000)));
    var r = M.Game.completeLesson(L, { correct: state.correct, graded: state.graded, minutes: minutes });
    state.finished = true;
    $('.progress-bar').style.width = '100%';
    var pct = Math.round(r.pct * 100);
    body.innerHTML = '<div class="center-block"><div class="big-emoji">' + (pct === 100 ? '🏆' : pct >= 70 ? '🎉' : '💪') + '</div>' +
      '<h1 class="r-title">¡Lección completada!</h1>' +
      '<div class="result-stats"><div><strong>+' + r.xp + '</strong><span>XP</span></div><div><strong>' + pct + ' %</strong><span>aciertos</span></div><div><strong>' + minutes + ' min</strong><span>estudio</span></div></div></div>' +
      '<div class="summary"><h3>3 ideas clave</h3><ol>' + L.content.resumen.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol></div>' +
      (r.isNew ? '<p class="muted center">Mañana se desbloqueará tu siguiente lección. Mientras, puedes repasar las anteriores cuando quieras.</p>' : '');
    setMain('Terminar', true, 'btn-success');
    state.onMain = close;
  }

  function stepResult(step, body) {
    var minutes = Math.min(60, Math.max(1, Math.round((Date.now() - state.started) / 60000)));
    var total = state.graded, correct = state.correct;
    var pct = total ? Math.round(correct / total * 100) : 0;
    state.finished = true;
    $('.progress-bar').style.width = '100%';
    if (state.mode === 'exam') {
      var r = M.Game.completeExam(state.mod, { correct: correct, total: total, minutes: minutes });
      body.innerHTML = '<div class="center-block"><div class="big-emoji">' + (r.passed ? state.mod.icon : '📚') + '</div>' +
        '<h1 class="r-title">' + (r.passed ? '¡Examen aprobado!' : 'Aún no está aprobado') + '</h1>' +
        '<div class="result-stats"><div><strong>' + pct + ' %</strong><span>nota</span></div><div><strong>' + correct + '/' + total + '</strong><span>aciertos</span></div><div><strong>+' + r.xp + '</strong><span>XP</span></div></div>' +
        '<p>' + (r.passed
          ? (r.firstPass ? 'Has ganado la insignia <strong>' + esc(state.mod.badge) + '</strong> y desbloqueado el siguiente módulo.' : 'Ya tenías este módulo aprobado. ¡Buen repaso!')
          : 'Necesitas al menos un 70 %. Las preguntas falladas se han añadido a tu Repaso: trabájalas y vuelve a intentarlo.') + '</p></div>';
    } else {
      var rr = M.Game.completeReview({ correct: correct, total: total, minutes: minutes });
      body.innerHTML = '<div class="center-block"><div class="big-emoji">🧠</div><h1 class="r-title">' + (state.mode === 'review' ? 'Repaso completado' : 'Práctica completada') + '</h1>' +
        '<div class="result-stats"><div><strong>' + correct + '/' + total + '</strong><span>aciertos</span></div><div><strong>+' + rr.xp + '</strong><span>XP</span></div></div>' +
        '<p>' + (state.mode === 'review' ? 'Las preguntas acertadas tardarán más en volver; las falladas volverán mañana.' : 'Las preguntas falladas se han añadido a tu Repaso.') +
        (M.Game.heartsEnabled() && total ? ' Has recuperado 1 vida ❤️.' : '') + '</p></div>';
    }
    setMain('Terminar', true, 'btn-success');
    state.onMain = close;
  }

  function stripTags(s) { var d = document.createElement('div'); d.innerHTML = s; return d.textContent || ''; }

  /* =========================================================
     API pública
     ========================================================= */
  E.startLesson = function (L, onClose) {
    var c = L.content;
    var queue = [{ kind: 'concept' }, { kind: 'case' }];
    c.ex.forEach(function (ex, idx) { queue.push({ kind: 'ex', ex: ex, idx: idx, lesson: L }); });
    queue.push({ kind: 'summary' });
    start({ mode: 'lesson', lesson: L, queue: queue, onClose: onClose });
  };

  /** Preguntas evaluables de un conjunto de lecciones. */
  E.gradedItems = function (lessons) {
    var items = [];
    lessons.forEach(function (L) {
      if (!L.content) return;
      L.content.ex.forEach(function (ex, idx) { if (E.isGraded(ex)) items.push({ kind: 'ex', ex: ex, idx: idx, lesson: L }); });
    });
    return items;
  };

  E.startExam = function (mod, onClose) {
    var items = M.shuffle(E.gradedItems(mod.lessons)).slice(0, M.Game.EXAM_SIZE);
    items.push({ kind: 'result' });
    start({ mode: 'exam', mod: mod, queue: items, onClose: onClose });
  };

  E.startReview = function (keys, onClose) {
    var items = keys.map(M.SRS.resolve).filter(Boolean).map(function (r) {
      return { kind: 'ex', ex: r.ex, idx: r.idx, lesson: r.lesson };
    });
    if (!items.length) return;
    items.push({ kind: 'result' });
    start({ mode: 'review', queue: items, onClose: onClose });
  };

  E.startPractice = function (lessons, n, onClose) {
    var items = M.shuffle(E.gradedItems(lessons)).slice(0, n || 10);
    if (!items.length) return;
    items.push({ kind: 'result' });
    start({ mode: 'practice', queue: items, onClose: onClose });
  };
})(window.MBA);
