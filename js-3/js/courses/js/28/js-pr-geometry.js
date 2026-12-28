export default {
  id: 'js-pr-geometry',
  title: { en: 'Geometry and movement', hi: 'Geometry aur movement' },
  blocks: [
    { exercise: { task: { en: `Write the function \`areaCircle\`. Area of a circle, two digits.

- \`areaCircle(1)\` → \`3.14\`
- \`areaCircle(2.5)\` → \`19.63\``, hi: `Function \`areaCircle\` likho. Circle ka area, do digits.

- \`areaCircle(1)\` → \`3.14\`
- \`areaCircle(2.5)\` → \`19.63\`` }, starter: `function areaCircle(r) {
  
}`, solution: `function areaCircle(r) {
  return Math.round(Math.PI * r * r * 100) / 100;
}`, test: 'return jsx({"f":"areaCircle","args":["1","2.5"]},["3.14","19.63"]);' } },
    { exercise: { task: { en: `Write the function \`hypotenuse\`. The longest side of a right triangle, two digits.

- \`hypotenuse(3, 4)\` → \`5\`
- \`hypotenuse(1, 1)\` → \`1.41\``, hi: `Function \`hypotenuse\` likho. Right triangle ki sabse lambi side, do digits.

- \`hypotenuse(3, 4)\` → \`5\`
- \`hypotenuse(1, 1)\` → \`1.41\`` }, starter: `function hypotenuse(a, b) {
  
}`, solution: `function hypotenuse(a, b) {
  return Math.round(Math.hypot(a, b) * 100) / 100;
}`, test: 'return jsx({"f":"hypotenuse","args":["3, 4","1, 1"]},["5","1.41"]);' } },
    { exercise: { task: { en: `Write the function \`isRightTriangle\`. Do three sides (any order) form a right triangle?

- \`isRightTriangle([5, 3, 4])\` → \`true\`
- \`isRightTriangle([2, 3, 4])\` → \`false\``, hi: `Function \`isRightTriangle\` likho. Kya teen sides (kisi bhi order) se right triangle?

- \`isRightTriangle([5, 3, 4])\` → \`true\`
- \`isRightTriangle([2, 3, 4])\` → \`false\`` }, starter: `function isRightTriangle(s) {
  
}`, solution: `function isRightTriangle(s) {
  const [a, b, c] = s.toSorted((x, y) => x - y);
  return a * a + b * b === c * c;
}`, test: 'return jsx({"f":"isRightTriangle","args":["[5, 3, 4]","[2, 3, 4]","[13, 5, 12]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`midpoint\`. The middle between two points.

- \`midpoint([0, 0], [4, 10])\` → \`[2, 5]\`
- \`midpoint([-2, 1], [2, 1])\` → \`[0, 1]\``, hi: `Function \`midpoint\` likho. Do points ke beech ka middle.

- \`midpoint([0, 0], [4, 10])\` → \`[2, 5]\`
- \`midpoint([-2, 1], [2, 1])\` → \`[0, 1]\`` }, starter: `function midpoint([a, b], [c, d]) {
  
}`, solution: `function midpoint([a, b], [c, d]) {
  return [(a + c) / 2, (b + d) / 2];
}`, test: 'return jsx({"f":"midpoint","args":["[0, 0], [4, 10]","[-2, 1], [2, 1]"]},["[2, 5]","[0, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`slope\`. The slope between two points; vertical: null.

- \`slope([0, 0], [2, 4])\` → \`2\`
- \`slope([1, 1], [1, 5])\` → \`null\``, hi: `Function \`slope\` likho. Do points ke beech slope; khadi: null.

- \`slope([0, 0], [2, 4])\` → \`2\`
- \`slope([1, 1], [1, 5])\` → \`null\`` }, starter: `function slope([a, b], [c, d]) {
  
}`, solution: `function slope([a, b], [c, d]) {
  return a === c ? null : (d - b) / (c - a);
}`, test: 'return jsx({"f":"slope","args":["[0, 0], [2, 4]","[1, 1], [1, 5]"]},["2","null"]);' } },
    { exercise: { task: { en: `Write the function \`manhattan\`. Way between two points if you can only walk along streets (\`|dx| + |dy|\`).

- \`manhattan([0, 0], [3, 4])\` → \`7\`
- \`manhattan([5, 5], [0, 1])\` → \`9\``, hi: `Function \`manhattan\` likho. Sirf sadkon par chalkar do points ki doori (\`dx\` aur \`dy\` ka jod, bina sign).

- \`manhattan([0, 0], [3, 4])\` → \`7\`
- \`manhattan([5, 5], [0, 1])\` → \`9\`` }, starter: `function manhattan([a, b], [c, d]) {
  
}`, solution: `function manhattan([a, b], [c, d]) {
  return Math.abs(a - c) + Math.abs(b - d);
}`, test: 'return jsx({"f":"manhattan","args":["[0, 0], [3, 4]","[5, 5], [0, 1]"]},["7","9"]);' } },
    { exercise: { task: { en: `Write the function \`polygonArea\`. The area of a polygon from its corners (shoelace formula).

- \`polygonArea([[0, 0], [4, 0], [4, 3], [0, 3]])\` → \`12\`
- \`polygonArea([[0, 0], [4, 0], [0, 4]])\` → \`8\``, hi: `Function \`polygonArea\` likho. Kono se polygon ka area (shoelace formula).

- \`polygonArea([[0, 0], [4, 0], [4, 3], [0, 3]])\` → \`12\`
- \`polygonArea([[0, 0], [4, 0], [0, 4]])\` → \`8\`` }, starter: `function polygonArea(p) {
  
}`, solution: `function polygonArea(p) {
  return (
    Math.abs(
      p.reduce((s, [x, y], i) => {
        const [a, b] = p[(i + 1) % p.length];
        return s + x * b - a * y;
      }, 0),
    ) / 2
  );
}`, test: 'return jsx({"f":"polygonArea","args":["[[0, 0], [4, 0], [4, 3], [0, 3]]","[[0, 0], [4, 0], [0, 4]]"]},["12","8"]);' } },
    { exercise: { task: { en: `Write the function \`pathLength\`. The length of a way over several points, two digits.

- \`pathLength([[0, 0], [3, 4], [3, 10]])\` → \`11\`
- \`pathLength([[1, 1]])\` → \`0\``, hi: `Function \`pathLength\` likho. Kai points ke raaste ki lambai, do digits.

- \`pathLength([[0, 0], [3, 4], [3, 10]])\` → \`11\`
- \`pathLength([[1, 1]])\` → \`0\`` }, starter: `function pathLength(p) {
  
}`, solution: `function pathLength(p) {
  return (
    Math.round(
      p
        .slice(1)
        .reduce(
          (s, [x, y], i) => s + Math.hypot(x - p[i][0], y - p[i][1]),
          0,
        ) * 100,
    ) / 100
  );
}`, test: 'return jsx({"f":"pathLength","args":["[[0, 0], [3, 4], [3, 10]]","[[1, 1]]"]},["11","0"]);' } },
    { exercise: { task: { en: `Write the function \`nearestPoint\`. Which point of the list is closest to \`[x, y]\`?

- \`nearestPoint([[0, 0], [5, 5], [2, 1]], [3, 1])\` → \`[2, 1]\`
- \`nearestPoint([[9, 9]], [0, 0])\` → \`[9, 9]\``, hi: `Function \`nearestPoint\` likho. List ka kaunsa point \`[x, y]\` ke sabse paas?

- \`nearestPoint([[0, 0], [5, 5], [2, 1]], [3, 1])\` → \`[2, 1]\`
- \`nearestPoint([[9, 9]], [0, 0])\` → \`[9, 9]\`` }, starter: `function nearestPoint(points, [x, y]) {
  
}`, solution: `function nearestPoint(points, [x, y]) {
  return points.reduce((a, b) =>
    Math.hypot(b[0] - x, b[1] - y) < Math.hypot(a[0] - x, a[1] - y) ? b : a,
  );
}`, test: 'return jsx({"f":"nearestPoint","args":["[[0, 0], [5, 5], [2, 1]], [3, 1]","[[9, 9]], [0, 0]"]},["[2, 1]","[9, 9]"]);' } },
    { exercise: { task: { en: `Write the function \`insideCircle\`. How many points lie in the circle (edge included)?

- \`insideCircle([[0, 0], [3, 4], [6, 0]], [0, 0], 5)\` → \`2\`
- \`insideCircle([], [0, 0], 1)\` → \`0\``, hi: `Function \`insideCircle\` likho. Circle mein kitne points (kinara bhi)?

- \`insideCircle([[0, 0], [3, 4], [6, 0]], [0, 0], 5)\` → \`2\`
- \`insideCircle([], [0, 0], 1)\` → \`0\`` }, starter: `function insideCircle(points, [cx, cy], r) {
  
}`, solution: `function insideCircle(points, [cx, cy], r) {
  return points.filter(([x, y]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r)
    .length;
}`, test: 'return jsx({"f":"insideCircle","args":["[[0, 0], [3, 4], [6, 0]], [0, 0], 5","[], [0, 0], 1"]},["2","0"]);' } },
    { exercise: { task: { en: `Write the function \`insidePolygon\`. Does the point lie in the polygon? (Count how often a ray to the right crosses an edge.)

- \`insidePolygon([[0, 0], [4, 0], [4, 4], [0, 4]], [2, 2])\` → \`true\`
- \`insidePolygon([[0, 0], [4, 0], [0, 4]], [3, 3])\` → \`false\``, hi: `Function \`insidePolygon\` likho. Kya point polygon mein? (Daayein jaati kiran kitne edges kaat-ti hai gino.)

- \`insidePolygon([[0, 0], [4, 0], [4, 4], [0, 4]], [2, 2])\` → \`true\`
- \`insidePolygon([[0, 0], [4, 0], [0, 4]], [3, 3])\` → \`false\`` }, starter: `function insidePolygon(p, [x, y]) {
  
}`, solution: `function insidePolygon(p, [x, y]) {
  let inside = false;
  p.forEach(([a, b], i) => {
    const [c, d] = p[(i + 1) % p.length];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a)
      inside = !inside;
  });
  return inside;
}`, test: 'return jsx({"f":"insidePolygon","args":["[[0, 0], [4, 0], [4, 4], [0, 4]], [2, 2]","[[0, 0], [4, 0], [0, 4]], [3, 3]"]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`rotatePoint\`. Turn a point around (0, 0) by \`deg\` degrees (counterclockwise), two digits.

- \`rotatePoint([1, 0], 90)\` → \`[0, 1]\`
- \`rotatePoint([2, 2], 180)\` → \`[-2, -2]\``, hi: `Function \`rotatePoint\` likho. Point ko (0, 0) ke gird \`deg\` degrees (counterclockwise), do digits.

- \`rotatePoint([1, 0], 90)\` → \`[0, 1]\`
- \`rotatePoint([2, 2], 180)\` → \`[-2, -2]\`` }, starter: `function rotatePoint([x, y], deg) {
  
}`, solution: `function rotatePoint([x, y], deg) {
  const a = (deg * Math.PI) / 180;
  const r = (v) => Math.round(v * 100) / 100 + 0;
  return [
    r(x * Math.cos(a) - y * Math.sin(a)),
    r(x * Math.sin(a) + y * Math.cos(a)),
  ];
}`, test: 'return jsx({"f":"rotatePoint","args":["[1, 0], 90","[2, 2], 180","[1, 0], 45"]},["[0, 1]","[-2, -2]","[0.71, 0.71]"]);' } },
    { exercise: { task: { en: `Write the function \`rectOverlap\`. The common area of two rectangles \`[x, y, w, h]\`.

- \`rectOverlap([0, 0, 4, 4], [2, 2, 4, 4])\` → \`4\`
- \`rectOverlap([0, 0, 1, 1], [5, 5, 1, 1])\` → \`0\``, hi: `Function \`rectOverlap\` likho. Do rectangles \`[x, y, w, h]\` ka common area.

- \`rectOverlap([0, 0, 4, 4], [2, 2, 4, 4])\` → \`4\`
- \`rectOverlap([0, 0, 1, 1], [5, 5, 1, 1])\` → \`0\`` }, starter: `function rectOverlap([a, b, w, h], [c, d, v, k]) {
  
}`, solution: `function rectOverlap([a, b, w, h], [c, d, v, k]) {
  return (
    Math.max(0, Math.min(a + w, c + v) - Math.max(a, c)) *
    Math.max(0, Math.min(b + h, d + k) - Math.max(b, d))
  );
}`, test: 'return jsx({"f":"rectOverlap","args":["[0, 0, 4, 4], [2, 2, 4, 4]","[0, 0, 1, 1], [5, 5, 1, 1]"]},["4","0"]);' } },
    { exercise: { task: { en: `Write the function \`coveredArea\`. Area covered by several rectangles \`[x, y, w, h]\` with whole numbers; what lies double counts once.

- \`coveredArea([[0, 0, 3, 3], [2, 2, 2, 2]])\` → \`12\`
- \`coveredArea([])\` → \`0\``, hi: `Function \`coveredArea\` likho. Kai rectangles \`[x, y, w, h]\` (poore numbers) se dhaka area; double ek baar.

- \`coveredArea([[0, 0, 3, 3], [2, 2, 2, 2]])\` → \`12\`
- \`coveredArea([])\` → \`0\`` }, starter: `function coveredArea(rects) {
  
}`, solution: `function coveredArea(rects) {
  const set = new Set();
  for (const [x, y, w, h] of rects)
    for (let a = 0; a < w; a++)
      for (let b = 0; b < h; b++) set.add(\`\${x + a},\${y + b}\`);
  return set.size;
}`, test: 'return jsx({"f":"coveredArea","args":["[[0, 0, 3, 3], [2, 2, 2, 2]]","[]"]},["12","0"]);' } },
    { exercise: { task: { en: `Write the function \`walk\`. Commands \`'N3 E2 S1'\` from \`[0, 0]\`: where do you end (N is +y)?

- \`walk('N3 E2 S1')\` → \`[2, 2]\`
- \`walk('W5')\` → \`[-5, 0]\``, hi: `Function \`walk\` likho. \`[0, 0]\` se commands \`'N3 E2 S1'\`: kahan (N = +y)?

- \`walk('N3 E2 S1')\` → \`[2, 2]\`
- \`walk('W5')\` → \`[-5, 0]\`` }, starter: `function walk(t) {
  
}`, solution: `function walk(t) {
  return (t.match(/[NESW]\\d+/g) ?? []).reduce(
    ([x, y], c) => {
      const n = Number(c.slice(1));
      const [a, b] = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] }[c[0]];
      return [x + a * n, y + b * n];
    },
    [0, 0],
  );
}`, test: `return jsx({"f":"walk","args":["'N3 E2 S1'","'W5'","''"]},["[2, 2]","[-5, 0]","[0, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`crossings\`. Walking with \`N E S W\`, one step each: which place is visited first for the second time? null if none.

- \`crossings('NNESW')\` → \`[0, 1]\`
- \`crossings('NES')\` → \`null\``, hi: `Function \`crossings\` likho. \`N E S W\` se chalna, ek-ek step: kaunsi jagah pehle dobara? Nahi: null.

- \`crossings('NNESW')\` → \`[0, 1]\`
- \`crossings('NES')\` → \`null\`` }, starter: `function crossings(t) {
  
}`, solution: `function crossings(t) {
  let x = 0;
  let y = 0;
  const seen = new Set(['0,0']);
  for (const c of t) {
    x += { E: 1, W: -1 }[c] ?? 0;
    y += { N: 1, S: -1 }[c] ?? 0;
    const k = \`\${x},\${y}\`;
    if (seen.has(k)) return [x, y];
    seen.add(k);
  }
  return null;
}`, test: `return jsx({"f":"crossings","args":["'NNESW'","'NES'","'NS'"]},["[0, 1]","null","[0, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`projectile\`. How far does a ball fly? \`v² · sin(2a) / 9.81\` for speed \`v\` and angle \`a\` in degrees, one digit.

- \`projectile(20, 45)\` → \`40.8\`
- \`projectile(10, 30)\` → \`8.8\``, hi: `Function \`projectile\` likho. Ball kitni door? \`v² · sin(2a) / 9.81\`, speed \`v\`, angle \`a\` degrees, ek digit.

- \`projectile(20, 45)\` → \`40.8\`
- \`projectile(10, 30)\` → \`8.8\`` }, starter: `function projectile(v, a) {
  
}`, solution: `function projectile(v, a) {
  return (
    Math.round(((v * v * Math.sin((2 * a * Math.PI) / 180)) / 9.81) * 10) /
    10
  );
}`, test: 'return jsx({"f":"projectile","args":["20, 45","10, 30","5, 0"]},["40.8","8.8","0"]);' } },
    { exercise: { task: { en: `Write the function \`meetTime\`. Two trains start \`km\` apart and drive towards each other with \`a\` and \`b\` km/h: after how many minutes do they meet (rounded)?

- \`meetTime(100, 60, 40)\` → \`60\`
- \`meetTime(90, 50, 70)\` → \`45\``, hi: `Function \`meetTime\` likho. Do trains \`km\` door se ek doosre ki taraf \`a\` aur \`b\` km/h: kitne minutes baad milenge (rounded)?

- \`meetTime(100, 60, 40)\` → \`60\`
- \`meetTime(90, 50, 70)\` → \`45\`` }, starter: `function meetTime(km, a, b) {
  
}`, solution: `function meetTime(km, a, b) {
  return Math.round((km / (a + b)) * 60);
}`, test: 'return jsx({"f":"meetTime","args":["100, 60, 40","90, 50, 70"]},["60","45"]);' } },
    { exercise: { task: { en: `Write the function \`clockHands\`. How often do the hands of a clock meet between midnight and \`h\` o'clock (whole hours, 0 not counted, h ≤ 12)?

- \`clockHands(1)\` → \`0\`
- \`clockHands(3)\` → \`2\``, hi: `Function \`clockHands\` likho. Midnight aur \`h\` baje (poore ghante, 0 nahi, h ≤ 12) ke beech ghadi ki suiyan kitni baar milti hain?

- \`clockHands(1)\` → \`0\`
- \`clockHands(3)\` → \`2\`` }, starter: `function clockHands(h) {
  
}`, solution: `function clockHands(h) {
  let n = 0;
  for (let k = 1; (k * 12) / 11 <= h; k++) n++;
  return n;
}`, test: 'return jsx({"f":"clockHands","args":["1","3","12"]},["0","2","11"]);' } },
  ],
};
