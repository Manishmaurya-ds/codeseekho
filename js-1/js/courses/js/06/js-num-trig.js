export default {
  id: 'js-num-trig',
  title: { en: 'Angles, circles, waves and logarithms', hi: 'Angle, circle, wave aur logarithm' },
  blocks: [
    { en: `You need these for clocks, games, charts and animations. \`Math\` measures angles in **radians**: a full circle is \`2 * Math.PI\`. From degrees: \`degrees * Math.PI / 180\`.

A point on a circle: \`x = cx + r * Math.cos(angle)\`, \`y = cy + r * Math.sin(angle)\`. With this one formula you place the hands of a clock, menu buttons in a ring, or planets.`, hi: `Ghadi, games, charts aur animations ke liye chahiye. \`Math\` angle **radians** mein naapta hai: poora circle \`2 * Math.PI\`. Degree se: \`degrees * Math.PI / 180\`.

Circle par point: \`x = cx + r * Math.cos(angle)\`, \`y = cy + r * Math.sin(angle)\`. Isi ek formula se ghadi ki sui, ring mein menu buttons ya planets rakhte ho.` },
    { en: `| You write | What it does |
|---|---|
| \`Math.PI\` | 3.14159…, the number of the circle |
| \`Math.sin(a)\` | height of a point on the circle with radius 1 |
| \`Math.cos(a)\` | how far to the right it is |
| \`Math.tan(a)\` | steepness: sin divided by cos |
| \`Math.atan2(y, x)\` | the angle of a direction; asin, acos, atan are the ways back |
| \`Math.log(x)\` | natural logarithm: e to which power gives x? |
| \`Math.log10(x)\` | 10 to which power gives x? |
| \`Math.log2(x)\` | 2 to which power gives x? |
| \`Math.exp(x)\` | e to the power of x |
| \`Math.log1p(x), Math.expm1(x)\` | exact versions for tiny numbers: log(1 + x) and exp(x) - 1 |
| \`Math.sinh(x), cosh, tanh, asinh, acosh, atanh\` | the hyperbolic relatives (hanging chains, neural networks) |
| \`Math.E, Math.SQRT2, Math.LN2 …\` | fixed numbers: E, LN2, LN10, LOG2E, LOG10E, SQRT2, SQRT1_2 |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`Math.PI\` | 3.14159…, circle ka number |
| \`Math.sin(a)\` | radius 1 ke circle par point ki oonchai |
| \`Math.cos(a)\` | kitna right mein hai |
| \`Math.tan(a)\` | dhalaan: sin bhaag cos |
| \`Math.atan2(y, x)\` | disha ka angle; asin, acos, atan wapas ke tareeke |
| \`Math.log(x)\` | natural log: e ki kaunsi power x deti hai? |
| \`Math.log10(x)\` | 10 ki kaunsi power x deti hai? |
| \`Math.log2(x)\` | 2 ki kaunsi power x deti hai? |
| \`Math.exp(x)\` | e ki power x |
| \`Math.log1p(x), Math.expm1(x)\` | bahut chhote numbers ke exact version: log(1 + x) aur exp(x) - 1 |
| \`Math.sinh(x), cosh, tanh, asinh, acosh, atanh\` | hyperbolic rishtedaar (latakti chain, neural networks) |
| \`Math.E, Math.SQRT2, Math.LN2 …\` | fixed numbers: E, LN2, LN10, LOG2E, LOG10E, SQRT2, SQRT1_2 |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const r2 = (x) => Math.round(x * 100) / 100;

console.log(r2(Math.PI));
console.log(r2(2 * Math.PI * 5));
console.log(r2(Math.sin(Math.PI / 2)));
console.log(r2(Math.cos(0)));
console.log(r2(Math.cos(Math.PI)));
console.log(r2(Math.tan(Math.PI / 4)));
console.log(r2((Math.atan2(1, 1) * 180) / Math.PI));
console.log(r2(Math.asin(1)));
console.log(r2(Math.acos(1)));
console.log(r2(Math.atan(1)));
console.log(r2(Math.log(Math.E)));
console.log(r2(Math.log(10)));
console.log(Math.log10(1000));
console.log(Math.log2(1024));
console.log(r2(Math.exp(1)));
console.log(Math.log1p(0));
console.log(Math.expm1(0));
console.log(r2(Math.tanh(1)));
console.log(r2(Math.sinh(1)));
console.log(r2(Math.cosh(0)));
console.log(r2(Math.asinh(0)));
console.log(r2(Math.acosh(1)));
console.log(r2(Math.atanh(0)));
console.log(r2(Math.E));
console.log(r2(Math.SQRT2));
console.log(r2(Math.LN2));
console.log(r2(Math.LN10));
console.log(r2(Math.LOG2E));
console.log(r2(Math.LOG10E));
console.log(r2(Math.SQRT1_2));` },
    { quiz: [{ q: { en: 'Which one do you need? Exact versions for tiny numbers: log(1 + x) and exp(x) - 1.', hi: 'Kaunsa chahiye? Bahut chhote numbers ke exact version: log(1 + x) aur exp(x) - 1.' }, options: ['`Math.log1p(x), Math.expm1(x)`', '`Math.sinh(x), cosh, tanh, asinh, acosh, atanh`', '`Math.E, Math.SQRT2, Math.LN2 …`', '`Math.PI`'], answer: 0, why: { en: '`Math.log1p(x), Math.expm1(x)`: exact versions for tiny numbers: log(1 + x) and exp(x) - 1.', hi: '`Math.log1p(x), Math.expm1(x)`: bahut chhote numbers ke exact version: log(1 + x) aur exp(x) - 1.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const r2 = (x) => Math.round(x * 100) / 100;
console.log(r2(Math.sin(Math.PI / 2)));`, out: true, answer: '1', why: { en: '`Math.sin(a)`: height of a point on the circle with radius 1.', hi: '`Math.sin(a)`: radius 1 ke circle par point ki oonchai.' } }] },
    { exercise: { task: { en: `Write the function \`toRadians\`. Degrees into radians, 4 digits after the point.

- \`toRadians(180)\` → \`3.1416\`
- \`toRadians(90)\` → \`1.5708\``, hi: `Function \`toRadians\` likho. Degree se radians, point ke baad 4 digits.

- \`toRadians(180)\` → \`3.1416\`
- \`toRadians(90)\` → \`1.5708\`` }, starter: `function toRadians(deg) {
  
}`, solution: `function toRadians(deg) {
  return Number(((deg * Math.PI) / 180).toFixed(4));
}`, test: 'return jsx({"f":"toRadians","args":["180","90","0"]},["3.1416","1.5708","0"]);' } },
    { exercise: { task: { en: `Write the function \`toDegrees\`. Radians into whole degrees.

- \`toDegrees(Math.PI)\` → \`180\`
- \`toDegrees(Math.PI / 2)\` → \`90\``, hi: `Function \`toDegrees\` likho. Radians se poore degree.

- \`toDegrees(Math.PI)\` → \`180\`
- \`toDegrees(Math.PI / 2)\` → \`90\`` }, starter: `function toDegrees(rad) {
  
}`, solution: `function toDegrees(rad) {
  return Math.round((rad * 180) / Math.PI);
}`, test: 'return jsx({"f":"toDegrees","args":["Math.PI","Math.PI / 2","1"]},["180","90","57"]);' } },
    { exercise: { task: { en: `Write the function \`clockHand\`. The tip of the second hand: length 100, middle (0, 0), second 0 points up (y = -100, because y grows downwards on screens). Whole numbers \`[x, y]\`.

- \`clockHand(0)\` → \`[0, -100]\`
- \`clockHand(15)\` → \`[100, 0]\``, hi: `Function \`clockHand\` likho. Second wali sui ki nok: length 100, beech (0, 0), second 0 upar (y = -100, screen par y neeche badhta hai). Poore numbers \`[x, y]\`.

- \`clockHand(0)\` → \`[0, -100]\`
- \`clockHand(15)\` → \`[100, 0]\`` }, starter: `function clockHand(s) {
  
}`, solution: `function clockHand(s) {
  const a = (s / 60) * 2 * Math.PI - Math.PI / 2;
  return [
    Math.round(100 * Math.cos(a)) + 0,
    Math.round(100 * Math.sin(a)) + 0,
  ];
}`, test: 'return jsx({"f":"clockHand","args":["0","15","30","7"]},["[0, -100]","[100, 0]","[0, 100]","[67, -74]"]);' } },
    { exercise: { task: { en: `Write the function \`ringPoints\`. \`n\` points evenly on a circle with radius \`r\`, beginning at the right. A list of \`[x, y]\`, whole numbers.

- \`ringPoints(4, 100)\` → \`[[100, 0], [0, 100], [-100, 0], [0, -100]]\`
- \`ringPoints(1, 5)\` → \`[[5, 0]]\``, hi: `Function \`ringPoints\` likho. Radius \`r\` ke circle par \`n\` points barabar doori par, right se shuru. \`[x, y]\` ki list, poore numbers.

- \`ringPoints(4, 100)\` → \`[[100, 0], [0, 100], [-100, 0], [0, -100]]\`
- \`ringPoints(1, 5)\` → \`[[5, 0]]\`` }, starter: `function ringPoints(n, r) {
  
}`, solution: `function ringPoints(n, r) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI;
    return [
      Math.round(r * Math.cos(a)) + 0,
      Math.round(r * Math.sin(a)) + 0,
    ];
  });
}`, test: 'return jsx({"f":"ringPoints","args":["4, 100","1, 5","6, 50"]},["[[100, 0], [0, 100], [-100, 0], [0, -100]]","[[5, 0]]","[[50, 0], [25, 43], [-25, 43], [-50, 0], [-25, -43], [25, -43]]"]);' } },
    { exercise: { task: { en: `Write the function \`angleTo\`. In which direction (degrees, 0 to 359) does the point (x, y) lie, seen from (0, 0)?

- \`angleTo(1, 0)\` → \`0\`
- \`angleTo(0, 1)\` → \`90\``, hi: `Function \`angleTo\` likho. (0, 0) se point (x, y) kis disha mein (degree, 0 se 359)?

- \`angleTo(1, 0)\` → \`0\`
- \`angleTo(0, 1)\` → \`90\`` }, starter: `function angleTo(x, y) {
  
}`, solution: `function angleTo(x, y) {
  return (Math.round((Math.atan2(y, x) * 180) / Math.PI) + 360) % 360;
}`, test: 'return jsx({"f":"angleTo","args":["1, 0","0, 1","-1, 0","1, -1"]},["0","90","180","315"]);' } },
    { exercise: { task: { en: `Write the function \`doublingYears\`. After how many years has money doubled at \`rate\` percent? \`log(2) / log(1 + rate/100)\`, one digit.

- \`doublingYears(7)\` → \`10.2\`
- \`doublingYears(10)\` → \`7.3\``, hi: `Function \`doublingYears\` likho. \`rate\` percent par paisa kitne saal mein dugna? \`log(2) / log(1 + rate/100)\`, ek digit.

- \`doublingYears(7)\` → \`10.2\`
- \`doublingYears(10)\` → \`7.3\`` }, starter: `function doublingYears(rate) {
  
}`, solution: `function doublingYears(rate) {
  return Number((Math.log(2) / Math.log(1 + rate / 100)).toFixed(1));
}`, test: 'return jsx({"f":"doublingYears","args":["7","10","100"]},["10.2","7.3","1"]);' } },
    { exercise: { task: { en: `Write the function \`digitCount\`. The number of digits with \`Math.log10\`.

- \`digitCount(1)\` → \`1\`
- \`digitCount(999)\` → \`3\``, hi: `Function \`digitCount\` likho. \`Math.log10\` se digits ki ginti.

- \`digitCount(1)\` → \`1\`
- \`digitCount(999)\` → \`3\`` }, starter: `function digitCount(n) {
  
}`, solution: `function digitCount(n) {
  return Math.floor(Math.log10(n)) + 1;
}`, test: 'return jsx({"f":"digitCount","args":["1","999","1000"]},["1","3","4"]);' } },
  ],
};
