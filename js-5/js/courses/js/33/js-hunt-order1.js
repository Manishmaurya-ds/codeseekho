export default {
  id: 'js-hunt-order1',
  title: { en: 'Bug hunt: wrong way round (1)', hi: 'Bug hunt: Ulta order (1)' },
  blocks: [
    { en: '`a - b` sorts upwards, `b - a` downwards; `push` puts at the end, `unshift` at the front; `pop` takes the last, `shift` the first. **Look at the first and at the last element of the result.**', hi: '`a - b` badhta, `b - a` ghat-ta; `push` ant mein, `unshift` aage; `pop` aakhri, `shift` pehla. **Result ka pehla aur aakhri element dekho.**' },
    { exercise: { task: { en: `**Bug report.** \`lastLetter\`: It gives the last letter of a word.

\`lastLetter('India')\` gives \`"I"\`. It should give \`"a"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lastLetter\`: Word ka aakhri akshar de.

\`lastLetter('India')\` \`"I"\` deta hai. Hona chahiye \`"a"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lastLetter(word) {
  return word[0];
}`, solution: `function lastLetter(word) {
  return word.at(-1);
}`, test: `return jsx({"f":"lastLetter","args":["'India'","'x'","'Surat'"]},["\\"a\\"","\\"x\\"","\\"t\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`reversedList\`: The list in the opposite order, without changing it.

\`reversedList([1, 2, 3])\` gives \`[1, 2, 3]\`. It should give \`[3, 2, 1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`reversedList\`: Ulte order mein list, bina use badle.

\`reversedList([1, 2, 3])\` \`[1, 2, 3]\` deta hai. Hona chahiye \`[3, 2, 1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function reversedList(list) {
  return list;
}`, solution: `function reversedList(list) {
  return list.toReversed();
}`, test: 'return jsx({"f":"reversedList","args":["[1, 2, 3]","[]"]},["[3, 2, 1]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sortNumbers\`: It sorts numbers from small to big and leaves the original list alone.

\`sortNumbers([10, 9, 1])\` gives \`[10, 9, 1]\`. It should give \`[1, 9, 10]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sortNumbers\`: Numbers ko chhote se bada, original list na badle.

\`sortNumbers([10, 9, 1])\` \`[10, 9, 1]\` deta hai. Hona chahiye \`[1, 9, 10]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sortNumbers(list) {
  return [...list].sort((a, b) => b - a);
}`, solution: `function sortNumbers(list) {
  return [...list].sort((a, b) => a - b);
}`, test: 'return jsx({"f":"sortNumbers","args":["[10, 9, 1]","[]","[3, -3, 0]"]},["[1, 9, 10]","[]","[-3, 0, 3]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fromPy12\`: \`dict(sorted(d.items(), key=lambda p: p[1]))\` as a list of pairs

\`fromPy12({ a: 3, b: 1, c: 2 })\` gives \`[["a", 3], ["c", 2], ["b", 1]]\`. It should give \`[["b", 1], ["c", 2], ["a", 3]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy12\`: \`dict(sorted(d.items(), key=lambda p: p[1]))\`, pairs ki list mein

\`fromPy12({ a: 3, b: 1, c: 2 })\` \`[["a", 3], ["c", 2], ["b", 1]]\` deta hai. Hona chahiye \`[["b", 1], ["c", 2], ["a", 3]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy12(d) {
  return Object.entries(d).sort((a, b) => b[1] - a[1]);
}`, solution: `function fromPy12(d) {
  return Object.entries(d).sort((a, b) => a[1] - b[1]);
}`, test: 'return jsx({"f":"fromPy12","args":["{ a: 3, b: 1, c: 2 }","{}"]},["[[\\"b\\", 1], [\\"c\\", 2], [\\"a\\", 3]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sortMap\`: A new Map, sorted by value, the biggest first.

\`sortMap(new Map([['a', 1], ['b', 9], ['c', 5]]))\` gives \`Map {"a" => 1, "c" => 5, "b" => 9}\`. It should give \`Map {"b" => 9, "c" => 5, "a" => 1}\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sortMap\`: Naya Map, value se sorted, bada pehle.

\`sortMap(new Map([['a', 1], ['b', 9], ['c', 5]]))\` \`Map {"a" => 1, "c" => 5, "b" => 9}\` deta hai. Hona chahiye \`Map {"b" => 9, "c" => 5, "a" => 1}\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sortMap(map) {
  return new Map([...map].sort((a, b) => a[1] - b[1]));
}`, solution: `function sortMap(map) {
  return new Map([...map].sort((a, b) => b[1] - a[1]));
}`, test: `return jsx({"f":"sortMap","args":["new Map([['a', 1], ['b', 9], ['c', 5]])","new Map()"]},["Map {\\"b\\" => 9, \\"c\\" => 5, \\"a\\" => 1}","Map {}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`commonFriends\`: The friends that two people share, sorted.

\`commonFriends(['Mia', 'Dev', 'Om'], ['Om', 'Mia'])\` gives \`["Om", "Mia"]\`. It should give \`["Mia", "Om"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`commonFriends\`: Do logon ke common dost, sorted.

\`commonFriends(['Mia', 'Dev', 'Om'], ['Om', 'Mia'])\` \`["Om", "Mia"]\` deta hai. Hona chahiye \`["Mia", "Om"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function commonFriends(a, b) {
  return [...new Set(a).intersection(new Set(b))];
}`, solution: `function commonFriends(a, b) {
  return [...new Set(a).intersection(new Set(b))].sort();
}`, test: `return jsx({"f":"commonFriends","args":["['Mia', 'Dev', 'Om'], ['Om', 'Mia']","['A'], ['B']"]},["[\\"Mia\\", \\"Om\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`fromPy4\`: \`sorted(words, key=lambda w: (-len(w), w))\`

\`fromPy4(['b', 'aaa', 'cc', 'a'])\` gives \`["a", "b", "cc", "aaa"]\`. It should give \`["aaa", "cc", "a", "b"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy4\`: \`sorted(words, key=lambda w: (-len(w), w))\`

\`fromPy4(['b', 'aaa', 'cc', 'a'])\` \`["a", "b", "cc", "aaa"]\` deta hai. Hona chahiye \`["aaa", "cc", "a", "b"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy4(words) {
  return words.toSorted((a, b) => a.length - b.length || (a < b ? -1 : 1));
}`, solution: `function fromPy4(words) {
  return words.toSorted((a, b) => b.length - a.length || (a < b ? -1 : 1));
}`, test: `return jsx({"f":"fromPy4","args":["['b', 'aaa', 'cc', 'a']","['x']"]},["[\\"aaa\\", \\"cc\\", \\"a\\", \\"b\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`paidNames\`: The names of all who have paid, in alphabetical order. (\`{ name, paid }\`)

\`paidNames([{ name: 'Tara', paid: true }, { name: 'Dev', paid: false }, { name: 'Asha', paid: true }])\` gives \`["Tara", "Asha"]\`. It should give \`["Asha", "Tara"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`paidNames\`: Jinhone pay kiya unke naam, alphabet order. (\`{ name, paid }\`)

\`paidNames([{ name: 'Tara', paid: true }, { name: 'Dev', paid: false }, { name: 'Asha', paid: true }])\` \`["Tara", "Asha"]\` deta hai. Hona chahiye \`["Asha", "Tara"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function paidNames(list) {
  return list.filter((p) => p.paid).map((p) => p.name);
}`, solution: `function paidNames(list) {
  return list
    .filter((p) => p.paid)
    .map((p) => p.name)
    .sort();
}`, test: `return jsx({"f":"paidNames","args":["[{ name: 'Tara', paid: true }, { name: 'Dev', paid: false }, { name: 'Asha', paid: true }]","[]"]},["[\\"Asha\\", \\"Tara\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`qualityFor\`: Adaptive streaming: best quality \`[name, needed Mbit]\` that needs at most 80 % of the speed; otherwise the lowest.

\`qualityFor(10, [['360p', 1], ['720p', 5], ['1080p', 9]])\` gives \`"360p"\`. It should give \`"720p"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`qualityFor\`: Adaptive streaming: best quality \`[name, needed Mbit]\` jo speed ke 80 % tak; warna sabse kam.

\`qualityFor(10, [['360p', 1], ['720p', 5], ['1080p', 9]])\` \`"360p"\` deta hai. Hona chahiye \`"720p"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function qualityFor(speed, list) {
  return (list.filter(([, n]) => n <= speed * 0.8)[0] ?? list[0])[0];
}`, solution: `function qualityFor(speed, list) {
  return (list.filter(([, n]) => n <= speed * 0.8).at(-1) ?? list[0])[0];
}`, test: `return jsx({"f":"qualityFor","args":["10, [['360p', 1], ['720p', 5], ['1080p', 9]]","0.5, [['360p', 1], ['720p', 5]]"]},["\\"720p\\"","\\"360p\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`turtleRace\`: Two racers: speed \`a\` with a head start of \`start\` m, speed \`b\` (m/s). After how many whole seconds has the second one caught up? Never: −1.

\`turtleRace(2, 5, 30)\` gives \`-10\`. It should give \`10\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`turtleRace\`: Do racers: speed \`a\` \`start\` m aage se, speed \`b\` (m/s). Kitne poore seconds mein doosra pakad lega? Kabhi nahi: −1.

\`turtleRace(2, 5, 30)\` \`-10\` deta hai. Hona chahiye \`10\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function turtleRace(a, b, start) {
  if (start <= 0) return 0;
  return b <= a ? -1 : Math.ceil(start / (a - b));
}`, solution: `function turtleRace(a, b, start) {
  if (start <= 0) return 0;
  return b <= a ? -1 : Math.ceil(start / (b - a));
}`, test: 'return jsx({"f":"turtleRace","args":["2, 5, 30","5, 5, 1","1, 10, 0"]},["10","-1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`byLength\`: Shortest word first; equal length: alphabet.

\`byLength(['kiwi', 'fig', 'apple', 'date'])\` gives \`["apple", "date", "kiwi", "fig"]\`. It should give \`["fig", "date", "kiwi", "apple"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`byLength\`: Sabse chhota word pehle; length barabar: alphabet.

\`byLength(['kiwi', 'fig', 'apple', 'date'])\` \`["apple", "date", "kiwi", "fig"]\` deta hai. Hona chahiye \`["fig", "date", "kiwi", "apple"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function byLength(words) {
  return [...words].sort(
    (a, b) => b.length - a.length || a.localeCompare(b),
  );
}`, solution: `function byLength(words) {
  return [...words].sort(
    (a, b) => a.length - b.length || a.localeCompare(b),
  );
}`, test: `return jsx({"f":"byLength","args":["['kiwi', 'fig', 'apple', 'date']","['b', 'a']"]},["[\\"fig\\", \\"date\\", \\"kiwi\\", \\"apple\\"]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`pickPath\`: Walk through the warehouse in a snake: odd aisles upwards, even ones downwards. Sort places \`[aisle, shelf]\`.

\`pickPath([[2, 1], [1, 9], [2, 7], [1, 2]])\` gives \`[[1, 2], [1, 9], [2, 1], [2, 7]]\`. It should give \`[[1, 2], [1, 9], [2, 7], [2, 1]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pickPath\`: Warehouse mein saanp jaisa: odd aisles upar, even neeche. Jagah \`[aisle, shelf]\` sort karo.

\`pickPath([[2, 1], [1, 9], [2, 7], [1, 2]])\` \`[[1, 2], [1, 9], [2, 1], [2, 7]]\` deta hai. Hona chahiye \`[[1, 2], [1, 9], [2, 7], [2, 1]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pickPath(l) {
  return l.toSorted(
    (a, b) => a[0] - b[0] || (a[0] % 2 ? a[1] - b[1] : a[1] - b[1]),
  );
}`, solution: `function pickPath(l) {
  return l.toSorted(
    (a, b) => a[0] - b[0] || (a[0] % 2 ? a[1] - b[1] : b[1] - a[1]),
  );
}`, test: 'return jsx({"f":"pickPath","args":["[[2, 1], [1, 9], [2, 7], [1, 2]]","[]"]},["[[1, 2], [1, 9], [2, 7], [2, 1]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`mixFeed\`: Mix two feeds with \`a\` % and \`b\` % protein so that \`goal\` % come out: share of the first in percent (rounded), null if it is not possible.

\`mixFeed(40, 10, 16)\` gives \`null\`. It should give \`20\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mixFeed\`: \`a\` % aur \`b\` % protein wale do chaare milao ki \`goal\` % ho: pehle ka hissa percent (rounded), na ho toh null.

\`mixFeed(40, 10, 16)\` \`null\` deta hai. Hona chahiye \`20\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mixFeed(a, b, goal) {
  const p = (goal - b) / (b - a);
  return p < 0 || p > 1 ? null : Math.round(p * 100);
}`, solution: `function mixFeed(a, b, goal) {
  const p = (goal - b) / (a - b);
  return p < 0 || p > 1 ? null : Math.round(p * 100);
}`, test: 'return jsx({"f":"mixFeed","args":["40, 10, 16","20, 10, 30"]},["20","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sortByPrice\`: Products \`{ name, price }\`, cheapest first; equal price: by name.

\`sortByPrice([{ name: 'Cup', price: 90 }, { name: 'Bag', price: 90 }, { name: 'Pen', price: 10 }])\` gives \`[{ name: "Bag", price: 90 }, { name: "Cup", price: 90 }, { name: "Pen", price: 10 }]\`. It should give \`[{ name: "Pen", price: 10 }, { name: "Bag", price: 90 }, { name: "Cup", price: 90 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sortByPrice\`: Products \`{ name, price }\`, sasta pehle; price barabar: naam se.

\`sortByPrice([{ name: 'Cup', price: 90 }, { name: 'Bag', price: 90 }, { name: 'Pen', price: 10 }])\` \`[{ name: "Bag", price: 90 }, { name: "Cup", price: 90 }, { name: "Pen", price: 10 }]\` deta hai. Hona chahiye \`[{ name: "Pen", price: 10 }, { name: "Bag", price: 90 }, { name: "Cup", price: 90 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sortByPrice(list) {
  return list.toSorted(
    (a, b) => b.price - a.price || a.name.localeCompare(b.name),
  );
}`, solution: `function sortByPrice(list) {
  return list.toSorted(
    (a, b) => a.price - b.price || a.name.localeCompare(b.name),
  );
}`, test: `return jsx({"f":"sortByPrice","args":["[{ name: 'Cup', price: 90 }, { name: 'Bag', price: 90 }, { name: 'Pen', price: 10 }]","[]"]},["[{ name: \\"Pen\\", price: 10 }, { name: \\"Bag\\", price: 90 }, { name: \\"Cup\\", price: 90 }]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`isStraight\`: Do five ranks (2 to 14) form a row (any order)?

\`isStraight([5, 3, 4, 7, 6])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isStraight\`: Kya paanch ranks (2 se 14) ek qatar (kisi bhi order)?

\`isStraight([5, 3, 4, 7, 6])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isStraight(r) {
  const s = r.toSorted((a, b) => b - a);
  return s.every((x, i) => i === 0 || x === s[i - 1] + 1);
}`, solution: `function isStraight(r) {
  const s = r.toSorted((a, b) => a - b);
  return s.every((x, i) => i === 0 || x === s[i - 1] + 1);
}`, test: 'return jsx({"f":"isStraight","args":["[5, 3, 4, 7, 6]","[2, 2, 3, 4, 5]","[10, 11, 12, 13, 14]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`perSqft\`: Price per square foot, rounded; the cheapest flat of \`[{ name, price, sqft }]\`. \`[name, price per sqft]\`

\`perSqft([{ name: 'A', price: 5000000, sqft: 1000 }, { name: 'B', price: 4800000, sqft: 800 }])\` gives \`["B", 6000]\`. It should give \`["A", 5000]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`perSqft\`: Per square foot price, rounded; \`[{ name, price, sqft }]\` ka sabse sasta. \`[name, price per sqft]\`

\`perSqft([{ name: 'A', price: 5000000, sqft: 1000 }, { name: 'B', price: 4800000, sqft: 800 }])\` \`["B", 6000]\` deta hai. Hona chahiye \`["A", 5000]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function perSqft(l) {
  return l
    .map((f) => [f.name, Math.round(f.price / f.sqft)])
    .sort((a, b) => b[1] - a[1])[0];
}`, solution: `function perSqft(l) {
  return l
    .map((f) => [f.name, Math.round(f.price / f.sqft)])
    .sort((a, b) => a[1] - b[1])[0];
}`, test: `return jsx({"f":"perSqft","args":["[{ name: 'A', price: 5000000, sqft: 1000 }, { name: 'B', price: 4800000, sqft: 800 }]","[{ name: 'X', price: 100, sqft: 3 }]"]},["[\\"A\\", 5000]","[\\"X\\", 33]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`pyRange\`: Python's \`list(range(a, b, step))\`, also with a negative step.

\`pyRange(0, 5, 2)\` gives \`[4, 2, 0]\`. It should give \`[0, 2, 4]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pyRange\`: Python ka \`list(range(a, b, step))\`, negative step bhi.

\`pyRange(0, 5, 2)\` \`[4, 2, 0]\` deta hai. Hona chahiye \`[0, 2, 4]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pyRange(a, b, step) {
  const out = [];
  for (let i = a; step > 0 ? i < b : i > b; i += step) out.unshift(i);
  return out;
}`, solution: `function pyRange(a, b, step) {
  const out = [];
  for (let i = a; step > 0 ? i < b : i > b; i += step) out.push(i);
  return out;
}`, test: 'return jsx({"f":"pyRange","args":["0, 5, 2","5, 0, -2","3, 3, 1"]},["[0, 2, 4]","[5, 3, 1]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`squeeze\`: Equal neighbours become one: \`'aaabbc'\` gives \`'abc'\`, \`'aabaa'\` gives \`'aba'\`.

\`squeeze('aaabbc')\` gives \`"abbc"\`. It should give \`"abc"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`squeeze\`: Barabar padosi ek: \`'aaabbc'\` se \`'abc'\`, \`'aabaa'\` se \`'aba'\`.

\`squeeze('aaabbc')\` \`"abbc"\` deta hai. Hona chahiye \`"abc"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function squeeze(text) {
  let result = '';
  for (const c of text) {
    if (c !== result[0]) result += c;
  }
  return result;
}`, solution: `function squeeze(text) {
  let result = '';
  for (const c of text) {
    if (c !== result.at(-1)) result += c;
  }
  return result;
}`, test: `return jsx({"f":"squeeze","args":["'aaabbc'","'aabaa'","''"]},["\\"abc\\"","\\"aba\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`percentile\`: The value below which \`p\` percent lie: sort, take the entry at \`ceil(p / 100 * n)\` (from 1).

\`percentile([15, 20, 35, 40, 50], 40)\` gives \`40\`. It should give \`20\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`percentile\`: Wo value jiske neeche \`p\` percent: sort, \`ceil(p / 100 * n)\` wali entry (1 se).

\`percentile([15, 20, 35, 40, 50], 40)\` \`40\` deta hai. Hona chahiye \`20\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function percentile(list, p) {
  return list.toSorted((a, b) => b - a)[
    Math.max(1, Math.ceil((p / 100) * list.length)) - 1
  ];
}`, solution: `function percentile(list, p) {
  return list.toSorted((a, b) => a - b)[
    Math.max(1, Math.ceil((p / 100) * list.length)) - 1
  ];
}`, test: 'return jsx({"f":"percentile","args":["[15, 20, 35, 40, 50], 40","[1, 2, 3, 4], 100","[7], 10"]},["20","4","7"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cheapestThree\`: "The cheapest of three is free": sort the prices downwards, in each group of three the last one costs nothing.

\`cheapestThree([100, 50, 80])\` gives \`130\`. It should give \`180\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cheapestThree\`: "Teen mein sabse sasta free": prices ghatte sort, har teen ke group ka aakhri free.

\`cheapestThree([100, 50, 80])\` \`130\` deta hai. Hona chahiye \`180\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cheapestThree(prices) {
  return prices
    .toSorted((a, b) => a - b)
    .reduce((s, p, i) => s + (i % 3 === 2 ? 0 : p), 0);
}`, solution: `function cheapestThree(prices) {
  return prices
    .toSorted((a, b) => b - a)
    .reduce((s, p, i) => s + (i % 3 === 2 ? 0 : p), 0);
}`, test: 'return jsx({"f":"cheapestThree","args":["[100, 50, 80]","[10, 20]","[5, 5, 5, 9, 9, 9]"]},["180","30","28"]);' } },
    { exercise: { task: { en: `**Bug report.** \`pairSums\`: All sums of two different places, sorted and each once.

\`pairSums([1, 2, 3])\` gives \`[5, 4, 3]\`. It should give \`[3, 4, 5]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pairSums\`: Do alag jagahon ke saare jod, sorted, har ek ek baar.

\`pairSums([1, 2, 3])\` \`[5, 4, 3]\` deta hai. Hona chahiye \`[3, 4, 5]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pairSums(list) {
  return [
    ...new Set(list.flatMap((a, i) => list.slice(i + 1).map((b) => a + b))),
  ].sort((a, b) => b - a);
}`, solution: `function pairSums(list) {
  return [
    ...new Set(list.flatMap((a, i) => list.slice(i + 1).map((b) => a + b))),
  ].sort((a, b) => a - b);
}`, test: 'return jsx({"f":"pairSums","args":["[1, 2, 3]","[5, 5]","[1]"]},["[3, 4, 5]","[10]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bestCoupon\`: Which coupon code saves the most? \`{ code, off, min }\` (off in rupees); none fits: null.

\`bestCoupon(800, [{ code: 'A', off: 50, min: 0 }, { code: 'B', off: 200, min: 1000 }, { code: 'C', off: 90, min: 700 }])\` gives \`"A"\`. It should give \`"C"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bestCoupon\`: Kaunsa coupon code sabse zyada bachata? \`{ code, off, min }\` (off rupees); koi nahi: null.

\`bestCoupon(800, [{ code: 'A', off: 50, min: 0 }, { code: 'B', off: 200, min: 1000 }, { code: 'C', off: 90, min: 700 }])\` \`"A"\` deta hai. Hona chahiye \`"C"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bestCoupon(total, list) {
  return (
    list.filter((c) => total >= c.min).sort((a, b) => a.off - b.off)[0]
      ?.code ?? null
  );
}`, solution: `function bestCoupon(total, list) {
  return (
    list.filter((c) => total >= c.min).sort((a, b) => b.off - a.off)[0]
      ?.code ?? null
  );
}`, test: `return jsx({"f":"bestCoupon","args":["800, [{ code: 'A', off: 50, min: 0 }, { code: 'B', off: 200, min: 1000 }, { code: 'C', off: 90, min: 700 }]","10, [{ code: 'A', off: 5, min: 100 }]"]},["\\"C\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`leaderboard\`: \`{ name, points }\` become lines \`'1. Mia (30)'\`, best first.

\`leaderboard([{ name: 'Dev', points: 10 }, { name: 'Mia', points: 30 }])\` gives \`["1. Dev (10)", "2. Mia (30)"]\`. It should give \`["1. Mia (30)", "2. Dev (10)"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`leaderboard\`: \`{ name, points }\` se lines \`'1. Mia (30)'\`, best pehle.

\`leaderboard([{ name: 'Dev', points: 10 }, { name: 'Mia', points: 30 }])\` \`["1. Dev (10)", "2. Mia (30)"]\` deta hai. Hona chahiye \`["1. Mia (30)", "2. Dev (10)"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function leaderboard(players) {
  return players
    .toSorted((a, b) => a.points - b.points)
    .map((p, i) => \`\${i + 1}. \${p.name} (\${p.points})\`);
}`, solution: `function leaderboard(players) {
  return players
    .toSorted((a, b) => b.points - a.points)
    .map((p, i) => \`\${i + 1}. \${p.name} (\${p.points})\`);
}`, test: `return jsx({"f":"leaderboard","args":["[{ name: 'Dev', points: 10 }, { name: 'Mia', points: 30 }]","[]"]},["[\\"1. Mia (30)\\", \\"2. Dev (10)\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`keysOver\`: It gives a list of the names whose value is more than \`limit\`.

\`keysOver({ a: 5, b: 50, c: 70 }, 10)\` gives \`["c", "b"]\`. It should give \`["b", "c"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`keysOver\`: Un naamon ki list jinki value \`limit\` se zyada.

\`keysOver({ a: 5, b: 50, c: 70 }, 10)\` \`["c", "b"]\` deta hai. Hona chahiye \`["b", "c"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function keysOver(object, limit) {
  const names = [];
  for (const key in object) {
    if (object[key] > limit) names.unshift(key);
  }
  return names;
}`, solution: `function keysOver(object, limit) {
  const names = [];
  for (const key in object) {
    if (object[key] > limit) names.push(key);
  }
  return names;
}`, test: 'return jsx({"f":"keysOver","args":["{ a: 5, b: 50, c: 70 }, 10","{ x: 1 }, 5"]},["[\\"b\\", \\"c\\"]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`chunksOf\`: It cuts the list into pieces of \`size\` elements; the last one may be shorter.

\`chunksOf([1, 2, 3, 4, 5], 2)\` gives \`[[5], [3, 4], [1, 2]]\`. It should give \`[[1, 2], [3, 4], [5]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`chunksOf\`: List ko \`size\` ke tukdon mein; aakhri chhota ho sakta hai.

\`chunksOf([1, 2, 3, 4, 5], 2)\` \`[[5], [3, 4], [1, 2]]\` deta hai. Hona chahiye \`[[1, 2], [3, 4], [5]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function chunksOf(list, size) {
  const result = [];
  for (let i = 0; i < list.length; i += size)
    result.unshift(list.slice(i, i + size));
  return result;
}`, solution: `function chunksOf(list, size) {
  const result = [];
  for (let i = 0; i < list.length; i += size)
    result.push(list.slice(i, i + size));
  return result;
}`, test: 'return jsx({"f":"chunksOf","args":["[1, 2, 3, 4, 5], 2","[], 3","[1, 2], 5"]},["[[1, 2], [3, 4], [5]]","[]","[[1, 2]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`maintenanceDue\`: Machines \`{ name, hours, last }\`: due when \`hours - last\` ≥ \`every\`; soonest first, also those with less than 50 hours left.

\`maintenanceDue([{ name: 'A', hours: 1000, last: 400 }, { name: 'B', hours: 700, last: 240 }, { name: 'C', hours: 100, last: 0 }], 500)\` gives \`[["B", 40], ["A", -100]]\`. It should give \`[["A", -100], ["B", 40]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`maintenanceDue\`: Machines \`{ name, hours, last }\`: \`hours - last\` ≥ \`every\` toh due; jaldi wale pehle, 50 se kam ghante bache wale bhi.

\`maintenanceDue([{ name: 'A', hours: 1000, last: 400 }, { name: 'B', hours: 700, last: 240 }, { name: 'C', hours: 100, last: 0 }], 500)\` \`[["B", 40], ["A", -100]]\` deta hai. Hona chahiye \`[["A", -100], ["B", 40]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function maintenanceDue(l, every) {
  return l
    .map((m) => [m.name, every - (m.hours - m.last)])
    .filter(([, left]) => left < 50)
    .sort((a, b) => b[1] - a[1]);
}`, solution: `function maintenanceDue(l, every) {
  return l
    .map((m) => [m.name, every - (m.hours - m.last)])
    .filter(([, left]) => left < 50)
    .sort((a, b) => a[1] - b[1]);
}`, test: `return jsx({"f":"maintenanceDue","args":["[{ name: 'A', hours: 1000, last: 400 }, { name: 'B', hours: 700, last: 240 }, { name: 'C', hours: 100, last: 0 }], 500","[], 1"]},["[[\\"A\\", -100], [\\"B\\", 40]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`splitWhen\`: Begin a new section whenever \`test(entry)\` is true.

\`splitWhen([1, 2, 9, 3, 9, 4], (x) => x === 9)\` gives \`[[1, 2, 9, 3, 9, 4], []]\`. It should give \`[[1, 2], [9, 3], [9, 4]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`splitWhen\`: Jab bhi \`test(entry)\` true ho, naya hissa shuru.

\`splitWhen([1, 2, 9, 3, 9, 4], (x) => x === 9)\` \`[[1, 2, 9, 3, 9, 4], []]\` deta hai. Hona chahiye \`[[1, 2], [9, 3], [9, 4]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function splitWhen(list, test) {
  const out = [[]];
  for (const x of list) {
    if (test(x) && out.at(-1).length) out.push([]);
    out[0].push(x);
  }
  return out;
}`, solution: `function splitWhen(list, test) {
  const out = [[]];
  for (const x of list) {
    if (test(x) && out.at(-1).length) out.push([]);
    out.at(-1).push(x);
  }
  return out;
}`, test: 'return jsx({"f":"splitWhen","args":["[1, 2, 9, 3, 9, 4], (x) => x === 9","[1, 2], () => false"]},["[[1, 2], [9, 3], [9, 4]]","[[1, 2]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`kitchenScreen\`: Orders \`{ id, minutes, status }\`: only \`'cooking'\`, oldest first, over 20 minutes with \`'!'\` behind the id.

\`kitchenScreen([{ id: 1, minutes: 5, status: 'cooking' }, { id: 2, minutes: 25, status: 'cooking' }, { id: 3, minutes: 30, status: 'done' }])\` gives \`["1", "2!"]\`. It should give \`["2!", "1"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`kitchenScreen\`: Orders \`{ id, minutes, status }\`: sirf \`'cooking'\`, purana pehle, 20 minutes se zyada par id ke peeche \`'!'\`.

\`kitchenScreen([{ id: 1, minutes: 5, status: 'cooking' }, { id: 2, minutes: 25, status: 'cooking' }, { id: 3, minutes: 30, status: 'done' }])\` \`["1", "2!"]\` deta hai. Hona chahiye \`["2!", "1"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function kitchenScreen(l) {
  return l
    .filter((o) => o.status === 'cooking')
    .sort((a, b) => a.minutes - b.minutes)
    .map((o) => o.id + (o.minutes > 20 ? '!' : ''));
}`, solution: `function kitchenScreen(l) {
  return l
    .filter((o) => o.status === 'cooking')
    .sort((a, b) => b.minutes - a.minutes)
    .map((o) => o.id + (o.minutes > 20 ? '!' : ''));
}`, test: `return jsx({"f":"kitchenScreen","args":["[{ id: 1, minutes: 5, status: 'cooking' }, { id: 2, minutes: 25, status: 'cooking' }, { id: 3, minutes: 30, status: 'done' }]","[]"]},["[\\"2!\\", \\"1\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`groupAnagrams\`: Words made of the same letters into groups, in the order in which they appear.

\`groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])\` gives \`[["eat"], ["tea"], ["tan"], ["ate"], ["nat"], ["bat"]]\`. It should give \`[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`groupAnagrams\`: Same letters wale words groups mein, aane ke order mein.

\`groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])\` \`[["eat"], ["tea"], ["tan"], ["ate"], ["nat"], ["bat"]]\` deta hai. Hona chahiye \`[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function groupAnagrams(words) {
  const m = new Map();
  for (const w of words) {
    const k = [...w].join('');
    m.set(k, [...(m.get(k) ?? []), w]);
  }
  return [...m.values()];
}`, solution: `function groupAnagrams(words) {
  const m = new Map();
  for (const w of words) {
    const k = [...w].sort().join('');
    m.set(k, [...(m.get(k) ?? []), w]);
  }
  return [...m.values()];
}`, test: `return jsx({"f":"groupAnagrams","args":["['eat', 'tea', 'tan', 'ate', 'nat', 'bat']","['x']"]},["[[\\"eat\\", \\"tea\\", \\"ate\\"], [\\"tan\\", \\"nat\\"], [\\"bat\\"]]","[[\\"x\\"]]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`triangleMin\`: A triangle of numbers: from the top to the bottom, each time to one of the two below. The smallest sum.

\`triangleMin([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]])\` gives \`NaN\`. It should give \`11\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`triangleMin\`: Numbers ka triangle: upar se neeche, har baar neeche ke do mein se ek. Sabse chhota jod.

\`triangleMin([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]])\` \`NaN\` deta hai. Hona chahiye \`11\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function triangleMin(t) {
  const dp = [...t[0]];
  for (let y = t.length - 2; y >= 0; y--)
    t[y].forEach((v, x) => {
      dp[x] = v + Math.min(dp[x], dp[x + 1]);
    });
  return dp[0];
}`, solution: `function triangleMin(t) {
  const dp = [...t.at(-1)];
  for (let y = t.length - 2; y >= 0; y--)
    t[y].forEach((v, x) => {
      dp[x] = v + Math.min(dp[x], dp[x + 1]);
    });
  return dp[0];
}`, test: 'return jsx({"f":"triangleMin","args":["[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]","[[5]]","[[1], [9, 2]]"]},["11","5","3"]);' } },
  ],
};
