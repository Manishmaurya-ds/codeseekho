export default {
  id: 'js-hunt-choose1',
  title: { en: 'Bug hunt: the wrong tool (1)', hi: 'Bug hunt: Galat tool (1)' },
  blocks: [
    { en: '`max` or `min`, `find` or `filter`, `startsWith` or `includes`: names that sound alike and do different things. **Read the name of each method aloud and ask what it gives back.**', hi: '`max` ya `min`, `find` ya `filter`, `startsWith` ya `includes`: milte-julte naam, alag kaam. **Har method ka naam zor se padho, socho kya wapas deta hai.**' },
    { exercise: { task: { en: `**Bug report.** \`fromPy23\`: \`[x for sub in lists for x in sub]\`

\`fromPy23([[1, 2], [], [3]])\` gives \`[[1, 2], [], [3]]\`. It should give \`[1, 2, 3]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy23\`: \`[x for sub in lists for x in sub]\`

\`fromPy23([[1, 2], [], [3]])\` \`[[1, 2], [], [3]]\` deta hai. Hona chahiye \`[1, 2, 3]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy23(lists) {
  return lists;
}`, solution: `function fromPy23(lists) {
  return lists.flat();
}`, test: 'return jsx({"f":"fromPy23","args":["[[1, 2], [], [3]]","[]"]},["[1, 2, 3]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isSecure\`: It says whether an address begins with \`https://\`.

\`isSecure('a https://')\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isSecure\`: Kya address \`https://\` se shuru hota hai?

\`isSecure('a https://')\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isSecure(url) {
  return url.includes('https://');
}`, solution: `function isSecure(url) {
  return url.startsWith('https://');
}`, test: `return jsx({"f":"isSecure","args":["'https://a.in'","'http://a.in'","'a https://'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`removeSpaces\`: It removes all spaces.

\`removeSpaces('98 76 54')\` gives \`"9876 54"\`. It should give \`"987654"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`removeSpaces\`: Saare spaces hataye.

\`removeSpaces('98 76 54')\` \`"9876 54"\` deta hai. Hona chahiye \`"987654"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function removeSpaces(text) {
  return text.replace(' ', '');
}`, solution: `function removeSpaces(text) {
  return text.replaceAll(' ', '');
}`, test: `return jsx({"f":"removeSpaces","args":["'98 76 54'","'abc'","' '"]},["\\"987654\\"","\\"abc\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`isComment\`: A line of code is a comment when it begins with \`//\`, spaces before it are allowed.

\`isComment('x = 1 // y')\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isComment\`: Code ki line comment hai jab \`//\` se shuru ho, pehle spaces allowed.

\`isComment('x = 1 // y')\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isComment(line) {
  return line.trimStart().includes('//');
}`, solution: `function isComment(line) {
  return line.trimStart().startsWith('//');
}`, test: `return jsx({"f":"isComment","args":["'  // hi'","'x = 1 // y'","'//'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`spread\`: The difference between the biggest and the smallest number.

\`spread([4, 10, 7])\` gives \`0\`. It should give \`6\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`spread\`: Sabse bade aur chhote ka antar.

\`spread([4, 10, 7])\` \`0\` deta hai. Hona chahiye \`6\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function spread(list) {
  return Math.max(...list) - Math.max(...list);
}`, solution: `function spread(list) {
  return Math.max(...list) - Math.min(...list);
}`, test: 'return jsx({"f":"spread","args":["[4, 10, 7]","[5]","[-3, 3]"]},["6","0","6"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cartesian\`: All combinations of two lists: \`[['S', 'red'], …]\`.

\`cartesian(['S', 'M'], ['red', 'blue'])\` gives \`[[["S", "red"], ["S", "blue"]], [["M", "red"], ["M", "blue"]]]\`. It should give \`[["S", "red"], ["S", "blue"], ["M", "red"], ["M", "blue"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cartesian\`: Do lists ke saare combinations: \`[['S', 'red'], …]\`.

\`cartesian(['S', 'M'], ['red', 'blue'])\` \`[[["S", "red"], ["S", "blue"]], [["M", "red"], ["M", "blue"]]]\` deta hai. Hona chahiye \`[["S", "red"], ["S", "blue"], ["M", "red"], ["M", "blue"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cartesian(a, b) {
  return a.map((x) => b.map((y) => [x, y]));
}`, solution: `function cartesian(a, b) {
  return a.flatMap((x) => b.map((y) => [x, y]));
}`, test: `return jsx({"f":"cartesian","args":["['S', 'M'], ['red', 'blue']","[], [1]"]},["[[\\"S\\", \\"red\\"], [\\"S\\", \\"blue\\"], [\\"M\\", \\"red\\"], [\\"M\\", \\"blue\\"]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`pairsOf\`: All pairs from two lists: \`['a', 'b']\` and \`[1, 2]\` give \`['a1', 'a2', 'b1', 'b2']\`.

\`pairsOf(['a', 'b'], [1, 2])\` gives \`[["a1", "a2"], ["b1", "b2"]]\`. It should give \`["a1", "a2", "b1", "b2"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pairsOf\`: Do lists ke saare pairs: \`['a', 'b']\` aur \`[1, 2]\` se \`['a1', 'a2', 'b1', 'b2']\`.

\`pairsOf(['a', 'b'], [1, 2])\` \`[["a1", "a2"], ["b1", "b2"]]\` deta hai. Hona chahiye \`["a1", "a2", "b1", "b2"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pairsOf(a, b) {
  return a.map((x) => b.map((y) => \`\${x}\${y}\`));
}`, solution: `function pairsOf(a, b) {
  return a.flatMap((x) => b.map((y) => \`\${x}\${y}\`));
}`, test: `return jsx({"f":"pairsOf","args":["['a', 'b'], [1, 2]","[], [1]"]},["[\\"a1\\", \\"a2\\", \\"b1\\", \\"b2\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`biggestInList\`: It gives the biggest number of a list with \`Math.max\`; for an empty list null.

\`biggestInList([3, 9, 4])\` gives \`3\`. It should give \`9\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`biggestInList\`: \`Math.max\` se list ka sabse bada number; khaali list par null.

\`biggestInList([3, 9, 4])\` \`3\` deta hai. Hona chahiye \`9\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function biggestInList(list) {
  return list.length ? Math.min(...list) : null;
}`, solution: `function biggestInList(list) {
  return list.length ? Math.max(...list) : null;
}`, test: 'return jsx({"f":"biggestInList","args":["[3, 9, 4]","[]","[-2, -8]"]},["9","null","-2"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isRotation\`: Is \`b\` the word \`a\`, rotated? \`'cdab'\` is a rotation of \`'abcd'\`. Trick: look into \`a + a\`.

\`isRotation('abcd', 'cdab')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isRotation\`: Kya \`b\` ghumaya hua \`a\` hai? \`'cdab'\` \`'abcd'\` ka rotation. Trick: \`a + a\` mein dekho.

\`isRotation('abcd', 'cdab')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isRotation(a, b) {
  return a.length === b.length && (a + a).startsWith(b);
}`, solution: `function isRotation(a, b) {
  return a.length === b.length && (a + a).includes(b);
}`, test: `return jsx({"f":"isRotation","args":["'abcd', 'cdab'","'abc', 'acb'","'a', 'a'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`repeatList\`: The list \`n\` times in a row.

\`repeatList([1, 2], 3)\` gives \`[[1, 2], [1, 2], [1, 2]]\`. It should give \`[1, 2, 1, 2, 1, 2]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`repeatList\`: List \`n\` baar lagataar.

\`repeatList([1, 2], 3)\` \`[[1, 2], [1, 2], [1, 2]]\` deta hai. Hona chahiye \`[1, 2, 1, 2, 1, 2]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function repeatList(list, n) {
  return Array.from({ length: n }, () => list);
}`, solution: `function repeatList(list, n) {
  return Array.from({ length: n }, () => list).flat();
}`, test: `return jsx({"f":"repeatList","args":["[1, 2], 3","['x'], 1","[1], 0"]},["[1, 2, 1, 2, 1, 2]","[\\"x\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`nextBus\`: Buses leave at the sorted times; the next one from \`now\` on, otherwise the first of the next day with \`' tomorrow'\`.

\`nextBus(['08:10', '09:10', '18:00'], '08:30')\` gives \`"18:00"\`. It should give \`"09:10"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nextBus\`: Buses sorted times par; \`now\` se agli, warna agle din ki pehli \`' tomorrow'\` ke saath.

\`nextBus(['08:10', '09:10', '18:00'], '08:30')\` \`"18:00"\` deta hai. Hona chahiye \`"09:10"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nextBus(times, now) {
  return times.findLast((t) => t >= now) ?? \`\${times[0]} tomorrow\`;
}`, solution: `function nextBus(times, now) {
  return times.find((t) => t >= now) ?? \`\${times[0]} tomorrow\`;
}`, test: `return jsx({"f":"nextBus","args":["['08:10', '09:10', '18:00'], '08:30'","['08:10'], '08:10'","['08:10', '09:00'], '21:00'"]},["\\"09:10\\"","\\"08:10\\"","\\"08:10 tomorrow\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`fieldCount\`: How many fields of the object have a value (not \`null\`, \`undefined\` or \`''\`)?

\`fieldCount({ a: 1, b: '', c: null, d: 0 })\` gives \`4\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fieldCount\`: Object ke kitne fields mein value (\`null\`, \`undefined\`, \`''\` nahi)?

\`fieldCount({ a: 1, b: '', c: null, d: 0 })\` \`4\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fieldCount(o) {
  return Object.keys(o).filter((v) => v != null && v !== '').length;
}`, solution: `function fieldCount(o) {
  return Object.values(o).filter((v) => v != null && v !== '').length;
}`, test: `return jsx({"f":"fieldCount","args":["{ a: 1, b: '', c: null, d: 0 }","{}"]},["2","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`volumeWeight\`: Billed is the bigger one: real kg or cm³ / 5000, rounded up to half kg.

\`volumeWeight(2, [30, 30, 30])\` gives \`2\`. It should give \`5.5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`volumeWeight\`: Jo bada ho uska paisa: asli kg ya cm³ / 5000, aadhe kg tak upar.

\`volumeWeight(2, [30, 30, 30])\` \`2\` deta hai. Hona chahiye \`5.5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function volumeWeight(kg, [l, w, h]) {
  return Math.ceil(Math.min(kg, (l * w * h) / 5000) * 2) / 2;
}`, solution: `function volumeWeight(kg, [l, w, h]) {
  return Math.ceil(Math.max(kg, (l * w * h) / 5000) * 2) / 2;
}`, test: 'return jsx({"f":"volumeWeight","args":["2, [30, 30, 30]","10, [10, 10, 10]","0.2, [10, 10, 10]"]},["5.5","10","0.5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`biggestJump\`: The biggest difference between two neighbours (without sign).

\`biggestJump([1, 9, 4, 5])\` gives \`1\`. It should give \`8\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`biggestJump\`: Do padosiyon ka sabse bada fark (bina sign).

\`biggestJump([1, 9, 4, 5])\` \`1\` deta hai. Hona chahiye \`8\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function biggestJump(list) {
  return Math.min(...list.slice(1).map((x, i) => Math.abs(x - list[i])));
}`, solution: `function biggestJump(list) {
  return Math.max(...list.slice(1).map((x, i) => Math.abs(x - list[i])));
}`, test: 'return jsx({"f":"biggestJump","args":["[1, 9, 4, 5]","[2, 2]"]},["8","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`etaFood\`: Minutes until the food is there: cooking (\`cook\`), and at the same time the rider goes to the restaurant (\`toShop\` km); then to you (\`toYou\` km). 20 km/h, 4 minutes at the door in addition. Round up to 5 minutes.

\`etaFood(20, 2, 3)\` gives \`20\`. It should give \`35\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`etaFood\`: Khana kitne minute mein: pakna (\`cook\`), saath mein rider restaurant jaaye (\`toShop\` km); phir tum tak (\`toYou\` km). 20 km/h, darwaze par 4 minute aur. 5 minute tak upar round.

\`etaFood(20, 2, 3)\` \`20\` deta hai. Hona chahiye \`35\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function etaFood(cook, toShop, toYou) {
  return Math.ceil((Math.min(cook, toShop * 3) + toYou * 3 + 4) / 5) * 5;
}`, solution: `function etaFood(cook, toShop, toYou) {
  return Math.ceil((Math.max(cook, toShop * 3) + toYou * 3 + 4) / 5) * 5;
}`, test: 'return jsx({"f":"etaFood","args":["20, 2, 3","5, 4, 1","0, 0, 0"]},["35","20","5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`unitsUsed\`: Meter readings of an electricity meter: units per month, and the month (index) with the most.

\`unitsUsed([100, 250, 330, 600])\` gives \`{ units: [150, 80, 270], top: 1 }\`. It should give \`{ units: [150, 80, 270], top: 2 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`unitsUsed\`: Bijli meter ki readings: har mahine units, aur sabse zyada wala mahina (index).

\`unitsUsed([100, 250, 330, 600])\` \`{ units: [150, 80, 270], top: 1 }\` deta hai. Hona chahiye \`{ units: [150, 80, 270], top: 2 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function unitsUsed(r) {
  const u = r.slice(1).map((x, i) => x - r[i]);
  return { units: u, top: u.indexOf(Math.min(...u)) };
}`, solution: `function unitsUsed(r) {
  const u = r.slice(1).map((x, i) => x - r[i]);
  return { units: u, top: u.indexOf(Math.max(...u)) };
}`, test: 'return jsx({"f":"unitsUsed","args":["[100, 250, 330, 600]","[5, 10]"]},[["{ units: [150, 80, 270], top: 2 }","{ top: 2, units: [150, 80, 270] }"],["{ units: [5], top: 0 }","{ top: 0, units: [5] }"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`firstUnique\`: It gives the first letter that appears only once, or null.

\`firstUnique('swiss')\` gives \`"s"\`. It should give \`"w"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`firstUnique\`: Pehla akshar jo sirf ek baar aaye, ya null.

\`firstUnique('swiss')\` \`"s"\` deta hai. Hona chahiye \`"w"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function firstUnique(text) {
  for (const c of text) {
    if (text.lastIndexOf(c) === text.lastIndexOf(c)) return c;
  }
  return null;
}`, solution: `function firstUnique(text) {
  for (const c of text) {
    if (text.indexOf(c) === text.lastIndexOf(c)) return c;
  }
  return null;
}`, test: `return jsx({"f":"firstUnique","args":["'swiss'","'aabb'","'x'"]},["\\"w\\"","null","\\"x\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`mapNames\`: From a big Map id → \`{ name, active }\` the names of the first two active ones, without building lists in between: \`map.values()\`.

\`mapNames(new Map([[1, { name: 'A', active: false }], [2, { name: 'B', active: true }], [3, { name: 'C', active: true }], [4, { name: 'D', active: true }]]))\` gives \`[]\`. It should give \`["B", "C"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mapNames\`: Bade Map id → \`{ name, active }\` se pehle do active naam, beech mein list banaye bina: \`map.values()\`.

\`mapNames(new Map([[1, { name: 'A', active: false }], [2, { name: 'B', active: true }], [3, { name: 'C', active: true }], [4, { name: 'D', active: true }]]))\` \`[]\` deta hai. Hona chahiye \`["B", "C"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mapNames(map) {
  return map
    .keys()
    .filter((u) => u.active)
    .map((u) => u.name)
    .take(2)
    .toArray();
}`, solution: `function mapNames(map) {
  return map
    .values()
    .filter((u) => u.active)
    .map((u) => u.name)
    .take(2)
    .toArray();
}`, test: `return jsx({"f":"mapNames","args":["new Map([[1, { name: 'A', active: false }], [2, { name: 'B', active: true }], [3, { name: 'C', active: true }], [4, { name: 'D', active: true }]])","new Map()"]},["[\\"B\\", \\"C\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`buyGetFree\`: "Buy \`x\`, get \`y\` free": how much do you pay for \`n\` pieces at \`price\`?

\`buyGetFree(10, 10, 3, 1)\` gives \`90\`. It should give \`80\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`buyGetFree\`: "\`x\` kharido, \`y\` free": \`n\` pieces ka \`price\` par kitna?

\`buyGetFree(10, 10, 3, 1)\` \`90\` deta hai. Hona chahiye \`80\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function buyGetFree(n, price, x, y) {
  const group = Math.floor(n / (x + y));
  return (group * x + Math.max(n % (x + y), x)) * price;
}`, solution: `function buyGetFree(n, price, x, y) {
  const group = Math.floor(n / (x + y));
  return (group * x + Math.min(n % (x + y), x)) * price;
}`, test: 'return jsx({"f":"buyGetFree","args":["5, 100, 2, 1","2, 100, 2, 1","10, 10, 3, 1"]},["400","200","80"]);' } },
    { exercise: { task: { en: `**Bug report.** \`countNested\`: How many simple values (no objects or lists) are in it altogether?

\`countNested({ a: 1, b: { c: 2, d: [3, 4] } })\` gives \`2\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countNested\`: Kul kitni simple values (objects ya lists nahi)?

\`countNested({ a: 1, b: { c: 2, d: [3, 4] } })\` \`2\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countNested(x) {
  return x !== null && typeof x === 'object'
    ? Object.keys(x).reduce((s, v) => s + countNested(v), 0)
    : 1;
}`, solution: `function countNested(x) {
  return x !== null && typeof x === 'object'
    ? Object.values(x).reduce((s, v) => s + countNested(v), 0)
    : 1;
}`, test: 'return jsx({"f":"countNested","args":["{ a: 1, b: { c: 2, d: [3, 4] } }","[]","5"]},["4","0","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`classAverage\`: A school class: \`{ students: [{ name, marks: [ … ] }] }\`. The average of all marks of all students, rounded.

\`classAverage({ students: [{ name: 'A', marks: [50, 70] }, { name: 'B', marks: [90] }] })\` gives \`NaN\`. It should give \`70\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`classAverage\`: Class: \`{ students: [{ name, marks: [ … ] }] }\`. Sab students ke sab marks ka average, round.

\`classAverage({ students: [{ name: 'A', marks: [50, 70] }, { name: 'B', marks: [90] }] })\` \`NaN\` deta hai. Hona chahiye \`70\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function classAverage(room) {
  const all = room.students.map((s) => s.marks);
  return Math.round(all.reduce((a, b) => a + b, 0) / all.length);
}`, solution: `function classAverage(room) {
  const all = room.students.flatMap((s) => s.marks);
  return Math.round(all.reduce((a, b) => a + b, 0) / all.length);
}`, test: `return jsx({"f":"classAverage","args":["{ students: [{ name: 'A', marks: [50, 70] }, { name: 'B', marks: [90] }] }","{ students: [{ name: 'C', marks: [33] }] }"]},["70","33"]);` } },
    { exercise: { task: { en: `**Bug report.** \`treeToRows\`: The opposite of building: nested \`{ name, children }\` becomes a flat list \`{ name, depth }\`, from top to bottom.

\`treeToRows({ name: 'A', children: [{ name: 'B', children: [{ name: 'C' }] }, { name: 'D' }] })\` gives \`[{ name: "A", depth: 0 }, [{ name: "B", depth: 1 }, [{ name: "C", depth: 2 }]], [{ name: "D", depth: 1 }]]\`. It should give \`[{ name: "A", depth: 0 }, { name: "B", depth: 1 }, { name: "C", depth: 2 }, { name: "D", depth: 1 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`treeToRows\`: Banane ka ulta: nested \`{ name, children }\` se flat list \`{ name, depth }\`, upar se neeche.

\`treeToRows({ name: 'A', children: [{ name: 'B', children: [{ name: 'C' }] }, { name: 'D' }] })\` \`[{ name: "A", depth: 0 }, [{ name: "B", depth: 1 }, [{ name: "C", depth: 2 }]], [{ name: "D", depth: 1 }]]\` deta hai. Hona chahiye \`[{ name: "A", depth: 0 }, { name: "B", depth: 1 }, { name: "C", depth: 2 }, { name: "D", depth: 1 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function treeToRows(node, depth = 0) {
  return [
    { name: node.name, depth },
    ...(node.children ?? []).map((c) => treeToRows(c, depth + 1)),
  ];
}`, solution: `function treeToRows(node, depth = 0) {
  return [
    { name: node.name, depth },
    ...(node.children ?? []).flatMap((c) => treeToRows(c, depth + 1)),
  ];
}`, test: `return jsx({"f":"treeToRows","args":["{ name: 'A', children: [{ name: 'B', children: [{ name: 'C' }] }, { name: 'D' }] }","{ name: 'x' }"]},[["[{ name: \\"A\\", depth: 0 }, { name: \\"B\\", depth: 1 }, { name: \\"C\\", depth: 2 }, { name: \\"D\\", depth: 1 }]","[{ depth: 0, name: \\"A\\" }, { depth: 1, name: \\"B\\" }, { depth: 2, name: \\"C\\" }, { depth: 1, name: \\"D\\" }]"],["[{ name: \\"x\\", depth: 0 }]","[{ depth: 0, name: \\"x\\" }]"]]);` } },
    { exercise: { task: { en: `**Bug report.** \`sceneMix\`: Scenes set lamps \`{ lamp: percent }\`; several scenes at once: the brightest wins.

\`sceneMix([{ a: 20, b: 80 }, { a: 50 }])\` gives \`{ a: 0, b: 0 }\`. It should give \`{ a: 50, b: 80 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sceneMix\`: Scenes lamps set karte \`{ lamp: percent }\`; kai saath: sabse tez jeetta hai.

\`sceneMix([{ a: 20, b: 80 }, { a: 50 }])\` \`{ a: 0, b: 0 }\` deta hai. Hona chahiye \`{ a: 50, b: 80 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sceneMix(scenes) {
  return scenes.reduce((o, s) => {
    for (const [k, v] of Object.entries(s)) o[k] = Math.min(o[k] ?? 0, v);
    return o;
  }, {});
}`, solution: `function sceneMix(scenes) {
  return scenes.reduce((o, s) => {
    for (const [k, v] of Object.entries(s)) o[k] = Math.max(o[k] ?? 0, v);
    return o;
  }, {});
}`, test: 'return jsx({"f":"sceneMix","args":["[{ a: 20, b: 80 }, { a: 50 }]","[]"]},["{ a: 50, b: 80 }","{}"]);' } },
    { exercise: { task: { en: `**Bug report.** \`vowelsToFront\`: All vowels first, then all other signs, each in their old order.

\`vowelsToFront('education')\` gives \`"aeduction"\`. It should give \`"euaiodctn"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`vowelsToFront\`: Pehle saare vowels, phir baaki signs, purane order mein.

\`vowelsToFront('education')\` \`"aeduction"\` deta hai. Hona chahiye \`"euaiodctn"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function vowelsToFront(text) {
  let a = '';
  let b = '';
  for (const c of text) {
    if ('aeiouAEIOU'.startsWith(c)) a += c;
    else b += c;
  }
  return a + b;
}`, solution: `function vowelsToFront(text) {
  let a = '';
  let b = '';
  for (const c of text) {
    if ('aeiouAEIOU'.includes(c)) a += c;
    else b += c;
  }
  return a + b;
}`, test: `return jsx({"f":"vowelsToFront","args":["'education'","'xyz'","'aei'"]},["\\"euaiodctn\\"","\\"xyz\\"","\\"aei\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`queueTimes\`: Customers need these minutes, \`k\` cash desks, each goes to the desk that is free first. When is everything done?

\`queueTimes([10, 2, 3, 3], 2)\` gives \`18\`. It should give \`10\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`queueTimes\`: Customers ko itne minutes, \`k\` counters, har ek pehle khaali counter par. Sab kab khatam?

\`queueTimes([10, 2, 3, 3], 2)\` \`18\` deta hai. Hona chahiye \`10\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function queueTimes(l, k) {
  const d = Array(k).fill(0);
  for (const m of l) {
    const i = d.indexOf(Math.max(...d));
    d[i] += m;
  }
  return Math.max(...d);
}`, solution: `function queueTimes(l, k) {
  const d = Array(k).fill(0);
  for (const m of l) {
    const i = d.indexOf(Math.min(...d));
    d[i] += m;
  }
  return Math.max(...d);
}`, test: 'return jsx({"f":"queueTimes","args":["[5, 3, 4], 1","[10, 2, 3, 3], 2","[], 3"]},["12","10","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`normalized\`: Stretch the values so that the smallest is 0 and the biggest 1 (two digits); all equal: only zeros.

\`normalized([10, 20, 15])\` gives \`[0, 0, 0]\`. It should give \`[0, 1, 0.5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`normalized\`: Values ko aise ki sabse chhoti 0, sabse badi 1 (do digits); sab barabar: sirf zero.

\`normalized([10, 20, 15])\` \`[0, 0, 0]\` deta hai. Hona chahiye \`[0, 1, 0.5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function normalized(list) {
  const a = Math.min(...list);
  const d = Math.min(...list) - a;
  return list.map((x) => (d ? Math.round(((x - a) / d) * 100) / 100 : 0));
}`, solution: `function normalized(list) {
  const a = Math.min(...list);
  const d = Math.max(...list) - a;
  return list.map((x) => (d ? Math.round(((x - a) / d) * 100) / 100 : 0));
}`, test: 'return jsx({"f":"normalized","args":["[10, 20, 15]","[3, 3]"]},["[0, 1, 0.5]","[0, 0]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`flattenThread\`: Comments \`{ id, parent }\` in the order of the times → list \`[id, depth]\`: answers directly below.

\`flattenThread([{ id: 1, parent: null }, { id: 2, parent: null }, { id: 3, parent: 1 }, { id: 4, parent: 3 }])\` gives \`[[[1, 0], [[3, 1], [[4, 2]]]], [[2, 0]]]\`. It should give \`[[1, 0], [3, 1], [4, 2], [2, 0]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`flattenThread\`: Comments \`{ id, parent }\` time ke order mein → \`[id, depth]\` list: jawab seedhe neeche.

\`flattenThread([{ id: 1, parent: null }, { id: 2, parent: null }, { id: 3, parent: 1 }, { id: 4, parent: 3 }])\` \`[[[1, 0], [[3, 1], [[4, 2]]]], [[2, 0]]]\` deta hai. Hona chahiye \`[[1, 0], [3, 1], [4, 2], [2, 0]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function flattenThread(l) {
  const go = (p, d) =>
    l
      .filter((c) => c.parent === p)
      .map((c) => [[c.id, d], ...go(c.id, d + 1)]);
  return go(null, 0);
}`, solution: `function flattenThread(l) {
  const go = (p, d) =>
    l
      .filter((c) => c.parent === p)
      .flatMap((c) => [[c.id, d], ...go(c.id, d + 1)]);
  return go(null, 0);
}`, test: 'return jsx({"f":"flattenThread","args":["[{ id: 1, parent: null }, { id: 2, parent: null }, { id: 3, parent: 1 }, { id: 4, parent: 3 }]","[]"]},["[[1, 0], [3, 1], [4, 2], [2, 0]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cooldowns\`: Skill \`{ name: { every, last } }\` at second \`now\`: which are ready, how long do the others take?

\`cooldowns({ fire: { every: 10, last: 3 }, heal: { every: 30, last: 0 } }, 15)\` gives \`{ fire: -2, heal: 0 }\`. It should give \`{ fire: 0, heal: 15 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cooldowns\`: Skill \`{ name: { every, last } }\`, second \`now\`: kaunse ready, baaki kitna?

\`cooldowns({ fire: { every: 10, last: 3 }, heal: { every: 30, last: 0 } }, 15)\` \`{ fire: -2, heal: 0 }\` deta hai. Hona chahiye \`{ fire: 0, heal: 15 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cooldowns(s, now) {
  return Object.fromEntries(
    Object.entries(s).map(([k, { every, last }]) => [
      k,
      Math.min(0, last + every - now),
    ]),
  );
}`, solution: `function cooldowns(s, now) {
  return Object.fromEntries(
    Object.entries(s).map(([k, { every, last }]) => [
      k,
      Math.max(0, last + every - now),
    ]),
  );
}`, test: 'return jsx({"f":"cooldowns","args":["{ fire: { every: 10, last: 3 }, heal: { every: 30, last: 0 } }, 15","{}, 1"]},["{ fire: 0, heal: 15 }","{}"]);' } },
    { exercise: { task: { en: `**Bug report.** \`pathsOf\`: All paths to the simple values: \`['a.b', 'a.c.0']\`.

\`pathsOf({ a: { b: 1, c: [5] }, d: 2 })\` gives \`[[["a.b"], [["a.c.0"]]], ["d"]]\`. It should give \`["a.b", "a.c.0", "d"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pathsOf\`: Simple values ke saare paths: \`['a.b', 'a.c.0']\`.

\`pathsOf({ a: { b: 1, c: [5] }, d: 2 })\` \`[[["a.b"], [["a.c.0"]]], ["d"]]\` deta hai. Hona chahiye \`["a.b", "a.c.0", "d"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pathsOf(o, pre = '') {
  return Object.entries(o).map(([k, v]) =>
    v !== null && typeof v === 'object'
      ? pathsOf(v, \`\${pre}\${k}.\`)
      : [pre + k],
  );
}`, solution: `function pathsOf(o, pre = '') {
  return Object.entries(o).flatMap(([k, v]) =>
    v !== null && typeof v === 'object'
      ? pathsOf(v, \`\${pre}\${k}.\`)
      : [pre + k],
  );
}`, test: 'return jsx({"f":"pathsOf","args":["{ a: { b: 1, c: [5] }, d: 2 }","{}"]},["[\\"a.b\\", \\"a.c.0\\", \\"d\\"]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bestTrade\`: Prices of a share for each day: the biggest profit when you buy once and sell later. No profit: 0.

\`bestTrade([7, 1, 5, 3, 6, 4])\` gives \`0\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bestTrade\`: Share ki roz ki prices: ek baar kharid kar baad mein bechne par sabse bada profit. Nahi toh 0.

\`bestTrade([7, 1, 5, 3, 6, 4])\` \`0\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bestTrade(prices) {
  let low = Infinity;
  let best = 0;
  for (const p of prices) {
    low = Math.min(low, p);
    best = Math.min(best, p - low);
  }
  return best;
}`, solution: `function bestTrade(prices) {
  let low = Infinity;
  let best = 0;
  for (const p of prices) {
    low = Math.min(low, p);
    best = Math.max(best, p - low);
  }
  return best;
}`, test: 'return jsx({"f":"bestTrade","args":["[7, 1, 5, 3, 6, 4]","[5, 4, 3]"]},["5","0"]);' } },
  ],
};
