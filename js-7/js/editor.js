// The notebook-style code editor with a Run button, used by lessons, exercises and the Practice page.
import { highlight } from './highlight.js';
import { icon } from './icons.js';
import { t, tr } from './i18n.js';
import { $, h, esc, copyText, toast } from './ui.js';
import { runPython, stopPython, isReady as pyStarted } from './runners/python.js';
import { runWeb } from './runners/web.js';
import { runSql, sqlReady } from './runners/sql.js';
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
 * opts: { lang, code, html, stdin, mode: 'example'|'exercise'|'playground', check: {expect, test}, key, onSolved, storageKey }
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
        <span class="ed-lang">${FILE_NAME[lang] || lang}</span>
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
  if (lang === 'sql' && opts.mode !== 'playground') addTablePanel(root, `${original}\n${opts.check?.expect || ''}`, isEx);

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
  };

  let running = false;
  const setRunning = (on) => {
    running = on;
    root.classList.toggle('is-running', on);
    runBtn.innerHTML = on && lang === 'python'
      ? `${icon('player-stop')}<span>${t('stop')}</span>`
      : `${icon('player-play')}<span>${on ? t('running') : t('run')}</span>`;
    runBtn.disabled = on && lang !== 'python';
    if (checkBtn) checkBtn.disabled = on;
  };

  async function execute(withCheck) {
    if (running) {
      if (lang === 'python') { stopPython(); status.textContent = t('stop'); }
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
        const res = await runPython(code, { stdin: stdinTa?.value || '', test: check.test || null }, out);
        if (res.error) out.write(res.too_much ? t('tooMuchOutput') : res.tooDeep ? t('tooDeep') : res.error, 'err');
        (res.images || []).forEach((b64) => outBox.append(h(`<img class="plot" alt="Chart made by your program" src="data:image/png;base64,${b64}">`)));
        if (res.turtle) {
          const fresh = store.countRun('turtle');
          celebrate(fresh);
          await renderTurtle(outBox, res.turtle);
        } else celebrate(store.countRun());
        const printed = $('.term-body', outBox)?.textContent ?? '';
        if (!res.error && !printed && !res.images?.length && !res.turtle) out.write(t('noOutput'), 'muted');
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
        if (!sqlReady()) status.textContent = t('loadingSql');
        const res = await runSql(code, { expect: withCheck ? check.expect : null });
        renderSql(res);
        celebrate(store.countRun());
        if (withCheck) verdict = !!res.testOk;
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
      if (!withCheck) status.textContent = `${((performance.now() - started) / 1000).toFixed(2)}s`;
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
    if (res.error) { out.write(res.error, 'err'); return; }
    if (!res.results.length) {
      out.write(`Done. ${res.changed} row${res.changed === 1 ? '' : 's'} changed.`, 'muted');
      return;
    }
    res.results.forEach((r) => {
      const table = h(`<div class="sql-result"><div class="sql-meta">${r.values.length} row${r.values.length === 1 ? '' : 's'}</div>
        <div class="sql-scroll"><table><thead><tr>${r.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${r.values.map((row) => `<tr>${row.map((v) => `<td class="${v === null ? 'null' : typeof v === 'number' ? 'num' : ''}">${v === null ? 'NULL' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`);
      outBox.append(table);
    });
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

/** XP pop and badge toast. Kept in one place so every reward looks the same. */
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
    res.results.forEach((r, i) => {
      body.append(h(`<div class="sql-result"><div class="sql-meta"><b>${used[i]}</b> · ${r.values.length} rows</div>
        <div class="sql-scroll"><table><thead><tr>${r.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${r.values.map((row) => `<tr>${row.map((v) => `<td class="${v === null ? 'null' : typeof v === 'number' ? 'num' : ''}">${v === null ? 'NULL' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`));
    });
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
