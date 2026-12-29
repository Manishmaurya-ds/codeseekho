// The notebook-style code editor with a Run button, used by lessons, exercises and the Practice page.
import { highlight } from './highlight.js';
import { icon } from './icons.js';
import { t, tr } from './i18n.js';
import { $, h, esc, copyText, toast } from './ui.js';
import { runPython, stopPython, isReady as pyStarted } from './runners/python.js';
import { runWeb } from './runners/web.js';
import { runSql, sqlReady } from './runners/sql.js';
import { runPg, pgReady, stopPg } from './runners/pg.js';
import { DBS } from './runners/dbs.js';
import { TABLES } from './runners/sql-seed.js';
import { renderTurtle } from './runners/turtle-view.js';
import * as store from './store.js';

const LANG_LABEL = { python: 'Python', html: 'HTML', css: 'CSS', js: 'JavaScript', ts: 'TypeScript', jsx: 'JavaScript', sql: 'SQL' };
const FILE_NAME = { python: 'main.py', html: 'index.html', css: 'style.css', js: 'script.js', ts: 'script.ts', jsx: 'App.jsx', sql: 'query.sql' };
const INDENT = { python: '    ', html: '  ', css: '  ', js: '  ', ts: '  ', jsx: '  ', sql: '  ' };
const SYMBOLS = {
  python: ['⇥', '(', ')', ':', '"', "'", '[', ']', '{', '}', '=', '+', '-', '*', '/', '<', '>', '#', '_', ',', '.'],
  js: ['⇥', '(', ')', '{', '}', ';', '"', "'", '`', '[', ']', '=', '=>', '+', '<', '>', '!', '&', '|', '.', ','],
  html: ['⇥', '<', '>', '/', '=', '"', "'", '!', '-', '#', '.', ':', ';', '{', '}'],
  css: ['⇥', '{', '}', ':', ';', '#', '.', '-', '(', ')', '%', '"', ',', '>', '*'],
  sql: ['*', ',', '(', ')', "'", '=', '<', '>', ';', '.', '%', '_'],
};
SYMBOLS.ts = ['⇥', ':', ...SYMBOLS.js.slice(1)];
SYMBOLS.jsx = ['⇥', '<', '>', '/', ...SYMBOLS.js.slice(1).filter((x) => !/^[<>]$/.test(x))];
const isJs = (lang) => /^(js|ts|jsx)$/.test(lang);
let tsStarted = false;
const isTouch = () => matchMedia('(pointer: coarse)').matches;

const norm = (s) => String(s ?? '').replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');

/**
 * opts: { lang, code, html, stdin, mode: 'example'|'exercise'|'playground', check: {expect, test, sol}, key, onSolved, storageKey,
 *         files: what a Python program finds in its folder, argv, db: name of the database, pg: true for PostgreSQL }
 */
export function createEditor(opts) {
  const lang = opts.lang;
  const original = opts.code ?? '';
  let saved = null;
  if (opts.storageKey) { try { saved = localStorage.getItem(opts.storageKey); } catch { /* ignore */ } }
  const isEx = opts.mode === 'exercise';
  const root = h(`
    <div class="ed ${isEx ? 'ed-ex' : ''} ${opts.mode === 'playground' ? 'ed-play' : ''}" data-lang="${lang}">
      <div class="ed-head">
        <span class="ed-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="ed-lang">${FILE_NAME[lang] || lang}${opts.pg && lang === 'sql' ? ' · PostgreSQL' : ''}</span>
        <span class="ed-tools">
          <button type="button" class="icon-btn ed-copy" aria-label="${t('copy')}" title="${t('copy')}">${icon('copy')}</button>
          <button type="button" class="icon-btn ed-reset" aria-label="${t('reset')}" title="${t('reset')}">${icon('rotate')}</button>
        </span>
      </div>
      <div class="ed-body">
        <div class="ed-gutter" aria-hidden="true"></div>
        <div class="ed-scroll"><div class="ed-inner">
          <pre class="ed-hl" aria-hidden="true"></pre>
          <textarea class="ed-ta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off"
            aria-label="${LANG_LABEL[lang]} code editor" wrap="off"></textarea>
        </div></div>
      </div>
      <div class="ed-symbols" hidden></div>
      ${lang === 'python' ? `<details class="ed-stdin" ${opts.stdin ? 'open' : ''}><summary>${icon('keyboard')}${t('input')}</summary>
        <textarea rows="2" spellcheck="false" placeholder="${t('inputHint')}"></textarea></details>` : ''}
      <div class="ed-actions">
        <button type="button" class="btn run">${icon('player-play')}<span>${t('run')}</span></button>
        ${isEx ? `<button type="button" class="btn check">${icon('circle-check')}<span>${t('check')}</span></button>` : ''}
        <span class="ed-status" aria-live="polite"></span>
      </div>
      <div class="ed-out" hidden></div>
    </div>`);

  const ta = $('.ed-ta', root);
  const hl = $('.ed-hl', root);
  const gutter = $('.ed-gutter', root);
  const status = $('.ed-status', root);
  const outBox = $('.ed-out', root);
  const runBtn = $('.run', root);
  const checkBtn = $('.check', root);
  const stdinTa = $('.ed-stdin textarea', root);
  if (stdinTa && opts.stdin) stdinTa.value = opts.stdin;
  ta.value = saved ?? original;

  if ((lang === 'css' || isJs(lang)) && opts.html && opts.mode !== 'playground') addPagePanel(root, opts.html, isEx && lang === 'css' && opts.html.replace(/<style data-cs>[\s\S]*?<\/style>/, '').trim().split('\n').length < 9);
  if (opts.db && opts.db !== 'practice') addDbPanel(root, opts, isEx);
  else if (lang === 'sql' && opts.mode !== 'playground') addTablePanel(root, `${original}\n${opts.check?.expect || ''}`, isEx);
  const given = opts.files || opts.argv ? addFilesPanel(root, opts, isEx) : null;

  const stdinBox = $('.ed-stdin', root);
  const paint = () => {
    if (stdinBox) stdinBox.hidden = !(opts.mode === 'playground' || opts.stdin || /\binput\s*\(/.test(ta.value));
    hl.innerHTML = `${highlight(ta.value, lang)}\n`;
    const n = ta.value.split('\n').length;
    gutter.innerHTML = Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join('');
    ta.rows = Math.max(n, opts.mode === 'playground' ? 14 : 2);
    if (opts.storageKey) { try { localStorage.setItem(opts.storageKey, ta.value); } catch { /* ignore */ } }
  };
  paint();
  ta.addEventListener('input', paint);
  ta.addEventListener('scroll', () => { ta.scrollLeft = 0; ta.scrollTop = 0; });

  // Typing helpers: Tab indents, Enter keeps the indent, Ctrl/Cmd+Enter runs.
  const insert = (text) => {
    ta.focus();
    const { selectionStart: s, selectionEnd: e } = ta;
    ta.setRangeText(text, s, e, 'end');
    paint();
  };
  ta.addEventListener('keydown', (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); run(); return; }
    if (ev.key === 'Tab' && !ev.altKey) {
      const { selectionStart: s, selectionEnd: e, value } = ta;
      if (s === e && !ev.shiftKey) { ev.preventDefault(); insert(INDENT[lang]); return; }
      ev.preventDefault();
      const ls = value.lastIndexOf('\n', s - 1) + 1;
      const block = value.slice(ls, e);
      const ind = INDENT[lang];
      const next = ev.shiftKey
        ? block.replace(new RegExp(`^ {1,${ind.length}}`, 'gm'), '')
        : block.replace(/^/gm, ind);
      ta.setRangeText(next, ls, e, 'select');
      paint();
      return;
    }
    if (ev.key === 'Enter' && !ev.shiftKey) {
      const { selectionStart: s, value } = ta;
      const lineStart = value.lastIndexOf('\n', s - 1) + 1;
      const line = value.slice(lineStart, s);
      let ind = line.match(/^\s*/)[0];
      if ((lang === 'python' && /:\s*(#.*)?$/.test(line)) || (lang !== 'python' && /[{([]\s*$/.test(line))) ind += INDENT[lang];
      ev.preventDefault();
      insert(`\n${ind}`);
    }
  });

  // On phones, a row of the symbols that are hard to reach on a touch keyboard.
  const symBar = $('.ed-symbols', root);
  (SYMBOLS[lang] || []).forEach((sym) => {
    const b = h(`<button type="button" tabindex="-1">${esc(sym)}</button>`);
    b.addEventListener('pointerdown', (ev) => { ev.preventDefault(); insert(sym === '⇥' ? INDENT[lang] : sym); });
    symBar.append(b);
  });
  ta.addEventListener('focus', () => { if (isTouch()) symBar.hidden = false; });
  ta.addEventListener('blur', () => { setTimeout(() => { if (document.activeElement !== ta) symBar.hidden = true; }, 150); });

  $('.ed-copy', root).addEventListener('click', () => copyText(ta.value).then(() => toast(t('copied'))));
  $('.ed-reset', root).addEventListener('click', () => { ta.value = original; paint(); clearOut(); });

  // ---- output
  const clearOut = () => { outBox.replaceChildren(); outBox.hidden = true; root.classList.remove('passed', 'failed'); };
  let term = null;
  const terminal = () => {
    if (!term) {
      term = h(`<div class="term"><div class="term-head">${icon('terminal-2')}${t('output')}</div><pre class="term-body"></pre></div>`);
      outBox.append(term);
    }
    return $('.term-body', term);
  };
  const out = {
    write(text, cls = '') {
      const pre = terminal();
      const span = document.createElement('span');
      if (cls) span.className = cls;
      span.textContent = text;
      pre.append(span);
    },
    status(text) { status.textContent = String(text).slice(0, 90); },
    /** A table (DataFrame) from display(): drawn in a box of its own, so that its styles stay inside. */
    rich({ html }) {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      doc.querySelectorAll('script, iframe, object, embed, link, meta, base').forEach((x) => x.remove());
      doc.querySelectorAll('*').forEach((x) => [...x.attributes].forEach((a) => { if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) x.removeAttribute(a.name); }));
      const box = h('<div class="rich"></div>');
      const inside = box.attachShadow({ mode: 'open' });
      inside.innerHTML = '<style>:host{display:block;overflow-x:auto;color:#F2F2F7;font:400 14px/1.5 Inter,system-ui,sans-serif}table{border-collapse:collapse;border:0;margin:2px 0}th,td{padding:7px 12px;border:0;border-bottom:1px solid rgba(255,255,255,.08);text-align:right;white-space:nowrap}thead th{color:#A1A1A6;font-weight:600;background:#26262C;border-bottom-color:rgba(255,255,255,.16)}tbody th{color:#A1A1A6;font-weight:500}p{margin:6px 0 0;color:#8E8E93;font-size:12.5px}</style>';
      inside.append(...doc.head.querySelectorAll('style'), ...doc.body.childNodes);
      outBox.append(box);
      term = null; // what is printed next goes below the table
    },
  };

  let running = false;
  const setRunning = (on) => {
    running = on;
    root.classList.toggle('is-running', on);
    const canStop = lang === 'python' || (lang === 'sql' && opts.pg);
    runBtn.innerHTML = on && canStop
      ? `${icon('player-stop')}<span>${t('stop')}</span>`
      : `${icon('player-play')}<span>${on ? t('running') : t('run')}</span>`;
    runBtn.disabled = on && !canStop;
    if (checkBtn) checkBtn.disabled = on;
  };

  async function execute(withCheck) {
    if (running) {
      if (lang === 'python') { stopPython(); status.textContent = t('stop'); }
      if (opts.pg && lang === 'sql') { stopPg(); status.textContent = t('stop'); }
      return null;
    }
    clearOut();
    term = null;
    outBox.hidden = false;
    setRunning(true);
    const code = ta.value;
    const check = withCheck ? opts.check || {} : {};
    let note = '';
    let verdict;
    const started = performance.now();
    try {
      if (lang === 'python') {
        if (!pyStarted()) status.textContent = t('loadingPython');
        const res = await runPython(code, { stdin: stdinTa?.value || '', test: check.test || null, sol: check.sol || null, files: given ? (withCheck ? opts.files : given()) : null, argv: opts.argv || null, db: opts.db || null, keep: opts.mode === 'playground' }, out);
        if (res.error) out.write(res.too_much ? t('tooMuchOutput') : res.tooDeep ? t('tooDeep') : res.error, 'err');
        (res.images || []).forEach((b64) => outBox.append(h(`<img class="plot" alt="Chart made by your program" src="data:image/png;base64,${b64}">`)));
        if (res.turtle) {
          const fresh = store.countRun('turtle');
          celebrate(fresh);
          await renderTurtle(outBox, res.turtle, res.app?.kind === 'turtle' && !withCheck ? res.app : null, out);
        } else celebrate(store.countRun());
        const printed = [...outBox.querySelectorAll('.term-body')].map((x) => x.textContent).join('');
        if (!res.error && !printed && !res.images?.length && !res.turtle && !res.app && !res.files?.length && !$('.rich', outBox)) {
          if (!withCheck || !check.test) out.write(t('noOutput'), 'muted');
          else if (/\b(import|from) (tkinter|flask|fastapi|django)\b/.test(code)) out.write(t('pressRun'), 'muted');
        }
        outBox.querySelectorAll('.term-body').forEach(keepColumns);
        if (res.files?.length) outBox.append(madeFiles(res.files, !res.images?.length));
        if (res.app && res.app.kind !== 'turtle' && !withCheck) outBox.append((await import('./apps.js')).openApp(res.app, out));
        // A program that prints a web page: show the page as well.
        if (!res.error && /^\s*<(!doctype|html|head|body|header|main|section|article|div|h1|table|ul|ol|form|svg|style)\b/i.test(printed)) {
          const page = h('<div class="frame-wrap"></div>');
          outBox.append(page);
          runWeb({ lang: 'html', code: printed, host: page, onTitle: (title, tabIcon, frame) => browserBar(page, frame, title, tabIcon, printed) });
        }
        if (withCheck) {
          if (check.expect != null) verdict = !res.error && norm(printed) === norm(check.expect);
          else if (check.test) {
            verdict = !!res.test_ok;
            if (!verdict && res.test_error && !res.error) note = res.test_error;
          } else verdict = !res.error;
        }
      } else if (lang === 'sql') {
        if (!(opts.pg ? pgReady() : sqlReady())) status.textContent = t(opts.pg ? 'loadingPg' : 'loadingSql');
        const res = await (opts.pg ? runPg : runSql)(code, { expect: withCheck ? check.expect : null, probe: withCheck ? check.probe : null, db: opts.db || 'practice' });
        renderSql(res);
        celebrate(store.countRun());
        if (withCheck) { verdict = !!res.testOk; if (!verdict && res.note) note = tr(res.note); }
      } else {
        if (lang === 'ts' && !tsStarted) { status.textContent = t('loadingTs'); tsStarted = true; }
        const showFrame = lang === 'jsx' || !isJs(lang) || opts.preview || !!opts.html;
        let host = outBox;
        if (showFrame) { host = h('<div class="frame-wrap"></div>'); outBox.append(host); } else { host = h('<div class="offscreen-host"></div>'); outBox.append(host); }
        const logs = [];
        const res = await runWeb({
          lang, code, html: opts.html || '', test: withCheck ? check.test || null : null, types: withCheck ? check.types : undefined, showFrame, host, settle: withCheck && check.expect != null ? 350 : 0,
          onLog: (level, text) => { logs.push(text); $('.nothing', outBox)?.remove(); out.write(`${text}\n`, level === 'error' ? 'err' : level === 'warn' ? 'warn' : ''); },
          onClear: () => { if (term) $('.term-body', term).replaceChildren(); },
          onTitle: showFrame && !isJs(lang) ? (title, tabIcon, frame) => browserBar(host, frame, title, tabIcon, whole(lang, code, opts.html)) : null,
        });
        if (isJs(lang) && !showFrame && !res.logs.length) out.write(t('noOutput'), 'muted nothing');
        celebrate(store.countRun());
        if (withCheck) {
          if (check.expect != null) verdict = norm(res.logs.filter((l) => l.level !== 'error').map((l) => l.text).join('\n')) === norm(check.expect);
          else if (check.test || check.types) { verdict = !!res.testOk; if (!verdict && res.testSay) note = res.testSay; }
          else verdict = true;
        }
      }
      status.textContent = withCheck ? '' : `${((performance.now() - started) / 1000).toFixed(2)}s`;
    } catch (err) {
      out.write(`${err.message || err}\n`, 'err');
      if (err.message !== 'Stopped.') out.write('Check your internet connection and press Run again.', 'muted');
      status.textContent = '';
    } finally {
      setRunning(false);
    }
    if (withCheck) showVerdict(verdict, note);
    const r = outBox.getBoundingClientRect();
    if (r.top > innerHeight - 120) outBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return verdict;
  }

  function renderSql(res) {
    (res.notices || []).forEach((n) => out.write(`${n}\n`, 'warn'));
    res.results.forEach((r) => outBox.append(sqlTable(r)));
    if (res.error) { term = null; out.write(res.error, 'err'); return; }
    if (!res.results.length) out.write(res.tags ? res.tags.filter(Boolean).join('\n') || 'OK' : `Done. ${res.changed} row${res.changed === 1 ? '' : 's'} changed.`, 'muted');
  }

  function showVerdict(ok, note = '') {
    root.classList.toggle('passed', !!ok);
    root.classList.toggle('failed', !ok);
    const box = h(`<div class="verdict ${ok ? 'ok' : 'no'}" role="status">${icon(ok ? 'circle-check' : 'alert-triangle')}<span></span></div>`);
    if (ok) {
      const gain = opts.key ? store.solveExercise(opts.key) : { xp: 0, badges: [] };
      $('span', box).textContent = gain.xp ? t('correct', { xp: gain.xp }) : t('correct', { xp: 0 }).replace(/ \+0 XP/, '');
      celebrate(gain.badges, gain.xp, $('.check', root) || runBtn);
      opts.onSolved?.();
    } else {
      $('span', box).textContent = t('wrong');
      if (note) {
        const small = h('<small class="verdict-note"></small>');
        small.textContent = note;
        box.append(small);
      }
    }
    outBox.prepend(box);
  }

  const run = () => execute(false);
  runBtn.addEventListener('click', run);
  checkBtn?.addEventListener('click', () => execute(true));

  return {
    el: root,
    getCode: () => ta.value,
    setCode: (c) => { ta.value = c; paint(); },
    run,
  };
}

/** One table of results. PostgreSQL sends numbers as { n: '12.50' }, so that no digit gets lost. */
function sqlTable(r, name = '') {
  const cell = (v) => (v === null ? '<td class="null">NULL</td>' : typeof v === 'object' ? `<td class="num">${esc(v.n)}</td>` : `<td class="${typeof v === 'number' ? 'num' : ''}">${esc(v)}</td>`);
  return h(`<div class="sql-result"><div class="sql-meta">${name ? `<b>${esc(name)}</b> · ` : ''}${r.values.length} row${r.values.length === 1 ? '' : 's'}</div>
    <div class="sql-scroll"><table><thead><tr>${r.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${r.values.map((row) => `<tr>${row.map(cell).join('')}</tr>`).join('')}</tbody></table></div></div>`);
}

/** Printed tables (DataFrames, columns made with spaces) scroll sideways; everything else wraps. */
function keepColumns(pre) {
  const lines = pre.textContent.split('\n');
  const wide = lines.filter((l) => / {2,}\S/.test(l.trimStart()) || /^\s*[|+┌├└│]/.test(l)).length;
  pre.classList.toggle('wide', wide >= 2 && wide >= lines.filter((l) => l.trim()).length * 0.4);
}

const kb = (n) => (n < 1000 ? `${n} B` : n < 1e6 ? `${(n / 1000).toFixed(n < 1e4 ? 1 : 0)} KB` : `${(n / 1e6).toFixed(1)} MB`);
/** The files that a program has written: to look at and to save. */
function madeFiles(files, show) {
  const box = h(`<div class="made"><p class="term-head">${icon('folder')}${t('madeFiles')}</p></div>`);
  files.forEach((f) => {
    const ext = f.name.split('.').pop().toLowerCase();
    const type = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', svg: 'image/svg+xml', pdf: 'application/pdf', html: 'text/html', wav: 'audio/wav', mp3: 'audio/mpeg' }[ext];
    const bytes = f.b64 === undefined ? null : Uint8Array.from(atob(f.b64), (c) => c.charCodeAt(0));
    const row = h(`<details class="made-file"><summary>${icon(type?.startsWith('image') ? 'photo' : 'file-text')}<b>${esc(f.name)}</b><small>${kb(f.size)}</small>${bytes ? `<a class="made-save" aria-label="${t('saveFile')} ${esc(f.name)}" title="${t('saveFile')}">${icon('download')}</a>` : ''}</summary><div></div></details>`);
    const save = $('.made-save', row);
    if (save) { save.href = URL.createObjectURL(new Blob([bytes], { type: type || 'application/octet-stream' })); save.download = f.name.split('/').pop(); save.addEventListener('click', (e) => e.stopPropagation()); }
    row.addEventListener('toggle', () => {
      const body = $('div', row);
      if (!row.open || body.childNodes.length) return;
      if (type?.startsWith('image') && save) { body.append(h(`<img class="plot" alt="${esc(f.name)}" src="${save.href}">`)); return; }
      if (type?.startsWith('audio') && save) { body.append(h(`<audio class="made-audio" controls src="${save.href}"></audio>`)); return; }
      if (ext === 'pdf' && save) { body.append(h(navigator.pdfViewerEnabled ? `<iframe class="pdf-view" title="${esc(f.name)}" src="${save.href}#toolbar=0&navpanes=0&view=FitH"></iframe>` : `<a class="btn ghost pdf-open" href="${save.href}" target="_blank" rel="noopener">${t('openPdf')}</a>`)); return; }
      const text = bytes && !/^(xlsx|docx|zip|gz|db|sqlite3?|pkl|npy|npz|pdf|parquet)$/.test(ext) ? new TextDecoder().decode(bytes.slice(0, 20000)) : null;
      body.append(h(`<pre class="term-body wide">${text === null || text.includes('\u0000') ? t('noPreview') : esc(text)}</pre>`));
    });
    box.append(row);
    if (show && type && ext !== 'html' && bytes) { row.open = true; show = false; } // the first picture or PDF is shown at once
  });
  return box;
}

/** What a Python program finds in its folder, and the words after its name (sys.argv). Small files can be edited. Returns a function that gives the present texts. */
function addFilesPanel(root, opts, open) {
  const files = opts.files || {};
  const names = Object.keys(files);
  const box = h(`<details class="ed-tables ed-files" ${open || names.some((n) => typeof files[n] === 'string') ? 'open' : ''}>
    <summary>${icon('folder')}<span class="ed-tables-label">${t(names.length ? 'filesHere' : 'startedWith')}</span>
      <span class="ed-tables-list">${names.map((n) => `<b>${esc(n)}</b>`).join(' ')}${opts.argv ? `<span class="ed-cmd">$ python main.py ${esc(opts.argv.join(' '))}</span>` : ''}</span></summary>
    <div class="ed-tables-rows"></div></details>`);
  const now = {};
  names.forEach((n) => {
    const x = files[n];
    now[n] = x;
    if (typeof x === 'string') {
      const area = h(`<label class="ed-file"><span>${esc(n)}</span><textarea spellcheck="false" autocapitalize="off" rows="${Math.min(8, x.split('\n').length + (x.endsWith('\n') ? 0 : 1))}"></textarea></label>`);
      const ta = $('textarea', area);
      ta.value = x;
      ta.addEventListener('input', () => { now[n] = ta.value; });
      $('.ed-tables-rows', box).append(area);
    } else if (x.data) {
      const part = h(`<div class="ed-file"><span>${esc(n)} <a href="data/${esc(x.data)}" download="${esc(n)}">${icon('download')}${t('saveFile')}</a></span><pre>…</pre></div>`);
      $('.ed-tables-rows', box).append(part);
      let seen = false;
      const show = () => {
        if (seen || !box.open) return;
        seen = true;
        fetch(`data/${x.data}`).then((r) => r.text()).then((text) => {
          const l = text.replace(/\n$/, '').split('\n');
          $('pre', part).textContent = l.slice(0, 7).join('\n') + (l.length > 7 ? `\n… (${l.length} ${t('linesWord')})` : '');
        }).catch(() => { seen = false; });
      };
      box.addEventListener('toggle', show);
      show();
    }
  });
  $('.ed-head', root).after(box);
  return () => now;
}

/** Below the head of the editor: the tables of the practice database that this lesson uses. */
function addDbPanel(root, opts, open) {
  const box = h(`<details class="ed-tables ed-db" ${open ? 'open' : ''}><summary>${icon('database')}<span class="ed-tables-label">${t('database')} <b>${esc(opts.db)}</b></span><span class="ed-tables-list"></span></summary><div class="ed-tables-rows"></div></details>`);
  $('.ed-head', root).after(box);
  DBS[opts.db]?.().then(({ default: d }) => {
    const list = $('.ed-tables-list', box);
    const all = Object.keys(d.tables);
    const text = `${opts.code || ''}\n${opts.check?.expect || ''}\n${opts.check?.sol || ''}`;
    const used = all.filter((n) => new RegExp(`\\b${n}\\b`, 'i').test(text));
    const line = (n) => `<button type="button" data-t="${n}"><b>${n}</b> (${d.tables[n].split(', ').map((c) => (d.keys?.[n]?.includes(c) ? `<u>${c}</u>` : c)).join(', ')})</button>`;
    const paint = (names) => { list.innerHTML = names.map(line).join('') + (names.length < all.length ? `<button type="button" class="more" data-all="1">${t('allTables')} (${all.length})</button>` : ''); };
    paint(used.length ? used : all);
    const rows = $('.ed-tables-rows', box);
    list.addEventListener('click', async (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      e.preventDefault();
      if (b.dataset.all) { paint(all); return; }
      const n = b.dataset.t;
      box.open = true;
      const had = $(`[data-rows="${n}"]`, rows);
      if (had) { had.remove(); return; }
      const wait = h(`<div data-rows="${n}" class="sql-meta">…</div>`);
      rows.prepend(wait);
      const res = await runSql(`SELECT * FROM ${n}`, { db: opts.db });
      const table = sqlTable(res.results[0], n);
      table.dataset.rows = n;
      wait.replaceWith(table);
    });
  });
}

/** In SQL lessons: which tables the query uses, their columns, and (on tap) every row, so learners know the data. */
function addTablePanel(root, src, open) {
  const used = Object.keys(TABLES).filter((n) => new RegExp(`\\b${n}\\b`, 'i').test(src));
  if (!used.length) return;
  const box = h(`<details class="ed-tables" ${open ? 'open' : ''}>
    <summary>${icon('database')}<span class="ed-tables-label">${t('tablesUsed')}</span>
      <span class="ed-tables-list">${used.map((n) => `<span><b>${n}</b> (${TABLES[n]})</span>`).join('')}</span></summary>
    <div class="ed-tables-rows"></div></details>`);
  let loaded = false;
  const load = async () => {
    if (loaded) return;
    loaded = true;
    const body = $('.ed-tables-rows', box);
    body.textContent = '…';
    const res = await runSql(used.map((n) => `SELECT * FROM ${n};`).join('\n'));
    body.textContent = '';
    res.results.forEach((r, i) => body.append(sqlTable(r, used[i])));
  };
  box.addEventListener('toggle', () => { if (box.open) load(); });
  if (open) load();
  $('.ed-head', root).after(box);
}

/** The complete page of a CSS block: its styles and the HTML they belong to. */
const whole = (lang, code, html = '') => (lang === 'css' ? `<style>\n${code}\n</style>\n${html.replace(/<style data-cs>/g, '<style>')}` : code);

/** Prints HTML with one element on each line, so that nobody has to scroll sideways to read it. */
function tidyHtml(html) {
  const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
  const parts = html.match(/<!--[\s\S]*?-->|<(pre|textarea|script|style)\b[\s\S]*?<\/\1>|<\/?[a-z](?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+|</gi) || [];
  const root = { kids: [] }; const stack = [root];
  for (const x of parts) {
    const top = stack[stack.length - 1];
    if (/^<\//.test(x)) { if (stack.length < 2 || top.name !== x.slice(2, -1).trim().toLowerCase()) return html; top.end = x; stack.pop(); }
    else if (/^<[a-z]/i.test(x) && !/^<(pre|textarea|script|style)\b/i.test(x)) { const name = x.match(/^<([a-z][\w-]*)/i)[1].toLowerCase(); const e = { name, start: x, kids: [], end: '' }; top.kids.push(e); if (!VOID.test(name) && !/\/>$/.test(x)) stack.push(e); }
    else top.kids.push(x);
  }
  if (stack.length > 1) return html;
  const flat = (n) => (typeof n === 'string' ? (/^</.test(n) ? n : n.replace(/\s+/g, ' ')) : n.start + n.kids.map(flat).join('') + n.end);
  const print = (n, pad) => {
    const one = flat(n); const text = typeof n === 'string' || n.kids.some((k) => typeof k === 'string' && !/^</.test(k) && k.trim());
    if (text || one.length + pad.length <= 48 || !n.kids.length) return one.trim() ? [pad + one.trim()] : [];
    return [pad + n.start, ...n.kids.flatMap((k) => print(k, pad + '  ')), pad + n.end];
  };
  return root.kids.flatMap((k) => print(k, '')).join('\n');
}

/** Above a CSS editor: the HTML it styles, and the styles that are there already. */
function addPagePanel(root, html, open) {
  const base = (html.match(/<style data-cs>([\s\S]*?)<\/style>/) || [])[1];
  const text = tidyHtml(html.replace(/<(style|script) data-cs>[\s\S]*?<\/\1>\s*/g, '').trim());
  if (!text) return;
  const box = h(`<details class="ed-tables ed-page" ${open ? 'open' : ''}>
    <summary>${icon('brand-html5')}<span class="ed-tables-label">${t('pageHtml')}</span></summary>
    <div class="ed-tables-rows"><pre>${highlight(text, 'html')}</pre>${base ? `<details><summary>${t('pageCss')}</summary><pre>${highlight(base.replace(/^\s*@layer base \{\n?|\n?\}\s*$/g, '').replace(/^ {2}/gm, ''), 'css')}</pre></details>` : ''}</div></details>`);
  $('.ed-head', root).after(box);
}

/** A small browser tab above an HTML preview: page title, icon, full page, print. */
function browserBar(host, frame, title, tabIcon, code) {
  const canPrint = /@page|@media[^{]*\bprint\b|\.print\(/.test(code);
  const needsTab = /getUserMedia|getDisplayMedia/.test(code); // browsers give no camera to a preview frame
  $('.frame-bar', host)?.remove();
  const bar = h(`<div class="frame-bar"><span class="frame-tab">${/^(data:image|https:)/.test(tabIcon) ? `<img src="${esc(tabIcon)}" alt="">` : icon('brand-html5')}<b>${esc(title || (/<(?:html|head)[\s>]/i.test(code) ? t('untitled') : t('preview')))}</b></span>
    ${canPrint ? `<button type="button" class="frame-btn print">${icon('printer')}<span>${t('printPdf')}</span></button>` : ''}
    ${needsTab ? `<button type="button" class="frame-btn tab">${icon('external-link')}<span>${t('newTab')}</span></button>` : ''}
    <button type="button" class="frame-btn full" aria-label="${t('fullPage')}" title="${t('fullPage')}">${icon('maximize')}</button></div>`);
  const inTab = (print) => {
    const base = `<base href="${location.href.split('#')[0]}">${print ? '<script>addEventListener("load",()=>setTimeout(()=>window.print(),500))<\/script>' : ''}`;
    window.open(URL.createObjectURL(new Blob([code.replace(/<head(?:\s[^>]*)?>/i.test(code) ? /<head(?:\s[^>]*)?>/i : /^(?:\s*<!doctype[^>]*>)?/i, (m) => m + base)], { type: 'text/html;charset=utf-8' })), '_blank');
  };
  $('.tab', bar)?.addEventListener('click', () => inTab(false));
  $('.print', bar)?.addEventListener('click', () => {
    // iPhones print the outer page instead of the frame, so they get the page in a tab of its own.
    if (/iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) inTab(true);
    else frame.contentWindow.postMessage({ __cs: 'print' }, '*');
  });
  $('.full', bar).addEventListener('click', () => {
    const on = host.classList.toggle('is-full');
    document.documentElement.classList.toggle('has-full', on);
    $('.full', bar).innerHTML = icon(on ? 'x' : 'maximize');
  });
  host.prepend(bar);
}

/** Shows a finished HTML page (the goal of a project) while the visitor is near it; far away it is taken out again. */
export function showResult(code, lang = 'html', html = '') {
  const host = h('<div class="frame-wrap"></div>');
  let on = false;
  const near = new IntersectionObserver((list) => {
    if (on || !list.at(-1).isIntersecting) return;
    on = true;
    runWeb({ lang, code, html, host, onTitle: isJs(lang) ? () => { host.style.minHeight = '0'; } : (title, tabIcon, frame) => { browserBar(host, frame, title, tabIcon, whole(lang, code, html)); host.style.minHeight = '0'; } });
  }, { rootMargin: '400px' });
  const far = new IntersectionObserver((list) => {
    if (!on || list.at(-1).isIntersecting || host.classList.contains('is-full')) return;
    on = false;
    host.style.minHeight = `${host.offsetHeight}px`;
    host.replaceChildren();
  }, { rootMargin: '2500px' });
  near.observe(host);
  far.observe(host);
  return host;
}

/** XP pop and badge toast. Kept in one place so every reward looks the same. */
export function celebrate(badges = [], xp = 0, anchor = null) {
  if (xp && anchor) {
    const r = anchor.getBoundingClientRect();
    const pop = h(`<div class="xp-pop">+${xp} XP</div>`);
    pop.style.left = `${r.left + r.width / 2}px`;
    pop.style.top = `${r.top + window.scrollY}px`;
    document.body.append(pop);
    setTimeout(() => pop.remove(), 1400);
  }
  (badges || []).forEach((b, i) => setTimeout(() => {
    toast(`${icon(b.icon)}<span><b>${esc(tr(b))}</b> ${t('badgeNew')}</span>`, 'reward');
  }, 600 + i * 2800));
}
