export default {
  id: 'js-mh-numbers',
  title: { en: 'Numbers and geometry for experts', hi: 'Experts ke liye numbers aur geometry' },
  blocks: [
    { exercise: { task: { en: `Write the function \`fibBig\`. The \`n\`-th Fibonacci number exactly, also for \`n = 300\`: BigInt and **fast doubling** (\`f(2k) = f(k) · (2f(k+1) − f(k))\`, \`f(2k+1) = f(k)² + f(k+1)²\`). As text.

- \`fibBig(10)\` → \`"55"\`
- \`fibBig(0)\` → \`"0"\``, hi: `Function \`fibBig\` likho. \`n\`-wa Fibonacci number exact, \`n = 300\` bhi: BigInt aur **fast doubling** (\`f(2k) = f(k) · (2f(k+1) − f(k))\`, \`f(2k+1) = f(k)² + f(k+1)²\`). Text mein.

- \`fibBig(10)\` → \`"55"\`
- \`fibBig(0)\` → \`"0"\`` }, starter: `function fibBig(n) {
  
}`, solution: `function fibBig(n) {
  const pair = (k) => {
    if (k === 0) return [0n, 1n];
    const [a, b] = pair(k >> 1);
    const c = a * (2n * b - a);
    const d = a * a + b * b;
    return k % 2 ? [d, c + d] : [c, d];
  };
  return String(pair(n)[0]);
}`, test: 'return jsx({"f":"fibBig","args":["10","0","100","300"]},["\\"55\\"","\\"0\\"","\\"354224848179261915075\\"","\\"222232244629420445529739893461909967206666939096499764990979600\\""]);' } },
    { exercise: { task: { en: `Write the function \`bigRoot\`. The whole-number root of a huge number (text → text), exactly: Newton with BigInt.

- \`bigRoot('144')\` → \`"12"\`
- \`bigRoot('100000000000000000000000000000000')\` → \`"10000000000000000"\``, hi: `Function \`bigRoot\` likho. Bahut bade number ka poora root (text → text), exact: BigInt se Newton.

- \`bigRoot('144')\` → \`"12"\`
- \`bigRoot('100000000000000000000000000000000')\` → \`"10000000000000000"\`` }, starter: `function bigRoot(text) {
  
}`, solution: `function bigRoot(text) {
  const n = BigInt(text);
  if (n < 2n) return text;
  let x = 1n << BigInt(Math.ceil(n.toString(2).length / 2));
  for (;;) {
    const y = (x + n / x) / 2n;
    if (y >= x) return String(x);
    x = y;
  }
}`, test: `return jsx({"f":"bigRoot","args":["'144'","'100000000000000000000000000000000'","'2'"]},["\\"12\\"","\\"10000000000000000\\"","\\"1\\""]);` } },
    { exercise: { task: { en: `Write the function \`modInverse\`. The number \`x\` with \`a · x ≡ 1 (mod m)\`, \`0 < x < m\`; none: null. The **extended Euclid**; encryption (RSA) needs it.

- \`modInverse(3, 11)\` → \`4\`
- \`modInverse(10, 17)\` → \`12\``, hi: `Function \`modInverse\` likho. Number \`x\` jahan \`a · x ≡ 1 (mod m)\`, \`0 < x < m\`; nahi: null. **Extended Euclid**; encryption (RSA) mein lagta hai.

- \`modInverse(3, 11)\` → \`4\`
- \`modInverse(10, 17)\` → \`12\`` }, starter: `function modInverse(a, m) {
  
}`, solution: `function modInverse(a, m) {
  let [r0, r1] = [m, a % m];
  let [x0, x1] = [0, 1];
  while (r1) {
    const q = Math.floor(r0 / r1);
    [r0, r1] = [r1, r0 - q * r1];
    [x0, x1] = [x1, x0 - q * x1];
  }
  return r0 === 1 ? ((x0 % m) + m) % m : null;
}`, test: 'return jsx({"f":"modInverse","args":["3, 11","10, 17","2, 4"]},["4","12","null"]);' } },
    { exercise: { task: { en: `Write the function \`chineseRest\`. A number leaves the rests \`rests\` when divided by \`mods\` (which have no common divisor): the smallest such number ≥ 0.

- \`chineseRest([2, 3, 2], [3, 5, 7])\` → \`23\`
- \`chineseRest([0], [4])\` → \`0\``, hi: `Function \`chineseRest\` likho. Number \`mods\` (koi common divisor nahi) se bhaag par \`rests\` chhodta hai: sabse chhota aisa ≥ 0.

- \`chineseRest([2, 3, 2], [3, 5, 7])\` → \`23\`
- \`chineseRest([0], [4])\` → \`0\`` }, starter: `function chineseRest(rests, mods) {
  
}`, solution: `function chineseRest(rests, mods) {
  let x = 0;
  let step = 1;
  rests.forEach((rest, i) => {
    while (x % mods[i] !== rest) x += step;
    step *= mods[i];
  });
  return x;
}`, test: 'return jsx({"f":"chineseRest","args":["[2, 3, 2], [3, 5, 7]","[0], [4]","[1, 1], [2, 9]"]},["23","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`totient\`. How many numbers from 1 to \`n\` have no common divisor with \`n\`? Euler's function through the prime factors.

- \`totient(12)\` → \`4\`
- \`totient(7)\` → \`6\``, hi: `Function \`totient\` likho. 1 se \`n\` tak kitne numbers ka \`n\` se common divisor nahi? Euler function prime factors se.

- \`totient(12)\` → \`4\`
- \`totient(7)\` → \`6\`` }, starter: `function totient(n) {
  
}`, solution: `function totient(n) {
  let result = n;
  let rest = n;
  for (let p = 2; p * p <= rest; p++) {
    if (rest % p) continue;
    while (rest % p === 0) rest /= p;
    result -= result / p;
  }
  return rest > 1 ? result - result / rest : result;
}`, test: 'return jsx({"f":"totient","args":["12","7","1","100"]},["4","6","1","40"]);' } },
    { exercise: { task: { en: `Write the function \`repeatingDecimal\`. \`a / b\` exactly: \`1/6\` → \`'0.1(6)'\`, \`1/4\` → \`'0.25'\`. The repeating part begins when a rest comes back.

- \`repeatingDecimal(1, 6)\` → \`"0.1(6)"\`
- \`repeatingDecimal(1, 4)\` → \`"0.25"\``, hi: `Function \`repeatingDecimal\` likho. \`a / b\` exact: \`1/6\` → \`'0.1(6)'\`, \`1/4\` → \`'0.25'\`. Repeat wahan se jahan koi rest wapas aaye.

- \`repeatingDecimal(1, 6)\` → \`"0.1(6)"\`
- \`repeatingDecimal(1, 4)\` → \`"0.25"\`` }, starter: `function repeatingDecimal(a, b) {
  
}`, solution: `function repeatingDecimal(a, b) {
  let rest = a % b;
  const whole = String((a - rest) / b);
  if (!rest) return whole;
  const seen = new Map();
  let digits = '';
  while (rest && !seen.has(rest)) {
    seen.set(rest, digits.length);
    rest *= 10;
    digits += Math.floor(rest / b);
    rest %= b;
  }
  if (!rest) return \`\${whole}.\${digits}\`;
  const at = seen.get(rest);
  return \`\${whole}.\${digits.slice(0, at)}(\${digits.slice(at)})\`;
}`, test: 'return jsx({"f":"repeatingDecimal","args":["1, 6","1, 4","22, 7","6, 3"]},["\\"0.1(6)\\"","\\"0.25\\"","\\"3.(142857)\\"","\\"2\\""]);' } },
    { exercise: { task: { en: `Write the function \`hullPoints\`. A rubber band around nails: the corners of the **convex hull**, starting at the leftmost (then lowest) point, against the clock (y grows upwards), without points on straight lines.

- \`hullPoints([[0, 0], [2, 0], [1, 1], [2, 2], [0, 2], [1, 0]])\` → \`[[0, 0], [2, 0], [2, 2], [0, 2]]\`
- \`hullPoints([[0, 0], [1, 3], [4, 1]])\` → \`[[0, 0], [4, 1], [1, 3]]\``, hi: `Function \`hullPoints\` likho. Keelon ke gird rubber band: **convex hull** ke kone, sabse left (phir neeche) se, ghadi ke ulta (y upar badhta), seedhi line ke beech wale nahi.

- \`hullPoints([[0, 0], [2, 0], [1, 1], [2, 2], [0, 2], [1, 0]])\` → \`[[0, 0], [2, 0], [2, 2], [0, 2]]\`
- \`hullPoints([[0, 0], [1, 3], [4, 1]])\` → \`[[0, 0], [4, 1], [1, 3]]\`` }, starter: `function hullPoints(points) {
  
}`, solution: `function hullPoints(points) {
  const sorted = points.toSorted((a, b) => a[0] - b[0] || a[1] - b[1]);
  const turn = (o, a, b) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const out = [];
    for (const p of list) {
      while (out.length > 1 && turn(out.at(-2), out.at(-1), p) <= 0)
        out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...half(sorted), ...half(sorted.toReversed())];
}`, test: 'return jsx({"f":"hullPoints","args":["[[0, 0], [2, 0], [1, 1], [2, 2], [0, 2], [1, 0]]","[[0, 0], [1, 3], [4, 1]]"]},["[[0, 0], [2, 0], [2, 2], [0, 2]]","[[0, 0], [4, 1], [1, 3]]"]);' } },
    { exercise: { task: { en: `Write the function \`linesMeet\`. Where do two lines (each given by two end points) cross? \`[x, y]\`, or null if they do not touch or are parallel.

- \`linesMeet([[0, 0], [4, 4]], [[0, 4], [4, 0]])\` → \`[2, 2]\`
- \`linesMeet([[0, 0], [1, 1]], [[3, 0], [4, 0]])\` → \`null\``, hi: `Function \`linesMeet\` likho. Do lines (har ek do end points se) kahan katti hain? \`[x, y]\`, nahi ya parallel: null.

- \`linesMeet([[0, 0], [4, 4]], [[0, 4], [4, 0]])\` → \`[2, 2]\`
- \`linesMeet([[0, 0], [1, 1]], [[3, 0], [4, 0]])\` → \`null\`` }, starter: `function linesMeet([[x1, y1], [x2, y2]], [[x3, y3], [x4, y4]]) {
  
}`, solution: `function linesMeet([[x1, y1], [x2, y2]], [[x3, y3], [x4, y4]]) {
  const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (d === 0) return null;
  const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d;
  const u = ((x1 - x3) * (y1 - y2) - (y1 - y3) * (x1 - x2)) / d;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
}`, test: 'return jsx({"f":"linesMeet","args":["[[0, 0], [4, 4]], [[0, 4], [4, 0]]","[[0, 0], [1, 1]], [[3, 0], [4, 0]]","[[0, 0], [2, 0]], [[0, 1], [2, 1]]"]},["[2, 2]","null","null"]);' } },
    { exercise: { task: { en: `Write the function \`simplifyLine\`. A GPS track has too many points. **Douglas-Peucker**: keep both ends; if the point farthest from the straight line is further away than \`limit\`, keep it and do the same left and right of it.

- \`simplifyLine([[0, 0], [1, 0.1], [2, 0], [3, 5], [4, 0]], 1)\` → \`[[0, 0], [2, 0], [3, 5], [4, 0]]\`
- \`simplifyLine([[0, 0], [1, 1]], 1)\` → \`[[0, 0], [1, 1]]\``, hi: `Function \`simplifyLine\` likho. GPS track mein bahut points. **Douglas-Peucker**: dono ends rakho; seedhi line se sabse door point \`limit\` se zyada door ho toh rakho, dono taraf wahi.

- \`simplifyLine([[0, 0], [1, 0.1], [2, 0], [3, 5], [4, 0]], 1)\` → \`[[0, 0], [2, 0], [3, 5], [4, 0]]\`
- \`simplifyLine([[0, 0], [1, 1]], 1)\` → \`[[0, 0], [1, 1]]\`` }, starter: `function simplifyLine(points, limit) {
  
}`, solution: `function simplifyLine(points, limit) {
  if (points.length < 3) return points;
  const [a, b] = [points[0], points.at(-1)];
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let far = 0;
  let at = 0;
  points.forEach((p, i) => {
    const d = long
      ? Math.abs(
          (b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1]),
        ) / long
      : Math.hypot(p[0] - a[0], p[1] - a[1]);
    if (d > far) [far, at] = [d, i];
  });
  if (far <= limit) return [a, b];
  return [
    ...simplifyLine(points.slice(0, at + 1), limit).slice(0, -1),
    ...simplifyLine(points.slice(at), limit),
  ];
}`, test: 'return jsx({"f":"simplifyLine","args":["[[0, 0], [1, 0.1], [2, 0], [3, 5], [4, 0]], 1","[[0, 0], [1, 1]], 1"]},["[[0, 0], [2, 0], [3, 5], [4, 0]]","[[0, 0], [1, 1]]"]);' } },
    { exercise: { task: { en: `Write the function \`skyline\`. Houses \`[left, right, height]\`: the outline of the city as corner points \`[x, new height]\`.

- \`skyline([[2, 9, 10], [3, 7, 15], [5, 12, 12]])\` → \`[[2, 10], [3, 15], [7, 12], [12, 0]]\`
- \`skyline([[0, 1, 3], [1, 2, 3]])\` → \`[[0, 3], [2, 0]]\``, hi: `Function \`skyline\` likho. Ghar \`[left, right, height]\`: sheher ki outline kone \`[x, nayi height]\` mein.

- \`skyline([[2, 9, 10], [3, 7, 15], [5, 12, 12]])\` → \`[[2, 10], [3, 15], [7, 12], [12, 0]]\`
- \`skyline([[0, 1, 3], [1, 2, 3]])\` → \`[[0, 3], [2, 0]]\`` }, starter: `function skyline(houses) {
  
}`, solution: `function skyline(houses) {
  const places = [...new Set(houses.flatMap(([a, b]) => [a, b]))].sort(
    (a, b) => a - b,
  );
  const out = [];
  let before = 0;
  for (const x of places) {
    const height = Math.max(
      0,
      ...houses.filter(([a, b]) => a <= x && x < b).map((h) => h[2]),
    );
    if (height !== before) out.push([x, height]);
    before = height;
  }
  return out;
}`, test: 'return jsx({"f":"skyline","args":["[[2, 9, 10], [3, 7, 15], [5, 12, 12]]","[[0, 1, 3], [1, 2, 3]]","[]"]},["[[2, 10], [3, 15], [7, 12], [12, 0]]","[[0, 3], [2, 0]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`solveLinear\`. Solve a system of equations with **Gauss**: rows \`[a, b, …, result]\`. List of the unknowns (3 digits); not exactly one solution: null.

- \`solveLinear([[2, 1, 5], [1, -1, 1]])\` → \`[2, 1]\`
- \`solveLinear([[1, 1, 2], [2, 2, 4]])\` → \`null\``, hi: `Function \`solveLinear\` likho. Equations ka system **Gauss** se: rows \`[a, b, …, result]\`. Unknowns ki list (3 digits); theek ek hal nahi: null.

- \`solveLinear([[2, 1, 5], [1, -1, 1]])\` → \`[2, 1]\`
- \`solveLinear([[1, 1, 2], [2, 2, 4]])\` → \`null\`` }, starter: `function solveLinear(rows) {
  
}`, solution: `function solveLinear(rows) {
  const m = rows.map((r) => [...r]);
  const n = m.length;
  for (let c = 0; c < n; c++) {
    let best = c;
    for (let r = c; r < n; r++)
      if (Math.abs(m[r][c]) > Math.abs(m[best][c])) best = r;
    [m[c], m[best]] = [m[best], m[c]];
    if (Math.abs(m[c][c]) < 1e-9) return null;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = m[r][c] / m[c][c];
      m[r] = m[r].map((x, i) => x - f * m[c][i]);
    }
  }
  return m.map((r, i) => Math.round((r[n] / r[i]) * 1000) / 1000 + 0);
}`, test: 'return jsx({"f":"solveLinear","args":["[[2, 1, 5], [1, -1, 1]]","[[1, 1, 2], [2, 2, 4]]","[[1, 1, 1, 6], [0, 2, 5, -4], [2, 5, -1, 27]]"]},["[2, 1]","null","[5, 3, -2]"]);' } },
    { exercise: { task: { en: `Write the function \`fourier\`. Which frequencies are in a sound? The strength of each frequency \`k\` (0 … n/2): the size of the sum of all \`x[t]\` turned by the angle \`−2π·k·t/n\` (cos and sin separately), rounded to whole numbers.

- \`fourier([1, 0, -1, 0, 1, 0, -1, 0])\` → \`[0, 0, 4, 0, 0]\`
- \`fourier([1, 1, 1, 1])\` → \`[4, 0, 0]\``, hi: `Function \`fourier\` likho. Sound mein kaunsi frequencies? Har frequency \`k\` (0 … n/2) ki taakat: saare \`x[t]\` ko angle \`−2π·k·t/n\` ghumakar jod ka size (cos aur sin alag), poore numbers mein.

- \`fourier([1, 0, -1, 0, 1, 0, -1, 0])\` → \`[0, 0, 4, 0, 0]\`
- \`fourier([1, 1, 1, 1])\` → \`[4, 0, 0]\`` }, starter: `function fourier(list) {
  
}`, solution: `function fourier(list) {
  const n = list.length;
  return Array.from({ length: Math.floor(n / 2) + 1 }, (_, k) => {
    let re = 0;
    let im = 0;
    list.forEach((x, t) => {
      const angle = (-2 * Math.PI * k * t) / n;
      re += x * Math.cos(angle);
      im += x * Math.sin(angle);
    });
    return Math.round(Math.hypot(re, im));
  });
}`, test: 'return jsx({"f":"fourier","args":["[1, 0, -1, 0, 1, 0, -1, 0]","[1, 1, 1, 1]","[0, 2, 0, -2]"]},["[0, 0, 4, 0, 0]","[4, 0, 0]","[0, 4, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`randomSeeded\`. A random generator that always gives the same numbers for the same start (tests and game worlds need it): \`state = (state * 48271) % 2147483647\`; each result \`state % sides + 1\`. \`n\` dice throws.

- \`randomSeeded(1, 6, 5)\` → \`[2, 1, 1, 2, 2]\`
- \`randomSeeded(42, 6, 3)\` → \`[1, 4, 6]\``, hi: `Function \`randomSeeded\` likho. Random generator jo same start par hamesha same numbers de (tests aur game worlds ke liye): \`state = (state * 48271) % 2147483647\`; har result \`state % sides + 1\`. \`n\` dice throws.

- \`randomSeeded(1, 6, 5)\` → \`[2, 1, 1, 2, 2]\`
- \`randomSeeded(42, 6, 3)\` → \`[1, 4, 6]\`` }, starter: `function randomSeeded(start, sides, n) {
  
}`, solution: `function randomSeeded(start, sides, n) {
  let state = start;
  return Array.from({ length: n }, () => {
    state = (state * 48271) % 2147483647;
    return (state % sides) + 1;
  });
}`, test: 'return jsx({"f":"randomSeeded","args":["1, 6, 5","42, 6, 3","7, 2, 0"]},["[2, 1, 1, 2, 2]","[1, 4, 6]","[]"]);' } },
  ],
};
