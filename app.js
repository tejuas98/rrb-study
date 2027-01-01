/* ==========================================================================
   Railway Prep — offline RRB NTPC study app
   Vanilla JS, hash router, localStorage progress. No external dependencies.
   ========================================================================== */
(function () {
  'use strict';

  const N = window.NTPC || {};
  const META = N.meta || {};
  const LESSONS = N.lessons || [];
  const QUIZ = N.quiz || [];
  const CARDS = N.cards || [];
  const SPRINT = (N.plan && N.plan.sprint) || { days: [], examDay: null };
  const FULL = (N.plan && N.plan.full) || {};
  const SYLLABUS = N.syllabus || [];
  const RESEARCH = N.research || { intro: '', caveat: '', sources: [], synthesis: [] };
  const RESOURCES = N.resources || [];
  const DAILY_FACTS = N.dailyFacts || [];
  const TRACKS = N.tracks || {};

  const byId = (arr) => arr.reduce((m, x) => (m[x.id] = x, m), {});
  const LESSON_MAP = byId(LESSONS);
  const QUIZ_MAP = byId(QUIZ);
  const CARD_MAP = byId(CARDS);
  const CHAPTER_TOPICS = N.chapterTopics || {};
  function chapterQuestions(lessonId) {
    const topics = CHAPTER_TOPICS[lessonId] || [];
    if (!topics.length) return [];
    return QUIZ.filter((q) => topics.indexOf(q.topic) >= 0);
  }

  const KEY = 'railwayPrep.v1';
  const DAY = 86400000;
  const EXAM_LOCAL = new Date(2027, 0, 5);

  /* ------------------------------------------------------------------ icons */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    cards: '<rect x="8" y="2" width="12" height="16" rx="2.5"/><path d="M4 6v13a2 2 0 0 0 2 2h11"/>',
    map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    settings: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    bookmark: '<path d="M19 21 12 16l-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M9 2h6"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 15h10l1-15"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    rotate: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/>',
    spark: '<path d="m12 3 2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z"/>',
    star: '<path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z"/>',
    alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5"/><path d="M12 17.3v.4"/>',
    link: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
    flame: '<path d="M12 3c2 4 6 5.5 6 10a6 6 0 0 1-12 0c0-2 1-3.5 2.5-5 .3 1.5 1 2.5 2 3C10 8 10 5.5 12 3z"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    train: '<rect x="5" y="3" width="14" height="14" rx="4.5"/><path d="M5 10.5h14"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/><path d="m8 17-2 4"/><path d="m16 17 2 4"/><path d="M9 21h6"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.7 1.3 1.5 1.5 2.5h5c.2-1 .7-1.8 1.5-2.5A6 6 0 0 0 12 3z"/>',
    chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>'
  };
  function icon(name, sw) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.9) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---------------------------------------------------------------- helpers */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function stripHTML(html) {
    const d = document.createElement('div');
    d.innerHTML = html || '';
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function wrapTables(html) {
    return String(html || '').replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function tagClass(subject) {
    if (subject === 'General Awareness' || subject === 'Current Affairs' || subject === 'GA') return 'GA';
    return ['Maths', 'Reasoning', 'Strategy', 'Revision'].indexOf(subject) >= 0 ? subject : '';
  }
  function subjectLabel(s) {
    return s === 'GA' ? 'General Awareness' : (s || 'General');
  }
  function fmtScore(n) {
    const v = Math.round((Number(n) || 0) * 100) / 100;
    return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  }
  function fmtPct(n) { return fmtScore(n) + '%'; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(totalSec) {
    const s = Math.max(0, Math.round(totalSec));
    return Math.floor(s / 60) + ':' + pad2(s % 60);
  }
  function fmtDuration(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    if (s < 60) return s + 's';
    const m = Math.floor(s / 60), r = s % 60;
    return m + 'm ' + (r ? r + 's' : '').trim();
  }
  function dateKey(d) {
    const x = d || new Date();
    return x.getFullYear() + '-' + pad2(x.getMonth() + 1) + '-' + pad2(x.getDate());
  }
  function startOfDay(d) {
    const x = d || new Date();
    return new Date(x.getFullYear(), x.getMonth(), x.getDate());
  }
  function daysLeft() {
    return Math.round((EXAM_LOCAL - startOfDay(new Date())) / DAY);
  }
  function fmtShortDate(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }
  function greet() {
    const h = new Date().getHours();
    if (h < 5) return 'Late night';
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }

  /* ------------------------------------------------------------------ state */
  function defaultState() {
    return {
      v: 1,
      track: 'sprint',
      theme: 'system',
      fontScale: 1,
      doneLessons: {},
      bookmarks: {},
      tasks: {},
      syllabus: {},
      milestones: {},
      history: [],
      lastResult: null,
      errors: [],
      cards: {},
      activeQuiz: null,
      activity: {},
      createdAt: Date.now()
    };
  }
  function normalizeState(raw) {
    const d = defaultState();
    if (!raw || typeof raw !== 'object') return d;
    const s = Object.assign(d, raw);
    ['doneLessons', 'bookmarks', 'tasks', 'syllabus', 'milestones', 'cards', 'activity'].forEach((k) => {
      if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {};
    });
    ['history', 'errors'].forEach((k) => { if (!Array.isArray(s[k])) s[k] = []; });
    if (['sprint', 'full'].indexOf(s.track) < 0) s.track = 'sprint';
    if (['system', 'light', 'dark'].indexOf(s.theme) < 0) s.theme = 'system';
    s.fontScale = Number(s.fontScale);
    if ([0.92, 1, 1.12].indexOf(s.fontScale) < 0) s.fontScale = 1;
    if (s.lastResult && typeof s.lastResult !== 'object') s.lastResult = null;
    if (s.activeQuiz && !Array.isArray(s.activeQuiz.questions)) s.activeQuiz = null;
    s.v = 1;
    return s;
  }
  let state;
  try {
    state = normalizeState(JSON.parse(localStorage.getItem(KEY) || 'null'));
  } catch (e) {
    state = defaultState();
  }
  let saveWarned = false;
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      if (!saveWarned) {
        saveWarned = true;
        toast('Could not save on this device (storage full or private mode).');
      }
    }
  }
  const ui = {
    planTab: { sprint: 'schedule', full: 'roadmap' },
    openDays: null,
    sprintDay: null,
    learnSubject: 'All',
    errorFilter: 'open',
    cardSubject: 'All',
    cardSession: null,
    reviewFilter: 'missed',
    searchQuery: '',
    searchReturn: '#/today',
    pendingNav: null,
    pendingConfirm: null
  };
  const TRACK_SUBJECTS = ['Strategy', 'Maths', 'Reasoning', 'GA'];

  function touchActivity() {
    const k = dateKey();
    state.activity[k] = (state.activity[k] || 0) + 1;
    save();
  }
  function streakCount() {
    let count = 0;
    const d = startOfDay(new Date());
    if (!state.activity[dateKey(d)]) d.setDate(d.getDate() - 1);
    while (state.activity[dateKey(d)]) {
      count++;
      d.setDate(d.getDate() - 1);
    }
    return count;
  }
  function openErrors() { return state.errors.filter((e) => !e.resolved); }

  /* -------------------------------------------------------- toast & sheets */
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }
  function openSheet(html) {
    $('#sheet-root').innerHTML = '<div class="sheet-backdrop" data-act="sheet-backdrop"><div class="sheet" role="dialog" aria-modal="true">' + html + '</div></div>';
    document.body.classList.add('no-scroll');
  }
  function closeSheet() {
    const root = $('#sheet-root');
    if (root) root.innerHTML = '';
    document.body.classList.remove('no-scroll');
    ui.pendingConfirm = null;
    ui.pendingNav = null;
  }
  function confirmDialog(o) {
    ui.pendingConfirm = o.onConfirm;
    openSheet(
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-head"><div class="sheet-title">' + esc(o.title) + '</div></div>' +
      '<p class="muted" style="font-size:14.5px;line-height:1.6">' + (o.body || '') + '</p>' +
      '<div class="sheet-actions">' +
      '<button class="btn ' + (o.danger ? 'danger' : 'primary') + ' block" data-act="confirm-yes">' + esc(o.confirmText || 'Confirm') + '</button>' +
      '<button class="btn block" data-act="close-sheet">' + esc(o.cancelText || 'Cancel') + '</button>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------ preferences */
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function effectiveTheme() {
    if (state.theme === 'system') return mq && mq.matches ? 'dark' : 'light';
    return state.theme;
  }
  function applyPrefs() {
    const th = effectiveTheme();
    document.documentElement.dataset.theme = th;
    document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', th === 'dark' ? '#0b0d17' : '#4338ca');
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', () => { if (state.theme === 'system') applyPrefs(); });

  /* ------------------------------------------------------- track utilities */
  function orderedLessons(track) {
    const t = track || state.track;
    const pool = t === 'sprint' ? LESSONS.filter((l) => l.mustSprint) : LESSONS;
    return TRACK_SUBJECTS.reduce((acc, sub) => acc.concat(pool.filter((l) => l.subject === sub)), []);
  }
  function sprintDays() { return SPRINT.days || []; }
  function sprintIdx() {
    const days = sprintDays();
    if (!days.length) return 0;
    if (ui.sprintDay !== null && ui.sprintDay >= 0 && ui.sprintDay < days.length) return ui.sprintDay;
    const today = dateKey();
    const exact = days.findIndex((d) => d.date === today);
    if (exact >= 0) return exact;
    let idx = days.findIndex((d) => d.tasks.some((t) => !state.tasks[t.id]));
    if (idx < 0) idx = days.length - 1;
    return idx;
  }
  function dayDone(day) { return day.tasks.filter((t) => state.tasks[t.id]).length; }
  function ensureOpenDays() {
    if (!ui.openDays) ui.openDays = {};
    const cur = sprintDays()[sprintIdx()];
    if (cur && Object.keys(ui.openDays).length === 0) ui.openDays[cur.id] = true;
  }
  function activeFullPhaseIdx() {
    const phases = FULL.phases || [];
    let idx = phases.findIndex((p) => (p.milestones || []).some((m, j) => !state.milestones[p.id + '-m' + j]));
    if (idx < 0) idx = Math.max(0, phases.length - 1);
    return idx;
  }
  function factOfDay() {
    if (!DAILY_FACTS.length) return '';
    return DAILY_FACTS[Math.floor(startOfDay(new Date()).getTime() / DAY) % DAILY_FACTS.length];
  }

  /* ----------------------------------------------------------------- router */
  const KNOWN = { today: 1, learn: 1, lesson: 1, practice: 1, quiz: 1, result: 1, history: 1, errors: 1, cards: 1, study: 1, plan: 1, search: 1 };
  const TAB_FOR = { today: 'today', learn: 'learn', lesson: 'learn', practice: 'practice', quiz: 'practice', result: 'practice', history: 'practice', errors: 'practice', cards: 'cards', study: 'cards', plan: 'plan' };
  const TABS = [
    { key: 'today', label: 'Today', icon: 'home', go: '#/today' },
    { key: 'learn', label: 'Learn', icon: 'book', go: '#/learn' },
    { key: 'practice', label: 'Practice', icon: 'edit', go: '#/practice' },
    { key: 'cards', label: 'Cards', icon: 'cards', go: '#/cards' },
    { key: 'plan', label: 'Plan', icon: 'map', go: '#/plan' }
  ];
  let currentRoute = null;
  let bypassGuard = false;

  function parseHash() {
    let h = location.hash || '#/today';
    if (h.charAt(0) !== '#') h = '#' + h;
    const raw = h.slice(2) || 'today';
    const parts = raw.split('?');
    const segs = parts[0].split('/').filter(Boolean);
    const params = {};
    if (parts[1]) {
      parts[1].split('&').forEach((kv) => {
        const p = kv.split('=');
        if (p[0]) params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
      });
    }
    let id = null;
    if (segs[1]) {
      try { id = decodeURIComponent(segs[1]); } catch (e) { id = segs[1]; }
    }
    return { hash: h, name: segs[0] || 'today', id: id, params: params };
  }
  function normalizePath(path) {
    let p = String(path || '#/today');
    if (p.charAt(0) === '#') p = p.slice(1);
    if (p.charAt(0) !== '/') p = '/' + p;
    return '#' + p;
  }
  function go(path) {
    const target = normalizePath(path);
    if (currentRoute && currentRoute.name === 'quiz' && state.activeQuiz && target !== '#/quiz' && !bypassGuard) {
      ui.pendingNav = target;
      showLeaveSheet();
      return;
    }
    if (location.hash === target) {
      render();
    } else {
      location.hash = target;
    }
  }
  function navigate() {
    const r = parseHash();
    if (!KNOWN[r.name]) { location.replace('#/today'); return; }
    if (r.name === 'quiz' && !state.activeQuiz) { location.replace('#/practice'); return; }
    if (r.name === 'result' && !state.lastResult) { location.replace('#/practice'); return; }
    if (r.name === 'study' && !ui.cardSession) { location.replace('#/cards'); return; }
    if (r.name === 'lesson' && !LESSON_MAP[r.id]) { location.replace('#/learn'); return; }
    const prev = currentRoute;
    if (r.name === 'search' && prev && prev.name !== 'search') ui.searchReturn = prev.hash;
    if (prev && prev.name === 'quiz' && r.name !== 'quiz') closeSheet();
    currentRoute = r;
    closeSheet();
    stopQuizTimer();
    render();
  }
  function onHashChange() {
    const r = parseHash();
    if (!bypassGuard && currentRoute && currentRoute.name === 'quiz' && state.activeQuiz && r.name !== 'quiz') {
      history.replaceState(null, '', '#/quiz');
      ui.pendingNav = r.hash;
      showLeaveSheet();
      return;
    }
    bypassGuard = false;
    navigate();
  }

  /* ------------------------------------------------------------ top & tabs */
  const TOP_ACTIONS =
    '<button class="icon-btn" data-go="#/search" aria-label="Search">' + icon('search') + '</button>' +
    '<button class="icon-btn" data-act="open-settings" aria-label="Settings and backup">' + icon('settings') + '</button>';

  function topbarHTML(o) {
    let left = '';
    if (o.back) {
      left += '<button class="tb-back" data-go="' + o.back + '" aria-label="Go back">' + icon('back') + '</button>';
    } else if (o.backAct) {
      left += '<button class="tb-back" data-act="' + o.backAct + '" aria-label="Go back">' + icon('back') + '</button>';
    } else if (o.brand) {
      left += '<div class="brand-dot">' + icon('train') + '</div>';
    }
    left += '<div class="tb-title-wrap">' +
      (o.kicker ? '<div class="tb-kicker">' + esc(o.kicker) + '</div>' : '') +
      '<div class="tb-title">' + esc(o.title) + '</div></div>';
    return '<div class="tb-left">' + left + '</div><div class="tb-actions">' + (o.actions || '') + '</div>';
  }
  function tabbarHTML() {
    const active = currentRoute ? TAB_FOR[currentRoute.name] : '';
    return TABS.map((t) =>
      '<button class="tab ' + (t.key === active ? 'active' : '') + '" data-go="' + t.go + '"' + (t.key === active ? ' aria-current="page"' : '') + '>' +
      icon(t.icon) + '<span>' + t.label + '</span></button>'
    ).join('');
  }
  function updateTopbarScroll() {
    const tb = $('#topbar');
    if (tb) tb.classList.toggle('scrolled', window.scrollY > 6);
  }

  /* ---------------------------------------------------------------- render */
  function render(opts) {
    opts = opts || {};
    const y = window.scrollY;
    const r = currentRoute || parseHash();
    const isQuiz = r.name === 'quiz';
    document.body.classList.toggle('quiz-mode', isQuiz);
    stopQuizTimer();
    const page = renderPage(r);
    $('#topbar').innerHTML = page.top;
    const view = $('#view');
    view.innerHTML = page.view;
    const pg = view.querySelector('.page');
    if (pg && opts.noAnim) pg.classList.add('no-anim');
    $('#tabbar').innerHTML = tabbarHTML();
    if (opts.keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    if (page.after) page.after();
    updateTopbarScroll();
  }
  function refresh() { render({ keepScroll: true, noAnim: true }); }
  function renderPage(r) {
    switch (r.name) {
      case 'today': return renderToday();
      case 'learn': return renderLearn();
      case 'lesson': return renderLesson(r);
      case 'practice': return renderPractice();
      case 'quiz': return renderQuizPage();
      case 'result': return renderResult();
      case 'history': return renderHistory();
      case 'errors': return renderErrors();
      case 'cards': return renderCards();
      case 'study': return renderStudy();
      case 'plan': return renderPlan();
      case 'search': return renderSearch();
      default: return renderToday();
    }
  }

  /* ------------------------------------------------------- shared components */
  function trackSegHTML() {
    return '<div class="seg" role="tablist" aria-label="Study track">' +
      ['sprint', 'full'].map((id) => {
        const t = TRACKS[id] || { label: id, short: id };
        return '<button class="seg-btn ' + (state.track === id ? 'active' : '') + '" role="tab" aria-selected="' + (state.track === id) + '" data-act="set-track" data-track="' + id + '">' + esc(t.label) + '</button>';
      }).join('') + '</div>';
  }
  function streakStripHTML() {
    const today = startOfDay(new Date());
    let out = '<div class="streak-strip" aria-label="Last 7 days of activity">';
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const on = !!state.activity[dateKey(d)];
      out += '<div class="streak-day ' + (on ? 'on ' : '') + (i === 0 ? 'today' : '') + '" title="' + d.toDateString() + '">' +
        '<span>' + d.toLocaleDateString('en-US', { weekday: 'narrow' }) + '</span><b>' + d.getDate() + '</b></div>';
    }
    return out + '</div>';
  }
  function heroHTML(o) {
    const R = 30, C = 2 * Math.PI * R;
    const pct = Math.max(0, Math.min(100, o.ringPct || 0));
    const off = C * (1 - pct / 100);
    return '<section class="hero">' +
      (o.seg ? trackSegHTML() : '') +
      '<div class="hero-kicker" style="margin-top:' + (o.seg ? '14px' : '0') + '">' + esc(o.kicker) + '</div>' +
      '<h1 class="hero-title">' + o.title + '</h1>' +
      '<p class="hero-sub">' + o.sub + '</p>' +
      '<div class="hero-row">' +
      '<div class="hero-stats">' + o.stats.map((s) => '<div class="hero-stat"><b>' + esc(s.v) + '</b><span>' + esc(s.l) + '</span></div>').join('') + '</div>' +
      '<div class="ring" role="img" aria-label="' + Math.round(pct) + ' percent complete">' +
      '<svg viewBox="0 0 74 74"><circle class="ring-bg" cx="37" cy="37" r="' + R + '"/><circle class="ring-fg" cx="37" cy="37" r="' + R + '" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
      '<div class="ring-label">' + Math.round(pct) + '%</div></div>' +
      '</div>' + streakStripHTML() + '</section>';
  }
  function factCardHTML() {
    const f = factOfDay();
    if (!f) return '';
    return '<div class="fact-card mt16"><div class="fact-ico">' + icon('bulb') + '</div><div><div class="eyebrow" style="margin-bottom:3px">Daily fact</div><p>' + esc(f) + '</p></div></div>';
  }
  function quickGridHTML() {
    return '<div class="quick-grid">' +
      '<button class="quick" data-act="quick-mixed"><span class="quick-ico">' + icon('edit') + '</span>Quick 10</button>' +
      '<button class="quick" data-go="#/cards"><span class="quick-ico">' + icon('cards') + '</span>Cards</button>' +
      '<button class="quick" data-act="open-mock-confirm"><span class="quick-ico">' + icon('timer') + '</span>Full Mock</button>' +
      '<button class="quick" data-go="#/search"><span class="quick-ico">' + icon('search') + '</span>Search</button>' +
      '</div>';
  }
  function subjectIcon(subject) {
    if (subject === 'Strategy') return icon('target');
    if (subject === 'Maths') return 'M';
    if (subject === 'Reasoning') return 'R';
    return 'GA';
  }
  function lessonCardHTML(l) {
    const done = !!state.doneLessons[l.id];
    const bm = !!state.bookmarks[l.id];
    return '<div class="lesson-card ' + l.subject + '" role="link" tabindex="0" data-go="#/lesson/' + l.id + '" aria-label="Open lesson: ' + esc(l.title) + '">' +
      '<div class="lc-ico">' + subjectIcon(l.subject) + '</div>' +
      '<div class="lc-body">' +
      '<div class="lc-meta"><span class="tag ' + l.subject + '">' + esc(l.subject) + '</span>' +
      (l.mustSprint && state.track === 'full' ? '<span class="tag hot">Sprint must-do</span>' : '') +
      (!l.mustSprint ? '<span class="tag">Full Prep</span>' : '') + '</div>' +
      '<div class="lc-title">' + esc(l.title) + '</div>' +
      '<div class="lc-sub">' + esc(l.subtitle) + '</div>' +
      '<div class="lc-foot"><span>' + icon('clock') + l.read + ' min</span>' + (done ? '<span class="done-tick">' + icon('check', 2.8) + 'Completed</span>' : '') + '</div>' +
      '</div>' +
      '<button class="bookmark-btn ' + (bm ? 'on' : '') + '" data-act="bookmark-lesson" data-id="' + l.id + '" aria-label="' + (bm ? 'Remove bookmark' : 'Bookmark lesson') + '" aria-pressed="' + bm + '">' + icon('bookmark') + '</button>' +
      '<span class="lc-chev">' + icon('right') + '</span>' +
      '</div>';
  }
  function taskHTML(t, done) {
    const cls = ['Maths', 'Reasoning', 'GA', 'Strategy', 'Revision'].indexOf(t.tag) >= 0 ? t.tag : '';
    let foot = '';
    if (t.lesson && LESSON_MAP[t.lesson]) {
      foot += '<button class="mini-link" data-go="#/lesson/' + t.lesson + '">' + icon('book') + ' Read lesson</button>';
    }
    if (t.tag === 'Maths' || t.tag === 'Reasoning' || t.tag === 'GA') {
      foot += '<button class="mini-link plain" data-act="quick-subject" data-subject="' + t.tag + '">' + icon('edit') + ' Practise 10</button>';
    }
    if (!t.lesson && t.tag === 'Revision') {
      foot += '<button class="mini-link plain" data-go="#/cards">' + icon('cards') + ' Review cards</button>' +
        '<button class="mini-link plain" data-go="#/errors">' + icon('flag') + ' Error log</button>';
    }
    return '<div class="task ' + (done ? 'done' : '') + '">' +
      '<button class="check ' + (done ? 'on' : '') + '" role="checkbox" aria-checked="' + done + '" aria-label="' + (done ? 'Mark not done: ' : 'Mark done: ') + esc(t.title) + '" data-act="toggle-task" data-id="' + t.id + '">' + icon('check', 2.8) + '</button>' +
      '<div class="task-body">' +
      '<div class="task-meta">' + (t.time ? '<span class="task-time">' + esc(t.time) + '</span>' : '') + '<span class="tag ' + cls + '">' + esc(t.tag || 'Task') + '</span></div>' +
      '<div class="task-title">' + esc(t.title) + '</div>' +
      (t.detail ? '<div class="task-detail">' + esc(t.detail) + '</div>' : '') +
      (foot ? '<div class="task-foot">' + foot + '</div>' : '') +
      '</div></div>';
  }

  /* ------------------------------------------------------------------ today */
  function renderToday() {
    const top = topbarHTML({
      brand: true,
      kicker: state.track === 'sprint' ? 'Sprint · 5 Jan 2027' : 'Full Prep · Next attempt',
      title: META.appName || 'Railway Prep',
      actions: TOP_ACTIONS
    });
    const body = state.track === 'sprint' ? todaySprint() : todayFull();
    return { top: top, view: '<div class="page">' + body + '</div>' };
  }
  function todaySprint() {
    const days = sprintDays();
    if (!days.length) return '<div class="empty">No sprint plan found.</div>';
    const idx = sprintIdx();
    const day = days[idx];
    const done = dayDone(day);
    const total = day.tasks.length;
    const pct = total ? Math.round(done / total * 100) : 0;
    const dl = daysLeft();
    let kicker = day.label + ' · ' + (dl > 1 ? dl + ' days to go' : dl === 1 ? '1 day to go' : dl === 0 ? 'Exam day' : 'Exam done');
    let title, sub;
    if (dl < 0) {
      title = 'The exam is done.';
      sub = 'Rest, then switch to Full Prep to start the next attempt.';
    } else if (dl === 0) {
      title = 'Exam day. Collect sure marks.';
      sub = 'No new topics. Breathe, follow the 90-minute plan, and skip blind guesses.';
    } else {
      const head = day.title.split(':')[0];
      title = day.id === 'day1' && idx === 0 ? greet() + '. ' + head + '.' : 'Day ' + (idx + 1) + ': ' + head + '.';
      sub = day.focus;
    }
    let html = heroHTML({
      seg: true,
      kicker: kicker,
      title: title,
      sub: esc(sub),
      ringPct: pct,
      stats: [
        { v: done + '/' + total, l: 'tasks today' },
        { v: dl > 0 ? String(dl) : dl === 0 ? 'Today' : 'Done', l: dl > 0 ? 'days to exam' : 'exam status' }
      ]
    });
    if (dl < 0) {
      html += '<div class="note-box mt16"><strong>This exam date has passed.</strong> Switch to Full Prep to begin the next-attempt roadmap, or keep reviewing these lessons.' +
        '<div class="mt8"><button class="btn small primary" data-act="set-track" data-track="full">Switch to Full Prep</button></div></div>';
    }
    if (dl >= 0) {
      html += '<div class="chips mt16" aria-label="Jump to sprint day">' +
        days.map((d, i) => '<button class="chip ' + (i === idx ? 'active' : '') + '" data-act="pick-day" data-i="' + i + '">' + esc(d.short || ('Day ' + (i + 1))) + ' <span class="count">' + dayDone(d) + '/' + d.tasks.length + '</span></button>').join('') +
        '</div>';
    }
    html += '<div class="section-head"><div class="h2">Today\u2019s mission</div><span class="small muted">' + done + ' of ' + total + ' done</span></div>';
    html += '<div class="stack">' + day.tasks.map((t) => taskHTML(t, !!state.tasks[t.id])).join('') + '</div>';
    if (day.id === 'day4' && dl >= 0) {
      html += '<div class="note-box mt12"><strong>No new topics today.</strong> Revise your notes, look only at your error log and formula sheets, pack your documents, and sleep early. Trust what you already know.</div>';
    }
    html += '<div class="section-head"><div class="h2">Quick actions</div></div>' + quickGridHTML();
    const openErr = openErrors().length;
    if (openErr > 0) {
      html += '<button class="card tap mt12" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;border-left:4px solid var(--red)" data-go="#/errors">' +
        '<span class="fact-ico" style="background:var(--red-soft);color:var(--red-ink)">' + icon('flag') + '</span>' +
        '<span class="grow"><span class="h3" style="display:block">' + openErr + ' open mistake' + (openErr === 1 ? '' : 's') + '</span><span class="small muted">Fix them now \u2014 they are your easiest marks.</span></span>' +
        '<span class="mode-chev">' + icon('right') + '</span></button>';
    }
    html += factCardHTML();
    html += '<button class="mode-card amber mt16" data-act="open-exam-tab">' +
      '<span class="mode-ico">' + icon('timer') + '</span>' +
      '<span class="grow"><span class="mode-title" style="display:block">Exam-day battle plan</span><span class="mode-desc" style="display:block">90-minute order, attempt targets and documents</span></span>' +
      '<span class="mode-chev">' + icon('right') + '</span></button>';
    return html;
  }
  function todayFull() {
    const f = FULL;
    const phases = f.phases || [];
    const pidx = activeFullPhaseIdx();
    const phase = phases[pidx] || { name: 'Full Prep', goal: '', when: '' };
    const min = f.minimumDay || [];
    const dk = dateKey();
    const minKeys = min.map((_, i) => 'min-' + dk + '-' + i);
    const minDone = minKeys.filter((k) => state.tasks[k]).length;
    const minPct = min.length ? Math.round(minDone / min.length * 100) : 0;
    const doneLessons = LESSONS.filter((l) => state.doneLessons[l.id]).length;
    let html = heroHTML({
      seg: true,
      kicker: 'Full Prep · Zero to Top',
      title: greet() + '. Build the streak.',
      sub: esc(phase.when ? phase.when + ' \u2014 ' + phase.goal : (f.intro || '')),
      ringPct: minPct,
      stats: [
        { v: (pidx + 1) + '/' + Math.max(1, phases.length), l: 'phase' },
        { v: doneLessons + '/' + LESSONS.length, l: 'lessons done' }
      ]
    });
    html += '<div class="section-head"><div class="h2">Today\u2019s minimum</div><span class="small muted">' + minDone + ' of ' + min.length + ' \u00b7 2h 15m</span></div>';
    html += '<div class="stack">' + min.map((line, i) => {
      const parts = line.split(' \u00b7 ');
      const t = { id: minKeys[i], time: parts.length > 1 ? parts[0] : '', tag: 'Minimum', title: parts.length > 1 ? parts.slice(1).join(' \u00b7 ') : line, detail: '', lesson: null };
      return taskHTML(t, !!state.tasks[minKeys[i]]);
    }).join('') + '</div>';
    html += '<div class="note-box mt12">' + esc(f.minimumNote || 'A bad day is not a zero day. Do the minimum and keep the chain alive.') + '</div>';
    html += '<div class="section-head"><div class="h2">Your current phase</div><button class="link-btn" data-act="open-roadmap">Full roadmap</button></div>';
    html += '<div class="card"><div class="phase-when">' + esc(phase.when || '') + '</div><div class="phase-name">' + esc(phase.name || '') + '</div><div class="phase-goal">' + esc(phase.goal || '') + '</div>' +
      '<ul class="phase-focus">' + (phase.focus || []).slice(0, 3).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
      '<button class="btn small soft mt8" data-act="open-roadmap">' + icon('map') + ' Open full roadmap</button></div>';
    const nextLesson = orderedLessons('full').find((l) => !state.doneLessons[l.id]);
    html += '<div class="section-head"><div class="h2">' + (doneLessons ? 'Continue learning' : 'Start here') + '</div><button class="link-btn" data-go="#/learn">All lessons</button></div>';
    if (nextLesson) {
      html += lessonCardHTML(nextLesson);
    } else {
      html += '<div class="note-box">You have completed every lesson. Now it is all about revision, mocks and the error log.</div>';
    }
    html += '<div class="section-head"><div class="h2">Quick actions</div></div>' + quickGridHTML();
    html += factCardHTML();
    return html;
  }

  /* ------------------------------------------------------------------ learn */
  function renderLearn() {
    const top = topbarHTML({
      kicker: state.track === 'sprint' ? 'Sprint · 5 Jan 2027' : 'Full Prep · Next attempt',
      title: 'Learn',
      actions: TOP_ACTIONS
    });
    const pool = orderedLessons(state.track);
    const counts = { All: pool.length, Strategy: 0, Maths: 0, Reasoning: 0, GA: 0, Bookmarked: 0 };
    pool.forEach((l) => {
      counts[l.subject] = (counts[l.subject] || 0) + 1;
      if (state.bookmarks[l.id]) counts.Bookmarked++;
    });
    if (counts[ui.learnSubject] === undefined) ui.learnSubject = 'All';
    const chips = ['All', 'Strategy', 'Maths', 'Reasoning', 'GA', 'Bookmarked'].map((s) => {
      const label = s === 'GA' ? 'General Awareness' : s === 'Bookmarked' ? 'Bookmarked' : s;
      return '<button class="chip ' + (ui.learnSubject === s ? 'active' : '') + '" data-act="learn-filter" data-subject="' + s + '">' + label + ' <span class="count">' + (counts[s] || 0) + '</span></button>';
    }).join('');
    let html = '<div class="chips" aria-label="Filter lessons">' + chips + '</div>';
    if (ui.learnSubject === 'Bookmarked') {
      const list = pool.filter((l) => state.bookmarks[l.id]);
      html += list.length
        ? '<div class="stack-12 mt8">' + list.map(lessonCardHTML).join('') + '</div>'
        : '<div class="empty"><div class="empty-ico">' + icon('bookmark') + '</div><b>No bookmarks yet</b><p>Tap the bookmark on any lesson to keep it here for quick revision.</p></div>';
    } else {
      const subs = ui.learnSubject === 'All' ? TRACK_SUBJECTS : [ui.learnSubject];
      let any = false;
      subs.forEach((sub) => {
        const list = pool.filter((l) => l.subject === sub);
        if (!list.length) return;
        any = true;
        html += '<div class="section-head"><div class="h2">' + (sub === 'GA' ? 'General Awareness' : sub) + '</div><span class="small muted">' + list.filter((l) => state.doneLessons[l.id]).length + ' of ' + list.length + ' done</span></div>';
        html += '<div class="stack-12">' + list.map(lessonCardHTML).join('') + '</div>';
      });
      if (!any) html += '<div class="empty"><b>No lessons in this filter.</b></div>';
    }
    if (state.track === 'sprint') {
      const extra = LESSONS.length - pool.length;
      html += '<div class="note-box mt24"><strong>Sprint track shows ' + pool.length + ' must-do lessons.</strong> The other ' + extra + ' advanced lessons are part of Full Prep for the next attempt. ' +
        '<button class="link-btn" data-act="set-track" data-track="full">Switch to Full Prep</button></div>';
    } else {
      html += '<div class="note-box mt24"><strong>Full Prep shows all ' + pool.length + ' lessons.</strong> Lessons marked <em>Sprint must-do</em> are the fastest route to your first 30\u201340 marks. Read one lesson, then practise 10\u201320 questions on it.</div>';
    }
    return { top: top, view: '<div class="page">' + html + '</div>' };
  }

  /* ----------------------------------------------------------------- lesson */
  function renderLesson(r) {
    const l = LESSON_MAP[r.id];
    let list = orderedLessons(state.track);
    let idx = list.findIndex((x) => x.id === l.id);
    if (idx < 0) { list = orderedLessons('full'); idx = list.findIndex((x) => x.id === l.id); }
    const prev = idx > 0 ? list[idx - 1] : null;
    const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
    const done = !!state.doneLessons[l.id];
    const bm = !!state.bookmarks[l.id];
    const top = topbarHTML({
      back: '#/learn',
      kicker: (l.subject === 'GA' ? 'General Awareness' : l.subject) + (l.mustSprint ? ' · Sprint must-do' : ' · Full Prep'),
      title: l.title,
      actions: '<button class="bookmark-btn tb-bm ' + (bm ? 'on' : '') + '" data-act="bookmark-lesson" data-id="' + l.id + '" aria-label="' + (bm ? 'Remove bookmark' : 'Bookmark lesson') + '" aria-pressed="' + bm + '">' + icon('bookmark') + '</button>'
    });
    const body = (l.sections || []).map((s) => '<section><h3>' + s.h + '</h3>' + wrapTables(s.body) + '</section>').join('');
    const fontBtns = [[0.92, 'A\u2212', 'Small'], [1, 'A', 'Standard'], [1.12, 'A+', 'Large']].map((f) =>
      '<button class="' + (+state.fontScale === f[0] ? 'active' : '') + '" data-act="font-set" data-scale="' + f[0] + '" aria-label="' + f[2] + ' text" title="' + f[2] + ' text">' + f[1] + '</button>'
    ).join('');
    const practiseSubject = l.subject === 'GA' ? 'GA' : l.subject;
    const chapterQs = chapterQuestions(l.id);
    let html = '<div class="lesson-head">' +
      '<span class="tag ' + l.subject + '">' + (l.subject === 'GA' ? 'General Awareness' : esc(l.subject)) + '</span>' +
      '<h1 class="lesson-title">' + esc(l.title) + '</h1>' +
      '<p class="lesson-sub">' + esc(l.subtitle) + '</p>' +
      '<div class="lesson-meta"><span class="pill">' + icon('clock') + ' ' + l.read + ' min read</span>' +
      (l.mustSprint ? '<span class="pill primary">Sprint must-do</span>' : '<span class="pill">Full Prep</span>') +
      (done ? '<span class="pill green">' + icon('check', 2.6) + ' Completed</span>' : '') + '</div></div>';
    if (l.track === 'full' && state.track === 'sprint') {
      html += '<div class="note-box mt12"><strong>Full Prep lesson.</strong> This is not needed for the 5 Jan sprint. It is here for the next attempt \u2014 switch to Full Prep when you are ready to go deeper.</div>';
    }
    html += '<div class="reader-tools"><div class="font-toggle" role="group" aria-label="Lesson text size">' + fontBtns + '</div>' +
      '<span class="small muted">' + (idx + 1) + ' of ' + list.length + '</span></div>';
    html += '<div class="lesson-intro">' + l.intro + '</div>';
    html += '<div class="lesson-body">' + body + '</div>';
    html += '<div class="takeaways"><h3>' + icon('bulb') + ' Remember this</h3><ul>' + l.takeaways.map((t) => '<li>' + t + '</li>').join('') + '</ul></div>';
    html += '<div class="lesson-actions">' +
      '<button class="btn primary block ' + (done ? 'done' : '') + '" data-act="toggle-lesson-done" data-id="' + l.id + '">' + (done ? icon('check', 2.6) + ' Completed \u2014 tap to undo' : 'Mark lesson complete') + '</button>';
    if (chapterQs.length) {
      const chapLabel = practiseSubject === 'GA' ? 'General Awareness' : practiseSubject;
      html += '<div class="chapter-practice-box">' +
        '<div class="chapter-practice-head"><span class="eyebrow">Chapter practice</span><span class="small muted">' + chapterQs.length + ' question' + (chapterQs.length === 1 ? '' : 's') + ' \u00b7 step-by-step solutions</span></div>' +
        '<button class="btn soft block" data-act="quick-chapter" data-lesson="' + l.id + '">' + icon('edit') + ' Practise this chapter' + (chapterQs.length > 10 ? ' \u00b7 10 of ' + chapterQs.length : ' \u00b7 ' + chapterQs.length) + '</button>' +
        '<button class="link-btn" data-act="quick-subject" data-subject="' + practiseSubject + '">Or mix all ' + chapLabel + ' chapters</button>' +
        '</div>';
    } else if (l.subject !== 'Strategy') {
      const chapLabel = practiseSubject === 'GA' ? 'General Awareness' : practiseSubject;
      html += '<div class="note-box"><strong>No dedicated bank questions for this full-prep extension yet.</strong> Practise the core chapters first, or try mixed ' + chapLabel + ' practice.</div>' +
        '<button class="btn soft block" data-act="quick-subject" data-subject="' + practiseSubject + '">' + icon('edit') + ' Practise ' + chapLabel + ' questions</button>';
    }
    html += '</div>';
    html += '<div class="read-next">' +
      (prev ? '<button class="btn" data-go="#/lesson/' + prev.id + '">' + icon('back') + '<span>' + esc(prev.title) + '</span></button>' : '<span></span>') +
      (next ? '<button class="btn next" data-go="#/lesson/' + next.id + '"><span>' + esc(next.title) + '</span>' + icon('right') + '</button>' : '<span></span>') +
      '</div>';
    html += '<p class="small muted mt16" style="text-align:center"><button class="link-btn" data-go="#/learn">All lessons</button></p>';
    return { top: top, view: '<div class="page">' + html + '</div>' };
  }

  /* -------------------------------------------------------------- practice */
  const SECTIONS = [
    { key: 'Maths', subject: 'Maths', title: 'Mathematics', qs: 15, mins: 15, cls: '', ico: 'edit' },
    { key: 'Reasoning', subject: 'Reasoning', title: 'Reasoning', qs: 15, mins: 15, cls: 'violet', ico: 'bulb' },
    { key: 'GA', subject: 'GA', title: 'General Awareness', qs: 20, mins: 20, cls: 'amber', ico: 'book' },
    { key: 'CA', subject: 'Current Affairs', title: 'Current Affairs', qs: 15, mins: 12, cls: 'red', ico: 'star' }
  ];
  const QUICK_OPTS = [
    { subject: 'Mixed', title: 'Mixed 10', desc: '3 Maths \u00b7 3 Reasoning \u00b7 3 GA \u00b7 1 Current Affairs', cls: 'green', ico: 'spark' },
    { subject: 'Maths', title: 'Mathematics', desc: 'Percentage, P&L, interest, ratio, time & work, speed, mensuration', cls: '', ico: 'edit' },
    { subject: 'Reasoning', title: 'Reasoning', desc: 'Series, coding, blood relations, direction, ranking, syllogism and more', cls: 'violet', ico: 'bulb' },
    { subject: 'GA', title: 'General Awareness', desc: 'History, polity, geography, economy, science, static GK', cls: 'amber', ico: 'book' },
    { subject: 'Current Affairs', title: 'Current Affairs 2026', desc: 'Nobel, sports, awards, summits, defence and space', cls: 'red', ico: 'star' }
  ];

  function guardResume() {
    if (state.activeQuiz) {
      closeSheet();
      toast('Finish or discard your saved session first.');
      go('#/practice');
      return true;
    }
    return false;
  }
  function pickQuestions(subject, count) {
    if (subject === 'Mixed') {
      const quotas = [['Maths', 3], ['Reasoning', 3], ['GA', 3], ['Current Affairs', 1]];
      let out = [];
      quotas.forEach((qt) => { out = out.concat(shuffle(QUIZ.filter((q) => q.subject === qt[0])).slice(0, qt[1])); });
      return shuffle(out);
    }
    return shuffle(QUIZ.filter((q) => q.subject === subject)).slice(0, count);
  }
  function startPractice(subject) {
    if (guardResume()) return;
    const qs = pickQuestions(subject, 10);
    if (!qs.length) { toast('No questions found for that subject.'); return; }
    const label = subject === 'Mixed' ? 'Mixed' : subject === 'GA' ? 'General Awareness' : subject;
    startQuiz({ kind: 'practice', title: 'Quick practice \u00b7 ' + label, questions: qs, instant: true, timed: false });
  }
  function startChapterPractice(lessonId) {
    if (guardResume()) return;
    const l = LESSON_MAP[lessonId];
    if (!l) return;
    const pool = chapterQuestions(lessonId);
    if (!pool.length) { toast('No chapter questions yet \u2014 try mixed subject practice.'); return; }
    const qs = shuffle(pool).slice(0, 10);
    startQuiz({ kind: 'practice', title: 'Chapter practice \u00b7 ' + l.title, questions: qs, instant: true, timed: false });
  }
  function startErrorsQuiz() {
    if (guardResume()) return;
    const seen = {};
    const qs = [];
    state.errors.forEach((e) => {
      if (!e.resolved && e.qid && QUIZ_MAP[e.qid] && !seen[e.qid]) {
        seen[e.qid] = 1;
        qs.push(QUIZ_MAP[e.qid]);
      }
    });
    if (!qs.length) { toast('No open mistakes to re-attempt yet.'); return; }
    startQuiz({ kind: 'errors', title: 'Fix your mistakes', questions: qs.slice(0, 20), instant: true, timed: false });
  }
  function openQuickSheet() {
    if (guardResume()) return;
    const rows = QUICK_OPTS.map((o) => {
      const n = o.subject === 'Mixed' ? QUIZ.length : QUIZ.filter((q) => q.subject === o.subject).length;
      return '<button class="mode-card ' + o.cls + '" data-act="start-quick" data-subject="' + o.subject + '">' +
        '<span class="mode-ico">' + icon(o.ico) + '</span>' +
        '<span class="grow"><span class="mode-title" style="display:block">' + esc(o.title) + '</span><span class="mode-desc" style="display:block">' + esc(o.desc) + '</span><span class="tiny muted">' + n + ' questions in bank</span></span>' +
        '<span class="mode-chev">' + icon('right') + '</span></button>';
    }).join('');
    openSheet('<div class="sheet-handle"></div><div class="sheet-head"><div class="sheet-title">Quick Practice</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<p class="small muted">10 questions \u00b7 choose an answer and see the explanation immediately \u00b7 no timer.</p><div class="stack mt12">' + rows + '</div>');
  }
  function openChapterSheet() {
    if (guardResume()) return;
    const list = orderedLessons(state.track).filter((l) => chapterQuestions(l.id).length > 0);
    if (!list.length) { toast('No chapter practice available.'); return; }
    const SUB_ICON = { Strategy: 'map', Maths: 'edit', Reasoning: 'bulb', GA: 'book' };
    const SUB_CLS = { Strategy: '', Maths: '', Reasoning: 'violet', GA: 'amber' };
    const groups = ['Maths', 'Reasoning', 'GA'].filter((sub) => list.some((l) => l.subject === sub));
    let rows = '';
    groups.forEach((sub) => {
      rows += '<div class="eyebrow mt12" style="margin-bottom:7px">' + (sub === 'GA' ? 'General Awareness' : sub) + '</div><div class="stack" style="gap:8px">';
      list.filter((l) => l.subject === sub).forEach((l) => {
        const n = chapterQuestions(l.id).length;
        rows += '<button class="mode-card ' + SUB_CLS[sub] + '" style="padding:11px 12px" data-act="start-chapter" data-lesson="' + l.id + '">' +
          '<span class="mode-ico" style="width:38px;height:38px">' + icon(SUB_ICON[sub] || 'book', 2) + '</span>' +
          '<span class="grow"><span class="mode-title" style="display:block;font-size:14.5px">' + esc(l.title) + '</span>' +
          '<span class="mode-desc" style="display:block">' + (n > 10 ? '10 of ' + n : n) + ' question' + (n === 1 ? '' : 's') + (l.mustSprint ? '' : ' \u00b7 Full Prep') + '</span></span>' +
          '<span class="mode-chev">' + icon('right') + '</span></button>';
      });
      rows += '</div>';
    });
    openSheet('<div class="sheet-handle"></div><div class="sheet-head"><div class="sheet-title">Chapter-wise practice</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<p class="small muted">Pick a chapter you have just read. Questions come only from that chapter, with the full solution shown straight after you answer.</p>' + rows);
  }
  function openSectionSheet() {
    if (guardResume()) return;
    const rows = SECTIONS.map((s) => {
      const n = QUIZ.filter((q) => q.subject === s.subject).length;
      return '<button class="mode-card ' + s.cls + '" data-act="start-section" data-key="' + s.key + '">' +
        '<span class="mode-ico">' + icon(s.ico) + '</span>' +
        '<span class="grow"><span class="mode-title" style="display:block">' + esc(s.title) + ' sectional</span><span class="mode-desc" style="display:block">' + s.qs + ' questions \u00b7 ' + s.mins + ' minutes \u00b7 +1 / \u22121\u20443</span></span>' +
        '<span class="mode-chev">' + icon('right') + '</span></button>';
    }).join('');
    openSheet('<div class="sheet-handle"></div><div class="sheet-head"><div class="sheet-title">Sectional Test</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<p class="small muted">Timed, with real negative marking. Submit at the end to see your score and every explanation.</p><div class="stack mt12">' + rows + '</div>');
  }
  function startSection(key) {
    const cfg = SECTIONS.find((s) => s.key === key);
    if (!cfg) return;
    if (guardResume()) return;
    closeSheet();
    const qs = shuffle(QUIZ.filter((q) => q.subject === cfg.subject)).slice(0, cfg.qs);
    startQuiz({ kind: 'sectional', title: cfg.title + ' sectional', questions: qs, instant: false, timed: true, durationSec: cfg.mins * 60 });
  }
  function openMockConfirm() {
    if (guardResume()) return;
    openSheet('<div class="sheet-handle"></div><div class="sheet-head"><div class="sheet-title">Full Mock \u00b7 100 Qs \u00b7 90 min</div></div>' +
      '<p class="muted" style="font-size:14.5px;line-height:1.6">Real CBT-1 pattern: <strong>General Awareness 40</strong> (30 static + 10 current affairs), <strong>Mathematics 30</strong>, <strong>Reasoning 30</strong>. Marking: +1 correct, \u22121\u20443 wrong, 0 skipped.</p>' +
      '<div class="note-box mt12"><strong>Attempt order:</strong> GA first, then Reasoning, then Maths. Use the <em>Map</em> button to jump between sections and flag questions for review.</div>' +
      '<div class="sheet-actions"><button class="btn primary block" data-act="start-mock">' + icon('timer') + ' Start full mock</button><button class="btn block" data-act="close-sheet">Cancel</button></div>');
  }
  function startMock() {
    if (guardResume()) return;
    closeSheet();
    const ga = shuffle(QUIZ.filter((q) => q.subject === 'GA')).slice(0, 30);
    const ca = shuffle(QUIZ.filter((q) => q.subject === 'Current Affairs')).slice(0, 10);
    const maths = shuffle(QUIZ.filter((q) => q.subject === 'Maths')).slice(0, 30);
    const reas = shuffle(QUIZ.filter((q) => q.subject === 'Reasoning')).slice(0, 30);
    startQuiz({ kind: 'mock', title: 'Full Mock \u00b7 100 Qs', questions: ga.concat(ca, maths, reas), instant: false, timed: true, durationSec: 90 * 60 });
  }
  function renderPractice() {
    const top = topbarHTML({ kicker: 'Question bank', title: 'Practice', actions: TOP_ACTIONS });
    const auto = state.history.filter((h) => !h.manual);
    const qAttempted = auto.reduce((a, h) => a + h.correct + h.wrong, 0);
    const cTotal = auto.reduce((a, h) => a + h.correct, 0);
    const wTotal = auto.reduce((a, h) => a + h.wrong, 0);
    const acc = cTotal + wTotal ? Math.round(cTotal / (cTotal + wTotal) * 1000) / 10 : 0;
    const mocks = state.history.filter((h) => h.kind === 'mock');
    const openErr = openErrors().length;
    const errQ = state.errors.filter((e) => !e.resolved && e.qid && QUIZ_MAP[e.qid]).length;
    let html = '';
    const aq = state.activeQuiz;
    if (aq) {
      const cnt = Object.keys(aq.answers).length;
      let timeNote = '';
      if (aq.timed && aq.endsAt) {
        const rem = Math.max(0, Math.ceil((aq.endsAt - Date.now()) / 1000));
        timeNote = ' \u00b7 ' + (rem > 0 ? mmss(rem) + ' left' : 'time expired');
      }
      html += '<div class="card" style="border-left:4px solid var(--accent);margin-bottom:16px">' +
        '<div class="row"><span class="fact-ico" style="background:var(--accent);color:#422006">' + icon('timer') + '</span>' +
        '<span class="grow"><span class="eyebrow">Unfinished ' + (aq.instant ? 'practice' : 'test') + '</span><span class="h3" style="display:block;margin-top:3px">' + esc(aq.title) + '</span>' +
        '<span class="small muted">' + cnt + ' of ' + aq.questions.length + ' answered' + timeNote + '</span></span></div>' +
        '<div class="btn-row mt12"><button class="btn primary" data-act="resume-quiz">Resume</button><button class="btn" data-act="discard-quiz">Discard</button></div></div>';
    }
    html += '<div class="card"><div class="eyebrow">Your practice so far</div>' +
      '<div class="res-grid three" style="margin-top:12px">' +
      '<div class="res-cell"><b>' + qAttempted + '</b><span>Qs attempted</span></div>' +
      '<div class="res-cell"><b>' + (qAttempted ? fmtPct(acc) : '\u2014') + '</b><span>Accuracy</span></div>' +
      '<div class="res-cell"><b>' + mocks.length + '</b><span>Full mocks</span></div>' +
      '</div></div>';
    html += '<div class="section-head"><div class="h2">Ways to practise</div><span class="small muted">' + QUIZ.length + ' questions</span></div>';
    html += '<div class="stack-12">' +
      '<button class="mode-card green" data-act="open-quick-sheet"><span class="mode-ico">' + icon('edit') + '</span><span class="grow"><span class="mode-title" style="display:block">Quick Practice</span><span class="mode-desc" style="display:block">10 questions \u00b7 instant answer and explanation \u00b7 no timer</span></span><span class="mode-chev">' + icon('right') + '</span></button>' +
      '<button class="mode-card" data-act="open-chapter-sheet"><span class="mode-ico">' + icon('book') + '</span><span class="grow"><span class="mode-title" style="display:block">Chapter-wise practice</span><span class="mode-desc" style="display:block">Learn a chapter, then solve only that chapter\u2019s questions with full solutions</span></span><span class="mode-chev">' + icon('right') + '</span></button>' +
      '<button class="mode-card amber" data-act="open-section-sheet"><span class="mode-ico">' + icon('timer') + '</span><span class="grow"><span class="mode-title" style="display:block">Sectional Test</span><span class="mode-desc" style="display:block">Maths, Reasoning, GA or Current Affairs \u00b7 timed \u00b7 \u22121\u20443 marking</span></span><span class="mode-chev">' + icon('right') + '</span></button>' +
      '<button class="mode-card violet" data-act="open-mock-confirm"><span class="mode-ico">' + icon('target') + '</span><span class="grow"><span class="mode-title" style="display:block">Full Mock</span><span class="mode-desc" style="display:block">100 questions \u00b7 90 minutes \u00b7 GA 40, Maths 30, Reasoning 30</span></span><span class="mode-chev">' + icon('right') + '</span></button>' +
      '<button class="mode-card red" data-act="start-errors"><span class="mode-ico">' + icon('flag') + '</span><span class="grow"><span class="mode-title" style="display:block">Fix your mistakes</span><span class="mode-desc" style="display:block">' + (errQ ? errQ + ' open mistake' + (errQ === 1 ? '' : 's') + ' ready to re-attempt \u00b7 instant answers' : 'No open mistakes yet \u2014 missed questions are added automatically') + '</span></span><span class="mode-chev">' + icon('right') + '</span></button>' +
      '</div>';
    html += '<div class="btn-row mt16">' +
      '<button class="btn small" data-act="open-mocklog-sheet">' + icon('plus') + ' Log mock</button>' +
      '<button class="btn small" data-go="#/history">' + icon('chart') + ' History</button>' +
      '<button class="btn small" data-go="#/errors">' + icon('flag') + ' Errors' + (openErr ? ' (' + openErr + ')' : '') + '</button>' +
      '</div>';
    html += '<div class="note-box mt16"><strong>Marking:</strong> +1 for a correct answer, \u22121\u20443 for a wrong answer, 0 for skipped. Quick Practice skips negative marking and shows the reason immediately; tests and mocks use real marking. A blind 1-in-4 guess has zero expected value \u2014 eliminate two options first.</div>';
    return { top: top, view: '<div class="page">' + html + '</div>' };
  }

  /* ------------------------------------------------------------- quiz engine */
  function startQuiz(o) {
    const now = Date.now();
    state.activeQuiz = {
      id: 'q' + now,
      kind: o.kind || 'practice',
      title: o.title || 'Quiz',
      instant: !!o.instant,
      timed: !!o.timed,
      durationSec: o.durationSec || 0,
      startedAt: now,
      endsAt: o.timed ? now + (o.durationSec || 0) * 1000 : null,
      questions: o.questions.map((q) => Object.assign({}, q, { options: q.options.slice() })),
      answers: {},
      marked: {},
      index: 0
    };
    ui.reviewFilter = 'missed';
    save();
    go('#/quiz');
  }
  let quizTimerId = null;
  function stopQuizTimer() {
    if (quizTimerId) { clearInterval(quizTimerId); quizTimerId = null; }
  }
  function quizKindLabel(aq) {
    return aq.kind === 'mock' ? 'Full mock' : aq.kind === 'sectional' ? 'Sectional test' : aq.kind === 'errors' ? 'Mistake fix' : 'Quick practice';
  }
  function remainingSec(aq) {
    if (!aq.timed || !aq.endsAt) return null;
    return Math.max(0, Math.ceil((aq.endsAt - Date.now()) / 1000));
  }
  function quizTimerHTML(aq) {
    const rem = remainingSec(aq);
    if (rem !== null) {
      return '<span id="quiz-timer" class="quiz-timer ' + (rem <= 120 ? 'warn' : '') + '">' + icon('timer') + ' <span>' + mmss(rem) + '</span></span>';
    }
    const el = Math.max(0, Math.floor((Date.now() - aq.startedAt) / 1000));
    return '<span id="quiz-timer" class="quiz-timer">' + icon('clock') + ' <span>' + mmss(el) + '</span></span>';
  }
  function tickQuizTimer() {
    const aq = state.activeQuiz;
    if (!aq) { stopQuizTimer(); return; }
    const el = $('#quiz-timer');
    if (!el) return;
    const rem = remainingSec(aq);
    if (rem !== null) {
      if (!el.firstChild || !el.querySelector('span')) return;
      el.querySelector('span').textContent = mmss(rem);
      el.classList.toggle('warn', rem <= 120);
      if (rem <= 0) {
        stopQuizTimer();
        finalizeQuiz(true);
      }
    } else {
      const s = Math.max(0, Math.floor((Date.now() - aq.startedAt) / 1000));
      const sp = el.querySelector('span');
      if (sp) sp.textContent = mmss(s);
    }
  }
  function startQuizTimer() {
    stopQuizTimer();
    tickQuizTimer();
    quizTimerId = setInterval(tickQuizTimer, 500);
  }
  function renderQuizPage() {
    const aq = state.activeQuiz;
    const i = aq.index;
    const q = aq.questions[i];
    const total = aq.questions.length;
    const chosen = aq.answers[q.id];
    const has = chosen !== undefined;
    const marked = !!aq.marked[q.id];
    const top = topbarHTML({
      back: '#/practice',
      kicker: quizKindLabel(aq) + ' \u00b7 ' + (aq.instant ? 'instant answers' : 'timed'),
      title: aq.title
    });
    const pct = Math.round((i + 1) / total * 100);
    let html = '<div class="page">' +
      '<div class="card quiz-top-card">' +
      '<div class="quiz-status"><span class="quiz-counter">Question ' + (i + 1) + ' of ' + total + (has ? ' \u00b7 answered' : '') + (marked ? ' \u00b7 flagged' : '') + '</span>' + quizTimerHTML(aq) + '</div>' +
      '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
      '</div>' +
      '<div class="card q-card">' +
      '<div class="q-meta"><span class="tag ' + tagClass(q.subject) + '">' + esc(subjectLabel(q.subject)) + '</span><span class="pill">' + esc(q.topic) + '</span><span class="pill">' + esc(q.level) + '</span>' + (marked ? '<span class="pill amber">' + icon('flag') + ' Marked</span>' : '') + '</div>' +
      '<div class="q-text">' + esc(q.q) + '</div>' +
      '<div class="opts" role="radiogroup" aria-label="Answer options">' +
      q.options.map((opt, idx) => {
        let cls = '';
        if (aq.instant && has) {
          if (idx === q.answer) cls = 'correct locked';
          else if (idx === chosen) cls = 'wrong locked';
          else cls = 'dim locked';
        } else if (chosen === idx) {
          cls = 'selected';
        }
        return '<button class="opt ' + cls + '" role="radio" aria-checked="' + (chosen === idx) + '" data-act="choose-opt" data-i="' + idx + '">' +
          '<span class="opt-key">' + 'ABCD'.charAt(idx) + '</span><span class="opt-text">' + esc(opt) + '</span></button>';
      }).join('') +
      '</div>';
    if (aq.instant && has) {
      const ok = chosen === q.answer;
      html += '<div class="explain ' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? 'Correct' : 'Not quite') + '</b>' +
        (ok ? '' : '<div class="strong" style="margin-bottom:5px">Correct answer: ' + 'ABCD'.charAt(q.answer) + '. ' + esc(q.options[q.answer]) + '</div>') +
        esc(q.explain) + '</div>';
    }
    html += '<div class="row mt12" style="justify-content:space-between">' +
      '<span class="small muted">' + (aq.instant ? (has ? 'Read the reason, then tap Next.' : 'Choose one answer. It locks once selected.') : '+1 correct \u00b7 \u22121\u20443 wrong \u00b7 0 skipped') + '</span>' +
      (!aq.instant ? '<button class="flag-btn ' + (marked ? 'on' : '') + '" data-act="quiz-mark" aria-pressed="' + marked + '">' + icon('flag') + (marked ? 'Marked' : 'Mark') + '</button>' : '') +
      '</div></div>' +
      '<div class="quiz-bar"><div class="quiz-bar-inner">' +
      '<button class="btn small palette-btn" data-act="quiz-palette" aria-label="Open question map">' + icon('grid') + ' Map</button>' +
      '<button class="btn" data-act="quiz-prev"' + (i === 0 ? ' disabled' : '') + '>Previous</button>' +
      '<button class="btn primary" data-act="quiz-next">' + (i === total - 1 ? (aq.instant ? 'Finish' : 'Submit') : 'Next') + '</button>' +
      '</div></div></div>';
    return { top: top, view: html, after: startQuizTimer };
  }
  function openPalette() {
    const aq = state.activeQuiz;
    if (!aq) return;
    const total = aq.questions.length;
    let cells = '';
    for (let i = 0; i < total; i++) {
      const q = aq.questions[i];
      let cls = '';
      if (aq.answers[q.id] !== undefined) cls = 'answered';
      if (aq.marked[q.id]) cls = 'marked';
      if (i === aq.index) cls += ' current';
      cells += '<button class="pal-num ' + cls + '" data-act="quiz-jump" data-i="' + i + '">' + (i + 1) + '</button>';
    }
    const answered = Object.keys(aq.answers).length;
    const marked = Object.keys(aq.marked).filter((k) => aq.marked[k]).length;
    const a = 2 * Math.PI * 46, off = a * (1 - Math.min(1, (aq.index + 1) / total));
    $('#sheet-root').innerHTML = '<div class="palette" data-act="close-palette">' +
      '<div class="palette-sheet" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-head"><div class="sheet-title">Question map</div><button class="icon-btn" data-act="close-palette" aria-label="Close map">' + icon('x') + '</button></div>' +
      '<p class="small muted">' + answered + ' answered \u00b7 ' + (total - answered) + ' left \u00b7 ' + marked + ' marked. Tap any number to jump.</p>' +
      '<div class="pal-grid">' + cells + '</div>' +
      '<div class="pal-legend"><span><i style="background:var(--primary-soft)"></i>Answered</span><span><i style="background:var(--accent-soft)"></i>Marked</span><span><i style="background:var(--surface-3)"></i>Unanswered</span></div>' +
      '</div></div>';
    document.body.classList.add('no-scroll');
  }
  function closePalette() {
    const root = $('#sheet-root');
    if (root && root.querySelector('.palette')) {
      root.innerHTML = '';
      document.body.classList.remove('no-scroll');
    }
  }
  function showLeaveSheet() {
    const aq = state.activeQuiz;
    if (!aq) return;
    const answered = Object.keys(aq.answers).length;
    openSheet('<div class="sheet-handle"></div><div class="sheet-head"><div class="sheet-title">Leave this ' + (aq.kind === 'mock' ? 'mock' : 'test') + '?</div></div>' +
      '<p class="muted" style="font-size:14.5px;line-height:1.6">Your progress (' + answered + ' of ' + aq.questions.length + ' answered) is saved on this device. You can resume it from Practice.' + (aq.timed ? ' The timer keeps running while you are away.' : '') + '</p>' +
      '<div class="sheet-actions">' +
      '<button class="btn primary block" data-act="close-sheet">Keep going</button>' +
      '<button class="btn block" data-act="leave-quiz">Leave &amp; resume later</button>' +
      (aq.timed ? '<button class="btn danger block" data-act="submit-from-sheet">Submit now</button>' : '') +
      '</div>');
  }
  function openSubmitConfirm() {
    const aq = state.activeQuiz;
    if (!aq) return;
    const total = aq.questions.length;
    const answered = Object.keys(aq.answers).length;
    const marked = Object.keys(aq.marked).filter((k) => aq.marked[k]).length;
    const skipped = total - answered;
    confirmDialog({
      title: 'Submit ' + (aq.kind === 'mock' ? 'mock' : 'test') + '?',
      body: '<strong>' + answered + '</strong> answered \u00b7 <strong style="color:var(--red)">' + skipped + '</strong> unanswered \u00b7 ' + marked + ' marked for review.<br><br>Once submitted you cannot change answers. Wrong answers cost \u22121\u20443 each.',
      confirmText: 'Submit and see score',
      cancelText: 'Keep working',
      onConfirm: function () { finalizeQuiz(false); }
    });
  }
  function finalizeQuiz(auto) {
    const aq = state.activeQuiz;
    if (!aq) return;
    stopQuizTimer();
    closePalette();
    const total = aq.questions.length;
    let correct = 0, wrong = 0, skipped = 0;
    const sections = {};
    const review = [];
    const sectionOf = (sub) => sub === 'Current Affairs' || sub === 'GA' ? 'General Awareness' : sub === 'Maths' ? 'Mathematics' : sub === 'Reasoning' ? 'Reasoning' : sub;
    aq.questions.forEach((q, idx) => {
      const chosen = aq.answers[q.id];
      const isSkip = chosen === undefined;
      const ok = chosen === q.answer;
      if (isSkip) skipped++; else if (ok) correct++; else wrong++;
      const sk = sectionOf(q.subject);
      if (!sections[sk]) sections[sk] = { subject: sk, total: 0, correct: 0, wrong: 0, skipped: 0 };
      sections[sk].total++;
      if (isSkip) sections[sk].skipped++; else if (ok) sections[sk].correct++; else sections[sk].wrong++;
      review.push({ id: q.id, n: idx + 1, subject: q.subject, topic: q.topic, level: q.level, q: q.q, options: q.options.slice(), answer: q.answer, chosen: isSkip ? null : chosen, explain: q.explain });
    });
    const now = Date.now();
    const elapsed = Math.max(1, Math.round((now - aq.startedAt) / 1000));
    const durationSec = aq.timed ? Math.min(aq.durationSec, elapsed) : elapsed;
    const score = Math.round((correct - wrong / 3) * 100) / 100;
    const attempted = correct + wrong;
    const accuracy = attempted ? Math.round(correct / attempted * 1000) / 10 : 0;
    const rid = 'r' + now;
    const iso = new Date(now).toISOString();
    const result = {
      id: rid, quizId: aq.id, kind: aq.kind, title: aq.title, date: iso, total: total,
      correct: correct, wrong: wrong, skipped: skipped, score: score, accuracy: accuracy,
      durationSec: durationSec, autoSubmitted: !!auto, timed: aq.timed,
      sectionList: Object.keys(sections).map((k) => sections[k]), review: review
    };
    review.forEach((item) => {
      if (item.chosen === null || item.chosen === item.answer) return;
      if (aq.kind !== 'errors') {
        const existing = state.errors.find((e) => e.qid === item.id && !e.resolved);
        if (existing) {
          existing.misses = (existing.misses || 1) + 1;
          existing.last = iso;
          existing.chosen = item.chosen;
          existing.source = aq.title;
        } else {
          state.errors.unshift({ id: 'e' + now + Math.random().toString(36).slice(2, 6), qid: item.id, subject: item.subject, topic: item.topic, chosen: item.chosen, source: aq.title, date: iso, misses: 1, resolved: false });
        }
      } else {
        const existing = state.errors.find((e) => e.qid === item.id && !e.resolved);
        if (existing) {
          existing.misses = (existing.misses || 1) + 1;
          existing.last = iso;
          existing.chosen = item.chosen;
        }
      }
    });
    if (aq.kind === 'errors') {
      review.forEach((item) => {
        if (item.chosen !== null && item.chosen === item.answer) {
          const ex = state.errors.find((e) => e.qid === item.id && !e.resolved);
          if (ex) { ex.resolved = true; ex.resolvedAt = iso; }
        }
      });
    }
    state.lastResult = result;
    state.history.unshift({ id: rid, quizId: aq.id, kind: aq.kind, title: aq.title, date: iso, total: total, correct: correct, wrong: wrong, skipped: skipped, score: score, accuracy: accuracy, durationSec: durationSec });
    if (state.history.length > 50) state.history = state.history.slice(0, 50);
    state.activeQuiz = null;
    ui.reviewFilter = wrong + skipped > 0 ? 'missed' : 'all';
    touchActivity();
    save();
    bypassGuard = true;
    go('#/result');
    if (auto) toast('Time is up \u2014 your test was submitted automatically.');
  }

  /* ---------------------------------------------------------------- result */
  const SECTION_ORDER = ['General Awareness', 'Mathematics', 'Reasoning'];
  function reviewStatus(item) {
    if (item.chosen === null || item.chosen === undefined) return 'skipped';
    return item.chosen === item.answer ? 'correct' : 'wrong';
  }
  function renderResult() {
    const res = state.lastResult;
    const top = topbarHTML({ back: '#/practice', kicker: 'Result', title: res.title });
    const missed = res.wrong + res.skipped;
    const counts = { all: res.total, missed: missed, wrong: res.wrong, skipped: res.skipped, correct: res.correct };
    if (counts[ui.reviewFilter] === undefined || (ui.reviewFilter === 'missed' && missed === 0)) ui.reviewFilter = missed > 0 ? 'missed' : 'all';
    const filter = ui.reviewFilter;
    const review = res.review || [];
    const list = review.filter((item) => {
      const st = reviewStatus(item);
      if (filter === 'all') return true;
      if (filter === 'missed') return st !== 'correct';
      return st === filter;
    });
    const sections = (res.sectionList || []).slice().sort((a, b) => SECTION_ORDER.indexOf(a.subject) - SECTION_ORDER.indexOf(b.subject));
    let html = '<div class="page">';
    html += '<div class="card result-hero">' +
      '<div class="score-big">' + fmtScore(res.score) + '</div>' +
      '<div class="score-label">Marks \u00b7 +1 correct / \u22121\u20443 wrong</div>' +
      '<div class="result-sub">' + esc(res.title) + ' \u00b7 ' + fmtShortDate(res.date) + ' \u00b7 ' + fmtDuration(res.durationSec) + '</div>' +
      (res.autoSubmitted ? '<div class="mt8"><span class="pill amber">' + icon('timer') + ' Auto-submitted: time up</span></div>' : '') +
      (res.kind === 'practice' || res.kind === 'errors' ? '<div class="tiny muted mt8">Practice mode \u00b7 negative marking was not applied</div>' : '') +
      '<div class="res-grid">' +
      '<div class="res-cell good"><b>' + res.correct + '</b><span>Correct</span></div>' +
      '<div class="res-cell bad"><b>' + res.wrong + '</b><span>Wrong</span></div>' +
      '<div class="res-cell"><b>' + res.skipped + '</b><span>Skipped</span></div>' +
      '<div class="res-cell"><b>' + (res.correct + res.wrong ? fmtPct(res.accuracy) : '\u2014') + '</b><span>Accuracy</span></div>' +
      '</div></div>';
    if (sections.length > 1 || (sections.length === 1 && res.total > 1)) {
      html += '<div class="card mt12"><div class="eyebrow">Section breakdown</div><div class="section-bars">' +
        sections.map((sec) => {
          const att = sec.correct + sec.wrong;
          const acc = att ? sec.correct / att * 100 : 0;
          const marks = sec.correct - sec.wrong / 3;
          const cls = acc >= 60 ? 'green' : (att && acc < 40 ? 'red' : '');
          return '<div class="sb-row"><div class="between"><span>' + esc(sec.subject) + '</span><span>' + sec.correct + '/' + sec.total + ' correct \u00b7 ' + fmtScore(marks) + ' marks</span></div>' +
            '<div class="progress ' + cls + '"><i style="width:' + Math.round(sec.correct / Math.max(1, sec.total) * 100) + '%"></i></div></div>';
        }).join('') + '</div></div>';
    }
    html += '<div class="btn-row mt16">' +
      (res.wrong > 0 ? '<button class="btn primary" data-act="retry-wrong">' + icon('rotate') + ' Retry wrong ones</button>' : '') +
      '<button class="btn" data-go="#/practice">Practice home</button></div>';
    if (res.wrong > 0) {
      html += '<p class="tiny muted mt8" style="text-align:center">Wrong answers were added to your <button class="link-btn" data-go="#/errors">error log</button> automatically.</p>';
    }
    html += '<div class="section-head"><div class="h2">Review answers</div><span class="small muted">' + list.length + ' shown</span></div>';
    html += '<div class="chips" aria-label="Filter review">' + [['all', 'All'], ['missed', 'To review'], ['wrong', 'Wrong'], ['skipped', 'Skipped'], ['correct', 'Correct']].map((f) =>
      '<button class="chip ' + (filter === f[0] ? 'active' : '') + '" data-act="review-filter" data-f="' + f[0] + '">' + f[1] + ' <span class="count">' + counts[f[0]] + '</span></button>'
    ).join('') + '</div>';
    if (!list.length) {
      html += '<div class="note-box mt12">Nothing here. Try another filter above.</div>';
    } else {
      html += '<div class="mt8">' + list.map((item) => {
        const st = reviewStatus(item);
        const pill = st === 'correct' ? '<span class="pill green">Correct</span>' : st === 'wrong' ? '<span class="pill red">Wrong</span>' : '<span class="pill">Skipped</span>';
        let ans = '';
        if (st === 'skipped') ans = '<span class="muted">You skipped this question.</span>';
        else ans = '<span class="' + (st === 'correct' ? 'good' : 'bad') + '">Your answer: ' + 'ABCD'.charAt(item.chosen) + '. ' + esc(item.options[item.chosen]) + '</span>';
        if (st !== 'correct') ans += '<span class="good">Correct answer: ' + 'ABCD'.charAt(item.answer) + '. ' + esc(item.options[item.answer]) + '</span>';
        return '<div class="card review-item">' +
          '<div class="ri-head"><span class="ri-num">Q' + item.n + '</span><span class="tag ' + tagClass(item.subject) + '">' + esc(subjectLabel(item.subject)) + '</span><span class="pill">' + esc(item.topic) + '</span>' + pill + '</div>' +
          '<div class="ri-q">' + esc(item.q) + '</div>' +
          '<div class="ri-a">' + ans + '</div>' +
          '<div class="explain" style="margin-top:10px"><b>Why</b>' + esc(item.explain) + '</div></div>';
      }).join('') + '</div>';
    }
    html += '<div class="btn-row mt16"><button class="btn" data-go="#/practice">Back to Practice</button>' +
      (res.wrong > 0 ? '<button class="btn primary" data-act="retry-wrong">' + icon('rotate') + ' Retry wrong ones</button>' : '') + '</div>';
    html += '</div>';
    return { top: top, view: html };
  }
  function retryWrong() {
    const res = state.lastResult;
    if (!res) return;
    const qs = (res.review || []).filter((it) => it.chosen !== null && it.chosen !== it.answer).map((it) => QUIZ_MAP[it.id]).filter(Boolean);
    if (!qs.length) { toast('No wrong answers to retry.'); return; }
    if (guardResume()) return;
    startQuiz({ kind: 'errors', title: 'Retry wrong ones', questions: qs.slice(0, 30), instant: true, timed: false });
  }

  /* --------------------------------------------------------------- history */
  function histKindLabel(h) {
    if (h.manual) return 'Logged mock';
    return h.kind === 'mock' ? 'Full mock' : h.kind === 'sectional' ? 'Sectional test' : h.kind === 'errors' ? 'Mistake fix' : 'Quick practice';
  }
  function historyRowHTML(h, allowDelete) {
    const sc = String(fmtScore(h.score));
    return '<div class="history-row">' +
      '<div class="hist-score" style="font-size:' + (sc.length > 4 ? '12px' : '14px') + '">' + sc + '</div>' +
      '<div class="grow"><div class="hist-title">' + esc(h.title) + '</div>' +
      '<div class="hist-meta">' + histKindLabel(h) + ' \u00b7 ' + fmtShortDate(h.date) + ' \u00b7 ' + h.correct + 'C ' + h.wrong + 'W ' + h.skipped + 'S \u00b7 ' + (h.correct + h.wrong ? fmtPct(h.accuracy) + ' acc' : 'no attempts') + (h.durationSec ? ' \u00b7 ' + fmtDuration(h.durationSec) : '') + '</div></div>' +
      (allowDelete ? '<button class="icon-btn" data-act="delete-history" data-id="' + h.id + '" aria-label="Delete this mock log">' + icon('trash') + '</button>' : '') +
      '</div>';
  }
  function mockStats() {
    const mocks = state.history.filter((h) => h.kind === 'mock');
    const count = mocks.length;
    const best = count ? Math.max.apply(null, mocks.map((m) => m.score)) : null;
    const avg = count ? Math.round(mocks.reduce((a, m) => a + m.score, 0) / count * 10) / 10 : null;
    return { mocks: mocks, count: count, best: best, avg: avg };
  }
  function mockStatsCellsHTML() {
    const st = mockStats();
    return '<div class="res-grid three" style="margin-top:12px">' +
      '<div class="res-cell"><b>' + st.count + '</b><span>Full mocks</span></div>' +
      '<div class="res-cell"><b>' + (st.count ? fmtScore(st.best) : '\u2014') + '</b><span>Best score</span></div>' +
      '<div class="res-cell"><b>' + (st.count ? fmtScore(st.avg) : '\u2014') + '</b><span>Average</span></div>' +
      '</div>';
  }
  function openMockLogSheet() {
    openSheet('<div class="sheet-handle"></div>' +
      '<div class="sheet-head"><div class="sheet-title">Log a mock</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<p class="small muted">For mocks you took elsewhere (test series, books, YouTube). It will appear in your mock history and stats.</p>' +
      '<div class="field"><label for="ml-name">Mock name</label><input class="input" id="ml-name" type="text" value="Mock ' + (mockStats().count + 1) + '" maxlength="60"></div>' +
      '<div class="field"><label for="ml-date">Date</label><input class="input" id="ml-date" type="date" value="' + dateKey() + '"></div>' +
      '<div class="row" style="align-items:flex-start;gap:10px">' +
      '<div class="field grow"><label for="ml-total">Total questions</label><input class="input" id="ml-total" type="number" inputmode="numeric" min="1" max="300" value="100"></div>' +
      '<div class="field grow"><label for="ml-correct">Correct</label><input class="input" id="ml-correct" type="number" inputmode="numeric" min="0" value="0"></div>' +
      '<div class="field grow"><label for="ml-wrong">Wrong</label><input class="input" id="ml-wrong" type="number" inputmode="numeric" min="0" value="0"></div>' +
      '</div>' +
      '<div class="note-box mt12">Skipped = total \u2212 correct \u2212 wrong. Marks = correct \u2212 wrong \u00f7 3.</div>' +
      '<div class="sheet-actions"><button class="btn primary block" data-act="save-manual-mock">' + icon('check', 2.4) + ' Save mock</button><button class="btn block" data-act="close-sheet">Cancel</button></div>');
  }
  function saveManualMock() {
    const nameEl = $('#ml-name'), dateEl = $('#ml-date'), totalEl = $('#ml-total'), cEl = $('#ml-correct'), wEl = $('#ml-wrong');
    if (!nameEl || !totalEl) return;
    const name = nameEl.value.trim() || 'Mock';
    const dateStr = dateEl && dateEl.value ? dateEl.value : dateKey();
    const total = Number(totalEl.value), correct = Number(cEl.value), wrong = Number(wEl.value);
    if (![total, correct, wrong].every((v) => Number.isInteger(v) && v >= 0)) { toast('Enter whole numbers for total, correct and wrong.'); return; }
    if (total < 1 || total > 300) { toast('Total questions must be between 1 and 300.'); return; }
    if (correct + wrong > total) { toast('Correct + wrong cannot be more than total questions.'); return; }
    const skipped = total - correct - wrong;
    const attempted = correct + wrong;
    const score = Math.round((correct - wrong / 3) * 100) / 100;
    const accuracy = attempted ? Math.round(correct / attempted * 1000) / 10 : 0;
    const d = new Date(dateStr + 'T12:00:00');
    const iso = isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
    state.history.unshift({ id: 'h' + Date.now(), quizId: null, kind: 'mock', manual: true, title: name, date: iso, total: total, correct: correct, wrong: wrong, skipped: skipped, score: score, accuracy: accuracy, durationSec: 0 });
    if (state.history.length > 50) state.history = state.history.slice(0, 50);
    touchActivity();
    save();
    closeSheet();
    toast('Mock saved \u00b7 ' + fmtScore(score) + ' marks.');
    refresh();
  }
  function renderHistory() {
    const top = topbarHTML({ back: '#/practice', kicker: 'Practice', title: 'Mocks & history' });
    let html = '<div class="page">';
    html += '<div class="card"><div class="eyebrow">Full mock performance</div>' + mockStatsCellsHTML() + '</div>';
    html += '<div class="btn-row mt12"><button class="btn primary" data-act="open-mock-confirm">' + icon('timer') + ' Take full mock</button><button class="btn" data-act="open-mocklog-sheet">' + icon('plus') + ' Log a mock</button></div>';
    html += '<div class="section-head"><div class="h2">All attempts</div><span class="small muted">' + state.history.length + ' saved</span></div>';
    if (!state.history.length) {
      html += '<div class="empty"><div class="empty-ico">' + icon('chart') + '</div><b>No attempts yet</b><p>Take a quick practice set or a full mock. Every result is saved here automatically. You can also log mocks you took offline.</p></div>';
    } else {
      html += '<div>' + state.history.map((h) => historyRowHTML(h, !!h.manual)).join('') + '</div>';
    }
    html += '<div class="note-box mt16">History is stored only on this device. Export a backup from Settings before clearing browser data.</div></div>';
    return { top: top, view: html };
  }

  /* ---------------------------------------------------------------- errors */
  function errorSubjectLabel(e) {
    return e.manual ? subjectLabel(e.subject) : subjectLabel(e.subject);
  }
  function renderErrors() {
    const top = topbarHTML({ back: '#/practice', kicker: 'Practice', title: 'Error log' });
    const open = state.errors.filter((e) => !e.resolved).length;
    const resolved = state.errors.filter((e) => e.resolved).length;
    const errQ = state.errors.filter((e) => !e.resolved && e.qid && QUIZ_MAP[e.qid]).length;
    if (['open', 'resolved', 'all'].indexOf(ui.errorFilter) < 0) ui.errorFilter = 'open';
    const list = state.errors.filter((e) => ui.errorFilter === 'all' ? true : ui.errorFilter === 'open' ? !e.resolved : e.resolved);
    let html = '<div class="page">';
    html += '<div class="card"><div class="between"><div><div class="eyebrow">Your personal weakness list</div><div class="h2 mt4">' + open + ' open \u00b7 ' + resolved + ' fixed</div></div><span class="fact-ico" style="background:var(--red-soft);color:var(--red-ink)">' + icon('flag') + '</span></div>' +
      '<div class="btn-row mt16"><button class="btn primary" data-act="start-errors"' + (errQ ? '' : ' disabled') + '>' + icon('rotate') + ' Fix open mistakes' + (errQ ? ' (' + errQ + ')' : '') + '</button><button class="btn" data-act="open-error-sheet">' + icon('plus') + ' Add</button></div></div>';
    html += '<div class="note-box mt12">Wrong answers from quizzes and tests are added here automatically. A mistake leaves this list when you re-attempt it correctly in <strong>Fix your mistakes</strong> or mark it resolved yourself. Add mistakes from offline mocks with <strong>Add</strong>.</div>';
    html += '<div class="chips mt16">' + [['open', 'Open', open], ['resolved', 'Resolved', resolved], ['all', 'All', state.errors.length]].map((f) =>
      '<button class="chip ' + (ui.errorFilter === f[0] ? 'active' : '') + '" data-act="error-filter" data-f="' + f[0] + '">' + f[1] + ' <span class="count">' + f[2] + '</span></button>'
    ).join('') + '</div>';
    if (!list.length) {
      html += '<div class="empty"><div class="empty-ico">' + icon('shield') + '</div><b>' + (ui.errorFilter === 'resolved' ? 'Nothing resolved yet' : 'No open mistakes') + '</b><p>' + (ui.errorFilter === 'resolved' ? 'Mistakes you fix will appear here as proof of progress.' : 'Take a quiz. Every wrong answer lands here with its explanation so you can fix it.') + '</p></div>';
    } else {
      html += '<div class="mt8">' + list.map((e) => {
        const q = e.qid && QUIZ_MAP[e.qid] ? QUIZ_MAP[e.qid] : null;
        const when = e.last || e.date;
        return '<div class="card" style="margin-top:10px">' +
          '<div class="ri-head"><span class="tag ' + tagClass(e.manual ? e.subject : e.subject) + '">' + esc(errorSubjectLabel(e)) + '</span><span class="pill">' + esc(e.topic || 'General') + '</span>' +
          (e.resolved ? '<span class="pill green">' + icon('check', 2.6) + ' Resolved</span>' : '<span class="pill amber">Open' + (e.misses > 1 ? ' \u00b7 missed ' + e.misses + 'x' : '') + '</span>') + '</div>' +
          '<div class="ri-q mt8">' + esc(q ? q.q : (e.note || '')) + '</div>' +
          (q && e.chosen !== null && e.chosen !== undefined && !e.resolved ? '<div class="small muted mt4">Last wrong choice: ' + 'ABCD'.charAt(e.chosen) + '. ' + esc(q.options[e.chosen]) + '</div>' : '') +
          '<div class="tiny muted mt8">' + (e.source ? esc(e.source) + ' \u00b7 ' : (e.manual ? 'Added manually \u00b7 ' : '')) + fmtShortDate(when) + '</div>' +
          '<div class="row wrap mt12" style="gap:8px">' +
          (q && !e.resolved ? '<button class="btn small primary" data-act="practice-error-q" data-qid="' + q.id + '">' + icon('edit') + ' Practise</button>' : '') +
          (q ? '<button class="btn small" data-act="review-error" data-id="' + e.id + '">Review</button>' : '') +
          '<button class="btn small" data-act="toggle-error" data-id="' + e.id + '">' + (e.resolved ? 'Reopen' : 'Mark resolved') + '</button>' +
          '<button class="icon-btn" data-act="delete-error" data-id="' + e.id + '" aria-label="Delete mistake" style="margin-left:auto">' + icon('trash') + '</button>' +
          '</div></div>';
      }).join('') + '</div>';
    }
    html += '</div>';
    return { top: top, view: html };
  }
  function openAddErrorSheet() {
    openSheet('<div class="sheet-handle"></div>' +
      '<div class="sheet-head"><div class="sheet-title">Add a mistake</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<p class="small muted">Use this for mistakes from offline mocks, books or test series. Writing it in your own words is half the fix.</p>' +
      '<div class="field"><label for="me-subject">Subject</label><select class="input" id="me-subject">' +
      '<option value="Maths">Maths</option><option value="Reasoning">Reasoning</option><option value="GA">General Awareness</option><option value="Current Affairs">Current Affairs</option><option value="Other">Other</option></select></div>' +
      '<div class="field"><label for="me-topic">Topic / question type</label><input class="input" id="me-topic" type="text" placeholder="e.g. Boat & stream, syllogism, Mughal period" maxlength="60"></div>' +
      '<div class="field"><label for="me-note">What went wrong? One-line correct method</label><textarea class="textarea" id="me-note" placeholder="e.g. I forgot to convert km/h to m/s. Always multiply by 5/18 first."></textarea></div>' +
      '<div class="sheet-actions"><button class="btn primary block" data-act="save-manual-error">' + icon('check', 2.4) + ' Save mistake</button><button class="btn block" data-act="close-sheet">Cancel</button></div>');
  }
  function saveManualError() {
    const subEl = $('#me-subject'), topicEl = $('#me-topic'), noteEl = $('#me-note');
    if (!subEl || !noteEl) return;
    const note = noteEl.value.trim();
    if (!note) { toast('Write what went wrong in one line.'); return; }
    state.errors.unshift({ id: 'e' + Date.now() + Math.random().toString(36).slice(2, 5), qid: null, subject: subEl.value, topic: topicEl.value.trim() || 'General', note: note, date: new Date().toISOString(), manual: true, misses: 1, resolved: false });
    touchActivity();
    save();
    closeSheet();
    ui.errorFilter = 'open';
    toast('Mistake saved to your error log.');
    refresh();
  }
  function openErrorReview(id) {
    const e = state.errors.find((x) => x.id === id);
    if (!e) return;
    const q = e.qid && QUIZ_MAP[e.qid] ? QUIZ_MAP[e.qid] : null;
    if (!q) { toast('This mistake is not linked to a question.'); return; }
    const chosen = e.chosen;
    const opts = q.options.map((o, i) => {
      let cls = '';
      if (i === q.answer) cls = 'correct';
      else if (chosen === i) cls = 'wrong';
      return '<div class="opt ' + cls + ' locked" style="margin-top:8px"><span class="opt-key">' + 'ABCD'.charAt(i) + '</span><span class="opt-text">' + esc(o) + '</span></div>';
    }).join('');
    openSheet('<div class="sheet-handle"></div>' +
      '<div class="sheet-head"><div class="sheet-title">Review mistake</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<div class="q-meta"><span class="tag ' + tagClass(q.subject) + '">' + esc(subjectLabel(q.subject)) + '</span><span class="pill">' + esc(q.topic) + '</span></div>' +
      '<div class="q-text" style="margin-top:10px">' + esc(q.q) + '</div>' + opts +
      '<div class="explain mt12"><b>Why</b>' + esc(q.explain) + '</div>' +
      '<div class="sheet-actions">' +
      (!e.resolved ? '<button class="btn primary block" data-act="practice-error-q" data-qid="' + q.id + '">' + icon('edit') + ' Practise this question</button>' : '') +
      '<button class="btn block" data-act="close-sheet">Close</button></div>');
  }

  /* ----------------------------------------------------------------- cards */
  function cardDue(c) {
    const st = state.cards[c.id];
    return !st || st.dueAt <= Date.now();
  }
  function cardStats(cards) {
    const now = Date.now();
    let nw = 0, dueLearning = 0, dueAll = 0, known = 0;
    cards.forEach((c) => {
      const st = state.cards[c.id];
      if (!st) { nw++; dueAll++; return; }
      if (st.dueAt <= now) dueAll++;
      if (st.bucket === 2) known++; else if (st.dueAt <= now) dueLearning++;
    });
    return { total: cards.length, new: nw, dueAll: dueAll, dueLearning: dueLearning, known: known };
  }
  function cardBarHTML(known, due, total, segs) {
    segs = segs || 10;
    let out = '<span class="cards-progress" style="display:flex">';
    for (let k = 0; k < segs; k++) {
      const f = (k + 0.5) / segs;
      const cls = f < known / Math.max(1, total) ? 'known' : f < (known + due) / Math.max(1, total) ? 'due' : '';
      out += '<i class="' + cls + '"></i>';
    }
    return out + '</span>';
  }
  function renderCards() {
    const top = topbarHTML({ kicker: 'Flashcards', title: 'Active recall', actions: TOP_ACTIONS });
    const subs = [['All', 'All'], ['Maths', 'Maths'], ['Reasoning', 'Reasoning'], ['GA', 'General Awareness']];
    const countsBySub = {};
    CARDS.forEach((c) => { countsBySub[c.subject] = (countsBySub[c.subject] || 0) + 1; });
    const visible = CARDS.filter((c) => ui.cardSubject === 'All' || c.subject === ui.cardSubject);
    const st = cardStats(visible);
    const barDue = st.new + st.dueLearning;
    let html = '<div class="page">';
    html += '<div class="card"><div class="between"><div><div class="eyebrow">Spaced repetition</div><div class="h2 mt4">' + st.dueAll + ' card' + (st.dueAll === 1 ? '' : 's') + ' ready</div>' +
      '<div class="small muted mt4">' + st.new + ' new \u00b7 ' + Math.max(0, st.dueAll - st.new) + ' due for review \u00b7 ' + st.known + ' learned</div></div>' +
      '<span class="fact-ico" style="width:46px;height:46px;border-radius:15px;background:var(--primary-soft);color:var(--primary)">' + icon('cards') + '</span></div>' +
      '<div class="mt16">' + cardBarHTML(st.known, barDue, st.total, 24) + '</div>' +
      '<div class="btn-row mt16"><button class="btn primary" data-act="start-cards" data-mode="due"' + (st.dueAll ? '' : ' disabled') + '>Study due</button>' +
      '<button class="btn" data-act="start-cards" data-mode="all">Study all</button></div></div>';
    html += '<div class="chips mt16" aria-label="Filter decks">' + subs.map((s) =>
      '<button class="chip ' + (ui.cardSubject === s[0] ? 'active' : '') + '" data-act="card-subject" data-subject="' + s[0] + '">' + s[1] + ' <span class="count">' + (s[0] === 'All' ? CARDS.length : (countsBySub[s[0]] || 0)) + '</span></button>'
    ).join('') + '</div>';
    const decks = [];
    const map = {};
    visible.forEach((c) => {
      const key = c.subject + '::' + c.topic;
      if (!map[key]) { map[key] = { key: key, subject: c.subject, topic: c.topic, cards: [] }; decks.push(map[key]); }
      map[key].cards.push(c);
    });
    html += '<div class="section-head"><div class="h2">Decks</div><span class="small muted">' + decks.length + ' topics</span></div>';
    html += decks.map((d) => {
      const ds = cardStats(d.cards);
      const segs = cardBarHTML(ds.known, ds.new + ds.dueLearning, ds.total, 10);
      return '<button class="deck-list-item" data-act="start-deck" data-subject="' + esc(d.subject) + '" data-topic="' + esc(d.topic) + '">' +
        '<span class="lc-ico sub-' + d.subject + '" style="width:40px;height:40px;border-radius:12px;flex:none">' + subjectIcon(d.subject) + '</span>' +
        '<span class="grow"><span class="h3" style="display:block">' + esc(d.topic) + '</span>' +
        '<span class="small muted" style="display:block;margin-top:2px">' + esc(subjectLabel(d.subject)) + ' \u00b7 ' + d.cards.length + ' card' + (d.cards.length === 1 ? '' : 's') + '</span>' +
        '<span class="mt8" style="display:block">' + segs + '</span></span>' +
        '<span class="deck-counts">' + (ds.dueAll ? '<b>' + ds.dueAll + '</b> ready' : (ds.known === ds.total ? 'All learned' : '\u2014')) + '<br>' + ds.known + '/' + ds.total + ' learned</span>' +
        '</button>';
    }).join('');
    html += '<div class="note-box mt16"><strong>How it works:</strong> tap a card to reveal the answer, then grade yourself. <em>Again</em> brings it back in 10 minutes, <em>Good</em> in 1 day, <em>Easy</em> in 3 days. New cards are always ready. For the 5 Jan sprint, study the <em>Sprint</em>-friendly topics: formulas, art &amp; culture, polity, geography, economy, science, static GK and current affairs.</div>';
    html += '</div>';
    return { top: top, view: html };
  }
  function startCardSession(title, cards) {
    if (!cards || !cards.length) { toast('No cards in this deck yet.'); return; }
    const sorted = cards.slice().sort((a, b) => (cardDue(a) ? 0 : 1) - (cardDue(b) ? 0 : 1));
    ui.cardSession = {
      title: title,
      queue: sorted.map((c) => c.id),
      pos: 0,
      flipped: false,
      done: false,
      stats: { again: 0, good: 0, easy: 0 },
      requeued: {},
      againIds: []
    };
    go('#/study');
  }
  function gradeRowHTML() {
    return '<div class="grade-row">' +
      '<button class="grade-btn again" data-act="card-grade" data-g="again">Again<small>10 min</small></button>' +
      '<button class="grade-btn good" data-act="card-grade" data-g="good">Good<small>tomorrow</small></button>' +
      '<button class="grade-btn easy" data-act="card-grade" data-g="easy">Easy<small>3 days</small></button>' +
      '</div>';
  }
  function renderStudy() {
    const s = ui.cardSession;
    const top = topbarHTML({ back: '#/cards', kicker: 'Flashcards', title: s.title });
    const totalGrades = s.stats.again + s.stats.good + s.stats.easy;
    if (s.done || s.pos >= s.queue.length) {
      s.done = true;
      let html = '<div class="page">' +
        '<div class="card result-hero"><div class="score-big" style="font-size:44px">' + totalGrades + '</div><div class="score-label">cards reviewed</div>' +
        '<div class="result-sub">' + esc(s.title) + '</div>' +
        '<div class="res-grid three"><div class="res-cell bad"><b>' + s.stats.again + '</b><span>Again</span></div><div class="res-cell"><b>' + s.stats.good + '</b><span>Good</span></div><div class="res-cell good"><b>' + s.stats.easy + '</b><span>Easy</span></div></div></div>' +
        '<div class="btn-row mt16">' + (s.againIds.length ? '<button class="btn primary" data-act="card-repeat-again">' + icon('rotate') + ' Repeat again cards</button>' : '') +
        '<button class="btn" data-go="#/cards">Back to decks</button></div>' +
        '<div class="note-box mt16">Grading <strong>Again</strong> does not mean failure \u2014 it schedules the card sooner. What matters is that you tried to recall before flipping.</div></div>';
      return { top: top, view: html };
    }
    const card = CARD_MAP[s.queue[s.pos]];
    const pct = Math.round(s.pos / s.queue.length * 100);
    let html = '<div class="page">' +
      '<div class="between small muted" style="margin-bottom:8px"><span>Card ' + (s.pos + 1) + ' of ' + s.queue.length + '</span><span>' + esc(s.title) + '</span></div>' +
      '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
      '<div class="flash-wrap mt16">' +
      '<div class="flash ' + (s.flipped ? 'flipped' : '') + '" data-act="card-flip" role="button" tabindex="0" aria-label="Flashcard. Tap to reveal the answer.">' +
      '<div class="flash-face flash-front"><div class="flash-top"><span class="tag ' + tagClass(card.subject) + '">' + esc(subjectLabel(card.subject)) + '</span><span class="pill">' + esc(card.topic) + '</span></div>' +
      '<div class="flash-q">' + esc(card.front) + '</div><div class="flash-hint">' + icon('rotate') + ' Tap to reveal</div></div>' +
      '<div class="flash-face flash-back"><div class="flash-top"><span class="pill">' + esc(card.topic) + '</span><span class="pill">Answer</span></div>' +
      '<div class="flash-a">' + esc(card.back) + '</div><div class="flash-hint" style="opacity:.82">' + icon('rotate') + ' Tap to hide</div></div>' +
      '</div></div>' +
      '<div id="card-grade">' + (s.flipped ? gradeRowHTML() : '<button class="btn primary block mt16" data-act="card-flip">Reveal answer</button>') + '</div>' +
      '<p class="tiny muted mt12" style="text-align:center">Again = see it soon \u00b7 Good = tomorrow \u00b7 Easy = in 3 days</p>' +
      '</div>';
    return { top: top, view: html };
  }
  function cardFlip() {
    const s = ui.cardSession;
    if (!s || s.done) return;
    s.flipped = !s.flipped;
    const fl = $('.flash');
    if (fl) fl.classList.toggle('flipped', s.flipped);
    const grade = $('#card-grade');
    if (grade) grade.innerHTML = s.flipped ? gradeRowHTML() : '<button class="btn primary block mt16" data-act="card-flip">Reveal answer</button>';
  }
  function gradeCard(g) {
    const s = ui.cardSession;
    if (!s || s.done) return;
    const id = s.queue[s.pos];
    const card = CARD_MAP[id];
    if (!card) { s.pos++; if (s.pos >= s.queue.length) s.done = true; render(); return; }
    const now = Date.now();
    const prev = state.cards[id] || { reps: 0, lapses: 0 };
    if (g === 'again') {
      state.cards[id] = { dueAt: now + 10 * 60 * 1000, bucket: 1, reps: (prev.reps || 0) + 1, lapses: (prev.lapses || 0) + 1, last: now };
      s.stats.again++;
      if (!s.requeued[id]) { s.requeued[id] = true; s.queue.push(id); }
      if (s.againIds.indexOf(id) < 0) s.againIds.push(id);
    } else if (g === 'good') {
      state.cards[id] = { dueAt: now + DAY, bucket: 2, reps: (prev.reps || 0) + 1, lapses: prev.lapses || 0, last: now };
      s.stats.good++;
    } else {
      state.cards[id] = { dueAt: now + 3 * DAY, bucket: 2, reps: (prev.reps || 0) + 1, lapses: prev.lapses || 0, last: now };
      s.stats.easy++;
    }
    s.pos++;
    s.flipped = false;
    if (s.pos >= s.queue.length) s.done = true;
    touchActivity();
    save();
    render();
  }

  /* ------------------------------------------------------------------ plan */
  function renderPlan() {
    const top = topbarHTML({
      kicker: state.track === 'sprint' ? 'Sprint · 5 Jan 2027' : 'Full Prep · Next attempt',
      title: 'Plan',
      actions: TOP_ACTIONS
    });
    const tabs = state.track === 'sprint'
      ? [['schedule', '4-day schedule'], ['exam', 'Exam-day plan']]
      : [['roadmap', 'Roadmap'], ['syllabus', 'Syllabus'], ['mocks', 'Mocks'], ['library', 'Library'], ['research', 'Topper research']];
    if (!ui.planTab[state.track] || !tabs.some((t) => t[0] === ui.planTab[state.track])) ui.planTab[state.track] = tabs[0][0];
    const tab = ui.planTab[state.track];
    const chips = '<div class="chips" aria-label="Plan sections">' + tabs.map((t) =>
      '<button class="chip ' + (tab === t[0] ? 'active' : '') + '" data-act="plan-tab" data-tab="' + t[0] + '">' + t[1] + '</button>'
    ).join('') + '</div>';
    let body = '';
    if (state.track === 'sprint') body = tab === 'exam' ? planExamDay() : planSprintSchedule();
    else body = tab === 'roadmap' ? planFullRoadmap() : tab === 'syllabus' ? planFullSyllabus() : tab === 'mocks' ? planFullMocks() : tab === 'library' ? planFullLibrary() : planFullResearch();
    return { top: top, view: '<div class="page">' + chips + body + '</div>' };
  }
  function planSprintSchedule() {
    const days = sprintDays();
    ensureOpenDays();
    let total = 0, done = 0;
    days.forEach((d) => { total += d.tasks.length; done += dayDone(d); });
    const pct = total ? Math.round(done / total * 100) : 0;
    const t = TRACKS.sprint || {};
    let html = '<div class="card mt12"><div class="eyebrow">1\u20134 January 2027 \u00b7 exam on 5 January</div><div class="h2 mt4">' + esc(t.title || '4-Day Sprint') + '</div>' +
      '<p class="small muted mt8" style="line-height:1.55">' + esc(t.description || '') + '</p>' +
      '<div class="between mt16 small strong"><span>' + done + ' of ' + total + ' tasks done</span><span>' + pct + '%</span></div>' +
      '<div class="progress mt8"><i style="width:' + pct + '%"></i></div></div>';
    html += '<div class="note-box mt12"><strong>Honest reality check:</strong> four days cannot cover the whole syllabus and this plan cannot guarantee selection. It targets roughly 32\u201342 marks from 48\u201368 accurate attempts \u2014 enough to give you a real shot, not a promise. Cutoffs depend on vacancies, competition and normalisation. Full Prep is your long game for the next attempt.</div>';
    html += '<div class="section-head"><div class="h2">Day-by-day schedule</div><span class="small muted">Tap a day</span></div>';
    html += '<div class="stack-12">' + days.map((d, i) => {
      const open = !!ui.openDays[d.id];
      const dn = dayDone(d);
      const parts = d.label.split(' \u00b7 ');
      return '<div class="acc card ' + (open ? 'open' : '') + '">' +
        '<button class="acc-head" data-act="toggle-day" data-id="' + d.id + '" aria-expanded="' + open + '">' +
        '<span class="acc-day"><small>DAY</small><b>' + (i + 1) + '</b></span>' +
        '<span class="grow"><span class="acc-title" style="display:block">' + esc(d.title) + '</span><span class="acc-sub" style="display:block">' + esc(parts[1] || d.date) + ' \u00b7 ' + dn + '/' + d.tasks.length + ' done</span></span>' +
        '<span class="acc-chev">' + icon('down') + '</span></button>' +
        '<div class="acc-body">' + (d.focus ? '<p class="small muted" style="padding:0 4px 10px;line-height:1.5">' + esc(d.focus) + '</p>' : '') +
        d.tasks.map((tk) => taskHTML(tk, !!state.tasks[tk.id])).join('') + '</div></div>';
    }).join('') + '</div>';
    html += '<div class="btn-row mt16"><button class="btn soft" data-act="plan-tab" data-tab="exam">' + icon('timer') + ' Exam-day battle plan</button></div>';
    return html;
  }
  function planExamDay() {
    const e = SPRINT.examDay;
    if (!e) return '<div class="note-box mt12">No exam-day plan found.</div>';
    let html = '<div class="card mt12"><div class="eyebrow">Tuesday, 5 January 2027</div><div class="h2 mt4">' + esc(e.title) + '</div>' +
      '<p class="small muted mt8" style="line-height:1.55">' + esc(e.intro) + '</p></div>';
    html += '<div class="card mt12"><div class="eyebrow">The 90-minute order</div><div class="mt8">' + (e.blocks || []).map((b) =>
      '<div class="exam-block"><div class="exam-window">' + esc(b.window) + '</div><div><div class="exam-sec">' + esc(b.section) + '</div><div class="exam-plan">' + esc(b.plan) + '</div></div></div>'
    ).join('') + '</div></div>';
    html += '<div class="card mt12"><div class="eyebrow">Attempt targets</div><div class="mt8">' + (e.targets || []).map((t) =>
      '<div class="between" style="padding:9px 0;border-bottom:1px dashed var(--line);align-items:flex-start"><span class="pill primary" style="flex:none">' + esc(t.label) + '</span><span class="small" style="text-align:right;line-height:1.45">' + esc(t.value) + '</span></div>'
    ).join('') + '<p class="tiny muted" style="margin-top:10px">Targets are guides for pacing, not guarantees. Accuracy matters more than attempts.</p></div></div>';
    html += '<div class="card mt12"><div class="eyebrow">Rules that protect your marks</div><ul class="rule-list">' + (e.rules || []).map((r) => '<li>' + esc(r) + '</li>').join('') + '</ul></div>';
    html += '<div class="card mt12"><div class="eyebrow">Carry with you</div><ul class="rule-list">' + (e.documents || []).map((r) => '<li>' + esc(r) + '</li>').join('') + '</ul>' +
      '<p class="tiny muted" style="margin-top:10px">Follow the official admit card and CEN instructions for your centre. Carry originals, reach early, and keep everything in one transparent folder.</p></div>';
    html += '<div class="note-box mt12"><strong>After the exam:</strong> rest for 2\u20133 days, then switch to Full Prep. Log your honest attempt and mistakes while they are fresh.</div>';
    return html;
  }
  function planFullRoadmap() {
    const f = FULL;
    const phases = f.phases || [];
    const active = activeFullPhaseIdx();
    let html = '<div class="card mt12"><div class="eyebrow">Full Prep \u00b7 next NTPC UG attempt</div><div class="h2 mt4">Zero to top, in phases</div>' +
      '<p class="small muted mt8" style="line-height:1.55">' + esc(f.intro || '') + '</p></div>';
    html += '<div class="section-head"><div class="h2">Phases</div><span class="small muted">' + phases.length + ' phases</span></div>';
    html += '<div class="timeline">' + phases.map((p, i) =>
      '<div class="tl-item ' + (i === active ? 'active' : '') + '">' +
      '<div class="phase-when">' + esc(p.when) + (i === active ? ' \u00b7 current phase' : '') + '</div>' +
      '<div class="phase-name">' + esc(p.name) + '</div>' +
      '<div class="phase-goal">' + esc(p.goal) + '</div>' +
      '<div class="card soft mt8"><ul class="phase-focus">' + (p.focus || []).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
      '<div class="divider" style="margin:10px 0"></div><div class="eyebrow" style="margin-bottom:2px">Milestones</div>' +
      (p.milestones || []).map((m, j) => {
        const id = p.id + '-m' + j;
        const on = !!state.milestones[id];
        return '<button class="milestone ' + (on ? 'on' : '') + '" data-act="toggle-milestone" data-id="' + id + '" role="checkbox" aria-checked="' + on + '"><span class="check ' + (on ? 'on' : '') + '">' + icon('check', 2.8) + '</span><span>' + esc(m) + '</span></button>';
      }).join('') +
      '</div></div>'
    ).join('') + '</div>';
    html += '<div class="section-head"><div class="h2">Principles that make it work</div></div>';
    html += '<div class="card">' + (f.principles || []).map((p, i) => '<div class="principle"><span class="principle-num">' + (i + 1) + '</span><span>' + esc(p) + '</span></div>').join('') + '</div>';
    html += '<div class="section-head"><div class="h2">Current-affairs system</div><span class="small muted">20\u201330 min daily</span></div>';
    html += '<div class="card"><div class="eyebrow">One source, repeated</div><p class="small muted mt8" style="line-height:1.55">GA is 40 of 100 questions in CBT-1. Current affairs is where most aspirants drown in PDFs. Do not.</p><ul class="rule-list mt12">' +
      ['Daily (20 min): read one current-affairs source only \u2014 this app\u2019s lesson plus one monthly compilation or YouTube round-up.',
       'Write 5\u201310 facts in a current-affairs notebook: date, fact, one-line context, and the static-GK link (state, scheme, organisation, person).',
       'Next day (10 min): cover the facts and recall them before reading anything new. Add flashcards for facts you forget twice.',
       'Weekly (30 min): take a current-affairs quiz / self-test. Add every miss to the error log.',
       'Monthly (60 min): revise the whole month from your notebook and one revision PDF. For NTPC, revise the last 8\u201310 months before the exam; stop collecting new sources in the final week.'
      ].map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>';
    html += '<div class="section-head"><div class="h2">Weekly timetable</div></div>';
    html += (f.weekly || []).map((w) =>
      '<div class="card mt12"><div class="eyebrow">' + esc(w.day) + '</div><div class="mt8">' + (w.blocks || []).map((b) =>
        '<div class="timetable-row"><div class="tt-time">' + esc(b.time) + '</div><div>' + esc(b.task) + '</div></div>'
      ).join('') + '</div></div>'
    ).join('');
    html += '<div class="section-head"><div class="h2">The 2-hour bad-day minimum</div></div>';
    html += '<div class="card"><ul class="rule-list">' + (f.minimumDay || []).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
      '<div class="note-box mt12">' + esc(f.minimumNote || '') + '</div></div>';
    html += '<div class="note-box mt16"><strong>Typing test note:</strong> ' + esc(f.typingNote || '') + '</div>';
    return html;
  }
  function planFullSyllabus() {
    let total = 0, done = 0;
    SYLLABUS.forEach((s) => { total += s.items.length; done += s.items.filter((it) => state.syllabus[it.id]).length; });
    const pct = total ? Math.round(done / total * 100) : 0;
    let html = '<div class="card mt12"><div class="eyebrow">Syllabus tracker</div><div class="h2 mt4">' + done + ' of ' + total + ' topics done</div>' +
      '<div class="progress mt12"><i style="width:' + pct + '%"></i></div>' +
      '<p class="small muted mt8" style="line-height:1.55">Tick a topic only when you can explain the concept from memory <em>and</em> have solved at least 20\u201330 questions on it, including PYQs.</p></div>';
    SYLLABUS.forEach((s) => {
      const dn = s.items.filter((it) => state.syllabus[it.id]).length;
      html += '<div class="card syl-block mt12"><div class="syl-head"><span class="tag ' + tagClass(s.subject) + '">' + esc(s.subject) + '</span><span class="syl-count">' + dn + '/' + s.items.length + ' done</span></div>' +
        s.items.map((it) => {
          const on = !!state.syllabus[it.id];
          return '<button class="syl-item ' + (on ? 'on' : '') + '" data-act="toggle-syllabus" data-id="' + it.id + '" role="checkbox" aria-checked="' + on + '"><span class="check ' + (on ? 'on' : '') + '">' + icon('check', 2.8) + '</span><span>' + esc(it.name) + '</span></button>';
        }).join('') + '</div>';
    });
    html += '<div class="note-box mt16">Cross-check this list against the official CEN syllabus when the next notification is released. The syllabus can change between cycles.</div>';
    return html;
  }
  function planFullMocks() {
    const st = mockStats();
    let html = '<div class="card mt12"><div class="eyebrow">Mock tests</div><div class="h2 mt4">Mocks are the training ground</div>' +
      '<p class="small muted mt8" style="line-height:1.55">One Sunday full mock + 2 hours of analysis beats three unanalysed tests. Every wrong answer and every lucky guess should go into your error log.</p>' +
      mockStatsCellsHTML() + '</div>';
    html += '<div class="btn-row mt12"><button class="btn primary" data-act="open-mock-confirm">' + icon('timer') + ' Take full mock</button><button class="btn" data-act="open-mocklog-sheet">' + icon('plus') + ' Log a mock</button></div>';
    html += '<div class="section-head"><div class="h2">Mock history</div><button class="link-btn" data-go="#/history">All attempts</button></div>';
    if (!st.count) {
      html += '<div class="empty"><div class="empty-ico">' + icon('target') + '</div><b>No full mocks yet</b><p>Start with a sectional test this week, then take one full mock every Sunday at the real exam time.</p></div>';
    } else {
      html += '<div>' + st.mocks.map((h) => historyRowHTML(h, !!h.manual)).join('') + '</div>';
    }
    html += '<div class="note-box mt16"><strong>How to analyse a mock:</strong> classify every mistake \u2014 concept gap, silly calculation, misread question, time pressure, or guess. Re-solve the same questions after 2 days. Repeat until the same mistake type stops appearing.</div>';
    return html;
  }
  function planFullLibrary() {
    let html = '<div class="note-box mt12"><strong>One source per subject.</strong> Every serious aspirant in the research said the same thing: fewer resources, revised many times. Use these links to pick one book, one video teacher and one current-affairs source \u2014 then stop collecting.</div>';
    RESOURCES.forEach((cat) => {
      html += '<div class="resource-cat"><div class="eyebrow">' + esc(cat.category) + '</div><div class="mt8">' +
        cat.items.map((it) => {
          const inner = '<div class="r-title">' + icon(it.url ? 'link' : 'book') + esc(it.title) + '</div><div class="r-note">' + esc(it.note) + '</div>';
          return it.url
            ? '<a class="resource-item" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>'
            : '<div class="resource-item no-link">' + inner + '</div>';
        }).join('') + '</div></div>';
    });
    html += '<div class="note-box mt16">Some links are third-party coaching pages, Reddit threads or GitHub projects. They are not official RRB material. Always verify exam pattern, dates and rules from the official RRB application portal and CEN PDF.</div>';
    return html;
  }
  function planFullResearch() {
    let html = '<div class="card mt12"><div class="eyebrow">Topper research</div><div class="h2 mt4">What selected aspirants actually did</div>' +
      '<p class="small muted mt8" style="line-height:1.55">' + esc(RESEARCH.intro || '') + '</p></div>';
    html += '<div class="note-box mt12"><strong>Read with care:</strong> ' + esc(RESEARCH.caveat || '') + '</div>';
    html += '<div class="section-head"><div class="h2">10 principles worth copying</div></div>';
    html += '<div class="card">' + (RESEARCH.synthesis || []).map((s) =>
      '<div class="principle"><span class="principle-num">' + icon('check', 2.8) + '</span><span><strong>' + esc(s.title) + '.</strong> ' + esc(s.body) + '</span></div>'
    ).join('') + '</div>';
    html += '<div class="section-head"><div class="h2">Sources</div><span class="small muted">' + (RESEARCH.sources || []).length + ' checked</span></div>';
    html += (RESEARCH.sources || []).map((s) =>
      '<div class="card source-card mt12">' +
      '<div class="source-meta"><span class="pill primary">' + esc(s.type) + '</span><span>' + esc(s.source) + '</span><span>\u00b7</span><span>' + esc(s.date) + '</span></div>' +
      '<a class="source-title" style="display:block;margin-top:8px;color:var(--text)" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + ' ' + icon('link') + '</a>' +
      '<div class="source-take">' + esc(s.takeaway) + '</div>' +
      '<details class="src-details"><summary>What they did &amp; what to steal</summary>' +
      '<ul class="source-points">' + (s.points || []).map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul>' +
      '<div class="source-steal">' + esc(s.steal) + '</div></details>' +
      '</div>'
    ).join('');
    html += '<div class="note-box mt16">Scores and journeys on Reddit are self-reported. GitHub projects are independent tools, not official RRB material. Use these ideas as evidence of what worked for some serious aspirants, then adapt them to your own routine.</div>';
    return html;
  }

  /* ---------------------------------------------------------------- search */
  let SEARCH_INDEX = null;
  function buildSearchIndex() {
    const out = { lessons: [], cards: [], questions: [], extra: [] };
    LESSONS.forEach((l) => {
      const text = [stripHTML(l.intro)].concat((l.sections || []).map((s) => stripHTML(s.body)), (l.takeaways || []).map(stripHTML)).join(' ');
      out.lessons.push({
        type: 'lesson', id: l.id, title: l.title, sub: (l.subject === 'GA' ? 'General Awareness' : l.subject) + ' \u00b7 ' + l.read + ' min',
        body: text, hay: (l.title + ' ' + l.subtitle + ' ' + l.subject + ' ' + text).toLowerCase()
      });
    });
    CARDS.forEach((c) => {
      out.cards.push({
        type: 'card', id: c.id, title: c.front, back: c.back, sub: subjectLabel(c.subject) + ' \u00b7 ' + c.topic,
        hay: (c.front + ' ' + c.back + ' ' + c.topic + ' ' + subjectLabel(c.subject)).toLowerCase()
      });
    });
    QUIZ.forEach((q) => {
      out.questions.push({
        type: 'question', id: q.id, title: q.q, sub: subjectLabel(q.subject) + ' \u00b7 ' + q.topic + ' \u00b7 ' + q.level,
        hay: (q.q + ' ' + q.options.join(' ') + ' ' + q.topic + ' ' + subjectLabel(q.subject) + ' ' + (q.explain || '')).toLowerCase()
      });
    });
    RESOURCES.forEach((cat) => (cat.items || []).forEach((it) => {
      out.extra.push({
        type: 'resource', title: it.title, sub: 'Resource \u00b7 ' + cat.category, url: it.url, body: it.note,
        hay: (it.title + ' ' + it.note + ' ' + cat.category).toLowerCase()
      });
    }));
    (RESEARCH.sources || []).forEach((s) => {
      out.extra.push({
        type: 'source', title: s.title, sub: 'Topper research \u00b7 ' + s.source, url: s.url, body: s.takeaway,
        hay: (s.title + ' ' + s.source + ' ' + s.takeaway + ' ' + (s.points || []).join(' ') + ' ' + (s.steal || '')).toLowerCase()
      });
    });
    (RESEARCH.synthesis || []).forEach((s, i) => {
      out.extra.push({
        type: 'research', title: s.title, sub: 'Topper principle ' + (i + 1), url: null, body: s.body,
        hay: (s.title + ' ' + s.body).toLowerCase()
      });
    });
    return out;
  }
  function getSearchIndex() {
    if (!SEARCH_INDEX) SEARCH_INDEX = buildSearchIndex();
    return SEARCH_INDEX;
  }
  function escapeRegExp(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function highlightMatch(text, q) {
    const str = String(text == null ? '' : text);
    if (!q) return esc(str);
    let re;
    try { re = new RegExp(escapeRegExp(q), 'ig'); } catch (e) { return esc(str); }
    let out = '', last = 0, m;
    while ((m = re.exec(str))) {
      if (m[0] === '') { re.lastIndex++; continue; }
      out += esc(str.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>';
      last = m.index + m[0].length;
    }
    return out + esc(str.slice(last));
  }
  function snippetAround(text, q, len) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    if (t.length <= len) return t;
    const i = q ? t.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (i < 0) return t.slice(0, len - 1) + '\u2026';
    const start = Math.max(0, i - Math.floor(len * 0.3));
    const end = Math.min(t.length, start + len);
    return (start > 0 ? '\u2026' : '') + t.slice(start, end) + (end < t.length ? '\u2026' : '');
  }
  const SEARCH_SUGGESTIONS = ['Percentage', 'Polity', 'Syllogism', 'Coding', 'Mughal', 'Current affairs', 'Padma', 'Time and work'];
  function renderSearch() {
    const top = topbarHTML({ backAct: 'search-back', kicker: 'Search', title: 'Find anything' });
    const html = '<div class="search-bar">' + icon('search') +
      '<input id="search-input" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="Lessons, cards, questions, sources\u2026" value="' + esc(ui.searchQuery) + '" aria-label="Search lessons, flashcards, questions and research"></div>' +
      '<div id="search-results"></div>';
    return { top: top, view: '<div class="page">' + html + '</div>', after: bindSearchInput };
  }
  function bindSearchInput() {
    const inp = $('#search-input');
    if (!inp) return;
    inp.addEventListener('input', function () { ui.searchQuery = inp.value; renderSearchResults(); });
    renderSearchResults();
  }
  function searchGroupHTML(label, total, shown, itemsHtml) {
    return '<div class="search-group"><div class="between"><div class="eyebrow">' + esc(label) + '</div><span class="tiny muted">' + total + (total > shown ? ' \u00b7 top ' + shown : '') + '</span></div><div class="mt8">' + itemsHtml + '</div></div>';
  }
  function renderSearchResults() {
    const box = $('#search-results');
    if (!box) return;
    const q = (ui.searchQuery || '').trim();
    if (q.length < 2) {
      box.innerHTML = '<div class="mt16"><div class="eyebrow">Try searching for</div><div class="chips mt8">' +
        SEARCH_SUGGESTIONS.map((s) => '<button class="chip" data-act="search-suggest" data-q="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div></div>' +
        '<div class="note-box mt16">Search covers all ' + LESSONS.length + ' lessons, ' + CARDS.length + ' flashcards, ' + QUIZ.length + ' practice questions, the resource library and the topper research. Type at least 2 letters.</div>';
      return;
    }
    const idx = getSearchIndex();
    const ql = q.toLowerCase();
    const pick = (arr, limit) => { const all = arr.filter((x) => x.hay.indexOf(ql) >= 0); return { all: all, list: all.slice(0, limit) }; };
    const L = pick(idx.lessons, 8), C = pick(idx.cards, 8), Q = pick(idx.questions, 8), X = pick(idx.extra, 8);
    let html = '';
    if (L.list.length) {
      html += searchGroupHTML('Lessons', L.all.length, L.list.length, L.list.map((l) => {
        const sub = l.sub + ' \u00b7 Tap to read';
        const bodySnip = l.body.toLowerCase().indexOf(ql) >= 0 ? snippetAround(l.body, q, 150) : '';
        return '<button class="search-item" data-go="#/lesson/' + l.id + '"><div class="si-title">' + highlightMatch(l.title, q) + '</div>' +
          '<div class="si-sub">' + esc(sub) + '</div>' +
          (bodySnip ? '<div class="si-sub">' + highlightMatch(bodySnip, q) + '</div>' : '') + '</button>';
      }).join(''));
    }
    if (C.list.length) {
      html += searchGroupHTML('Flashcards', C.all.length, C.list.length, C.list.map((c) =>
        '<button class="search-item" data-act="search-open-card" data-id="' + c.id + '"><div class="si-title">' + highlightMatch(snippetAround(c.title, q, 140), q) + '</div>' +
        '<div class="si-sub">' + highlightMatch(snippetAround(c.back, q, 160), q) + '</div>' +
        '<div class="si-sub">' + esc(c.sub) + ' \u00b7 Tap to study this card</div></button>'
      ).join(''));
    }
    if (Q.list.length) {
      html += searchGroupHTML('Practice questions', Q.all.length, Q.list.length, Q.list.map((x) =>
        '<button class="search-item" data-act="open-question" data-qid="' + x.id + '"><div class="si-title">' + highlightMatch(snippetAround(x.title, q, 170), q) + '</div>' +
        '<div class="si-sub">' + esc(x.sub) + ' \u00b7 Tap to see the answer and explanation</div></button>'
      ).join(''));
    }
    if (X.list.length) {
      html += searchGroupHTML('Library & research', X.all.length, X.list.length, X.list.map((x) => {
        const inner = '<div class="si-title">' + highlightMatch(x.title, q) + '</div>' +
          '<div class="si-sub">' + esc(x.sub) + '</div>' +
          (x.body ? '<div class="si-sub">' + highlightMatch(snippetAround(x.body, q, 150), q) + '</div>' : '');
        return x.url
          ? '<a class="search-item" href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>'
          : '<div class="search-item">' + inner + '</div>';
      }).join(''));
    }
    if (!html) {
      html = '<div class="empty"><div class="empty-ico">' + icon('search') + '</div><b>No matches for \u201c' + esc(q) + '\u201d</b><p>Check the spelling, or try a shorter word like \u201cpercent\u201d, \u201cpolity\u201d, \u201ccoding\u201d or \u201cPadma\u201d.</p></div>';
    }
    box.innerHTML = html;
  }
  function openQuestionSheet(qid) {
    const q = QUIZ_MAP[qid];
    if (!q) { toast('Question not found.'); return; }
    const opts = q.options.map((o, i) => {
      const ok = i === q.answer;
      return '<div class="opt ' + (ok ? 'correct locked' : 'locked') + '"><span class="opt-key">' + 'ABCD'.charAt(i) + '</span><span class="opt-text">' + esc(o) + '</span></div>';
    }).join('');
    openSheet('<div class="sheet-handle"></div>' +
      '<div class="sheet-head"><div class="sheet-title">Question bank</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<div class="q-meta"><span class="tag ' + tagClass(q.subject) + '">' + esc(subjectLabel(q.subject)) + '</span><span class="pill">' + esc(q.topic) + '</span><span class="pill">' + esc(q.level) + '</span></div>' +
      '<div class="q-text" style="margin-top:10px">' + esc(q.q) + '</div>' + opts +
      '<div class="explain mt12"><b>Why</b>' + esc(q.explain) + '</div>' +
      '<div class="sheet-actions">' +
      '<button class="btn primary block" data-act="quick-subject" data-subject="' + esc(q.subject) + '">' + icon('edit') + ' Practise ' + esc(subjectLabel(q.subject)) + '</button>' +
      '<button class="btn block" data-act="close-sheet">Close</button></div>');
  }

  /* -------------------------------------------------------------- settings */
  function buildBackup() {
    return { app: 'railway-prep', version: 1, exportedAt: new Date().toISOString(), state: state };
  }
  function backupSummaryHTML(st) {
    const lessons = Object.keys(st.doneLessons || {}).length;
    const hist = (st.history || []).length;
    const errs = (st.errors || []).length;
    const cards = Object.keys(st.cards || {}).length;
    return '<strong>' + lessons + '</strong> lesson' + (lessons === 1 ? '' : 's') + ' done, <strong>' + cards + '</strong> flashcard' + (cards === 1 ? '' : 's') +
      ' studied, <strong>' + hist + '</strong> saved attempt' + (hist === 1 ? '' : 's') + ' and <strong>' + errs + '</strong> error-log entr' + (errs === 1 ? 'y' : 'ies') + '.';
  }
  function openSettingsSheet() {
    let used = 0;
    try { used = (localStorage.getItem(KEY) || '').length; } catch (e) { used = 0; }
    const kb = used >= 1024 ? (Math.round(used / 1024 * 10) / 10) + ' KB' : used + ' bytes';
    const themeBtns = [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map((t) =>
      '<button class="seg-btn ' + (state.theme === t[0] ? 'active' : '') + '" data-act="set-theme" data-value="' + t[0] + '" aria-pressed="' + (state.theme === t[0]) + '">' + t[1] + '</button>'
    ).join('');
    const fontBtns = [[0.92, 'Small'], [1, 'Standard'], [1.12, 'Large']].map((f) =>
      '<button class="seg-btn ' + (+state.fontScale === f[0] ? 'active' : '') + '" data-act="font-set" data-scale="' + f[0] + '" aria-pressed="' + (+state.fontScale === f[0]) + '">' + f[1] + '</button>'
    ).join('');
    openSheet('<div class="sheet-handle"></div>' +
      '<div class="sheet-head"><div class="sheet-title">Settings</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<div class="setting-row" style="flex-direction:column;align-items:stretch;gap:9px"><div><div class="setting-title">Theme</div><div class="setting-desc">System follows your phone\u2019s light or dark mode.</div></div><div class="seg" role="group" aria-label="Theme">' + themeBtns + '</div></div>' +
      '<div class="setting-row" style="flex-direction:column;align-items:stretch;gap:9px"><div><div class="setting-title">Lesson text size</div><div class="setting-desc">Also adjustable inside every lesson with the A\u2212 / A / A+ buttons.</div></div><div class="seg" role="group" aria-label="Lesson text size">' + fontBtns + '</div></div>' +
      '<div class="divider"></div>' +
      '<div class="eyebrow">Backup &amp; restore</div>' +
      '<p class="small muted mt8" style="line-height:1.55">Progress lives only in this browser. Before clearing browser data or changing phones, save a backup. It includes completed lessons, bookmarks, quiz history, error log, flashcard schedule and any unfinished test.</p>' +
      '<div class="sheet-actions">' +
      '<button class="btn primary block" data-act="backup-download">' + icon('download') + ' Download backup file</button>' +
      '<button class="btn block" data-act="backup-copy">' + icon('copy') + ' Copy backup as text</button>' +
      '<button class="btn block" data-act="open-import">' + icon('upload') + ' Import a backup</button>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="setting-row"><div><div class="setting-title">Stored on this device</div><div class="setting-desc">' + CARDS.length + ' cards \u00b7 ' + QUIZ.length + ' questions \u00b7 ' + LESSONS.length + ' lessons \u00b7 ' + kb + ' of progress</div></div></div>' +
      '<div class="btn-row mt12"><button class="btn danger grow" data-act="ask-reset">' + icon('trash') + ' Reset all progress</button></div>' +
      '<p class="tiny muted mt12" style="line-height:1.5;text-align:center">Railway Prep v' + esc(META.version || '1.0') + ' \u00b7 works offline after first load \u00b7 unofficial study material. Verify exam rules from the official RRB CEN and your admit card.</p>');
  }
  function downloadBackup() {
    try {
      const blob = new Blob([JSON.stringify(buildBackup())], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'railway-prep-backup-' + dateKey() + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 4000);
      toast('Backup file downloaded.');
    } catch (e) {
      toast('Could not create the file here. Use \u201cCopy backup as text\u201d instead.');
    }
  }
  function showRawBackup(json) {
    openSheet('<div class="sheet-handle"></div>' +
      '<div class="sheet-head"><div class="sheet-title">Backup text</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<p class="small muted">Long-press the text, choose Select all, then Copy. Paste it into Notes, a message to yourself, or a file.</p>' +
      '<div class="field"><textarea class="textarea" id="backup-raw" readonly style="min-height:150px;font-size:12px;font-family:ui-monospace,Menlo,monospace">' + esc(json) + '</textarea></div>' +
      '<div class="sheet-actions"><button class="btn primary block" data-act="close-sheet">Done</button></div>');
    const ta = $('#backup-raw');
    if (ta) { try { ta.focus(); ta.select(); } catch (e) {} }
  }
  function copyBackup() {
    const json = JSON.stringify(buildBackup());
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(json).then(function () {
        toast('Backup copied. Paste it in Notes or a message to yourself.');
      }).catch(function () { showRawBackup(JSON.stringify(buildBackup(), null, 2)); });
    } else {
      showRawBackup(JSON.stringify(buildBackup(), null, 2));
    }
  }
  function openImportSheet() {
    openSheet('<div class="sheet-handle"></div>' +
      '<div class="sheet-head"><div class="sheet-title">Import a backup</div><button class="icon-btn" data-act="close-sheet" aria-label="Close">' + icon('x') + '</button></div>' +
      '<p class="small muted">Restore progress from a Railway Prep backup file or from backup text you saved earlier. Importing replaces the progress currently on this device.</p>' +
      '<div class="field"><label for="import-file">Option 1 \u00b7 Backup file (.json)</label><input class="input" id="import-file" type="file" accept="application/json,.json,text/plain"></div>' +
      '<div class="field"><label for="import-text">Option 2 \u00b7 Paste backup text</label><textarea class="textarea" id="import-text" placeholder="Paste the backup text here\u2026" spellcheck="false" autocomplete="off"></textarea></div>' +
      '<div class="sheet-actions"><button class="btn primary block" data-act="do-import">' + icon('upload') + ' Restore from pasted text</button><button class="btn block" data-act="close-sheet">Cancel</button></div>');
  }
  function requestImport(text) {
    if (!text || !String(text).trim()) { toast('Nothing to import yet.'); return; }
    let obj;
    try { obj = JSON.parse(String(text).trim()); } catch (e) { toast('That is not valid backup JSON. Copy the whole backup text and try again.'); return; }
    if (!obj || obj.app !== 'railway-prep' || !obj.state || typeof obj.state !== 'object') { toast('This is not a Railway Prep backup.'); return; }
    const st = normalizeState(obj.state);
    confirmDialog({
      title: 'Restore this backup?',
      body: 'This backup has ' + backupSummaryHTML(st) + '<br><br>Restoring <strong>replaces</strong> everything currently on this device.',
      confirmText: 'Restore backup',
      cancelText: 'Cancel',
      onConfirm: function () { applyState(st, 'Backup restored.'); }
    });
  }
  function applyState(st, msg) {
    state = normalizeState(st);
    save();
    applyPrefs();
    ui.sprintDay = null; ui.openDays = null; ui.cardSession = null;
    ui.learnSubject = 'All'; ui.cardSubject = 'All'; ui.errorFilter = 'open';
    ui.searchQuery = '';
    bypassGuard = true;
    closeSheet();
    toast(msg || 'Restored.');
    if (location.hash === '#/today') {
      bypassGuard = false;
      currentRoute = parseHash();
      render();
    } else {
      location.hash = '#/today';
    }
  }
  function askReset() {
    confirmDialog({
      title: 'Reset all progress?',
      body: 'This deletes your completed lessons, task ticks, bookmarks, quiz history, error log, flashcard schedule and any unfinished test on this device. ' + '<strong>This cannot be undone.</strong> Export a backup first if you are not sure.',
      confirmText: 'Delete everything',
      cancelText: 'Keep my progress',
      danger: true,
      onConfirm: function () {
        state = defaultState();
        ui.sprintDay = null; ui.openDays = null; ui.cardSession = null;
        ui.learnSubject = 'All'; ui.cardSubject = 'All'; ui.errorFilter = 'open';
        save();
        applyPrefs();
        bypassGuard = true;
        closeSheet();
        toast('All progress reset.');
        if (location.hash === '#/today') {
          bypassGuard = false;
          currentRoute = parseHash();
          render();
        } else {
          location.hash = '#/today';
        }
      }
    });
  }
  function updateBookmarkButtons(id) {
    const on = !!state.bookmarks[id];
    $$('[data-act="bookmark-lesson"][data-id="' + id + '"]').forEach(function (b) {
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', on ? 'Remove bookmark' : 'Bookmark lesson');
    });
  }

  /* --------------------------------------------------------------- actions */
  function handleAction(act, el, e) {
    const data = el.dataset || {};
    switch (act) {
      case 'sheet-backdrop':
        if (e.target && e.target.closest && e.target.closest('.sheet')) return;
        closeSheet();
        break;
      case 'close-sheet':
        closeSheet();
        break;
      case 'confirm-yes': {
        const fn = ui.pendingConfirm;
        closeSheet();
        if (fn) fn();
        break;
      }
      case 'open-settings':
        openSettingsSheet();
        break;
      case 'set-theme':
        state.theme = data.value;
        applyPrefs();
        save();
        $$('[data-act="set-theme"]').forEach(function (b) {
          const on = b.dataset.value === state.theme;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        break;
      case 'font-set':
        state.fontScale = parseFloat(data.scale) || 1;
        applyPrefs();
        save();
        $$('[data-act="font-set"]').forEach(function (b) {
          const on = Math.abs((parseFloat(b.dataset.scale) || 1) - state.fontScale) < 0.001;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        break;
      case 'backup-download':
        downloadBackup();
        break;
      case 'backup-copy':
        copyBackup();
        break;
      case 'open-import':
        openImportSheet();
        break;
      case 'do-import': {
        const ta = $('#import-text');
        requestImport(ta ? ta.value : '');
        break;
      }
      case 'ask-reset':
        askReset();
        break;
      case 'set-track':
        if (data.track === 'sprint' || data.track === 'full') {
          state.track = data.track;
          save();
          render();
        }
        break;
      case 'search-back':
        go(ui.searchReturn || '#/today');
        break;
      case 'search-suggest': {
        ui.searchQuery = data.q || '';
        const inp = $('#search-input');
        if (inp) inp.value = ui.searchQuery;
        renderSearchResults();
        break;
      }
      case 'search-open-card': {
        const card = CARD_MAP[data.id];
        if (card) startCardSession(card.topic, [card]);
        break;
      }
      case 'open-question':
        openQuestionSheet(data.qid);
        break;
      case 'bookmark-lesson': {
        const id = data.id;
        if (state.bookmarks[id]) delete state.bookmarks[id]; else state.bookmarks[id] = Date.now();
        save();
        if (currentRoute && currentRoute.name === 'learn') refresh(); else updateBookmarkButtons(id);
        break;
      }
      case 'pick-day':
        ui.sprintDay = Number(data.i);
        render();
        break;
      case 'quick-mixed':
        startPractice('Mixed');
        break;
      case 'quick-subject':
        startPractice(data.subject);
        break;
      case 'quick-chapter':
        startChapterPractice(data.lesson);
        break;
      case 'open-chapter-sheet':
        openChapterSheet();
        break;
      case 'start-chapter':
        closeSheet();
        startChapterPractice(data.lesson);
        break;
      case 'open-quick-sheet':
        openQuickSheet();
        break;
      case 'start-quick':
        startPractice(data.subject);
        break;
      case 'open-section-sheet':
        openSectionSheet();
        break;
      case 'start-section':
        startSection(data.key);
        break;
      case 'open-mock-confirm':
        openMockConfirm();
        break;
      case 'start-mock':
        startMock();
        break;
      case 'start-errors':
        startErrorsQuiz();
        break;
      case 'resume-quiz':
        go('#/quiz');
        break;
      case 'discard-quiz': {
        const aq = state.activeQuiz;
        if (!aq) break;
        confirmDialog({
          title: 'Discard saved test?',
          body: 'Your answers from <strong>' + esc(aq.title) + '</strong> will be deleted. This cannot be undone.',
          confirmText: 'Discard test',
          cancelText: 'Keep it',
          danger: true,
          onConfirm: function () {
            state.activeQuiz = null;
            save();
            closeSheet();
            toast('Saved test discarded.');
            refresh();
          }
        });
        break;
      }
      case 'leave-quiz': {
        const target = ui.pendingNav || '#/practice';
        bypassGuard = true;
        closeSheet();
        if (location.hash === target) navigate(); else location.hash = target;
        break;
      }
      case 'submit-from-sheet':
        finalizeQuiz(false);
        break;
      case 'choose-opt': {
        const aq = state.activeQuiz;
        if (!aq) break;
        const q = aq.questions[aq.index];
        const idx = Number(data.i);
        if (aq.instant && aq.answers[q.id] !== undefined) break;
        if (aq.answers[q.id] === idx) break;
        aq.answers[q.id] = idx;
        save();
        if (aq.instant) render({ noAnim: true, keepScroll: true }); else refresh();
        break;
      }
      case 'quiz-prev': {
        const aq = state.activeQuiz;
        if (!aq || aq.index <= 0) break;
        aq.index--;
        save();
        render({ noAnim: true });
        break;
      }
      case 'quiz-next': {
        const aq = state.activeQuiz;
        if (!aq) break;
        if (aq.index >= aq.questions.length - 1) {
          if (aq.instant) finalizeQuiz(false); else openSubmitConfirm();
        } else {
          aq.index++;
          save();
          render({ noAnim: true });
        }
        break;
      }
      case 'quiz-mark': {
        const aq = state.activeQuiz;
        if (!aq) break;
        const q = aq.questions[aq.index];
        if (aq.marked[q.id]) delete aq.marked[q.id]; else aq.marked[q.id] = true;
        save();
        refresh();
        break;
      }
      case 'quiz-palette':
        openPalette();
        break;
      case 'close-palette':
        if (el.classList.contains('palette') && e.target && e.target.closest && e.target.closest('.palette-sheet')) return;
        closePalette();
        break;
      case 'quiz-jump': {
        const aq = state.activeQuiz;
        if (!aq) break;
        aq.index = Math.max(0, Math.min(aq.questions.length - 1, Number(data.i) || 0));
        save();
        closePalette();
        render({ noAnim: true });
        break;
      }
      case 'retry-wrong':
        retryWrong();
        break;
      case 'review-filter':
        ui.reviewFilter = data.f || 'all';
        refresh();
        break;
      case 'open-mocklog-sheet':
        openMockLogSheet();
        break;
      case 'save-manual-mock':
        saveManualMock();
        break;
      case 'delete-history': {
        const id = data.id;
        confirmDialog({
          title: 'Delete this mock log?',
          body: 'It will be removed from your mock history and stats.',
          confirmText: 'Delete',
          danger: true,
          onConfirm: function () {
            state.history = state.history.filter(function (h) { return h.id !== id; });
            save();
            closeSheet();
            refresh();
            toast('Mock log deleted.');
          }
        });
        break;
      }
      case 'error-filter':
        ui.errorFilter = data.f || 'open';
        refresh();
        break;
      case 'open-error-sheet':
        openAddErrorSheet();
        break;
      case 'save-manual-error':
        saveManualError();
        break;
      case 'practice-error-q': {
        const q = QUIZ_MAP[data.qid];
        if (!q) { toast('Question not found.'); break; }
        if (guardResume()) break;
        startQuiz({ kind: 'errors', title: 'Fix: ' + q.topic, questions: [q], instant: true, timed: false });
        break;
      }
      case 'review-error':
        openErrorReview(data.id);
        break;
      case 'toggle-error': {
        const er = state.errors.find(function (x) { return x.id === data.id; });
        if (!er) break;
        er.resolved = !er.resolved;
        if (er.resolved) er.resolvedAt = new Date().toISOString(); else delete er.resolvedAt;
        save();
        refresh();
        break;
      }
      case 'delete-error': {
        const id = data.id;
        confirmDialog({
          title: 'Delete this mistake?',
          body: 'It will be removed from your error log permanently.',
          confirmText: 'Delete mistake',
          danger: true,
          onConfirm: function () {
            state.errors = state.errors.filter(function (x) { return x.id !== id; });
            save();
            closeSheet();
            refresh();
          }
        });
        break;
      }
      case 'toggle-task': {
        const id = data.id;
        if (state.tasks[id]) delete state.tasks[id];
        else { state.tasks[id] = Date.now(); touchActivity(); }
        save();
        refresh();
        break;
      }
      case 'toggle-lesson-done': {
        const id = data.id;
        if (state.doneLessons[id]) delete state.doneLessons[id];
        else { state.doneLessons[id] = Date.now(); touchActivity(); }
        save();
        refresh();
        break;
      }
      case 'toggle-day':
        if (!ui.openDays) ui.openDays = {};
        ui.openDays[data.id] = !ui.openDays[data.id];
        refresh();
        break;
      case 'toggle-milestone': {
        const id = data.id;
        if (state.milestones[id]) delete state.milestones[id];
        else { state.milestones[id] = Date.now(); touchActivity(); }
        save();
        refresh();
        break;
      }
      case 'toggle-syllabus': {
        const id = data.id;
        if (state.syllabus[id]) delete state.syllabus[id];
        else { state.syllabus[id] = Date.now(); touchActivity(); }
        save();
        refresh();
        break;
      }
      case 'plan-tab':
        ui.planTab[state.track] = data.tab;
        render();
        break;
      case 'open-exam-tab':
        ui.planTab[state.track] = 'exam';
        go('#/plan');
        break;
      case 'open-roadmap':
        ui.planTab.full = 'roadmap';
        go('#/plan');
        break;
      case 'card-subject':
        ui.cardSubject = data.subject || 'All';
        refresh();
        break;
      case 'start-cards': {
        const visible = CARDS.filter(function (c) { return ui.cardSubject === 'All' || c.subject === ui.cardSubject; });
        const label = ui.cardSubject === 'All' ? 'All subjects' : subjectLabel(ui.cardSubject);
        if (data.mode === 'due') {
          const due = visible.filter(cardDue);
          if (!due.length) { toast('Nothing is due right now. Try Study all or come back later.'); break; }
          startCardSession('Due cards \u00b7 ' + label, due);
        } else {
          startCardSession('All cards \u00b7 ' + label, visible);
        }
        break;
      }
      case 'start-deck': {
        const list = CARDS.filter(function (c) { return c.subject === data.subject && c.topic === data.topic; });
        startCardSession(data.topic, list);
        break;
      }
      case 'card-flip':
        cardFlip();
        break;
      case 'card-grade':
        gradeCard(data.g);
        break;
      case 'card-repeat-again': {
        const s = ui.cardSession;
        if (!s || !s.againIds.length) break;
        const ids = s.againIds.slice();
        s.queue = ids.slice();
        s.pos = 0;
        s.done = false;
        s.flipped = false;
        s.stats = { again: 0, good: 0, easy: 0 };
        s.requeued = {};
        s.againIds = [];
        render();
        break;
      }
      default:
        break;
    }
  }

  /* ----------------------------------------------------------------- events */
  function onClick(e) {
    const t = e.target;
    if (!t || !t.closest) return;
    const actEl = t.closest('[data-act]');
    if (actEl) {
      const act = actEl.getAttribute('data-act');
      if (actEl.disabled) return;
      if (act) {
        e.preventDefault();
        handleAction(act, actEl, e);
        return;
      }
    }
    const goEl = t.closest('[data-go]');
    if (goEl) {
      e.preventDefault();
      go(goEl.getAttribute('data-go'));
    }
  }
  function onKeyDown(e) {
    if (e.key === 'Escape') {
      if ($('.palette')) { closePalette(); return; }
      if ($('#sheet-root .sheet-backdrop')) { closeSheet(); return; }
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      const t = e.target;
      if (!t || !t.matches) return;
      if (t.matches('div[role="link"][data-go]') || t.matches('.flash[data-act]')) {
        e.preventDefault();
        t.click();
      }
    }
  }
  function onChange(e) {
    const t = e.target;
    if (!t || t.id !== 'import-file') return;
    const file = t.files && t.files[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { toast('That file is too large to be a Railway Prep backup.'); return; }
    const reader = new FileReader();
    reader.onload = function () { requestImport(String(reader.result || '')); };
    reader.onerror = function () { toast('Could not read that file. Try pasting the backup text instead.'); };
    reader.readAsText(file);
  }

  /* ------------------------------------------------------------------- init */
  function injectOfflineBadge() {
    if ($('.offline-badge')) return;
    const b = document.createElement('div');
    b.className = 'offline-badge';
    b.setAttribute('role', 'status');
    b.textContent = 'Offline \u00b7 everything still works';
    document.body.appendChild(b);
  }
  function syncOnline() {
    document.body.classList.toggle('offline', navigator.onLine === false);
  }
  function registerSW() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }
  function init() {
    injectOfflineBadge();
    syncOnline();
    window.addEventListener('online', syncOnline);
    window.addEventListener('offline', syncOnline);
    applyPrefs();
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('scroll', updateTopbarScroll, { passive: true });
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('change', onChange);
    if ('scrollRestoration' in history) { try { history.scrollRestoration = 'manual'; } catch (e) {} }
    if (!location.hash) {
      location.hash = '#/today';
    } else {
      currentRoute = parseHash();
      navigate();
    }
    if (document.readyState === 'complete') registerSW(); else window.addEventListener('load', registerSW);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
