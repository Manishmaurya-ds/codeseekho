// The home page "bento" grid: six tiles, each a tiny live demo of something the site really does.
import { COURSES } from './courses/index.js';
import { highlight } from './highlight.js';
import { icon } from './icons.js';
import { esc, reducedMotion } from './ui.js';

// Apple-Watch style rings. --len lets CSS animate each ring from empty to its value.
export function activityRings(a, b, c, cls = '') {
  const ring = (r, p, k) => {
    const len = 2 * Math.PI * r;
    return `<circle class="rt ${k}" cx="80" cy="80" r="${r}"/><circle class="rf ${k}" style="--len:${len.toFixed(1)}" cx="80" cy="80" r="${r}" stroke-dasharray="${len.toFixed(1)}" stroke-dashoffset="${(len * (1 - Math.max(p, 0.001))).toFixed(1)}" transform="rotate(-90 80 80)"/>`;
  };
  return `<svg class="rings ${cls}" viewBox="0 0 160 160" role="img" aria-label="Progress rings">${ring(68, a, 'k1')}${ring(50, b, 'k2')}${ring(32, c, 'k3')}</svg>`;
}

// The same square spiral that `for i in range(60): t.forward(i * 3); t.right(91)` draws.
function spiral(n = 60, step = 3, turn = 91) {
  let x = 0;
  let y = 0;
  let a = 0;
  const pts = [[0, 0]];
  for (let i = 0; i < n; i += 1) {
    x += Math.cos((a * Math.PI) / 180) * i * step;
    y += Math.sin((a * Math.PI) / 180) * i * step;
    pts.push([x, y]);
    a += turn;
  }
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 6;
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const d = `M${pts.map(([px, py]) => `${(px - minX + pad).toFixed(1)} ${(py - minY + pad).toFixed(1)}`).join('L')}`;
  return { d, w: Math.max(...xs) - minX + pad * 2, h: Math.max(...ys) - minY + pad * 2 };
}

const TURTLE_CODE = 'for i in range(60):\n    t.forward(i * 3)\n    t.right(91)';
const SQL_CODE = 'SELECT name, marks\nFROM students\nORDER BY marks DESC\nLIMIT 3;';
// Real rows from the practice database (js/runners/sql-seed.js).
const SQL_ROWS = [['Ananya Iyer', 95], ['Diya Patel', 92], ['Priya Maurya', 91]];

export function bento(hi) {
  const total = COURSES.reduce((n, c) => n + c.lessons.length, 0);
  const sp = spiral();
  return `<div class="bento">
    <article class="tile t-count">
      <p class="big-num"><span class="grad">${total}</span></p>
      <p class="tile-text"><b>${hi ? 'Lessons, aur sab free.' : 'Lessons, all free.'}</b> ${hi
    ? 'Pehle <code>print()</code> se lekar dynamic programming tak, har lesson mein chalne wala code.'
    : 'From your first <code>print()</code> to dynamic programming, with code you can run in every lesson.'}</p>
      <ul class="mini-courses">${COURSES.map((c) => `<li style="--c:${c.color}"><i></i>${esc(c.name)}<b>${c.lessons.length}</b></li>`).join('')}</ul>
    </article>

    <article class="tile dark t-turtle">
      <svg class="turtle-art" viewBox="0 0 ${sp.w.toFixed(0)} ${sp.h.toFixed(0)}" aria-hidden="true">
        <defs><linearGradient id="tgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0894FF"/><stop offset=".4" stop-color="#C959DD"/><stop offset=".75" stop-color="#FF2E54"/><stop offset="1" stop-color="#FF9004"/></linearGradient></defs>
        <path d="${sp.d}" pathLength="1"/>
      </svg>
      <pre class="tile-code">${highlight(TURTLE_CODE, 'python')}</pre>
      <p class="tile-text"><b>${hi ? 'Python se drawing.' : 'Draw with Python.'}</b> ${hi ? 'Turtle graphics se teen line ka loop ek design ban jaata hai.' : 'With turtle graphics, a three-line loop becomes a picture.'}</p>
    </article>

    <article class="tile t-sql">
      <p class="tile-text"><b>${hi ? 'Data se sawaal poocho.' : 'Ask questions of data.'}</b> ${hi ? 'Asli SQL, ek practice database par.' : 'Real SQL on a practice database.'}</p>
      <div class="mini-sql">
        <pre>${highlight(SQL_CODE, 'sql')}</pre>
        <table><thead><tr><th>name</th><th>marks</th></tr></thead>
        <tbody>${SQL_ROWS.map(([n, m], i) => `<tr style="--i:${i}"><td>${n}</td><td>${m}</td></tr>`).join('')}</tbody></table>
      </div>
    </article>

    <article class="tile t-lang" data-l="en">
      <div class="lang-demo" aria-hidden="true">
        <span class="lang-btn demo"><span data-l="en">EN</span><span data-l="hi">HI</span></span>
        <p class="swap"><span data-l="en">Learn to code</span><span data-l="hi">Coding seekho</span></p>
      </div>
      <p class="tile-text"><b>${hi ? 'English ya Hinglish.' : 'English or Hinglish.'}</b> ${hi ? 'Ek tap mein koi bhi lesson apni bhasha mein padho.' : 'Switch any lesson with one tap.'}</p>
    </article>

    <article class="tile dark t-rewards">
      <div class="reward-art">${activityRings(0.72, 0.48, 0.86, 'mini')}
        <span class="mini-badges" aria-hidden="true"><i>${icon('player-play')}</i><i>${icon('target')}</i><i>${icon('flame')}</i></span></div>
      <p class="tile-text"><b>${hi ? 'XP, streak aur badges.' : 'Earn XP, streaks and badges.'}</b> ${hi ? 'Har lesson aur exercise se aapke rings aage badhte hain.' : 'Every lesson and exercise you finish moves your rings forward.'}</p>
    </article>

    <article class="tile t-phone">
      <div class="phone" aria-hidden="true"><span class="island"></span><i></i><i></i><i></i><i></i><i></i><span class="phone-run">${icon('player-play')}Run</span></div>
      <p class="tile-text"><b>${hi ? 'Phone par chalta hai.' : 'Runs on your phone.'}</b> ${hi ? 'Code browser ke andar chalta hai. Na install, na laptop.' : 'Code runs inside the browser. Nothing to install, no laptop needed.'}</p>
    </article>
  </div>`;
}

// Play each tile's little demo once, when it scrolls into view. The language tile flips while on screen.
export function wireBento(root) {
  const tiles = [...root.querySelectorAll('.tile')];
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    tiles.forEach((t) => t.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.35 });
  tiles.forEach((t) => io.observe(t));
  const lang = root.querySelector('.t-lang');
  if (lang) {
    const timer = setInterval(() => {
      if (!lang.isConnected) { clearInterval(timer); return; }
      if (lang.classList.contains('in')) lang.dataset.l = lang.dataset.l === 'en' ? 'hi' : 'en';
    }, 2600);
  }
}
