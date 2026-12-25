// A QR code without any library. Copy this file into your own project if you like.
//   qr('https://example.com')              gives rows of true and false (true = dark square)
//   qrSvg('https://example.com', '#123')   gives finished SVG text for the page or a PDF
// Up to 213 letters, digits and signs. Error correction level M: the code still works when 15 % are dirty.
function qr(text) {
  const data = [...new TextEncoder().encode(text)];
  // per size: error bytes per block, blocks, data bytes per block, blocks with one more byte
  const SIZES = [[10, 1, 16, 0], [16, 1, 28, 0], [26, 1, 44, 0], [18, 2, 32, 0], [24, 2, 43, 0], [16, 4, 27, 0], [18, 4, 31, 0], [22, 2, 38, 2], [22, 3, 36, 2], [26, 4, 43, 1]];
  const room = ([, a, n, b]) => a * n + b * (n + 1);
  const v = SIZES.findIndex((s, i) => data.length + (i < 9 ? 2 : 3) <= room(s)) + 1;
  if (!v) throw new Error('The text is too long for this QR code');
  const [ecc, a, n, b] = SIZES[v - 1];
  const size = 17 + 4 * v;

  // 1. the text as bits, filled up to the full length
  let bits = '0100' + data.length.toString(2).padStart(v < 10 ? 8 : 16, '0') + data.map((x) => x.toString(2).padStart(8, '0')).join('') + '0000';
  bits = bits.slice(0, room(SIZES[v - 1]) * 8);
  bits += '0'.repeat((8 - bits.length % 8) % 8);
  const bytes = bits.match(/.{8}/g).map((x) => parseInt(x, 2));
  for (let i = 0; bytes.length < room(SIZES[v - 1]); i++) bytes.push(i % 2 ? 17 : 236);

  // 2. error correction (Reed-Solomon)
  const exp = [], log = [];
  for (let i = 0, x = 1; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x > 255) x ^= 285; }
  const mul = (x, y) => (x && y ? exp[(log[x] + log[y]) % 255] : 0);
  let gen = [1];
  for (let i = 0; i < ecc; i++) { const g = [...gen, 0]; gen.forEach((c, j) => { g[j + 1] ^= mul(c, exp[i]); }); gen = g; }
  const blocks = [];
  for (let i = 0, at = 0; i < a + b; i++) {
    const part = bytes.slice(at, at += n + (i >= a ? 1 : 0));
    const rest = [...part, ...Array(ecc).fill(0)];
    part.forEach((_, j) => { const f = rest[j]; if (f) gen.forEach((c, k) => { rest[j + k] ^= mul(c, f); }); });
    blocks.push([part, rest.slice(part.length)]);
  }
  const stream = [];
  for (let i = 0; i <= n; i++) for (const [d] of blocks) if (i < d.length) stream.push(d[i]);
  for (let i = 0; i < ecc; i++) for (const [, e] of blocks) stream.push(e[i]);

  // 3. the fixed parts: three big corners, small squares, dotted lines
  const grid = Array.from({ length: size }, () => Array(size).fill(null));
  const put = (r, c, dark) => { if (r >= 0 && c >= 0 && r < size && c < size) grid[r][c] = dark; };
  for (const [r, c] of [[3, 3], [3, size - 4], [size - 4, 3]]) for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const d = Math.max(Math.abs(i), Math.abs(j)); put(r + i, c + j, d !== 2 && d !== 4); }
  const spots = v < 2 ? [] : v < 7 ? [6, size - 7] : [6, (size - 1) / 2, size - 7];
  for (const r of spots) for (const c of spots) if (grid[r][c] === null) for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) put(r + i, c + j, Math.max(Math.abs(i), Math.abs(j)) !== 1);
  for (let i = 8; i < size - 8; i++) { grid[6][i] ??= i % 2 === 0; grid[i][6] ??= i % 2 === 0; }
  const remainder = (value, poly, length) => { let x = value << length; for (let i = 31; i >= length; i--) if (x >>> i & 1) x ^= poly << (i - length); return value << length | x; };
  if (v > 6) { const info = remainder(v, 0x1f25, 12); for (let i = 0; i < 18; i++) { const on = (info >> i & 1) === 1, r = Math.floor(i / 3), c = size - 11 + i % 3; put(r, c, on); put(c, r, on); } }
  const format = (m, g) => {
    const f = remainder(m, 0x537, 10) ^ 0x5412; // level M is 00
    for (let i = 0; i < 15; i++) {
      const on = (f >> i & 1) === 1;
      if (i < 6) g[i][8] = on; else if (i < 8) g[i + 1][8] = on; else g[size - 15 + i][8] = on;
      if (i < 8) g[8][size - 1 - i] = on; else if (i < 9) g[8][7] = on; else g[8][14 - i] = on;
    }
    g[size - 8][8] = true;
  };
  format(0, grid);

  // 4. the data runs in zigzag from the lower right corner
  const free = grid.map((row) => row.map((x) => x === null));
  const all = stream.map((x) => x.toString(2).padStart(8, '0')).join('');
  let k = 0;
  for (let c = size - 1, up = true; c > 0; c -= 2, up = !up) {
    if (c === 6) c = 5;
    for (let i = 0; i < size; i++) for (const cc of [c, c - 1]) { const r = up ? size - 1 - i : i; if (free[r][cc]) grid[r][cc] = all[k++] === '1'; }
  }

  // 5. eight masks: take the one with the calmest picture
  const MASKS = [(r, c) => (r + c) % 2, (r) => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2, (r, c) => r * c % 2 + r * c % 3, (r, c) => (r * c % 2 + r * c % 3) % 2, (r, c) => ((r + c) % 2 + r * c % 3) % 2];
  const penalty = (g) => {
    let p = 0;
    for (const lines of [g, g[0].map((_, c) => g.map((row) => row[c]))]) for (const line of lines) {
      const s = line.map((x) => (x ? 1 : 0)).join('');
      for (const run of s.match(/0{5,}|1{5,}/g) || []) p += run.length - 2;
      p += 40 * (s.split('10111010000').length + s.split('00001011101').length - 2);
    }
    for (let r = 1; r < size; r++) for (let c = 1; c < size; c++) if (g[r][c] === g[r - 1][c] && g[r][c] === g[r][c - 1] && g[r][c] === g[r - 1][c - 1]) p += 3;
    const dark = g.flat().filter(Boolean).length / size / size;
    return p + 10 * Math.floor(Math.abs(dark * 100 - 50) / 5);
  };
  let best = null;
  MASKS.forEach((mask, m) => {
    const g = grid.map((row, r) => row.map((x, c) => (free[r][c] && mask(r, c) === 0 ? !x : x)));
    format(m, g);
    const p = penalty(g);
    if (!best || p < best.p) best = { p, g };
  });
  return best.g;
}

/** The QR code as SVG text, with the white edge that scanners need. */
function qrSvg(text, colour = 'black', back = 'white') {
  const g = qr(text), s = g.length + 8;
  const d = g.map((row, r) => row.map((x, c) => (x ? `M${c + 4} ${r + 4}h1v1h-1z` : '')).join('')).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="${back}" d="M0 0h${s}v${s}H0z"/><path fill="${colour}" d="${d}"/></svg>`;
}
