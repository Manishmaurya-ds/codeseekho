export default {
  id: 'js-hunt-empty1',
  title: { en: 'Bug hunt: nothing there (1)', hi: 'Bug hunt: Kuch nahi hai (1)' },
  blocks: [
    { en: '`||` takes the substitute for 0 and for an empty text, too; `??` only for `null` and `undefined`. A missing `?.` lets the program crash at the first gap in the data. **Test with an empty list, 0, an empty text and a missing key.**', hi: '`||` 0 aur khaali text par bhi substitute leta hai; `??` sirf `null` aur `undefined` par. `?.` bhoolo toh data ke pehle gap par crash. **Khaali list, 0, khaali text, missing key se test karo.**' },
    { exercise: { task: { en: `**Bug report.** \`nameOrGuest\`: It gives the name, but \`'Guest'\` when it is null or undefined.

\`nameOrGuest(null)\` gives \`null\`. It should give \`"Guest"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nameOrGuest\`: Naam de, par null ya undefined ho toh \`'Guest'\`.

\`nameOrGuest(null)\` \`null\` deta hai. Hona chahiye \`"Guest"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nameOrGuest(name) {
  return name;
}`, solution: `function nameOrGuest(name) {
  return name ?? 'Guest';
}`, test: `return jsx({"f":"nameOrGuest","args":["'Tara'","null","undefined","''"]},["\\"Tara\\"","\\"Guest\\"","\\"Guest\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`textLength\`: It gives the length of the text, but 0 when there is no text at all.

\`textLength(null)\` crashes. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`textLength\`: Text ki length de, par text hi na ho toh 0.

\`textLength(null)\` crash hota hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function textLength(text) {
  return text.length ?? 0;
}`, solution: `function textLength(text) {
  return text?.length ?? 0;
}`, test: `return jsx({"f":"textLength","args":["'Hello'","null","''"]},["5","0","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`secondLast\`: It gives the second element from the end, or null if there is none.

\`secondLast([1])\` gives \`undefined\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`secondLast\`: Ant se doosra element, na ho toh null.

\`secondLast([1])\` \`undefined\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function secondLast(list) {
  return list.at(-2);
}`, solution: `function secondLast(list) {
  return list.at(-2) ?? null;
}`, test: `return jsx({"f":"secondLast","args":["[1, 2, 3]","[1]","['a', 'b']"]},["2","null","\\"a\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`takeMatches\`: One heap of \`n\` matches; each player takes 1 to \`max\`; whoever takes the last one wins. Leave the other one a multiple of \`max + 1\`: give the number to take, or 1 if that is not possible.

\`takeMatches(8, 3)\` gives \`0\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`takeMatches\`: \`n\` maachis ka ek dher; har player 1 se \`max\` le; aakhri lene wala jeete. Doosre ko \`max + 1\` ka multiple chhodo: kitni leni hai, na ho sake toh 1.

\`takeMatches(8, 3)\` \`0\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function takeMatches(n, max) {
  return n % (max + 1);
}`, solution: `function takeMatches(n, max) {
  return n % (max + 1) || 1;
}`, test: 'return jsx({"f":"takeMatches","args":["21, 3","10, 3","8, 3","100, 10"]},["1","2","1","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`findTags\`: All words that begin with \`#\`: \`'#js and #web_dev'\`.

\`findTags('no tags')\` gives \`null\`. It should give \`[]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`findTags\`: \`#\` se shuru hone wale saare words: \`'#js and #web_dev'\`.

\`findTags('no tags')\` \`null\` deta hai. Hona chahiye \`[]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function findTags(text) {
  return text.match(/#\\w+/g);
}`, solution: `function findTags(text) {
  return text.match(/#\\w+/g) ?? [];
}`, test: `return jsx({"f":"findTags","args":["'#js and #web_dev'","'no tags'","'a # b'"]},["[\\"#js\\", \\"#web_dev\\"]","[]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`quotedParts\`: Everything between double quotes, with the quotes, each pair on its own (lazy).

\`quotedParts('x')\` gives \`null\`. It should give \`[]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`quotedParts\`: Double quotes ke beech ka sab, quotes ke saath, har jodi alag (aalsi).

\`quotedParts('x')\` \`null\` deta hai. Hona chahiye \`[]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function quotedParts(text) {
  return text.match(/".*?"/g);
}`, solution: `function quotedParts(text) {
  return text.match(/".*?"/g) ?? [];
}`, test: `return jsx({"f":"quotedParts","args":["'say \\"hi\\" and \\"bye\\"'","'x'"]},["[\\"\\\\\\"hi\\\\\\"\\", \\"\\\\\\"bye\\\\\\"\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`findPins\`: All groups of exactly 6 digits (\`\\b\` marks the edge of a word).

\`findPins('none')\` gives \`null\`. It should give \`[]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`findPins\`: Theek 6 digits ke saare groups (\`\\b\` word ka kinara).

\`findPins('none')\` \`null\` deta hai. Hona chahiye \`[]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function findPins(text) {
  return text.match(/\\b\\d{6}\\b/g);
}`, solution: `function findPins(text) {
  return text.match(/\\b\\d{6}\\b/g) ?? [];
}`, test: `return jsx({"f":"findPins","args":["'pin 411001 or 400001, tel 9876543210'","'none'"]},["[\\"411001\\", \\"400001\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`firstItemName\`: The name of the first item, or null.

\`firstItemName({ items: [] })\` crashes. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`firstItemName\`: Pehle item ka naam, ya null.

\`firstItemName({ items: [] })\` crash hota hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function firstItemName(order) {
  return order.items?.[0].name ?? null;
}`, solution: `function firstItemName(order) {
  return order.items?.[0]?.name ?? null;
}`, test: `return jsx({"f":"firstItemName","args":["{ items: [{ name: 'Pen' }] }","{ items: [] }","{}"]},["\\"Pen\\"","null","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`countWordsRe\`: The number of words (groups of \`\\w\`).

\`countWordsRe('')\` crashes. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countWordsRe\`: Words ki ginti (\`\\w\` ke groups).

\`countWordsRe('')\` crash hota hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countWordsRe(text) {
  return text.match(/\\w+/g).length;
}`, solution: `function countWordsRe(text) {
  return (text.match(/\\w+/g) ?? []).length;
}`, test: `return jsx({"f":"countWordsRe","args":["'one, two; three!'","''","'a'"]},["3","0","1"]);` } },
    { exercise: { task: { en: `**Bug report.** \`mailDomain\`: The part after the \`@\` of the first e-mail in a text, or null.

\`mailDomain('none')\` gives \`undefined\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mailDomain\`: Text ke pehle e-mail ka \`@\` ke baad ka hissa, ya null.

\`mailDomain('none')\` \`undefined\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mailDomain(text) {
  return text.match(/\\S+@([\\w.]+)/)?.[1];
}`, solution: `function mailDomain(text) {
  return text.match(/\\S+@([\\w.]+)/)?.[1] ?? null;
}`, test: `return jsx({"f":"mailDomain","args":["'write to asha@mail.in now'","'none'"]},["\\"mail.in\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`countWordCat\`: How often does the **word** \`cat\` appear (not \`category\`)?

\`countWordCat('dog')\` crashes. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countWordCat\`: **Word** \`cat\` kitni baar (\`category\` nahi)?

\`countWordCat('dog')\` crash hota hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countWordCat(text) {
  return text.match(/\\bcat\\b/g).length;
}`, solution: `function countWordCat(text) {
  return (text.match(/\\bcat\\b/g) ?? []).length;
}`, test: `return jsx({"f":"countWordCat","args":["'cat category Cat cat'","'dog'"]},["2","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`countVowelsRe\`: The number of vowels, big or small, with a set \`[ … ]\`.

\`countVowelsRe('xyz')\` crashes. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countVowelsRe\`: Vowels ki ginti, bade ya chhote, set \`[ … ]\` se.

\`countVowelsRe('xyz')\` crash hota hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countVowelsRe(text) {
  return text.match(/[aeiou]/gi).length;
}`, solution: `function countVowelsRe(text) {
  return (text.match(/[aeiou]/gi) ?? []).length;
}`, test: `return jsx({"f":"countVowelsRe","args":["'Education'","'xyz'","'AEIOU'"]},["5","0","5"]);` } },
    { exercise: { task: { en: `**Bug report.** \`notBold\`: Counts the words \`tea\` that do **not** stand directly behind \`green \`.

\`notBold('green tea')\` crashes. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`notBold\`: \`tea\` word gine jo \`green \` ke theek baad **na** hon.

\`notBold('green tea')\` crash hota hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function notBold(text) {
  return text.match(/(?<!green )\\btea\\b/g).length;
}`, solution: `function notBold(text) {
  return (text.match(/(?<!green )\\btea\\b/g) ?? []).length;
}`, test: `return jsx({"f":"notBold","args":["'green tea, black tea, tea'","'green tea'"]},["2","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`subtitleAt\`: Subtitles \`[from, to, text]\`: what is shown at second \`t\`? Nothing: \`''\`.

\`subtitleAt([[0, 2, 'Hi']], 2.5)\` gives \`undefined\`. It should give \`""\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`subtitleAt\`: Subtitles \`[from, to, text]\`: second \`t\` par kya? Kuch nahi: \`''\`.

\`subtitleAt([[0, 2, 'Hi']], 2.5)\` \`undefined\` deta hai. Hona chahiye \`""\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function subtitleAt(l, t) {
  return l.find(([a, b]) => t >= a && t < b)?.[2];
}`, solution: `function subtitleAt(l, t) {
  return l.find(([a, b]) => t >= a && t < b)?.[2] ?? '';
}`, test: `return jsx({"f":"subtitleAt","args":["[[0, 2, 'Hi'], [3, 5, 'Bye']], 4","[[0, 2, 'Hi']], 2.5"]},["\\"Bye\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`getPath\`: It follows a path like \`'customer.address.city'\`. Anything missing: undefined becomes null.

\`getPath({ a: 1 }, 'a.x.y')\` gives \`undefined\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`getPath\`: \`'customer.address.city'\` jaisa path follow kare. Kuch na ho toh null.

\`getPath({ a: 1 }, 'a.x.y')\` \`undefined\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function getPath(object, path) {
  return path.split('.').reduce((o, k) => o?.[k], object);
}`, solution: `function getPath(object, path) {
  return path.split('.').reduce((o, k) => o?.[k], object) ?? null;
}`, test: `return jsx({"f":"getPath","args":["{ a: { b: { c: 5 } } }, 'a.b.c'","{ a: 1 }, 'a.x.y'","{ items: ['p', 'q'] }, 'items.1'"]},["5","null","\\"q\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`orderTotal\`: The sum of \`price * count\` of all \`items\`. No items property: 0.

\`orderTotal({})\` crashes. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`orderTotal\`: Saare \`items\` ka \`price * count\` jod. Items hi na ho: 0.

\`orderTotal({})\` crash hota hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function orderTotal(order) {
  return order.items.reduce((s, x) => s + x.price * x.count, 0);
}`, solution: `function orderTotal(order) {
  return (order.items ?? []).reduce((s, x) => s + x.price * x.count, 0);
}`, test: 'return jsx({"f":"orderTotal","args":["{ items: [{ price: 10, count: 5 }, { price: 7, count: 1 }] }","{ items: [] }","{}"]},["57","0","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`tileAt\`: Which tile is under the pixel \`[x, y]\`? Map as texts, tiles \`size\` px; outside \`'#'\`.

\`tileAt(['..'], -5, 0, 32)\` gives \`undefined\`. It should give \`"#"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tileAt\`: Pixel \`[x, y]\` ke neeche kaunsa tile? Map texts mein, tile \`size\` px; bahar \`'#'\`.

\`tileAt(['..'], -5, 0, 32)\` \`undefined\` deta hai. Hona chahiye \`"#"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tileAt(map, x, y, size) {
  return map[Math.floor(y / size)]?.[Math.floor(x / size)];
}`, solution: `function tileAt(map, x, y, size) {
  return map[Math.floor(y / size)]?.[Math.floor(x / size)] ?? '#';
}`, test: `return jsx({"f":"tileAt","args":["['..#', '.~.'], 40, 20, 32","['..'], -5, 0, 32","['..#', '.~.'], 70, 5, 32"]},["\\".\\"","\\"#\\"","\\"#\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`readingTime\`: Minutes for reading at 200 words per minute, rounded up; at least 1.

\`readingTime('word '.repeat(450))\` gives \`1\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`readingTime\`: 200 words per minute par padhne ke minutes, upar round; kam se kam 1.

\`readingTime('word '.repeat(450))\` \`1\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function readingTime(text) {
  return Math.max(1, Math.ceil((text.match(/\\S+/g) && []).length / 200));
}`, solution: `function readingTime(text) {
  return Math.max(1, Math.ceil((text.match(/\\S+/g) ?? []).length / 200));
}`, test: `return jsx({"f":"readingTime","args":["'word '.repeat(450)","'hi'","'a '.repeat(200)"]},["3","1","1"]);` } },
    { exercise: { task: { en: `**Bug report.** \`oldestFriend\`: A person has a list \`friends\` of \`{ name, age }\`. The name of the oldest one, or null.

\`oldestFriend({ friends: [] })\` gives \`undefined\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`oldestFriend\`: Person ke paas \`friends\` list \`{ name, age }\`. Sabse bade ka naam, ya null.

\`oldestFriend({ friends: [] })\` \`undefined\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function oldestFriend(person) {
  return person.friends.toSorted((a, b) => b.age - a.age)[0]?.name;
}`, solution: `function oldestFriend(person) {
  return person.friends.toSorted((a, b) => b.age - a.age)[0]?.name ?? null;
}`, test: `return jsx({"f":"oldestFriend","args":["{ friends: [{ name: 'A', age: 20 }, { name: 'B', age: 30 }] }","{ friends: [] }"]},["\\"B\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`renderTemplate\`: Fills \`{{ name }}\` (spaces inside are optional) from an object; unknown names stay empty.

\`renderTemplate('Hi {{name}}, {{ n }} new, {{zz}}!', { name: 'Tara', n: 3 })\` gives \`"Hi ,  new, undefined!"\`. It should give \`"Hi Tara, 3 new, !"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`renderTemplate\`: \`{{ name }}\` (andar spaces optional) object se bhare; anjaan naam khaali.

\`renderTemplate('Hi {{name}}, {{ n }} new, {{zz}}!', { name: 'Tara', n: 3 })\` \`"Hi ,  new, undefined!"\` deta hai. Hona chahiye \`"Hi Tara, 3 new, !"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function renderTemplate(text, data) {
  return text.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (_, k) => data[k] && '');
}`, solution: `function renderTemplate(text, data) {
  return text.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (_, k) => data[k] ?? '');
}`, test: `return jsx({"f":"renderTemplate","args":["'Hi {{name}}, {{ n }} new, {{zz}}!', { name: 'Tara', n: 3 }","'x', {}"]},["\\"Hi Tara, 3 new, !\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`laddersGo\`: Snakes and ladders: \`jumps\` = \`{ 3: 22, 17: 4 }\`. From \`at\` with a throw: beyond 100 one stays; a jump is taken once.

\`laddersGo(1, 2, { 3: 22, 17: 4 })\` gives \`3\`. It should give \`22\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`laddersGo\`: Saanp seedhi: \`jumps\` = \`{ 3: 22, 17: 4 }\`. \`at\` se throw: 100 se aage toh wahin; jump ek baar.

\`laddersGo(1, 2, { 3: 22, 17: 4 })\` \`3\` deta hai. Hona chahiye \`22\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function laddersGo(at, dice, jumps) {
  const to = at + dice;
  if (to > 100) return at;
  return jumps[to] && to;
}`, solution: `function laddersGo(at, dice, jumps) {
  const to = at + dice;
  if (to > 100) return at;
  return jumps[to] ?? to;
}`, test: 'return jsx({"f":"laddersGo","args":["1, 2, { 3: 22, 17: 4 }","98, 5, {}","14, 3, { 3: 22, 17: 4 }"]},["22","98","4"]);' } },
    { exercise: { task: { en: `**Bug report.** \`wordTable\`: A Map with the number of each word.

\`wordTable(['a', 'b', 'a'])\` gives \`Map {"a" => NaN, "b" => NaN}\`. It should give \`Map {"a" => 2, "b" => 1}\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`wordTable\`: Har word ki ginti ka Map.

\`wordTable(['a', 'b', 'a'])\` \`Map {"a" => NaN, "b" => NaN}\` deta hai. Hona chahiye \`Map {"a" => 2, "b" => 1}\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function wordTable(words) {
  const m = new Map();
  for (const w of words) m.set(w, m.get(w) + 1);
  return m;
}`, solution: `function wordTable(words) {
  const m = new Map();
  for (const w of words) m.set(w, (m.get(w) ?? 0) + 1);
  return m;
}`, test: `return jsx({"f":"wordTable","args":["['a', 'b', 'a']","[]"]},["Map {\\"a\\" => 2, \\"b\\" => 1}","Map {}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`countLetters\`: It gives an object with the number of each letter: \`'aab'\` gives \`{ a: 2, b: 1 }\`.

\`countLetters('aab')\` gives \`{ a: NaN, b: NaN }\`. It should give \`{ a: 2, b: 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countLetters\`: Har akshar ki ginti ka object: \`'aab'\` se \`{ a: 2, b: 1 }\`.

\`countLetters('aab')\` \`{ a: NaN, b: NaN }\` deta hai. Hona chahiye \`{ a: 2, b: 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countLetters(text) {
  const count = {};
  for (const c of text) count[c] = count[c] + 1;
  return count;
}`, solution: `function countLetters(text) {
  const count = {};
  for (const c of text) count[c] = (count[c] ?? 0) + 1;
  return count;
}`, test: `return jsx({"f":"countLetters","args":["'aab'","''","'hello'"]},["{ a: 2, b: 1 }","{}",["{ h: 1, e: 1, l: 2, o: 1 }","{ e: 1, h: 1, l: 2, o: 1 }"]]);` } },
    { exercise: { task: { en: `**Bug report.** \`lookupList\`: Replace ids by names: \`[3, 1]\` with \`[{ id, name }]\`; unknown ones \`'?'\`.

\`lookupList([3, 1, 9], [{ id: 1, name: 'A' }, { id: 3, name: 'C' }])\` gives \`["?", "?", undefined]\`. It should give \`["C", "A", "?"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lookupList\`: Ids ko names se: \`[3, 1]\`, \`[{ id, name }]\`; anjaan \`'?'\`.

\`lookupList([3, 1, 9], [{ id: 1, name: 'A' }, { id: 3, name: 'C' }])\` \`["?", "?", undefined]\` deta hai. Hona chahiye \`["C", "A", "?"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lookupList(ids, rows) {
  const m = new Map(rows.map((r) => [r.id, r.name]));
  return ids.map((i) => m.get(i) && '?');
}`, solution: `function lookupList(ids, rows) {
  const m = new Map(rows.map((r) => [r.id, r.name]));
  return ids.map((i) => m.get(i) ?? '?');
}`, test: `return jsx({"f":"lookupList","args":["[3, 1, 9], [{ id: 1, name: 'A' }, { id: 3, name: 'C' }]","[], []"]},["[\\"C\\", \\"A\\", \\"?\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`unRail\`: Turn that back.

\`unRail('hlowrdel ol')\` gives \`"hello worldundefined"\`. It should give \`"hello world"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`unRail\`: Use wapas palto.

\`unRail('hlowrdel ol')\` \`"hello worldundefined"\` deta hai. Hona chahiye \`"hello world"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function unRail(t) {
  const h = Math.ceil(t.length / 2);
  return [...t.slice(0, h)].map((c, i) => c + t[h + i]).join('');
}`, solution: `function unRail(t) {
  const h = Math.ceil(t.length / 2);
  return [...t.slice(0, h)].map((c, i) => c + (t[h + i] ?? '')).join('');
}`, test: `return jsx({"f":"unRail","args":["'hlowrdel ol'","'ab'"]},["\\"hello world\\"","\\"ab\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`maskCard\`: For logs: show only the last four digits of a long number, all others as \`•\`; spaces stay.

\`maskCard('4111 1111 1111 1234')\` gives \`"4111 1111 1111 1234"\`. It should give \`"•••• •••• •••• 1234"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`maskCard\`: Logs ke liye: lambe number ke sirf aakhri chaar digits, baaki \`•\`; spaces rahein.

\`maskCard('4111 1111 1111 1234')\` \`"4111 1111 1111 1234"\` deta hai. Hona chahiye \`"•••• •••• •••• 1234"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function maskCard(text) {
  let left = (text.match(/\\d/g) && []).length;
  return text.replace(/\\d/g, (d) => (left-- <= 4 ? d : '•'));
}`, solution: `function maskCard(text) {
  let left = (text.match(/\\d/g) ?? []).length;
  return text.replace(/\\d/g, (d) => (left-- <= 4 ? d : '•'));
}`, test: `return jsx({"f":"maskCard","args":["'4111 1111 1111 1234'","'1234'","'12345'"]},["\\"•••• •••• •••• 1234\\"","\\"1234\\"","\\"•2345\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`logStats\`: Log lines \`'2026-01-01 ERROR text'\`: how many of each level?

\`logStats('2026-01-01 ERROR a\\n2026-01-01 INFO b\\n2026-01-02 ERROR c')\` gives \`{ ERROR: NaN, INFO: NaN }\`. It should give \`{ ERROR: 2, INFO: 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`logStats\`: Log lines \`'2026-01-01 ERROR text'\`: har level kitne?

\`logStats('2026-01-01 ERROR a\\n2026-01-01 INFO b\\n2026-01-02 ERROR c')\` \`{ ERROR: NaN, INFO: NaN }\` deta hai. Hona chahiye \`{ ERROR: 2, INFO: 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function logStats(t) {
  const out = {};
  for (const [, l] of t.matchAll(/^\\S+ ([A-Z]+) /gm))
    out[l] = (out[l] && 0) + 1;
  return out;
}`, solution: `function logStats(t) {
  const out = {};
  for (const [, l] of t.matchAll(/^\\S+ ([A-Z]+) /gm))
    out[l] = (out[l] ?? 0) + 1;
  return out;
}`, test: `return jsx({"f":"logStats","args":["'2026-01-01 ERROR a\\\\n2026-01-01 INFO b\\\\n2026-01-02 ERROR c'","''"]},["{ ERROR: 2, INFO: 1 }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`stockAfter\`: Stock as an object and movements \`['pen', -2]\`: the new stock; never below 0.

\`stockAfter({ pen: 5 }, [['pen', -2], ['mug', 3], ['pen', -9]])\` gives \`{ pen: 0, mug: NaN }\`. It should give \`{ pen: 0, mug: 3 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`stockAfter\`: Stock object aur movements \`['pen', -2]\`: naya stock; 0 se neeche nahi.

\`stockAfter({ pen: 5 }, [['pen', -2], ['mug', 3], ['pen', -9]])\` \`{ pen: 0, mug: NaN }\` deta hai. Hona chahiye \`{ pen: 0, mug: 3 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function stockAfter(stock, moves) {
  return moves.reduce(
    (s, [k, n]) => ({ ...s, [k]: Math.max(0, s[k] + n) }),
    stock,
  );
}`, solution: `function stockAfter(stock, moves) {
  return moves.reduce(
    (s, [k, n]) => ({ ...s, [k]: Math.max(0, (s[k] ?? 0) + n) }),
    stock,
  );
}`, test: `return jsx({"f":"stockAfter","args":["{ pen: 5 }, [['pen', -2], ['mug', 3], ['pen', -9]]","{}, []"]},[["{ pen: 0, mug: 3 }","{ mug: 3, pen: 0 }"],"{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sqlSecond\`: \`SELECT MAX(marks) FROM students WHERE marks < (SELECT MAX(marks) FROM students)\` (nothing there: \`null\`)

\`sqlSecond([{ marks: 1 }])\` gives \`undefined\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sqlSecond\`: \`SELECT MAX(marks) FROM students WHERE marks < (SELECT MAX(marks) FROM students)\` (kuch nahi: \`null\`)

\`sqlSecond([{ marks: 1 }])\` \`undefined\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sqlSecond(students) {
  const m = [...new Set(students.map((s) => s.marks))].sort(
    (a, b) => b - a,
  );
  return m[1];
}`, solution: `function sqlSecond(students) {
  const m = [...new Set(students.map((s) => s.marks))].sort(
    (a, b) => b - a,
  );
  return m[1] ?? null;
}`, test: 'return jsx({"f":"sqlSecond","args":["[{ marks: 5 }, { marks: 9 }, { marks: 9 }, { marks: 7 }]","[{ marks: 1 }]"]},["7","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`setIn\`: Pure change deep inside: \`setIn(obj, ['a', 'b'], 5)\` gives a copy in which only this place is new. Missing levels are created.

\`setIn({ a: { b: 1, c: 2 }, d: 3 }, ['a', 'b'], 5)\` gives \`{ a: { b: 5 }, d: 3 }\`. It should give \`{ a: { b: 5, c: 2 }, d: 3 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`setIn\`: Gehrai mein pure badlaav: \`setIn(obj, ['a', 'b'], 5)\` copy de jisme sirf ye jagah nayi. Na hone wale levels bane.

\`setIn({ a: { b: 1, c: 2 }, d: 3 }, ['a', 'b'], 5)\` \`{ a: { b: 5 }, d: 3 }\` deta hai. Hona chahiye \`{ a: { b: 5, c: 2 }, d: 3 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function setIn(obj, [key, ...rest], value) {
  return {
    ...obj,
    [key]: rest.length ? setIn(obj?.[key] && {}, rest, value) : value,
  };
}`, solution: `function setIn(obj, [key, ...rest], value) {
  return {
    ...obj,
    [key]: rest.length ? setIn(obj?.[key] ?? {}, rest, value) : value,
  };
}`, test: `return jsx({"f":"setIn","args":["{ a: { b: 1, c: 2 }, d: 3 }, ['a', 'b'], 5","{}, ['x', 'y'], 1","{ a: 1 }, ['a'], 2"]},["{ a: { b: 5, c: 2 }, d: 3 }","{ x: { y: 1 } }","{ a: 2 }"]);` } },
  ],
};
