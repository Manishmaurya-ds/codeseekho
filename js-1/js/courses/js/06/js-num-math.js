export default {
  id: 'js-num-math',
  title: { en: 'Biggest, smallest, roots and powers', hi: 'Sabse bada, sabse chhota, root aur power' },
  blocks: [
    { en: 'The rest of the everyday tools. `Math.max` and `Math.min` take single numbers, not a list: spread the list with `...`. With nothing to compare they give `-Infinity` and `Infinity`.', hi: 'Baaki rozana ke tools. `Math.max` aur `Math.min` alag-alag numbers lete hain, list nahi: list ko `...` se phailao. Kuch na ho toh `-Infinity` aur `Infinity` dete hain.' },
    { en: `| You write | What it does |
|---|---|
| \`Math.max(a, b, …)\` | the biggest one |
| \`Math.min(a, b, …)\` | the smallest one |
| \`Math.abs(x)\` | the number without its sign |
| \`Math.sign(x)\` | 1, 0 or -1 |
| \`Math.sqrt(x)\` | square root |
| \`Math.cbrt(x)\` | cube root |
| \`Math.pow(a, b)\` | a to the power of b, like a ** b |
| \`Math.hypot(a, b)\` | the root of a² + b²: the long side of a right triangle |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`Math.max(a, b, …)\` | sabse bada |
| \`Math.min(a, b, …)\` | sabse chhota |
| \`Math.abs(x)\` | bina sign ka number |
| \`Math.sign(x)\` | 1, 0 ya -1 |
| \`Math.sqrt(x)\` | square root |
| \`Math.cbrt(x)\` | cube root |
| \`Math.pow(a, b)\` | a ki power b, a ** b jaisa |
| \`Math.hypot(a, b)\` | a² + b² ka root: right triangle ki lambi side |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `console.log(Math.max(3, 9, 4));
console.log(Math.max(...[1, 7, 5]));
console.log(Math.min(3, 9, 4));
console.log(Math.abs(-8));
console.log(Math.sign(-12));
console.log(Math.sign(5));
console.log(Math.sqrt(81));
console.log(Math.cbrt(27));
console.log(Math.pow(2, 8));
console.log(Math.hypot(3, 4));` },
    { quiz: [{ q: { en: 'Which one do you need? The smallest one.', hi: 'Kaunsa chahiye? Sabse chhota.' }, options: ['`Math.sign(x)`', '`Math.sqrt(x)`', '`Math.min(a, b, …)`', '`Math.abs(x)`'], answer: 2, why: { en: '`Math.min(a, b, …)`: the smallest one.', hi: '`Math.min(a, b, …)`: sabse chhota.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(Math.sqrt(81));', out: true, answer: '9', why: { en: '`Math.sqrt(x)`: square root.', hi: '`Math.sqrt(x)`: square root.' } }] },
    { exercise: { task: { en: `Write the function \`biggestInList\`. It gives the biggest number of a list with \`Math.max\`; for an empty list null.

- \`biggestInList([3, 9, 4])\` → \`9\`
- \`biggestInList([])\` → \`null\``, hi: `Function \`biggestInList\` likho. \`Math.max\` se list ka sabse bada number; khaali list par null.

- \`biggestInList([3, 9, 4])\` → \`9\`
- \`biggestInList([])\` → \`null\`` }, starter: `function biggestInList(list) {
  
}`, solution: `function biggestInList(list) {
  return list.length ? Math.max(...list) : null;
}`, test: 'return jsx({"f":"biggestInList","args":["[3, 9, 4]","[]","[-2, -8]"]},["9","null","-2"]);' } },
    { exercise: { task: { en: `Write the function \`spread\`. The difference between the biggest and the smallest number.

- \`spread([4, 10, 7])\` → \`6\`
- \`spread([5])\` → \`0\``, hi: `Function \`spread\` likho. Sabse bade aur chhote ka antar.

- \`spread([4, 10, 7])\` → \`6\`
- \`spread([5])\` → \`0\`` }, starter: `function spread(list) {
  
}`, solution: `function spread(list) {
  return Math.max(...list) - Math.min(...list);
}`, test: 'return jsx({"f":"spread","args":["[4, 10, 7]","[5]","[-3, 3]"]},["6","0","6"]);' } },
    { exercise: { task: { en: `Write the function \`distance\`. The distance between two points \`{ x, y }\`.

- \`distance({ x: 0, y: 0 }, { x: 3, y: 4 })\` → \`5\`
- \`distance({ x: 1, y: 1 }, { x: 1, y: 7 })\` → \`6\``, hi: `Function \`distance\` likho. Do points \`{ x, y }\` ke beech doori.

- \`distance({ x: 0, y: 0 }, { x: 3, y: 4 })\` → \`5\`
- \`distance({ x: 1, y: 1 }, { x: 1, y: 7 })\` → \`6\`` }, starter: `function distance(a, b) {
  
}`, solution: `function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}`, test: 'return jsx({"f":"distance","args":["{ x: 0, y: 0 }, { x: 3, y: 4 }","{ x: 1, y: 1 }, { x: 1, y: 7 }"]},["5","6"]);' } },
    { exercise: { task: { en: `Write the function \`isSquareNumber\`. It says whether \`n\` is a square number like 49.

- \`isSquareNumber(49)\` → \`true\`
- \`isSquareNumber(50)\` → \`false\``, hi: `Function \`isSquareNumber\` likho. Kya \`n\` square number hai, jaise 49?

- \`isSquareNumber(49)\` → \`true\`
- \`isSquareNumber(50)\` → \`false\`` }, starter: `function isSquareNumber(n) {
  
}`, solution: `function isSquareNumber(n) {
  return Number.isInteger(Math.sqrt(n));
}`, test: 'return jsx({"f":"isSquareNumber","args":["49","50","0","-4"]},["true","false","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`closest\`. It gives the number of the list which is closest to \`target\` (the first one if equal).

- \`closest([1, 8, 12], 9)\` → \`8\`
- \`closest([0, 10], 5)\` → \`0\``, hi: `Function \`closest\` likho. List ka wo number jo \`target\` ke sabse paas ho (barabar ho toh pehla).

- \`closest([1, 8, 12], 9)\` → \`8\`
- \`closest([0, 10], 5)\` → \`0\`` }, starter: `function closest(list, target) {
  
}`, solution: `function closest(list, target) {
  let best = list[0];
  for (const n of list) {
    if (Math.abs(n - target) < Math.abs(best - target)) best = n;
  }
  return best;
}`, test: 'return jsx({"f":"closest","args":["[1, 8, 12], 9","[0, 10], 5"]},["8","0"]);' } },
    { exercise: { task: { en: `Write the function \`temperatureGap\`. How many degrees lie between two temperatures, no matter in which order?

- \`temperatureGap(-5, 20)\` → \`25\`
- \`temperatureGap(20, -5)\` → \`25\``, hi: `Function \`temperatureGap\` likho. Do temperatures ke beech kitne degree, order koi bhi?

- \`temperatureGap(-5, 20)\` → \`25\`
- \`temperatureGap(20, -5)\` → \`25\`` }, starter: `function temperatureGap(a, b) {
  
}`, solution: `function temperatureGap(a, b) {
  return Math.abs(a - b);
}`, test: 'return jsx({"f":"temperatureGap","args":["-5, 20","20, -5","7, 7"]},["25","25","0"]);' } },
    { exercise: { task: { en: `Write the function \`diagonal\`. The diagonal of a screen in inches, one digit after the point: width and height come in cm, one inch is 2.54 cm.

- \`diagonal(30, 20)\` → \`14.2\`
- \`diagonal(7, 15)\` → \`6.5\``, hi: `Function \`diagonal\` likho. Screen ka diagonal inch mein, point ke baad ek digit: width aur height cm mein, ek inch 2.54 cm.

- \`diagonal(30, 20)\` → \`14.2\`
- \`diagonal(7, 15)\` → \`6.5\`` }, starter: `function diagonal(w, h) {
  
}`, solution: `function diagonal(w, h) {
  return Math.round((Math.hypot(w, h) / 2.54) * 10) / 10;
}`, test: 'return jsx({"f":"diagonal","args":["30, 20","7, 15"]},["14.2","6.5"]);' } },
    { exercise: { task: { en: `Write the function \`squareSide\`. A square field has the area \`a\`. Its side, rounded to 2 digits.

- \`squareSide(100)\` → \`10\`
- \`squareSide(50)\` → \`7.07\``, hi: `Function \`squareSide\` likho. Square khet ka area \`a\`. Uski side, 2 digits tak.

- \`squareSide(100)\` → \`10\`
- \`squareSide(50)\` → \`7.07\`` }, starter: `function squareSide(a) {
  
}`, solution: `function squareSide(a) {
  return Math.round(Math.sqrt(a) * 100) / 100;
}`, test: 'return jsx({"f":"squareSide","args":["100","50"]},["10","7.07"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`highest\`: gives the highest mark of the list.

- \`highest([40, 90, 70])\` → \`90\`
- \`highest([5])\` → \`5\``, hi: `**Galti dhoondho.** \`highest\`: list ka sabse zyada mark.

- \`highest([40, 90, 70])\` → \`90\`
- \`highest([5])\` → \`5\`` }, starter: `function highest(marks) {
  return Math.max(marks);
}`, solution: `function highest(marks) {
  return Math.max(...marks);
}`, test: 'return jsx({"f":"highest","args":["[40, 90, 70]","[5]"]},["90","5"]);' } },
    { quiz: [{ q: { en: 'What is `Math.max()` without any number?', hi: '`Math.max()` bina number ke?' }, options: ['0', '-Infinity', 'undefined'], answer: 1, why: { en: 'So that every real number is bigger. Test for an empty list first.', hi: 'Taaki har asli number bada ho. Pehle khaali list jaancho.' } }] },
  ],
};
