#!/usr/bin/env node
/* Build standalone Markdown from the app's content files.
   Usage: node scripts/build-md.mjs   (from the rrb-study folder) */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'md');
const LESSONS_DIR = path.join(OUT, 'lessons');
const require = createRequire(import.meta.url);

/* ---------------------------------------------------------------- load data */
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const scripts = [...indexHtml.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]).filter((s) => s !== 'app.js');
globalThis.window = {};
for (const s of scripts) require(path.join(ROOT, s));
const N = globalThis.window.NTPC;
const LESSONS = N.lessons || [];
const QUIZ = N.quiz || [];
const CARDS = N.cards || [];
const SPRINT = N.plan.sprint;
const FULL = N.plan.full;
const SYLLABUS = N.syllabus || [];
const RESEARCH = N.research || { sources: [], synthesis: [] };
const RESOURCES = N.resources || [];
const TRACKS = N.tracks || {};
const CHAPTER_TOPICS = N.chapterTopics || {};
const QB_NAME = 'RRB-NTPC-Question-Bank-' + QUIZ.length + '.md';
const FC_NAME = 'RRB-NTPC-Flashcards-' + CARDS.length + '.md';

/* ------------------------------------------------------- HTML → Markdown */
const NAMED = {
  nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", hellip: '…', mdash: '—', ndash: '–',
  rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', times: '×', divide: '÷', minus: '−', rarr: '→', larr: '←',
  harr: '↔', deg: '°', copy: '©', reg: '®', trade: '™', frac12: '½', frac14: '¼', frac34: '¾', sup2: '²',
  sup3: '³', middot: '·', bull: '•', check: '✓', hearts: '♥', laquo: '«', raquo: '»', shy: ''
};
function decodeEntities(s) {
  return String(s).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]+);/g, (m, e) => {
    if (e[0] === '#') {
      const cp = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      try { return String.fromCodePoint(cp); } catch (err) { return m; }
    }
    return Object.prototype.hasOwnProperty.call(NAMED, e) ? NAMED[e] : m;
  });
}
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'wbr']);
function parseHTML(html) {
  const root = { tag: '#root', attrs: '', cls: '', children: [] };
  const stack = [root];
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
  let last = 0, m;
  const pushText = (t) => { if (t) stack[stack.length - 1].children.push({ tag: '#text', text: decodeEntities(t) }); };
  while ((m = re.exec(html))) {
    pushText(html.slice(last, m.index));
    last = re.lastIndex;
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    if (closing) {
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) { stack.length = i; break; }
      }
    } else {
      const cls = /class\s*=\s*"([^"]*)"/i.exec(attrs);
      const node = { tag: tag, attrs: attrs, cls: cls ? cls[1] : '', children: [] };
      stack[stack.length - 1].children.push(node);
      if (!VOID.has(tag) && !/\/\s*$/.test(attrs)) stack.push(node);
    }
  }
  pushText(html.slice(last));
  return root;
}
function escText(t) {
  t = String(t).replace(/\s+/g, ' ');
  t = t.replace(/\\/g, '\\\\').replace(/([*_`\[\]])/g, '\\$1');
  t = t.replace(/<(?=[a-zA-Z/!?])/g, '&lt;');
  return t;
}
const INLINE = new Set(['strong', 'b', 'em', 'i', 'code', 'br', 'span', 'small', 'a', 'sup', 'sub', 'u']);
function rawText(node) {
  if (node.tag === '#text') return node.text;
  return (node.children || []).map(rawText).join('');
}
function renderInline(node, mode) {
  let out = '';
  for (const ch of node.children || []) {
    if (ch.tag === '#text') { out += escText(ch.text); continue; }
    if (ch.tag === 'strong' || ch.tag === 'b') {
      const t = renderInline(ch, mode).trim();
      if (t) out += '**' + t + '**';
    } else if (ch.tag === 'em' || ch.tag === 'i') {
      const t = renderInline(ch, mode).trim();
      if (t) out += '*' + t + '*';
    } else if (ch.tag === 'code') {
      const raw = rawText(ch).replace(/\s+/g, ' ').trim();
      if (raw.includes('`')) out += '`` ' + raw + ' ``'; else out += '`' + raw + '`';
    } else if (ch.tag === 'br') {
      out += (mode === 'table' || mode === 'li') ? '<br>' : '\n';
    } else if (ch.tag === 'a') {
      const href = (/href\s*=\s*"([^"]*)"/i.exec(ch.attrs) || [])[1] || '';
      const t = renderInline(ch, mode).trim();
      out += href ? '[' + t + '](' + href + ')' : t;
    } else {
      out += renderInline(ch, mode);
    }
  }
  return out;
}
function cleanBlock(t) {
  return String(t).split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).filter((l, i, arr) => !(l === '' && (i === 0 || i === arr.length - 1))).join('\n').trim();
}
function hardBreaks(t) { return t.replace(/\n/g, '  \n'); }
function mdCell(node) {
  return renderInline(node, 'table').replace(/[ \t]+/g, ' ').replace(/\n+/g, ' ').replace(/\|/g, '\\|').trim();
}
function renderTable(node) {
  const rows = [];
  const walk = (n, inHead) => {
    for (const ch of n.children || []) {
      if (ch.tag === 'tr') rows.push({ head: inHead, cells: (ch.children || []).filter((c) => c.tag === 'th' || c.tag === 'td') });
      else if (ch.tag === 'thead' || ch.tag === 'tbody' || ch.tag === 'tfoot') walk(ch, ch.tag === 'thead');
    }
  };
  walk(node, false);
  if (!rows.length) return '';
  let header = rows.find((r) => r.head) || rows[0];
  let body = rows.filter((r) => r !== header);
  const cols = Math.max(header.cells.length, ...body.map((r) => r.cells.length), 1);
  const rowLine = (r) => {
    const cells = [];
    for (let i = 0; i < cols; i++) cells.push(r.cells[i] ? mdCell(r.cells[i]) : '');
    return '| ' + cells.join(' | ') + ' |';
  };
  let out = rowLine(header) + '\n| ' + Array.from({ length: cols }, () => '---').join(' | ') + ' |\n';
  for (const r of body) out += rowLine(r) + '\n';
  return out + '\n';
}
function renderList(node) {
  const ordered = node.tag === 'ol';
  const items = [];
  let n = 1;
  for (const ch of node.children || []) {
    if (ch.tag !== 'li') continue;
    const inner = renderInline(ch, 'li').replace(/[ \t]+/g, ' ').replace(/\s*<br>\s*/g, '<br>').trim();
    if (!inner) continue;
    items.push((ordered ? (n++) + '. ' : '- ') + inner);
  }
  return items.length ? items.join('\n') + '\n\n' : '';
}
function renderDiv(ch) {
  const cls = ch.cls || '';
  const hasBlocks = (ch.children || []).some((c) => c.tag !== '#text' && !INLINE.has(c.tag));
  if (hasBlocks && !cls) return renderBlocks(ch);
  const innerClean = renderInline(ch, 'block').replace(/[ \t]+/g, ' ').split('\n').map((l) => l.trim()).join('\n').replace(/\n{2,}/g, '\n').trim();
  if (!innerClean) return '';
  if (cls === 'formula') {
    return '> 🧮 **Formula**  \n> ' + hardBreaks(innerClean).replace(/\n/g, '\n> ') + '\n\n';
  }
  if (cls === 'example') {
    return '> 📝 **Worked example**  \n> ' + hardBreaks(innerClean).replace(/\n/g, '\n> ') + '\n\n';
  }
  if (cls === 'callout') {
    return '> 💡 ' + hardBreaks(innerClean).replace(/\n/g, '\n> ') + '\n\n';
  }
  if (cls === 'trap') {
    return '> ⚠️ ' + hardBreaks(innerClean).replace(/\n/g, '\n> ') + '\n\n';
  }
  if (cls === 'small') {
    return '*' + innerClean.replace(/\n/g, ' ') + '*\n\n';
  }
  return hardBreaks(innerClean) + '\n\n';
}
function renderBlock(ch) {
  const tag = ch.tag;
  if (tag === 'p') {
    const t = cleanBlock(renderInline(ch, 'block'));
    return t ? hardBreaks(t) + '\n\n' : '';
  }
  if (tag === 'div') return renderDiv(ch);
  if (tag === 'table') return renderTable(ch);
  if (tag === 'ul' || tag === 'ol') return renderList(ch);
  if (/^h[1-6]$/.test(tag)) {
    const lvl = Number(tag[1]);
    return '#'.repeat(lvl) + ' ' + cleanBlock(renderInline(ch, 'block')).replace(/\n/g, ' ') + '\n\n';
  }
  if (tag === 'hr') return '---\n\n';
  if (tag === 'blockquote') {
    const inner = renderBlocks(ch).trim().replace(/\n/g, '\n> ');
    return '> ' + inner + '\n\n';
  }
  if (tag === 'pre') {
    return '```\n' + rawText(ch).replace(/^\n+|\n+$/g, '') + '\n```\n\n';
  }
  return renderBlocks(ch);
}
function renderBlocks(node) {
  let out = '';
  let inlineBuf = [];
  const flush = () => {
    if (!inlineBuf.length) return;
    const t = cleanBlock(renderInline({ children: inlineBuf }, 'block'));
    inlineBuf = [];
    if (t) out += hardBreaks(t) + '\n\n';
  };
  for (const ch of node.children || []) {
    if (ch.tag === '#text') {
      if (!ch.text.trim()) { if (inlineBuf.length) inlineBuf.push(ch); continue; }
      inlineBuf.push(ch);
    } else if (INLINE.has(ch.tag)) {
      inlineBuf.push(ch);
    } else {
      flush();
      out += renderBlock(ch);
    }
  }
  flush();
  return out;
}
function md(html) {
  const s = renderBlocks(parseHTML(String(html == null ? '' : html)));
  return s.replace(/[ \t]+\n/g, (m) => m.replace(/[ \t]+$/, '')).replace(/\n{3,}/g, '\n\n').trim();
}
function inlineMd(html) {
  return renderInline(parseHTML(String(html == null ? '' : html)), 'li').replace(/\s+/g, ' ').trim();
}

/* ------------------------------------------------------------ md utilities */
function t(s) { return String(s == null ? '' : s).replace(/([*_`\[\]])/g, '\\$1'); }
function subjectLabel(s) { return s === 'GA' ? 'General Awareness' : s; }
function rel(fromFile, toFile) { return path.relative(path.dirname(fromFile), toFile).split(path.sep).join('/'); }
function writeDoc(relPath, content) {
  const abs = path.join(OUT, relPath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content.replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n');
  return abs;
}
const ORDER = ['Strategy', 'Maths', 'Reasoning', 'GA'];
const orderedAll = ORDER.reduce((acc, sub) => acc.concat(LESSONS.filter((l) => l.subject === sub)), []);
const LESSON_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
const lessonFile = (id) => path.join('lessons', id + '.md');
const lessonLink = (fromRel, id) => rel(path.join(OUT, fromRel), path.join(OUT, lessonFile(id)));
const trackText = (l) => l.mustSprint ? 'Sprint must-do (also in Full Prep)' : 'Full Prep';
const SUBJECT_BOOK = {
  Strategy: 'RRB-NTPC-Strategy-Zero-to-Top.md',
  Maths: 'RRB-NTPC-Maths-Zero-to-Top.md',
  Reasoning: 'RRB-NTPC-Reasoning-Zero-to-Top.md',
  GA: 'RRB-NTPC-General-Awareness-Zero-to-Top.md'
};

/* ------------------------------------------------------- chapter practice */
function chapterQuestions(lessonId) {
  const topics = CHAPTER_TOPICS[lessonId] || [];
  if (!topics.length) return [];
  return QUIZ.filter((q) => topics.indexOf(q.topic) >= 0);
}
function chapterPracticeMd(l, fromRel) {
  const qs = chapterQuestions(l.id);
  if (!qs.length) {
    if (l.subject === 'Strategy') return '';
    const qb = rel(path.join(OUT, fromRel), path.join(OUT, QB_NAME));
    return '> **Chapter practice:** this full-prep extension has no dedicated bank questions yet. Finish the core chapters first, then use the [Question Bank](' + qb + ') for mixed practice.\n';
  }
  let out = '## Chapter practice — ' + qs.length + ' question' + (qs.length === 1 ? '' : 's') + '\n\n';
  out += '> **How to do this:** attempt each question on paper (or in your head) first, then check **Answer** and **How to solve**. Every solution is written step by step, so you learn the method — not just the answer.\n\n';
  qs.forEach((q, i) => {
    out += '### Q' + (i + 1) + '. ' + t(q.q) + '\n\n';
    q.options.forEach((o, j) => { out += '- **' + 'ABCD'.charAt(j) + '.** ' + t(o) + '\n'; });
    out += '\n**Answer: ' + 'ABCD'.charAt(q.answer) + ' — ' + t(q.options[q.answer]) + '**  \n';
    out += '**How to solve:** ' + t(q.explain) + '\n\n';
  });
  return out.trimEnd() + '\n';
}

/* ---------------------------------------------------------- lesson writers */
function lessonCore(l, opts = {}) {
  let out = '# ' + t(opts.heading || l.title) + '\n\n> ' + t(l.subtitle) + '\n\n';
  out += '**Subject:** ' + subjectLabel(l.subject) + ' · **Track:** ' + trackText(l) + ' · **Read time:** ' + l.read + ' min';
  if (opts.chapterNo) out += ' · **Chapter ' + opts.chapterNo + ' of ' + opts.chapterTotal + '**';
  out += '\n\n';
  const intro = md(l.intro);
  if (intro) out += intro + '\n\n';
  for (const s of l.sections || []) {
    out += '## ' + t(s.h) + '\n\n' + md(s.body) + '\n\n';
  }
  out += '## Remember this\n\n';
  for (const x of l.takeaways || []) out += '- ' + inlineMd(x) + '\n';
  return out.trimEnd() + '\n';
}
function chapterNav(l, fromRel) {
  const idx = orderedAll.findIndex((x) => x.id === l.id);
  const prev = idx > 0 ? orderedAll[idx - 1] : null;
  const next = idx >= 0 && idx < orderedAll.length - 1 ? orderedAll[idx + 1] : null;
  const parts = [];
  if (prev) parts.push('**Previous chapter:** [' + t(prev.title) + '](' + lessonLink(fromRel, prev.id) + ')');
  if (next) parts.push('**Next chapter:** [' + t(next.title) + '](' + lessonLink(fromRel, next.id) + ')');
  parts.push('**Subject book:** [' + (l.subject === 'GA' ? 'General Awareness' : l.subject) + ' — Zero to Top](' + rel(path.join(OUT, fromRel), path.join(OUT, SUBJECT_BOOK[l.subject])) + ')');
  parts.push('[All files & how to use](' + rel(path.join(OUT, fromRel), path.join(OUT, 'README.md')) + ')');
  return parts.join(' · ');
}
function writeLessons() {
  fs.mkdirSync(LESSONS_DIR, { recursive: true });
  for (const l of orderedAll) {
    const relPath = lessonFile(l.id);
    const body = lessonCore(l);
    const subjList = orderedAll.filter((x) => x.subject === l.subject);
    const cNo = subjList.findIndex((x) => x.id === l.id) + 1;
    let out = '# ' + t(l.title) + '\n\n';
    out += '> ' + t(l.subtitle) + '\n\n';
    out += '**Subject:** ' + subjectLabel(l.subject) + ' · **Chapter ' + cNo + ' of ' + subjList.length + '** · **' + trackText(l) + '** · **Read time:** ' + l.read + ' min\n\n';
    out += body.replace(/^# [^\n]*\n\n> [^\n]*\n\n\*\*Subject:[^\n]*\n\n/, '');
    const prac = chapterPracticeMd(l, relPath);
    if (prac) out += '\n---\n\n' + prac;
    out += '\n---\n\n' + chapterNav(l, relPath) + '\n';
    writeDoc(relPath, out);
  }
  return orderedAll.length;
}

/* ------------------------------------------------------------ compilations */
function compilationTitle(subject) {
  if (subject === 'GA') return 'General Awareness';
  return subject;
}
function writeSubjectCompilation(subject) {
  const list = orderedAll.filter((l) => l.subject === subject);
  const name = 'RRB-NTPC-' + (subject === 'GA' ? 'General-Awareness' : subject) + '-Zero-to-Top.md';
  const label = compilationTitle(subject);
  const totalQ = list.reduce((a, l) => a + chapterQuestions(l.id).length, 0);
  let out = '# ' + label + ' — Zero to Top (RRB NTPC CBT-1)\n\n';
  out += '**' + list.length + ' complete chapters**' + (totalQ ? ' · **' + totalQ + ' chapter-practice questions with step-by-step solutions**' : '') + ' · zero-base explanations, worked examples, memory hooks and "Remember this" boxes.\n\n';
  out += '> **How this book works:** read one chapter slowly (concept → worked examples → "Remember this"), then solve the **Chapter practice** at the end of that chapter, check each **How to solve**, and only then move to the next chapter. Every chapter is included below in full. The chapter links open the same chapter as a single file with the practice and next-chapter link at the end.\n\n';
  out += '## Chapters in this book\n\n';
  list.forEach((l, i) => {
    const n = chapterQuestions(l.id).length;
    out += (i + 1) + '. [' + t(l.title) + '](lessons/' + l.id + '.md) — ' + t(l.subtitle) + (n ? ' · *' + n + ' practice Qs*' : '') + (l.mustSprint ? ' **(Sprint must-do)**' : ' *(Full Prep)*') + '\n';
  });
  out += '\n---\n\n';
  list.forEach((l, i) => {
    out += lessonCore(l, { heading: 'Chapter ' + (i + 1) + ' · ' + l.title, chapterNo: i + 1, chapterTotal: list.length }) + '\n\n';
    const prac = chapterPracticeMd(l, name);
    if (prac) out += '---\n\n' + prac + '\n';
    out += '---\n\n';
    if (i < list.length - 1) {
      out += '**Up next → Chapter ' + (i + 2) + ': ' + t(list[i + 1].title) + '**\n\n';
    } else {
      const nextBook = {
        Strategy: '[Mathematics — Zero to Top](RRB-NTPC-Maths-Zero-to-Top.md)',
        Maths: '[Reasoning — Zero to Top](RRB-NTPC-Reasoning-Zero-to-Top.md)',
        Reasoning: '[General Awareness — Zero to Top](RRB-NTPC-General-Awareness-Zero-to-Top.md)',
        GA: '[Full Prep Roadmap](RRB-NTPC-Full-Prep-Roadmap.md)'
      }[subject];
      out += '**You have finished the ' + label + ' book.** Next book: ' + nextBook + '. For extra mixed practice use the [Question Bank](' + QB_NAME + ') and [Flashcards](' + FC_NAME + ').\n\n';
    }
  });
  out += '**Back to:** [All files & how to use](README.md)\n';
  writeDoc(name, out);
  return name;
}

const TASK_COMPANIONS = {
  'Read the game plan + Art & Culture': ['exam-strategy', 'ga-art-culture'],
  'Analogy, odd one out & series': ['reason-series'],
  'Art, History & Polity sprint': ['ga-art-culture', 'ga-history'],
  'BODMAS, simplification & average': ['maths-ratio-average'],
  'Number series + coding basics': ['reason-coding'],
  'Ratio, average, ages, SI & CI': ['maths-interest'],
  'Blood relations, directions, ranking, operations': ['reason-ranking-ops'],
  'Time & Work + Speed basics': ['maths-speed'],
  'Polity, Geography, Economy + self-test 1–15': ['ga-polity', 'ga-geography'],
  'Physics, Chemistry, Biology, Computer': ['ga-chemistry', 'ga-biology', 'ga-computer'],
  '2026 Current Affairs + Static GK': ['ga-static-gk'],
  'Revise Art, History, Polity + CA': ['ga-history', 'ga-polity', 'ga-current-affairs'],
  'Final GA revision + 30-Q self-test': ['ga-static-gk'],
  'One-liner sweep': ['ga-static-gk', 'ga-art-culture', 'ga-history', 'ga-polity']
};
const TASK_RESOURCE_LINKS = {
  'Flashcards + formula recall': ['[Flashcards](' + FC_NAME + ')', '[Last 24 Hours Revision](RRB-NTPC-Last-24-Hours-Revision.md)'],
  'FULL MOCK #1 — 100 Qs, 90 min': ['Open the app → Practice → Full Mock (100 Qs / 90 min)'],
  'FULL MOCK #2 at exam time': ['Open the app → Practice → Full Mock (100 Qs / 90 min)'],
  'Formula sheet + reasoning cheat sheet': ['[Last 24 Hours Revision](RRB-NTPC-Last-24-Hours-Revision.md)'],
  'Only the cards you missed': ['[Flashcards](' + FC_NAME + ') · Open the app → Cards → Study due'],
  'Pack documents + check centre route': ['[Sprint Playbook exam-day plan](RRB-NTPC-4-Day-Sprint-Playbook.md#carry-with-you)'],
  'Read the game plan + Art & Culture': ['[Last 24 Hours Revision](RRB-NTPC-Last-24-Hours-Revision.md)']
};
function writeSprintPlaybook() {
  let out = '# RRB NTPC CBT-1 — 4-Day Sprint Playbook\n\n';
  out += '**Format:** Four-day sprint · **Exam:** CBT-1 (CEN 07/2026) · **Pattern:** 100 questions / 90 minutes · +1 correct, −1⁄3 wrong, 0 skipped · Maths 30, Reasoning 30, General Awareness 40.\n\n';
  out += '> **Honest reality check.** Four days cannot cover the whole syllabus and no plan can guarantee selection. This sprint targets roughly **32–42 marks from 48–68 accurate attempts** — enough to give you a real shot, not a promise. Cutoffs depend on vacancies, competition and normalisation. After the exam, switch to the [Full Prep Roadmap](RRB-NTPC-Full-Prep-Roadmap.md) for your next attempt.\n\n';
  out += '## The rule that decides your score\n\n';
  out += '- **Attempt only what you can justify.** A blind 1-in-4 guess has expected value zero and adds variance you cannot afford.\n- **If you can eliminate two options, a calculated guess becomes positive** — then it is allowed.\n- **Order in the paper:** General Awareness → Reasoning → Mathematics. GA needs no calculation and Maths gets your freshest remaining time.\n- **Two passes.** Pass 1: collect every sure mark and every 2-option elimination. Pass 2: return only to flagged questions where you can make progress. Never spend more than 90 seconds on one question on the first pass.\n- If Reasoning looks easier than Maths on your paper, swap those two blocks. Keep GA first.\n- Start the app with the **Sprint** track selected; every task below has a checkbox in the app and a lesson link here.\n\n';
  out += '## Day-by-day plan\n\n';
  for (const d of SPRINT.days) {
    out += '### ' + t(d.title) + '\n\n**' + d.label + '**\n\n*Focus:* ' + t(d.focus) + '\n\n';
    for (const tk of d.tasks) {
      let line = '- [ ] **' + t(tk.time || '') + '** — **' + t(tk.title) + '**';
      if (tk.detail) line += '  \n  ' + t(tk.detail);
      const links = [];
      if (tk.lesson && LESSON_BY_ID[tk.lesson]) links.push('[Read: ' + t(LESSON_BY_ID[tk.lesson].title) + '](lessons/' + tk.lesson + '.md)');
      for (const id of TASK_COMPANIONS[tk.title] || []) {
        if (id !== tk.lesson && LESSON_BY_ID[id]) links.push('[Also: ' + t(LESSON_BY_ID[id].title) + '](lessons/' + id + '.md)');
      }
      for (const x of TASK_RESOURCE_LINKS[tk.title] || []) links.push(x);
      if (['Maths', 'Reasoning', 'GA'].indexOf(tk.tag) >= 0) links.push('Solve the **Chapter practice** at the end of the lesson (answers + step-by-step solutions included), then more from the [Question Bank](' + QB_NAME + ') or the app');
      if (links.length) line += '  \n  ' + links.join(' · ');
      out += line + '\n';
    }
    out += '\n';
  }
  out += '## Exam-day battle plan — 90 minutes\n\n';
  out += '### ' + t(SPRINT.examDay.title) + '\n\n' + t(SPRINT.examDay.intro) + '\n\n';
  out += '| Window | Section | What to do |\n| --- | --- | --- |\n';
  for (const b of SPRINT.examDay.blocks) out += '| ' + b.window + ' | ' + t(b.section) + ' | ' + t(b.plan).replace(/\|/g, '\\|') + ' |\n';
  out += '\n### Attempt targets (guides, not guarantees)\n\n| Area | Target |\n| --- | --- |\n';
  for (const x of SPRINT.examDay.targets) out += '| ' + t(x.label) + ' | ' + t(x.value) + ' |\n';
  out += '\n### Rules that protect your marks\n\n';
  for (const r of SPRINT.examDay.rules) out += '- ' + t(r) + '\n';
  out += '\n### Carry with you\n\n';
  for (const r of SPRINT.examDay.documents) out += '- ' + t(r) + '\n';
  out += '\n> Follow your official admit card and CEN instructions for reporting time, documents and centre rules.\n\n';
  const must = orderedAll.filter((l) => l.mustSprint);
  out += '## The ' + must.length + ' must-do lessons (priority order)\n\n';
  out += '| # | Lesson | Subject | Minutes |\n| --- | --- | --- | --- |\n';
  must.forEach((l, i) => { out += '| ' + (i + 1) + ' | [' + t(l.title) + '](lessons/' + l.id + '.md) | ' + subjectLabel(l.subject) + ' | ' + l.read + ' |\n'; });
  out += '\n**Also useful if you have time:** [Last 24 Hours Revision Sheet](RRB-NTPC-Last-24-Hours-Revision.md) · [Current Affairs 2026](RRB-NTPC-Current-Affairs-2026.md) · [Question Bank](' + QB_NAME + ') · [Flashcards](' + FC_NAME + ')\n';
  writeDoc('RRB-NTPC-4-Day-Sprint-Playbook.md', out);
  return 'RRB-NTPC-4-Day-Sprint-Playbook.md';
}

function writeFullRoadmap() {
  const f = FULL;
  let out = '# RRB NTPC UG — Full Prep Roadmap (Next Attempt)\n\n';
  out += '**' + t(f.intro) + '**\n\n';
  out += '> Built for the next NTPC UG notification. Always re-check the pattern, dates and eligibility in the official CEN when it is released.\n\n';
  out += '## Six principles that make it work\n\n';
  (f.principles || []).forEach((p, i) => { out += (i + 1) + '. ' + t(p) + '\n'; });
  out += '\n## Phases\n\n';
  for (const ph of f.phases || []) {
    out += '### ' + t(ph.when) + ' — ' + t(ph.name) + '\n\n';
    out += '**Goal:** ' + t(ph.goal) + '\n\n**Focus:**\n\n';
    for (const x of ph.focus || []) out += '- ' + t(x) + '\n';
    out += '\n**Milestones:**\n\n';
    for (const m of ph.milestones || []) out += '- [ ] ' + t(m) + '\n';
    out += '\n';
  }
  out += '## Weekly timetable (Mon–Sat + Sunday mock)\n\n';
  for (const w of f.weekly || []) {
    out += '### ' + t(w.day) + '\n\n| Time | Task |\n| --- | --- |\n';
    for (const b of w.blocks || []) out += '| ' + t(b.time) + ' | ' + t(b.task).replace(/\|/g, '\\|') + ' |\n';
    out += '\n';
  }
  out += '## The bad-day minimum (2 h 15 min)\n\n';
  for (const x of f.minimumDay || []) out += '- [ ] ' + t(x) + '\n';
  out += '\n> ' + t(f.minimumNote) + '\n\n';
  out += '## Typing test note\n\n> ' + t(f.typingNote) + '\n\n';
  out += '## Syllabus tracker (' + SYLLABUS.reduce((a, s) => a + s.items.length, 0) + ' items)\n\n';
  for (const s of SYLLABUS) {
    out += '### ' + subjectLabel(s.subject) + ' (' + s.items.length + ')\n\n';
    for (const it of s.items) out += '- [ ] ' + t(it.name) + '\n';
    out += '\n';
  }
  out += '**See also:** [Topper Playbook](RRB-NTPC-Topper-Playbook.md) · [4-Day Sprint Playbook](RRB-NTPC-4-Day-Sprint-Playbook.md) · [All files](README.md)\n';
  writeDoc('RRB-NTPC-Full-Prep-Roadmap.md', out);
  return 'RRB-NTPC-Full-Prep-Roadmap.md';
}

function writeTopperPlaybook() {
  let out = '# RRB NTPC Topper Playbook — Research, Resources & Systems\n\n';
  out += t(RESEARCH.intro) + '\n\n';
  out += '> **Read with care.** ' + t(RESEARCH.caveat) + '\n\n';
  out += '## 10 research-backed principles to copy\n\n';
  (RESEARCH.synthesis || []).forEach((s, i) => { out += (i + 1) + '. **' + t(s.title) + '.** ' + t(s.body) + '\n'; });
  out += '\n## Current-affairs system (20–30 minutes daily)\n\n';
  out += 'General Awareness is 40 of 100 questions in CBT-1. Current affairs is where most aspirants drown in PDFs. Do not.\n\n';
  const caSteps = [
    '**Daily (20 min):** read one current-affairs source only — the app\'s current-affairs lesson plus one monthly compilation or YouTube round-up.',
    '**Write 5–10 facts in a current-affairs notebook:** date, fact, one-line context, and the static-GK link (state, scheme, organisation, person).',
    '**Next day (10 min):** cover the facts and recall them before reading anything new. Add flashcards for facts you forget twice.',
    '**Weekly (30 min):** take a current-affairs quiz / self-test. Add every miss to the error log.',
    '**Monthly (60 min):** revise the whole month from your notebook and one revision PDF. For NTPC, revise the last 8–10 months before the exam; stop collecting new sources in the final week.'
  ];
  for (const x of caSteps) out += '- ' + t(x) + '\n';
  out += '\n## Mock-test system\n\n';
  out += '- **One Sunday full mock at real exam time** (100 Qs, 90 min, +1 / −1⁄3) + **2 hours of analysis** beats three unanalysed tests.\n- **Classify every mistake:** concept gap, silly calculation, misread question, time pressure, or guess. Write the correct method in one line in the error log.\n- **Re-solve the same questions after 2 days.** Repeat until the same mistake type stops appearing.\n- **Log offline mocks** in the app (Practice → Log mock) so your trend and average stay in one place.\n- **Every lucky guess counts as a mistake** even if it went right. Add it to the error log.\n- **Track section accuracy, not just the score.** A 60-mark mock with 45 correct and 45 wrong is a different problem from 60 correct and 0 wrong.\n\n';
  out += '## Resources — pick one per subject and stop collecting\n\n';
  out += '> Some links are third-party coaching pages, Reddit threads or GitHub projects. They are not official RRB material. Always verify exam pattern, dates and rules from the official RRB application portal and CEN PDF.\n\n';
  for (const cat of RESOURCES) {
    out += '### ' + t(cat.category) + '\n\n';
    for (const it of cat.items || []) out += '- ' + (it.url ? '[' + t(it.title) + '](' + it.url + ')' : '**' + t(it.title) + '** *(book — borrow, buy or find in a library; no single official link)*') + ' — ' + t(it.note) + '\n';
    out += '\n';
  }
  out += '## Sources checked\n\n';
  out += 'Scores and journeys on Reddit are self-reported. GitHub projects are independent tools, not official RRB material. Use these ideas as evidence of what worked for some serious aspirants, then adapt them to your own routine.\n\n';
  (RESEARCH.sources || []).forEach((s) => {
    out += '### ' + t(s.title) + '\n\n';
    out += '*' + t(s.type) + ' · ' + t(s.source) + ' · ' + t(s.date) + ' · [Open source](' + s.url + ')*\n\n';
    out += '> ' + t(s.takeaway) + '\n\n';
    for (const p of s.points || []) out += '- ' + t(p) + '\n';
    out += '\n**What to steal:** ' + t(s.steal) + '\n\n';
  });
  out += '## Official-notice caveats\n\n';
  out += '- CBT-1 pattern (100 Qs / 90 min, Maths 30, Reasoning 30, GA 40, +1 / −1⁄3) is taken from the CEN 07/2026 notice and its corrigenda. Re-verify in the official notice for your cycle.\n- CBT-2 pattern (120 questions in 90 minutes — GA 50, Maths 35, Reasoning 35), qualifying marks (UR/EWS 40%, OBC-NCL 30%, SC 30%, ST 25%) and the selection stages follow the CEN 07/2026 notice: CBT-1 → CBT-2 → Document Verification and Medical Examination, with the Computer-Based Typing Skill Test (CBTST) dispensed with for this notification. Re-verify in the official notice for your cycle.\n- Current affairs for 2027 and later are not pre-filled. Use the daily workflow above with a source you trust, and verify facts before memorising them.\n\n';
  out += '**See also:** [Full Prep Roadmap](RRB-NTPC-Full-Prep-Roadmap.md) · [Current Affairs 2026](RRB-NTPC-Current-Affairs-2026.md) · [All files](README.md)\n';
  writeDoc('RRB-NTPC-Topper-Playbook.md', out);
  return 'RRB-NTPC-Topper-Playbook.md';
}

function writeQuestionBank() {
  const subjOrder = ['Maths', 'Reasoning', 'GA', 'Current Affairs'];
  const subjLabel = (s) => s === 'GA' ? 'General Awareness' : s;
  let out = '# RRB NTPC CBT-1 — Question Bank (' + QUIZ.length + ' questions)\n\n';
  out += 'Every question from the app, with four options, the correct answer and a full explanation. **Maths ' + QUIZ.filter((q) => q.subject === 'Maths').length + ' · Reasoning ' + QUIZ.filter((q) => q.subject === 'Reasoning').length + ' · General Awareness ' + QUIZ.filter((q) => q.subject === 'GA').length + ' · Current Affairs ' + QUIZ.filter((q) => q.subject === 'Current Affairs').length + '.**\n\n';
  out += '> **How to practise:** cover the answer and explanation, give yourself 45–60 seconds, and write your choice. In the app, Quick Practice gives instant explanations, Sectional Tests and the Full Mock use real negative marking, and every wrong answer is added to your error log automatically.\n\n';
  out += '## Contents\n\n';
  subjOrder.forEach((sub) => { out += '- [' + subjLabel(sub) + ' (' + QUIZ.filter((q) => q.subject === sub).length + ')](#' + subjLabel(sub).toLowerCase().replace(/[^a-z0-9]+/g, '-') + ')\n'; });
  let n = 0;
  for (const sub of subjOrder) {
    out += '\n## ' + subjLabel(sub) + '\n\n';
    const list = QUIZ.filter((q) => q.subject === sub);
    const topics = [];
    list.forEach((q) => { if (topics.indexOf(q.topic) < 0) topics.push(q.topic); });
    for (const tp of topics) {
      out += '### ' + t(tp) + '\n\n';
      for (const q of list.filter((x) => x.topic === tp)) {
        n++;
        out += '#### Q' + n + '. ' + t(q.q) + '\n\n';
        out += '*' + subjLabel(q.subject) + ' · ' + t(q.topic) + ' · ' + t(q.level) + ' · ID `' + q.id + '`*\n\n';
        q.options.forEach((o, i) => {
          const mark = i === q.answer ? ' **(correct)**' : '';
          out += '- **' + 'ABCD'.charAt(i) + '.** ' + t(o) + mark + '\n';
        });
        out += '\n**Answer: ' + 'ABCD'.charAt(q.answer) + '.** ' + t(q.options[q.answer]) + '\n\n';
        out += '**Why:** ' + t(q.explain) + '\n\n';
      }
    }
  }
  out += '---\n\n**See also:** [Flashcards](' + FC_NAME + ') · [Current Affairs 2026](RRB-NTPC-Current-Affairs-2026.md) · [All files](README.md)\n';
  writeDoc(QB_NAME, out);
  return { name: QB_NAME, count: n };
}

function writeFlashcards() {
  const subjOrder = ['Maths', 'Reasoning', 'GA'];
  const subjLabel = (s) => s === 'GA' ? 'General Awareness' : s;
  let out = '# RRB NTPC CBT-1 — Flashcards (' + CARDS.length + ' cards)\n\n';
  out += 'Active-recall cards from the app, grouped by subject and topic. **Maths ' + CARDS.filter((c) => c.subject === 'Maths').length + ' · Reasoning ' + CARDS.filter((c) => c.subject === 'Reasoning').length + ' · General Awareness ' + CARDS.filter((c) => c.subject === 'GA').length + '.**\n\n';
  out += '> **How to use:** cover the answer, say it out loud (or write it), then check. In the app, tap a card to flip it and grade yourself — *Again* brings it back in 10 minutes, *Good* tomorrow, *Easy* in 3 days.\n\n';
  let n = 0;
  for (const sub of subjOrder) {
    out += '\n## ' + subjLabel(sub) + '\n\n';
    const list = CARDS.filter((c) => c.subject === sub);
    const topics = [];
    list.forEach((c) => { if (topics.indexOf(c.topic) < 0) topics.push(c.topic); });
    for (const tp of topics) {
      const deck = list.filter((c) => c.topic === tp);
      out += '### ' + t(tp) + ' (' + deck.length + ' card' + (deck.length === 1 ? '' : 's') + ')\n\n';
      for (const c of deck) {
        n++;
        out += '**Q' + n + '.** ' + t(c.front) + '  \n**A.** ' + t(c.back) + '\n\n';
      }
    }
  }
  out += '---\n\n**See also:** [Question Bank](' + QB_NAME + ') · [Last 24 Hours Revision](RRB-NTPC-Last-24-Hours-Revision.md) · [All files](README.md)\n';
  writeDoc(FC_NAME, out);
  return { name: FC_NAME, count: n };
}

function writeCurrentAffairs() {
  const l = LESSON_BY_ID['ga-current-affairs'];
  const caQ = QUIZ.filter((q) => q.subject === 'Current Affairs');
  const caCards = CARDS.filter((c) => c.subject === 'GA' && c.topic === 'Current Affairs 2026');
  const caName = 'RRB-NTPC-Current-Affairs-2026.md';
  let out = '# RRB NTPC — Current Affairs 2026: Verified Capsule & Practice\n\n';
  out += '> **Scope:** facts from 2026 that were cross-checked against reliable sources. Current affairs for 2027 and beyond cannot be pre-filled — keep a 20-minute daily habit and verify facts before memorising. For the exam, revise the last 8–10 months of current affairs and stop collecting new sources in the final week.\n\n';
  if (l) {
    out += lessonCore(l, { heading: 'Current Affairs 2026 — the verified capsule' }) + '\n\n---\n\n';
  }
  out += '## Flashcards — active recall (' + caCards.length + ' cards)\n\n';
  out += '> Cover the answer, say it out loud, then check.\n\n';
  caCards.forEach((c, i) => { out += '**Q' + (i + 1) + '.** ' + t(c.front) + '  \n**A.** ' + t(c.back) + '\n\n'; });
  out += '---\n\n';
  if (l) {
    out += chapterPracticeMd(l, caName) + '\n';
  } else {
    out += '## Current-affairs questions (' + caQ.length + ')\n\n';
    caQ.forEach((q, i) => {
      out += '### Q' + (i + 1) + '. ' + t(q.q) + '\n\n';
      q.options.forEach((o, j) => { out += '- **' + 'ABCD'.charAt(j) + '.** ' + t(o) + '\n'; });
      out += '\n**Answer: ' + 'ABCD'.charAt(q.answer) + ' — ' + t(q.options[q.answer]) + '**  \n**How to solve:** ' + t(q.explain) + '\n\n';
    });
  }
  out += '---\n\n**See also:** [General Awareness compilation](RRB-NTPC-General-Awareness-Zero-to-Top.md) · [Question Bank](' + QB_NAME + ') · [All files](README.md)\n';
  writeDoc(caName, out);
  return caName;
}

function writeLast24() {
  const must = orderedAll.filter((l) => l.mustSprint);
  let out = '# RRB NTPC — Last 24 Hours Revision Sheet\n\n';
  out += '**Use on the evening before the exam and on exam morning.** No new topics. Read only this sheet, your error log and your formula notes. Sleep early.\n\n';
  out += '## Exam-day targets and rules\n\n';
  out += '| Window | Section | Plan |\n| --- | --- | --- |\n';
  for (const b of SPRINT.examDay.blocks) out += '| ' + b.window + ' | ' + t(b.section) + ' | ' + t(b.plan).replace(/\|/g, '\\|') + ' |\n';
  out += '\n| Area | Target |\n| --- | --- |\n';
  for (const x of SPRINT.examDay.targets) out += '| ' + t(x.label) + ' | ' + t(x.value) + ' |\n';
  out += '\n**Rules that protect your marks**\n\n';
  for (const r of SPRINT.examDay.rules) out += '- ' + t(r) + '\n';
  out += '\n## Every must-do lesson, distilled\n\n';
  for (const sub of ORDER) {
    const list = must.filter((l) => l.subject === sub);
    if (!list.length) continue;
    out += '### ' + subjectLabel(sub) + '\n\n';
    for (const l of list) {
      out += '#### ' + t(l.title) + '  \n*' + t(l.subtitle) + ' · [Full lesson](lessons/' + l.id + '.md) · ' + l.read + ' min*\n\n';
      for (const x of l.takeaways || []) out += '- ' + inlineMd(x) + '\n';
      out += '\n';
    }
  }
  out += '## Carry with you\n\n';
  for (const r of SPRINT.examDay.documents) out += '- ' + t(r) + '\n';
  out += '\n> Follow your official admit card and CEN instructions. Breathe. One hard question does not decide the paper. Pause for 5 seconds and move to the next sure mark.\n\n';
  out += '**See also:** [4-Day Sprint Playbook](RRB-NTPC-4-Day-Sprint-Playbook.md) · [Flashcards](' + FC_NAME + ') · [All files](README.md)\n';
  writeDoc('RRB-NTPC-Last-24-Hours-Revision.md', out);
  return 'RRB-NTPC-Last-24-Hours-Revision.md';
}

function writeReadme(files) {
  const counts = {
    lessons: LESSONS.length, must: LESSONS.filter((l) => l.mustSprint).length, quiz: QUIZ.length, cards: CARDS.length,
    syl: SYLLABUS.reduce((a, s) => a + s.items.length, 0), sources: (RESEARCH.sources || []).length
  };
  const subjCount = (sub) => orderedAll.filter((l) => l.subject === sub).length;
  let out = '# Railway Prep — Markdown Library & Complete Course\n\n';
  out += '**RRB NTPC UG CBT-1 (CEN 07/2026) · the complete zero-base course, plus a system to top your attempt.**\n\n';
  out += 'Every chapter in this folder is a self-contained lesson: zero-base explanation → worked examples → memory tricks → **Remember this** → **Chapter practice** (questions only from that chapter) → **Answer + How to solve** in step-by-step detail → link to the next chapter. You can learn everything from these Markdown files alone; the website is optional.\n\n';
  out += '## The one path to follow — zero to top (everything in Markdown)\n\n';
  out += '| Step | Open this | What to do |\n| --- | --- | --- |\n';
  out += '| 1 | [Strategy & Exam Map](RRB-NTPC-Strategy-Zero-to-Top.md) | ' + subjCount('Strategy') + ' short chapters: how the paper works and the 3-pass attempt method. Read these first. |\n';
  out += '| 2 | [Mathematics — Zero to Top](RRB-NTPC-Maths-Zero-to-Top.md) | ' + subjCount('Maths') + ' chapters. Read a chapter → solve its Chapter practice → check How to solve → move to the next chapter. Start with Percentage even if you think you know it. |\n';
  out += '| 3 | [Reasoning — Zero to Top](RRB-NTPC-Reasoning-Zero-to-Top.md) | ' + subjCount('Reasoning') + ' chapters, same flow: concept → worked examples → chapter practice → step-by-step solutions. |\n';
  out += '| 4 | [General Awareness — Zero to Top](RRB-NTPC-General-Awareness-Zero-to-Top.md) + [Current Affairs 2026](RRB-NTPC-Current-Affairs-2026.md) | ' + subjCount('GA') + ' GA chapters with chapter practice, plus the verified 2026 current-affairs capsule with flashcards and 32 practice questions. For future years, keep the 20-minute daily current-affairs habit from the [Topper Playbook](RRB-NTPC-Topper-Playbook.md). |\n';
  out += '| 5 | [Full Prep Roadmap](RRB-NTPC-Full-Prep-Roadmap.md) | Put these chapters into the six phases and the weekly timetable. Tick a syllabus item only after you can explain it and have solved its chapter practice. |\n';
  out += '| 6 | [Question Bank — ' + counts.quiz + ' questions](' + QB_NAME + ') · [Flashcards — ' + counts.cards + ' cards](' + FC_NAME + ') · [Topper Playbook](RRB-NTPC-Topper-Playbook.md) | Mixed practice after chapters, daily active recall, and the research-backed system (13 sources, 10 principles). |\n\n';
  out += '**New here?** Read the [Strategy book](RRB-NTPC-Strategy-Zero-to-Top.md), then open the first Maths chapter: [Percentage from zero](lessons/maths-percentage.md).\n\n';
  out += '### How every chapter works\n\n';
  out += '1. **Concept from zero** — no prior knowledge assumed; every term is explained.\n2. **Worked examples** — each step shown, not just the final answer.\n3. **Formula boxes, memory hooks and traps** — what to remember and the mistake to avoid.\n4. **Remember this** — the chapter distilled into a few lines for revision.\n5. **Chapter practice** — ' + (QUIZ.length ? 'questions from that chapter only. Attempt each one first, then read **Answer** and **How to solve** (written step by step).' : 'questions with worked solutions.') + '\n6. **Navigation** — standalone chapter files end with **Previous chapter · Next chapter · Subject book** so the flow never breaks.\n\n';
  out += '## Short on time? The sprint track\n\n';
  out += '| If you want to… | Open |\n| --- | --- |\n';
  out += '| Follow the day-by-day 4-day sprint plan | [4-Day Sprint Playbook](RRB-NTPC-4-Day-Sprint-Playbook.md) |\n';
  out += '| Revise in the last 24 hours and on exam morning | [Last 24 Hours Revision Sheet](RRB-NTPC-Last-24-Hours-Revision.md) |\n';
  out += '| Revise only 2026 current affairs | [Current Affairs 2026](RRB-NTPC-Current-Affairs-2026.md) |\n\n';
  out += '**Marking:** CBT-1 is 100 questions in 90 minutes — Maths 30, Reasoning 30, General Awareness 40 — with +1 for correct, −1⁄3 for wrong and 0 for skipped. **Sprint target:** roughly **32–42 marks from 48–68 accurate attempts** (a pacing guide, not a guarantee). Attempt order: GA → Reasoning → Maths. A blind 1-in-4 guess has zero expected value; eliminate two options first.\n\n';
  out += '> **Honesty first:** a four-day sprint from zero cannot cover the whole syllabus and nothing here can promise selection. If your exam is close, use the Sprint Playbook and the must-do chapters. For complete preparation, follow the six-step path above from day one. Always verify the pattern, dates, CBT-2 rules and skill-test details with the official RRB CEN notice and your admit card.\n\n';

  out += '## Optional: the phone app\n\n';
  out += 'The app is in the folder one level up (`rrb-study/index.html`) and at **https://railway-prep.hackathon-hub.workers.dev**. It is a **mobile-first offline PWA** with five bottom tabs: **Today** (daily plan and streak), **Learn** (' + counts.lessons + ' lessons), **Practice** (Quick Practice, Chapter-wise practice, Sectional Tests, Full Mock 100 Qs / 90 min, Fix your mistakes), **Cards** (' + counts.cards + ' flashcards with spaced review) and **Plan** (schedule, exam day, syllabus tracker, mocks, library, research).\n\n';
  out += '**Install:** open the link on your phone — Android Chrome: ⋮ → *Add to Home screen / Install app*; iPhone Safari: Share → *Add to Home Screen*. Open it once online so everything is cached; after that it works offline. Progress is saved only on that device — use **Settings → Download backup file** before clearing browser data or switching phones.\n\n';

  out += '## All files in this folder\n\n';
  for (const f of files) out += '- [' + f.title + '](' + f.file + ') — ' + f.desc + '\n';
  out += '\n## All ' + counts.lessons + ' chapters\n\n';
  for (const sub of ORDER) {
    const list = orderedAll.filter((l) => l.subject === sub);
    out += '### ' + subjectLabel(sub) + ' (' + list.length + ')\n\n';
    for (const l of list) {
      const n = chapterQuestions(l.id).length;
      out += '- [' + t(l.title) + '](lessons/' + l.id + '.md) — ' + t(l.subtitle) + ' · *' + l.read + ' min' + (n ? ' · ' + n + ' practice Qs' : '') + (l.mustSprint ? ' · Sprint must-do' : ' · Full Prep') + '*\n';
    }
    out += '\n';
  }
  out += '## Also at the project root\n\n';
  out += '- `RRB_NTPC_ZeroBase_4Day_Plan.md` and `RRB_NTPC_5Jan_4Day_Plan.md` — earlier zero-base schedule and formula/reasoning/static-GK reference sheets.\n- `Channel_GA_Probable_Topics.md` — the distilled GA/current-affairs source used for the verified 2026 capsule, including its 30-question self-test.\n\n';
  out += '## Research sources (short list)\n\n';
  for (const s of RESEARCH.sources || []) out += '- [' + t(s.title) + '](' + s.url + ') — ' + t(s.type) + ' · ' + t(s.source) + ' · ' + t(s.date) + '\n';
  out += '\nFull notes, "what they did" and "what to steal" are in the [Topper Playbook](RRB-NTPC-Topper-Playbook.md).\n\n';
  out += '## Regenerating these Markdown files\n\n';
  out += 'All content lives in the app data files (`data-*.js`, `lessons-*.js`). After editing them, rebuild this folder from the `rrb-study` directory:\n\n';
  out += '```bash\nnode scripts/build-md.mjs\n```\n\n';
  out += 'Then bump the cache version in `sw.js` if you changed any app file.\n';
  writeDoc('README.md', out);
}

/* ------------------------------------------------------------------- build */
const summary = [];
const nLessons = writeLessons();
summary.push({ title: '4-Day Sprint Playbook', file: writeSprintPlaybook(), desc: 'Day-by-day schedule, exam-day 90-minute plan, attempt targets and all must-do lesson links.' });
summary.push({ title: 'Last 24 Hours Revision Sheet', file: writeLast24(), desc: 'Every must-do lesson distilled to its takeaways plus exam-day rules — read on the night before the exam.' });
summary.push({ title: 'Mathematics — Zero to Top', file: writeSubjectCompilation('Maths'), desc: 'All Maths chapters in one file, each followed by chapter practice with step-by-step solutions.' });
summary.push({ title: 'Reasoning — Zero to Top', file: writeSubjectCompilation('Reasoning'), desc: 'All Reasoning chapters in one file, each followed by chapter practice with step-by-step solutions.' });
summary.push({ title: 'General Awareness — Zero to Top', file: writeSubjectCompilation('GA'), desc: 'All GA chapters in one file, each followed by chapter practice with step-by-step solutions.' });
summary.push({ title: 'Strategy & Exam Map', file: writeSubjectCompilation('Strategy'), desc: 'How the exam works and how to attempt it — read first.' });
summary.push({ title: 'Current Affairs 2026', file: writeCurrentAffairs(), desc: 'Verified 2026 capsule with flashcards and 32 practice questions with solutions.' });
const qb = writeQuestionBank();
summary.push({ title: 'Question Bank (' + qb.count + ' questions)', file: qb.name, desc: 'All questions grouped by subject and topic with answers and explanations — for mixed practice after chapter practice.' });
const fc = writeFlashcards();
summary.push({ title: 'Flashcards (' + fc.count + ' cards)', file: fc.name, desc: 'All active-recall cards grouped by subject and topic.' });
summary.push({ title: 'Full Prep Roadmap', file: writeFullRoadmap(), desc: 'Six phases, principles, weekly timetable, bad-day minimum and 46-item syllabus tracker.' });
summary.push({ title: 'Topper Playbook', file: writeTopperPlaybook(), desc: 'Research-backed principles, sources with "what to steal", resource library, CA workflow and mock system.' });
summary.sort((a, b) => {
  const order = ['4-Day Sprint Playbook', 'Last 24 Hours Revision Sheet', 'Mathematics — Zero to Top', 'Reasoning — Zero to Top', 'General Awareness — Zero to Top', 'Strategy & Exam Map', 'Current Affairs 2026', 'Question Bank', 'Flashcards', 'Full Prep Roadmap', 'Topper Playbook'];
  const ia = order.findIndex((x) => a.title.startsWith(x)), ib = order.findIndex((x) => b.title.startsWith(x));
  return ia - ib;
});
writeReadme(summary);
console.log('Built Markdown in', OUT);
console.log('Lessons:', nLessons, '· Question bank:', qb.count, '· Flashcards:', fc.count, '· Files:', summary.length + 1);
