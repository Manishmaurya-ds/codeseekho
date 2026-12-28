export default {
  id: 'js-hunt-one1',
  title: { en: 'Bug hunt: one too many, one too few (1)', hi: 'Bug hunt: Ek zyada, ek kam (1)' },
  blocks: [
    { en: 'The most frequent mistake of all (*off by one*): lists begin at 0, people count from 1, the last index is `length - 1`. **Try it with a list of one element.**', hi: 'Sabse aam galti (*off by one*): lists 0 se, log 1 se ginte hain, aakhri index `length - 1`. **Ek element wali list se try karo.**' },
    { exercise: { task: { en: `**Bug report.** \`takeFirst\`: The first \`n\` elements.

\`takeFirst([1, 2, 3, 4], 2)\` gives \`[1]\`. It should give \`[1, 2]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`takeFirst\`: Pehle \`n\` elements.

\`takeFirst([1, 2, 3, 4], 2)\` \`[1]\` deta hai. Hona chahiye \`[1, 2]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function takeFirst(list, n) {
  return list.slice(0, n - 1);
}`, solution: `function takeFirst(list, n) {
  return list.slice(0, n);
}`, test: 'return jsx({"f":"takeFirst","args":["[1, 2, 3, 4], 2","[1], 5","[1, 2], 0"]},["[1, 2]","[1]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sameEnds\`: It says whether a text begins and ends with the same letter.

\`sameEnds('level')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sameEnds\`: Kya text same akshar se shuru aur khatam hota hai?

\`sameEnds('level')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sameEnds(text) {
  return text[0] === text.at(-2);
}`, solution: `function sameEnds(text) {
  return text[0] === text.at(-1);
}`, test: `return jsx({"f":"sameEnds","args":["'level'","'India'","'a'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`lastOf\`: It gives the last element, or null for an empty list.

\`lastOf([1, 2, 3])\` gives \`2\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lastOf\`: Aakhri element, khaali list par null.

\`lastOf([1, 2, 3])\` \`2\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lastOf(list) {
  return list.length ? list.at(-2) : null;
}`, solution: `function lastOf(list) {
  return list.length ? list.at(-1) : null;
}`, test: `return jsx({"f":"lastOf","args":["[1, 2, 3]","[]","['x']"]},["3","null","\\"x\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`firstThree\`: The first three letters in capitals, like the codes of airports.

\`firstThree('delhi')\` gives \`"DE"\`. It should give \`"DEL"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`firstThree\`: Pehle teen akshar bade, airport codes jaise.

\`firstThree('delhi')\` \`"DE"\` deta hai. Hona chahiye \`"DEL"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function firstThree(city) {
  return city.slice(0, 3 - 1).toUpperCase();
}`, solution: `function firstThree(city) {
  return city.slice(0, 3).toUpperCase();
}`, test: `return jsx({"f":"firstThree","args":["'delhi'","'Goa'","'xy'"]},["\\"DEL\\"","\\"GOA\\"","\\"XY\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`beforeAt\`: It gives the part of an e-mail before the \`@\`, or an empty text when there is none.

\`beforeAt('asha@mail.in')\` gives \`"ash"\`. It should give \`"asha"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`beforeAt\`: E-mail ka \`@\` se pehle ka hissa, na ho toh khaali text.

\`beforeAt('asha@mail.in')\` \`"ash"\` deta hai. Hona chahiye \`"asha"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function beforeAt(mail) {
  const i = mail.indexOf('@');
  return i === -1 ? '' : mail.slice(0, i - 1);
}`, solution: `function beforeAt(mail) {
  const i = mail.indexOf('@');
  return i === -1 ? '' : mail.slice(0, i);
}`, test: `return jsx({"f":"beforeAt","args":["'asha@mail.in'","'nothing'","'@x'"]},["\\"asha\\"","\\"\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`wordChain\`: Does each word begin with the last letter of the one before?

\`wordChain(['tea', 'apple', 'egg'])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`wordChain\`: Kya har word pichhle ke aakhri letter se shuru?

\`wordChain(['tea', 'apple', 'egg'])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function wordChain(words) {
  return words.every((w, i) => i === 0 || w[0] === words[i - 1].at(-2));
}`, solution: `function wordChain(words) {
  return words.every((w, i) => i === 0 || w[0] === words[i - 1].at(-1));
}`, test: `return jsx({"f":"wordChain","args":["['tea', 'apple', 'egg']","['a', 'b']","['x']"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`stars\`: It gives a text with \`n\` stars, built in a loop.

\`stars(3)\` gives \`"**"\`. It should give \`"***"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`stars\`: Loop se bana \`n\` stars ka text de.

\`stars(3)\` \`"**"\` deta hai. Hona chahiye \`"***"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function stars(n) {
  let text = '';
  for (let i = 1; i < n; i++) {
    text += '*';
  }
  return text;
}`, solution: `function stars(n) {
  let text = '';
  for (let i = 0; i < n; i++) {
    text += '*';
  }
  return text;
}`, test: 'return jsx({"f":"stars","args":["3","0","7"]},["\\"***\\"","\\"\\"","\\"*******\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`rabbits\`: Pairs of rabbits: each pair has a new pair every month from its second month on. Pairs after \`n\` months (start 1).

\`rabbits(5)\` gives \`8\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`rabbits\`: Khargosh pairs: har pair doosre mahine se har mahine naya pair. \`n\` mahine baad pairs (shuru 1).

\`rabbits(5)\` \`8\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function rabbits(n) {
  let a = 1;
  let b = 1;
  for (let i = 1; i < n; i++) [a, b] = [b, a + b];
  return b;
}`, solution: `function rabbits(n) {
  let a = 0;
  let b = 1;
  for (let i = 1; i < n; i++) [a, b] = [b, a + b];
  return b;
}`, test: 'return jsx({"f":"rabbits","args":["1","5","12"]},["1","5","144"]);' } },
    { exercise: { task: { en: `**Bug report.** \`pigLatin\`: A word with a vowel first gets \`way\` at the end; otherwise the consonants before the first vowel go to the end, plus \`ay\`.

\`pigLatin('string')\` gives \`"ingstay"\`. It should give \`"ingstray"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pigLatin\`: Vowel se shuru word ke ant mein \`way\`; warna pehle vowel se pehle ke consonants ant mein, plus \`ay\`.

\`pigLatin('string')\` \`"ingstay"\` deta hai. Hona chahiye \`"ingstray"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pigLatin(w) {
  const i = w.search(/[aeiou]/);
  return i <= 0 ? \`\${w}way\` : \`\${w.slice(i) + w.slice(0, i - 1)}ay\`;
}`, solution: `function pigLatin(w) {
  const i = w.search(/[aeiou]/);
  return i <= 0 ? \`\${w}way\` : \`\${w.slice(i) + w.slice(0, i)}ay\`;
}`, test: `return jsx({"f":"pigLatin","args":["'apple'","'string'","'tea'"]},["\\"appleway\\"","\\"ingstray\\"","\\"eatay\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`oxfordList\`: \`'A, B, and C'\`, \`'A and B'\`, \`'A'\`.

\`oxfordList(['A', 'B', 'C'])\` gives \`"A, B, and B"\`. It should give \`"A, B, and C"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`oxfordList\`: \`'A, B, and C'\`, \`'A and B'\`, \`'A'\`.

\`oxfordList(['A', 'B', 'C'])\` \`"A, B, and B"\` deta hai. Hona chahiye \`"A, B, and C"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function oxfordList(l) {
  return l.length < 3
    ? l.join(' and ')
    : \`\${l.slice(0, -1).join(', ')}, and \${l.at(-2)}\`;
}`, solution: `function oxfordList(l) {
  return l.length < 3
    ? l.join(' and ')
    : \`\${l.slice(0, -1).join(', ')}, and \${l.at(-1)}\`;
}`, test: `return jsx({"f":"oxfordList","args":["['A', 'B', 'C']","['A', 'B']","[]"]},["\\"A, B, and C\\"","\\"A and B\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`repeatAction\`: It calls \`make(i)\` for i = 0 … n-1 and collects the results in a list.

\`repeatAction(3, (i) => i * i)\` gives \`[1, 4]\`. It should give \`[0, 1, 4]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`repeatAction\`: i = 0 … n-1 ke liye \`make(i)\` bulaye aur results list mein rakhe.

\`repeatAction(3, (i) => i * i)\` \`[1, 4]\` deta hai. Hona chahiye \`[0, 1, 4]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function repeatAction(n, make) {
  const list = [];
  for (let i = 1; i < n; i++) {
    list.push(make(i));
  }
  return list;
}`, solution: `function repeatAction(n, make) {
  const list = [];
  for (let i = 0; i < n; i++) {
    list.push(make(i));
  }
  return list;
}`, test: 'return jsx({"f":"repeatAction","args":["3, (i) => i * i","2, (i) => `row ${i + 1}`","0, (i) => i"]},["[0, 1, 4]","[\\"row 1\\", \\"row 2\\"]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`animalAlert\`: Collars send steps per hour. An alarm if the last value is less than half of the average of the ones before.

\`animalAlert([100, 120, 110, 40])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`animalAlert\`: Collar har ghante steps bhejta hai. Alarm agar aakhri value pehle walon ke average ke aadhe se kam.

\`animalAlert([100, 120, 110, 40])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function animalAlert(v) {
  return (
    v.length > 1 &&
    v.at(-2) < v.slice(0, -1).reduce((a, b) => a + b) / (v.length - 1) / 2
  );
}`, solution: `function animalAlert(v) {
  return (
    v.length > 1 &&
    v.at(-1) < v.slice(0, -1).reduce((a, b) => a + b) / (v.length - 1) / 2
  );
}`, test: 'return jsx({"f":"animalAlert","args":["[100, 120, 110, 40]","[100, 90]","[5]"]},["true","false","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`urlPath\`: \`'/2026/01/heavy-rain-in-goa'\` from ISO date and title (small, only letters and digits, at most 5 words).

\`urlPath('2025-11-30', 'One two three four five six')\` gives \`"/2025/11/one-two-three-four"\`. It should give \`"/2025/11/one-two-three-four-five"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`urlPath\`: ISO date aur title se \`'/2026/01/heavy-rain-in-goa'\` (chhote, sirf letters aur digits, zyada se zyada 5 words).

\`urlPath('2025-11-30', 'One two three four five six')\` \`"/2025/11/one-two-three-four"\` deta hai. Hona chahiye \`"/2025/11/one-two-three-four-five"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function urlPath(d, t) {
  return \`/\${d.slice(0, 4)}/\${d.slice(5, 7)}/\${(t.toLowerCase().match(/[a-z0-9]+/g) ?? []).slice(0, 5 - 1).join('-')}\`;
}`, solution: `function urlPath(d, t) {
  return \`/\${d.slice(0, 4)}/\${d.slice(5, 7)}/\${(t.toLowerCase().match(/[a-z0-9]+/g) ?? []).slice(0, 5).join('-')}\`;
}`, test: `return jsx({"f":"urlPath","args":["'2026-01-07', 'Heavy rain in Goa!'","'2025-11-30', 'One two three four five six'"]},["\\"/2026/01/heavy-rain-in-goa\\"","\\"/2025/11/one-two-three-four-five\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`paywall\`: How many free articles are left of \`max\` in this month? \`read\` = ISO dates of what was read.

\`paywall(['2026-01-03', '2026-01-20', '2025-12-30'], '2026-01-25', 3)\` gives \`3\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`paywall\`: Is mahine \`max\` mein se kitne free articles bache? \`read\` = padhe hue ki ISO dates.

\`paywall(['2026-01-03', '2026-01-20', '2025-12-30'], '2026-01-25', 3)\` \`3\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function paywall(read, today, max) {
  return Math.max(
    0,
    max -
      read.filter((d) => d.slice(0, 7 - 1) === today.slice(0, 7)).length,
  );
}`, solution: `function paywall(read, today, max) {
  return Math.max(
    0,
    max - read.filter((d) => d.slice(0, 7) === today.slice(0, 7)).length,
  );
}`, test: `return jsx({"f":"paywall","args":["['2026-01-03', '2026-01-20', '2025-12-30'], '2026-01-25', 3","[], '2026-01-01', 5","['2026-01-01', '2026-01-01'], '2026-01-02', 1"]},["1","5","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`hash32\`: A small hash for texts: start with 5381, for each sign \`h = imul(h, 33) ^ code\`, at the end \`h >>> 0\`.

\`hash32('a')\` gives \`5381\`. It should give \`177604\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`hash32\`: Texts ke liye chhota hash: 5381 se shuru, har sign par \`h = imul(h, 33) ^ code\`, ant mein \`h >>> 0\`.

\`hash32('a')\` \`5381\` deta hai. Hona chahiye \`177604\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function hash32(text) {
  let h = 5381;
  for (let i = 1; i < text.length; i++)
    h = Math.imul(h, 33) ^ text.charCodeAt(i);
  return h >>> 0;
}`, solution: `function hash32(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++)
    h = Math.imul(h, 33) ^ text.charCodeAt(i);
  return h >>> 0;
}`, test: `return jsx({"f":"hash32","args":["'a'","'hello'","''"]},["177604","178056679","5381"]);` } },
    { exercise: { task: { en: `**Bug report.** \`savings\`: You start with \`amount\` and get \`rate\` percent each year. How much after \`years\` years? Rounded to whole rupees.

\`savings(1000, 10, 2)\` gives \`1100\`. It should give \`1210\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`savings\`: \`amount\` se shuru, har saal \`rate\` percent. \`years\` saal baad kitna? Poore rupaye mein round.

\`savings(1000, 10, 2)\` \`1100\` deta hai. Hona chahiye \`1210\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function savings(amount, rate, years) {
  for (let i = 1; i < years; i++) {
    amount += (amount * rate) / 100;
  }
  return Math.round(amount);
}`, solution: `function savings(amount, rate, years) {
  for (let i = 0; i < years; i++) {
    amount += (amount * rate) / 100;
  }
  return Math.round(amount);
}`, test: 'return jsx({"f":"savings","args":["1000, 10, 2","500, 7, 10","100, 5, 0"]},["1210","984","100"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fromPy16\`: \`Counter(s).most_common(2)\` (equal counts: who came first)

\`fromPy16('banana')\` gives \`[["a", 3]]\`. It should give \`[["a", 3], ["n", 2]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy16\`: \`Counter(s).most_common(2)\` (barabar ho toh jo pehle aaya)

\`fromPy16('banana')\` \`[["a", 3]]\` deta hai. Hona chahiye \`[["a", 3], ["n", 2]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy16(s) {
  const m = new Map();
  for (const c of s) m.set(c, (m.get(c) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, 2 - 1);
}`, solution: `function fromPy16(s) {
  const m = new Map();
  for (const c of s) m.set(c, (m.get(c) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, 2);
}`, test: `return jsx({"f":"fromPy16","args":["'banana'","'abab'","'z'"]},["[[\\"a\\", 3], [\\"n\\", 2]]","[[\\"a\\", 2], [\\"b\\", 2]]","[[\\"z\\", 1]]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`passwordTries\`: The list contains the typed passwords. It gives the number of the try (from 1) that was right, or \`'locked'\` when the first three are wrong.

\`passwordTries(['key'], 'key')\` gives \`"locked"\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`passwordTries\`: List mein likhe passwords. Kaunsi koshish (1 se) sahi thi, ya pehli teen galat ho toh \`'locked'\`.

\`passwordTries(['key'], 'key')\` \`"locked"\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function passwordTries(typed, right) {
  for (let i = 1; i < 3 && i < typed.length; i++) {
    if (typed[i] === right) return i + 1;
  }
  return 'locked';
}`, solution: `function passwordTries(typed, right) {
  for (let i = 0; i < 3 && i < typed.length; i++) {
    if (typed[i] === right) return i + 1;
  }
  return 'locked';
}`, test: `return jsx({"f":"passwordTries","args":["['a', 'key'], 'key'","['x', 'y', 'z', 'key'], 'key'","['key'], 'key'"]},["2","\\"locked\\"","1"]);` } },
    { exercise: { task: { en: `**Bug report.** \`salesPerMonth\`: Sales \`{ date: '2026-01-15', amount }\`: the sum for each month \`'2026-01'\`.

\`salesPerMonth([{ date: '2026-01-15', amount: 5 }, { date: '2026-01-20', amount: 7 }, { date: '2026-02-01', amount: 1 }])\` gives \`{ "2026-0": 13 }\`. It should give \`{ "2026-01": 12, "2026-02": 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`salesPerMonth\`: Sales \`{ date: '2026-01-15', amount }\`: har month \`'2026-01'\` ka jod.

\`salesPerMonth([{ date: '2026-01-15', amount: 5 }, { date: '2026-01-20', amount: 7 }, { date: '2026-02-01', amount: 1 }])\` \`{ "2026-0": 13 }\` deta hai. Hona chahiye \`{ "2026-01": 12, "2026-02": 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function salesPerMonth(sales) {
  const r = {};
  for (const { date, amount } of sales) {
    const m = date.slice(0, 7 - 1);
    r[m] = (r[m] ?? 0) + amount;
  }
  return r;
}`, solution: `function salesPerMonth(sales) {
  const r = {};
  for (const { date, amount } of sales) {
    const m = date.slice(0, 7);
    r[m] = (r[m] ?? 0) + amount;
  }
  return r;
}`, test: `return jsx({"f":"salesPerMonth","args":["[{ date: '2026-01-15', amount: 5 }, { date: '2026-01-20', amount: 7 }, { date: '2026-02-01', amount: 1 }]","[]"]},["{ \\"2026-01\\": 12, \\"2026-02\\": 1 }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`waitingMoves\`: The waiting list: \`booked\` names in \`seats\` places, the rest waits. \`cancel\` lists who gives up, in this order. Give \`{ seats, waiting }\` at the end.

\`waitingMoves(['a', 'b', 'c', 'd', 'e'], 3, ['b', 'd'])\` gives \`{ seats: ["a", "c"], waiting: [] }\`. It should give \`{ seats: ["a", "c", "e"], waiting: [] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`waitingMoves\`: Waiting list: \`booked\` naam, \`seats\` jagah, baaki wait. \`cancel\` mein kaun chhodta hai, is order mein. Ant mein \`{ seats, waiting }\`.

\`waitingMoves(['a', 'b', 'c', 'd', 'e'], 3, ['b', 'd'])\` \`{ seats: ["a", "c"], waiting: [] }\` deta hai. Hona chahiye \`{ seats: ["a", "c", "e"], waiting: [] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function waitingMoves(booked, seats, cancel) {
  const left = booked.filter((n) => !cancel.includes(n));
  return { seats: left.slice(0, seats - 1), waiting: left.slice(seats) };
}`, solution: `function waitingMoves(booked, seats, cancel) {
  const left = booked.filter((n) => !cancel.includes(n));
  return { seats: left.slice(0, seats), waiting: left.slice(seats) };
}`, test: `return jsx({"f":"waitingMoves","args":["['a', 'b', 'c', 'd', 'e'], 3, ['b', 'd']","['a'], 2, []"]},["{ seats: [\\"a\\", \\"c\\", \\"e\\"], waiting: [] }","{ seats: [\\"a\\"], waiting: [] }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`findPair\`: It searches two **different positions** in the list whose numbers add up to \`sum\`, and gives them as \`[i, j]\` (the first pair found), or null.

\`findPair([2, 7, 11], 9)\` gives \`null\`. It should give \`[0, 1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`findPair\`: List mein do **alag positions** dhoondho jinke numbers ka jod \`sum\` ho, \`[i, j]\` do (pehla pair), ya null.

\`findPair([2, 7, 11], 9)\` \`null\` deta hai. Hona chahiye \`[0, 1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function findPair(list, sum) {
  for (let i = 1; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] + list[j] === sum) return [i, j];
    }
  }
  return null;
}`, solution: `function findPair(list, sum) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] + list[j] === sum) return [i, j];
    }
  }
  return null;
}`, test: 'return jsx({"f":"findPair","args":["[2, 7, 11], 9","[1, 2], 10","[5, 1, 5], 10"]},["[0, 1]","null","[0, 2]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`runLength\`: A simple compression: \`'aaabcc'\` gives \`'a3b1c2'\`.

\`runLength('aaabcc')\` gives \`"a2b1c2"\`. It should give \`"a3b1c2"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`runLength\`: Simple compression: \`'aaabcc'\` se \`'a3b1c2'\`.

\`runLength('aaabcc')\` \`"a2b1c2"\` deta hai. Hona chahiye \`"a3b1c2"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function runLength(text) {
  let result = '';
  for (let i = 1; i < text.length;) {
    let n = 1;
    while (text[i + n] === text[i]) n++;
    result += text[i] + n;
    i += n;
  }
  return result;
}`, solution: `function runLength(text) {
  let result = '';
  for (let i = 0; i < text.length;) {
    let n = 1;
    while (text[i + n] === text[i]) n++;
    result += text[i] + n;
    i += n;
  }
  return result;
}`, test: `return jsx({"f":"runLength","args":["'aaabcc'","'x'","''"]},["\\"a3b1c2\\"","\\"x1\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`countPairs\`: How many pairs of positions in the list have equal values? \`[1, 1, 1]\` has 3 pairs.

\`countPairs([1, 1, 1])\` gives \`1\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countPairs\`: List mein kitne position pairs ki values barabar? \`[1, 1, 1]\` mein 3 pairs.

\`countPairs([1, 1, 1])\` \`1\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countPairs(list) {
  let count = 0;
  for (let i = 1; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] === list[j]) count++;
    }
  }
  return count;
}`, solution: `function countPairs(list) {
  let count = 0;
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] === list[j]) count++;
    }
  }
  return count;
}`, test: 'return jsx({"f":"countPairs","args":["[1, 1, 1]","[1, 2, 3]","[4, 4, 5, 5]"]},["3","0","2"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bestRun\`: It gives the length of the longest run of equal neighbours: \`[1, 1, 2, 2, 2]\` gives 3.

\`bestRun([])\` gives \`1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bestRun\`: Barabar padosiyon ki sabse lambi line ki length: \`[1, 1, 2, 2, 2]\` se 3.

\`bestRun([])\` \`1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bestRun(list) {
  let best = 1;
  let run = 0;
  for (let i = 0; i < list.length; i++) {
    run = i > 0 && list[i] === list[i - 1] ? run + 1 : 1;
    if (run > best) best = run;
  }
  return best;
}`, solution: `function bestRun(list) {
  let best = 0;
  let run = 0;
  for (let i = 0; i < list.length; i++) {
    run = i > 0 && list[i] === list[i - 1] ? run + 1 : 1;
    if (run > best) best = run;
  }
  return best;
}`, test: 'return jsx({"f":"bestRun","args":["[1, 1, 2, 2, 2]","[]","[7, 8, 9]"]},["3","0","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`pathLength\`: The length of a way over several points, two digits.

\`pathLength([[0, 0], [3, 4], [3, 10]])\` gives \`0\`. It should give \`11\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pathLength\`: Kai points ke raaste ki lambai, do digits.

\`pathLength([[0, 0], [3, 4], [3, 10]])\` \`0\` deta hai. Hona chahiye \`11\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pathLength(p) {
  return (
    Math.round(
      p
        .slice(0)
        .reduce(
          (s, [x, y], i) => s + Math.hypot(x - p[i][0], y - p[i][1]),
          0,
        ) * 100,
    ) / 100
  );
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
    { exercise: { task: { en: `**Bug report.** \`maxWater\`: Walls with these heights stand 1 m apart. Between which two fits the most water (smaller height × distance)?

\`maxWater([1, 1])\` gives \`0\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`maxWater\`: In heights ki deewarein 1 m door. Kin do ke beech sabse zyada paani (chhoti height × doori)?

\`maxWater([1, 1])\` \`0\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function maxWater(h) {
  let a = 1;
  let b = h.length - 1;
  let best = 0;
  while (a < b) {
    best = Math.max(best, Math.min(h[a], h[b]) * (b - a));
    if (h[a] < h[b]) a++;
    else b--;
  }
  return best;
}`, solution: `function maxWater(h) {
  let a = 0;
  let b = h.length - 1;
  let best = 0;
  while (a < b) {
    best = Math.max(best, Math.min(h[a], h[b]) * (b - a));
    if (h[a] < h[b]) a++;
    else b--;
  }
  return best;
}`, test: 'return jsx({"f":"maxWater","args":["[1, 8, 6, 2, 5, 4, 8, 3, 7]","[1, 1]","[4, 3, 2, 1, 4]"]},["49","1","16"]);' } },
    { exercise: { task: { en: `**Bug report.** \`trending\`: Tags of the last hour against the hour before: growth \`now / (before + 1)\`; the best \`n\` with at least 3 uses now.

\`trending({ goa: 10, tea: 4, x: 2 }, { goa: 9 }, 2)\` gives \`["tea"]\`. It should give \`["tea", "goa"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`trending\`: Aakhri ghante ke tags vs usse pehle: \`now / (before + 1)\`; best \`n\`, abhi kam se kam 3 baar.

\`trending({ goa: 10, tea: 4, x: 2 }, { goa: 9 }, 2)\` \`["tea"]\` deta hai. Hona chahiye \`["tea", "goa"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function trending(now, before, n) {
  return Object.keys(now)
    .filter((t) => now[t] >= 3)
    .sort(
      (a, b) =>
        now[b] / ((before[b] ?? 0) + 1) - now[a] / ((before[a] ?? 0) + 1),
    )
    .slice(0, n - 1);
}`, solution: `function trending(now, before, n) {
  return Object.keys(now)
    .filter((t) => now[t] >= 3)
    .sort(
      (a, b) =>
        now[b] / ((before[b] ?? 0) + 1) - now[a] / ((before[a] ?? 0) + 1),
    )
    .slice(0, n);
}`, test: 'return jsx({"f":"trending","args":["{ goa: 10, tea: 4, x: 2 }, { goa: 9 }, 2","{}, {}, 3"]},["[\\"tea\\", \\"goa\\"]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`slashCommand\`: \`/remind mia "drink tea" in 5\` → \`{ command: 'remind', args: ['mia', 'drink tea', 'in', '5'] }\`; no slash at the start: \`null\`.

\`slashCommand('/remind mia "drink tea" in 5')\` gives \`{ command: "remind", args: ["remind", "mia", "drink tea", "in", "5"] }\`. It should give \`{ command: "remind", args: ["mia", "drink tea", "in", "5"] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`slashCommand\`: \`/remind mia "drink tea" in 5\` → \`{ command: 'remind', args: ['mia', 'drink tea', 'in', '5'] }\`; shuru mein slash nahi: \`null\`.

\`slashCommand('/remind mia "drink tea" in 5')\` \`{ command: "remind", args: ["remind", "mia", "drink tea", "in", "5"] }\` deta hai. Hona chahiye \`{ command: "remind", args: ["mia", "drink tea", "in", "5"] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function slashCommand(text) {
  if (!text.startsWith('/')) return null;
  const parts = [...text.slice(1).matchAll(/"([^"]*)"|(\\S+)/g)].map(
    (m) => m[1] ?? m[2],
  );
  return { command: parts[0], args: parts.slice(0) };
}`, solution: `function slashCommand(text) {
  if (!text.startsWith('/')) return null;
  const parts = [...text.slice(1).matchAll(/"([^"]*)"|(\\S+)/g)].map(
    (m) => m[1] ?? m[2],
  );
  return { command: parts[0], args: parts.slice(1) };
}`, test: `return jsx({"f":"slashCommand","args":["'/remind mia \\"drink tea\\" in 5'","'/away'","'hello /away'"]},[["{ command: \\"remind\\", args: [\\"mia\\", \\"drink tea\\", \\"in\\", \\"5\\"] }","{ args: [\\"mia\\", \\"drink tea\\", \\"in\\", \\"5\\"], command: \\"remind\\" }"],["{ command: \\"away\\", args: [] }","{ args: [], command: \\"away\\" }"],"null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`mergeCalls\`: Call list \`{ no, at }\` newest first: calls of the same number one after the other become \`'no (n)'\`.

\`mergeCalls([{ no: 'Asha' }, { no: 'Asha' }, { no: 'Dev' }, { no: 'Asha' }])\` gives \`["Asha", "Asha (2)", "Dev"]\`. It should give \`["Asha (2)", "Dev", "Asha"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mergeCalls\`: Call list \`{ no, at }\`: same number ki lagataar calls \`'no (n)'\`.

\`mergeCalls([{ no: 'Asha' }, { no: 'Asha' }, { no: 'Dev' }, { no: 'Asha' }])\` \`["Asha", "Asha (2)", "Dev"]\` deta hai. Hona chahiye \`["Asha (2)", "Dev", "Asha"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mergeCalls(l) {
  const out = [];
  for (const { no } of l) {
    const last = out.at(-2);
    if (last?.[0] === no) last[1]++;
    else out.push([no, 1]);
  }
  return out.map(([n, k]) => (k > 1 ? \`\${n} (\${k})\` : n));
}`, solution: `function mergeCalls(l) {
  const out = [];
  for (const { no } of l) {
    const last = out.at(-1);
    if (last?.[0] === no) last[1]++;
    else out.push([no, 1]);
  }
  return out.map(([n, k]) => (k > 1 ? \`\${n} (\${k})\` : n));
}`, test: `return jsx({"f":"mergeCalls","args":["[{ no: 'Asha' }, { no: 'Asha' }, { no: 'Dev' }, { no: 'Asha' }]","[]"]},["[\\"Asha (2)\\", \\"Dev\\", \\"Asha\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`nextBigger\`: For each number the next bigger one on its right, otherwise −1. O(n) with a stack.

\`nextBigger([2, 1, 2, 4, 3])\` gives \`[-1, 4, 4, 3, -1]\`. It should give \`[4, 2, 4, -1, -1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nextBigger\`: Har number ke daayein agla bada, warna −1. Stack se O(n).

\`nextBigger([2, 1, 2, 4, 3])\` \`[-1, 4, 4, 3, -1]\` deta hai. Hona chahiye \`[4, 2, 4, -1, -1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nextBigger(list) {
  const out = Array(list.length).fill(-1);
  const stack = [];
  list.forEach((x, i) => {
    while (stack.length && list[stack.at(-2)] < x) out[stack.pop()] = x;
    stack.push(i);
  });
  return out;
}`, solution: `function nextBigger(list) {
  const out = Array(list.length).fill(-1);
  const stack = [];
  list.forEach((x, i) => {
    while (stack.length && list[stack.at(-1)] < x) out[stack.pop()] = x;
    stack.push(i);
  });
  return out;
}`, test: 'return jsx({"f":"nextBigger","args":["[2, 1, 2, 4, 3]","[5, 4]","[]"]},["[4, 2, 4, -1, -1]","[-1, -1]","[]"]);' } },
  ],
};
