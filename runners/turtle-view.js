// Animates the moves recorded by our Python turtle module as an SVG drawing.
import { reducedMotion } from '../ui.js';

const NS = 'http://www.w3.org/2000/svg';
const el = (name, attrs = {}) => {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
};

export function renderTurtle(host, data) {
  const { ops, bg, w, h } = data;
  const wrap = document.createElement('div');
  wrap.className = 'turtle-stage';
  const svg = el('svg', { viewBox: `${-w / 2} ${-h / 2} ${w} ${h}`, role: 'img', 'aria-label': 'Turtle drawing' });
  svg.style.background = bg;
  const layer = el('g');
  const cursors = el('g');
  svg.append(layer, cursors);
  wrap.append(svg);
  host.append(wrap);

  const turtles = {};
  const fills = {};
  const cursorFor = (id) => {
    if (!turtles[id]) {
      const g = el('g', { class: 'turtle-cursor' });
      g.append(el('path', { d: 'M 9 0 L -6 6 L -3 0 L -6 -6 Z', fill: '#1E2A78', stroke: '#fff', 'stroke-width': 1 }));
      cursors.append(g);
      turtles[id] = { g, x: 0, y: 0, hd: 0, pen: 'black', fill: 'black', visible: true };
    }
    return turtles[id];
  };
  const place = (t) => {
    t.g.setAttribute('transform', `translate(${t.x} ${-t.y}) rotate(${-t.hd})`);
    t.g.style.display = t.visible ? '' : 'none';
  };

  const apply = (op) => {
    const [kind, id] = op;
    if (kind === 'bg') { svg.style.background = op[1]; return; }
    const t = cursorFor(id);
    switch (kind) {
      case 'new': t.visible = op[3] !== false; break;
      case 'line':
        layer.append(el('line', { x1: op[2], y1: -op[3], x2: op[4], y2: -op[5], stroke: op[6], 'stroke-width': op[7], 'stroke-linecap': 'round' }));
        t.x = op[4]; t.y = op[5];
        break;
      case 'move': t.x = op[2]; t.y = op[3]; break;
      case 'turn': t.hd = op[2]; break;
      case 'color': t.pen = op[2]; t.fill = op[3]; break;
      case 'bfill': {
        const g = el('g');
        layer.append(g);
        (fills[id] ||= []).push(g);
        break;
      }
      case 'fill': {
        const g = (fills[id] || []).pop() || layer;
        const poly = el('polygon', { points: op[2].map(([x, y]) => `${x},${-y}`).join(' '), fill: op[3] });
        g.prepend(poly);
        break;
      }
      case 'dot':
        layer.append(el('circle', { cx: op[2], cy: -op[3], r: op[4] / 2, fill: op[5] }));
        break;
      case 'text': {
        const anchor = { left: 'start', center: 'middle', right: 'end' }[op[6]] || 'start';
        const tx = el('text', { x: op[2], y: -op[3], fill: op[5], 'text-anchor': anchor, 'font-size': (op[7] || 8) * 1.35, 'font-family': 'Fira Sans, sans-serif' });
        if (String(op[8]).includes('bold')) tx.setAttribute('font-weight', '700');
        tx.textContent = op[4];
        layer.append(tx);
        break;
      }
      case 'stamp':
        layer.append(el('path', { d: 'M 9 0 L -6 6 L -3 0 L -6 -6 Z', fill: op[5], transform: `translate(${op[2]} ${-op[3]}) rotate(${-op[4]})` }));
        break;
      case 'vis': t.visible = op[2]; break;
      case 'clear': layer.replaceChildren(); break;
      default: break;
    }
    place(t);
  };

  // Draw quickly: the whole picture takes at most ~2.5 seconds, however many moves it has.
  if (reducedMotion()) { ops.forEach(apply); return Promise.resolve(); }
  const perFrame = Math.max(1, Math.ceil(ops.length / 150));
  let i = 0;
  return new Promise((resolve) => {
    const step = () => {
      for (let k = 0; k < perFrame && i < ops.length; k += 1, i += 1) apply(ops[i]);
      if (i < ops.length) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });
}
