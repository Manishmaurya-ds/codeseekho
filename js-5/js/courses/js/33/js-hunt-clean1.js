export default {
  id: 'js-hunt-clean1',
  title: { en: 'Bug hunt: not cleaned up (1)', hi: 'Bug hunt: Saaf nahi kiya (1)' },
  blocks: [
    { en: 'People type spaces, big letters and numbers as text. `"5" + 1` is `"51"`. **Test with ` Hello ` and with a number in quotes.**', hi: 'Log spaces, bade letters aur numbers text mein likhte hain. `"5" + 1` = `"51"`. **` Hello ` aur quotes wale number se test karo.**' },
    { exercise: { task: { en: `**Bug report.** \`firstWord\`: The first word of a text (spaces in front don't matter); empty text: \`''\`.

\`firstWord('  Hello big world')\` gives \`""\`. It should give \`"Hello"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`firstWord\`: Text ka pehla word (aage ke spaces chhodo); khaali: \`''\`.

\`firstWord('  Hello big world')\` \`""\` deta hai. Hona chahiye \`"Hello"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function firstWord(text) {
  return text.split(/\\s+/)[0];
}`, solution: `function firstWord(text) {
  return text.trim().split(/\\s+/)[0];
}`, test: `return jsx({"f":"firstWord","args":["'  Hello big world'","''","'One'"]},["\\"Hello\\"","\\"\\"","\\"One\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`comesFirst\`: It says whether word \`a\` stands before word \`b\` in a dictionary. Big and small letters should not count: compare \`a.toLowerCase()\`.

\`comesFirst('Zebra', 'apple')\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`comesFirst\`: Kya dictionary mein \`a\` \`b\` se pehle hai? Bade-chhote akshar na ginen: \`a.toLowerCase()\` compare karo.

\`comesFirst('Zebra', 'apple')\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function comesFirst(a, b) {
  return a < b.toLowerCase();
}`, solution: `function comesFirst(a, b) {
  return a.toLowerCase() < b.toLowerCase();
}`, test: `return jsx({"f":"comesFirst","args":["'Zebra', 'apple'","'cat', 'Dog'","'Sun', 'moon'"]},["false","true","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`countSpacesCut\`: How many signs does \`trim\` cut off?

\`countSpacesCut('  a ')\` gives \`0\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countSpacesCut\`: \`trim\` kitne signs kaatta hai?

\`countSpacesCut('  a ')\` \`0\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countSpacesCut(text) {
  return text.length - text.length;
}`, solution: `function countSpacesCut(text) {
  return text.length - text.trim().length;
}`, test: `return jsx({"f":"countSpacesCut","args":["'  a '","'abc'","'   '"]},["3","0","3"]);` } },
    { exercise: { task: { en: `**Bug report.** \`allDifferent\`: Are all entries different?

\`allDifferent([1, 2, 1])\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`allDifferent\`: Kya saari entries alag?

\`allDifferent([1, 2, 1])\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function allDifferent(list) {
  return list.length === list.length;
}`, solution: `function allDifferent(list) {
  return new Set(list).size === list.length;
}`, test: 'return jsx({"f":"allDifferent","args":["[1, 2, 3]","[1, 2, 1]","[]"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`countDifferent\`: How many different letters has a text (big and small count as the same)?

\`countDifferent('aA')\` gives \`2\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countDifferent\`: Text mein kitne alag akshar (bade-chhote same)?

\`countDifferent('aA')\` \`2\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countDifferent(text) {
  return new Set(text).size;
}`, solution: `function countDifferent(text) {
  return new Set(text.toLowerCase()).size;
}`, test: `return jsx({"f":"countDifferent","args":["'Banana'","''","'aA'"]},["3","0","1"]);` } },
    { exercise: { task: { en: `**Bug report.** \`fromPy8\`: \`all(w.isupper() for w in words)\` for words made of letters

\`fromPy8(['Ab'])\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy8\`: \`all(w.isupper() for w in words)\`, sirf letters wale words

\`fromPy8(['Ab'])\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy8(words) {
  return words.every((w) => w === w);
}`, solution: `function fromPy8(words) {
  return words.every((w) => w === w.toUpperCase());
}`, test: `return jsx({"f":"fromPy8","args":["['AB', 'C']","['Ab']","[]"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`emptyIsNaN\`: It turns the text into a number, but an empty text (also one with only spaces) gives NaN.

\`emptyIsNaN('   ')\` gives \`0\`. It should give \`NaN\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`emptyIsNaN\`: Text ko number banao, par khaali text (sirf space bhi) NaN de.

\`emptyIsNaN('   ')\` \`0\` deta hai. Hona chahiye \`NaN\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function emptyIsNaN(text) {
  return text === '' ? NaN : Number(text);
}`, solution: `function emptyIsNaN(text) {
  return text.trim() === '' ? NaN : Number(text);
}`, test: `return jsx({"f":"emptyIsNaN","args":["'12'","''","'   '","'0'"]},["12","NaN","NaN","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`raiseAll\`: Every number in the text goes up by \`n\`.

\`raiseAll('a 5 b 10', 1)\` gives \`"a 51 b 101"\`. It should give \`"a 6 b 11"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`raiseAll\`: Text ka har number \`n\` zyada.

\`raiseAll('a 5 b 10', 1)\` \`"a 51 b 101"\` deta hai. Hona chahiye \`"a 6 b 11"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function raiseAll(text, n) {
  return text.replace(/\\d+/g, (d) => d + n);
}`, solution: `function raiseAll(text, n) {
  return text.replace(/\\d+/g, (d) => Number(d) + n);
}`, test: `return jsx({"f":"raiseAll","args":["'a 5 b 10', 1","'x', 5"]},["\\"a 6 b 11\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`letterNumber\`: Position in the alphabet: a is 1, z is 26. Big letters too.

\`letterNumber('Z')\` gives \`-6\`. It should give \`26\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`letterNumber\`: Alphabet mein position: a 1, z 26. Bade akshar bhi.

\`letterNumber('Z')\` \`-6\` deta hai. Hona chahiye \`26\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function letterNumber(letter) {
  return letter.codePointAt(0) - 96;
}`, solution: `function letterNumber(letter) {
  return letter.toLowerCase().codePointAt(0) - 96;
}`, test: `return jsx({"f":"letterNumber","args":["'a'","'Z'","'m'"]},["1","26","13"]);` } },
    { exercise: { task: { en: `**Bug report.** \`pricesInRupees\`: All numbers that stand directly behind \`₹\`, as numbers.

\`pricesInRupees('₹50 and $7 or ₹120')\` gives \`["50", "120"]\`. It should give \`[50, 120]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pricesInRupees\`: \`₹\` ke theek baad wale saare numbers.

\`pricesInRupees('₹50 and $7 or ₹120')\` \`["50", "120"]\` deta hai. Hona chahiye \`[50, 120]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pricesInRupees(text) {
  return text.match(/(?<=₹)\\d+/g) ?? [];
}`, solution: `function pricesInRupees(text) {
  return (text.match(/(?<=₹)\\d+/g) ?? []).map(Number);
}`, test: `return jsx({"f":"pricesInRupees","args":["'₹50 and $7 or ₹120'","'free'"]},["[50, 120]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`hasWord\`: It says whether \`word\` is in the text, no matter whether big or small.

\`hasWord('I love Chai', 'chai')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`hasWord\`: Kya text mein \`word\` hai, bada-chhota koi baat nahi?

\`hasWord('I love Chai', 'chai')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function hasWord(text, word) {
  return text.includes(word.toLowerCase());
}`, solution: `function hasWord(text, word) {
  return text.toLowerCase().includes(word.toLowerCase());
}`, test: `return jsx({"f":"hasWord","args":["'I love Chai', 'chai'","'coffee', 'tea'"]},["true","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`countChar\`: How often does a sign appear in a text (big and small are the same)?

\`countChar('Anna', 'a')\` gives \`1\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countChar\`: Text mein ek sign kitni baar (bada-chhota same)?

\`countChar('Anna', 'a')\` \`1\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countChar(text, c) {
  return text.split(c.toLowerCase()).length - 1;
}`, solution: `function countChar(text, c) {
  return text.toLowerCase().split(c.toLowerCase()).length - 1;
}`, test: `return jsx({"f":"countChar","args":["'Banana', 'a'","'Anna', 'a'","'', 'x'"]},["3","2","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`countWords\`: How many words has a text? Several spaces between are possible: \`text.trim().split(/\\s+/)\`.

\`countWords('  one   two ')\` gives \`4\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countWords\`: Text mein kitne words? Beech mein kai spaces ho sakte hain: \`text.trim().split(/\\s+/)\`.

\`countWords('  one   two ')\` \`4\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countWords(text) {
  return text.trim() === '' ? 0 : text.split(/\\s+/).length;
}`, solution: `function countWords(text) {
  return text.trim() === '' ? 0 : text.trim().split(/\\s+/).length;
}`, test: `return jsx({"f":"countWords","args":["'I like tea'","'  one   two '","''"]},["3","2","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`isShouting\`: It says whether a text is written in capital letters only (and has at least one letter).

\`isShouting('HELP ME!')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isShouting\`: Kya text sirf bade aksharon mein hai (aur kam se kam ek akshar)?

\`isShouting('HELP ME!')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isShouting(text) {
  return text === text.toUpperCase() && text !== text;
}`, solution: `function isShouting(text) {
  return text === text.toUpperCase() && text !== text.toLowerCase();
}`, test: `return jsx({"f":"isShouting","args":["'HELP ME!'","'Help'","'123'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`timeToMinutes\`: \`'2:30'\` gives 150; \`'2'\` without minutes gives 120.

\`timeToMinutes('2:30')\` gives \`"12030"\`. It should give \`150\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`timeToMinutes\`: \`'2:30'\` se 150; bina minutes \`'2'\` se 120.

\`timeToMinutes('2:30')\` \`"12030"\` deta hai. Hona chahiye \`150\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function timeToMinutes(text) {
  const [h, m = 0] = text.split(':');
  return h * 60 + m;
}`, solution: `function timeToMinutes(text) {
  const [h, m = 0] = text.split(':').map(Number);
  return h * 60 + m;
}`, test: `return jsx({"f":"timeToMinutes","args":["'2:30'","'2'","'0:05'"]},["150","120","5"]);` } },
    { exercise: { task: { en: `**Bug report.** \`capitalize\`: First letter big, all others small. An empty text stays empty.

\`capitalize('vARANASI')\` gives \`"varanasi"\`. It should give \`"Varanasi"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`capitalize\`: Pehla akshar bada, baaki chhote. Khaali text khaali rahe.

\`capitalize('vARANASI')\` \`"varanasi"\` deta hai. Hona chahiye \`"Varanasi"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function capitalize(word) {
  return word ? word[0] + word.slice(1).toLowerCase() : '';
}`, solution: `function capitalize(word) {
  return word ? word[0].toUpperCase() + word.slice(1).toLowerCase() : '';
}`, test: `return jsx({"f":"capitalize","args":["'vARANASI'","'a'","''"]},["\\"Varanasi\\"","\\"A\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`acronym\`: \`'Indian Space Research'\` gives \`'ISR'\`.

\`acronym('world wide web')\` gives \`"www"\`. It should give \`"WWW"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`acronym\`: \`'Indian Space Research'\` se \`'ISR'\`.

\`acronym('world wide web')\` \`"www"\` deta hai. Hona chahiye \`"WWW"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function acronym(text) {
  return text
    .split(' ')
    .map((w) => w[0])
    .join('');
}`, solution: `function acronym(text) {
  return text
    .split(' ')
    .map((w) => w[0].toUpperCase())
    .join('');
}`, test: `return jsx({"f":"acronym","args":["'Indian Space Research'","'world wide web'"]},["\\"ISR\\"","\\"WWW\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`searchNames\`: All names that contain the search text, ignoring big and small letters.

\`searchNames(['Asha', 'Dev', 'Natasha'], 'ASH')\` gives \`[]\`. It should give \`["Asha", "Natasha"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`searchNames\`: Search text wale saare naam, bada-chhota chhodkar.

\`searchNames(['Asha', 'Dev', 'Natasha'], 'ASH')\` \`[]\` deta hai. Hona chahiye \`["Asha", "Natasha"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function searchNames(names, text) {
  return names.filter((n) => n.toLowerCase().includes(text));
}`, solution: `function searchNames(names, text) {
  return names.filter((n) => n.toLowerCase().includes(text.toLowerCase()));
}`, test: `return jsx({"f":"searchNames","args":["['Asha', 'Dev', 'Natasha'], 'ASH'","['x'], 'y'","['a', 'b'], ''"]},["[\\"Asha\\", \\"Natasha\\"]","[]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`oneHot\`: Each value of the list as a row of 0 and 1, columns in alphabetical order.

\`oneHot(['red', 'blue', 'red'])\` gives \`[[1, 0, 0], [0, 1, 1], [0, 1, 1]]\`. It should give \`[[0, 1], [1, 0], [0, 1]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`oneHot\`: List ki har value 0 aur 1 ki row, columns alphabetical.

\`oneHot(['red', 'blue', 'red'])\` \`[[1, 0, 0], [0, 1, 1], [0, 1, 1]]\` deta hai. Hona chahiye \`[[0, 1], [1, 0], [0, 1]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function oneHot(l) {
  const c = l.sort();
  return l.map((x) => c.map((k) => (k === x ? 1 : 0)));
}`, solution: `function oneHot(l) {
  const c = [...new Set(l)].sort();
  return l.map((x) => c.map((k) => (k === x ? 1 : 0)));
}`, test: `return jsx({"f":"oneHot","args":["['red', 'blue', 'red']","['x']"]},["[[0, 1], [1, 0], [0, 1]]","[[1]]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`slugOf\`: A title as part of an address: small letters, groups of other signs become one \`-\`, none at the edges.

\`slugOf('  Hello, World! 2026 ')\` gives \`"ello-orld-2026"\`. It should give \`"hello-world-2026"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`slugOf\`: Title address ke hisse jaisa: chhote akshar, baaki signs ke group ek \`-\`, kinare par nahi.

\`slugOf('  Hello, World! 2026 ')\` \`"ello-orld-2026"\` deta hai. Hona chahiye \`"hello-world-2026"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function slugOf(title) {
  return title.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}`, solution: `function slugOf(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}`, test: `return jsx({"f":"slugOf","args":["'  Hello, World! 2026 '","'A--B'","'!!!'"]},["\\"hello-world-2026\\"","\\"a-b\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`camelToWords\`: \`'myFirstValue'\` → \`'My first value'\`.

\`camelToWords('myFirstValue')\` gives \`"My First Value"\`. It should give \`"My first value"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`camelToWords\`: \`'myFirstValue'\` → \`'My first value'\`.

\`camelToWords('myFirstValue')\` \`"My First Value"\` deta hai. Hona chahiye \`"My first value"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function camelToWords(t) {
  const s = t.replace(/([A-Z])/g, ' $1');
  return s[0].toUpperCase() + s.slice(1);
}`, solution: `function camelToWords(t) {
  const s = t.replace(/([A-Z])/g, ' $1').toLowerCase();
  return s[0].toUpperCase() + s.slice(1);
}`, test: `return jsx({"f":"camelToWords","args":["'myFirstValue'","'x'","'openUrl'"]},["\\"My first value\\"","\\"X\\"","\\"Open url\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`lakhCrore\`: 250000 becomes \`'2.5 lakh'\`, 30000000 \`'3 crore'\`, smaller numbers stay as text.

\`lakhCrore(5000)\` gives \`5000\`. It should give \`"5000"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lakhCrore\`: 250000 se \`'2.5 lakh'\`, 30000000 se \`'3 crore'\`, chhote numbers text mein waise.

\`lakhCrore(5000)\` \`5000\` deta hai. Hona chahiye \`"5000"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lakhCrore(n) {
  return n >= 1e7 ? \`\${n / 1e7} crore\` : n >= 1e5 ? \`\${n / 1e5} lakh\` : n;
}`, solution: `function lakhCrore(n) {
  return n >= 1e7
    ? \`\${n / 1e7} crore\`
    : n >= 1e5
      ? \`\${n / 1e5} lakh\`
      : String(n);
}`, test: 'return jsx({"f":"lakhCrore","args":["250000","30000000","5000","12500000"]},["\\"2.5 lakh\\"","\\"3 crore\\"","\\"5000\\"","\\"1.25 crore\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`safeName\`: Turn a title into a file name: small letters, everything except \`a-z 0-9\` becomes one hyphen, none at the edges, then \`.md\`.

\`safeName('My First Post!')\` gives \`"y-irst-ost.md"\`. It should give \`"my-first-post.md"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`safeName\`: Title se file naam: chhote akshar, \`a-z 0-9\` ke alawa sab ek hyphen, kinare par nahi, phir \`.md\`.

\`safeName('My First Post!')\` \`"y-irst-ost.md"\` deta hai. Hona chahiye \`"my-first-post.md"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function safeName(title) {
  return \`\${title.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.md\`;
}`, solution: `function safeName(title) {
  return \`\${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}.md\`;
}`, test: `return jsx({"f":"safeName","args":["'My First Post!'","'  Tea & Coffee '","'10 % off'"]},["\\"my-first-post.md\\"","\\"tea-coffee.md\\"","\\"10-off.md\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`autoReply\`: Rules \`[[words], answer]\`: the first rule of which a word appears in the message; otherwise null.

\`autoReply('Where is my PARCEL?', [[['refund', 'money'], 'See refunds'], [['parcel', 'delivery'], 'See tracking']])\` gives \`null\`. It should give \`"See tracking"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`autoReply\`: Rules \`[[words], answer]\`: pehla rule jiska koi word message mein; warna null.

\`autoReply('Where is my PARCEL?', [[['refund', 'money'], 'See refunds'], [['parcel', 'delivery'], 'See tracking']])\` \`null\` deta hai. Hona chahiye \`"See tracking"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function autoReply(t, rules) {
  return rules.find(([w]) => w.some((x) => t.includes(x)))?.[1] ?? null;
}`, solution: `function autoReply(t, rules) {
  return (
    rules.find(([w]) => w.some((x) => t.toLowerCase().includes(x)))?.[1] ??
    null
  );
}`, test: `return jsx({"f":"autoReply","args":["'Where is my PARCEL?', [[['refund', 'money'], 'See refunds'], [['parcel', 'delivery'], 'See tracking']]","'Hi', []"]},["\\"See tracking\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`variantName\`: SKU from product and options: \`('TSHIRT', { color: 'red', size: 'xl' })\` → \`'TSHIRT-RED-XL'\` (options alphabetically by key).

\`variantName('TSHIRT', { size: 'xl', color: 'red' })\` gives \`"TSHIRT-red-xl"\`. It should give \`"TSHIRT-RED-XL"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`variantName\`: Product aur options se SKU: \`('TSHIRT', { color: 'red', size: 'xl' })\` → \`'TSHIRT-RED-XL'\` (options key se alphabetically).

\`variantName('TSHIRT', { size: 'xl', color: 'red' })\` \`"TSHIRT-red-xl"\` deta hai. Hona chahiye \`"TSHIRT-RED-XL"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function variantName(p, o) {
  return [
    p,
    ...Object.keys(o)
      .sort()
      .map((k) => o[k]),
  ].join('-');
}`, solution: `function variantName(p, o) {
  return [
    p,
    ...Object.keys(o)
      .sort()
      .map((k) => o[k].toUpperCase()),
  ].join('-');
}`, test: `return jsx({"f":"variantName","args":["'TSHIRT', { size: 'xl', color: 'red' }","'MUG', {}"]},["\\"TSHIRT-RED-XL\\"","\\"MUG\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`morse\`: It writes a word in Morse code with spaces between (only the letters of SOS, E and T here): S \`...\`, O \`---\`, E \`.\`, T \`-\`.

\`morse('test')\` gives \`"   "\`. It should give \`"- . ... -"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`morse\`: Word ko Morse code mein, beech mein space (yahan sirf S, O, E, T): S \`...\`, O \`---\`, E \`.\`, T \`-\`.

\`morse('test')\` \`"   "\` deta hai. Hona chahiye \`"- . ... -"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function morse(word) {
  const code = { S: '...', O: '---', E: '.', T: '-' };
  return [...word].map((c) => code[c]).join(' ');
}`, solution: `function morse(word) {
  const code = { S: '...', O: '---', E: '.', T: '-' };
  return [...word.toUpperCase()].map((c) => code[c]).join(' ');
}`, test: `return jsx({"f":"morse","args":["'SOS'","'test'"]},["\\"... --- ...\\"","\\"- . ... -\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`extOf\`: The ending in small letters with the point (\`'.jpg'\`), nothing for names without one or hidden files (\`'.env'\`).

\`extOf('a/b/PIC.JPG')\` gives \`".JPG"\`. It should give \`".jpg"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`extOf\`: Ending chhote akshar mein point ke saath (\`'.jpg'\`), na ho ya hidden file (\`'.env'\`) toh kuch nahi.

\`extOf('a/b/PIC.JPG')\` \`".JPG"\` deta hai. Hona chahiye \`".jpg"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function extOf(file) {
  const name = file.split('/').pop();
  const i = name.lastIndexOf('.');
  return i > 0 ? name.slice(i) : '';
}`, solution: `function extOf(file) {
  const name = file.split('/').pop();
  const i = name.lastIndexOf('.');
  return i > 0 ? name.slice(i).toLowerCase() : '';
}`, test: `return jsx({"f":"extOf","args":["'a/b/PIC.JPG'","'.env'","'readme'","'x.tar.gz'"]},["\\".jpg\\"","\\"\\"","\\"\\"","\\".gz\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`camelCase\`: \`'first_name'\` and \`'first-name'\` become \`'firstName'\`.

\`camelCase('first_name')\` gives \`"firstname"\`. It should give \`"firstName"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`camelCase\`: \`'first_name'\` aur \`'first-name'\` se \`'firstName'\`.

\`camelCase('first_name')\` \`"firstname"\` deta hai. Hona chahiye \`"firstName"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function camelCase(text) {
  const [first, ...rest] = text.split(/[-_]/);
  return first + rest.map((w) => w[0] + w.slice(1)).join('');
}`, solution: `function camelCase(text) {
  const [first, ...rest] = text.split(/[-_]/);
  return first + rest.map((w) => w[0].toUpperCase() + w.slice(1)).join('');
}`, test: `return jsx({"f":"camelCase","args":["'first_name'","'my-big-shop'","'x'"]},["\\"firstName\\"","\\"myBigShop\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`fileNumber\`: Applications \`'MH/2026/000123'\`: split into \`{ state, year, no }\`, wrong form: null.

\`fileNumber('MH/2026/000123')\` gives \`{ state: "MH", year: 2026, no: "000123" }\`. It should give \`{ state: "MH", year: 2026, no: 123 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fileNumber\`: Applications \`'MH/2026/000123'\`: \`{ state, year, no }\`, galat form: null.

\`fileNumber('MH/2026/000123')\` \`{ state: "MH", year: 2026, no: "000123" }\` deta hai. Hona chahiye \`{ state: "MH", year: 2026, no: 123 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fileNumber(t) {
  const m = t.match(/^([A-Z]{2})\\/(\\d{4})\\/(\\d{6})$/);
  return m ? { state: m[1], year: Number(m[2]), no: m[3] } : null;
}`, solution: `function fileNumber(t) {
  const m = t.match(/^([A-Z]{2})\\/(\\d{4})\\/(\\d{6})$/);
  return m ? { state: m[1], year: Number(m[2]), no: Number(m[3]) } : null;
}`, test: `return jsx({"f":"fileNumber","args":["'MH/2026/000123'","'x/1'"]},[["{ state: \\"MH\\", year: 2026, no: 123 }","{ no: 123, state: \\"MH\\", year: 2026 }"],"null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`swapCase\`: Big letters become small and small ones big.

\`swapCase('Hello World')\` gives \`"HELLO WORLD"\`. It should give \`"hELLO wORLD"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`swapCase\`: Bade akshar chhote, chhote bade.

\`swapCase('Hello World')\` \`"HELLO WORLD"\` deta hai. Hona chahiye \`"hELLO wORLD"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function swapCase(text) {
  let result = '';
  for (const c of text)
    result += c === c.toUpperCase() ? c : c.toUpperCase();
  return result;
}`, solution: `function swapCase(text) {
  let result = '';
  for (const c of text)
    result += c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase();
  return result;
}`, test: `return jsx({"f":"swapCase","args":["'Hello World'","'abC'","'12a'"]},["\\"hELLO wORLD\\"","\\"ABc\\"","\\"12A\\""]);` } },
  ],
};
