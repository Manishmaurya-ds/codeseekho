export default {
  id: 'js-hunt-text1',
  title: { en: 'Bug hunt: cut in the wrong place (1)', hi: 'Bug hunt: Galat jagah kaata (1)' },
  blocks: [
    { en: 'Texts are full of small numbers: from where, to where, how many digits, joined with what? **Look at the result character by character, spaces included.**', hi: 'Texts mein chhote numbers bhare hain: kahan se, kahan tak, kitne digits, kisse jude? **Result character by character dekho, spaces samet.**' },
    { exercise: { task: { en: `**Bug report.** \`fromPy9\`: \`', '.join(str(x) for x in xs)\`

\`fromPy9([1, 2, 3])\` gives \`"1,2,3"\`. It should give \`"1, 2, 3"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy9\`: \`', '.join(str(x) for x in xs)\`

\`fromPy9([1, 2, 3])\` \`"1,2,3"\` deta hai. Hona chahiye \`"1, 2, 3"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy9(xs) {
  return xs.join();
}`, solution: `function fromPy9(xs) {
  return xs.join(', ');
}`, test: 'return jsx({"f":"fromPy9","args":["[1, 2, 3]","[]"]},["\\"1, 2, 3\\"","\\"\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`withoutFirst\`: A new list without the first element; the old one stays.

\`withoutFirst([1, 2, 3])\` gives \`[3]\`. It should give \`[2, 3]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`withoutFirst\`: Pehle element ke bina nayi list; purani waisi.

\`withoutFirst([1, 2, 3])\` \`[3]\` deta hai. Hona chahiye \`[2, 3]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function withoutFirst(list) {
  return list.slice(2);
}`, solution: `function withoutFirst(list) {
  return list.slice(1);
}`, test: 'return jsx({"f":"withoutFirst","args":["[1, 2, 3]","[1]","[]"]},["[2, 3]","[]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`joinNames\`: Joins names with \`' & '\`.

\`joinNames(['Asha', 'Dev'])\` gives \`"Asha,Dev"\`. It should give \`"Asha & Dev"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`joinNames\`: Naam \`' & '\` se jode.

\`joinNames(['Asha', 'Dev'])\` \`"Asha,Dev"\` deta hai. Hona chahiye \`"Asha & Dev"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function joinNames(names) {
  return names.join();
}`, solution: `function joinNames(names) {
  return names.join(' & ');
}`, test: `return jsx({"f":"joinNames","args":["['Asha', 'Dev']","['X']","[]"]},["\\"Asha & Dev\\"","\\"X\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`fenRow\`: A row in chess notation: \`'r2k3p'\` → \`'r..k...p'\` (digits are empty fields).

\`fenRow('r2k3p')\` gives \`"r.....................k...............................p"\`. It should give \`"r..k...p"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fenRow\`: Chess notation ki row: \`'r2k3p'\` → \`'r..k...p'\` (digits khaali fields).

\`fenRow('r2k3p')\` \`"r.....................k...............................p"\` deta hai. Hona chahiye \`"r..k...p"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fenRow(row) {
  return row.replace(/\\d/g, (d) => '.'.repeat(d + 1));
}`, solution: `function fenRow(row) {
  return row.replace(/\\d/g, (d) => '.'.repeat(d));
}`, test: `return jsx({"f":"fenRow","args":["'r2k3p'","'8'","'pppppppp'"]},["\\"r..k...p\\"","\\"........\\"","\\"pppppppp\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`doubleEach\`: Double each letter: \`'ab'\` → \`'aabb'\`.

\`doubleEach('ab')\` gives \`"aa bb"\`. It should give \`"aabb"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`doubleEach\`: Har letter double: \`'ab'\` → \`'aabb'\`.

\`doubleEach('ab')\` \`"aa bb"\` deta hai. Hona chahiye \`"aabb"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function doubleEach(text) {
  return [...text].map((c) => c + c).join(' ');
}`, solution: `function doubleEach(text) {
  return [...text].map((c) => c + c).join('');
}`, test: `return jsx({"f":"doubleEach","args":["'ab'","'tea'","''"]},["\\"aabb\\"","\\"tteeaa\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`reverseWords\`: It turns the order of the words round.

\`reverseWords('one two three')\` gives \`"three,two,one"\`. It should give \`"three two one"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`reverseWords\`: Words ka order ulta kare.

\`reverseWords('one two three')\` \`"three,two,one"\` deta hai. Hona chahiye \`"three two one"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function reverseWords(text) {
  return text.split(' ').reverse().join();
}`, solution: `function reverseWords(text) {
  return text.split(' ').reverse().join(' ');
}`, test: `return jsx({"f":"reverseWords","args":["'one two three'","'hi'"]},["\\"three two one\\"","\\"hi\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`topThree\`: The three biggest numbers, biggest first.

\`topThree([4, 8, 1, 9, 5])\` gives \`[9, 8, 5, 4]\`. It should give \`[9, 8, 5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`topThree\`: Teen sabse bade numbers, bada pehle.

\`topThree([4, 8, 1, 9, 5])\` \`[9, 8, 5, 4]\` deta hai. Hona chahiye \`[9, 8, 5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function topThree(list) {
  return list.toSorted((a, b) => b - a).slice(0, 4);
}`, solution: `function topThree(list) {
  return list.toSorted((a, b) => b - a).slice(0, 3);
}`, test: 'return jsx({"f":"topThree","args":["[4, 8, 1, 9, 5]","[1, 2]"]},["[9, 8, 5]","[2, 1]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`funnelRates\`: Visitors per step of the checkout: percent that go on from each step to the next (rounded).

\`funnelRates([1000, 400, 200, 150])\` gives \`[20, 38]\`. It should give \`[40, 50, 75]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`funnelRates\`: Checkout ke har step ke visitors: har step se agle tak kitne percent (rounded).

\`funnelRates([1000, 400, 200, 150])\` \`[20, 38]\` deta hai. Hona chahiye \`[40, 50, 75]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function funnelRates(n) {
  return n.slice(2).map((x, i) => Math.round((x / n[i]) * 100));
}`, solution: `function funnelRates(n) {
  return n.slice(1).map((x, i) => Math.round((x / n[i]) * 100));
}`, test: 'return jsx({"f":"funnelRates","args":["[1000, 400, 200, 150]","[10]"]},["[40, 50, 75]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`wordsOfLines\`: A text with several lines: all words in one list.

\`wordsOfLines('one two\\nthree')\` gives \`["one", "two\\nthree"]\`. It should give \`["one", "two", "three"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`wordsOfLines\`: Kai lines ka text: saare words ek list mein.

\`wordsOfLines('one two\\nthree')\` \`["one", "two\\nthree"]\` deta hai. Hona chahiye \`["one", "two", "three"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function wordsOfLines(text) {
  return text.split(' ').flatMap((line) => line.split(' '));
}`, solution: `function wordsOfLines(text) {
  return text.split('\\n').flatMap((line) => line.split(' '));
}`, test: `return jsx({"f":"wordsOfLines","args":["'one two\\\\nthree'","'x'"]},["[\\"one\\", \\"two\\", \\"three\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`zoneOf\`: Zone by the first digit of the PIN codes: same first two \`'A'\`, same first \`'B'\`, otherwise \`'C'\`.

\`zoneOf('411001', '411045')\` gives \`"B"\`. It should give \`"A"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`zoneOf\`: PIN codes ke pehle digit se zone: pehle do same \`'A'\`, pehla same \`'B'\`, warna \`'C'\`.

\`zoneOf('411001', '411045')\` \`"B"\` deta hai. Hona chahiye \`"A"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function zoneOf(a, b) {
  return a.slice(0, 2) === b.slice(0, 3) ? 'A' : a[0] === b[0] ? 'B' : 'C';
}`, solution: `function zoneOf(a, b) {
  return a.slice(0, 2) === b.slice(0, 2) ? 'A' : a[0] === b[0] ? 'B' : 'C';
}`, test: `return jsx({"f":"zoneOf","args":["'411001', '411045'","'411001', '400001'","'411001', '560001'"]},["\\"A\\"","\\"B\\"","\\"C\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`digitalTime\`: It gives \`'07:05'\` for 7 and 5.

\`digitalTime(7, 5)\` gives \`"7:05"\`. It should give \`"07:05"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`digitalTime\`: 7 aur 5 se \`'07:05'\`.

\`digitalTime(7, 5)\` \`"7:05"\` deta hai. Hona chahiye \`"07:05"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function digitalTime(h, m) {
  return \`\${String(h).padStart(1, '0')}:\${String(m).padStart(2, '0')}\`;
}`, solution: `function digitalTime(h, m) {
  return \`\${String(h).padStart(2, '0')}:\${String(m).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"digitalTime","args":["7, 5","23, 59","0, 0"]},["\\"07:05\\"","\\"23:59\\"","\\"00:00\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`bytesToHex\`: \`[255, 1, 16]\` as \`'ff0110'\`.

\`bytesToHex([255, 1, 16])\` gives \`"3770120"\`. It should give \`"ff0110"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bytesToHex\`: \`[255, 1, 16]\` se \`'ff0110'\`.

\`bytesToHex([255, 1, 16])\` \`"3770120"\` deta hai. Hona chahiye \`"ff0110"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(8).padStart(2, '0')).join('');
}`, solution: `function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}`, test: 'return jsx({"f":"bytesToHex","args":["[255, 1, 16]","[]"]},["\\"ff0110\\"","\\"\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`returnsOf\`: Daily change in percent between neighbours, two digits.

\`returnsOf([100, 110, 99])\` gives \`[-1]\`. It should give \`[10, -10]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`returnsOf\`: Padosiyon ke beech roz ka badlaav percent, do digits.

\`returnsOf([100, 110, 99])\` \`[-1]\` deta hai. Hona chahiye \`[10, -10]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function returnsOf(p) {
  return p
    .slice(2)
    .map((x, i) => Math.round(((x - p[i]) / p[i]) * 10000) / 100);
}`, solution: `function returnsOf(p) {
  return p
    .slice(1)
    .map((x, i) => Math.round(((x - p[i]) / p[i]) * 10000) / 100);
}`, test: 'return jsx({"f":"returnsOf","args":["[100, 110, 99]","[50]"]},["[10, -10]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`commonLetters\`: Letters that both words have, sorted, each once.

\`commonLetters('table', 'late')\` gives \`"a e l t"\`. It should give \`"aelt"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`commonLetters\`: Dono words ke letters, sorted, har ek ek baar.

\`commonLetters('table', 'late')\` \`"a e l t"\` deta hai. Hona chahiye \`"aelt"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function commonLetters(a, b) {
  return [...new Set(a)]
    .filter((c) => b.includes(c))
    .sort()
    .join(' ');
}`, solution: `function commonLetters(a, b) {
  return [...new Set(a)]
    .filter((c) => b.includes(c))
    .sort()
    .join('');
}`, test: `return jsx({"f":"commonLetters","args":["'table', 'late'","'abc', 'xyz'"]},["\\"aelt\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`isGeometric\`: Is each one the one before times the same factor?

\`isGeometric([1, 2, 3])\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isGeometric\`: Kya har ek pichhle ka same guna?

\`isGeometric([1, 2, 3])\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isGeometric(list) {
  return list
    .slice(3)
    .every((x, i) => x * list[0] === list[i + 1] * list[1]);
}`, solution: `function isGeometric(list) {
  return list
    .slice(2)
    .every((x, i) => x * list[0] === list[i + 1] * list[1]);
}`, test: 'return jsx({"f":"isGeometric","args":["[2, 6, 18]","[1, 2, 3]","[5, 5, 5]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`rgbToHex\`: \`(255, 136, 0)\` becomes \`'#ff8800'\`.

\`rgbToHex(255, 136, 0)\` gives \`"#ff880"\`. It should give \`"#ff8800"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`rgbToHex\`: \`(255, 136, 0)\` se \`'#ff8800'\`.

\`rgbToHex(255, 136, 0)\` \`"#ff880"\` deta hai. Hona chahiye \`"#ff8800"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function rgbToHex(r, g, b) {
  return (
    '#' + [r, g, b].map((n) => n.toString(16).padStart(1, '0')).join('')
  );
}`, solution: `function rgbToHex(r, g, b) {
  return (
    '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')
  );
}`, test: 'return jsx({"f":"rgbToHex","args":["255, 136, 0","0, 0, 0","18, 52, 86"]},["\\"#ff8800\\"","\\"#000000\\"","\\"#123456\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`isArithmetic\`: Do neighbours always have the same distance?

\`isArithmetic([1, 2, 4])\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isArithmetic\`: Kya padosiyon ki doori hamesha same?

\`isArithmetic([1, 2, 4])\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isArithmetic(list) {
  return list
    .slice(3)
    .every((x, i) => x - list[i + 1] === list[1] - list[0]);
}`, solution: `function isArithmetic(list) {
  return list
    .slice(2)
    .every((x, i) => x - list[i + 1] === list[1] - list[0]);
}`, test: 'return jsx({"f":"isArithmetic","args":["[2, 5, 8]","[1, 2, 4]","[7, 7, 7]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`binaryToText\`: \`'01001000 01101001'\` → \`'Hi'\`.

\`binaryToText('01001000 01101001')\` gives \`"H i"\`. It should give \`"Hi"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`binaryToText\`: \`'01001000 01101001'\` → \`'Hi'\`.

\`binaryToText('01001000 01101001')\` \`"H i"\` deta hai. Hona chahiye \`"Hi"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function binaryToText(t) {
  return t
    .split(' ')
    .map((b) => String.fromCharCode(parseInt(b, 2)))
    .join(' ');
}`, solution: `function binaryToText(t) {
  return t
    .split(' ')
    .map((b) => String.fromCharCode(parseInt(b, 2)))
    .join('');
}`, test: `return jsx({"f":"binaryToText","args":["'01001000 01101001'","'01000001'"]},["\\"Hi\\"","\\"A\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`stretch\`: \`'abc'\` → \`'A-Bb-Ccc'\`.

\`stretch('abc')\` gives \`"A,Bb,Ccc"\`. It should give \`"A-Bb-Ccc"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`stretch\`: \`'abc'\` → \`'A-Bb-Ccc'\`.

\`stretch('abc')\` \`"A,Bb,Ccc"\` deta hai. Hona chahiye \`"A-Bb-Ccc"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function stretch(text) {
  return [...text]
    .map((c, i) => c.toUpperCase() + c.toLowerCase().repeat(i))
    .join();
}`, solution: `function stretch(text) {
  return [...text]
    .map((c, i) => c.toUpperCase() + c.toLowerCase().repeat(i))
    .join('-');
}`, test: `return jsx({"f":"stretch","args":["'abc'","'z'"]},["\\"A-Bb-Ccc\\"","\\"Z\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`grayCode\`: All Gray codes with \`n\` bits: neighbours differ in one bit (\`i ^ (i >> 1)\`).

\`grayCode(2)\` gives \`["00", "01", "03", "02"]\`. It should give \`["00", "01", "11", "10"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`grayCode\`: \`n\` bits ke saare Gray codes: padosi ek bit alag (\`i ^ (i >> 1)\`).

\`grayCode(2)\` \`["00", "01", "03", "02"]\` deta hai. Hona chahiye \`["00", "01", "11", "10"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function grayCode(n) {
  return Array.from({ length: 2 ** n }, (_, i) =>
    (i ^ (i >> 1)).toString().padStart(n, '0'),
  );
}`, solution: `function grayCode(n) {
  return Array.from({ length: 2 ** n }, (_, i) =>
    (i ^ (i >> 1)).toString(2).padStart(n, '0'),
  );
}`, test: 'return jsx({"f":"grayCode","args":["2","1"]},["[\\"00\\", \\"01\\", \\"11\\", \\"10\\"]","[\\"0\\", \\"1\\"]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`lintEquals\`: The numbers of the lines (from 1) that contain \`==\` or \`!=\` with only two signs.

\`lintEquals('if (a == b) {}\\nif (a === b) {}\\nx != y')\` gives \`[3, 10]\`. It should give \`[1, 3]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lintEquals\`: Un lines ke numbers (1 se) jinme sirf do sign wala \`==\` ya \`!=\`.

\`lintEquals('if (a == b) {}\\nif (a === b) {}\\nx != y')\` \`[3, 10]\` deta hai. Hona chahiye \`[1, 3]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lintEquals(code) {
  return code
    .split(' ')
    .flatMap((l, i) => (/(^|[^=!<>])[=!]=([^=]|$)/.test(l) ? [i + 1] : []));
}`, solution: `function lintEquals(code) {
  return code
    .split('\\n')
    .flatMap((l, i) => (/(^|[^=!<>])[=!]=([^=]|$)/.test(l) ? [i + 1] : []));
}`, test: `return jsx({"f":"lintEquals","args":["'if (a == b) {}\\\\nif (a === b) {}\\\\nx != y'","'a = 1'"]},["[1, 3]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`railFence\`: Write in zigzag on 2 lines: first all even places, then all odd ones.

\`railFence('hello world')\` gives \`"h l o w r del ol"\`. It should give \`"hlowrdel ol"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`railFence\`: 2 lines par zigzag: pehle saari even jagah, phir odd.

\`railFence('hello world')\` \`"h l o w r del ol"\` deta hai. Hona chahiye \`"hlowrdel ol"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function railFence(t) {
  return (
    [...t].filter((_, i) => i % 2 === 0).join(' ') +
    [...t].filter((_, i) => i % 2).join('')
  );
}`, solution: `function railFence(t) {
  return (
    [...t].filter((_, i) => i % 2 === 0).join('') +
    [...t].filter((_, i) => i % 2).join('')
  );
}`, test: `return jsx({"f":"railFence","args":["'hello world'","'ab'"]},["\\"hlowrdel ol\\"","\\"ab\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`pnrStatus\`: \`'WL 12'\` with \`n\` cancellations: \`'WL 5'\`, or \`'CNF'\` when it is reached.

\`pnrStatus('WL 12', 7)\` gives \`"CNF"\`. It should give \`"WL 5"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pnrStatus\`: \`'WL 12'\` aur \`n\` cancellations: \`'WL 5'\`, ya pahunchne par \`'CNF'\`.

\`pnrStatus('WL 12', 7)\` \`"CNF"\` deta hai. Hona chahiye \`"WL 5"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pnrStatus(s, n) {
  if (s === 'CNF') return s;
  const left = Number(s.slice(4)) - n;
  return left > 0 ? \`WL \${left}\` : 'CNF';
}`, solution: `function pnrStatus(s, n) {
  if (s === 'CNF') return s;
  const left = Number(s.slice(3)) - n;
  return left > 0 ? \`WL \${left}\` : 'CNF';
}`, test: `return jsx({"f":"pnrStatus","args":["'WL 12', 7","'WL 3', 3","'CNF', 5"]},["\\"WL 5\\"","\\"CNF\\"","\\"CNF\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`inviteText\`: Names become \`'Asha, Dev and Mia'\`; two \`'Asha and Dev'\`; one \`'Asha'\`; nobody \`''\`.

\`inviteText(['Asha', 'Dev', 'Mia'])\` gives \`"Asha,Dev and Mia"\`. It should give \`"Asha, Dev and Mia"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`inviteText\`: Naam \`'Asha, Dev and Mia'\`; do \`'Asha and Dev'\`; ek \`'Asha'\`; koi nahi \`''\`.

\`inviteText(['Asha', 'Dev', 'Mia'])\` \`"Asha,Dev and Mia"\` deta hai. Hona chahiye \`"Asha, Dev and Mia"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function inviteText(names) {
  return names.length < 2
    ? names.join('')
    : \`\${names.slice(0, -1).join()} and \${names.at(-1)}\`;
}`, solution: `function inviteText(names) {
  return names.length < 2
    ? names.join('')
    : \`\${names.slice(0, -1).join(', ')} and \${names.at(-1)}\`;
}`, test: `return jsx({"f":"inviteText","args":["['Asha', 'Dev', 'Mia']","['Asha', 'Dev']","['Asha']","[]"]},["\\"Asha, Dev and Mia\\"","\\"Asha and Dev\\"","\\"Asha\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`clockText\`: The time of a Date as \`'9:05 AM'\`.

\`clockText(new Date(2026, 0, 1, 9, 5))\` gives \`"9:5 AM"\`. It should give \`"9:05 AM"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`clockText\`: Date ka time \`'9:05 AM'\` jaisa.

\`clockText(new Date(2026, 0, 1, 9, 5))\` \`"9:5 AM"\` deta hai. Hona chahiye \`"9:05 AM"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function clockText(d) {
  const h = d.getHours();
  return \`\${h % 12 || 12}:\${String(d.getMinutes()).padStart(1, '0')} \${h < 12 ? 'AM' : 'PM'}\`;
}`, solution: `function clockText(d) {
  const h = d.getHours();
  return \`\${h % 12 || 12}:\${String(d.getMinutes()).padStart(2, '0')} \${h < 12 ? 'AM' : 'PM'}\`;
}`, test: 'return jsx({"f":"clockText","args":["new Date(2026, 0, 1, 9, 5)","new Date(2026, 0, 1, 0, 0)","new Date(2026, 0, 1, 15, 30)"]},["\\"9:05 AM\\"","\\"12:00 AM\\"","\\"3:30 PM\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`pascalRow\`: Row \`n\` of the triangle in which each number is the sum of the two above it: 0 gives \`[1]\`, 4 gives \`[1, 4, 6, 4, 1]\`.

\`pascalRow(4)\` gives \`[1, 1]\`. It should give \`[1, 4, 6, 4, 1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pascalRow\`: Triangle ki row \`n\` jisme har number upar ke do ka jod: 0 se \`[1]\`, 4 se \`[1, 4, 6, 4, 1]\`.

\`pascalRow(4)\` \`[1, 1]\` deta hai. Hona chahiye \`[1, 4, 6, 4, 1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pascalRow(n) {
  let row = [1];
  for (let i = 0; i < n; i++)
    row = [1, ...row.slice(2).map((x, k) => x + row[k]), 1];
  return row;
}`, solution: `function pascalRow(n) {
  let row = [1];
  for (let i = 0; i < n; i++)
    row = [1, ...row.slice(1).map((x, k) => x + row[k]), 1];
  return row;
}`, test: 'return jsx({"f":"pascalRow","args":["4","0","1","6"]},["[1, 4, 6, 4, 1]","[1]","[1, 1]","[1, 6, 15, 20, 15, 6, 1]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`topCustomers\`: Orders \`{ name, amount }\`: the names of the three with the highest amounts, joined with \`', '\`.

\`topCustomers([{ name: 'A', amount: 5 }, { name: 'B', amount: 9 }, { name: 'C', amount: 7 }, { name: 'D', amount: 8 }])\` gives \`"B, D, C, A"\`. It should give \`"B, D, C"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`topCustomers\`: Orders \`{ name, amount }\`: sabse zyada amount wale teen naam, \`', '\` se jude.

\`topCustomers([{ name: 'A', amount: 5 }, { name: 'B', amount: 9 }, { name: 'C', amount: 7 }, { name: 'D', amount: 8 }])\` \`"B, D, C, A"\` deta hai. Hona chahiye \`"B, D, C"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function topCustomers(orders) {
  return orders
    .toSorted((a, b) => b.amount - a.amount)
    .slice(0, 4)
    .map((o) => o.name)
    .join(', ');
}`, solution: `function topCustomers(orders) {
  return orders
    .toSorted((a, b) => b.amount - a.amount)
    .slice(0, 3)
    .map((o) => o.name)
    .join(', ');
}`, test: `return jsx({"f":"topCustomers","args":["[{ name: 'A', amount: 5 }, { name: 'B', amount: 9 }, { name: 'C', amount: 7 }, { name: 'D', amount: 8 }]","[{ name: 'X', amount: 1 }]"]},["\\"B, D, C\\"","\\"X\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`queueDemo\`: Orders come as a list: \`'+Asha'\` puts somebody at the end of the queue, \`'-'\` serves the first one. It gives who still waits.

\`queueDemo(['+Asha', '+Dev', '-', '+Mia'])\` gives \`["ev", "ia"]\`. It should give \`["Dev", "Mia"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`queueDemo\`: Orders ki list: \`'+Asha'\` line ke ant mein, \`'-'\` pehle wale ko serve. Jo ab bhi khade hain wo de.

\`queueDemo(['+Asha', '+Dev', '-', '+Mia'])\` \`["ev", "ia"]\` deta hai. Hona chahiye \`["Dev", "Mia"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function queueDemo(orders) {
  const queue = [];
  for (const o of orders) {
    if (o === '-') queue.shift();
    else queue.push(o.slice(2));
  }
  return queue;
}`, solution: `function queueDemo(orders) {
  const queue = [];
  for (const o of orders) {
    if (o === '-') queue.shift();
    else queue.push(o.slice(1));
  }
  return queue;
}`, test: `return jsx({"f":"queueDemo","args":["['+Asha', '+Dev', '-', '+Mia']","['-']","['+X']"]},["[\\"Dev\\", \\"Mia\\"]","[]","[\\"X\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`missingSamples\`: Time stamps in seconds that should come every \`step\`: gaps \`[after, how many are missing]\`.

\`missingSamples([0, 10, 20, 50, 60], 10)\` gives \`[[0, 1], [10, 3], [20, 3]]\`. It should give \`[[20, 2]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`missingSamples\`: Time stamps (seconds) jo har \`step\` par aane chahiye: gaps \`[kiske baad, kitne missing]\`.

\`missingSamples([0, 10, 20, 50, 60], 10)\` \`[[0, 1], [10, 3], [20, 3]]\` deta hai. Hona chahiye \`[[20, 2]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function missingSamples(t, step) {
  return t.slice(2).flatMap((x, i) => {
    const n = Math.round((x - t[i]) / step) - 1;
    return n > 0 ? [[t[i], n]] : [];
  });
}`, solution: `function missingSamples(t, step) {
  return t.slice(1).flatMap((x, i) => {
    const n = Math.round((x - t[i]) / step) - 1;
    return n > 0 ? [[t[i], n]] : [];
  });
}`, test: 'return jsx({"f":"missingSamples","args":["[0, 10, 20, 50, 60], 10","[0], 5"]},["[[20, 2]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`drawTree\`: Draw a tree as text: each level with two more spaces and \`- \`.

\`drawTree({ name: 'src', children: [{ name: 'app.js' }, { name: 'ui', children: [{ name: 'menu.js' }] }] })\` gives \`"- src,  - app.js,  - ui,    - menu.js"\`. It should give \`"- src\\n  - app.js\\n  - ui\\n    - menu.js"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`drawTree\`: Tree ko text mein banao: har level do spaces aur \`- \`.

\`drawTree({ name: 'src', children: [{ name: 'app.js' }, { name: 'ui', children: [{ name: 'menu.js' }] }] })\` \`"- src,  - app.js,  - ui,    - menu.js"\` deta hai. Hona chahiye \`"- src\\n  - app.js\\n  - ui\\n    - menu.js"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function drawTree(node, depth = 0) {
  return [
    \`\${'  '.repeat(depth)}- \${node.name}\`,
    ...(node.children ?? []).map((c) => drawTree(c, depth + 1)),
  ].join();
}`, solution: `function drawTree(node, depth = 0) {
  return [
    \`\${'  '.repeat(depth)}- \${node.name}\`,
    ...(node.children ?? []).map((c) => drawTree(c, depth + 1)),
  ].join('\\n');
}`, test: `return jsx({"f":"drawTree","args":["{ name: 'src', children: [{ name: 'app.js' }, { name: 'ui', children: [{ name: 'menu.js' }] }] }","{ name: 'x' }"]},["\\"- src\\\\n  - app.js\\\\n  - ui\\\\n    - menu.js\\"","\\"- x\\""]);` } },
  ],
};
