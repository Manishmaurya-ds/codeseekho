export default {
  id: 'js-re-look',
  title: { en: 'Look around, and the object RegExp', hi: 'Aas-paas dekhna, aur RegExp object' },
  blocks: [
    { en: `Sometimes a sign must be **followed by** something that should not belong to the hit:

- \`x(?=y)\` x, if y follows (lookahead)
- \`x(?!y)\` x, if y does **not** follow
- \`(?<=y)x\` x, if y stands before it (lookbehind)
- \`(?<!y)x\` x, if y does not stand before it

If the pattern comes from a variable, you build it: \`new RegExp(word, 'gi')\`. Signs with a special meaning in the word must be escaped first: \`RegExp.escape(word)\` (new in 2025), or by hand.

All flags: \`g\` all, \`i\` big/small, \`m\` lines, \`s\` the point also takes line breaks, \`u\`/\`v\` Unicode, \`y\` exactly at \`lastIndex\`, \`d\` positions of the groups.`, hi: `Kabhi sign ke **baad** kuch hona chahiye jo hit ka hissa na ho:

- \`x(?=y)\` x, agar y uske baad ho (lookahead)
- \`x(?!y)\` x, agar y baad mein **na** ho
- \`(?<=y)x\` x, agar y pehle ho (lookbehind)
- \`(?<!y)x\` x, agar y pehle na ho

Pattern variable se aaye toh banao: \`new RegExp(word, 'gi')\`. Word ke special signs pehle escape: \`RegExp.escape(word)\` (2025 mein naya), ya haath se.

Saare flags: \`g\` sab, \`i\` bada/chhota, \`m\` lines, \`s\` point line break bhi le, \`u\`/\`v\` Unicode, \`y\` theek \`lastIndex\` par, \`d\` groups ki positions.` },
    { en: `| You write | What it does |
|---|---|
| \`/x(?=y)/\` | x only if y follows |
| \`/x(?!y)/\` | x only if y does not follow |
| \`/(?<=y)x/\` | x only if y stands before it |
| \`/(?<!y)x/\` | x only if y does not stand before it |
| \`new RegExp(text, flags)\` | builds a pattern from a text |
| \`re.source, re.flags\` | the text of the pattern and its flags |
| \`re.exec(text)\` | the next hit with all details; with \`g\` it goes on at lastIndex |
| \`result.indices\` | with flag \`d\`: from–to of each group |
| \`/a.b/s\` | with \`s\` the point also takes a line break |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`/x(?=y)/\` | x sirf agar y baad mein |
| \`/x(?!y)/\` | x sirf agar y baad mein nahi |
| \`/(?<=y)x/\` | x sirf agar y pehle |
| \`/(?<!y)x/\` | x sirf agar y pehle nahi |
| \`new RegExp(text, flags)\` | text se pattern banaye |
| \`re.source, re.flags\` | pattern ka text aur flags |
| \`re.exec(text)\` | agla hit saari details ke saath; \`g\` ke saath lastIndex se aage |
| \`result.indices\` | flag \`d\` ke saath: har group ka from–to |
| \`/a.b/s\` | \`s\` se point line break bhi le |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const re = /(\\d+) rupees/dg;

console.log('5 kg 7 m'.match(/\\d(?= kg)/)[0]);
console.log('a1 b2'.match(/[a-z]\\d(?! b)/)[0]);
console.log('$5 €7'.match(/(?<=€)\\d/)[0]);
console.log('$5 €7'.match(/(?<!\\$)\\d/)[0]);
console.log(new RegExp('tea', 'i').test('TEA'));
console.log(re.source);
console.log(re.flags);
console.log(
  [
    re.global,
    re.ignoreCase,
    re.multiline,
    re.sticky,
    re.unicode,
    re.dotAll,
    re.hasIndices,
    re.unicodeSets,
  ].join(),
);
console.log(re.exec('for 50 rupees')[1]);
console.log(re.lastIndex);
console.log(/b(c)/d.exec('abcd').indices[1]);
console.log([/a.b/.test('a\\nb'), /a.b/s.test('a\\nb')]);` },
    { quiz: [{ q: { en: 'Which one do you need? The text of the pattern and its flags.', hi: 'Kaunsa chahiye? Pattern ka text aur flags.' }, options: ['`re.source, re.flags`', '`re.exec(text)`', '`result.indices`', '`/a.b/s`'], answer: 0, why: { en: '`re.source, re.flags`: the text of the pattern and its flags.', hi: '`re.source, re.flags`: pattern ka text aur flags.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const re = /(\\d+) rupees/dg;
console.log([/a.b/.test('a\\nb'), /a.b/s.test('a\\nb')]);`, out: true, answer: '[false, true]', why: { en: '`/a.b/s`: with `s` the point also takes a line break.', hi: '`/a.b/s`: `s` se point line break bhi le.' } }] },
    { exercise: { task: { en: `Write the function \`highlightWord\`. It puts \`<mark>\` around every hit of \`word\`, ignoring big and small. Special signs in the word must not disturb.

- \`highlightWord('Tea and tea', 'tea')\` → \`"<mark>Tea</mark> and <mark>tea</mark>"\`
- \`highlightWord('cost 5.0 or 5x0', '5.0')\` → \`"cost <mark>5.0</mark> or 5x0"\``, hi: `Function \`highlightWord\` likho. \`word\` ke har hit ke aas-paas \`<mark>\`, bada-chhota chhodkar. Word ke special signs gadbad na karein.

- \`highlightWord('Tea and tea', 'tea')\` → \`"<mark>Tea</mark> and <mark>tea</mark>"\`
- \`highlightWord('cost 5.0 or 5x0', '5.0')\` → \`"cost <mark>5.0</mark> or 5x0"\`` }, starter: `function highlightWord(text, word) {
  
}`, solution: `function highlightWord(text, word) {
  const safe = word.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&');
  return text.replace(new RegExp(safe, 'gi'), '<mark>$&</mark>');
}`, test: `return jsx({"f":"highlightWord","args":["'Tea and tea', 'tea'","'cost 5.0 or 5x0', '5.0'","'c++ is c', 'c++'"]},["\\"<mark>Tea</mark> and <mark>tea</mark>\\"","\\"cost <mark>5.0</mark> or 5x0\\"","\\"<mark>c++</mark> is c\\""]);` } },
    { exercise: { task: { en: `Write the function \`strongPassword\`. At least 8 signs with a small letter, a big letter and a digit: **one** pattern with lookaheads.

- \`strongPassword('Abcdefg1')\` → \`true\`
- \`strongPassword('abcdefg1')\` → \`false\``, hi: `Function \`strongPassword\` likho. Kam se kam 8 signs, chhota akshar, bada akshar, digit: lookahead wala **ek** pattern.

- \`strongPassword('Abcdefg1')\` → \`true\`
- \`strongPassword('abcdefg1')\` → \`false\`` }, starter: `function strongPassword(p) {
  
}`, solution: `function strongPassword(p) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$/.test(p);
}`, test: `return jsx({"f":"strongPassword","args":["'Abcdefg1'","'abcdefg1'","'Ab1'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`pricesInRupees\`. All numbers that stand directly behind \`₹\`, as numbers.

- \`pricesInRupees('₹50 and $7 or ₹120')\` → \`[50, 120]\`
- \`pricesInRupees('free')\` → \`[]\``, hi: `Function \`pricesInRupees\` likho. \`₹\` ke theek baad wale saare numbers.

- \`pricesInRupees('₹50 and $7 or ₹120')\` → \`[50, 120]\`
- \`pricesInRupees('free')\` → \`[]\`` }, starter: `function pricesInRupees(text) {
  
}`, solution: `function pricesInRupees(text) {
  return (text.match(/(?<=₹)\\d+/g) ?? []).map(Number);
}`, test: `return jsx({"f":"pricesInRupees","args":["'₹50 and $7 or ₹120'","'free'"]},["[50, 120]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`notBold\`. Counts the words \`tea\` that do **not** stand directly behind \`green \`.

- \`notBold('green tea, black tea, tea')\` → \`2\`
- \`notBold('green tea')\` → \`0\``, hi: `Function \`notBold\` likho. \`tea\` word gine jo \`green \` ke theek baad **na** hon.

- \`notBold('green tea, black tea, tea')\` → \`2\`
- \`notBold('green tea')\` → \`0\`` }, starter: `function notBold(text) {
  
}`, solution: `function notBold(text) {
  return (text.match(/(?<!green )\\btea\\b/g) ?? []).length;
}`, test: `return jsx({"f":"notBold","args":["'green tea, black tea, tea'","'green tea'"]},["2","0"]);` } },
    { quiz: [{ q: { en: `Why is \`/a/g.test('a')\` in a loop with the **same** RegExp object sometimes false?`, hi: `**Same** RegExp object ke saath loop mein \`/a/g.test('a')\` kabhi-kabhi false kyun?` }, options: [{ en: 'With `g` it remembers `lastIndex` and goes on searching from there', hi: '`g` ke saath `lastIndex` yaad rakhta hai aur wahin se aage dhoondhta hai' }, { en: 'RegExp are random', hi: 'RegExp random hote hain' }], answer: 0, why: { en: 'For `test` leave the `g` away.', hi: '`test` ke liye `g` mat lagao.' } }] },
  ],
};
