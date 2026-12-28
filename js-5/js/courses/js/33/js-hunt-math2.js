export default {
  id: 'js-hunt-math2',
  title: { en: 'Bug hunt: the wrong sign (2)', hi: 'Bug hunt: Galat sign (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`lossRatio\`: Paid claims / premiums in percent for each year \`{ year: [premiums, claims] }\`, rounded.

\`lossRatio({ 2024: [1000, 650], 2025: [2000, 2200] })\` gives \`{ 2024: 101, 2025: 101 }\`. It should give \`{ 2024: 65, 2025: 110 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lossRatio\`: Har saal \`{ year: [premiums, claims] }\`: claims / premiums percent, rounded.

\`lossRatio({ 2024: [1000, 650], 2025: [2000, 2200] })\` \`{ 2024: 101, 2025: 101 }\` deta hai. Hona chahiye \`{ 2024: 65, 2025: 110 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lossRatio(y) {
  return Object.fromEntries(
    Object.entries(y).map(([k, [p, c]]) => [k, Math.round(c / p + 100)]),
  );
}`, solution: `function lossRatio(y) {
  return Object.fromEntries(
    Object.entries(y).map(([k, [p, c]]) => [k, Math.round((c / p) * 100)]),
  );
}`, test: 'return jsx({"f":"lossRatio","args":["{ 2024: [1000, 650], 2025: [2000, 2200] }","{}"]},["{ 2024: 65, 2025: 110 }","{}"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sumGrid\`: It adds all numbers of a grid (a list of lists).

\`sumGrid([[1, 2], [3, 4]])\` gives \`-10\`. It should give \`10\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sumGrid\`: Grid (lists ki list) ke saare numbers jode.

\`sumGrid([[1, 2], [3, 4]])\` \`-10\` deta hai. Hona chahiye \`10\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sumGrid(grid) {
  let sum = 0;
  for (const row of grid) {
    for (const n of row) {
      sum -= n;
    }
  }
  return sum;
}`, solution: `function sumGrid(grid) {
  let sum = 0;
  for (const row of grid) {
    for (const n of row) {
      sum += n;
    }
  }
  return sum;
}`, test: 'return jsx({"f":"sumGrid","args":["[[1, 2], [3, 4]]","[[5]]","[]"]},["10","5","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`paintNeeded\`: Litres of paint: walls \`[w, h]\` minus \`openings\` m², two coats, 10 m² per litre, rounded up.

\`paintNeeded([[4, 3], [5, 3]], 3)\` gives \`3\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`paintNeeded\`: Paint litres: deewarein \`[w, h]\` minus \`openings\` m², do coat, 10 m² per litre, upar round.

\`paintNeeded([[4, 3], [5, 3]], 3)\` \`3\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function paintNeeded(walls, openings) {
  return Math.ceil(
    (walls.reduce((s, [w, h]) => s + w * h, 0) - openings + 2) / 10,
  );
}`, solution: `function paintNeeded(walls, openings) {
  return Math.ceil(
    ((walls.reduce((s, [w, h]) => s + w * h, 0) - openings) * 2) / 10,
  );
}`, test: 'return jsx({"f":"paintNeeded","args":["[[4, 3], [5, 3]], 3","[[1, 1]], 0"]},["5","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`reorderPoint\`: Order again when the stock reaches: use per day × delivery days + safety stock. How many days until then (rounded down)?

\`reorderPoint(100, 10, 5, 20)\` gives \`300\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`reorderPoint\`: Order tab jab stock itna: roz ka use × delivery din + safety stock. Tab tak kitne din (neeche round)?

\`reorderPoint(100, 10, 5, 20)\` \`300\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function reorderPoint(stock, perDay, lead, safety) {
  return Math.max(
    0,
    Math.floor((stock - (perDay * lead + safety)) * perDay),
  );
}`, solution: `function reorderPoint(stock, perDay, lead, safety) {
  return Math.max(
    0,
    Math.floor((stock - (perDay * lead + safety)) / perDay),
  );
}`, test: 'return jsx({"f":"reorderPoint","args":["100, 10, 5, 20","50, 10, 5, 20"]},["3","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`readability\`: Flesch score: \`206.835 - 1.015 * words/sentences - 84.6 * syllables/words\`, rounded.

\`readability(100, 10, 130)\` gives \`-918\`. It should give \`87\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`readability\`: Flesch score: \`206.835 - 1.015 * words/sentences - 84.6 * syllables/words\`, rounded.

\`readability(100, 10, 130)\` \`-918\` deta hai. Hona chahiye \`87\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function readability(words, sentences, syllables) {
  return Math.round(
    206.835 - 1.015 * (words * sentences) - 84.6 * (syllables / words),
  );
}`, solution: `function readability(words, sentences, syllables) {
  return Math.round(
    206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words),
  );
}`, test: 'return jsx({"f":"readability","args":["100, 10, 130","50, 1, 120"]},["87","-47"]);' } },
    { exercise: { task: { en: `**Bug report.** \`diceRoll\`: Computer dice that can be repeated (for tests and replays): \`s = (s × 48271) % 2147483647\`, the number is \`1 + s % 6\`. Give \`n\` rolls for a start value.

\`diceRoll(1, 6)\` gives \`[3, 4, 5, 6, 1, 2]\`. It should give \`[2, 1, 1, 2, 2, 6]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`diceRoll\`: Dohrane layak computer dice (tests aur replays ke liye): \`s = (s × 48271) % 2147483647\`, number \`1 + s % 6\`. Start value ke \`n\` rolls do.

\`diceRoll(1, 6)\` \`[3, 4, 5, 6, 1, 2]\` deta hai. Hona chahiye \`[2, 1, 1, 2, 2, 6]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function diceRoll(seed, n) {
  let s = seed;
  return Array.from({ length: n }, () => {
    s = (s + 48271) % 2147483647;
    return 1 + (s % 6);
  });
}`, solution: `function diceRoll(seed, n) {
  let s = seed;
  return Array.from({ length: n }, () => {
    s = (s * 48271) % 2147483647;
    return 1 + (s % 6);
  });
}`, test: 'return jsx({"f":"diceRoll","args":["1, 6","2026, 4","5, 0"]},["[2, 1, 1, 2, 2, 6]","[5, 3, 1, 5]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`electricityBill\`: Units up to 100 cost 3 each, the next 100 cost 5 each, everything above 8 each.

\`electricityBill(50)\` gives \`53\`. It should give \`150\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`electricityBill\`: 100 units tak 3 har ek, agle 100 par 5, uske upar 8.

\`electricityBill(50)\` \`53\` deta hai. Hona chahiye \`150\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function electricityBill(units) {
  if (units <= 100) return units + 3;
  if (units <= 200) return 300 + (units - 100) * 5;
  return 800 + (units - 200) * 8;
}`, solution: `function electricityBill(units) {
  if (units <= 100) return units * 3;
  if (units <= 200) return 300 + (units - 100) * 5;
  return 800 + (units - 200) * 8;
}`, test: 'return jsx({"f":"electricityBill","args":["50","150","250","100"]},["150","550","1200","300"]);' } },
    { exercise: { task: { en: `**Bug report.** \`finePerKm\`: Too fast: up to 10 km/h over 500, up to 20 1000, more 2000, in front of schools double.

\`finePerKm(65, 60, false)\` gives \`501\`. It should give \`500\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`finePerKm\`: Zyada speed: 10 km/h tak 500, 20 tak 1000, zyada 2000, school ke saamne double.

\`finePerKm(65, 60, false)\` \`501\` deta hai. Hona chahiye \`500\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function finePerKm(speed, limit, school) {
  const d = speed - limit;
  return d <= 0
    ? 0
    : (d <= 10 ? 500 : d <= 20 ? 1000 : 2000) + (school ? 2 : 1);
}`, solution: `function finePerKm(speed, limit, school) {
  const d = speed - limit;
  return d <= 0
    ? 0
    : (d <= 10 ? 500 : d <= 20 ? 1000 : 2000) * (school ? 2 : 1);
}`, test: 'return jsx({"f":"finePerKm","args":["65, 60, false","85, 60, true","50, 60, false"]},["500","4000","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`whoOwes\`: Expenses \`{ name, paid }\`, everybody shares equally: how much must each still pay (+) or get (−)? Object.

\`whoOwes([{ name: 'A', paid: 300 }, { name: 'B', paid: 0 }, { name: 'C', paid: 0 }])\` gives \`{ A: 600, B: 900, C: 900 }\`. It should give \`{ A: -200, B: 100, C: 100 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`whoOwes\`: Kharche \`{ name, paid }\`, sab barabar: kise kitna dena (+) ya milna (−)? Object.

\`whoOwes([{ name: 'A', paid: 300 }, { name: 'B', paid: 0 }, { name: 'C', paid: 0 }])\` \`{ A: 600, B: 900, C: 900 }\` deta hai. Hona chahiye \`{ A: -200, B: 100, C: 100 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function whoOwes(list) {
  const share = list.reduce((s, p) => s + p.paid, 0) * list.length;
  return Object.fromEntries(list.map((p) => [p.name, share - p.paid]));
}`, solution: `function whoOwes(list) {
  const share = list.reduce((s, p) => s + p.paid, 0) / list.length;
  return Object.fromEntries(list.map((p) => [p.name, share - p.paid]));
}`, test: `return jsx({"f":"whoOwes","args":["[{ name: 'A', paid: 300 }, { name: 'B', paid: 0 }, { name: 'C', paid: 0 }]","[{ name: 'X', paid: 50 }]"]},["{ A: -200, B: 100, C: 100 }","{ X: 0 }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`visibleRange\`: **Virtual scrolling**: a list with \`count\` rows of \`row\` px in a window of \`height\` px, scrolled by \`top\` px. Which rows must exist? \`[first, last]\`, with 2 extra rows on each side, never outside the list.

\`visibleRange(1000, 20, 100, 0)\` gives \`[0, 999]\`. It should give \`[0, 6]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`visibleRange\`: **Virtual scrolling**: \`count\` rows, har \`row\` px, window \`height\` px, \`top\` px scroll. Kaunsi rows honi chahiye? \`[first, last]\`, dono taraf 2 extra, list se bahar nahi.

\`visibleRange(1000, 20, 100, 0)\` \`[0, 999]\` deta hai. Hona chahiye \`[0, 6]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function visibleRange(count, row, height, top) {
  return [
    Math.max(0, Math.floor(top / row) - 2),
    Math.min(count - 1, Math.ceil((top + height) * row) - 1 + 2),
  ];
}`, solution: `function visibleRange(count, row, height, top) {
  return [
    Math.max(0, Math.floor(top / row) - 2),
    Math.min(count - 1, Math.ceil((top + height) / row) - 1 + 2),
  ];
}`, test: 'return jsx({"f":"visibleRange","args":["1000, 20, 100, 0","1000, 20, 100, 400","10, 20, 100, 100"]},["[0, 6]","[18, 26]","[3, 9]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isbn10\`: Valid ISBN-10? Digits × 10, 9, 8 … 1, sum divisible by 11; the last may be \`X\` (10).

\`isbn10('0306406152')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isbn10\`: Valid ISBN-10? Digits × 10, 9, 8 … 1, jod 11 se divisible; aakhri \`X\` (10) ho sakta hai.

\`isbn10('0306406152')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isbn10(t) {
  return (
    /^\\d{9}[\\dX]$/.test(t) &&
    [...t].reduce(
      (s, c, i) => s + (c === 'X' ? 10 : Number(c)) + (10 - i),
      0,
    ) %
      11 ===
      0
  );
}`, solution: `function isbn10(t) {
  return (
    /^\\d{9}[\\dX]$/.test(t) &&
    [...t].reduce(
      (s, c, i) => s + (c === 'X' ? 10 : Number(c)) * (10 - i),
      0,
    ) %
      11 ===
      0
  );
}`, test: `return jsx({"f":"isbn10","args":["'0306406152'","'0306406153'","'043942089X'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`averageOfAll\`: Any number of values, but values that are no numbers are ignored. Nothing usable: 0.

\`averageOfAll(1, 'x', 3)\` gives \`8\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`averageOfAll\`: Kitni bhi values, par jo number nahi unhe chhodo. Kuch na ho: 0.

\`averageOfAll(1, 'x', 3)\` \`8\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function averageOfAll(...values) {
  const numbers = values.filter((v) => typeof v === 'number');
  if (numbers.length === 0) return 0;
  return numbers.reduce((a, b) => a + b) * numbers.length;
}`, solution: `function averageOfAll(...values) {
  const numbers = values.filter((v) => typeof v === 'number');
  if (numbers.length === 0) return 0;
  return numbers.reduce((a, b) => a + b) / numbers.length;
}`, test: `return jsx({"f":"averageOfAll","args":["1, 'x', 3","","'a'"]},["2","0","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`exchangeSpread\`: A bank buys below and sells above the middle rate by \`spread\` %: what does somebody get who changes \`amount\` of rupees into dollars and at once back? Two digits.

\`exchangeSpread(90000, 90, 1)\` gives \`882.18\`. It should give \`88217.82\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`exchangeSpread\`: Bank middle rate se \`spread\` % kam mein khareedta, zyada mein bechta hai: rupees → dollars → wapas, kitna mila? Do digits.

\`exchangeSpread(90000, 90, 1)\` \`882.18\` deta hai. Hona chahiye \`88217.82\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function exchangeSpread(amount, rate, spread) {
  return (
    Math.round(
      (amount / (rate * (1 + spread * 100))) *
        rate *
        (1 - spread / 100) *
        100,
    ) / 100
  );
}`, solution: `function exchangeSpread(amount, rate, spread) {
  return (
    Math.round(
      (amount / (rate * (1 + spread / 100))) *
        rate *
        (1 - spread / 100) *
        100,
    ) / 100
  );
}`, test: 'return jsx({"f":"exchangeSpread","args":["90000, 90, 1","1000, 80, 0"]},["88217.82","1000"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cosineSim\`: Similarity of two vectors: dot product / lengths, three digits; a zero vector gives 0.

\`cosineSim([1, 0], [1, 1])\` gives \`1.061\`. It should give \`0.707\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cosineSim\`: Do vectors ki similarity: dot product / lengths, teen digits; zero vector 0.

\`cosineSim([1, 0], [1, 1])\` \`1.061\` deta hai. Hona chahiye \`0.707\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cosineSim(a, b) {
  const dot = (x, y) => x.reduce((s, v, i) => s + v + y[i], 0);
  const n = Math.sqrt(dot(a, a) * dot(b, b));
  return n ? Math.round((dot(a, b) / n) * 1000) / 1000 : 0;
}`, solution: `function cosineSim(a, b) {
  const dot = (x, y) => x.reduce((s, v, i) => s + v * y[i], 0);
  const n = Math.sqrt(dot(a, a) * dot(b, b));
  return n ? Math.round((dot(a, b) / n) * 1000) / 1000 : 0;
}`, test: 'return jsx({"f":"cosineSim","args":["[1, 0], [1, 1]","[1, 2], [2, 4]","[0, 0], [1, 1]"]},["0.707","1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`turnText\`: Directions from headings: change of −180 to 180: under 20 \`'straight on'\`, right/left, over 120 \`'sharp right'\`.

\`turnText(0, 90)\` gives \`"sharp left"\`. It should give \`"right"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`turnText\`: Headings se directions: badlaav −180 se 180: 20 se kam \`'straight on'\`, right/left, 120 se zyada \`'sharp right'\`.

\`turnText(0, 90)\` \`"sharp left"\` deta hai. Hona chahiye \`"right"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function turnText(from, to) {
  const d = (to - from + 540) / 360 - 180;
  if (Math.abs(d) < 20) return 'straight on';
  return \`\${Math.abs(d) > 120 ? 'sharp ' : ''}\${d > 0 ? 'right' : 'left'}\`;
}`, solution: `function turnText(from, to) {
  const d = ((to - from + 540) % 360) - 180;
  if (Math.abs(d) < 20) return 'straight on';
  return \`\${Math.abs(d) > 120 ? 'sharp ' : ''}\${d > 0 ? 'right' : 'left'}\`;
}`, test: 'return jsx({"f":"turnText","args":["0, 90","350, 5","90, 300","10, 330"]},["\\"right\\"","\\"straight on\\"","\\"sharp left\\"","\\"left\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`pickWeighted\`: Prizes \`{ name, weight }\` and a number \`r\` from 0 to 1: which prize falls on it?

\`pickWeighted([{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.05)\` gives \`"pen"\`. It should give \`"car"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pickWeighted\`: Prizes \`{ name, weight }\` aur 0 se 1 ka number \`r\`: kaunsa prize?

\`pickWeighted([{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.05)\` \`"pen"\` deta hai. Hona chahiye \`"car"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pickWeighted(prizes, r) {
  let x = r * prizes.reduce((s, p) => s + p.weight, 0);
  for (const p of prizes) {
    x += p.weight;
    if (x < 0) return p.name;
  }
  return prizes.at(-1).name;
}`, solution: `function pickWeighted(prizes, r) {
  let x = r * prizes.reduce((s, p) => s + p.weight, 0);
  for (const p of prizes) {
    x -= p.weight;
    if (x < 0) return p.name;
  }
  return prizes.at(-1).name;
}`, test: `return jsx({"f":"pickWeighted","args":["[{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.05","[{ name: 'car', weight: 1 }, { name: 'pen', weight: 9 }], 0.5"]},["\\"car\\"","\\"pen\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`movingAverage\`: The average of the last \`k\` values from the k-th on, two digits.

\`movingAverage([1, 2, 3, 4], 2)\` gives \`[15000, 25000, 35000]\`. It should give \`[1.5, 2.5, 3.5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`movingAverage\`: k-ve se aage aakhri \`k\` values ka average, do digits.

\`movingAverage([1, 2, 3, 4], 2)\` \`[15000, 25000, 35000]\` deta hai. Hona chahiye \`[1.5, 2.5, 3.5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function movingAverage(list, k) {
  return list
    .slice(k - 1)
    .map(
      (_, i) =>
        Math.round(
          (list.slice(i, i + k).reduce((a, b) => a + b) / k) * 100,
        ) * 100,
    );
}`, solution: `function movingAverage(list, k) {
  return list
    .slice(k - 1)
    .map(
      (_, i) =>
        Math.round(
          (list.slice(i, i + k).reduce((a, b) => a + b) / k) * 100,
        ) / 100,
    );
}`, test: 'return jsx({"f":"movingAverage","args":["[1, 2, 3, 4], 2","[5, 5], 2","[1], 3"]},["[1.5, 2.5, 3.5]","[5]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`difference\`: Many bookings \`[from, to, people]\` on days 0 to n−1 (both days included): people per day, in O(n + bookings) with a list of differences.

\`difference(5, [[0, 2, 10], [1, 3, 5]])\` gives \`[10, 15, 15, 25, 30]\`. It should give \`[10, 15, 15, 5, 0]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`difference\`: Kai bookings \`[from, to, people]\`, din 0 se n−1 (dono din shaamil): har din log, differences ki list se O(n + bookings).

\`difference(5, [[0, 2, 10], [1, 3, 5]])\` \`[10, 15, 15, 25, 30]\` deta hai. Hona chahiye \`[10, 15, 15, 5, 0]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function difference(n, bookings) {
  const d = Array(n + 1).fill(0);
  for (const [a, b, p] of bookings) {
    d[a] += p;
    d[b + 1] += p;
  }
  let sum = 0;
  return d.slice(0, n).map((x) => (sum += x));
}`, solution: `function difference(n, bookings) {
  const d = Array(n + 1).fill(0);
  for (const [a, b, p] of bookings) {
    d[a] += p;
    d[b + 1] -= p;
  }
  let sum = 0;
  return d.slice(0, n).map((x) => (sum += x));
}`, test: 'return jsx({"f":"difference","args":["5, [[0, 2, 10], [1, 3, 5]]","2, []"]},["[10, 15, 15, 5, 0]","[0, 0]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`nextPrime\`: The first prime number that is bigger than \`n\`.

\`nextPrime(13)\` gives \`14\`. It should give \`17\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nextPrime\`: \`n\` se bada pehla prime number.

\`nextPrime(13)\` \`14\` deta hai. Hona chahiye \`17\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nextPrime(n) {
  for (let p = Math.max(2, n + 1); ; p++) {
    let ok = true;
    for (let d = 2; d * d <= p; d++)
      if (p / d === 0) {
        ok = false;
        break;
      }
    if (ok) return p;
  }
}`, solution: `function nextPrime(n) {
  for (let p = Math.max(2, n + 1); ; p++) {
    let ok = true;
    for (let d = 2; d * d <= p; d++)
      if (p % d === 0) {
        ok = false;
        break;
      }
    if (ok) return p;
  }
}`, test: 'return jsx({"f":"nextPrime","args":["10","13","0"]},["11","17","2"]);' } },
    { exercise: { task: { en: `**Bug report.** \`expiresSoon\`: Food \`{ name, until }\` (ISO): what goes bad within \`days\` from \`today\` (already bad ones, too), soonest first.

\`expiresSoon([{ name: 'Milk', until: '2026-01-03' }, { name: 'Rice', until: '2027-01-01' }, { name: 'Bread', until: '2026-01-01' }], '2026-01-02', 2)\` gives \`["Bread"]\`. It should give \`["Bread", "Milk"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`expiresSoon\`: Khana \`{ name, until }\` (ISO): \`today\` se \`days\` mein kya kharab (kharab ho chuka bhi), pehle wala pehle.

\`expiresSoon([{ name: 'Milk', until: '2026-01-03' }, { name: 'Rice', until: '2027-01-01' }, { name: 'Bread', until: '2026-01-01' }], '2026-01-02', 2)\` \`["Bread"]\` deta hai. Hona chahiye \`["Bread", "Milk"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function expiresSoon(food, today, days) {
  return food
    .filter(
      (f) => (Date.parse(f.until) - Date.parse(today)) * 864e5 <= days,
    )
    .sort((a, b) => (a.until < b.until ? -1 : 1))
    .map((f) => f.name);
}`, solution: `function expiresSoon(food, today, days) {
  return food
    .filter(
      (f) => (Date.parse(f.until) - Date.parse(today)) / 864e5 <= days,
    )
    .sort((a, b) => (a.until < b.until ? -1 : 1))
    .map((f) => f.name);
}`, test: `return jsx({"f":"expiresSoon","args":["[{ name: 'Milk', until: '2026-01-03' }, { name: 'Rice', until: '2027-01-01' }, { name: 'Bread', until: '2026-01-01' }], '2026-01-02', 2","[], '2026-01-01', 1"]},["[\\"Bread\\", \\"Milk\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`errorBar\`: Measured values: average ± standard error (\`s / √n\`, s with n − 1) as \`'5.0 ± 0.6'\`.

\`errorBar([4, 5, 6])\` gives \`"5.0 ± 0.0"\`. It should give \`"5.0 ± 0.6"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`errorBar\`: Naape values: average ± standard error (\`s / √n\`, s mein n − 1) \`'5.0 ± 0.6'\` jaisa.

\`errorBar([4, 5, 6])\` \`"5.0 ± 0.0"\` deta hai. Hona chahiye \`"5.0 ± 0.6"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function errorBar(v) {
  const m = v.reduce((a, b) => a + b) / v.length;
  const s = Math.sqrt(
    v.reduce((a, b) => a + (b - m) * 2, 0) / (v.length - 1),
  );
  return \`\${m.toFixed(1)} ± \${(s / Math.sqrt(v.length)).toFixed(1)}\`;
}`, solution: `function errorBar(v) {
  const m = v.reduce((a, b) => a + b) / v.length;
  const s = Math.sqrt(
    v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1),
  );
  return \`\${m.toFixed(1)} ± \${(s / Math.sqrt(v.length)).toFixed(1)}\`;
}`, test: 'return jsx({"f":"errorBar","args":["[4, 5, 6]","[10, 10]"]},["\\"5.0 ± 0.6\\"","\\"10.0 ± 0.0\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`emiSchedule\`: The first \`n\` months of a loan: \`{ interest, principal, left }\` with the monthly rate \`r\` % and the payment \`emi\`, all rounded to rupees.

\`emiSchedule(1000, 2, 520, 1)\` gives \`[{ interest: 10, principal: 510, left: 490 }]\`. It should give \`[{ interest: 20, principal: 500, left: 500 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`emiSchedule\`: Loan ke pehle \`n\` mahine: \`{ interest, principal, left }\`, monthly rate \`r\` %, payment \`emi\`, sab rupees mein.

\`emiSchedule(1000, 2, 520, 1)\` \`[{ interest: 10, principal: 510, left: 490 }]\` deta hai. Hona chahiye \`[{ interest: 20, principal: 500, left: 500 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function emiSchedule(loan, r, emi, n) {
  return Array.from({ length: n }, () => {
    const interest = Math.round((loan + r) / 100);
    const principal = emi - interest;
    loan -= principal;
    return { interest, principal, left: loan };
  });
}`, solution: `function emiSchedule(loan, r, emi, n) {
  return Array.from({ length: n }, () => {
    const interest = Math.round((loan * r) / 100);
    const principal = emi - interest;
    loan -= principal;
    return { interest, principal, left: loan };
  });
}`, test: 'return jsx({"f":"emiSchedule","args":["100000, 1, 8885, 2","1000, 2, 520, 1"]},[["[{ interest: 1000, principal: 7885, left: 92115 }, { interest: 921, principal: 7964, left: 84151 }]","[{ interest: 1000, left: 92115, principal: 7885 }, { interest: 921, left: 84151, principal: 7964 }]"],["[{ interest: 20, principal: 500, left: 500 }]","[{ interest: 20, left: 500, principal: 500 }]"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`deliveryDate\`: Working days from Monday to Friday: order date (ISO) plus \`n\` working days; after 14 o'clock one more.

\`deliveryDate('2026-01-02', 10, 1)\` gives \`"2026-01-03"\`. It should give \`"2026-01-05"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`deliveryDate\`: Monday se Friday working days: order date (ISO) plus \`n\` working days; 14 baje ke baad ek zyada.

\`deliveryDate('2026-01-02', 10, 1)\` \`"2026-01-03"\` deta hai. Hona chahiye \`"2026-01-05"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function deliveryDate(iso, hour, n) {
  const d = new Date(\`\${iso}T00:00Z\`);
  let left = n + (hour >= 14 ? 1 : 0);
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (d.getUTCDay() / 6) left--;
  }
  return d.toISOString().slice(0, 10);
}`, solution: `function deliveryDate(iso, hour, n) {
  const d = new Date(\`\${iso}T00:00Z\`);
  let left = n + (hour >= 14 ? 1 : 0);
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (d.getUTCDay() % 6) left--;
  }
  return d.toISOString().slice(0, 10);
}`, test: `return jsx({"f":"deliveryDate","args":["'2026-01-02', 10, 1","'2026-01-02', 15, 1","'2026-01-05', 9, 3"]},["\\"2026-01-05\\"","\\"2026-01-06\\"","\\"2026-01-08\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`sqlGroup\`: \`SELECT city, COUNT(*) AS n, AVG(marks) AS avg FROM students GROUP BY city ORDER BY city\`

\`sqlGroup([{ city: 'Pune', marks: 50 }, { city: 'Goa', marks: 90 }, { city: 'Pune', marks: 40 }])\` gives \`[{ city: "Goa", n: 1, avg: 90 }, { city: "Pune", n: 2, avg: 180 }]\`. It should give \`[{ city: "Goa", n: 1, avg: 90 }, { city: "Pune", n: 2, avg: 45 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sqlGroup\`: \`SELECT city, COUNT(*) AS n, AVG(marks) AS avg FROM students GROUP BY city ORDER BY city\`

\`sqlGroup([{ city: 'Pune', marks: 50 }, { city: 'Goa', marks: 90 }, { city: 'Pune', marks: 40 }])\` \`[{ city: "Goa", n: 1, avg: 90 }, { city: "Pune", n: 2, avg: 180 }]\` deta hai. Hona chahiye \`[{ city: "Goa", n: 1, avg: 90 }, { city: "Pune", n: 2, avg: 45 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sqlGroup(students) {
  return [...Map.groupBy(students, (s) => s.city)]
    .map(([city, rows]) => ({
      city,
      n: rows.length,
      avg: rows.reduce((a, r) => a + r.marks, 0) * rows.length,
    }))
    .sort((a, b) => a.city.localeCompare(b.city));
}`, solution: `function sqlGroup(students) {
  return [...Map.groupBy(students, (s) => s.city)]
    .map(([city, rows]) => ({
      city,
      n: rows.length,
      avg: rows.reduce((a, r) => a + r.marks, 0) / rows.length,
    }))
    .sort((a, b) => a.city.localeCompare(b.city));
}`, test: `return jsx({"f":"sqlGroup","args":["[{ city: 'Pune', marks: 50 }, { city: 'Goa', marks: 90 }, { city: 'Pune', marks: 40 }]","[]"]},[["[{ city: \\"Goa\\", n: 1, avg: 90 }, { city: \\"Pune\\", n: 2, avg: 45 }]","[{ avg: 90, city: \\"Goa\\", n: 1 }, { avg: 45, city: \\"Pune\\", n: 2 }]"],"[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`waterPlan\`: Drink \`litres\` between \`from\` and \`to\` o'clock, one glass (0.25 l) at even distances, the first at \`from\`: the times as \`'8:00'\`.

\`waterPlan(1, 8, 14)\` gives \`["8:00", "26:00", "44:00", "62:00"]\`. It should give \`["8:00", "10:00", "12:00", "14:00"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`waterPlan\`: \`from\` se \`to\` baje ke beech \`litres\` paani, glass 0.25 l, barabar fasle, pehla \`from\` par: times \`'8:00'\`.

\`waterPlan(1, 8, 14)\` \`["8:00", "26:00", "44:00", "62:00"]\` deta hai. Hona chahiye \`["8:00", "10:00", "12:00", "14:00"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function waterPlan(litres, from, to) {
  const n = Math.ceil(litres / 0.25);
  return Array.from({ length: n }, (_, i) => {
    const m = Math.round(from * 60 + i * (to - from) * 60 * (n - 1));
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
}`, solution: `function waterPlan(litres, from, to) {
  const n = Math.ceil(litres / 0.25);
  return Array.from({ length: n }, (_, i) => {
    const m = Math.round(from * 60 + (i * (to - from) * 60) / (n - 1));
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
}`, test: 'return jsx({"f":"waterPlan","args":["1, 8, 14","0.5, 10, 11"]},["[\\"8:00\\", \\"10:00\\", \\"12:00\\", \\"14:00\\"]","[\\"10:00\\", \\"11:00\\"]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`seatsDhondt\`: Divide \`n\` seats by votes (D'Hondt): each seat to the biggest \`votes / (seats + 1)\`.

\`seatsDhondt({ A: 100, B: 80, C: 30 }, 8)\` gives \`{ A: 8, B: 0, C: 0 }\`. It should give \`{ A: 4, B: 3, C: 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`seatsDhondt\`: \`n\` seats votes se baanto (D'Hondt): har seat sabse bade \`votes / (seats + 1)\` ko.

\`seatsDhondt({ A: 100, B: 80, C: 30 }, 8)\` \`{ A: 8, B: 0, C: 0 }\` deta hai. Hona chahiye \`{ A: 4, B: 3, C: 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function seatsDhondt(votes, n) {
  const s = Object.fromEntries(Object.keys(votes).map((k) => [k, 0]));
  for (let i = 0; i < n; i++)
    s[
      Object.keys(votes).reduce((a, b) =>
        votes[b] / (s[b] + 1) > votes[a] * (s[a] + 1) ? b : a,
      )
    ]++;
  return s;
}`, solution: `function seatsDhondt(votes, n) {
  const s = Object.fromEntries(Object.keys(votes).map((k) => [k, 0]));
  for (let i = 0; i < n; i++)
    s[
      Object.keys(votes).reduce((a, b) =>
        votes[b] / (s[b] + 1) > votes[a] / (s[a] + 1) ? b : a,
      )
    ]++;
  return s;
}`, test: 'return jsx({"f":"seatsDhondt","args":["{ A: 100, B: 80, C: 30 }, 8","{ X: 5 }, 2"]},["{ A: 4, B: 3, C: 1 }","{ X: 2 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`nightsAndPrice\`: Hotel: nights from \`arrive\` to \`leave\`; nights before Saturday and Sunday (Fri, Sat) cost 1.5 times \`price\`. \`{ nights, total }\`

\`nightsAndPrice('2026-01-15', '2026-01-18', 1000)\` gives \`{ nights: 3, total: 1500 }\`. It should give \`{ nights: 3, total: 4000 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nightsAndPrice\`: Hotel: \`arrive\` se \`leave\` tak raatein; Friday aur Saturday ki raat 1.5 guna \`price\`. \`{ nights, total }\`

\`nightsAndPrice('2026-01-15', '2026-01-18', 1000)\` \`{ nights: 3, total: 1500 }\` deta hai. Hona chahiye \`{ nights: 3, total: 4000 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nightsAndPrice(arrive, leave, price) {
  let nights = 0;
  let total = 0;
  for (let t = Date.parse(arrive); t < Date.parse(leave); t += 86400000) {
    nights++;
    total = price * ([5, 6].includes(new Date(t).getUTCDay()) ? 1.5 : 1);
  }
  return { nights, total };
}`, solution: `function nightsAndPrice(arrive, leave, price) {
  let nights = 0;
  let total = 0;
  for (let t = Date.parse(arrive); t < Date.parse(leave); t += 86400000) {
    nights++;
    total += price * ([5, 6].includes(new Date(t).getUTCDay()) ? 1.5 : 1);
  }
  return { nights, total };
}`, test: `return jsx({"f":"nightsAndPrice","args":["'2026-01-15', '2026-01-18', 1000","'2026-01-12', '2026-01-13', 500"]},["{ nights: 3, total: 4000 }","{ nights: 1, total: 500 }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`correlation\`: How strongly do two rows go together? Pearson's r, two digits.

\`correlation([1, 2, 3], [3, 2, 1])\` gives \`0.99\`. It should give \`-1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`correlation\`: Do qataarein kitni saath chalti hain? Pearson ka r, do digits.

\`correlation([1, 2, 3], [3, 2, 1])\` \`0.99\` deta hai. Hona chahiye \`-1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function correlation(x, y) {
  const avg = (l) => l.reduce((a, b) => a + b) * l.length;
  const [a, b] = [avg(x), avg(y)];
  const top = x.reduce((s, v, i) => s + (v - a) * (y[i] - b), 0);
  const d = (l, m) => Math.sqrt(l.reduce((s, v) => s + (v - m) ** 2, 0));
  return Math.round((top / (d(x, a) * d(y, b))) * 100) / 100;
}`, solution: `function correlation(x, y) {
  const avg = (l) => l.reduce((a, b) => a + b) / l.length;
  const [a, b] = [avg(x), avg(y)];
  const top = x.reduce((s, v, i) => s + (v - a) * (y[i] - b), 0);
  const d = (l, m) => Math.sqrt(l.reduce((s, v) => s + (v - m) ** 2, 0));
  return Math.round((top / (d(x, a) * d(y, b))) * 100) / 100;
}`, test: 'return jsx({"f":"correlation","args":["[1, 2, 3], [2, 4, 6]","[1, 2, 3], [3, 2, 1]","[1, 2, 3, 4], [1, 3, 2, 4]"]},["1","-1","0.8"]);' } },
    { exercise: { task: { en: `**Bug report.** \`spanningTree\`: Connect all villages as cheaply as possible: roads \`[a, b, cost]\`. Total cost (Kruskal: always the cheapest road that joins two groups).

\`spanningTree([['A', 'B', 4], ['B', 'C', 2], ['A', 'C', 3], ['C', 'D', 5]])\` gives \`5\`. It should give \`10\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`spanningTree\`: Saare gaon sabse saste mein jodo: roads \`[a, b, cost]\`. Kul cost (Kruskal: hamesha sabse sasti road jo do groups jode).

\`spanningTree([['A', 'B', 4], ['B', 'C', 2], ['A', 'C', 3], ['C', 'D', 5]])\` \`5\` deta hai. Hona chahiye \`10\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function spanningTree(roads) {
  const up = {};
  const top = (x) =>
    up[x] === undefined || up[x] === x ? x : (up[x] = top(up[x]));
  let sum = 0;
  for (const [a, b, c] of roads.toSorted((x, y) => x[2] - y[2])) {
    const x = top(a);
    const y = top(b);
    if (x !== y) {
      up[x] = y;
      sum = c;
    }
  }
  return sum;
}`, solution: `function spanningTree(roads) {
  const up = {};
  const top = (x) =>
    up[x] === undefined || up[x] === x ? x : (up[x] = top(up[x]));
  let sum = 0;
  for (const [a, b, c] of roads.toSorted((x, y) => x[2] - y[2])) {
    const x = top(a);
    const y = top(b);
    if (x !== y) {
      up[x] = y;
      sum += c;
    }
  }
  return sum;
}`, test: `return jsx({"f":"spanningTree","args":["[['A', 'B', 4], ['B', 'C', 2], ['A', 'C', 3], ['C', 'D', 5]]","[['X', 'Y', 7]]"]},["10","7"]);` } },
    { exercise: { task: { en: `**Bug report.** \`mapCluster\`: Pins \`[lat, lng]\` in boxes of \`size\` degrees: list of \`[count, average lat, average lng]\`, biggest first (two digits).

\`mapCluster([[18.51, 73.81], [18.53, 73.83], [19.1, 72.9]], 0.5)\` gives \`[[2, 1.19, 1.74], [1, 1.19, 1.73]]\`. It should give \`[[2, 18.52, 73.82], [1, 19.1, 72.9]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mapCluster\`: Pins \`[lat, lng]\` \`size\` degree ke dabbon mein: \`[count, average lat, average lng]\`, bada pehle (do digits).

\`mapCluster([[18.51, 73.81], [18.53, 73.83], [19.1, 72.9]], 0.5)\` \`[[2, 1.19, 1.74], [1, 1.19, 1.73]]\` deta hai. Hona chahiye \`[[2, 18.52, 73.82], [1, 19.1, 72.9]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mapCluster(pins, size) {
  const m = {};
  for (const [a, b] of pins)
    (m[\`\${Math.floor(a / size)},\${Math.floor(b / size)}\`] ??= []).push([
      a,
      b,
    ]);
  const avg = (l, i) =>
    Math.round(l.reduce((s, p) => s + p[i], 0) / l.length + 100) / 100;
  return Object.values(m)
    .map((l) => [l.length, avg(l, 0), avg(l, 1)])
    .sort((a, b) => b[0] - a[0]);
}`, solution: `function mapCluster(pins, size) {
  const m = {};
  for (const [a, b] of pins)
    (m[\`\${Math.floor(a / size)},\${Math.floor(b / size)}\`] ??= []).push([
      a,
      b,
    ]);
  const avg = (l, i) =>
    Math.round((l.reduce((s, p) => s + p[i], 0) / l.length) * 100) / 100;
  return Object.values(m)
    .map((l) => [l.length, avg(l, 0), avg(l, 1)])
    .sort((a, b) => b[0] - a[0]);
}`, test: 'return jsx({"f":"mapCluster","args":["[[18.51, 73.81], [18.53, 73.83], [19.1, 72.9]], 0.5","[], 1"]},["[[2, 18.52, 73.82], [1, 19.1, 72.9]]","[]"]);' } },
  ],
};
