// Quick-check questions inside lessons: one right answer (MCQ), several right answers (MSQ),
// or a typed answer (NAT), the same three kinds of question as IITM-style quizzes.
//
// { quiz: [
//   { q: {en, hi}, code?: '...', lang?: 'python', options: ['A', 'B', ...], answer: 1, why: {en, hi} },      MCQ
//   { q: {en, hi}, options: [...], answer: [0, 2], why: {en, hi} },                                         MSQ
//   { q: {en, hi}, answer: '15', why: {en, hi} },                                                           NAT
// ] }
// An option can be a plain string (code, numbers) or {en, hi}.
import { highlight } from './highlight.js';
import { icon } from './icons.js';
import { t, tr } from './i18n.js';
import { md } from './md.js';
import * as store from './store.js';
import { $, $$, h, esc } from './ui.js';
import { celebrate } from './editor.js';

const LETTERS = 'ABCDEFGH';
const optText = (o) => (typeof o === 'string' ? o : tr(o));
const normAns = (s) => String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/^["']|["']$/g, '');

function sameAnswer(given, want) {
  const a = normAns(given);
  const wants = (Array.isArray(want) ? want : [want]).map(normAns);
  if (wants.includes(a)) return true;
  const x = Number(a);
  return a !== '' && !Number.isNaN(x) && wants.some((w) => w !== '' && !Number.isNaN(Number(w)) && Math.abs(Number(w) - x) < 1e-9);
}

export function renderQuiz(items, lesson, ctx) {
  const lang = lesson.course.runner;
  const wrap = h(`<section class="quiz"><h3>${icon('list-check')}${t('quickCheck')}</h3><ol class="q-list"></ol></section>`);
  const list = $('.q-list', wrap);
  items.forEach((q) => {
    ctx.q += 1;
    const key = `${lesson.key}~q${ctx.q}`;
    const kind = q.options === undefined ? 'nat' : Array.isArray(q.answer) ? 'msq' : 'mcq';
    const li = h(`<li class="q" data-kind="${kind}">
      <div class="q-text prose">${md(tr(q.q))}</div>
      ${q.code ? `<pre class="q-code"><code>${highlight(q.code, q.lang || lang)}</code></pre>` : ''}
      ${kind === 'msq' ? `<p class="q-note">${t('qPick')}</p>` : ''}
      <div class="q-opts"></div>
      <div class="q-foot"><span class="q-msg" role="status"></span></div>
      <div class="q-why prose" hidden>${q.why ? md(tr(q.why)) : ''}</div>
    </li>`);
    const opts = $('.q-opts', li);
    const msg = $('.q-msg', li);
    const why = $('.q-why', li);
    const foot = $('.q-foot', li);
    let solved = !!store.get().quiz?.[key];

    const win = (anchor) => {
      li.classList.add('right');
      li.classList.remove('wrong');
      msg.textContent = t('qRight');
      if (q.why) why.hidden = false;
      const gain = store.answerQuiz(key);
      if (gain.xp) celebrate(gain.badges, gain.xp, anchor);
      solved = true;
    };
    const miss = () => {
      li.classList.add('wrong');
      msg.textContent = t('qWrong');
      if (!$('.q-show', foot)) {
        const show = h(`<button type="button" class="q-show">${icon('eye')}<span>${t('qShow')}</span></button>`);
        show.addEventListener('click', () => {
          reveal();
          show.remove();
        });
        foot.append(show);
      }
    };
    const reveal = () => {
      if (kind === 'nat') {
        msg.textContent = `${t('solution')}: ${Array.isArray(q.answer) ? q.answer[0] : q.answer}`;
      } else {
        const right = Array.isArray(q.answer) ? q.answer : [q.answer];
        $$('.q-opt', opts).forEach((b, i) => b.classList.toggle('is-answer', right.includes(i)));
        msg.textContent = '';
      }
      if (q.why) why.hidden = false;
    };

    if (kind === 'nat') {
      const row = h(`<form class="q-nat"><input type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="${t('qType')}" aria-label="${t('qType')}">
        <button type="submit" class="btn primary">${t('qCheck')}</button></form>`);
      row.addEventListener('submit', (e) => {
        e.preventDefault();
        if (sameAnswer($('input', row).value, q.answer)) win($('button', row));
        else miss();
      });
      opts.append(row);
    } else {
      // If any option is code, show every option as code, so they line up and read the same way.
      const codey = q.options.some((o) => typeof o === 'string' && /[()[\]{}=<>"'%_;.]|^\s*-?\d/.test(o));
      q.options.forEach((o, i) => {
        const b = h(`<button type="button" class="q-opt" aria-pressed="false"><span class="q-letter">${LETTERS[i]}</span><span class="q-otext"></span></button>`);
        const text = optText(o);
        $('.q-otext', b).innerHTML = text.includes('`') ? esc(text).replace(/`([^`]+)`/g, '<code>$1</code>') : codey && typeof o === 'string' ? `<code>${esc(text)}</code>` : esc(text);
        b.addEventListener('click', () => {
          if (kind === 'mcq') {
            $$('.q-opt', opts).forEach((x) => x.classList.remove('picked', 'bad'));
            b.classList.add('picked');
            if (i === q.answer) win(b);
            else {
              b.classList.add('bad');
              miss();
            }
          } else {
            const on = b.getAttribute('aria-pressed') !== 'true';
            b.setAttribute('aria-pressed', String(on));
            b.classList.toggle('picked', on);
          }
        });
        opts.append(b);
      });
      if (kind === 'msq') {
        const check = h(`<button type="button" class="btn primary q-check">${t('qCheck')}</button>`);
        check.addEventListener('click', () => {
          const picked = $$('.q-opt', opts).map((b, i) => (b.classList.contains('picked') ? i : -1)).filter((i) => i >= 0);
          const want = [...q.answer].sort();
          if (picked.length === want.length && picked.every((v, i) => v === want[i])) win(check);
          else miss();
        });
        foot.prepend(check);
      }
    }
    if (solved) li.classList.add('was-solved');
    list.append(li);
  });
  return wrap;
}
