/* =========================================================
   Aplicación: vistas, navegación y ajustes.
   ========================================================= */
(function (M) {
  'use strict';

  var G = M.Game, E = M.Engine, S = M.SRS, esc = M.esc;
  var view = document.getElementById('view');
  var currentRoute = 'inicio';
  var lastDay = null;

  var NAV = [
    { id: 'inicio', icon: '🏠', label: 'Inicio' },
    { id: 'repaso', icon: '🧠', label: 'Repaso' },
    { id: 'cuaderno', icon: '📓', label: 'Cuaderno' },
    { id: 'estadisticas', icon: '📈', label: 'Progreso' },
    { id: 'ajustes', icon: '⚙️', label: 'Ajustes' }
  ];

  /* ---------- Utilidades de interfaz ---------- */
  function toast(msg, kind) {
    var box = document.getElementById('toasts');
    var t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.innerHTML = msg;
    box.appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 3600);
    setTimeout(function () { t.remove(); }, 4200);
  }
  M.toast = toast;

  function modal(html, onMount) {
    var m = document.getElementById('modal');
    m.innerHTML = '<div class="modal-backdrop"></div><div class="modal-card" role="dialog" aria-modal="true"><button class="icon-btn modal-x" aria-label="Cerrar">✕</button>' + html + '</div>';
    m.hidden = false;
    var closeFn = function () { m.hidden = true; m.innerHTML = ''; };
    m.querySelector('.modal-backdrop').addEventListener('click', closeFn);
    m.querySelector('.modal-x').addEventListener('click', closeFn);
    m.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeFn); });
    if (onMount) onMount(m, closeFn);
    return closeFn;
  }
  function closeModal() { var m = document.getElementById('modal'); m.hidden = true; m.innerHTML = ''; }

  function pct(x) { return Math.round((x || 0) * 100) + ' %'; }
  function msToHM(ms) {
    var m = Math.ceil(ms / 60000), h = Math.floor(m / 60);
    return (h ? h + ' h ' : '') + (m % 60) + ' min';
  }
  function untilMidnight() {
    var d = new Date(), n = new Date(d); n.setHours(24, 0, 0, 0);
    return n - d;
  }

  function processEvents() {
    G.takeEvents().forEach(function (e) {
      if (e.type === 'streak') toast('🔥 Racha de <strong>' + e.days + (e.days === 1 ? ' día' : ' días') + '</strong>', 'fire');
      else if (e.type === 'freeze-earned') toast('🛡️ ¡Has ganado un <strong>protector de racha</strong>!', 'info');
      else if (e.type === 'freeze-used') toast('🛡️ Tu protector de racha ha salvado tu racha.', 'info');
      else if (e.type === 'streak-lost') toast('Tu racha de ' + e.days + ' días se ha reiniciado. ¡Hoy empieza otra!', 'warn');
      else if (e.type === 'level') celebrate(e.level.icon, '¡Ascenso!', 'Ahora eres <strong>' + esc(e.level.name) + '</strong>.');
      else if (e.type === 'badge') celebrate(e.badge.icon, 'Nueva insignia', '<strong>' + esc(e.badge.name) + '</strong><br>' + esc(e.badge.desc));
    });
  }
  var celebrations = [];
  function celebrate(icon, title, text) {
    celebrations.push({ icon: icon, title: title, text: text });
    if (celebrations.length === 1) showCelebration();
  }
  function showCelebration() {
    var c = celebrations[0];
    if (!c) return;
    modal('<div class="celebrate"><div class="big-emoji pop">' + c.icon + '</div><h2>' + c.title + '</h2><p>' + c.text + '</p><button class="btn btn-primary" data-close>¡Genial!</button></div>', function (m) {
      var obs = new MutationObserver(function () { if (m.hidden) { obs.disconnect(); celebrations.shift(); setTimeout(showCelebration, 200); } });
      obs.observe(m, { attributes: true, attributeFilter: ['hidden'] });
    });
  }

  /* ---------- Cabecera y navegación ---------- */
  function renderTopbar() {
    var lvl = G.level(), s = M.state.streak;
    G.refreshHearts();
    var hearts = G.heartsEnabled()
      ? '<button class="stat-pill hearts" data-go="repaso" title="Vidas">❤️ <strong>' + M.state.hearts.count + '</strong></button>' : '';
    document.getElementById('topbar').innerHTML =
      '<div class="topbar-brand"><span class="brand-logo sm">M</span><strong>MBA Directivo</strong></div>' +
      '<div class="pills">' +
      '<button class="stat-pill fire' + (s.current ? '' : ' off') + '" data-go="estadisticas" title="Racha actual">🔥 <strong>' + s.current + '</strong>' + (s.freezes ? '<span class="freeze" title="Protector de racha disponible">🛡️</span>' : '') + '</button>' +
      '<button class="stat-pill xp" data-go="estadisticas" title="' + esc(lvl.name) + '">' + lvl.icon + ' <strong>' + M.state.xp + '</strong> XP</button>' +
      hearts + '</div>' +
      (M.state.debug.dayOffset ? '<div class="debug-flag">🧪 ' + esc(M.today()) + '</div>' : '');
    document.querySelectorAll('#topbar [data-go]').forEach(function (b) {
      b.addEventListener('click', function () { location.hash = '#/' + b.dataset.go; });
    });
  }

  function renderNav() {
    var due = S.dueKeys().length;
    var html = NAV.map(function (n) {
      var badge = n.id === 'repaso' && due ? '<span class="nav-badge">' + due + '</span>' : '';
      return '<a href="#/' + n.id + '" class="nav-item' + (currentRoute === n.id || (n.id === 'inicio' && currentRoute === 'modulo') ? ' active' : '') + '"><span class="nav-ico">' + n.icon + badge + '</span><span class="nav-lbl">' + n.label + '</span></a>';
    }).join('');
    document.getElementById('nav-side').innerHTML = html;
    document.getElementById('nav-tab').innerHTML = html;
  }

  /* ---------- Vistas ---------- */
  var V = {};

  V.inicio = function () {
    var d = G.daily(), lvl = G.level(), name = M.state.profile.name;
    var h = new Date().getHours();
    var saludo = h < 13 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches';
    var html = '<section class="hello"><h1>' + saludo + (name ? ', ' + esc(name) : '') + '</h1><p class="muted">' + esc(M.humanDate(M.today(), true)) + '</p></section>';

    html += '<div class="grid-2">' + dailyCard(d) + sideCards(lvl) + '</div>';

    html += '<section><h2 class="section-title">Mapa del programa</h2><p class="muted">12 módulos · ~12 meses · aprueba cada examen (≥ 70 %) para desbloquear el siguiente.</p><div class="modmap">' +
      M.modules.map(moduleCard).join('') + '</div></section>';
    view.innerHTML = html;
    bindCommon();
    var go = view.querySelector('[data-start-daily]');
    if (go) go.addEventListener('click', function () { openLesson(d.lesson); });
    var ex = view.querySelector('[data-start-exam]');
    if (ex) ex.addEventListener('click', function () { openExam(d.mod); });
  };

  function dailyCard(d) {
    var inner;
    if (d.type === 'lesson') {
      var L = d.lesson;
      inner = '<div class="kicker">⭐ Lección del día · Módulo ' + L.modId + '</div><h2>' + esc(L.title) + '</h2><p>' + esc(L.objective) + '</p>' +
        '<div class="row"><button class="btn btn-primary btn-lg" data-start-daily>Empezar lección</button><span class="muted">≈ ' + (L.content.minutes || 12) + ' min</span></div>';
    } else if (d.type === 'tomorrow') {
      inner = '<div class="kicker">✅ Objetivo de hoy cumplido</div><h2>Has completado «' + esc(d.todayLesson ? d.todayLesson.title : 'la lección de hoy') + '»</h2>' +
        '<p>La siguiente lección, <strong>' + esc(d.lesson.title) + '</strong>, se desbloquea mañana (en ' + msToHM(untilMidnight()) + '). Mientras, consolida con el Repaso o repite lecciones anteriores.</p>' +
        '<div class="row"><a class="btn btn-secondary" href="#/repaso">Ir a Repaso</a><a class="btn btn-ghost" href="#/modulo/' + d.mod.id + '">Ver módulo</a></div>';
    } else if (d.type === 'exam') {
      inner = '<div class="kicker">🏁 Examen de módulo</div><h2>' + esc(d.mod.title) + '</h2><p>Has completado todas las lecciones. Aprueba el examen (≥ 70 %) para ganar la insignia <strong>' + esc(d.mod.badge) + '</strong> y desbloquear el siguiente módulo.</p>' +
        '<button class="btn btn-primary btn-lg" data-start-exam>Hacer el examen</button>';
    } else if (d.type === 'pending') {
      inner = '<div class="kicker">🛠️ Módulo ' + d.mod.id + ' en preparación</div><h2>' + esc(d.mod.title) + '</h2><p>El temario de este módulo está listo, pero su contenido aún no se ha generado. Pide a Claude: <code>genera el módulo ' + d.mod.id + '</code>.</p>' +
        '<a class="btn btn-secondary" href="#/modulo/' + d.mod.id + '">Ver temario</a>';
    } else if (d.type === 'finished') {
      inner = '<div class="kicker">👑 Programa completado</div><h2>¡Enhorabuena, CEO!</h2><p>Has completado los 12 módulos. Sigue repasando para mantener tu criterio afilado.</p>';
    } else {
      inner = '<h2>Módulo bloqueado</h2><p>Aprueba el examen del módulo anterior.</p>';
    }
    return '<section class="card daily daily-' + d.type + '">' + inner + '</section>';
  }

  function sideCards(lvl) {
    var st = S.stats();
    var next = lvl.next ? (lvl.next.xp - M.state.xp) + ' XP para ' + esc(lvl.next.name) : 'Nivel máximo alcanzado';
    return '<div class="stack">' +
      '<section class="card level-card"><div class="lvl-ico">' + lvl.icon + '</div><div class="grow"><div class="kicker">Nivel ' + (lvl.index + 1) + ' de ' + G.LEVELS.length + '</div><h3>' + esc(lvl.name) + '</h3>' +
      '<div class="bar"><div style="width:' + Math.round(lvl.progress * 100) + '%"></div></div><small class="muted">' + next + '</small></div></section>' +
      '<a class="card review-card" href="#/repaso"><div class="lvl-ico">🧠</div><div class="grow"><div class="kicker">Repaso espaciado</div><h3>' +
      (st.due ? st.due + ' pregunta' + (st.due === 1 ? '' : 's') + ' para hoy' : 'Nada pendiente hoy') + '</h3><small class="muted">' + st.total + ' en seguimiento · ' + st.mastered + ' dominadas</small></div><span class="chev">›</span></a>' +
      '</div>';
  }

  function moduleCard(mod) {
    var st = G.moduleStatus(mod), p = G.moduleProgress(mod);
    var chip = { completed: '<span class="chip-s ok">🏅 Completado</span>', current: '<span class="chip-s cur">En curso</span>', locked: '<span class="chip-s lock">🔒 Bloqueado</span>', pending: '<span class="chip-s pend">Próximamente</span>' }[st];
    if (st === 'current' && !mod.hasContent) chip = '<span class="chip-s pend">En preparación</span>';
    return '<a class="modcard st-' + st + '" href="#/modulo/' + mod.id + '">' +
      '<div class="mod-ico">' + (st === 'locked' ? '🔒' : mod.icon) + '</div>' +
      '<div class="grow"><div class="kicker">Módulo ' + mod.id + ' · ' + esc(mod.periodo) + '</div><h3>' + esc(mod.title) + '</h3>' +
      '<div class="bar sm"><div style="width:' + Math.round(p.pct * 100) + '%"></div></div><small class="muted">' + p.done + '/' + p.total + ' lecciones</small></div>' + chip + '</a>';
  }

  V.modulo = function (arg) {
    var mod = M.moduleById[Number(arg)];
    if (!mod) return V.inicio();
    var p = G.moduleProgress(mod), unlocked = G.moduleUnlocked(mod);
    var exam = M.state.exams[mod.id];
    var html = '<a class="back" href="#/inicio">‹ Mapa del programa</a>' +
      '<section class="mod-head card"><div class="mod-ico lg">' + mod.icon + '</div><div class="grow"><div class="kicker">Módulo ' + mod.id + ' · ' + esc(mod.periodo) + '</div><h1>' + esc(mod.title) + '</h1><p>' + esc(mod.desc) + '</p>' +
      '<div class="bar"><div style="width:' + Math.round(p.pct * 100) + '%"></div></div><small class="muted">' + p.done + '/' + p.total + ' lecciones' + (exam ? ' · examen: mejor nota ' + pct(exam.best) : '') + '</small></div></section>';
    if (!unlocked) html += '<div class="notice">🔒 Aprueba el examen del módulo ' + G.prevModule(mod).id + ' para desbloquear este módulo. Puedes consultar el temario.</div>';
    if (!mod.hasContent) html += '<div class="notice">🛠️ El contenido de este módulo aún no se ha generado. Pide a Claude: <code>genera el módulo ' + mod.id + '</code>. Aquí tienes el temario detallado.</div>';
    html += '<details class="card objectives"' + (mod.hasContent ? '' : ' open') + '><summary>Objetivos del módulo</summary><ul>' + mod.objetivos.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></details>';

    var offsets = [0, 1, 2, 1, 0, -1, -2, -1];
    html += '<div class="path">' + mod.lessons.map(function (L, i) {
      var s = G.lessonStatus(L);
      var ico = { done: '✓', available: '★', tomorrow: '⏳', locked: '🔒', pending: '…' }[s];
      return '<div class="path-row" style="--x:' + offsets[i % 8] + '"><button class="node st-' + s + '" data-lesson="' + L.id + '" aria-label="Lección ' + L.n + '">' + ico + '</button>' +
        '<button class="node-lbl" data-lesson="' + L.id + '"><small>Lección ' + L.n + '</small>' + esc(L.title) + '</button></div>';
    }).join('') +
      '<div class="path-row" style="--x:0"><button class="node exam st-' + G.examStatus(mod) + '" data-exam="' + mod.id + '">' + (G.examPassed(mod.id) ? mod.icon : '🏆') + '</button><button class="node-lbl" data-exam="' + mod.id + '"><small>Examen del módulo</small>' + esc(mod.badge) + '</button></div></div>';
    view.innerHTML = html;
    bindCommon();
    view.querySelectorAll('[data-lesson]').forEach(function (b) {
      b.addEventListener('click', function () { lessonModal(M.lessonById[b.dataset.lesson]); });
    });
    view.querySelectorAll('[data-exam]').forEach(function (b) {
      b.addEventListener('click', function () { examModal(mod); });
    });
  };

  function lessonModal(L) {
    var s = G.lessonStatus(L), rec = M.state.lessons[L.id];
    var body = '<div class="kicker">Módulo ' + L.modId + ' · Lección ' + L.n + '</div><h2>' + esc(L.title) + '</h2><p>🎯 ' + esc(L.objective) + '</p>';
    var action = '';
    if (s === 'done') {
      body += '<p class="muted">Completada el ' + esc(M.humanDate(rec.first)) + ' · mejor resultado ' + pct(rec.best) + ' · ' + rec.completions + ' vez/veces.</p>';
      action = '<button class="btn btn-secondary" data-go-lesson>Repasar lección</button>';
    } else if (s === 'available') {
      action = '<button class="btn btn-primary" data-go-lesson>Empezar lección</button>';
    } else if (s === 'tomorrow') {
      body += '<div class="notice">⏳ Ya has completado tu lección nueva de hoy. Esta se desbloquea mañana (en ' + msToHM(untilMidnight()) + ').</div>';
    } else if (s === 'pending') {
      body += '<div class="notice">🛠️ Contenido pendiente de generar. Pide a Claude: <code>genera el módulo ' + L.modId + '</code>.</div>';
    } else {
      body += '<div class="notice">🔒 ' + (G.moduleUnlocked(M.moduleById[L.modId]) ? 'Completa antes las lecciones anteriores.' : 'Aprueba el examen del módulo anterior.') + '</div>';
    }
    modal(body + '<div class="row end">' + action + '<button class="btn btn-ghost" data-close>Cerrar</button></div>', function (m, closeFn) {
      var b = m.querySelector('[data-go-lesson]');
      if (b) b.addEventListener('click', function () { closeFn(); openLesson(L); });
    });
  }

  function examModal(mod) {
    var s = G.examStatus(mod), e = M.state.exams[mod.id];
    var n = Math.min(G.EXAM_SIZE, E.gradedItems(mod.lessons).length);
    var body = '<div class="kicker">Examen · Módulo ' + mod.id + '</div><h2>' + esc(mod.title) + '</h2>' +
      '<p>' + n + ' preguntas aleatorias de todo el módulo. Necesitas al menos un <strong>70 %</strong>. Sin vidas: puedes repetirlo las veces que quieras.</p>' +
      (e ? '<p class="muted">Intentos: ' + e.attempts + ' · mejor nota: ' + pct(e.best) + (e.passed ? ' · ✅ aprobado' : '') + '</p>' : '');
    var action = '';
    if (s === 'available' || s === 'passed') action = '<button class="btn btn-primary" data-go-exam>' + (s === 'passed' ? 'Repetir examen' : 'Empezar examen') + '</button>';
    else if (s === 'pending') body += '<div class="notice">🛠️ El módulo aún no tiene contenido generado.</div>';
    else body += '<div class="notice">🔒 Completa todas las lecciones del módulo para desbloquear el examen.</div>';
    modal(body + '<div class="row end">' + action + '<button class="btn btn-ghost" data-close>Cerrar</button></div>', function (m, closeFn) {
      var b = m.querySelector('[data-go-exam]');
      if (b) b.addEventListener('click', function () { closeFn(); openExam(mod); });
    });
  }

  function openLesson(L) {
    if (!L || !L.content) return;
    if (!G.hasHearts()) {
      modal('<div class="celebrate"><div class="big-emoji">💔</div><h2>Sin vidas</h2><p>Completa una sesión de Repaso para recuperar 1 vida, o espera ' + msToHM(G.nextHeartIn()) + '. También puedes desactivar las vidas en Ajustes.</p><div class="row center"><a class="btn btn-primary" href="#/repaso" data-close>Ir a Repaso</a></div></div>');
      return;
    }
    E.startLesson(L, refresh);
  }
  function openExam(mod) { E.startExam(mod, refresh); }

  /* ---------- Repaso ---------- */
  V.repaso = function () {
    var st = S.stats(), due = S.dueKeys();
    var doneLessons = M.allLessons.filter(function (L) { return L.content && G.isDone(L.id); });
    var html = '<h1 class="page-title">Repaso espaciado</h1><p class="muted">Las preguntas que fallas vuelven en días posteriores. Cada acierto amplía el intervalo (1 → 3 → 7 → 18 días…); cada fallo la devuelve a mañana.</p>' +
      '<div class="stat-grid">' + statBox('Para hoy', st.due, '📌') + statBox('En aprendizaje', st.learning, '🌱') + statBox('Dominadas', st.mastered, '🌳') +
      statBox('Próxima', st.next ? M.humanDate(st.next).replace(/ de \d{4}$/, '') : '—', '📅') + '</div>';
    if (due.length) {
      html += '<section class="card"><h2>Sesión de hoy</h2><p>' + Math.min(due.length, S.SESSION_SIZE) + ' preguntas' + (due.length > S.SESSION_SIZE ? ' (de ' + due.length + ' pendientes)' : '') + '. ' + (G.heartsEnabled() ? 'Al terminar recuperas 1 vida ❤️.' : '') + '</p>' +
        '<button class="btn btn-primary btn-lg" data-review>Empezar repaso</button></section>' +
        '<section><h3 class="section-title">Pendientes</h3><ul class="list">' + due.slice(0, 30).map(function (k) {
          var r = S.resolve(k), c = M.state.srs[k];
          return '<li><div class="list-main">' + esc(stripTags(r.ex.q)).slice(0, 140) + '</div><small class="muted">M' + r.lesson.modId + ' · ' + esc(r.lesson.title) + ' · fallos: ' + c.lapses + '</small></li>';
        }).join('') + '</ul></section>';
    } else {
      html += '<section class="card"><h2>¡Al día! 🎉</h2><p>No tienes preguntas pendientes hoy.' + (doneLessons.length ? ' Puedes hacer una práctica libre con preguntas de las lecciones que ya has completado.' : ' Completa lecciones para empezar a construir tu repaso.') + '</p>' +
        (doneLessons.length ? '<button class="btn btn-secondary" data-practice>Práctica libre (10 preguntas)</button>' : '') + '</section>';
    }
    view.innerHTML = html;
    var b = view.querySelector('[data-review]');
    if (b) b.addEventListener('click', function () { E.startReview(due.slice(0, S.SESSION_SIZE), refresh); });
    var p = view.querySelector('[data-practice]');
    if (p) p.addEventListener('click', function () { E.startPractice(doneLessons, 10, refresh); });
  };

  function statBox(label, value, icon) {
    return '<div class="stat-box"><span class="stat-ico">' + icon + '</span><strong>' + value + '</strong><small>' + label + '</small></div>';
  }
  function stripTags(s) { var d = document.createElement('div'); d.innerHTML = s; return d.textContent || ''; }

  /* ---------- Cuaderno ---------- */
  V.cuaderno = function () {
    var nb = M.state.notebook.slice().reverse();
    var html = '<h1 class="page-title">Cuaderno del directivo</h1><p class="muted">Tus decisiones en los casos y tus reflexiones. Relee tu propia evolución: es la parte más valiosa del programa.</p>' +
      '<div class="row"><input class="search" type="search" placeholder="Buscar en el cuaderno…" id="nb-search">' +
      (nb.length ? '<button class="btn btn-secondary" id="nb-export">Exportar (.md)</button>' : '') + '</div>';
    if (!nb.length) html += '<section class="card empty"><div class="big-emoji">📓</div><p>Aún no hay entradas. Cada lección incluye una reflexión abierta que se guardará aquí.</p></section>';
    html += '<div id="nb-list">' + nb.map(function (e) {
      return '<article class="card nb-entry" data-id="' + e.id + '"><div class="kicker">' + (e.kind === 'caso' ? '⚖️ Decisión en caso' : '💭 Reflexión') + ' · ' + esc(M.humanDate(e.date)) + (e.modId ? ' · M' + e.modId + ' · ' + esc(e.lessonTitle) : '') + '</div>' +
        '<h3>' + esc(e.q) + '</h3><div class="nb-a">' + esc(e.a).replace(/\n/g, '<br>') + '</div>' +
        '<div class="row end"><button class="btn btn-ghost sm" data-edit>Editar</button><button class="btn btn-ghost sm danger" data-del>Eliminar</button></div></article>';
    }).join('') + '</div>';
    view.innerHTML = html;
    var search = document.getElementById('nb-search');
    search.addEventListener('input', function () {
      var q = search.value.toLowerCase();
      view.querySelectorAll('.nb-entry').forEach(function (a) { a.hidden = q && a.textContent.toLowerCase().indexOf(q) < 0; });
    });
    var ex = document.getElementById('nb-export');
    if (ex) ex.addEventListener('click', exportNotebook);
    view.querySelectorAll('.nb-entry').forEach(function (art) {
      var id = art.dataset.id;
      var entry = M.state.notebook.find(function (x) { return x.id === id; });
      art.querySelector('[data-del]').addEventListener('click', function () {
        if (!confirm('¿Eliminar esta entrada del cuaderno?')) return;
        M.state.notebook = M.state.notebook.filter(function (x) { return x.id !== id; });
        M.save(); V.cuaderno();
      });
      art.querySelector('[data-edit]').addEventListener('click', function () {
        var box = art.querySelector('.nb-a');
        box.innerHTML = '<textarea class="open-input" rows="6">' + esc(entry.a) + '</textarea><div class="row end"><button class="btn btn-primary sm" data-save>Guardar</button></div>';
        box.querySelector('[data-save]').addEventListener('click', function () {
          var v = box.querySelector('textarea').value.trim();
          if (v) { entry.a = v; entry.edited = M.today(); M.save(); }
          V.cuaderno();
        });
      });
    });
  };

  function exportNotebook() {
    var md = '# Cuaderno del directivo\n\n';
    M.state.notebook.forEach(function (e) {
      md += '## ' + e.q + '\n\n*' + M.humanDate(e.date) + (e.modId ? ' · Módulo ' + e.modId + ' · ' + e.lessonTitle : '') + '*\n\n' + e.a + '\n\n---\n\n';
    });
    M.downloadFile('cuaderno-del-directivo-' + M.fmtDate(new Date()) + '.md', md, 'text/markdown');
  }

  /* ---------- Estadísticas ---------- */
  V.estadisticas = function () {
    var st = G.stats(), s = M.state.streak, lvl = G.level(), srs = S.stats();
    var html = '<h1 class="page-title">Tu progreso</h1>' +
      '<div class="stat-grid">' +
      statBox('Racha actual', s.current + ' d', '🔥') + statBox('Récord', s.best + ' d', '🏅') +
      statBox('Protector', s.freezes ? 'Sí' : 'No', '🛡️') + statBox('Días activos', st.activeDays, '📅') +
      statBox('XP total', M.state.xp, '⭐') + statBox('Nivel', esc(lvl.name), lvl.icon) +
      statBox('Lecciones', st.lessonsDone + '/' + M.allLessons.length, '📘') + statBox('Horas de estudio', M.fmtNum(st.hours, 1), '⏱️') +
      statBox('Precisión', st.accuracy == null ? '—' : pct(st.accuracy), '🎯') + statBox('Respuestas', st.answered, '✍️') +
      statBox('En repaso', srs.total, '🧠') + statBox('Reflexiones', M.state.notebook.length, '📓') +
      '</div>';

    html += '<section class="card"><h2>Calendario de actividad</h2>' + calendar() +
      '<div class="legend"><span>Menos</span><i class="cell l0"></i><i class="cell l1"></i><i class="cell l2"></i><i class="cell l3"></i><i class="cell l4"></i><span>Más</span><i class="cell frozen"></i><span>Protector usado</span></div></section>';

    html += '<section class="card"><h2>Precisión por módulo</h2><div class="acc-list">' + M.modules.map(function (mod) {
      var a = M.state.answers[mod.id];
      var v = a && a.t ? a.c / a.t : null;
      return '<div class="acc-row"><span class="acc-lbl">' + mod.icon + ' M' + mod.id + ' · ' + esc(mod.short) + '</span><div class="bar"><div class="' + (v == null ? '' : v >= 0.8 ? 'good' : v >= 0.6 ? 'mid' : 'low') + '" style="width:' + (v == null ? 0 : Math.round(v * 100)) + '%"></div></div><span class="acc-val">' + (v == null ? '—' : pct(v) + ' <small>(' + a.t + ')</small>') + '</span></div>';
    }).join('') + '</div></section>';

    var ach = Object.keys(G.ACHIEVEMENTS).map(function (k) { return { key: k, b: G.ACHIEVEMENTS[k] }; });
    html += '<section class="card"><h2>Insignias</h2><h3 class="section-sub">Módulos</h3><div class="badges">' + M.modules.map(function (mod) {
      var got = M.state.badges['mod' + mod.id];
      return '<div class="badge' + (got ? ' got' : '') + '" title="' + esc(mod.badge) + '"><span>' + mod.icon + '</span><small>' + esc(mod.badge) + '</small></div>';
    }).join('') + '</div><h3 class="section-sub">Logros</h3><div class="badges">' + ach.map(function (a) {
      var got = M.state.badges[a.key];
      return '<div class="badge' + (got ? ' got' : '') + '" title="' + esc(a.b.desc) + '"><span>' + a.b.icon + '</span><small>' + esc(a.b.name) + '</small></div>';
    }).join('') + '</div></section>';
    view.innerHTML = html;
    var cal = view.querySelector('.cal-scroll');
    if (cal) cal.scrollLeft = cal.scrollWidth;
  };

  function calendar() {
    var t = M.today(), weeks = 26;
    var dow = (M.parseDate(t).getDay() + 6) % 7; // lunes = 0
    var start = M.addDays(t, -dow - (weeks - 1) * 7);
    var frozen = {};
    M.state.streak.frozenDays.forEach(function (d) { frozen[d] = 1; });
    var cells = '', months = '';
    var lastMonth = -1;
    for (var w = 0; w < weeks; w++) {
      var wd = M.addDays(start, w * 7), mm = M.parseDate(wd).getMonth();
      months += '<span>' + (mm !== lastMonth ? M.MESES[mm].slice(0, 3) : '') + '</span>';
      lastMonth = mm;
      for (var d = 0; d < 7; d++) {
        var day = M.addDays(start, w * 7 + d);
        var a = M.state.activity[day];
        var xp = a && G.isActiveDay(day) ? Math.max(1, a.xp) : 0;
        var lv = xp === 0 ? 0 : xp <= 20 ? 1 : xp <= 40 ? 2 : xp <= 80 ? 3 : 4;
        var cls = 'cell l' + lv + (frozen[day] && !lv ? ' frozen' : '') + (day === t ? ' today' : '') + (day > t ? ' future' : '');
        cells += '<i class="' + cls + '" title="' + esc(M.humanDate(day)) + (a ? ' · ' + a.xp + ' XP · ' + (a.lessons || 0) + ' lecc. · ' + (a.minutes || 0) + ' min' : '') + '"></i>';
      }
    }
    return '<div class="cal-scroll"><div class="cal-months" style="grid-template-columns:repeat(' + weeks + ',var(--cell))">' + months + '</div>' +
      '<div class="cal-wrap"><div class="cal-days"><span>L</span><span></span><span>X</span><span></span><span>V</span><span></span><span>D</span></div><div class="cal">' + cells + '</div></div></div>';
  }

  /* ---------- Ajustes ---------- */
  var versionTaps = 0;
  V.ajustes = function () {
    var st = M.state, dbg = st.debug;
    var html = '<h1 class="page-title">Ajustes</h1>' +
      '<section class="card"><h2>Perfil</h2><label class="lbl" for="set-name">Tu nombre</label><input id="set-name" class="text-input" maxlength="40" value="' + esc(st.profile.name) + '" placeholder="¿Cómo quieres que te llamemos?"></section>' +
      '<section class="card"><h2>Preferencias</h2>' +
      '<label class="switch-row"><span><strong>Vidas (corazones)</strong><small>Pierdes una vida por fallo en las lecciones; se recuperan con el tiempo o haciendo Repaso.</small></span><input type="checkbox" id="set-hearts"' + (st.settings.hearts ? ' checked' : '') + '><i class="switch"></i></label>' +
      '<label class="lbl" for="set-theme">Tema</label><select id="set-theme" class="text-input"><option value="auto">Automático (sistema)</option><option value="light">Claro</option><option value="dark">Oscuro</option></select></section>' +
      '<section class="card"><h2>Copia de seguridad</h2><p class="muted">Tu progreso se guarda automáticamente en este navegador (localStorage). Exporta un archivo JSON de vez en cuando, o para pasarlo a otro dispositivo.</p>' +
      (M.storageOk ? '' : '<div class="notice">⚠️ El navegador no permite guardar datos (¿modo privado?). Exporta tu progreso antes de cerrar.</div>') +
      '<div class="row"><button class="btn btn-primary" id="exp">⬇️ Exportar progreso</button><button class="btn btn-secondary" id="imp">⬆️ Importar progreso</button><input type="file" id="imp-file" accept=".json,application/json" hidden></div></section>' +
      '<section class="card danger-zone"><h2>Zona de peligro</h2><p class="muted">Borra todo tu progreso, rachas y cuaderno. Exporta antes una copia.</p><button class="btn btn-danger" id="reset">Borrar todo el progreso</button></section>' +
      '<p class="version" id="version">MBA Directivo · versión ' + M.VERSION + ' · ' + M.allLessons.filter(function (l) { return l.content; }).length + ' lecciones disponibles</p>';

    if (dbg.visible) {
      html += '<section class="card debug"><h2>🧪 Modo de prueba</h2><p class="muted">Simula el paso de los días para probar racha, protector, desbloqueo diario y repaso. No lo uses en tu progreso real (o exporta antes una copia).</p>' +
        '<p><strong>Fecha simulada:</strong> ' + esc(M.humanDate(M.today(), true)) + ' <span class="muted">(desplazamiento: ' + (dbg.dayOffset > 0 ? '+' : '') + dbg.dayOffset + ' días)</span></p>' +
        '<div class="row wrap"><button class="btn btn-secondary sm" data-off="-1">−1 día</button><button class="btn btn-secondary sm" data-off="1">+1 día</button><button class="btn btn-secondary sm" data-off="2">+2 días (salta uno)</button><button class="btn btn-secondary sm" data-off="7">+7 días</button><button class="btn btn-ghost sm" data-off="0">Volver a hoy</button></div>' +
        '<label class="switch-row"><span><strong>Desbloquear todo</strong><small>Permite abrir cualquier lección, módulo o examen.</small></span><input type="checkbox" id="dbg-unlock"' + (dbg.unlockAll ? ' checked' : '') + '><i class="switch"></i></label>' +
        '<div class="row wrap"><button class="btn btn-secondary sm" id="dbg-fill">Rellenar vidas</button><button class="btn btn-secondary sm" id="dbg-empty">Vaciar vidas</button><button class="btn btn-secondary sm" id="dbg-srs">Adelantar todo el repaso a hoy</button><button class="btn btn-ghost sm" id="dbg-hide">Ocultar modo de prueba</button></div>' +
        '<p class="muted small">Estado: racha ' + st.streak.current + ' · última actividad ' + esc(st.streak.last || '—') + ' · protectores ' + st.streak.freezes + ' · vidas ' + st.hearts.count + '</p></section>';
    }
    view.innerHTML = html;
    document.getElementById('set-theme').value = st.settings.theme || 'auto';

    document.getElementById('set-name').addEventListener('change', function (e) { st.profile.name = e.target.value.trim(); M.save(); toast('Nombre guardado'); });
    document.getElementById('set-hearts').addEventListener('change', function (e) { st.settings.hearts = e.target.checked; M.save(); renderTopbar(); });
    document.getElementById('set-theme').addEventListener('change', function (e) { st.settings.theme = e.target.value; M.save(); applyTheme(); });
    document.getElementById('exp').addEventListener('click', function () { M.exportProgress(); toast('Progreso exportado'); });
    var file = document.getElementById('imp-file');
    document.getElementById('imp').addEventListener('click', function () { file.click(); });
    file.addEventListener('change', function () {
      if (!file.files[0]) return;
      if (!confirm('Importar sustituirá tu progreso actual por el del archivo. ¿Continuar?')) { file.value = ''; return; }
      M.importProgress(file.files[0], function (err) {
        if (err) { toast('❌ ' + esc(err.message), 'warn'); return; }
        toast('✅ Progreso importado correctamente');
        applyTheme(); refresh();
      });
    });
    document.getElementById('reset').addEventListener('click', function () {
      if (!confirm('¿Seguro que quieres borrar TODO tu progreso? Esta acción no se puede deshacer.')) return;
      if (!confirm('Última confirmación: se borrarán lecciones, rachas, XP y cuaderno.')) return;
      M.resetProgress(); applyTheme(); toast('Progreso borrado'); refresh();
    });
    document.getElementById('version').addEventListener('click', function () {
      versionTaps++;
      if (versionTaps >= 5 && !st.debug.visible) { st.debug.visible = true; M.save(); versionTaps = 0; toast('🧪 Modo de prueba activado'); V.ajustes(); }
    });

    if (dbg.visible) {
      view.querySelectorAll('[data-off]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = Number(b.dataset.off);
          dbg.dayOffset = v === 0 ? 0 : dbg.dayOffset + v;
          G.refreshHearts(); G.checkStreak(); M.save();
          refresh();
        });
      });
      document.getElementById('dbg-unlock').addEventListener('change', function (e) { dbg.unlockAll = e.target.checked; M.save(); refresh(); });
      document.getElementById('dbg-fill').addEventListener('click', function () { st.hearts.count = G.HEARTS_MAX; M.save(); refresh(); });
      document.getElementById('dbg-empty').addEventListener('click', function () { st.hearts.count = 0; st.hearts.ts = Date.now(); M.save(); refresh(); });
      document.getElementById('dbg-srs').addEventListener('click', function () {
        Object.keys(st.srs).forEach(function (k) { st.srs[k].due = M.today(); });
        M.save(); toast('Repaso adelantado: ' + Object.keys(st.srs).length + ' preguntas'); refresh();
      });
      document.getElementById('dbg-hide').addEventListener('click', function () { dbg.visible = false; M.save(); refresh(); });
    }
  };

  /* ---------- Bienvenida ---------- */
  function welcome() {
    modal('<div class="celebrate"><div class="big-emoji">🎓</div><h2>Bienvenido a MBA Directivo</h2>' +
      '<p>Un programa de ~12 meses inspirado en los MBA de élite para prepararte para la alta dirección. Cada día se desbloquea <strong>una lección nueva</strong> de 10–15 minutos: concepto, caso, ejercicios y reflexión.</p>' +
      '<label class="lbl" for="w-name">¿Cómo te llamas?</label><input id="w-name" class="text-input" maxlength="40" placeholder="Tu nombre (opcional)">' +
      '<div class="row center"><button class="btn btn-primary btn-lg" id="w-go">Empezar el programa</button></div></div>', function (m, closeFn) {
      m.querySelector('#w-go').addEventListener('click', function () {
        M.state.profile.name = m.querySelector('#w-name').value.trim();
        M.state.profile.welcomed = true;
        M.save(); closeFn(); refresh();
      });
    });
  }

  /* ---------- Router ---------- */
  function bindCommon() {}

  function applyTheme() {
    var t = M.state.settings.theme;
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, '') || 'inicio';
    var parts = h.split('/');
    currentRoute = V[parts[0]] ? parts[0] : 'inicio';
    closeModal();
    G.refreshHearts();
    V[currentRoute](parts[1]);
    renderTopbar();
    renderNav();
    processEvents();
    view.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function refresh() {
    lastDay = M.today();
    G.refreshHearts();
    G.checkStreak();
    var y = window.scrollY;
    V[currentRoute](location.hash.split('/')[2]);
    renderTopbar();
    renderNav();
    processEvents();
    window.scrollTo(0, y);
  }
  M.refresh = refresh;

  function init() {
    M.buildIndex();
    M.load();
    applyTheme();
    G.refreshHearts();
    G.checkStreak();
    M.save();
    lastDay = M.today();
    window.addEventListener('hashchange', route);
    route();
    if (!M.state.profile.welcomed && !Object.keys(M.state.lessons).length) welcome();
    // Cambio de día con la app abierta
    setInterval(function () { if (M.today() !== lastDay && document.getElementById('runner').hidden) refresh(); }, 60000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && M.today() !== lastDay && document.getElementById('runner').hidden) refresh();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !document.getElementById('modal').hidden) closeModal();
    });
  }

  init();
})(window.MBA);
