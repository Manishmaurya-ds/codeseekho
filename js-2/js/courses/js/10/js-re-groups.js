export default {
  id: 'js-re-groups',
  title: { en: 'Groups: take the parts out', hi: 'Groups: hisse nikaalna' },
  blocks: [
    { en: `Round brackets do two things: they hold signs together (\`(ha)+\` fits \`hahaha\`), and they **remember** what fitted.

- \`match\` gives a list: position 0 is everything, 1 the first group, 2 the second …
- Named: \`(?<year>\\d{4})\`, read with \`result.groups.year\`. Much easier to understand.
- Without remembering: \`(?:…)\`
- In a replacement: \`$1\`, \`$2\`, \`$<year>\`, and \`$&\` for everything
- Inside of the pattern: \`\\1\` = the same text as group 1 again
- \`matchAll\` with flag \`g\` gives all hits **with** their groups`, hi: `Round brackets do kaam karte hain: signs ko saath rakhte hain (\`(ha)+\` \`hahaha\` mein fit), aur jo fit hua use **yaad** rakhte hain.

- \`match\` list deta hai: position 0 poora, 1 pehla group, 2 doosra …
- Naam ke saath: \`(?<year>\\d{4})\`, \`result.groups.year\` se padho. Samajhna bahut aasaan.
- Bina yaad: \`(?:…)\`
- Replacement mein: \`$1\`, \`$2\`, \`$<year>\`, aur \`$&\` poore ke liye
- Pattern ke andar: \`\\1\` = group 1 ka wahi text phir
- \`matchAll\` flag \`g\` ke saath saare hits **groups ke saath**` },
    { title: { en: 'Taking dates apart', hi: 'Dates kholna' }, code: `const text = 'From 2026-01-15 to 2026-02-03';
const [all, y, m, d] = text.match(/(\\d{4})-(\\d\\d)-(\\d\\d)/);
console.log(all, y, m, d);

console.log(text.replace(/(\\d{4})-(\\d\\d)-(\\d\\d)/g, '$3/$2/$1'));

for (const hit of text.matchAll(/(?<year>\\d{4})-(?<month>\\d\\d)/g)) {
  console.log(hit.groups.month, hit.groups.year, 'at', hit.index);
}
console.log('this is is a test'.replace(/\\b(\\w+) \\1\\b/g, '$1'));` },
    { exercise: { task: { en: `Write the function \`dateParts\`. \`'2026-01-15'\` in any text: \`{ year, month, day }\` as numbers, or null.

- \`dateParts('on 2026-01-15 at')\` → \`{ year: 2026, month: 1, day: 15 }\`
- \`dateParts('no date')\` → \`null\``, hi: `Function \`dateParts\` likho. Kisi text mein \`'2026-01-15'\`: \`{ year, month, day }\` numbers mein, ya null.

- \`dateParts('on 2026-01-15 at')\` → \`{ year: 2026, month: 1, day: 15 }\`
- \`dateParts('no date')\` → \`null\`` }, starter: `function dateParts(text) {
  
}`, solution: `function dateParts(text) {
  const m = text.match(/(\\d{4})-(\\d\\d)-(\\d\\d)/);
  return m
    ? { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) }
    : null;
}`, test: `return jsx({"f":"dateParts","args":["'on 2026-01-15 at'","'no date'"]},[["{ year: 2026, month: 1, day: 15 }","{ day: 15, month: 1, year: 2026 }"],"null"]);` } },
    { exercise: { task: { en: `Write the function \`swapNames\`. \`'Rao, Asha'\` becomes \`'Asha Rao'\` for every line of the text.

- \`swapNames('Rao, Asha')\` → \`"Asha Rao"\`
- \`swapNames('Das, Om\\nNair, Mia')\` → \`"Om Das\\nMia Nair"\``, hi: `Function \`swapNames\` likho. \`'Rao, Asha'\` se \`'Asha Rao'\`, text ki har line.

- \`swapNames('Rao, Asha')\` → \`"Asha Rao"\`
- \`swapNames('Das, Om\\nNair, Mia')\` → \`"Om Das\\nMia Nair"\`` }, starter: `function swapNames(text) {
  
}`, solution: `function swapNames(text) {
  return text.replace(/(\\w+), (\\w+)/g, '$2 $1');
}`, test: `return jsx({"f":"swapNames","args":["'Rao, Asha'","'Das, Om\\\\nNair, Mia'"]},["\\"Asha Rao\\"","\\"Om Das\\\\nMia Nair\\""]);` } },
    { exercise: { task: { en: `Write the function \`mailDomain\`. The part after the \`@\` of the first e-mail in a text, or null.

- \`mailDomain('write to asha@mail.in now')\` → \`"mail.in"\`
- \`mailDomain('none')\` → \`null\``, hi: `Function \`mailDomain\` likho. Text ke pehle e-mail ka \`@\` ke baad ka hissa, ya null.

- \`mailDomain('write to asha@mail.in now')\` → \`"mail.in"\`
- \`mailDomain('none')\` → \`null\`` }, starter: `function mailDomain(text) {
  
}`, solution: `function mailDomain(text) {
  return text.match(/\\S+@([\\w.]+)/)?.[1] ?? null;
}`, test: `return jsx({"f":"mailDomain","args":["'write to asha@mail.in now'","'none'"]},["\\"mail.in\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`parseLinks\`. From Markdown links \`[text](address)\` a list of \`{ text, url }\`.

- \`parseLinks('See [Home](/) and [Shop](/shop)')\` → \`[{ text: "Home", url: "/" }, { text: "Shop", url: "/shop" }]\`
- \`parseLinks('none')\` → \`[]\``, hi: `Function \`parseLinks\` likho. Markdown links \`[text](address)\` se \`{ text, url }\` ki list.

- \`parseLinks('See [Home](/) and [Shop](/shop)')\` → \`[{ text: "Home", url: "/" }, { text: "Shop", url: "/shop" }]\`
- \`parseLinks('none')\` → \`[]\`` }, starter: `function parseLinks(md) {
  
}`, solution: `function parseLinks(md) {
  return [...md.matchAll(/\\[(.*?)\\]\\((.*?)\\)/g)].map(([, text, url]) => ({
    text,
    url,
  }));
}`, test: `return jsx({"f":"parseLinks","args":["'See [Home](/) and [Shop](/shop)'","'none'"]},["[{ text: \\"Home\\", url: \\"/\\" }, { text: \\"Shop\\", url: \\"/shop\\" }]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`doubleWords\`. All words that stand twice in a row: \`'the the cat'\` gives \`['the']\`.

- \`doubleWords('the the cat sat sat')\` → \`["the", "sat"]\`
- \`doubleWords('a b')\` → \`[]\``, hi: `Function \`doubleWords\` likho. Lagataar do baar aane wale saare words: \`'the the cat'\` se \`['the']\`.

- \`doubleWords('the the cat sat sat')\` → \`["the", "sat"]\`
- \`doubleWords('a b')\` → \`[]\`` }, starter: `function doubleWords(text) {
  
}`, solution: `function doubleWords(text) {
  return [...text.matchAll(/\\b(\\w+) \\1\\b/g)].map((m) => m[1]);
}`, test: `return jsx({"f":"doubleWords","args":["'the the cat sat sat'","'a b'"]},["[\\"the\\", \\"sat\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`priceItems\`. \`'Tea 15, Bun 20'\` becomes \`{ Tea: 15, Bun: 20 }\`.

- \`priceItems('Tea 15, Bun 20')\` → \`{ Tea: 15, Bun: 20 }\`
- \`priceItems('')\` → \`{}\``, hi: `Function \`priceItems\` likho. \`'Tea 15, Bun 20'\` se \`{ Tea: 15, Bun: 20 }\`.

- \`priceItems('Tea 15, Bun 20')\` → \`{ Tea: 15, Bun: 20 }\`
- \`priceItems('')\` → \`{}\`` }, starter: `function priceItems(text) {
  
}`, solution: `function priceItems(text) {
  return Object.fromEntries(
    [...text.matchAll(/([A-Za-z]+) (\\d+)/g)].map(([, n, p]) => [
      n,
      Number(p),
    ]),
  );
}`, test: `return jsx({"f":"priceItems","args":["'Tea 15, Bun 20'","''"]},[["{ Tea: 15, Bun: 20 }","{ Bun: 20, Tea: 15 }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`parseDuration\`. \`'2h 30m'\`, \`'45m'\` or \`'1h'\` in minutes.

- \`parseDuration('2h 30m')\` → \`150\`
- \`parseDuration('45m')\` → \`45\``, hi: `Function \`parseDuration\` likho. \`'2h 30m'\`, \`'45m'\` ya \`'1h'\` minutes mein.

- \`parseDuration('2h 30m')\` → \`150\`
- \`parseDuration('45m')\` → \`45\`` }, starter: `function parseDuration(text) {
  
}`, solution: `function parseDuration(text) {
  const h = text.match(/(\\d+)h/)?.[1] ?? 0;
  const m = text.match(/(\\d+)m/)?.[1] ?? 0;
  return Number(h) * 60 + Number(m);
}`, test: `return jsx({"f":"parseDuration","args":["'2h 30m'","'45m'","'1h'"]},["150","45","60"]);` } },
    { exercise: { task: { en: `Write the function \`urlParts\`. \`'https://shop.in/tea?x=1'\` as \`{ scheme, host, path }\`; the path without the question mark part, \`/\` if there is none.

- \`urlParts('https://shop.in/tea?x=1')\` → \`{ scheme: "https", host: "shop.in", path: "/tea" }\`
- \`urlParts('http://a.b')\` → \`{ scheme: "http", host: "a.b", path: "/" }\``, hi: `Function \`urlParts\` likho. \`'https://shop.in/tea?x=1'\` se \`{ scheme, host, path }\`; path bina question mark wale hisse ke, na ho toh \`/\`.

- \`urlParts('https://shop.in/tea?x=1')\` → \`{ scheme: "https", host: "shop.in", path: "/tea" }\`
- \`urlParts('http://a.b')\` → \`{ scheme: "http", host: "a.b", path: "/" }\`` }, starter: `function urlParts(url) {
  
}`, solution: `function urlParts(url) {
  const { scheme, host, path } = url.match(
    /^(?<scheme>\\w+):\\/\\/(?<host>[^/?#]+)(?<path>\\/[^?#]*)?/,
  ).groups;
  return { scheme, host, path: path ?? '/' };
}`, test: `return jsx({"f":"urlParts","args":["'https://shop.in/tea?x=1'","'http://a.b'"]},[["{ scheme: \\"https\\", host: \\"shop.in\\", path: \\"/tea\\" }","{ host: \\"shop.in\\", path: \\"/tea\\", scheme: \\"https\\" }"],["{ scheme: \\"http\\", host: \\"a.b\\", path: \\"/\\" }","{ host: \\"a.b\\", path: \\"/\\", scheme: \\"http\\" }"]]);` } },
    { exercise: { task: { en: `Write the function \`logErrors\`. From lines like \`'[ERROR] 10:05 disk full'\` a list of the messages of all errors.

- \`logErrors('[INFO] 10:00 ok\\n[ERROR] 10:05 disk full\\n[ERROR] 10:06 bye')\` → \`["disk full", "bye"]\`
- \`logErrors('')\` → \`[]\``, hi: `Function \`logErrors\` likho. \`'[ERROR] 10:05 disk full'\` jaisi lines se saare errors ke messages.

- \`logErrors('[INFO] 10:00 ok\\n[ERROR] 10:05 disk full\\n[ERROR] 10:06 bye')\` → \`["disk full", "bye"]\`
- \`logErrors('')\` → \`[]\`` }, starter: `function logErrors(log) {
  
}`, solution: `function logErrors(log) {
  return [...log.matchAll(/^\\[ERROR\\] \\d\\d:\\d\\d (.+)$/gm)].map((m) => m[1]);
}`, test: `return jsx({"f":"logErrors","args":["'[INFO] 10:00 ok\\\\n[ERROR] 10:05 disk full\\\\n[ERROR] 10:06 bye'","''"]},["[\\"disk full\\", \\"bye\\"]","[]"]);` } },
    { quiz: [{ q: { en: `What is in \`'a1b2'.match(/([a-z])(\\d)/)[2]\`?`, hi: `\`'a1b2'.match(/([a-z])(\\d)/)[2]\` mein kya hai?` }, options: [`\`'a'\``, `\`'1'\``, `\`'a1'\``], answer: 1, why: { en: '0 is everything (`a1`), 1 the first group, 2 the second.', hi: '0 poora (`a1`), 1 pehla group, 2 doosra.' } }] },
  ],
};
