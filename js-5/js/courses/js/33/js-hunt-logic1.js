export default {
  id: 'js-hunt-logic1',
  title: { en: 'Bug hunt: and, or, not (1)', hi: 'Bug hunt: And, or, not (1)' },
  blocks: [
    { en: 'In our language "no cars and bikes" means: neither of them. In code this is `!a && !b`, not `!a || !b`. **Say the condition aloud with real values.**', hi: 'Bolchaal mein "car aur bike nahi" matlab dono nahi. Code mein `!a && !b`, `!a || !b` nahi. **Condition ko asli values ke saath zor se bolo.**' },
    { exercise: { task: { en: `**Bug report.** \`nimMove\`: Nim with one heap: take 1 to 3, whoever takes the last one wins. The winning move, or 1 if there is none.

\`nimMove(8)\` gives \`0\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nimMove\`: Nim ek dher: 1 se 3 lo, aakhri lene wala jeeta. Jeetne wali move, na ho toh 1.

\`nimMove(8)\` \`0\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nimMove(n) {
  return n % 4 && 1;
}`, solution: `function nimMove(n) {
  return n % 4 || 1;
}`, test: 'return jsx({"f":"nimMove","args":["5","8","3"]},["1","1","3"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fromPy7\`: \`any(x < 0 for x in xs)\`

\`fromPy7([1, -1])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy7\`: \`any(x < 0 for x in xs)\`

\`fromPy7([1, -1])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy7(xs) {
  return xs.every((x) => x < 0);
}`, solution: `function fromPy7(xs) {
  return xs.some((x) => x < 0);
}`, test: 'return jsx({"f":"fromPy7","args":["[1, -1]","[1, 2]","[]"]},["true","false","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isWeekend\`: Days are 0 (Sunday) to 6 (Saturday).

\`isWeekend(0)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isWeekend\`: Din 0 (Sunday) se 6 (Saturday).

\`isWeekend(0)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isWeekend(day) {
  return day === 0 && day === 6;
}`, solution: `function isWeekend(day) {
  return day === 0 || day === 6;
}`, test: 'return jsx({"f":"isWeekend","args":["0","6","3"]},["true","true","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isMultiple\`: Is \`a\` a multiple of \`b\`? (\`b\` can be 0: then false.)

\`isMultiple(12, 5)\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isMultiple\`: Kya \`a\` \`b\` ka multiple? (\`b\` 0 ho toh false.)

\`isMultiple(12, 5)\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isMultiple(a, b) {
  return b !== 0 || a % b === 0;
}`, solution: `function isMultiple(a, b) {
  return b !== 0 && a % b === 0;
}`, test: 'return jsx({"f":"isMultiple","args":["12, 4","12, 5","3, 0"]},["true","false","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isId\`: A valid ID is a whole number above 0 that is stored exactly.

\`isId(0)\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isId\`: Sahi ID: 0 se bada poora number jo exact store ho.

\`isId(0)\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isId(x) {
  return Number.isSafeInteger(x) || x > 0;
}`, solution: `function isId(x) {
  return Number.isSafeInteger(x) && x > 0;
}`, test: `return jsx({"f":"isId","args":["5","0","2.5","2 ** 60","'7'"]},["true","false","false","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`canVote\`: Allowed: at least 18 **and** a citizen.

\`canVote(20, false)\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`canVote\`: Allowed: kam se kam 18 **aur** citizen.

\`canVote(20, false)\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function canVote(age, isCitizen) {
  return age >= 18 || isCitizen;
}`, solution: `function canVote(age, isCitizen) {
  return age >= 18 && isCitizen;
}`, test: 'return jsx({"f":"canVote","args":["20, true","20, false","16, true"]},["true","false","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isWeekendDate\`: Is this Date a Saturday or a Sunday?

\`isWeekendDate(new Date(2026, 0, 17))\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isWeekendDate\`: Kya ye Date Saturday ya Sunday hai?

\`isWeekendDate(new Date(2026, 0, 17))\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isWeekendDate(d) {
  return d.getDay() === 0 && d.getDay() === 6;
}`, solution: `function isWeekendDate(d) {
  return d.getDay() === 0 || d.getDay() === 6;
}`, test: 'return jsx({"f":"isWeekendDate","args":["new Date(2026, 0, 17)","new Date(2026, 0, 19)"]},["true","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isNothing\`: It is true for null and undefined only.

\`isNothing(null)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isNothing\`: Sirf null aur undefined ke liye true.

\`isNothing(null)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isNothing(value) {
  return value === null && value === undefined;
}`, solution: `function isNothing(value) {
  return value === null || value === undefined;
}`, test: `return jsx({"f":"isNothing","args":["null","undefined","0","''"]},["true","true","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`allFilled\`: It is true when all three form fields contain something.

\`allFilled('a', '', 'c')\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`allFilled\`: true jab teeno form fields mein kuch ho.

\`allFilled('a', '', 'c')\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function allFilled(name, mail, city) {
  return Boolean((name && mail) || city);
}`, solution: `function allFilled(name, mail, city) {
  return Boolean(name && mail && city);
}`, test: `return jsx({"f":"allFilled","args":["'a', 'b', 'c'","'a', '', 'c'","'', '', ''"]},["true","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`validTriangle\`: Three sides make a triangle when any two together are longer than the third one.

\`validTriangle(1, 2, 3)\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`validTriangle\`: Teen sides triangle banate hain jab koi do milkar teesre se lambe hon.

\`validTriangle(1, 2, 3)\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function validTriangle(a, b, c) {
  return a + b > c || (a + c > b && b + c > a);
}`, solution: `function validTriangle(a, b, c) {
  return a + b > c && a + c > b && b + c > a;
}`, test: 'return jsx({"f":"validTriangle","args":["3, 4, 5","1, 2, 3","5, 5, 9"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`hasDoubles\`: Is any value in the list more than once?

\`hasDoubles([1, 2, 1])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`hasDoubles\`: Kya koi value list mein ek se zyada baar hai?

\`hasDoubles([1, 2, 1])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function hasDoubles(list) {
  return list.every((x, i) => list.indexOf(x) !== i);
}`, solution: `function hasDoubles(list) {
  return list.some((x, i) => list.indexOf(x) !== i);
}`, test: 'return jsx({"f":"hasDoubles","args":["[1, 2, 3]","[1, 2, 1]","[]"]},["false","true","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`evenFirst\`: Even numbers first, then odd ones, both groups from small to big.

\`evenFirst([5, 2, 9, 4, 1])\` gives \`[2, 4, 5, 9, 1]\`. It should give \`[2, 4, 1, 5, 9]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`evenFirst\`: Pehle even, phir odd, dono group chhote se bade.

\`evenFirst([5, 2, 9, 4, 1])\` \`[2, 4, 5, 9, 1]\` deta hai. Hona chahiye \`[2, 4, 1, 5, 9]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function evenFirst(list) {
  return list.toSorted((a, b) => (a % 2) - (b % 2) && a - b);
}`, solution: `function evenFirst(list) {
  return list.toSorted((a, b) => (a % 2) - (b % 2) || a - b);
}`, test: 'return jsx({"f":"evenFirst","args":["[5, 2, 9, 4, 1]","[1, 3]"]},["[2, 4, 1, 5, 9]","[1, 3]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isRealNumber\`: It says whether the value has the type number and is not NaN.

\`isRealNumber(3)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isRealNumber\`: Kya value ka type number hai aur NaN nahi?

\`isRealNumber(3)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isRealNumber(value) {
  return typeof value === 'number' && Number.isNaN(value);
}`, solution: `function isRealNumber(value) {
  return typeof value === 'number' && !Number.isNaN(value);
}`, test: `return jsx({"f":"isRealNumber","args":["3","NaN","'3'","Infinity"]},["true","false","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`splitBy\`: Two lists in one: \`[passed, failed]\` for a test function.

\`splitBy([1, 5, 9], (n) => n > 4)\` gives \`[[5, 9], [5, 9]]\`. It should give \`[[5, 9], [1]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`splitBy\`: Ek mein do lists: test function ke liye \`[pass, fail]\`.

\`splitBy([1, 5, 9], (n) => n > 4)\` \`[[5, 9], [5, 9]]\` deta hai. Hona chahiye \`[[5, 9], [1]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function splitBy(list, test) {
  return [list.filter((x) => test(x)), list.filter((x) => test(x))];
}`, solution: `function splitBy(list, test) {
  return [list.filter((x) => test(x)), list.filter((x) => !test(x))];
}`, test: 'return jsx({"f":"splitBy","args":["[1, 5, 9], (n) => n > 4","[], (n) => true"]},["[[5, 9], [1]]","[[], []]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isRealObject\`: It is true for objects, but not for null and not for lists.

\`isRealObject(null)\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isRealObject\`: Object ke liye true, par null aur list ke liye nahi.

\`isRealObject(null)\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isRealObject(value) {
  return (
    (typeof value === 'object' && value !== null) || !Array.isArray(value)
  );
}`, solution: `function isRealObject(value) {
  return (
    typeof value === 'object' && value !== null && !Array.isArray(value)
  );
}`, test: `return jsx({"f":"isRealObject","args":["{}","null","[]","'x'"]},["true","false","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`meterJumps\`: Readings that are smaller than the one before (a changed meter) or bigger than \`max\` more: their indexes.

\`meterJumps([100, 110, 5, 15, 900], 100)\` gives \`[]\`. It should give \`[2, 4]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`meterJumps\`: Readings jo pichhli se chhoti (meter badla) ya \`max\` se zyada badhi: unke indexes.

\`meterJumps([100, 110, 5, 15, 900], 100)\` \`[]\` deta hai. Hona chahiye \`[2, 4]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function meterJumps(r, max) {
  return r.flatMap((x, i) =>
    i && x < r[i - 1] && x - r[i - 1] > max ? [i] : [],
  );
}`, solution: `function meterJumps(r, max) {
  return r.flatMap((x, i) =>
    i && (x < r[i - 1] || x - r[i - 1] > max) ? [i] : [],
  );
}`, test: 'return jsx({"f":"meterJumps","args":["[100, 110, 5, 15, 900], 100","[1, 2], 5"]},["[2, 4]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`timeTariff\`: Units per hour (24 values): from 18 to 22 o'clock 10 per unit, from 0 to 6 4, otherwise 7.

\`timeTariff(Array(24).fill(1))\` gives \`240\`. It should give \`162\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`timeTariff\`: Har ghante units (24 values): 18 se 22 baje 10, 0 se 6 4, warna 7 per unit.

\`timeTariff(Array(24).fill(1))\` \`240\` deta hai. Hona chahiye \`162\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function timeTariff(u) {
  return u.reduce(
    (s, n, h) => s + n * (h >= 18 || h < 22 ? 10 : h < 6 ? 4 : 7),
    0,
  );
}`, solution: `function timeTariff(u) {
  return u.reduce(
    (s, n, h) => s + n * (h >= 18 && h < 22 ? 10 : h < 6 ? 4 : 7),
    0,
  );
}`, test: 'return jsx({"f":"timeTariff","args":["Array(24).fill(1)","Array.from({ length: 24 }, (_, h) => (h === 19 ? 5 : 0))"]},["162","50"]);' } },
    { exercise: { task: { en: `**Bug report.** \`trendOf\`: The last three values of a row: \`'rising'\`, \`'falling'\` or \`'stable'\` (rising: each bigger than the one before).

\`trendOf([5, 6, 5])\` gives \`"falling"\`. It should give \`"stable"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`trendOf\`: Aakhri teen values: \`'rising'\`, \`'falling'\` ya \`'stable'\` (rising: har ek pichhle se bada).

\`trendOf([5, 6, 5])\` \`"falling"\` deta hai. Hona chahiye \`"stable"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function trendOf(v) {
  const [a, b, c] = v.slice(-3);
  return a < b && b < c ? 'rising' : a > b || b > c ? 'falling' : 'stable';
}`, solution: `function trendOf(v) {
  const [a, b, c] = v.slice(-3);
  return a < b && b < c ? 'rising' : a > b && b > c ? 'falling' : 'stable';
}`, test: 'return jsx({"f":"trendOf","args":["[5, 6, 7, 9]","[9, 7, 3]","[5, 6, 5]"]},["\\"rising\\"","\\"falling\\"","\\"stable\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`fileChanged\`: Integrity: files \`{ name: hash }\` of yesterday and today; suspicious are changed ones that are not in \`allowed\`.

\`fileChanged({ 'app.js': 'a1', 'log.txt': 'b1' }, { 'app.js': 'a2', 'log.txt': 'b2', 'new.sh': 'c' }, ['log.txt'])\` gives \`["app.js", "log.txt", "new.sh"]\`. It should give \`["app.js", "new.sh"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fileChanged\`: Integrity: files \`{ name: hash }\` kal aur aaj; badli jo \`allowed\` mein nahi, shak wali.

\`fileChanged({ 'app.js': 'a1', 'log.txt': 'b1' }, { 'app.js': 'a2', 'log.txt': 'b2', 'new.sh': 'c' }, ['log.txt'])\` \`["app.js", "log.txt", "new.sh"]\` deta hai. Hona chahiye \`["app.js", "new.sh"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fileChanged(a, b, allowed) {
  return Object.keys(b)
    .filter((f) => a[f] !== b[f] || !allowed.includes(f))
    .sort();
}`, solution: `function fileChanged(a, b, allowed) {
  return Object.keys(b)
    .filter((f) => a[f] !== b[f] && !allowed.includes(f))
    .sort();
}`, test: `return jsx({"f":"fileChanged","args":["{ 'app.js': 'a1', 'log.txt': 'b1' }, { 'app.js': 'a2', 'log.txt': 'b2', 'new.sh': 'c' }, ['log.txt']","{}, {}, []"]},["[\\"app.js\\", \\"new.sh\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`gateChanges\`: Two versions of the board \`{ flight: gate }\`: messages \`'AI5: gate 3 -> 7'\` for changed ones.

\`gateChanges({ AI5: 3, UK1: 2 }, { AI5: 7, UK1: 2 })\` gives \`["AI5: gate 3 -> 7", "UK1: gate 2 -> 2"]\`. It should give \`["AI5: gate 3 -> 7"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`gateChanges\`: Board ke do versions \`{ flight: gate }\`: badle hue \`'AI5: gate 3 -> 7'\`.

\`gateChanges({ AI5: 3, UK1: 2 }, { AI5: 7, UK1: 2 })\` \`["AI5: gate 3 -> 7", "UK1: gate 2 -> 2"]\` deta hai. Hona chahiye \`["AI5: gate 3 -> 7"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function gateChanges(a, b) {
  return Object.keys(a)
    .filter((k) => k in b || a[k] !== b[k])
    .map((k) => \`\${k}: gate \${a[k]} -> \${b[k]}\`);
}`, solution: `function gateChanges(a, b) {
  return Object.keys(a)
    .filter((k) => k in b && a[k] !== b[k])
    .map((k) => \`\${k}: gate \${a[k]} -> \${b[k]}\`);
}`, test: 'return jsx({"f":"gateChanges","args":["{ AI5: 3, UK1: 2 }, { AI5: 7, UK1: 2 }","{}, { X: 1 }"]},["[\\"AI5: gate 3 -> 7\\"]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`loginMessage\`: No name: \`'Name missing'\`. Name but no password: \`'Password missing'\`. Both: \`'Welcome NAME'\`.

\`loginMessage('Dev', '')\` gives \`"Welcome Dev"\`. It should give \`"Password missing"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`loginMessage\`: Naam nahi: \`'Name missing'\`. Naam hai par password nahi: \`'Password missing'\`. Dono: \`'Welcome NAME'\`.

\`loginMessage('Dev', '')\` \`"Welcome Dev"\` deta hai. Hona chahiye \`"Password missing"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function loginMessage(name, password) {
  if (!name) return 'Name missing';
  if (password) return 'Password missing';
  return \`Welcome \${name}\`;
}`, solution: `function loginMessage(name, password) {
  if (!name) return 'Name missing';
  if (!password) return 'Password missing';
  return \`Welcome \${name}\`;
}`, test: `return jsx({"f":"loginMessage","args":["'', 'x'","'Dev', ''","'Dev', 'abc'"]},["\\"Name missing\\"","\\"Password missing\\"","\\"Welcome Dev\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`continueWatching\`: \`[{ title, at, length }]\`: started but not finished (between 5 % and 95 %): title and percent.

\`continueWatching([{ title: 'A', at: 50, length: 100 }, { title: 'B', at: 99, length: 100 }, { title: 'C', at: 1, length: 100 }])\` gives \`[["A", 50], ["B", 99], ["C", 1]]\`. It should give \`[["A", 50]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`continueWatching\`: \`[{ title, at, length }]\`: shuru par poora nahi (5 % aur 95 % ke beech): title aur percent.

\`continueWatching([{ title: 'A', at: 50, length: 100 }, { title: 'B', at: 99, length: 100 }, { title: 'C', at: 1, length: 100 }])\` \`[["A", 50], ["B", 99], ["C", 1]]\` deta hai. Hona chahiye \`[["A", 50]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function continueWatching(l) {
  return l
    .map((v) => [v.title, Math.round((v.at / v.length) * 100)])
    .filter(([, p]) => p >= 5 || p <= 95);
}`, solution: `function continueWatching(l) {
  return l
    .map((v) => [v.title, Math.round((v.at / v.length) * 100)])
    .filter(([, p]) => p >= 5 && p <= 95);
}`, test: `return jsx({"f":"continueWatching","args":["[{ title: 'A', at: 50, length: 100 }, { title: 'B', at: 99, length: 100 }, { title: 'C', at: 1, length: 100 }]","[]"]},["[[\\"A\\", 50]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`daysInMonth\`: Months are 1 to 12. It gives the number of days (February always 28 here).

\`daysInMonth(4)\` gives \`31\`. It should give \`30\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`daysInMonth\`: Months 1 se 12. Dinon ki ginti de (February yahan hamesha 28).

\`daysInMonth(4)\` \`31\` deta hai. Hona chahiye \`30\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function daysInMonth(month) {
  if (month === 2) return 28;
  if ((month === 4 && month === 6) || month === 9 || month === 11)
    return 30;
  return 31;
}`, solution: `function daysInMonth(month) {
  if (month === 2) return 28;
  if (month === 4 || month === 6 || month === 9 || month === 11) return 30;
  return 31;
}`, test: 'return jsx({"f":"daysInMonth","args":["1","2","4","12"]},["31","28","30","31"]);' } },
    { exercise: { task: { en: `**Bug report.** \`keyOfBiggest\`: The name of the biggest value, or null.

\`keyOfBiggest({ pens: 12, bags: 50, cups: 3 })\` gives \`null\`. It should give \`"bags"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`keyOfBiggest\`: Sabse badi value ka naam, ya null.

\`keyOfBiggest({ pens: 12, bags: 50, cups: 3 })\` \`null\` deta hai. Hona chahiye \`"bags"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function keyOfBiggest(o) {
  let best = null;
  for (const [k, v] of Object.entries(o)) {
    if (best === null && v > o[best]) best = k;
  }
  return best;
}`, solution: `function keyOfBiggest(o) {
  let best = null;
  for (const [k, v] of Object.entries(o)) {
    if (best === null || v > o[best]) best = k;
  }
  return best;
}`, test: 'return jsx({"f":"keyOfBiggest","args":["{ pens: 12, bags: 50, cups: 3 }","{}"]},["\\"bags\\"","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`middleOfThree\`: It gives the number in the middle of three (neither the smallest nor the biggest).

\`middleOfThree(3, 1, 2)\` gives \`3\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`middleOfThree\`: Teen mein beech ka number de (na sabse chhota, na bada).

\`middleOfThree(3, 1, 2)\` \`3\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function middleOfThree(a, b, c) {
  return a >= b || a <= c || (a >= c && a <= b)
    ? a
    : (b >= a && b <= c) || (b >= c && b <= a)
      ? b
      : c;
}`, solution: `function middleOfThree(a, b, c) {
  return (a >= b && a <= c) || (a >= c && a <= b)
    ? a
    : (b >= a && b <= c) || (b >= c && b <= a)
      ? b
      : c;
}`, test: 'return jsx({"f":"middleOfThree","args":["3, 1, 2","10, 30, 20","5, 5, 9"]},["2","20","5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`snakeDead\`: Is the head outside of the \`w\` × \`h\` field or on the own body?

\`snakeDead([[1, 1], [1, 2], [2, 2], [2, 1], [1, 1]], 5, 5)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`snakeDead\`: Kya head \`w\` × \`h\` field ke bahar ya apne body par?

\`snakeDead([[1, 1], [1, 2], [2, 2], [2, 1], [1, 1]], 5, 5)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function snakeDead([[x, y], ...tail], w, h) {
  return (
    x < 0 ||
    y < 0 ||
    x >= w ||
    y >= h ||
    tail.every(([a, b]) => a === x && b === y)
  );
}`, solution: `function snakeDead([[x, y], ...tail], w, h) {
  return (
    x < 0 ||
    y < 0 ||
    x >= w ||
    y >= h ||
    tail.some(([a, b]) => a === x && b === y)
  );
}`, test: 'return jsx({"f":"snakeDead","args":["[[5, 0], [4, 0]], 5, 5","[[1, 1], [1, 2], [2, 2], [2, 1], [1, 1]], 5, 5","[[1, 1], [0, 1]], 5, 5"]},["true","true","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`queenAttacks\`: Does a queen on \`'d4'\` attack the other field?

\`queenAttacks('a1', 'a8')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`queenAttacks\`: Kya \`'d4'\` ki queen doosre field par hamla karti hai?

\`queenAttacks('a1', 'a8')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function queenAttacks(a, b) {
  const x = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
  const y = Math.abs(a[1] - b[1]);
  return (x === 0 && y === 0) || x === y;
}`, solution: `function queenAttacks(a, b) {
  const x = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
  const y = Math.abs(a[1] - b[1]);
  return x === 0 || y === 0 || x === y;
}`, test: `return jsx({"f":"queenAttacks","args":["'d4', 'g7'","'d4', 'e6'","'a1', 'a8'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sameFlat\`: Do two flat objects have the same keys with the same values?

\`sameFlat({}, {})\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sameFlat\`: Kya do flat objects ki keys aur values same hain?

\`sameFlat({}, {})\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sameFlat(a, b) {
  const k = Object.keys(a);
  return (
    k.length === Object.keys(b).length &&
    k.some((x) => Object.hasOwn(b, x) && a[x] === b[x])
  );
}`, solution: `function sameFlat(a, b) {
  const k = Object.keys(a);
  return (
    k.length === Object.keys(b).length &&
    k.every((x) => Object.hasOwn(b, x) && a[x] === b[x])
  );
}`, test: 'return jsx({"f":"sameFlat","args":["{ a: 1, b: 2 }, { b: 2, a: 1 }","{ a: 1 }, { a: 1, b: 2 }","{}, {}"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sharedRide\`: Can two passengers share? Way alone and way together (km): only if nobody has more than 30 % extra. Saving in percent of the sum of both ways.

\`sharedRide([10, 8], [15, 8], 15)\` gives \`17\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sharedRide\`: Kya do passengers share? Akela aur saath raasta (km): kisi ko 30 % se zyada extra nahi. Dono raaston ke jod ki bachat percent.

\`sharedRide([10, 8], [15, 8], 15)\` \`17\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sharedRide(alone, together, route) {
  return together.some((k, i) => k <= alone[i] * 1.3)
    ? Math.round((1 - route / (alone[0] + alone[1])) * 100)
    : null;
}`, solution: `function sharedRide(alone, together, route) {
  return together.every((k, i) => k <= alone[i] * 1.3)
    ? Math.round((1 - route / (alone[0] + alone[1])) * 100)
    : null;
}`, test: 'return jsx({"f":"sharedRide","args":["[10, 8], [11, 9], 14","[10, 8], [15, 8], 15"]},["22","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`canRent\`: Under 18 \`'too young'\`; without licence \`'no licence'\`; with more than 3 accidents \`'too risky'\`; otherwise \`'ok'\`.

\`canRent(30, false, 0)\` gives \`"ok"\`. It should give \`"no licence"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`canRent\`: 18 se kam \`'too young'\`; licence nahi \`'no licence'\`; 3 se zyada accidents \`'too risky'\`; warna \`'ok'\`.

\`canRent(30, false, 0)\` \`"ok"\` deta hai. Hona chahiye \`"no licence"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function canRent(age, licence, accidents) {
  if (age < 18) return 'too young';
  if (licence) return 'no licence';
  if (accidents > 3) return 'too risky';
  return 'ok';
}`, solution: `function canRent(age, licence, accidents) {
  if (age < 18) return 'too young';
  if (!licence) return 'no licence';
  if (accidents > 3) return 'too risky';
  return 'ok';
}`, test: 'return jsx({"f":"canRent","args":["17, true, 0","30, false, 0","30, true, 5","30, true, 1"]},["\\"too young\\"","\\"no licence\\"","\\"too risky\\"","\\"ok\\""]);' } },
  ],
};
