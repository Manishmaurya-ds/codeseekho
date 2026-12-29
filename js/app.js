import { COURSES, getCourse, findLesson, loadLesson } from './courses/index.js';
import { createEditor, celebrate, showResult } from './editor.js';
import { icon } from './icons.js';
import { getLang, setLang, onLang, t, tr } from './i18n.js';
import { md } from './md.js';
import * as store from './store.js';
import { $, $$, h, esc, toast } from './ui.js';
import { CONFIG } from './config.js';
import { mountChat, setChatContext } from './chat.js';
import { TABLES } from './runners/sql-seed.js';
import { bento, wireBento, activityRings } from './bento.js';
import { renderQuiz } from './quiz.js';

const main = $('#main');

// ---------- theme
const THEME_KEY = 'codeseekho:theme';
function applyTheme(th) {
  document.documentElement.dataset.theme = th;
  $('#themeBtn').innerHTML = icon(th === 'dark' ? 'sun' : 'moon');
  $('#themeBtn').setAttribute('aria-label', th === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  $('meta[name=theme-color]').content = th === 'dark' ? '#000000' : '#F5F5F7';
}
let theme = 'light';
try { theme = localStorage.getItem(THEME_KEY) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); } catch { /* ignore */ }

// ---------- shell
function shell() {
  $('#brand').innerHTML = `${logo()}<span>${CONFIG.siteName}</span>`;
  const tabs = [['home', '#/', 'home'], ['learn', '#/learn', 'book-2'], ['practice', '#/practice', 'code'], ['progress', '#/progress', 'trophy']];
  const nav = tabs.map(([k, href, ic]) => `<a href="${href}" data-tab="${k}">${icon(ic)}<span>${t(k)}</span></a>`).join('');
  $('#topnav').innerHTML = nav;
  $('#tabbar').innerHTML = nav;
  const lb = $('#langBtn');
  lb.innerHTML = `<span data-l="en">EN</span><span data-l="hi">HI</span>`;
  lb.dataset.lang = getLang();
  lb.setAttribute('aria-label', getLang() === 'hi' ? 'Switch to English' : 'Switch to Hinglish');
  $('#footer').innerHTML = `
    <div class="credit">
      <a class="foot-brand" href="#/">${logo()}<span>${CONFIG.siteName}</span></a>
      <p>${t('madeBy')} <span class="heart" aria-label="love">❤️</span> ${t('by')} <strong>Manish Kumar Maurya</strong></p>
      <p>Made in India 🇮🇳</p>
    </div>
    <p class="foot-review">${icon('mail')}<span>${getLang() === 'hi' ? 'Apna review ya suggestion yahan bhejo:' : 'Please write your review or suggestion to'}
      <a href="mailto:Manishmaurya.ds@gmail.com?subject=CodeSeekho%20review">Manishmaurya.ds@gmail.com</a></span></p>
    <p class="foot-links"><a href="${CONFIG.github}" target="_blank" rel="noopener">${icon('external-link')}Source code on GitHub</a>
      <span>Free forever. No sign-up.</span></p>`;
}

export function logo() {
  return `<svg class="logo" viewBox="0 0 40 40" aria-hidden="true">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2997FF"/><stop offset=".55" stop-color="#7A5CFA"/><stop offset="1" stop-color="#FF4F8B"/></linearGradient></defs>
    <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#lg)"/>
    <path d="M14 14l-5 6 5 6M26 14l5 6-5 6M22 12l-4 16" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

// ---------- shared bits
const pctOf = (c) => {
  const s = store.get();
  return c.lessons.length ? c.lessons.filter((l) => s.done[l.key]).length / c.lessons.length : 0;
};

function ring(p, size = 44, label = '') {
  const r = (size - 6) / 2;
  const c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${Math.round(p * 100)}% ${label}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle">${Math.round(p * 100)}%</text></svg>`;
}

function trackRow(c) {
  const p = pctOf(c);
  const next = c.lessons.find((l) => !store.get().done[l.key]) || c.lessons[0];
  return `<a class="track" style="--c:${c.color};--c2:${c.color2 || c.color}" href="#/c/${c.id}${p > 0 && p < 1 ? `/${next.id}` : ''}">
    <span class="track-mark" aria-hidden="true">${icon(c.icon)}</span>
    <span class="track-top"><span class="track-ico">${icon(c.icon)}</span>
      <span class="track-meta">${p > 0 ? `${Math.round(p * 100)}% ${getLang() === 'hi' ? 'poora' : 'done'}` : `${c.lessons.length} ${t('lessons')}`}</span></span>
    <span class="track-name">${esc(c.name)}</span>
    <span class="track-blurb">${esc(tr(c.blurb))}</span>
    <span class="track-foot"><span class="bar" aria-hidden="true"><i style="width:${p * 100}%"></i></span>${icon('arrow-right')}</span>
  </a>`;
}

function statStrip() {
  const s = store.get();
  const lv = store.level();
  const st = store.streak();
  const last = s.last && findLesson(...s.last.split('/'));
  return `<section class="me-strip">
    <div class="stat"><span class="stat-ico flame ${st ? 'lit' : ''}">${icon('flame')}</span><b>${st}</b><span>${t('streak')}</span></div>
    <div class="stat"><span class="stat-ico">${icon('bolt')}</span><b>${s.xp}</b><span>${t('xp')}</span></div>
    <div class="stat"><span class="stat-ico">${icon('award')}</span><b>${lv.n}</b><span>${esc(tr(lv))}</span></div>
    ${last ? `<a class="btn primary continue" href="#/c/${last.course.id}/${last.id}">${icon('player-track-next')}<span>${t('continue')}: ${esc(tr(last.title))}</span></a>` : ''}
  </section>`;
}

// ---------- views
const HERO_CODE = `name = "Duniya"
print("Namaste,", name + "!")

for step in range(1, 4):
    print("Lesson", step, "done")`;

function viewHome() {
  const s = store.get();
  const hi = getLang() === 'hi';
  const fresh = !Object.keys(s.done).length && !s.runs;
  const el = h(`<div class="home">
    <section class="blobs hero">
      <div class="hero-copy">
        <div class="hero-kicker">
          <p>${hi ? 'Sabke liye free. Made in India 🇮🇳' : 'Free for everyone. Made in India 🇮🇳'}</p>
          <p>${t('madeBy')} <span class="heart" aria-label="love">❤️</span> ${t('by')} <strong>Manish Kumar Maurya</strong></p>
        </div>
        <h1>${hi ? 'Coding seekho.<br><span class="grad">Seedha browser mein.</span>' : 'Learn to code.<br><span class="grad">Right in your browser.</span>'}</h1>
        <p class="lede">${hi
    ? 'Python, DSA, SQL, HTML, CSS aur JavaScript. Pehli line se advanced tak, har example ke saath Run button.'
    : 'Python, DSA, SQL, HTML, CSS and JavaScript. From your first line to advanced topics, with a Run button on every example.'}</p>
        <div class="hero-cta">
          <a class="btn primary big" href="#/c/python"><span>${hi ? 'Python se shuru karo' : 'Start with Python'}</span></a>
          <a class="btn link big" href="#/learn"><span>${hi ? 'Saare courses' : 'All courses'}</span>${icon('chevron-right')}</a>
        </div>
      </div>
      <div class="hero-ed"><div class="hero-window"></div>
        <p class="hero-note">${hi ? 'Code badlo aur Run dabao. Ye asli Python hai.' : 'Edit the code and press Run. It’s real Python.'}</p></div>
    </section>
    ${fresh ? '' : statStrip()}
    <section class="bento-sec">
      <h2 class="sec-title">${hi ? 'Seekhne ke liye sab kuch, ek jagah.' : 'Everything you need to learn, in one place.'}</h2>
      ${bento(hi)}
    </section>
    <section class="tracks">
      <h2 class="sec-title">${t('tracks')}</h2>
      <div class="track-list">${COURSES.map(trackRow).join('')}</div>
    </section>
    <section class="blobs closing">
      <h2>${hi ? 'Aapka pehla program<br>bas ek tap door hai.' : 'Your first program<br>is one tap away.'}</h2>
      <a class="btn primary big" href="#/c/python/${COURSES[0].lessons[0].id}"><span>${hi ? 'Python se shuru karo' : 'Start with Python'}</span></a>
    </section>
  </div>`);
  const ed = createEditor({ lang: 'python', code: HERO_CODE, mode: 'example' });
  $('.hero-window', el).append(ed.el);
  wireBento(el);
  return { el, title: `${CONFIG.siteName}: learn to code for free`, tab: 'home' };
}

function viewLearn() {
  const el = h(`<div class="learn">
    <header class="page-head"><h1>${t('learn')}</h1>
      <label class="search">${icon('search')}<input type="search" placeholder="${t('search')}" aria-label="${t('search')}"></label></header>
    <div class="track-list">${COURSES.map(trackRow).join('')}</div>
    <div class="search-results" hidden></div>
  </div>`);
  const input = $('input', el);
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const box = $('.search-results', el);
    $('.track-list', el).hidden = !!q;
    box.hidden = !q;
    if (!q) return;
    const hits = COURSES.flatMap((c) => c.lessons).filter((l) => `${l.title.en} ${l.title.hi || ''} ${l.course.name}`.toLowerCase().includes(q)).slice(0, 40);
    box.innerHTML = hits.length
      ? hits.map((l) => `<a class="hit" style="--c:${l.course.color}" href="#/c/${l.course.id}/${l.id}"><span class="hit-course">${esc(l.course.name)}</span>${esc(tr(l.title))}</a>`).join('')
      : `<p class="empty">${getLang() === 'hi' ? 'Kuch nahi mila. Koi aur shabd try karo, jaise "loop" ya "join".' : 'No lessons match. Try another word, like "loop" or "join".'}</p>`;
  });
  return { el, title: `${t('learn')} · ${CONFIG.siteName}`, tab: 'learn' };
}

function viewCourse(c) {
  const s = store.get();
  const p = pctOf(c);
  const next = c.lessons.find((l) => !s.done[l.key]) || c.lessons[0];
  const el = h(`<div class="course" style="--c:${c.color};--c2:${c.color2 || c.color}">
    <a class="back" href="#/learn">${icon('chevron-left')}<span>${t('learn')}</span></a>
    <header class="course-head">
      <span class="course-mark" aria-hidden="true">${icon(c.icon)}</span>
      <span class="course-ico">${icon(c.icon)}</span>
      <h1>${esc(c.name)}</h1>
      <p>${esc(tr(c.blurb))}</p>
      <div class="course-progress">${ring(p, 60, 'complete')}
        <span class="course-count">${c.lessons.filter((l) => s.done[l.key]).length} / ${c.lessons.length} ${t('lessons')}</span>
        <a class="btn white" href="#/c/${c.id}/${next.id}"><span>${p > 0 && p < 1 ? t('continue') : t('start')}</span>${icon('chevron-right')}</a></div>
    </header>
    ${c.sections.map((sec) => `<section class="unit">
      <h2>${esc(tr(sec.title))}</h2>
      <ol class="lesson-list">${sec.lessons.map((l) => `<li><a href="#/c/${c.id}/${l.id}" class="${s.done[l.key] ? 'done' : ''}">
        <span class="lnum">${s.done[l.key] ? icon('check') : l.index + 1}</span><span class="ltitle">${esc(tr(l.title))}${lessonMeta(l)}</span>
        ${l.x ? `<span class="lex ${s.ex[l.key] ? 'solved' : ''}" title="Has an exercise">${icon('target')}</span>` : ''}</a></li>`).join('')}</ol>
    </section>`).join('')}
  </div>`);
  return { el, title: `${c.name} · ${CONFIG.siteName}`, tab: 'learn' };
}

/** "18 examples · 40 questions" under the title of a lesson written in the detailed format. */
function lessonMeta(l) {
  if (!l.n) return '';
  return `<small class="lmeta">${l.n[0]} ${t('examples')} · ${l.n[1]} ${t('questions')}</small>`;
}

function renderBlock(b, lesson, ctx = { ex: 0, example: 0, q: 0, subs: [] }) {
  const c = lesson.course;
  if (b.h) {
    const id = `sub-${ctx.subs.length + 1}`;
    ctx.subs.push({ id, title: tr(b.h) });
    return h(`<h2 class="sub" id="${id}">${esc(tr(b.h))}</h2>`);
  }
  if (b.how) {
    return h(`<details class="how" open><summary>${icon('list-check')}<span>${t('howItWorks')}</span></summary><div class="prose">${md(tr(b.how))}</div></details>`);
  }
  if (b.quiz) return renderQuiz(b.quiz, lesson, ctx);
  if (typeof b === 'string' || (b.en && !b.code && !b.exercise)) return h(`<div class="prose">${md(tr(b))}</div>`);
  if (b.tip || b.warn) {
    const v = b.tip || b.warn;
    return h(`<aside class="callout ${b.warn ? 'warn' : 'tip'}">${icon(b.warn ? 'alert-triangle' : 'bulb')}<div>${md(tr(v))}</div></aside>`);
  }
  if (b.result !== undefined) {
    const { solution, html, lang } = lesson.blocks.filter((y) => y.exercise)[b.result].exercise;
    const card = h(`<section class="example goal"><p class="ex-title"><span class="ex-n">${t('goal')}</span><span>${b.text ? esc(tr(b.text)) : t('goalText')}</span></p></section>`);
    card.append(showResult(solution, lang || c.runner, html));
    return card;
  }
  if (b.code !== undefined) {
    const lang = b.lang || c.runner;
    if (b.run === false) {
      const ed = createEditor({ lang, code: b.code, mode: 'example' });
      ed.el.classList.add('static');
      return ed.el;
    }
    const ed = createEditor({ lang, code: b.code, html: b.html, stdin: b.stdin, preview: b.preview, files: b.files, argv: b.argv, db: b.db, pg: b.pg, mode: 'example' });
    if (!b.title) return ed.el;
    ctx.example += 1;
    const card = h(`<div class="example"><p class="ex-title"><span class="ex-n">${t('example')} ${ctx.example}</span><span>${esc(tr(b.title))}</span></p></div>`);
    card.append(ed.el);
    return card;
  }
  if (b.exercise) {
    const x = b.exercise;
    const lang = x.lang || c.runner;
    ctx.ex += 1;
    const key = ctx.ex === 1 ? lesson.key : `${lesson.key}~${ctx.ex}`;
    const numbered = lesson.blocks.filter((y) => y.exercise).length > 1;
    const wrap = h(`<section class="exercise">
      <h3>${icon('target')}${numbered ? `${t('exercise')} ${ctx.ex}` : t('tryIt')}</h3>
      <div class="prose">${md(tr(x.task))}</div>
      ${x.shape ? shapeTable(x.shape) : ''}
      ${x.goal ? `<figure class="goal-pic"><img alt="${t('goalPic')}" src="data:image/webp;base64,${x.goal}" loading="lazy" decoding="async"><figcaption>${t('goalPic')}</figcaption></figure>` : ''}
      <div class="ex-help">
        ${x.hint ? `<details><summary>${icon('bulb')}${t('hint')}</summary><div class="prose">${md(tr(x.hint))}</div></details>` : ''}
        ${x.solution ? `<details class="sol"><summary>${icon('eye')}${t('solution')}</summary><pre class="sol-code"></pre></details>` : ''}
      </div>
    </section>`);
    if (x.solution) $('.sol-code', wrap).textContent = x.solution;
    const ed = createEditor({
      lang, code: x.starter ?? '', html: x.html, stdin: x.stdin, preview: x.preview, files: x.files, argv: x.argv, db: x.db, pg: x.pg, mode: 'exercise', key,
      check: { expect: x.expect ?? (lang === 'sql' ? x.solution : undefined), test: x.test, types: x.types, sol: x.solution, probe: x.probe }, storageKey: `codeseekho:ex:${key}`,
    });
    $('.ex-help', wrap).before(ed.el);
    return wrap;
  }
  return h('<div></div>');
}

/** The table that a SQL task asks for: its columns, its number of rows and how it begins. */
function shapeTable(s) {
  const row = (r) => `<tr>${r.map((v) => (v === null ? '<td class="null">NULL</td>' : `<td>${esc(v)}</td>`)).join('')}</tr>`;
  return `<div class="shape"><p>${icon('table')}${t('shape', { n: `${s.n} row${s.n === 1 ? '' : 's'}` })}</p>
    <div class="sql-scroll"><table><thead><tr>${s.c.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    ${s.r ? `<tbody>${s.r.map(row).join('')}<tr class="more"><td colspan="${s.c.length}">…</td></tr></tbody>` : ''}</table></div></div>`;
}

/** Puts the blocks of a loaded lesson on the page, with a list of its parts on top. */
function fillLesson(blocks, l, el) {
  const ctx = { ex: 0, example: 0, q: 0, subs: [] };
  l.blocks.forEach((b) => blocks.append(renderBlock(b, l, ctx)));
  if (ctx.subs.length >= 2) {
    const nav = h(`<nav class="in-lesson" aria-label="${t('inThisLesson')}"><p>${t('inThisLesson')}</p>
      <ol>${ctx.subs.map((x) => `<li><button type="button" data-to="${x.id}">${esc(x.title)}</button></li>`).join('')}</ol></nav>`);
    nav.addEventListener('click', (e) => {
      const to = e.target.closest('button')?.dataset.to;
      if (to) $(`#${to}`, el)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    blocks.prepend(nav);
  }
}

function viewLesson(c, l) {
  const s = store.get();
  const prev = c.lessons[l.index - 1];
  const next = c.lessons[l.index + 1];
  store.visit(l.key);
  setChatContext({ course: c.name, lesson: l.title.en });
  const el = h(`<div class="lesson-page" style="--c:${c.color};--c2:${c.color2 || c.color}">
    <aside class="toc" aria-label="Lessons in ${esc(c.name)}">
      <a class="toc-course" href="#/c/${c.id}">${icon(c.icon)}${esc(c.name)}</a>
      ${c.sections.map((sec) => `<p class="toc-sec">${esc(tr(sec.title))}</p><ol>${sec.lessons.map((x) => `<li><a href="#/c/${c.id}/${x.id}" class="${x === l ? 'here' : ''} ${s.done[x.key] ? 'done' : ''}" ${x === l ? 'aria-current="page"' : ''}>${s.done[x.key] ? icon('check') : ''}${esc(tr(x.title))}</a></li>`).join('')}</ol>`).join('')}
    </aside>
    <article class="lesson">
      <nav class="crumbs"><a href="#/c/${c.id}">${icon('arrow-left')}<span>${esc(c.name)}</span></a><span class="count">${l.index + 1} / ${c.lessons.length}</span></nav>
      <div class="lesson-bar" aria-hidden="true"><i style="width:${((l.index + 1) / c.lessons.length) * 100}%"></i></div>
      <p class="unit-name">${esc(tr(l.section.title))}</p>
      <h1>${esc(tr(l.title))}</h1>
      <div class="blocks"></div>
      <div class="lesson-end">
        <button type="button" class="btn primary big done-btn"></button>
        <nav class="pager">
          ${prev ? `<a class="btn ghost" href="#/c/${c.id}/${prev.id}">${icon('chevron-left')}<span>${t('prev')}</span></a>` : '<span></span>'}
          ${next ? `<a class="btn ghost" href="#/c/${c.id}/${next.id}"><span>${t('next')}</span>${icon('chevron-right')}</a>` : ''}
        </nav>
      </div>
    </article>
  </div>`);
  const blocks = $('.blocks', el);
  // The next lesson is small: get it ready while this one is being read.
  const fetchNext = () => { if (next?.src) setTimeout(() => loadLesson(next).catch(() => {}), 1500); };
  if (l.blocks) {
    fillLesson(blocks, l, el);
    fetchNext();
  } else {
    // The text of a lesson is fetched when it is opened for the first time.
    const end = $('.lesson-end', el);
    const load = () => {
      end.hidden = true;
      blocks.innerHTML = `<p class="lesson-wait" role="status"><span class="spin" aria-hidden="true"></span>${getLang() === 'hi' ? 'Lesson khul raha hai…' : 'Opening the lesson…'}</p>`;
      loadLesson(l).then(() => {
        blocks.replaceChildren();
        fillLesson(blocks, l, el);
        end.hidden = false;
        fetchNext();
      }).catch(() => {
        blocks.innerHTML = `<div class="lesson-wait"><p>${getLang() === 'hi' ? 'Lesson nahi khula. Internet check karo aur dobara koshish karo.' : 'The lesson didn’t open. Check your internet connection and try again.'}</p>
          <button type="button" class="btn primary">${getLang() === 'hi' ? 'Dobara koshish karo' : 'Try again'}</button></div>`;
        $('button', blocks).addEventListener('click', () => location.reload());
      });
    };
    load();
  }

  const btn = $('.done-btn', el);
  const paintBtn = () => {
    const done = !!store.get().done[l.key];
    btn.classList.toggle('is-done', done);
    btn.innerHTML = done
      ? `${icon('circle-check')}<span>${next ? `${t('completed')} · ${t('next')}` : t('completed')}</span>`
      : `${icon('check')}<span>${next ? (getLang() === 'hi' ? 'Ho gaya, agla lesson' : 'Done, next lesson') : t('complete')}</span><small>+10 XP</small>`;
  };
  paintBtn();
  btn.addEventListener('click', () => {
    const gain = store.completeLesson(l.key);
    let badges = gain.badges;
    if (gain.xp && c.lessons.every((x) => store.get().done[x.key])) badges = badges.concat(store.trackFinished());
    if (gain.xp) celebrate(badges, gain.xp, btn);
    paintBtn();
    if (next) setTimeout(() => { location.hash = `#/c/${c.id}/${next.id}`; }, gain.xp ? 650 : 0);
    else toast(getLang() === 'hi' ? `${c.name} course poora! 🎉` : `You finished ${c.name}! 🎉`, 'reward');
  });
  return { el, title: `${tr(l.title)} · ${c.name}`, tab: 'learn' };
}

const PLAY = {
  python: 'nums = [4, 8, 15, 16, 23, 42]\nprint("Total:", sum(nums))\nprint("Average:", sum(nums) / len(nums))',
  html: '<h1>My page</h1>\n<p>Edit me and press <b>Run</b>.</p>\n<button onclick="this.textContent = \'Clicked!\'">Click me</button>',
  css: 'body { display: grid; place-items: center; min-height: 160px; }\n.card {\n  padding: 24px;\n  border-radius: 16px;\n  background: linear-gradient(135deg, #3B6FB6, #7B4FE0);\n  color: white;\n  font: 600 20px system-ui;\n}',
  js: 'const marks = [72, 88, 95, 64];\nconst best = Math.max(...marks);\nconsole.log("Best score:", best);\nconsole.log(marks.map(m => m >= 75 ? "A" : "B"));',
  sql: 'SELECT name, city, marks\nFROM students\nWHERE marks >= 80\nORDER BY marks DESC;',
};

function viewPractice(lang = 'python') {
  if (!PLAY[lang]) lang = 'python';
  const names = { python: 'Python', html: 'HTML', css: 'CSS', js: 'JavaScript', sql: 'SQL' };
  const el = h(`<div class="practice">
    <header class="page-head"><h1>${t('practice')}</h1>
      <p class="lede">${getLang() === 'hi' ? 'Koi bhi code likho aur chalao. Aapka code isi browser mein save rehta hai.' : 'Write and run anything. Your code stays saved in this browser.'}</p></header>
    <div class="seg" role="tablist">${Object.entries(names).map(([k, v]) => `<a role="tab" href="#/practice/${k}" aria-selected="${k === lang}" class="${k === lang ? 'on' : ''}">${v}</a>`).join('')}</div>
    <div class="play-host"></div>
  </div>`);
  const ed = createEditor({ lang, code: PLAY[lang], mode: 'playground', storageKey: `codeseekho:play:${lang}`,
    html: lang === 'css' ? '<div class="card">Styled with CSS</div>' : '' });
  $('.play-host', el).append(ed.el);
  if (lang === 'sql') {
    const tables = h(`<details class="tables" open><summary>${icon('database')}${getLang() === 'hi' ? 'Is database ki tables' : 'Tables in this database'}</summary>
      <div class="table-chips">${Object.entries(TABLES).map(([n, cols]) => `<button type="button" class="chip" data-t="${n}"><b>${n}</b><small>${cols}</small></button>`).join('')}</div></details>`);
    $$('.chip', tables).forEach((b) => b.addEventListener('click', () => { ed.setCode(`SELECT * FROM ${b.dataset.t};`); ed.run(); }));
    $('.play-host', el).prepend(tables);
  }
  setChatContext({ course: names[lang], lesson: 'Practice' });
  return { el, title: `${t('practice')} · ${CONFIG.siteName}`, tab: 'practice' };
}

function heatmap() {
  const days = new Set(store.get().days);
  const cells = [];
  const d = new Date();
  const dow = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - dow - 7 * 11);
  for (let i = 0; i < 7 * 11 + dow + 1; i += 1) {
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    cells.push(`<i class="${days.has(k) ? 'on' : ''}" title="${k}"></i>`);
    d.setDate(d.getDate() + 1);
  }
  return `<div class="heat" aria-label="Days you learned in the last 12 weeks">${cells.join('')}</div>`;
}

function viewProgress() {
  const s = store.get();
  const lv = store.level();
  const st = store.streak();
  const totalLessons = COURSES.reduce((n, c) => n + c.lessons.length, 0);
  const doneCount = Object.keys(s.done).length;
  const lessonsPct = totalLessons ? doneCount / totalLessons : 0;
  const el = h(`<div class="progress-page">
    <header class="page-head"><h1>${t('progress')}</h1></header>
    <section class="rings-card">
      ${activityRings(lv.pct, lessonsPct, Math.min(st / 7, 1))}
      <div class="rings-legend">
        <p class="lv">${t('level')} ${lv.n} · ${esc(tr(lv))}</p>
        <p><i class="k1"></i><b>${s.xp}${lv.next ? ` / ${lv.next}` : ''} XP</b><span>${getLang() === 'hi' ? 'agle level tak' : 'to next level'}</span></p>
        <p><i class="k2"></i><b>${doneCount} / ${totalLessons}</b><span>${getLang() === 'hi' ? 'lessons poore' : 'lessons done'}</span></p>
        <p><i class="k3"></i><b>${st} / 7</b><span>${getLang() === 'hi' ? 'din ki streak (hafta)' : 'day streak this week'}</span></p>
      </div>
    </section>
    <section class="streak-card">
      <div class="streak-head"><span class="flame ${st ? 'lit' : ''}">${icon('flame')}</span><b>${st}</b><span>${t('streak')}</span></div>
      ${heatmap()}
      <p class="muted">${getLang() === 'hi' ? 'Roz thoda sa padho, streak badhti rahegi.' : 'Learn a little every day to keep your streak going.'}</p>
    </section>
    <section><h2>${getLang() === 'hi' ? 'Courses' : 'Courses'}</h2><div class="track-list">${COURSES.map(trackRow).join('')}</div></section>
    <section><h2>${t('badges')}</h2><div class="badges">${store.BADGES.map((b) => `<div class="badge ${s.badges[b.id] ? 'got' : ''}">
      <span class="badge-ico">${icon(s.badges[b.id] ? b.icon : 'lock')}</span><b>${esc(tr(b))}</b><small>${esc(tr(b.d))}</small></div>`).join('')}</div></section>
    <section class="danger-zone"><button type="button" class="btn ghost small reset-all">${icon('trash')}<span>${getLang() === 'hi' ? 'Saara progress mitao' : 'Reset all progress'}</span></button></section>
  </div>`);
  // Two taps instead of a browser popup: the first tap asks, the second one resets.
  const resetBtn = $('.reset-all', el);
  let armed = false;
  resetBtn.addEventListener('click', () => {
    if (!armed) {
      armed = true;
      resetBtn.classList.add('armed');
      $('span', resetBtn).textContent = getLang() === 'hi' ? 'Pakka? Dobara dabao, saara XP aur badges mit jayenge' : 'Sure? Tap again to delete all XP and badges';
      setTimeout(() => { armed = false; resetBtn.classList.remove('armed'); $('span', resetBtn).textContent = getLang() === 'hi' ? 'Saara progress mitao' : 'Reset all progress'; }, 5000);
      return;
    }
    store.resetAll();
    route();
  });
  return { el, title: `${t('progress')} · ${CONFIG.siteName}`, tab: 'progress' };
}

function viewMissing() {
  const el = h(`<div class="empty-page"><h1>${getLang() === 'hi' ? 'Ye page nahi mila' : 'This page doesn’t exist'}</h1>
    <p>${getLang() === 'hi' ? 'Link galat ho sakta hai. Courses se shuru karo.' : 'The link may be wrong. Pick a course to continue.'}</p>
    <a class="btn primary" href="#/learn">${t('learn')}</a></div>`);
  return { el, title: CONFIG.siteName, tab: '' };
}

// ---------- router
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'c' && parts[2]) parts[2] = store.newKey(`${parts[1]}/${parts[2]}`).split('/')[1];
  let v;
  setChatContext({});
  if (!parts.length) v = viewHome();
  else if (parts[0] === 'learn') v = viewLearn();
  else if (parts[0] === 'practice') v = viewPractice(parts[1]);
  else if (parts[0] === 'progress') v = viewProgress();
  else if (parts[0] === 'c' && getCourse(parts[1])) {
    const c = getCourse(parts[1]);
    const l = parts[2] && findLesson(c.id, parts[2]);
    v = l ? viewLesson(c, l) : parts[2] ? viewMissing() : viewCourse(c);
  } else v = viewMissing();
  v.el.classList.add('page-in');
  main.replaceChildren(v.el);
  document.title = v.title;
  $$('[data-tab]').forEach((a) => a.classList.toggle('on', a.dataset.tab === v.tab));
  $$('[data-tab]').forEach((a) => (a.dataset.tab === v.tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}

// ---------- boot
applyTheme(theme);
setLang(getLang());
shell();
$('#themeBtn').addEventListener('click', () => {
  theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(THEME_KEY, theme); } catch { /* ignore */ }
  applyTheme(theme);
});
$('#langBtn').addEventListener('click', () => setLang(getLang() === 'hi' ? 'en' : 'hi'));
onLang(() => { shell(); route(); const f = $('#chatFab span'); if (f) f.textContent = t('askDoubt'); });
window.addEventListener('hashchange', route);
mountChat();
route();
