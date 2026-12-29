// Animates the moves recorded by our Python turtle module as an SVG drawing. Programs with keys, clicks or timers stay
// alive: the stage sends the events to Python and draws what comes back.
import { reducedMotion, h, $ } from '../ui.js';
import { icon } from '../icons.js';
import { getLang } from '../i18n.js';
import { callPython, currentRun } from './python.js';

const NS = 'http://www.w3.org/2000/svg';
const say = (en, hi) => (getLang() === 'hi' ? hi : en);
const el = (name, attrs = {}) => {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
};
const ARROW = [[0, 9], [6, -6], [0, -3], [-6, -6]]; // our own pointer for the shape "classic"
const SHAPES = {
  classic: ARROW,
  arrow: [[-10, 0], [10, 0], [0, 10]],
  square: [[10, -10], [10, 10], [-10, 10], [-10, -10]],
  triangle: [[10, -5.77], [0, 11.55], [-10, -5.77]],
  circle: Array.from({ length: 24 }, (_, i) => [10 * Math.cos((i * Math.PI) / 12), 10 * Math.sin((i * Math.PI) / 12)]),
  turtle: [[0, 16], [-2, 14], [-1, 10], [-4, 7], [-7, 9], [-9, 8], [-6, 5], [-7, 1], [-5, -3], [-8, -6], [-6, -8], [-4, -5], [0, -7], [4, -5], [6, -8], [8, -6], [5, -3], [7, 1], [6, 5], [9, 8], [7, 9], [4, 7], [1, 10], [2, 14]],
  blank: [],
};
// Shape points look "up" along the heading: forward is +x on the stage, y goes down.
const path = (pts, w = 1, l = 1) => (pts.length < 2 ? '' : `M${pts.map(([x, y]) => `${+(y * l).toFixed(2)} ${+(x * w).toFixed(2)}`).join('L')}Z`);
const KEYS = { ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right', ' ': 'space', Enter: 'Return', Escape: 'Escape', Tab: 'Tab', Backspace: 'BackSpace' };
const ICONS = { Up: 'arrow-up', Down: 'arrow-down', Left: 'arrow-left', Right: 'arrow-right' };

export function renderTurtle(host, data, app = null, out = null) {
  const { ops, w, h: tall } = data;
  const wrap = h('<div class="turtle-box"><div class="turtle-stage"></div></div>');
  const stage = $('.turtle-stage', wrap);
  const world = data.world; // setworldcoordinates
  const svg = el('svg', { viewBox: world ? `${world[0]} ${-world[3]} ${world[2] - world[0]} ${world[3] - world[1]}` : `${-w / 2} ${-tall / 2} ${w} ${tall}`, role: 'img', 'aria-label': 'Turtle drawing' });
  if (world) { svg.setAttribute('preserveAspectRatio', 'none'); svg.style.aspectRatio = `${w} / ${tall}`; }
  const layer = el('g');
  const cursors = el('g');
  svg.append(layer, cursors);
  stage.append(svg);
  host.append(wrap);

  let turtles = {};
  let fills = {};
  const thin = world ? { 'vector-effect': 'non-scaling-stroke' } : {};
  const cursorFor = (id) => {
    if (!turtles[id]) {
      const g = el('g', { class: 'turtle-cursor' });
      const p = el('path', { 'stroke-width': 1 });
      g.append(p);
      cursors.append(g);
      turtles[id] = { g, p, x: 0, y: 0, hd: 0, tilt: 0, pen: 'black', fill: 'black', visible: true, pts: ARROW, own: false, w: 1, l: 1 };
    }
    return turtles[id];
  };
  const look = (t) => {
    t.p.setAttribute('d', path(t.pts, t.w, t.l));
    t.p.setAttribute('fill', t.own || t.fill !== 'black' ? t.fill : '#1E2A78');
    t.p.setAttribute('stroke', t.own ? t.pen : '#fff');
  };
  const place = (t) => {
    t.g.setAttribute('transform', `translate(${t.x} ${-t.y}) rotate(${-(t.hd + t.tilt)})`);
    t.g.style.display = t.visible ? '' : 'none';
  };
  const put = (n, id, into = layer) => { n.dataset.t = id; into.append(n); return n; };
  const ground = (c) => { svg.style.background = c; };
  ground(ops.some((o) => o[0] === 'bg') ? 'white' : data.bg);

  const apply = (op) => {
    const [kind, id] = op;
    if (kind === 'bg') { ground(op[1]); return; }
    if (kind === 'frame' || kind === 'sleep') return;
    const t = cursorFor(id);
    switch (kind) {
      case 'new': t.visible = op[3] !== false; t.pts = SHAPES[op[2]] || t.pts; t.own = op[2] !== 'classic'; look(t); break;
      case 'line':
        put(el('line', { x1: op[2], y1: -op[3], x2: op[4], y2: -op[5], stroke: op[6], 'stroke-width': op[7], 'stroke-linecap': 'round', ...thin }), id);
        t.x = op[4]; t.y = op[5];
        break;
      case 'move': t.x = op[2]; t.y = op[3]; break;
      case 'turn': t.hd = op[2]; return void place(t);
      case 'color': t.pen = op[2]; t.fill = op[3]; look(t); break;
      case 'bfill': (fills[id] ||= []).push(put(el('g'), id)); break;
      case 'fill': {
        const g = (fills[id] || []).pop() || layer;
        const poly = el('polygon', { points: op[2].map(([x, y]) => `${x},${-y}`).join(' '), fill: op[3] });
        poly.dataset.t = id;
        g.prepend(poly);
        break;
      }
      case 'dot': put(el('circle', { cx: op[2], cy: -op[3], r: op[4] / 2, fill: op[5] }), id); break;
      case 'text': {
        const anchor = { left: 'start', center: 'middle', right: 'end' }[op[6]] || 'start';
        const tx = el('text', { x: op[2], y: -op[3], fill: op[5], 'text-anchor': anchor, 'font-size': (op[7] || 8) * 1.35, 'font-family': /mono|courier|consol/i.test(op[9] || '') ? 'monospace' : /times|serif|georgia/i.test(op[9] || '') ? 'Georgia, serif' : 'Fira Sans, sans-serif' });
        if (String(op[8]).includes('bold')) tx.setAttribute('font-weight', '700');
        if (String(op[8]).includes('italic')) tx.setAttribute('font-style', 'italic');
        tx.textContent = op[4];
        put(tx, id);
        break;
      }
      case 'stamp': {
        const s = put(el('path', { d: op[7] ? path(op[7], op[8], op[9]) : path(ARROW), fill: op[5], stroke: op[6] || 'none', 'stroke-width': op[10] || 1, transform: `translate(${op[2]} ${-op[3]}) rotate(${-op[4]})` }), id);
        s.dataset.stamp = op[11];
        break;
      }
      case 'unstamp': layer.querySelector(`[data-stamp="${op[2]}"]`)?.remove(); break;
      case 'shape': t.pts = SHAPES[op[2]] || op[3] || ARROW; t.own = op[2] !== 'classic'; look(t); break;
      case 'size': t.w = op[2]; t.l = op[3]; look(t); break;
      case 'tilt': t.tilt = op[2]; break;
      case 'vis': t.visible = op[2]; break;
      case 'clear': layer.querySelectorAll(`[data-t="${id}"]`).forEach((n) => n.remove()); fills[id] = []; break;
      default: break;
    }
    place(t);
  };

  const film = ops.some((o) => o[0] === 'frame' || o[0] === 'sleep');
  let show = 0; // number of the running playback
  const restart = () => { show += 1; layer.replaceChildren(); cursors.replaceChildren(); turtles = {}; fills = {}; ground('white'); if (!ops.some((o) => o[0] === 'bg')) ground(data.bg); return show; };

  /** Draws quickly: the whole picture takes at most about 2.5 seconds, however many moves it has. */
  function quick() {
    const me = restart();
    if (reducedMotion()) { ops.forEach(apply); return Promise.resolve(); }
    const perFrame = Math.max(1, Math.ceil(ops.length / 150));
    let i = 0;
    return new Promise((resolve) => {
      const step = () => {
        if (me !== show) { resolve(); return; }
        for (let k = 0; k < perFrame && i < ops.length; k += 1, i += 1) apply(ops[i]);
        if (i < ops.length) requestAnimationFrame(step); else resolve();
      };
      requestAnimationFrame(step);
    });
  }
  /** One move after the other, so that one can follow the turtle. */
  async function slow() {
    const me = restart();
    const moves = ops.filter((o) => /line|move|turn|dot|text|stamp|fill/.test(o[0])).length;
    const wait = Math.max(12, Math.min(260, 24000 / Math.max(moves, 1)));
    for (const op of ops) {
      if (me !== show || !svg.isConnected) return;
      apply(op);
      if (/^(line|move|turn|dot|text|stamp|fill)$/.test(op[0])) await new Promise((ok) => { setTimeout(ok, op[0] === 'turn' ? wait / 2 : wait); });
    }
  }
  /** A program with pauses or update(): picture after picture. */
  async function play() {
    const me = restart();
    let next = performance.now();
    for (const op of ops) {
      if (me !== show || !svg.isConnected) return;
      apply(op);
      if (op[0] === 'frame' || op[0] === 'sleep') {
        next = Math.max(next, performance.now() - 40) + (op[0] === 'sleep' ? op[1] * 1000 : 16);
        const ms = next - performance.now();
        if (ms > 1) await new Promise((ok) => { setTimeout(ok, ms); });
      }
    }
  }

  if (app) return live();
  const bar = h(`<div class="turtle-bar"><button type="button" class="t-again">${icon('refresh')}${say('Again', 'Phir se')}</button><button type="button" class="t-slow">${icon('player-play')}${say('Slowly', 'Dheere')}</button></div>`);
  if (ops.length > 3) wrap.append(bar);
  $('.t-again', bar).onclick = () => (film ? play() : quick());
  $('.t-slow', bar).onclick = slow;
  if (film) { bar.querySelector('.t-slow').remove(); play(); return Promise.resolve(); }
  return quick();

  /** Keys, clicks and timers go to the program in the worker; its answer is drawn. */
  function live() {
    ops.forEach(apply);
    const mine = currentRun();
    let events = [];
    let last = performance.now();
    const order = ['Left', 'Up', 'Down', 'Right'];
    const pads = app.keys.filter((k) => k && (k in ICONS || k.length === 1 || /^(space|Return)$/.test(k))).sort((a, b) => ((order.indexOf(a) + 5) % 5) - ((order.indexOf(b) + 5) % 5));
    const has = (k) => app.keys.includes(k) || app.keys.includes('');
    const pad = h(`<div class="turtle-keys">${pads.map((k) => `<button type="button" data-k="${k === '"' ? '&quot;' : k}" class="${k in ICONS ? `k-${k.toLowerCase()}` : 'k-other'}" aria-label="${k === '"' ? '&quot;' : k}">${k in ICONS ? icon(ICONS[k]) : k === 'space' ? say('Space', 'Space') : k === 'Return' ? 'Enter' : k.replace('<', '&lt;')}</button>`).join('')}</div>`);
    if (pads.length) wrap.append(pad);
    const note = h('<p class="turtle-note"></p>');
    note.textContent = app.keys.length ? say('The program is running. Click the picture, then use the keys, or press the buttons.', 'Program chal raha hai. Picture par click karo, phir keys, ya buttons dabao.') : app.mouse ? say('The program is running. Click or drag in the picture.', 'Program chal raha hai. Picture mein click ya drag karo.') : '';
    if (note.textContent) wrap.append(note);
    svg.tabIndex = 0;
    svg.classList.add('is-live');
    svg.addEventListener('keydown', (e) => { const k = KEYS[e.key] || e.key; if (has(k)) { e.preventDefault(); if (!e.repeat || app.keys.length) events.push(['keydown', k]); } });
    svg.addEventListener('keyup', (e) => { const k = KEYS[e.key] || e.key; if (has(k)) { e.preventDefault(); events.push(['keyup', k]); } });
    let held = 0;
    pad.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      e.preventDefault();
      events.push(['keydown', b.dataset.k]);
      clearInterval(held);
      held = setInterval(() => events.push(['keydown', b.dataset.k]), 120);
      const up = () => { clearInterval(held); events.push(['keyup', b.dataset.k]); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
      addEventListener('pointerup', up);
      addEventListener('pointercancel', up);
    });
    const at = (e) => { const m = svg.getScreenCTM().inverse(); const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return [+p.x.toFixed(1), +(-p.y).toFixed(1)]; };
    if (app.mouse) {
      svg.style.touchAction = 'none';
      svg.addEventListener('pointerdown', (e) => { svg.setPointerCapture(e.pointerId); events.push(['press', ...at(e)]); });
      svg.addEventListener('pointermove', (e) => { if (e.buttons) { const p = ['drag', ...at(e)]; if (events.at(-1)?.[0] === 'drag') events[events.length - 1] = p; else events.push(p); } });
      svg.addEventListener('pointerup', (e) => events.push(['release', ...at(e)]));
    }
    const end = (text) => { clearInterval(held); svg.classList.remove('is-live'); pad.remove(); note.textContent = text; if (!note.isConnected && text) wrap.append(note); };
    const loop = async () => {
      if (!svg.isConnected) return;
      if (mine !== currentRun()) { end(say('Another program has started. Press Run to start this one again.', 'Doosra program shuru ho gaya. Ise phir chalane ke liye Run dabao.')); return; }
      const now = performance.now();
      const ms = Math.min(100, now - last);
      last = now;
      if (document.hidden) { setTimeout(loop, 300); return; }
      const sent = events;
      events = [];
      const r = await callPython('turtle', '_tick', { ms, events: sent }, out);
      if (!r || !r.ops) { end(''); return; }
      ground(r.bg);
      r.ops.forEach(apply);
      if (r.error) { out?.write(r.error, 'err'); end(''); return; }
      if (r.live) setTimeout(loop, Math.max(0, 33 - (performance.now() - now)));
      else end(say('The program has ended.', 'Program khatam.'));
    };
    loop();
    if (app.keys.length) svg.focus({ preventScroll: true });
    return Promise.resolve();
  }
}
