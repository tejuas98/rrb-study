#!/usr/bin/env node
/* Build the standalone Markdown course from the source content files.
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
const FULL = N.plan.full;
const SYLLABUS = N.syllabus || [];
const RESEARCH = N.research || { sources: [], synthesis: [] };
const RESOURCES = N.resources || [];
const CHAPTER_TOPICS = N.chapterTopics || {};
const QB_NAME = 'RRB-NTPC-Question-Bank-' + QUIZ.length + '.md';
const FC_NAME = 'RRB-NTPC-Flashcards-' + CARDS.length + '.md';

/* Optional lecture links sit at the very end of each chapter. They are
   Markdown-only extras: the lesson and its step-by-step solutions are complete
   without any video. Edit this map to change a search or playlist link. */
const LECTURE_QUERIES = {
  'exam-map': 'RRB NTPC exam pattern syllabus and strategy',
  'exam-strategy': 'RRB NTPC exam attempt strategy 100 questions 90 minutes',
  'maths-percentage': 'RRB NTPC percentage full concept',
  'maths-pld': 'RRB NTPC profit loss discount',
  'maths-interest': 'RRB NTPC simple interest compound interest',
  'maths-ratio-average': 'RRB NTPC ratio average ages',
  'maths-time-work': 'RRB NTPC time and work pipes cisterns',
  'maths-speed': 'RRB NTPC speed time distance trains boats',
  'maths-number-bodmas': 'RRB NTPC number system BODMAS simplification',
  'maths-mensuration': 'RRB NTPC mensuration mean data interpretation',
  'maths-full-extra': 'RRB NTPC algebra geometry trigonometry probability',
  'maths-decimals-fractions': 'decimals and fractions basic maths for competitive exams',
  'maths-algebra': 'elementary algebra for competitive exams',
  'maths-geometry-trig': 'geometry and trigonometry for competitive exams',
  'maths-statistics': 'statistics and probability for competitive exams',
  'reason-analogy-odd': 'RRB NTPC reasoning analogy odd one out',
  'reason-series': 'RRB NTPC reasoning number letter series',
  'reason-coding': 'RRB NTPC reasoning coding decoding',
  'reason-blood-direction': 'RRB NTPC reasoning blood relations direction sense',
  'reason-ranking-ops': 'RRB NTPC reasoning ranking mathematical operations',
  'reason-syllogism-alphabet': 'RRB NTPC reasoning syllogism alphabet word formation',
  'reason-puzzles': 'RRB NTPC reasoning seating arrangement puzzles',
  'reason-full-extra': 'RRB NTPC reasoning calendar clock venn non verbal',
  'reason-analytical': 'analytical reasoning for competitive exams',
  'reason-jumbling': 'jumbling words sentences paragraphs reasoning',
  'reason-data-sufficiency': 'data sufficiency reasoning for competitive exams',
  'reason-statement-conclusion': 'statement and conclusion reasoning for competitive exams',
  'reason-courses-action': 'statement and course of action reasoning',
  'reason-decision-making': 'decision making reasoning for competitive exams',
  'reason-maps': 'maps direction scale routes reasoning',
  'reason-graphs-di': 'graph interpretation data interpretation reasoning',
  'ga-art-culture': 'RRB NTPC art and culture GK',
  'ga-history': 'RRB NTPC history ancient medieval modern India',
  'ga-polity': 'RRB NTPC Indian polity constitution',
  'ga-geography': 'RRB NTPC Indian geography world geography',
  'ga-economy': 'RRB NTPC Indian economy budget banking',
  'ga-physics': 'RRB NTPC physics GK science',
  'ga-chemistry': 'RRB NTPC chemistry GK science',
  'ga-biology': 'RRB NTPC biology human body science GK',
  'ga-computer': 'RRB NTPC computer awareness',
  'ga-static-gk': 'RRB NTPC static GK railways awards sports',
  'ga-current-affairs': 'RRB NTPC current affairs 2026',
  'ga-full-history-polity': 'RRB NTPC history polity economy railways GK',
  'ga-full-environment-tech': 'RRB NTPC environment science technology GK',
  'ga-literature': 'Indian literature GK for competitive exams',
  'ga-monuments': 'important monuments and places India GK',
  'ga-world-geography': 'world geography and social economic geography GK',
  'ga-abbreviations': 'important abbreviations and full forms GK',
  'ga-transport': 'transport systems in India GK',
  'ga-personalities': 'great personalities and awards GK',
  'ga-organizations': 'international organisations and institutions GK'
};
const LECTURE_PLAYLISTS = {
  Maths: { label: 'Maths Mania — Complete Arithmetic playlist', url: 'https://www.youtube.com/playlist?list=PLWoFohRKBLPvncUnyjgJctjJ02fhR30aI' },
  Reasoning: { label: 'Maths Mania — Complete Reasoning playlist', url: 'https://www.youtube.com/playlist?list=PLWoFohRKBLPt23tnesBrDFBoRGQRZd2qk' },
  GA: { label: 'Parmar SSC — Railway GK/GS playlist', url: 'https://www.youtube.com/playlist?list=PLg0qMaBWeNGPvVV5PAJ26A_tkyK5eLM6Z' }
};
const CA_PLAYLIST = { label: 'RBE — monthly current affairs', url: 'https://www.youtube.com/results?search_query=RBE+monthly+current+affairs' };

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
const optLetter = (i) => String.fromCharCode(65 + Number(i || 0));
function subjectLabel(s) { return s === 'GA' ? 'General Awareness' : s; }
function rel(fromFile, toFile) { return path.relative(path.dirname(fromFile), toFile).split(path.sep).join('/'); }
/* Keep the Markdown course standalone: remove references to the companion app
   that still exist in the source data, replacing them with Markdown/notebook
   equivalents. Only the generated Markdown is affected. */
const MD_CLEANUPS = [
  ['Take one baseline mock or the 30-Q self-test in this app.', 'Take one baseline mock or the 30-Q self-test.'],
  ['Use the 3-pass method in this app:', 'Use the 3-pass method from the Strategy book:'],
  ['Follow the roadmap phases in this app — they turn this advice into a weekly routine.', 'Follow the roadmap phases in this course — they turn this advice into a weekly routine.'],
  ["Use this app's Progress, Flashcards and Mock mistakes as your lightweight version of that system.", "Use this course's flashcards, error log and mock analysis as your lightweight version of that system."],
  ['A phone-first, no-login, offline study tool keeps friction low. That is the model I used for this app.', 'A phone-first, no-login, offline study tool keeps friction low. Keep these Markdown files downloaded on your phone for low-friction, offline revision.'],
  ['Install this app to your home screen, keep it offline, and use the Today tab every morning before opening any other app.', 'Keep these Markdown files downloaded on your phone and open the daily plan every morning before anything else.'],
  ['as of the preparation of this app', 'as of the preparation of this course'],
  ["in a notebook (or in this app's notes)", 'in a notebook (or in your notes)']
];
function cleanMarkdown(content) {
  let out = content;
  for (const [from, to] of MD_CLEANUPS) out = out.split(from).join(to);
  return out;
}

/* Mobile-friendly GFM tables: every generated table is kept to at most four
   columns without dropping any cell. Short-wide matrices are transposed;
   long/wide tables are split into smaller tables. */
function splitMdRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  return s.split(/(?<!\\)\|/).map((c) => c.trim());
}
function mdTable(cells) { return '| ' + cells.join(' | ') + ' |'; }
function mdTableSep(cols) { return '| ' + Array.from({ length: cols }, () => '---').join(' | ') + ' |'; }
function repeatedHeaderWidth(header) {
  const n = header.length;
  for (let p = 1; p <= Math.min(4, n - 1); p++) {
    if (n % p !== 0) continue;
    let ok = true;
    for (let i = 0; i < n; i++) if (header[i] !== header[i % p]) { ok = false; break; }
    if (ok && n / p >= 2) return p;
  }
  return 0;
}
function mobileTableBlock(header, dataRows) {
  const cols = header.length;
  if (cols <= 4) return [mdTable(header), mdTableSep(cols)].concat(dataRows.map(mdTable)).join('\n');
  const tables = [];
  const emit = (h, rows) => tables.push([mdTable(h), mdTableSep(h.length)].concat(rows.map(mdTable)).join('\n'));
  if (1 + dataRows.length <= 4) {
    // Short and wide: transpose so the old column headings become rows
    // (the transposed table has 1 + dataRows.length columns, so it stays <= 4).
    const newHeader = [header[0]].concat(dataRows.map((r) => r[0] || ''));
    const newRows = [];
    for (let c = 1; c < cols; c++) newRows.push([header[c] || ''].concat(dataRows.map((r) => r[c] || '')));
    emit(newHeader, newRows);
  } else {
    const repeat = repeatedHeaderWidth(header);
    if (repeat) {
      // e.g. Country | Capital | Currency | Country | Capital | Currency
      for (let start = 0; start < cols; start += repeat) emit(header.slice(start, start + repeat), dataRows.map((r) => r.slice(start, start + repeat)));
    } else {
      // Split into key column + two data columns per table (3 columns max).
      for (let start = 1; start < cols; start += 2) emit([header[0]].concat(header.slice(start, start + 2)), dataRows.map((r) => [r[0] || ''].concat(r.slice(start, start + 2))));
    }
  }
  return tables.join('\n\n');
}
function mobileTables(markdown) {
  const lines = markdown.split('\n');
  const out = [];
  let inFence = false;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*```/.test(line)) { inFence = !inFence; out.push(line); i++; continue; }
    const isTableHead = !inFence && line.trim().startsWith('|') && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(lines[i + 1]);
    if (!isTableHead) { out.push(line); i++; continue; }
    const header = splitMdRow(line);
    i += 2; // skip header + separator
    const dataRows = [];
    while (i < lines.length && lines[i].trim().startsWith('|')) {
      dataRows.push(splitMdRow(lines[i]));
      i++;
    }
    out.push(mobileTableBlock(header, dataRows));
  }
  return out.join('\n');
}
function finalizeMarkdown(content) {
  return mobileTables(cleanMarkdown(content)).replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
function writeDoc(relPath, content) {
  const abs = path.join(OUT, relPath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, finalizeMarkdown(content));
  return abs;
}
const ORDER = ['Strategy', 'Maths', 'Reasoning', 'GA'];
const orderedAll = ORDER.reduce((acc, sub) => acc.concat(LESSONS.filter((l) => l.subject === sub)), []);
const LESSON_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
const lessonFile = (id) => path.join('lessons', id + '.md');
const lessonLink = (fromRel, id) => rel(path.join(OUT, fromRel), path.join(OUT, lessonFile(id)));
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
    return '> **Chapter practice:** this chapter has no dedicated bank questions yet. Use the [Question Bank](' + qb + ') for mixed practice after the other chapters.\n';
  }
  let out = '## Chapter practice — ' + qs.length + ' question' + (qs.length === 1 ? '' : 's') + '\n\n';
  out += '> **How to do this:** attempt each question on paper (or in your head) first, then check **Answer** and **How to solve**. Every solution is written step by step, so you learn the method — not just the answer.\n\n';
  qs.forEach((q, i) => {
    out += '### Q' + (i + 1) + '. ' + t(q.q) + '\n\n';
    q.options.forEach((o, j) => { out += '- **' + optLetter(j) + '.** ' + t(o) + '\n'; });
    out += '\n**Answer: ' + optLetter(q.answer) + ' — ' + t(q.options[q.answer]) + '**  \n';
    out += '**How to solve:** ' + t(q.explain) + '\n\n';
  });
  return out.trimEnd() + '\n';
}

/* ---------------------------------------------------------- lesson writers */
function lessonCore(l, opts = {}) {
  let out = '# ' + t(opts.heading || l.title) + '\n\n> ' + t(l.subtitle) + '\n\n';
  out += '**Subject:** ' + subjectLabel(l.subject) + ' · **Read time:** ' + l.read + ' min';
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
function lectureBlock(l) {
  const query = LECTURE_QUERIES[l.id] || (l.title.replace(/\bfrom zero\b/ig, '').trim() + ' RRB NTPC');
  const searchUrl = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query).replace(/%20/g, '+');
  const playlist = l.id === 'ga-current-affairs' ? CA_PLAYLIST : LECTURE_PLAYLISTS[l.subject];
  const hasPractice = chapterQuestions(l.id).length > 0;
  let out = '## Optional lecture — only if stuck\n\n';
  out += '> **This is completely optional.** ' + (hasPractice
    ? 'The lesson and step-by-step solutions above are enough on their own. If one topic still feels unclear, watch one lecture, then return and redo the chapter practice.'
    : 'The lesson above is enough on its own. If one topic still feels unclear, watch one lecture, then return and revise the chapter.') + ' Do not replace solving questions with watching videos.\n\n';
  out += '- [Find a free lecture for this chapter on YouTube](' + searchUrl + ')\n';
  if (playlist) out += '- [' + playlist.label + '](' + playlist.url + ')\n';
  return out.trimEnd() + '\n';
}
function chapterNav(l, fromRel) {
  const idx = orderedAll.findIndex((x) => x.id === l.id);
  const prev = idx > 0 ? orderedAll[idx - 1] : null;
  const next = idx >= 0 && idx < orderedAll.length - 1 ? orderedAll[idx + 1] : null;
  const parts = [];
  if (prev) parts.push('**Previous chapter:** [' + t(prev.title) + '](' + lessonLink(fromRel, prev.id) + ')');
  if (next) parts.push('**Next chapter:** [' + t(next.title) + '](' + lessonLink(fromRel, next.id) + ')');
  parts.push('**Subject index:** [' + compilationTitle(l.subject) + ' — Zero to Top](' + rel(path.join(OUT, fromRel), path.join(OUT, SUBJECT_BOOK[l.subject])) + ')');
  parts.push('[All files & how to use](' + rel(path.join(OUT, fromRel), path.join(ROOT, 'README.md')) + ')');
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
    out += '**Subject:** ' + subjectLabel(l.subject) + ' · **Chapter ' + cNo + ' of ' + subjList.length + '** · **Read time:** ' + l.read + ' min\n\n';
    out += body.replace(/^# [^\n]*\n\n> [^\n]*\n\n\*\*Subject:[^\n]*\n\n/, '');
    const prac = chapterPracticeMd(l, relPath);
    if (prac) out += '\n---\n\n' + prac;
    out += '\n---\n\n' + lectureBlock(l);
    out += '\n---\n\n' + chapterNav(l, relPath) + '\n';
    writeDoc(relPath, out);
  }
  return orderedAll.length;
}

/* -------------------------------------------------------- subject indexes */
function compilationTitle(subject) {
  if (subject === 'GA') return 'General Awareness';
  if (subject === 'Maths') return 'Mathematics';
  return subject;
}
function writeSubjectIndex(subject) {
  const list = orderedAll.filter((l) => l.subject === subject);
  const name = SUBJECT_BOOK[subject];
  const label = compilationTitle(subject);
  const totalQ = list.reduce((a, l) => a + chapterQuestions(l.id).length, 0);
  let out = '# ' + label + ' — Zero to Top\n\n';
  out += '**' + list.length + ' chapter' + (list.length === 1 ? '' : 's') + (totalQ ? ' · ' + totalQ + ' practice questions with step-by-step solutions' : '') + '**\n\n';
  out += '> Open a chapter below to study it. Each chapter is a separate page: read the lesson, solve **Chapter practice**, check **How to solve**, then use **Next chapter** at the bottom to keep going.\n\n';
  out += '## Chapters (' + list.length + ')\n\n';
  list.forEach((l, i) => {
    const n = chapterQuestions(l.id).length;
    out += (i + 1) + '. [' + t(l.title) + '](lessons/' + l.id + '.md) — ' + t(l.subtitle) + ' · *' + l.read + ' min' + (n ? ' · ' + n + ' practice Qs' : '') + '*\n';
  });
  out += '\n---\n\n';
  out += '**Start now:** [Chapter 1 — ' + t(list[0].title) + '](lessons/' + list[0].id + '.md)';
  const nextSubject = { Strategy: 'Maths', Maths: 'Reasoning', Reasoning: 'GA', GA: null }[subject];
  if (nextSubject) {
    out += ' · **Next subject:** [' + compilationTitle(nextSubject) + ' — Zero to Top](' + SUBJECT_BOOK[nextSubject] + ')';
  } else {
    out += ' · **Next:** [Current Affairs 2026](RRB-NTPC-Current-Affairs-2026.md) · [Full Prep Roadmap](RRB-NTPC-Full-Prep-Roadmap.md)';
  }
  out += ' · **Home:** [All subjects](../README.md)\n';
  writeDoc(name, out);
  return name;
}

function writeFullRoadmap() {
  const f = FULL;
  let out = '# RRB NTPC UG — Full Prep Roadmap\n\n';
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
  out += '**See also:** [Topper Playbook](RRB-NTPC-Topper-Playbook.md) · [All files](../README.md)\n';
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
    '**Daily (20 min):** read one current-affairs source only — the current-affairs capsule in this course plus one monthly compilation or YouTube round-up.',
    '**Write 5–10 facts in a current-affairs notebook:** date, fact, one-line context, and the static-GK link (state, scheme, organisation, person).',
    '**Next day (10 min):** cover the facts and recall them before reading anything new. Add flashcards for facts you forget twice.',
    '**Weekly (30 min):** take a current-affairs quiz / self-test. Add every miss to the error log.',
    '**Monthly (60 min):** revise the whole month from your notebook and one revision PDF. For NTPC, revise the last 8–10 months before the exam; stop collecting new sources in the final week.'
  ];
  for (const x of caSteps) out += '- ' + t(x) + '\n';
  out += '\n## Mock-test system\n\n';
  out += '- **One Sunday full mock at real exam time** (100 Qs, 90 min, +1 / −1⁄3) + **2 hours of analysis** beats three unanalysed tests.\n- **Classify every mistake:** concept gap, silly calculation, misread question, time pressure, or guess. Write the correct method in one line in the error log.\n- **Re-solve the same questions after 2 days.** Repeat until the same mistake type stops appearing.\n- **Keep a mock log** in your notebook or a spreadsheet (date, score, accuracy, mistake types) so your trend and average stay in one place.\n- **Every lucky guess counts as a mistake** even if it went right. Add it to the error log.\n- **Track section accuracy, not just the score.** A 60-mark mock with 45 correct and 45 wrong is a different problem from 60 correct and 0 wrong.\n\n';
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
  out += '**See also:** [Full Prep Roadmap](RRB-NTPC-Full-Prep-Roadmap.md) · [Current Affairs 2026](RRB-NTPC-Current-Affairs-2026.md) · [All files](../README.md)\n';
  writeDoc('RRB-NTPC-Topper-Playbook.md', out);
  return 'RRB-NTPC-Topper-Playbook.md';
}

function writeQuestionBank() {
  const subjOrder = ['Maths', 'Reasoning', 'GA', 'Current Affairs'];
  const subjLabel = (s) => s === 'GA' ? 'General Awareness' : s;
  let out = '# RRB NTPC CBT-1 — Question Bank (' + QUIZ.length + ' questions)\n\n';
  out += 'Every practice question, with four options, the correct answer and a full explanation. **Maths ' + QUIZ.filter((q) => q.subject === 'Maths').length + ' · Reasoning ' + QUIZ.filter((q) => q.subject === 'Reasoning').length + ' · General Awareness ' + QUIZ.filter((q) => q.subject === 'GA').length + ' · Current Affairs ' + QUIZ.filter((q) => q.subject === 'Current Affairs').length + '.**\n\n';
  out += '> **How to practise:** cover the answer and explanation, give yourself 45–60 seconds, and write your choice. Afterwards, check the answer, write down why you missed it, and add it to your error log. For timed practice with negative marking (+1 / −1⁄3), use the mock-test system in the Topper Playbook.\n\n';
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
          out += '- **' + optLetter(i) + '.** ' + t(o) + mark + '\n';
        });
        out += '\n**Answer: ' + optLetter(q.answer) + '.** ' + t(q.options[q.answer]) + '\n\n';
        out += '**Why:** ' + t(q.explain) + '\n\n';
      }
    }
  }
  out += '---\n\n**See also:** [Flashcards](' + FC_NAME + ') · [Current Affairs 2026](RRB-NTPC-Current-Affairs-2026.md) · [All files](../README.md)\n';
  writeDoc(QB_NAME, out);
  return { name: QB_NAME, count: n };
}

function writeFlashcards() {
  const subjOrder = ['Maths', 'Reasoning', 'GA'];
  const subjLabel = (s) => s === 'GA' ? 'General Awareness' : s;
  let out = '# RRB NTPC CBT-1 — Flashcards (' + CARDS.length + ' cards)\n\n';
  out += 'Active-recall cards, grouped by subject and topic. **Maths ' + CARDS.filter((c) => c.subject === 'Maths').length + ' · Reasoning ' + CARDS.filter((c) => c.subject === 'Reasoning').length + ' · General Awareness ' + CARDS.filter((c) => c.subject === 'GA').length + '.**\n\n';
  out += '> **How to use:** cover the answer, say it out loud (or write it), then check. If you miss a card, revise it again the same day, tomorrow, and again after 3 days.\n\n';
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
  out += '---\n\n**See also:** [Question Bank](' + QB_NAME + ') · [All files](../README.md)\n';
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
    out += '---\n\n' + lectureBlock(l) + '\n';
  } else {
    out += '## Current-affairs questions (' + caQ.length + ')\n\n';
    caQ.forEach((q, i) => {
      out += '### Q' + (i + 1) + '. ' + t(q.q) + '\n\n';
      q.options.forEach((o, j) => { out += '- **' + optLetter(j) + '.** ' + t(o) + '\n'; });
      out += '\n**Answer: ' + optLetter(q.answer) + ' — ' + t(q.options[q.answer]) + '**  \n**How to solve:** ' + t(q.explain) + '\n\n';
    });
  }
  out += '---\n\n**See also:** [General Awareness — Zero to Top](RRB-NTPC-General-Awareness-Zero-to-Top.md) · [Question Bank](' + QB_NAME + ') · [All files](../README.md)\n';
  writeDoc(caName, out);
  return caName;
}

function writeReadme() {
  const counts = { lessons: LESSONS.length, quiz: QUIZ.length, cards: CARDS.length };
  const subjCount = (sub) => orderedAll.filter((l) => l.subject === sub).length;
  let out = '# Railway Prep — RRB NTPC UG CBT-1 Complete Course\n\n';
  out += '**CEN 07/2026 · ' + counts.lessons + ' chapters · ' + counts.quiz + ' practice questions · ' + counts.cards + ' flashcards**\n\n';
  out += '> **How to study:** open a subject below → open its first chapter → at the bottom of every chapter tap **Next chapter**. Everything is plain Markdown and works offline in the ReadMe app.\n\n';
  out += '## Start here — click through in order\n\n';
  out += '1. **[Strategy & Exam Map](md/RRB-NTPC-Strategy-Zero-to-Top.md)** — ' + subjCount('Strategy') + ' short chapters: how the paper works and the 3-pass attempt method. Read these first.\n';
  out += '2. **[Mathematics — Zero to Top](md/RRB-NTPC-Maths-Zero-to-Top.md)** — ' + subjCount('Maths') + ' chapters. Start with Percentage even if you think you know it.\n';
  out += '3. **[Reasoning — Zero to Top](md/RRB-NTPC-Reasoning-Zero-to-Top.md)** — ' + subjCount('Reasoning') + ' chapters.\n';
  out += '4. **[General Awareness — Zero to Top](md/RRB-NTPC-General-Awareness-Zero-to-Top.md)** — ' + subjCount('GA') + ' chapters (19 with chapter practice + 1 extension).\n';
  out += '5. **[Current Affairs 2026](md/RRB-NTPC-Current-Affairs-2026.md)** — verified 2026 capsule with 11 flashcards and 32 practice questions.\n\n';
  out += '**New here?** Open [Strategy & Exam Map](md/RRB-NTPC-Strategy-Zero-to-Top.md), then the first chapter, [Percentage from zero](md/lessons/maths-percentage.md).\n\n';
  out += '## Tools\n\n';
  out += '- **[Full Prep Roadmap](md/RRB-NTPC-Full-Prep-Roadmap.md)** — six phases, weekly timetable, bad-day minimum and 46-item syllabus tracker.\n';
  out += '- **[Question Bank — ' + counts.quiz + ' questions](md/' + QB_NAME + ')** — all questions by subject and topic, with answers and explanations.\n';
  out += '- **[Flashcards — ' + counts.cards + ' cards](md/' + FC_NAME + ')** — active-recall cards by subject and topic.\n';
  out += '- **[Topper Playbook](md/RRB-NTPC-Topper-Playbook.md)** — 13 research sources, 10 principles, resources, current-affairs workflow and mock-test system.\n\n';
  out += '## After 5 January — government job roadmap\n\n';
  out += '- **[Government Job Roadmap — every exam family](md/career/README.md)** — Railways, SSC, UPSC, banking, Maharashtra state, GATE/PSU, defence and postal exams; official portals; your first eligible attempt in each; certificates and the study plan from 6 Jan 2027.\n\n';
  out += '## How every chapter works\n\n';
  out += '- **Concept from zero → worked examples → traps and memory tricks → Remember this.**\n';
  out += '- **Chapter practice** — questions from that chapter only. **Answer + How to solve** follows each question in step-by-step detail.\n';
  out += '- **Optional lecture — only if stuck** — at the very end of the chapter, after all solutions. The notes and solutions are complete without videos.\n';
  out += '- **Navigation** — every chapter ends with **Previous chapter · Next chapter · Subject index · All files**.\n\n';
  out += '## Marking and rules\n\n';
  out += '- **CBT-1:** 100 questions · 90 minutes · +1 correct · −1⁄3 wrong · 0 skipped. Maths 30, Reasoning 30, General Awareness 40.\n';
  out += '- **Attempt order:** General Awareness → Reasoning → Mathematics. Eliminate two options before a calculated guess; never press an option you cannot justify.\n';
  out += '- **CBT-2:** 120 questions in 90 minutes — General Awareness 50, Mathematics 35, Reasoning 35. The normalised CBT-1 score is used to shortlist 15 times the community-wise vacancies for CBT-2; the normalised CBT-2 score decides the 1:1 shortlist for Document Verification and final empanelment.\n';
  out += '- Always verify the pattern, dates and CBT-2 rules in the official RRB CEN notice and your admit card. CEN 07/2026 dispensed with the typing skill test (CBTST) for UG posts.\n\n';
  out += '## Regenerating these Markdown files\n\n';
  out += 'The lesson content lives in the source files in this repo (`data-*.js`, `lessons-*.js`), and the optional lecture search queries and playlist links live in `scripts/build-md.mjs`. Rebuild the `md/` folder from the repo root:\n\n';
  out += '```bash\nnode scripts/build-md.mjs\n```\n\n';
  out += 'Everything you need to study is in the `md/` folder.\n';
  writeDoc('../README.md', out);
}

/* ------------------------------------------------------------------- build */
const summary = [];
const nLessons = writeLessons();
summary.push({ title: 'Mathematics — Zero to Top', file: writeSubjectIndex('Maths'), desc: 'Chapter index for Mathematics.' });
summary.push({ title: 'Reasoning — Zero to Top', file: writeSubjectIndex('Reasoning'), desc: 'Chapter index for Reasoning.' });
summary.push({ title: 'General Awareness — Zero to Top', file: writeSubjectIndex('GA'), desc: 'Chapter index for General Awareness.' });
summary.push({ title: 'Strategy & Exam Map', file: writeSubjectIndex('Strategy'), desc: 'Chapter index for Strategy & Exam Map.' });
summary.push({ title: 'Current Affairs 2026', file: writeCurrentAffairs(), desc: 'Verified 2026 capsule with flashcards and 32 practice questions with solutions.' });
const qb = writeQuestionBank();
summary.push({ title: 'Question Bank (' + qb.count + ' questions)', file: qb.name, desc: 'All questions grouped by subject and topic with answers and explanations — for mixed practice after chapter practice.' });
const fc = writeFlashcards();
summary.push({ title: 'Flashcards (' + fc.count + ' cards)', file: fc.name, desc: 'All active-recall cards grouped by subject and topic.' });
summary.push({ title: 'Full Prep Roadmap', file: writeFullRoadmap(), desc: 'Six phases, principles, weekly timetable, bad-day minimum and 46-item syllabus tracker.' });
summary.push({ title: 'Topper Playbook', file: writeTopperPlaybook(), desc: 'Research-backed principles, sources with "what to steal", resource library, CA workflow and mock system.' });
summary.sort((a, b) => {
  const order = ['Mathematics — Zero to Top', 'Reasoning — Zero to Top', 'General Awareness — Zero to Top', 'Strategy & Exam Map', 'Current Affairs 2026', 'Question Bank', 'Flashcards', 'Full Prep Roadmap', 'Topper Playbook'];
  const ia = order.findIndex((x) => a.title.startsWith(x)), ib = order.findIndex((x) => b.title.startsWith(x));
  return ia - ib;
});
/* remove stale top-level docs that are no longer generated */
const generated = new Set(summary.map((f) => f.file));
for (const f of fs.readdirSync(OUT)) {
  if (/^RRB-NTPC-.*\.md$/.test(f) && !generated.has(f)) {
    fs.unlinkSync(path.join(OUT, f));
    console.log('Removed stale doc:', f);
  }
}
writeReadme();
/* The course index now lives at the repo root (README.md); remove the old copy inside md/. */
const oldMdReadme = path.join(OUT, 'README.md');
if (fs.existsSync(oldMdReadme)) {
  fs.unlinkSync(oldMdReadme);
  console.log('Removed stale doc: md/README.md (course index moved to repo root README.md)');
}
console.log('Built Markdown in', OUT);
console.log('Lessons:', nLessons, '· Question bank:', qb.count, '· Flashcards:', fc.count, '· Files:', summary.length + 1);
