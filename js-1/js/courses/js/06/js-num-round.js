export default {
  id: 'js-num-round',
  title: { en: 'Rounding: four ways and digits after the point', hi: 'Round karna: chaar tareeke aur point ke baad ke digits' },
  blocks: [
    { en: `Rounding is needed everywhere: prices, percentages, positions on the screen. \`Math\` is a box of ready-made functions; you don't create it, you just use it.

Rounding to **digits after the point** has a trick: multiply, round, divide. \`Math.round(x * 100) / 100\` gives two digits.`, hi: `Round karna har jagah chahiye: prices, percentage, screen ki position. \`Math\` bane-banaye functions ka dabba hai; banana nahi padta, bas use karo.

**Point ke baad ke digits** tak round karne ka trick: guna, round, bhaag. \`Math.round(x * 100) / 100\` do digit deta hai.` },
    { en: `| You write | What it does |
|---|---|
| \`Math.round(x)\` | to the nearest whole number (.5 goes up) |
| \`Math.floor(x)\` | always down |
| \`Math.ceil(x)\` | always up |
| \`Math.trunc(x)\` | cuts off everything after the point |
| \`x.toFixed(n)\` | text with exactly n digits after the point |
| \`x.toPrecision(n)\` | text with n digits altogether |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`Math.round(x)\` | sabse paas wala poora number (.5 upar) |
| \`Math.floor(x)\` | hamesha neeche |
| \`Math.ceil(x)\` | hamesha upar |
| \`Math.trunc(x)\` | point ke baad ka sab kaate |
| \`x.toFixed(n)\` | point ke baad theek n digits wala text |
| \`x.toPrecision(n)\` | kul n digits wala text |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `console.log(Math.round(4.4));
console.log(Math.round(4.5));
console.log(Math.round(-4.5));
console.log(Math.floor(4.9));
console.log(Math.floor(-4.1));
console.log(Math.ceil(4.1));
console.log(Math.ceil(-4.9));
console.log(Math.trunc(4.9));
console.log(Math.trunc(-4.9));
console.log((3.14159).toFixed(2));
console.log((5).toFixed(1));
console.log((1234.5678).toPrecision(6));
console.log((0.000123).toPrecision(2));` },
    { quiz: [{ q: { en: 'Which one do you need? Cuts off everything after the point.', hi: 'Kaunsa chahiye? Point ke baad ka sab kaate.' }, options: ['`x.toFixed(n)`', '`x.toPrecision(n)`', '`Math.round(x)`', '`Math.trunc(x)`'], answer: 3, why: { en: '`Math.trunc(x)`: cuts off everything after the point.', hi: '`Math.trunc(x)`: point ke baad ka sab kaate.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log((1234.5678).toPrecision(6));', out: true, answer: '1234.57', why: { en: '`x.toPrecision(n)`: text with n digits altogether.', hi: '`x.toPrecision(n)`: kul n digits wala text.' } }] },
    { exercise: { task: { en: `Write the function \`roundTo\`. It rounds to \`digits\` digits after the point and gives a number.

- \`roundTo(3.14159, 2)\` → \`3.14\`
- \`roundTo(2.5, 0)\` → \`3\``, hi: `Function \`roundTo\` likho. Point ke baad \`digits\` digits tak round kare, number de.

- \`roundTo(3.14159, 2)\` → \`3.14\`
- \`roundTo(2.5, 0)\` → \`3\`` }, starter: `function roundTo(x, digits) {
  
}`, solution: `function roundTo(x, digits) {
  const f = 10 ** digits;
  return Math.round(x * f) / f;
}`, test: 'return jsx({"f":"roundTo","args":["3.14159, 2","2.5, 0","10, 3","1234.5678, 1"]},["3.14","3","10","1234.6"]);' } },
    { exercise: { task: { en: `Write the function \`roundToFive\`. To the nearest multiple of 5.

- \`roundToFive(12)\` → \`10\`
- \`roundToFive(13)\` → \`15\``, hi: `Function \`roundToFive\` likho. Sabse paas wale 5 ke multiple tak.

- \`roundToFive(12)\` → \`10\`
- \`roundToFive(13)\` → \`15\`` }, starter: `function roundToFive(n) {
  
}`, solution: `function roundToFive(n) {
  return Math.round(n / 5) * 5;
}`, test: 'return jsx({"f":"roundToFive","args":["12","13","0","97.5"]},["10","15","0","100"]);' } },
    { exercise: { task: { en: `Write the function \`pagesNeeded\`. How many pages for \`items\` with \`perPage\` on each?

- \`pagesNeeded(21, 10)\` → \`3\`
- \`pagesNeeded(20, 10)\` → \`2\``, hi: `Function \`pagesNeeded\` likho. \`items\` ke liye kitne pages, har par \`perPage\`?

- \`pagesNeeded(21, 10)\` → \`3\`
- \`pagesNeeded(20, 10)\` → \`2\`` }, starter: `function pagesNeeded(items, perPage) {
  
}`, solution: `function pagesNeeded(items, perPage) {
  return Math.ceil(items / perPage);
}`, test: 'return jsx({"f":"pagesNeeded","args":["21, 10","20, 10","0, 10","1, 50"]},["3","2","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`wholePart\`. The part before the point, also right for negative numbers.

- \`wholePart(7.9)\` → \`7\`
- \`wholePart(-7.9)\` → \`-7\``, hi: `Function \`wholePart\` likho. Point se pehle ka hissa, negative ke liye bhi sahi.

- \`wholePart(7.9)\` → \`7\`
- \`wholePart(-7.9)\` → \`-7\`` }, starter: `function wholePart(x) {
  
}`, solution: `function wholePart(x) {
  return Math.trunc(x) + 0;
}`, test: 'return jsx({"f":"wholePart","args":["7.9","-7.9","0.5"]},["7","-7","0"]);' } },
    { exercise: { task: { en: `Write the function \`fraction\`. The part after the point, rounded to 6 digits so that no tiny errors remain.

- \`fraction(7.25)\` → \`0.25\`
- \`fraction(3)\` → \`0\``, hi: `Function \`fraction\` likho. Point ke baad ka hissa, 6 digits tak round taaki chhoti galti na rahe.

- \`fraction(7.25)\` → \`0.25\`
- \`fraction(3)\` → \`0\`` }, starter: `function fraction(x) {
  
}`, solution: `function fraction(x) {
  return Number((x - Math.trunc(x)).toFixed(6));
}`, test: 'return jsx({"f":"fraction","args":["7.25","3","0.1"]},["0.25","0","0.1"]);' } },
    { exercise: { task: { en: `Write the function \`percentOf\`. How many percent is \`part\` of \`whole\`? One digit after the point, as a number.

- \`percentOf(1, 3)\` → \`33.3\`
- \`percentOf(50, 200)\` → \`25\``, hi: `Function \`percentOf\` likho. \`whole\` ka \`part\` kitne percent? Point ke baad ek digit, number.

- \`percentOf(1, 3)\` → \`33.3\`
- \`percentOf(50, 200)\` → \`25\`` }, starter: `function percentOf(part, whole) {
  
}`, solution: `function percentOf(part, whole) {
  return Math.round((part / whole) * 1000) / 10;
}`, test: 'return jsx({"f":"percentOf","args":["1, 3","50, 200","7, 7"]},["33.3","25","100"]);' } },
    { exercise: { task: { en: `Write the function \`starsHalf\`. A rating like 3.74 is shown in half stars: 3.5.

- \`starsHalf(3.74)\` → \`3.5\`
- \`starsHalf(3.75)\` → \`4\``, hi: `Function \`starsHalf\` likho. Rating 3.74 aadhe stars mein: 3.5.

- \`starsHalf(3.74)\` → \`3.5\`
- \`starsHalf(3.75)\` → \`4\`` }, starter: `function starsHalf(rating) {
  
}`, solution: `function starsHalf(rating) {
  return Math.round(rating * 2) / 2;
}`, test: 'return jsx({"f":"starsHalf","args":["3.74","3.75","5","0.2"]},["3.5","4","5","0"]);' } },
    { exercise: { task: { en: `Write the function \`busesNeeded\`. A bus has 45 seats. How many buses and how many empty seats? \`{ buses, empty }\`

- \`busesNeeded(100)\` → \`{ buses: 3, empty: 35 }\`
- \`busesNeeded(45)\` → \`{ buses: 1, empty: 0 }\``, hi: `Function \`busesNeeded\` likho. Bus mein 45 seats. Kitni buses aur kitni khaali seats? \`{ buses, empty }\`

- \`busesNeeded(100)\` → \`{ buses: 3, empty: 35 }\`
- \`busesNeeded(45)\` → \`{ buses: 1, empty: 0 }\`` }, starter: `function busesNeeded(people) {
  
}`, solution: `function busesNeeded(people) {
  const buses = Math.ceil(people / 45);
  return { buses, empty: buses * 45 - people };
}`, test: 'return jsx({"f":"busesNeeded","args":["100","45","1"]},["{ buses: 3, empty: 35 }","{ buses: 1, empty: 0 }","{ buses: 1, empty: 44 }"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`pricePerHead\`: gives the share for each person, rounded up to whole rupees.

- \`pricePerHead(100, 3)\` → \`34\`
- \`pricePerHead(90, 3)\` → \`30\``, hi: `**Galti dhoondho.** \`pricePerHead\`: har ek ka hissa, upar poore rupaye tak.

- \`pricePerHead(100, 3)\` → \`34\`
- \`pricePerHead(90, 3)\` → \`30\`` }, starter: `function pricePerHead(total, people) {
  return Math.round(total / people);
}`, solution: `function pricePerHead(total, people) {
  return Math.ceil(total / people);
}`, test: 'return jsx({"f":"pricePerHead","args":["100, 3","90, 3"]},["34","30"]);' } },
    { quiz: [{ q: { en: 'What is `Math.floor(-2.5)`?', hi: '`Math.floor(-2.5)` kya hai?' }, options: ['-2', '-3', '2'], answer: 1, why: { en: '"Down" means to the smaller number, and -3 is smaller than -2. `Math.trunc` would give -2.', hi: '"Neeche" matlab chhota number, -3 -2 se chhota hai. `Math.trunc` -2 deta.' } }] },
  ],
};
