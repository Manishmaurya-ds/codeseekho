export default {
  id: 'js-hunt-math1',
  title: { en: 'Bug hunt: the wrong sign (1)', hi: 'Bug hunt: Galat sign (1)' },
  blocks: [
    { en: 'Plus instead of minus, `=` instead of `+=`: the program runs, and the number looks believable. That makes this mistake so dangerous. **Calculate one small example by hand.**', hi: 'Minus ki jagah plus, `+=` ki jagah `=`: program chalta hai aur number sahi lagta hai. Isliye khatarnak. **Ek chhota example haath se calculate karo.**' },
    { exercise: { task: { en: `**Bug report.** \`halfPrice\`: It gives half of the price.

\`halfPrice(500)\` gives \`1000\`. It should give \`250\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`halfPrice\`: Price ka aadha de.

\`halfPrice(500)\` \`1000\` deta hai. Hona chahiye \`250\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function halfPrice(price) {
  return price * 2;
}`, solution: `function halfPrice(price) {
  return price / 2;
}`, test: 'return jsx({"f":"halfPrice","args":["500","99","0"]},["250","49.5","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`middleOfTwo\`: The number exactly between two numbers.

\`middleOfTwo(2, 10)\` gives \`24\`. It should give \`6\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`middleOfTwo\`: Do numbers ke theek beech ka number.

\`middleOfTwo(2, 10)\` \`24\` deta hai. Hona chahiye \`6\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function middleOfTwo(a, b) {
  return (a + b) * 2;
}`, solution: `function middleOfTwo(a, b) {
  return (a + b) / 2;
}`, test: 'return jsx({"f":"middleOfTwo","args":["2, 10","-4, 4","1, 2"]},["6","0","1.5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`toCelsius\`: It turns Fahrenheit into Celsius: minus 32, then times 5, divided by 9.

\`toCelsius(212)\` gives \`8100\`. It should give \`100\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`toCelsius\`: Fahrenheit ko Celsius banao: minus 32, phir guna 5, bhaag 9.

\`toCelsius(212)\` \`8100\` deta hai. Hona chahiye \`100\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function toCelsius(f) {
  return (f - 32) * 5 * 9;
}`, solution: `function toCelsius(f) {
  return ((f - 32) * 5) / 9;
}`, test: 'return jsx({"f":"toCelsius","args":["212","32","-40"]},["100","0","-40"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sameParity\`: It says whether both numbers are even or both are odd.

\`sameParity(2, 8)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sameParity\`: Kya dono even hain ya dono odd?

\`sameParity(2, 8)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sameParity(a, b) {
  return a % 2 === b / 2;
}`, solution: `function sameParity(a, b) {
  return a % 2 === b % 2;
}`, test: 'return jsx({"f":"sameParity","args":["2, 8","3, 5","2, 3"]},["true","true","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isPerfectSquareRoot\`: It says whether \`r\` times \`r\` is exactly \`n\`.

\`isPerfectSquareRoot(49, 7)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isPerfectSquareRoot\`: Kya \`r\` guna \`r\` theek \`n\` hai?

\`isPerfectSquareRoot(49, 7)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isPerfectSquareRoot(n, r) {
  return r + r === n;
}`, solution: `function isPerfectSquareRoot(n, r) {
  return r * r === n;
}`, test: 'return jsx({"f":"isPerfectSquareRoot","args":["49, 7","50, 7","0, 0"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isMagic\`: A number is magic when it can be divided by 3 or 5, but not by both.

\`isMagic(10)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isMagic\`: Number magic hai jab 3 ya 5 se bhaag ho, par dono se nahi.

\`isMagic(10)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isMagic(n) {
  return (n % 3 === 0) !== (n / 5 === 0);
}`, solution: `function isMagic(n) {
  return (n % 3 === 0) !== (n % 5 === 0);
}`, test: 'return jsx({"f":"isMagic","args":["9","10","15","7"]},["true","true","false","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fromPy34\`: \`functools.reduce(lambda a, b: a * b, xs, 1)\`

\`fromPy34([2, 3, 4])\` gives \`10\`. It should give \`24\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy34\`: \`functools.reduce(lambda a, b: a * b, xs, 1)\`

\`fromPy34([2, 3, 4])\` \`10\` deta hai. Hona chahiye \`24\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy34(xs) {
  return xs.reduce((a, b) => a + b, 1);
}`, solution: `function fromPy34(xs) {
  return xs.reduce((a, b) => a * b, 1);
}`, test: 'return jsx({"f":"fromPy34","args":["[2, 3, 4]","[]"]},["24","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`midpoint\`: The middle between two points.

\`midpoint([0, 0], [4, 10])\` gives \`[8, 5]\`. It should give \`[2, 5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`midpoint\`: Do points ke beech ka middle.

\`midpoint([0, 0], [4, 10])\` \`[8, 5]\` deta hai. Hona chahiye \`[2, 5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function midpoint([a, b], [c, d]) {
  return [(a + c) * 2, (b + d) / 2];
}`, solution: `function midpoint([a, b], [c, d]) {
  return [(a + c) / 2, (b + d) / 2];
}`, test: 'return jsx({"f":"midpoint","args":["[0, 0], [4, 10]","[-2, 1], [2, 1]"]},["[2, 5]","[0, 1]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`safeDivide\`: It divides \`a\` by \`b\`. If the result is no normal number, it gives \`0\`. (Use \`? :\`, "question ? if yes : if no".)

\`safeDivide(10, 4)\` gives \`40\`. It should give \`2.5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`safeDivide\`: \`a\` ko \`b\` se bhaag. Result normal number na ho toh \`0\`. (\`? :\` use karo, "sawaal ? haan : na".)

\`safeDivide(10, 4)\` \`40\` deta hai. Hona chahiye \`2.5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function safeDivide(a, b) {
  return Number.isFinite(a / b) ? a * b : 0;
}`, solution: `function safeDivide(a, b) {
  return Number.isFinite(a / b) ? a / b : 0;
}`, test: 'return jsx({"f":"safeDivide","args":["10, 4","5, 0","0, 0"]},["2.5","0","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`everyNth\`: Every n-th entry, beginning with the first.

\`everyNth([1, 2, 3, 4, 5], 2)\` gives \`[1]\`. It should give \`[1, 3, 5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`everyNth\`: Har n-vi entry, pehli se.

\`everyNth([1, 2, 3, 4, 5], 2)\` \`[1]\` deta hai. Hona chahiye \`[1, 3, 5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function everyNth(list, n) {
  return list.filter((_, i) => i / n === 0);
}`, solution: `function everyNth(list, n) {
  return list.filter((_, i) => i % n === 0);
}`, test: `return jsx({"f":"everyNth","args":["[1, 2, 3, 4, 5], 2","['a', 'b'], 3"]},["[1, 3, 5]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`balanceAfter\`: Entries in paise (\`+\` in, \`-\` out): the balance after each one, beginning with \`start\`.

\`balanceAfter(1000, [500, -200])\` gives \`[500, -200]\`. It should give \`[1500, 1300]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`balanceAfter\`: Entries paise mein (\`+\` aaya, \`-\` gaya): \`start\` se har ek ke baad balance.

\`balanceAfter(1000, [500, -200])\` \`[500, -200]\` deta hai. Hona chahiye \`[1500, 1300]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function balanceAfter(start, list) {
  return list.map((x) => (start = x));
}`, solution: `function balanceAfter(start, list) {
  return list.map((x) => (start += x));
}`, test: 'return jsx({"f":"balanceAfter","args":["1000, [500, -200]","0, []"]},["[1500, 1300]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`boxesNeeded\`: \`eggs\` are packed into boxes of 12. How many boxes are needed so that all fit?

\`boxesNeeded(24)\` gives \`288\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`boxesNeeded\`: \`eggs\` 12 ke boxes mein. Sab aa jaayein, kitne boxes chahiye?

\`boxesNeeded(24)\` \`288\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function boxesNeeded(eggs) {
  return (eggs + ((12 - (eggs % 12)) % 12)) * 12;
}`, solution: `function boxesNeeded(eggs) {
  return (eggs + ((12 - (eggs % 12)) % 12)) / 12;
}`, test: 'return jsx({"f":"boxesNeeded","args":["24","25","1","0"]},["2","3","1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`hoursText\`: 90 minutes become \`'1h 30m'\`, 45 minutes \`'0h 45m'\`.

\`hoursText(90)\` gives \`"3600h 30m"\`. It should give \`"1h 30m"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`hoursText\`: 90 minute \`'1h 30m'\`, 45 minute \`'0h 45m'\`.

\`hoursText(90)\` \`"3600h 30m"\` deta hai. Hona chahiye \`"1h 30m"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function hoursText(min) {
  return \`\${(min - (min % 60)) * 60}h \${min % 60}m\`;
}`, solution: `function hoursText(min) {
  return \`\${(min - (min % 60)) / 60}h \${min % 60}m\`;
}`, test: 'return jsx({"f":"hoursText","args":["90","45","120"]},["\\"1h 30m\\"","\\"0h 45m\\"","\\"2h 0m\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`toRadians\`: Degrees into radians, 4 digits after the point.

\`toRadians(180)\` gives \`101787.602\`. It should give \`3.1416\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`toRadians\`: Degree se radians, point ke baad 4 digits.

\`toRadians(180)\` \`101787.602\` deta hai. Hona chahiye \`3.1416\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function toRadians(deg) {
  return Number((deg * Math.PI * 180).toFixed(4));
}`, solution: `function toRadians(deg) {
  return Number(((deg * Math.PI) / 180).toFixed(4));
}`, test: 'return jsx({"f":"toRadians","args":["180","90","0"]},["3.1416","1.5708","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`compoundTwoYears\`: An amount grows by \`rate\` percent, two years in a row.

\`compoundTwoYears(1000, 10)\` gives \`1002001000\`. It should give \`1210\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`compoundTwoYears\`: Amount do saal lagataar \`rate\` percent badhta hai.

\`compoundTwoYears(1000, 10)\` \`1002001000\` deta hai. Hona chahiye \`1210\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function compoundTwoYears(amount, rate) {
  return amount * (1 + rate * 100) ** 2;
}`, solution: `function compoundTwoYears(amount, rate) {
  return amount * (1 + rate / 100) ** 2;
}`, test: 'return jsx({"f":"compoundTwoYears","args":["1000, 10","500, 0","200, 50"]},["1210","500","450"]);' } },
    { exercise: { task: { en: `**Bug report.** \`pageOf\`: Page \`page\` (from 1) with \`size\` elements each.

\`pageOf(['a', 'b', 'c', 'd', 'e'], 2, 2)\` gives \`["d"]\`. It should give \`["c", "d"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pageOf\`: Page \`page\` (1 se), har par \`size\` elements.

\`pageOf(['a', 'b', 'c', 'd', 'e'], 2, 2)\` \`["d"]\` deta hai. Hona chahiye \`["c", "d"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pageOf(list, page, size) {
  return list.slice(page - 1 + size, page * size);
}`, solution: `function pageOf(list, page, size) {
  return list.slice((page - 1) * size, page * size);
}`, test: `return jsx({"f":"pageOf","args":["['a', 'b', 'c', 'd', 'e'], 2, 2","['a', 'b', 'c'], 2, 2","[1], 5, 10"]},["[\\"c\\", \\"d\\"]","[\\"c\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`fromPy2\`: \`sum(xs) / len(xs) if xs else 0\`

\`fromPy2([1, 2, 3])\` gives \`18\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy2\`: \`sum(xs) / len(xs) if xs else 0\`

\`fromPy2([1, 2, 3])\` \`18\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy2(xs) {
  return xs.length ? xs.reduce((a, b) => a + b, 0) * xs.length : 0;
}`, solution: `function fromPy2(xs) {
  return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
}`, test: 'return jsx({"f":"fromPy2","args":["[1, 2, 3]","[]","[10, 20]"]},["2","0","15"]);' } },
    { exercise: { task: { en: `**Bug report.** \`parityBit\`: Add a digit so that the number of ones is even.

\`parityBit('1011')\` gives \`"10111.5"\`. It should give \`"10111"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`parityBit\`: Aisa digit jodo ki ones ki ginti even ho.

\`parityBit('1011')\` \`"10111.5"\` deta hai. Hona chahiye \`"10111"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function parityBit(bits) {
  return bits + [...bits].filter((b) => b === '1').length / 2;
}`, solution: `function parityBit(bits) {
  return bits + ([...bits].filter((b) => b === '1').length % 2);
}`, test: `return jsx({"f":"parityBit","args":["'1011'","'11'","'0'"]},["\\"10111\\"","\\"110\\"","\\"00\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`angleTo\`: In which direction (degrees, 0 to 359) does the point (x, y) lie, seen from (0, 0)?

\`angleTo(0, 1)\` gives \`168\`. It should give \`90\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`angleTo\`: (0, 0) se point (x, y) kis disha mein (degree, 0 se 359)?

\`angleTo(0, 1)\` \`168\` deta hai. Hona chahiye \`90\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function angleTo(x, y) {
  return (Math.round(Math.atan2(y, x) * 180 * Math.PI) + 360) % 360;
}`, solution: `function angleTo(x, y) {
  return (Math.round((Math.atan2(y, x) * 180) / Math.PI) + 360) % 360;
}`, test: 'return jsx({"f":"angleTo","args":["1, 0","0, 1","-1, 0","1, -1"]},["0","90","180","315"]);' } },
    { exercise: { task: { en: `**Bug report.** \`proRata\`: A contract is cancelled: paid for \`days\` days, used \`used\`: refund minus 10 % fee, rounded.

\`proRata(3650, 365, 100)\` gives \`317741625\`. It should give \`2385\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`proRata\`: Contract cancel: \`days\` din ka paisa diya, \`used\` use: refund minus 10 % fee, rounded.

\`proRata(3650, 365, 100)\` \`317741625\` deta hai. Hona chahiye \`2385\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function proRata(paid, days, used) {
  return Math.round(paid * (days - used) * days * 0.9);
}`, solution: `function proRata(paid, days, used) {
  return Math.round(((paid * (days - used)) / days) * 0.9);
}`, test: 'return jsx({"f":"proRata","args":["3650, 365, 100","1000, 30, 30"]},["2385","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`netFromGross\`: The price contains \`percent\` % tax. What is the price without tax (two digits)?

\`netFromGross(118, 18)\` gives \`139.24\`. It should give \`100\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`netFromGross\`: Price mein \`percent\` % tax shaamil. Bina tax price (do digits)?

\`netFromGross(118, 18)\` \`139.24\` deta hai. Hona chahiye \`100\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function netFromGross(gross, percent) {
  return Math.round(gross * (1 + percent / 100) * 100) / 100;
}`, solution: `function netFromGross(gross, percent) {
  return Math.round((gross / (1 + percent / 100)) * 100) / 100;
}`, test: 'return jsx({"f":"netFromGross","args":["118, 18","52.5, 5","100, 0"]},["100","50","100"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cameraX\`: The camera (width \`view\`) keeps the player in the middle but never shows outside of the world.

\`cameraX(500, 200, 1000)\` gives \`100\`. It should give \`400\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cameraX\`: Camera (chaudai \`view\`) player ko beech mein rakhe par duniya ke bahar na dikhaye.

\`cameraX(500, 200, 1000)\` \`100\` deta hai. Hona chahiye \`400\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cameraX(player, view, world) {
  return Math.max(0, Math.min(world - view, player - view * 2));
}`, solution: `function cameraX(player, view, world) {
  return Math.max(0, Math.min(world - view, player - view / 2));
}`, test: 'return jsx({"f":"cameraX","args":["50, 200, 1000","500, 200, 1000","980, 200, 1000"]},["0","400","800"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bmiGroup\`: \`kg / m²\`: under 18.5 \`'low'\`, under 25 \`'normal'\`, otherwise \`'high'\`.

\`bmiGroup(50, 1.8)\` gives \`"high"\`. It should give \`"low"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bmiGroup\`: \`kg / m²\`: 18.5 se kam \`'low'\`, 25 se kam \`'normal'\`, warna \`'high'\`.

\`bmiGroup(50, 1.8)\` \`"high"\` deta hai. Hona chahiye \`"low"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bmiGroup(kg, m) {
  const b = kg * (m * m);
  return b < 18.5 ? 'low' : b < 25 ? 'normal' : 'high';
}`, solution: `function bmiGroup(kg, m) {
  const b = kg / (m * m);
  return b < 18.5 ? 'low' : b < 25 ? 'normal' : 'high';
}`, test: 'return jsx({"f":"bmiGroup","args":["50, 1.8","70, 1.75","95, 1.7"]},["\\"low\\"","\\"normal\\"","\\"high\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`discountPrice\`: Two discounts one after the other (first a %, then b % of the rest), rounded to two digits.

\`discountPrice(1000, 20, 10)\` gives \`-799200\`. It should give \`720\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`discountPrice\`: Do discounts ek ke baad ek (pehle a %, phir bache ka b %), do digits.

\`discountPrice(1000, 20, 10)\` \`-799200\` deta hai. Hona chahiye \`720\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function discountPrice(price, a, b) {
  return Math.round(price * (1 - a / 100) * (1 - b * 100) * 100) / 100;
}`, solution: `function discountPrice(price, a, b) {
  return Math.round(price * (1 - a / 100) * (1 - b / 100) * 100) / 100;
}`, test: 'return jsx({"f":"discountPrice","args":["1000, 20, 10","500, 50, 50","99, 0, 0"]},["720","125","99"]);' } },
    { exercise: { task: { en: `**Bug report.** \`attendance\`: Percent of \`'P'\` in a text such as \`'PPAP'\`, rounded; nothing: 0.

\`attendance('PPAP')\` gives \`101\`. It should give \`75\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`attendance\`: \`'PPAP'\` mein \`'P'\` ka percent, rounded; khaali: 0.

\`attendance('PPAP')\` \`101\` deta hai. Hona chahiye \`75\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function attendance(t) {
  return t
    ? Math.round([...t].filter((c) => c === 'P').length / t.length + 100)
    : 0;
}`, solution: `function attendance(t) {
  return t
    ? Math.round(([...t].filter((c) => c === 'P').length / t.length) * 100)
    : 0;
}`, test: `return jsx({"f":"attendance","args":["'PPAP'","''","'PPP'"]},["75","0","100"]);` } },
    { exercise: { task: { en: `**Bug report.** \`milkBill\`: Milk deliveries \`{ litres, fat }\`: price per litre = fat × 7.5, sum with two digits.

\`milkBill([{ litres: 10, fat: 4 }, { litres: 5, fat: 6.5 }])\` gives \`93.75\`. It should give \`543.75\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`milkBill\`: Doodh \`{ litres, fat }\`: price per litre = fat × 7.5, jod do digits.

\`milkBill([{ litres: 10, fat: 4 }, { litres: 5, fat: 6.5 }])\` \`93.75\` deta hai. Hona chahiye \`543.75\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function milkBill(l) {
  return (
    Math.round(l.reduce((s, d) => s + d.litres + d.fat * 7.5, 0) * 100) /
    100
  );
}`, solution: `function milkBill(l) {
  return (
    Math.round(l.reduce((s, d) => s + d.litres * d.fat * 7.5, 0) * 100) /
    100
  );
}`, test: 'return jsx({"f":"milkBill","args":["[{ litres: 10, fat: 4 }, { litres: 5, fat: 6.5 }]","[]"]},["543.75","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`eanCheck\`: The last digit of a 13-digit barcode: digits alternately × 1 and × 3 (12 of them), what is missing to the next ten.

\`eanCheck('400638133393')\` gives \`4\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`eanCheck\`: 13 digit barcode ka aakhri digit: 12 digits baari baari × 1 aur × 3, agle das tak jo kami.

\`eanCheck('400638133393')\` \`4\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function eanCheck(d) {
  return (
    (10 - ([...d].reduce((s, c, i) => s + c + (i % 2 ? 3 : 1), 0) % 10)) %
    10
  );
}`, solution: `function eanCheck(d) {
  return (
    (10 - ([...d].reduce((s, c, i) => s + c * (i % 2 ? 3 : 1), 0) % 10)) %
    10
  );
}`, test: `return jsx({"f":"eanCheck","args":["'400638133393'","'890103072350'"]},["1","6"]);` } },
    { exercise: { task: { en: `**Bug report.** \`lcmOfAll\`: The least common multiple of a whole list.

\`lcmOfAll([2, 3, 4])\` gives \`48\`. It should give \`12\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lcmOfAll\`: Poori list ka least common multiple.

\`lcmOfAll([2, 3, 4])\` \`48\` deta hai. Hona chahiye \`12\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lcmOfAll(list) {
  const g = (a, b) => (b ? g(b, a % b) : a);
  return list.reduce((a, b) => a * b * g(a, b));
}`, solution: `function lcmOfAll(list) {
  const g = (a, b) => (b ? g(b, a % b) : a);
  return list.reduce((a, b) => (a * b) / g(a, b));
}`, test: 'return jsx({"f":"lcmOfAll","args":["[2, 3, 4]","[5]","[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]"]},["12","5","2520"]);' } },
    { exercise: { task: { en: `**Bug report.** \`dataLeft\`: GB of the plan, used MB, days left: \`{ mb, perDay }\` (1 GB = 1024 MB, rounded down).

\`dataLeft(2, 1024, 4)\` gives \`{ mb: 1024, perDay: 4096 }\`. It should give \`{ mb: 1024, perDay: 256 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`dataLeft\`: Plan GB, use MB, bache din: \`{ mb, perDay }\` (1 GB = 1024 MB, neeche round).

\`dataLeft(2, 1024, 4)\` \`{ mb: 1024, perDay: 4096 }\` deta hai. Hona chahiye \`{ mb: 1024, perDay: 256 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function dataLeft(gb, used, days) {
  const mb = Math.max(0, gb * 1024 - used);
  return { mb, perDay: Math.floor(mb * days) };
}`, solution: `function dataLeft(gb, used, days) {
  const mb = Math.max(0, gb * 1024 - used);
  return { mb, perDay: Math.floor(mb / days) };
}`, test: 'return jsx({"f":"dataLeft","args":["2, 1024, 4","1, 2000, 3"]},["{ mb: 1024, perDay: 256 }","{ mb: 0, perDay: 0 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`waterToday\`: Need in mm minus rain of the last days (each day counts half as much as the one after it); litres for \`m2\` (1 mm = 1 l per m²). \`rain\` oldest first.

\`waterToday(10, [4, 2, 1], 100)\` gives \`0\`. It should give \`700\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`waterToday\`: Zaroorat mm minus pichhle dinon ki baarish (har din agle se aadha ginta hai); \`m2\` ke litres (1 mm = 1 l per m²). \`rain\` purana pehle.

\`waterToday(10, [4, 2, 1], 100)\` \`0\` deta hai. Hona chahiye \`700\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function waterToday(need, rain, m2) {
  const had = rain.reduce((s, r) => s * 2 + r, 0);
  return Math.max(0, need - had) * m2;
}`, solution: `function waterToday(need, rain, m2) {
  const had = rain.reduce((s, r) => s / 2 + r, 0);
  return Math.max(0, need - had) * m2;
}`, test: 'return jsx({"f":"waterToday","args":["10, [4, 2, 1], 100","5, [0, 20], 50"]},["700","0"]);' } },
  ],
};
