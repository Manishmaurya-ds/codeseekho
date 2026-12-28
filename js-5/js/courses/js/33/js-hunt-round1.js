export default {
  id: 'js-hunt-round1',
  title: { en: 'Bug hunt: rounding (1)', hi: 'Bug hunt: Rounding (1)' },
  blocks: [
    { en: 'Boxes are rounded up (`ceil`), full hours down (`floor`), money to two digits. And a number with decimals is never compared before rounding. **Take a value that does not divide evenly.**', hi: 'Dibbe upar round (`ceil`), poore ghante neeche (`floor`), paisa do digits. **Aisi value lo jo barabar na bante.**' },
    { exercise: { task: { en: `**Bug report.** \`roundToFive\`: To the nearest multiple of 5.

\`roundToFive(13)\` gives \`10\`. It should give \`15\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`roundToFive\`: Sabse paas wale 5 ke multiple tak.

\`roundToFive(13)\` \`10\` deta hai. Hona chahiye \`15\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function roundToFive(n) {
  return Math.floor(n / 5) * 5;
}`, solution: `function roundToFive(n) {
  return Math.round(n / 5) * 5;
}`, test: 'return jsx({"f":"roundToFive","args":["12","13","0","97.5"]},["10","15","0","100"]);' } },
    { exercise: { task: { en: `**Bug report.** \`nearestTen\`: Round to the nearest ten; 5 goes up.

\`nearestTen(45)\` gives \`40\`. It should give \`50\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nearestTen\`: Sabse paas ke das tak round; 5 upar.

\`nearestTen(45)\` \`40\` deta hai. Hona chahiye \`50\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nearestTen(n) {
  return Math.floor(n / 10) * 10;
}`, solution: `function nearestTen(n) {
  return Math.round(n / 10) * 10;
}`, test: 'return jsx({"f":"nearestTen","args":["44","45","3"]},["40","50","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`withService\`: A bill plus 10 % service, rounded to whole rupees.

\`withService(99)\` gives \`108\`. It should give \`109\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`withService\`: Bill plus 10 % service, poore rupees mein.

\`withService(99)\` \`108\` deta hai. Hona chahiye \`109\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function withService(bill) {
  return Math.floor(bill * 1.1);
}`, solution: `function withService(bill) {
  return Math.round(bill * 1.1);
}`, test: 'return jsx({"f":"withService","args":["450","99","0"]},["495","109","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`toPaise\`: It gives rupees as whole paise. Round, because \`19.99 * 100\` is not exact: \`Math.round( … )\`.

\`toPaise(19.99)\` gives \`1998\`. It should give \`1999\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`toPaise\`: Rupaye ko poore paise mein do. Round karo, kyunki \`19.99 * 100\` exact nahi: \`Math.round( … )\`.

\`toPaise(19.99)\` \`1998\` deta hai. Hona chahiye \`1999\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function toPaise(rupees) {
  return Math.floor(rupees * 100);
}`, solution: `function toPaise(rupees) {
  return Math.round(rupees * 100);
}`, test: 'return jsx({"f":"toPaise","args":["19.99","0.1","250"]},["1999","10","25000"]);' } },
    { exercise: { task: { en: `**Bug report.** \`digitCount\`: The number of digits with \`Math.log10\`.

\`digitCount(999)\` gives \`4\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`digitCount\`: \`Math.log10\` se digits ki ginti.

\`digitCount(999)\` \`4\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function digitCount(n) {
  return Math.round(Math.log10(n)) + 1;
}`, solution: `function digitCount(n) {
  return Math.floor(Math.log10(n)) + 1;
}`, test: 'return jsx({"f":"digitCount","args":["1","999","1000"]},["1","3","4"]);' } },
    { exercise: { task: { en: `**Bug report.** \`oversText\`: Balls as overs: 47 → \`'7.5'\`.

\`oversText(47)\` gives \`"8.5"\`. It should give \`"7.5"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`oversText\`: Balls ko overs mein: 47 → \`'7.5'\`.

\`oversText(47)\` \`"8.5"\` deta hai. Hona chahiye \`"7.5"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function oversText(b) {
  return \`\${Math.ceil(b / 6)}.\${b % 6}\`;
}`, solution: `function oversText(b) {
  return \`\${Math.floor(b / 6)}.\${b % 6}\`;
}`, test: 'return jsx({"f":"oversText","args":["47","6","0"]},["\\"7.5\\"","\\"1.0\\"","\\"0.0\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`starsHalf\`: A rating like 3.74 is shown in half stars: 3.5.

\`starsHalf(3.75)\` gives \`3.5\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`starsHalf\`: Rating 3.74 aadhe stars mein: 3.5.

\`starsHalf(3.75)\` \`3.5\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function starsHalf(rating) {
  return Math.floor(rating * 2) / 2;
}`, solution: `function starsHalf(rating) {
  return Math.round(rating * 2) / 2;
}`, test: 'return jsx({"f":"starsHalf","args":["3.74","3.75","5","0.2"]},["3.5","4","5","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`tilesNeeded\`: Tiles of \`t\` × \`t\` cm for a floor in cm (cut pieces count as whole ones).

\`tilesNeeded(300, 250, 30)\` gives \`80\`. It should give \`90\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tilesNeeded\`: \`t\` × \`t\` cm tiles, floor cm mein (kate tukde poore ginte hain).

\`tilesNeeded(300, 250, 30)\` \`80\` deta hai. Hona chahiye \`90\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tilesNeeded(w, h, t) {
  return Math.ceil(w / t) * Math.floor(h / t);
}`, solution: `function tilesNeeded(w, h, t) {
  return Math.ceil(w / t) * Math.ceil(h / t);
}`, test: 'return jsx({"f":"tilesNeeded","args":["300, 250, 30","100, 100, 50"]},["90","4"]);' } },
    { exercise: { task: { en: `**Bug report.** \`divideWithRest\`: It gives an object \`{ quotient, rest }\`: 17 and 5 give \`{ quotient: 3, rest: 2 }\`.

\`divideWithRest(17, 5)\` gives \`{ quotient: 4, rest: 2 }\`. It should give \`{ quotient: 3, rest: 2 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`divideWithRest\`: Object \`{ quotient, rest }\` de: 17 aur 5 se \`{ quotient: 3, rest: 2 }\`.

\`divideWithRest(17, 5)\` \`{ quotient: 4, rest: 2 }\` deta hai. Hona chahiye \`{ quotient: 3, rest: 2 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function divideWithRest(a, b) {
  return { quotient: Math.ceil(a / b), rest: a % b };
}`, solution: `function divideWithRest(a, b) {
  return { quotient: Math.floor(a / b), rest: a % b };
}`, test: 'return jsx({"f":"divideWithRest","args":["17, 5","10, 2","3, 7"]},["{ quotient: 3, rest: 2 }","{ quotient: 5, rest: 0 }","{ quotient: 0, rest: 3 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`roundTo\`: It rounds to \`digits\` digits after the point and gives a number.

\`roundTo(2.5, 0)\` gives \`2\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`roundTo\`: Point ke baad \`digits\` digits tak round kare, number de.

\`roundTo(2.5, 0)\` \`2\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function roundTo(x, digits) {
  const f = 10 ** digits;
  return Math.floor(x * f) / f;
}`, solution: `function roundTo(x, digits) {
  const f = 10 ** digits;
  return Math.round(x * f) / f;
}`, test: 'return jsx({"f":"roundTo","args":["3.14159, 2","2.5, 0","10, 3","1234.5678, 1"]},["3.14","3","10","1234.6"]);' } },
    { exercise: { task: { en: `**Bug report.** \`billInPaise\`: It adds two prices in rupees exactly: turn both into paise, add, and give rupees again.

\`billInPaise(19.99, 5.01)\` gives \`24.99\`. It should give \`25\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`billInPaise\`: Do prices (rupaye) ko exact jodo: dono paise banao, jodo, phir rupaye do.

\`billInPaise(19.99, 5.01)\` \`24.99\` deta hai. Hona chahiye \`25\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function billInPaise(a, b) {
  return (Math.floor(a * 100) + Math.round(b * 100)) / 100;
}`, solution: `function billInPaise(a, b) {
  return (Math.round(a * 100) + Math.round(b * 100)) / 100;
}`, test: 'return jsx({"f":"billInPaise","args":["0.1, 0.2","19.99, 5.01","1.1, 2.2"]},["0.3","25","3.3"]);' } },
    { exercise: { task: { en: `**Bug report.** \`callCost\`: Seconds of a call: billed per started minute at \`rate\`, the first \`free\` minutes are free.

\`callCost(125, 1.5, 0)\` gives \`3\`. It should give \`4.5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`callCost\`: Call ke seconds: har shuru minute \`rate\`, pehle \`free\` minutes free.

\`callCost(125, 1.5, 0)\` \`3\` deta hai. Hona chahiye \`4.5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function callCost(s, rate, free) {
  return Math.max(0, Math.floor(s / 60) - free) * rate;
}`, solution: `function callCost(s, rate, free) {
  return Math.max(0, Math.ceil(s / 60) - free) * rate;
}`, test: 'return jsx({"f":"callCost","args":["125, 1.5, 0","61, 2, 5","600, 1, 4"]},["4.5","0","6"]);' } },
    { exercise: { task: { en: `**Bug report.** \`simpleSavings\`: Every month you save \`x\`; how many months until you have \`goal\`, if you already have \`start\`?

\`simpleSavings(1000, 300, 2000)\` gives \`3\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`simpleSavings\`: Har mahine \`x\` bachate ho; \`goal\` tak kitne mahine, \`start\` pehle se hai?

\`simpleSavings(1000, 300, 2000)\` \`3\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function simpleSavings(start, x, goal) {
  return Math.max(0, Math.floor((goal - start) / x));
}`, solution: `function simpleSavings(start, x, goal) {
  return Math.max(0, Math.ceil((goal - start) / x));
}`, test: 'return jsx({"f":"simpleSavings","args":["0, 500, 5000","1000, 300, 2000","900, 50, 800"]},["10","4","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`ageInDays\`: How many days old is somebody after \`years\` years, \`months\` months of 30 days and \`days\` days? A year has 365.25 days; whole number.

\`ageInDays(1, 2, 3)\` gives \`429\`. It should give \`428\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`ageInDays\`: \`years\` saal, 30 din ke \`months\` mahine aur \`days\` din baad kitne din ka? Saal 365.25 din; poora number.

\`ageInDays(1, 2, 3)\` \`429\` deta hai. Hona chahiye \`428\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function ageInDays(years, months, days) {
  return Math.ceil(years * 365.25 + months * 30 + days);
}`, solution: `function ageInDays(years, months, days) {
  return Math.floor(years * 365.25 + months * 30 + days);
}`, test: 'return jsx({"f":"ageInDays","args":["20, 0, 0","1, 2, 3"]},["7305","428"]);' } },
    { exercise: { task: { en: `**Bug report.** \`raisedPrices\`: Every price up by \`percent\`, rounded to whole rupees.

\`raisedPrices([100, 55], 10)\` gives \`[110, 60]\`. It should give \`[110, 61]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`raisedPrices\`: Har price \`percent\` zyada, poore rupaye tak round.

\`raisedPrices([100, 55], 10)\` \`[110, 60]\` deta hai. Hona chahiye \`[110, 61]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function raisedPrices(prices, percent) {
  return prices.map((p) => Math.floor(p * (1 + percent / 100)));
}`, solution: `function raisedPrices(prices, percent) {
  return prices.map((p) => Math.round(p * (1 + percent / 100)));
}`, test: 'return jsx({"f":"raisedPrices","args":["[100, 55], 10","[], 5","[200], 0"]},["[110, 61]","[]","[200]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`totpWindow\`: One-time codes change every 30 seconds: number of the window for a time in ms, and seconds until the next one.

\`totpWindow(1700000000000)\` gives \`[56666667, 10]\`. It should give \`[56666666, 10]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`totpWindow\`: One-time codes har 30 seconds badalte: ms time ka window number, aur agle tak seconds.

\`totpWindow(1700000000000)\` \`[56666667, 10]\` deta hai. Hona chahiye \`[56666666, 10]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function totpWindow(ms) {
  const s = Math.floor(ms / 1000);
  return [Math.round(s / 30), 30 - (s % 30)];
}`, solution: `function totpWindow(ms) {
  const s = Math.floor(ms / 1000);
  return [Math.floor(s / 30), 30 - (s % 30)];
}`, test: 'return jsx({"f":"totpWindow","args":["0","61000","1700000000000"]},["[0, 30]","[2, 29]","[56666666, 10]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`eloUpdate\`: New rating after a game: expected value \`1 / (1 + 10 ** ((b - a) / 400))\`, change \`32 * (result - expected)\`, rounded.

\`eloUpdate(1600, 1400, 0)\` gives \`1575\`. It should give \`1576\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`eloUpdate\`: Game ke baad naya rating: expected \`1 / (1 + 10 ** ((b - a) / 400))\`, badlaav \`32 * (result - expected)\`, rounded.

\`eloUpdate(1600, 1400, 0)\` \`1575\` deta hai. Hona chahiye \`1576\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function eloUpdate(a, b, result) {
  return Math.floor(a + 32 * (result - 1 / (1 + 10 ** ((b - a) / 400))));
}`, solution: `function eloUpdate(a, b, result) {
  return Math.round(a + 32 * (result - 1 / (1 + 10 ** ((b - a) / 400))));
}`, test: 'return jsx({"f":"eloUpdate","args":["1500, 1500, 1","1600, 1400, 0","1200, 1800, 0.5"]},["1516","1576","1215"]);' } },
    { exercise: { task: { en: `**Bug report.** \`readTime\`: \`4 min read\`: 200 words per minute, each picture 12 seconds; rounded up, at least 1.

\`readTime(650, 3)\` gives \`"3 min read"\`. It should give \`"4 min read"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`readTime\`: \`4 min read\`: 200 words per minute, har photo 12 seconds; upar round, kam se kam 1.

\`readTime(650, 3)\` \`"3 min read"\` deta hai. Hona chahiye \`"4 min read"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function readTime(words, pictures) {
  return \`\${Math.max(1, Math.floor(words / 200 + (pictures * 12) / 60))} min read\`;
}`, solution: `function readTime(words, pictures) {
  return \`\${Math.max(1, Math.ceil(words / 200 + (pictures * 12) / 60))} min read\`;
}`, test: 'return jsx({"f":"readTime","args":["650, 3","20, 0","400, 5"]},["\\"4 min read\\"","\\"1 min read\\"","\\"3 min read\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`ballsToOvers\`: Cricket counts in sixes: 47 balls → \`'7.5'\`, 48 → \`'8'\`.

\`ballsToOvers(47)\` gives \`"8.5"\`. It should give \`"7.5"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`ballsToOvers\`: Cricket chhakon mein ginta hai: 47 balls → \`'7.5'\`, 48 → \`'8'\`.

\`ballsToOvers(47)\` \`"8.5"\` deta hai. Hona chahiye \`"7.5"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function ballsToOvers(balls) {
  return balls % 6
    ? \`\${Math.ceil(balls / 6)}.\${balls % 6}\`
    : String(balls / 6);
}`, solution: `function ballsToOvers(balls) {
  return balls % 6
    ? \`\${Math.floor(balls / 6)}.\${balls % 6}\`
    : String(balls / 6);
}`, test: 'return jsx({"f":"ballsToOvers","args":["47","48","0"]},["\\"7.5\\"","\\"8\\"","\\"0\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`projectile\`: How far does a ball fly? \`v² · sin(2a) / 9.81\` for speed \`v\` and angle \`a\` in degrees, one digit.

\`projectile(20, 45)\` gives \`40.7\`. It should give \`40.8\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`projectile\`: Ball kitni door? \`v² · sin(2a) / 9.81\`, speed \`v\`, angle \`a\` degrees, ek digit.

\`projectile(20, 45)\` \`40.7\` deta hai. Hona chahiye \`40.8\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function projectile(v, a) {
  return (
    Math.floor(((v * v * Math.sin((2 * a * Math.PI) / 180)) / 9.81) * 10) /
    10
  );
}`, solution: `function projectile(v, a) {
  return (
    Math.round(((v * v * Math.sin((2 * a * Math.PI) / 180)) / 9.81) * 10) /
    10
  );
}`, test: 'return jsx({"f":"projectile","args":["20, 45","10, 30","5, 0"]},["40.8","8.8","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`paiseText\`: Paise as text: \`123456\` → \`₹1,234.56\`, always two digits.

\`paiseText(123456)\` gives \`"₹1,235.56"\`. It should give \`"₹1,234.56"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`paiseText\`: Paise text mein: \`123456\` → \`₹1,234.56\`, hamesha do digits.

\`paiseText(123456)\` \`"₹1,235.56"\` deta hai. Hona chahiye \`"₹1,234.56"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function paiseText(paise) {
  return \`₹\${Math.ceil(paise / 100).toLocaleString('en-IN')}.\${String(paise % 100).padStart(2, '0')}\`;
}`, solution: `function paiseText(paise) {
  return \`₹\${Math.floor(paise / 100).toLocaleString('en-IN')}.\${String(paise % 100).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"paiseText","args":["123456","5","10000000"]},["\\"₹1,234.56\\"","\\"₹0.05\\"","\\"₹1,00,000.00\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`farePrice\`: Price rises with occupancy: base × (1 + occupancy²), and in the last 3 days 30 % more; rounded to tens.

\`farePrice(3000, 0.9, 2)\` gives \`7050\`. It should give \`7060\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`farePrice\`: Price bharne ke saath badhti: base × (1 + occupancy²), aakhri 3 din 30 % zyada; tens mein round.

\`farePrice(3000, 0.9, 2)\` \`7050\` deta hai. Hona chahiye \`7060\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function farePrice(base, full, days) {
  return (
    Math.floor((base * (1 + full * full) * (days <= 3 ? 1.3 : 1)) / 10) * 10
  );
}`, solution: `function farePrice(base, full, days) {
  return (
    Math.round((base * (1 + full * full) * (days <= 3 ? 1.3 : 1)) / 10) * 10
  );
}`, test: 'return jsx({"f":"farePrice","args":["3000, 0.5, 10","3000, 0.9, 2","2000, 0, 30"]},["3750","7060","2000"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fromPy30\`: \`[xs[i:i + n] for i in range(0, len(xs), n)]\`

\`fromPy30([1, 2, 3, 4, 5], 2)\` gives \`[[1, 2], [3, 4]]\`. It should give \`[[1, 2], [3, 4], [5]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy30\`: \`[xs[i:i + n] for i in range(0, len(xs), n)]\`

\`fromPy30([1, 2, 3, 4, 5], 2)\` \`[[1, 2], [3, 4]]\` deta hai. Hona chahiye \`[[1, 2], [3, 4], [5]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy30(xs, n) {
  return Array.from({ length: Math.floor(xs.length / n) }, (_, i) =>
    xs.slice(i * n, i * n + n),
  );
}`, solution: `function fromPy30(xs, n) {
  return Array.from({ length: Math.ceil(xs.length / n) }, (_, i) =>
    xs.slice(i * n, i * n + n),
  );
}`, test: 'return jsx({"f":"fromPy30","args":["[1, 2, 3, 4, 5], 2","[], 3"]},["[[1, 2], [3, 4], [5]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`circle\`: It gives \`{ area, around }\` of a circle, both rounded to whole numbers.

\`circle(10)\` gives \`{ area: 314, around: 62 }\`. It should give \`{ area: 314, around: 63 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`circle\`: Circle ka \`{ area, around }\` de, dono poore number mein round.

\`circle(10)\` \`{ area: 314, around: 62 }\` deta hai. Hona chahiye \`{ area: 314, around: 63 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function circle(radius) {
  return {
    area: Math.round(Math.PI * radius ** 2),
    around: Math.floor(2 * Math.PI * radius),
  };
}`, solution: `function circle(radius) {
  return {
    area: Math.round(Math.PI * radius ** 2),
    around: Math.round(2 * Math.PI * radius),
  };
}`, test: 'return jsx({"f":"circle","args":["1","10","0"]},["{ area: 3, around: 6 }","{ area: 314, around: 63 }","{ area: 0, around: 0 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`teamsOfTwo\`: Neighbours in pairs; somebody left over is alone.

\`teamsOfTwo(['A', 'B', 'C'])\` gives \`[["A", "B"]]\`. It should give \`[["A", "B"], ["C"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`teamsOfTwo\`: Padosi pairs mein; bacha hua akela.

\`teamsOfTwo(['A', 'B', 'C'])\` \`[["A", "B"]]\` deta hai. Hona chahiye \`[["A", "B"], ["C"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function teamsOfTwo(names) {
  return Array.from({ length: Math.floor(names.length / 2) }, (_, i) =>
    names.slice(i * 2, i * 2 + 2),
  );
}`, solution: `function teamsOfTwo(names) {
  return Array.from({ length: Math.ceil(names.length / 2) }, (_, i) =>
    names.slice(i * 2, i * 2 + 2),
  );
}`, test: `return jsx({"f":"teamsOfTwo","args":["['A', 'B', 'C']","['A', 'B']","[]"]},["[[\\"A\\", \\"B\\"], [\\"C\\"]]","[[\\"A\\", \\"B\\"]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`fareFor\`: A taxi: 30 for the first km, 12 for each further started km, at night (22 to 5 o'clock) 25 % more, rounded.

\`fareFor(0.8, 23)\` gives \`37\`. It should give \`38\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fareFor\`: Taxi: pehle km 30, har agla shuru km 12, raat (22 se 5 baje) 25 % zyada, rounded.

\`fareFor(0.8, 23)\` \`37\` deta hai. Hona chahiye \`38\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fareFor(km, hour) {
  return Math.floor(
    (30 + Math.max(0, Math.ceil(km) - 1) * 12) *
      (hour >= 22 || hour < 5 ? 1.25 : 1),
  );
}`, solution: `function fareFor(km, hour) {
  return Math.round(
    (30 + Math.max(0, Math.ceil(km) - 1) * 12) *
      (hour >= 22 || hour < 5 ? 1.25 : 1),
  );
}`, test: 'return jsx({"f":"fareFor","args":["5.2, 14","0.8, 23","3, 4"]},["90","38","68"]);' } },
    { exercise: { task: { en: `**Bug report.** \`planetWeight\`: Weight on other planets with factors \`{ Mars: 0.38 }\`, one digit, sorted from light to heavy.

\`planetWeight(60, { Mars: 0.38, Jupiter: 2.53, Moon: 0.17 })\` gives \`[["Moon", 10.2], ["Mars", 22.8], ["Jupiter", 151.7]]\`. It should give \`[["Moon", 10.2], ["Mars", 22.8], ["Jupiter", 151.8]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`planetWeight\`: Doosre planets par wazan, factors \`{ Mars: 0.38 }\`, ek digit, halke se bhaari.

\`planetWeight(60, { Mars: 0.38, Jupiter: 2.53, Moon: 0.17 })\` \`[["Moon", 10.2], ["Mars", 22.8], ["Jupiter", 151.7]]\` deta hai. Hona chahiye \`[["Moon", 10.2], ["Mars", 22.8], ["Jupiter", 151.8]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function planetWeight(kg, f) {
  return Object.entries(f)
    .map(([p, x]) => [p, Math.floor(kg * x * 10) / 10])
    .sort((a, b) => a[1] - b[1]);
}`, solution: `function planetWeight(kg, f) {
  return Object.entries(f)
    .map(([p, x]) => [p, Math.round(kg * x * 10) / 10])
    .sort((a, b) => a[1] - b[1]);
}`, test: 'return jsx({"f":"planetWeight","args":["60, { Mars: 0.38, Jupiter: 2.53, Moon: 0.17 }","1, {}"]},["[[\\"Moon\\", 10.2], [\\"Mars\\", 22.8], [\\"Jupiter\\", 151.8]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`deliveryFee\`: Up to 2 km 20, each further started km 8; in rain × 1.5; from an order of 400 on free up to 5 km.

\`deliveryFee(3.2, false, 100)\` gives \`28\`. It should give \`36\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`deliveryFee\`: 2 km tak 20, har agla shuru km 8; baarish mein × 1.5; 400 ke order se 5 km tak free.

\`deliveryFee(3.2, false, 100)\` \`28\` deta hai. Hona chahiye \`36\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function deliveryFee(km, rain, order) {
  return order >= 400 && km <= 5
    ? 0
    : (20 + Math.max(0, Math.floor(km - 2)) * 8) * (rain ? 1.5 : 1);
}`, solution: `function deliveryFee(km, rain, order) {
  return order >= 400 && km <= 5
    ? 0
    : (20 + Math.max(0, Math.ceil(km - 2)) * 8) * (rain ? 1.5 : 1);
}`, test: 'return jsx({"f":"deliveryFee","args":["3.2, false, 100","3.2, true, 100","4, false, 500","8, false, 500"]},["36","54","0","68"]);' } },
    { exercise: { task: { en: `**Bug report.** \`dailyInterest\`: Savings interest: the sum of all end-of-day balances × yearly percent / 365, two digits.

\`dailyInterest([10000, 10000, 12000], 3.5)\` gives \`3.06\`. It should give \`3.07\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`dailyInterest\`: Savings byaaj: saare din ke ant ke balances ka jod × saalana percent / 365, do digits.

\`dailyInterest([10000, 10000, 12000], 3.5)\` \`3.06\` deta hai. Hona chahiye \`3.07\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function dailyInterest(days, percent) {
  return (
    Math.floor(
      ((days.reduce((a, b) => a + b, 0) * percent) / 100 / 365) * 100,
    ) / 100
  );
}`, solution: `function dailyInterest(days, percent) {
  return (
    Math.round(
      ((days.reduce((a, b) => a + b, 0) * percent) / 100 / 365) * 100,
    ) / 100
  );
}`, test: 'return jsx({"f":"dailyInterest","args":["[10000, 10000, 12000], 3.5","[], 4"]},["3.07","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cropSquare\`: The biggest square out of the middle of a picture: \`{ x, y, size }\` (whole numbers, rounded down).

\`cropSquare(1080, 1921)\` gives \`{ x: 0, y: 421, size: 1080 }\`. It should give \`{ x: 0, y: 420, size: 1080 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cropSquare\`: Photo ke beech se sabse bada square: \`{ x, y, size }\` (poore numbers, neeche round).

\`cropSquare(1080, 1921)\` \`{ x: 0, y: 421, size: 1080 }\` deta hai. Hona chahiye \`{ x: 0, y: 420, size: 1080 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cropSquare(w, h) {
  const size = Math.min(w, h);
  return {
    x: Math.floor((w - size) / 2),
    y: Math.ceil((h - size) / 2),
    size,
  };
}`, solution: `function cropSquare(w, h) {
  const size = Math.min(w, h);
  return {
    x: Math.floor((w - size) / 2),
    y: Math.floor((h - size) / 2),
    size,
  };
}`, test: 'return jsx({"f":"cropSquare","args":["4000, 3000","1080, 1921","50, 50"]},[["{ x: 500, y: 0, size: 3000 }","{ size: 3000, x: 500, y: 0 }"],["{ x: 0, y: 420, size: 1080 }","{ size: 1080, x: 0, y: 420 }"],["{ x: 0, y: 0, size: 50 }","{ size: 50, x: 0, y: 0 }"]]);' } },
  ],
};
