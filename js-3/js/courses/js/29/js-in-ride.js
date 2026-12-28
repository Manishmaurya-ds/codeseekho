export default {
  id: 'js-in-ride',
  title: { en: 'Rides and maps', hi: 'Rides aur maps' },
  blocks: [
    { exercise: { task: { en: `Write the function \`bearing\`. Compass direction from one point to another (\`[x, y]\`, y is north): \`'N'\`, \`'NE'\`, \`'E'\` …

- \`bearing([0, 0], [0, 5])\` → \`"N"\`
- \`bearing([0, 0], [3, 3])\` → \`"NE"\``, hi: `Function \`bearing\` likho. Ek point se doosre ki compass disha (\`[x, y]\`, y north): \`'N'\`, \`'NE'\`, \`'E'\` …

- \`bearing([0, 0], [0, 5])\` → \`"N"\`
- \`bearing([0, 0], [3, 3])\` → \`"NE"\`` }, starter: `function bearing([a, b], [c, d]) {
  
}`, solution: `function bearing([a, b], [c, d]) {
  return ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][
    Math.round(
      (((Math.atan2(c - a, d - b) * 180) / Math.PI + 360) % 360) / 45,
    ) % 8
  ];
}`, test: 'return jsx({"f":"bearing","args":["[0, 0], [0, 5]","[0, 0], [3, 3]","[0, 0], [-4, 0]","[0, 0], [1, -5]"]},["\\"N\\"","\\"NE\\"","\\"W\\"","\\"S\\""]);' } },
    { exercise: { task: { en: `Write the function \`ridePrice\`. 40 base + 11 per km + 1.5 per minute, times demand (\`waiting / free\`, between 1 and 2.5), at least 60, rounded.

- \`ridePrice(5, 15, 10, 10)\` → \`118\`
- \`ridePrice(5, 15, 30, 10)\` → \`294\``, hi: `Function \`ridePrice\` likho. 40 base + 11 per km + 1.5 per minute, guna demand (\`waiting / free\`, 1 aur 2.5 ke beech), kam se kam 60, rounded.

- \`ridePrice(5, 15, 10, 10)\` → \`118\`
- \`ridePrice(5, 15, 30, 10)\` → \`294\`` }, starter: `function ridePrice(km, min, waiting, free) {
  
}`, solution: `function ridePrice(km, min, waiting, free) {
  return Math.round(
    Math.max(
      60,
      (40 + 11 * km + 1.5 * min) *
        Math.min(2.5, Math.max(1, waiting / free)),
    ),
  );
}`, test: 'return jsx({"f":"ridePrice","args":["5, 15, 10, 10","5, 15, 30, 10","0.5, 2, 1, 5"]},["118","294","60"]);' } },
    { exercise: { task: { en: `Write the function \`matchDrivers\`. Riders and drivers \`{ name: [x, y] }\`: in the order of the riders each gets the nearest free driver: \`{ rider: driver }\`.

- \`matchDrivers({ A: [0, 0], B: [5, 5] }, { d1: [4, 4], d2: [1, 0] })\` → \`{ A: "d2", B: "d1" }\`
- \`matchDrivers({ A: [0, 0], B: [0, 1] }, { d: [0, 0] })\` → \`{ A: "d", B: null }\``, hi: `Function \`matchDrivers\` likho. Riders aur drivers \`{ name: [x, y] }\`: riders ke order mein har ek ko sabse paas khaali driver: \`{ rider: driver }\`.

- \`matchDrivers({ A: [0, 0], B: [5, 5] }, { d1: [4, 4], d2: [1, 0] })\` → \`{ A: "d2", B: "d1" }\`
- \`matchDrivers({ A: [0, 0], B: [0, 1] }, { d: [0, 0] })\` → \`{ A: "d", B: null }\`` }, starter: `function matchDrivers(riders, drivers) {
  
}`, solution: `function matchDrivers(riders, drivers) {
  const free = { ...drivers };
  return Object.fromEntries(
    Object.entries(riders).map(([r, [x, y]]) => {
      const d =
        Object.keys(free).sort(
          (a, b) =>
            Math.hypot(free[a][0] - x, free[a][1] - y) -
            Math.hypot(free[b][0] - x, free[b][1] - y),
        )[0] ?? null;
      delete free[d];
      return [r, d];
    }),
  );
}`, test: 'return jsx({"f":"matchDrivers","args":["{ A: [0, 0], B: [5, 5] }, { d1: [4, 4], d2: [1, 0] }","{ A: [0, 0], B: [0, 1] }, { d: [0, 0] }"]},["{ A: \\"d2\\", B: \\"d1\\" }","{ A: \\"d\\", B: null }"]);' } },
    { exercise: { task: { en: `Write the function \`tripStats\`. GPS points \`[seconds, metres so far]\`: average km/h and the highest between two points, rounded.

- \`tripStats([[0, 0], [60, 500], [120, 1500]])\` → \`[45, 60]\`
- \`tripStats([[0, 0], [10, 100]])\` → \`[36, 36]\``, hi: `Function \`tripStats\` likho. GPS points \`[seconds, ab tak metres]\`: average km/h aur do points ke beech sabse zyada, rounded.

- \`tripStats([[0, 0], [60, 500], [120, 1500]])\` → \`[45, 60]\`
- \`tripStats([[0, 0], [10, 100]])\` → \`[36, 36]\`` }, starter: `function tripStats(p) {
  
}`, solution: `function tripStats(p) {
  const v = ([t, m], [u, n]) => ((n - m) / (u - t)) * 3.6;
  return [
    Math.round(v(p[0], p.at(-1))),
    Math.round(Math.max(...p.slice(1).map((x, i) => v(p[i], x)))),
  ];
}`, test: 'return jsx({"f":"tripStats","args":["[[0, 0], [60, 500], [120, 1500]]","[[0, 0], [10, 100]]"]},["[45, 60]","[36, 36]"]);' } },
    { exercise: { task: { en: `Write the function \`decodePoly\`. Shortened way points: \`'5,5 1,0 0,2'\` = first point absolute, then differences. All points.

- \`decodePoly('5,5 1,0 0,2')\` → \`[[5, 5], [6, 5], [6, 7]]\`
- \`decodePoly('1,1')\` → \`[[1, 1]]\``, hi: `Function \`decodePoly\` likho. Chhote kiye raaste ke points: \`'5,5 1,0 0,2'\` = pehla absolute, phir farq. Saare points.

- \`decodePoly('5,5 1,0 0,2')\` → \`[[5, 5], [6, 5], [6, 7]]\`
- \`decodePoly('1,1')\` → \`[[1, 1]]\`` }, starter: `function decodePoly(t) {
  
}`, solution: `function decodePoly(t) {
  let x = 0;
  let y = 0;
  return t.split(' ').map((p) => {
    const [a, b] = p.split(',').map(Number);
    x += a;
    y += b;
    return [x, y];
  });
}`, test: `return jsx({"f":"decodePoly","args":["'5,5 1,0 0,2'","'1,1'"]},["[[5, 5], [6, 5], [6, 7]]","[[1, 1]]"]);` } },
    { exercise: { task: { en: `Write the function \`geofence\`. Events when a vehicle enters or leaves a circle (centre, radius): \`[['in', index], ['out', index]]\`.

- \`geofence([[9, 0], [2, 0], [1, 1], [8, 8]], [0, 0], 3)\` → \`[["in", 1], ["out", 3]]\`
- \`geofence([[0, 0]], [0, 0], 1)\` → \`[["in", 0]]\``, hi: `Function \`geofence\` likho. Gaadi circle (center, radius) mein aaye ya jaaye: \`[['in', index], ['out', index]]\`.

- \`geofence([[9, 0], [2, 0], [1, 1], [8, 8]], [0, 0], 3)\` → \`[["in", 1], ["out", 3]]\`
- \`geofence([[0, 0]], [0, 0], 1)\` → \`[["in", 0]]\`` }, starter: `function geofence(path, [cx, cy], r) {
  
}`, solution: `function geofence(path, [cx, cy], r) {
  let inside = false;
  const out = [];
  path.forEach(([x, y], i) => {
    const now = Math.hypot(x - cx, y - cy) <= r;
    if (now !== inside) out.push([now ? 'in' : 'out', i]);
    inside = now;
  });
  return out;
}`, test: 'return jsx({"f":"geofence","args":["[[9, 0], [2, 0], [1, 1], [8, 8]], [0, 0], 3","[[0, 0]], [0, 0], 1"]},["[[\\"in\\", 1], [\\"out\\", 3]]","[[\\"in\\", 0]]"]);' } },
    { exercise: { task: { en: `Write the function \`turnText\`. Directions from headings: change of −180 to 180: under 20 \`'straight on'\`, right/left, over 120 \`'sharp right'\`.

- \`turnText(0, 90)\` → \`"right"\`
- \`turnText(350, 5)\` → \`"straight on"\``, hi: `Function \`turnText\` likho. Headings se directions: badlaav −180 se 180: 20 se kam \`'straight on'\`, right/left, 120 se zyada \`'sharp right'\`.

- \`turnText(0, 90)\` → \`"right"\`
- \`turnText(350, 5)\` → \`"straight on"\`` }, starter: `function turnText(from, to) {
  
}`, solution: `function turnText(from, to) {
  const d = ((to - from + 540) % 360) - 180;
  if (Math.abs(d) < 20) return 'straight on';
  return \`\${Math.abs(d) > 120 ? 'sharp ' : ''}\${d > 0 ? 'right' : 'left'}\`;
}`, test: 'return jsx({"f":"turnText","args":["0, 90","350, 5","90, 300","10, 330"]},["\\"right\\"","\\"straight on\\"","\\"sharp left\\"","\\"left\\""]);' } },
    { exercise: { task: { en: `Write the function \`sharedRide\`. Can two passengers share? Way alone and way together (km): only if nobody has more than 30 % extra. Saving in percent of the sum of both ways.

- \`sharedRide([10, 8], [11, 9], 14)\` → \`22\`
- \`sharedRide([10, 8], [15, 8], 15)\` → \`null\``, hi: `Function \`sharedRide\` likho. Kya do passengers share? Akela aur saath raasta (km): kisi ko 30 % se zyada extra nahi. Dono raaston ke jod ki bachat percent.

- \`sharedRide([10, 8], [11, 9], 14)\` → \`22\`
- \`sharedRide([10, 8], [15, 8], 15)\` → \`null\`` }, starter: `function sharedRide(alone, together, route) {
  
}`, solution: `function sharedRide(alone, together, route) {
  return together.every((k, i) => k <= alone[i] * 1.3)
    ? Math.round((1 - route / (alone[0] + alone[1])) * 100)
    : null;
}`, test: 'return jsx({"f":"sharedRide","args":["[10, 8], [11, 9], 14","[10, 8], [15, 8], 15"]},["22","null"]);' } },
    { exercise: { task: { en: `Write the function \`mapTile\`. Web maps: tile \`[x, y]\` for lat, lng and zoom: \`x = floor((lng + 180) / 360 · 2^z)\`, \`y = floor((1 − asinh(tan(lat)) / π) / 2 · 2^z)\`.

- \`mapTile(18.52, 73.86, 10)\` → \`[722, 458]\`
- \`mapTile(0, 0, 1)\` → \`[1, 1]\``, hi: `Function \`mapTile\` likho. Web maps: lat, lng, zoom ka tile \`[x, y]\`: \`x = floor((lng + 180) / 360 · 2^z)\`, \`y = floor((1 − asinh(tan(lat)) / π) / 2 · 2^z)\`.

- \`mapTile(18.52, 73.86, 10)\` → \`[722, 458]\`
- \`mapTile(0, 0, 1)\` → \`[1, 1]\`` }, starter: `function mapTile(lat, lng, z) {
  
}`, solution: `function mapTile(lat, lng, z) {
  return [
    Math.floor(((lng + 180) / 360) * 2 ** z),
    Math.floor(
      ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) *
        2 ** z,
    ),
  ];
}`, test: 'return jsx({"f":"mapTile","args":["18.52, 73.86, 10","0, 0, 1"]},["[722, 458]","[1, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`driverPay\`. Trips \`{ price, tip }\`: the company keeps 20 % of the price; bonus 200 from 10 trips on.

- \`driverPay([{ price: 100, tip: 10 }])\` → \`90\`
- \`driverPay(Array(10).fill({ price: 100, tip: 0 }))\` → \`1000\``, hi: `Function \`driverPay\` likho. Trips \`{ price, tip }\`: company price ka 20 % rakhti; 10 trips se bonus 200.

- \`driverPay([{ price: 100, tip: 10 }])\` → \`90\`
- \`driverPay(Array(10).fill({ price: 100, tip: 0 }))\` → \`1000\`` }, starter: `function driverPay(l) {
  
}`, solution: `function driverPay(l) {
  return (
    l.reduce((s, t) => s + t.price * 0.8 + t.tip, 0) +
    (l.length >= 10 ? 200 : 0)
  );
}`, test: 'return jsx({"f":"driverPay","args":["[{ price: 100, tip: 10 }]","Array(10).fill({ price: 100, tip: 0 })"]},["90","1000"]);' } },
  ],
};
