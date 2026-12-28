export default {
  id: 'js-rare-regex',
  title: { en: 'Regular expressions: the last secrets', hi: 'Regular expressions: aakhri raaz' },
  blocks: [
    { exercise: { task: { en: `Write the function \`insideSets\`. The flag \`v\` can calculate with classes: \`[\\p{L}--[a-z]]\` = all letters except a–z. Give all such signs of the text.

- \`insideSets('aBcé5')\` → \`["B", "é"]\`
- \`insideSets('abc')\` → \`[]\``, hi: `Function \`insideSets\` likho. Flag \`v\` classes ke saath hisaab: \`[\\p{L}--[a-z]]\` = a–z ke siva saare letters. Text ke aise signs do.

- \`insideSets('aBcé5')\` → \`["B", "é"]\`
- \`insideSets('abc')\` → \`[]\`` }, starter: `function insideSets(text) {
  
}`, solution: `function insideSets(text) {
  return text.match(/[\\p{L}--[a-z]]/gv) ?? [];
}`, test: `return jsx({"f":"insideSets","args":["'aBcé5'","'abc'"]},["[\\"B\\", \\"é\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`vowelsAnd\`. \`[\\w&&[^\\d]]\` with \`v\`: signs that are in both classes. Count the word signs that are no digit.

- \`vowelsAnd('a1_b 2')\` → \`3\`
- \`vowelsAnd('123')\` → \`0\``, hi: `Function \`vowelsAnd\` likho. \`v\` ke saath \`[\\w&&[^\\d]]\`: jo dono classes mein. Word signs gino jo digit nahi.

- \`vowelsAnd('a1_b 2')\` → \`3\`
- \`vowelsAnd('123')\` → \`0\`` }, starter: `function vowelsAnd(text) {
  
}`, solution: `function vowelsAnd(text) {
  return (text.match(/[\\w&&[^\\d]]/gv) ?? []).length;
}`, test: `return jsx({"f":"vowelsAnd","args":["'a1_b 2'","'123'"]},["3","0"]);` } },
    { exercise: { task: { en: `Write the function \`wherePlaces\`. The flag \`d\` tells where each group stands: \`m.indices.groups.year\`. For \`'Date: 2026-05'\` the places of year and month.

- \`wherePlaces('Date: 2026-05')\` → \`{ year: [6, 10], month: [11, 13] }\`
- \`wherePlaces('1999-12')\` → \`{ year: [0, 4], month: [5, 7] }\``, hi: `Function \`wherePlaces\` likho. Flag \`d\` batata hai har group kahan: \`m.indices.groups.year\`. \`'Date: 2026-05'\` ke liye year aur month ki jagah.

- \`wherePlaces('Date: 2026-05')\` → \`{ year: [6, 10], month: [11, 13] }\`
- \`wherePlaces('1999-12')\` → \`{ year: [0, 4], month: [5, 7] }\`` }, starter: `function wherePlaces(text) {
  
}`, solution: `function wherePlaces(text) {
  const { year, month } = text.match(/(?<year>\\d{4})-(?<month>\\d\\d)/d)
    .indices.groups;
  return { year, month };
}`, test: `return jsx({"f":"wherePlaces","args":["'Date: 2026-05'","'1999-12'"]},[["{ year: [6, 10], month: [11, 13] }","{ month: [11, 13], year: [6, 10] }"],["{ year: [0, 4], month: [5, 7] }","{ month: [5, 7], year: [0, 4] }"]]);` } },
    { exercise: { task: { en: `Write the function \`stickyWords\`. The flag \`y\` matches only exactly at \`lastIndex\`: read numbers and words one after the other until something foreign comes.

- \`stickyWords('tea 42 cup!')\` → \`["tea", "42", "cup"]\`
- \`stickyWords('!x')\` → \`[]\``, hi: `Function \`stickyWords\` likho. Flag \`y\` sirf theek \`lastIndex\` par match: numbers aur words ek ke baad ek padho jab tak kuch anjaan na aaye.

- \`stickyWords('tea 42 cup!')\` → \`["tea", "42", "cup"]\`
- \`stickyWords('!x')\` → \`[]\`` }, starter: `function stickyWords(text) {
  
}`, solution: `function stickyWords(text) {
  const pattern = /\\s*(\\w+)/y;
  const out = [];
  for (let m; (m = pattern.exec(text));) out.push(m[1]);
  return out;
}`, test: `return jsx({"f":"stickyWords","args":["'tea 42 cup!'","'!x'","'a'"]},["[\\"tea\\", \\"42\\", \\"cup\\"]","[]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`partlyIgnoreCase\`. Only a part without regard to big letters: \`(?i:id)-[A-Z]{2}\`. Does the whole text fit?

- \`partlyIgnoreCase('ID-AB')\` → \`true\`
- \`partlyIgnoreCase('id-AB')\` → \`true\``, hi: `Function \`partlyIgnoreCase\` likho. Sirf ek hissa bade-chhote ki parwah bina: \`(?i:id)-[A-Z]{2}\`. Poora text fit?

- \`partlyIgnoreCase('ID-AB')\` → \`true\`
- \`partlyIgnoreCase('id-AB')\` → \`true\`` }, starter: `function partlyIgnoreCase(text) {
  
}`, solution: `function partlyIgnoreCase(text) {
  return /^(?i:id)-[A-Z]{2}$/.test(text);
}`, test: `return jsx({"f":"partlyIgnoreCase","args":["'ID-AB'","'id-AB'","'id-ab'"]},["true","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`twoWaysYear\`. The same group name in two alternatives: \`(?<y>\\d{4})-\\d\\d|\\d\\d\\/(?<y>\\d{4})\`. The year of both forms.

- \`twoWaysYear('2026-05')\` → \`"2026"\`
- \`twoWaysYear('07/1999')\` → \`"1999"\``, hi: `Function \`twoWaysYear\` likho. Do alternatives mein ek hi group name: \`(?<y>\\d{4})-\\d\\d|\\d\\d\\/(?<y>\\d{4})\`. Dono forms ka saal.

- \`twoWaysYear('2026-05')\` → \`"2026"\`
- \`twoWaysYear('07/1999')\` → \`"1999"\`` }, starter: `function twoWaysYear(text) {
  
}`, solution: `function twoWaysYear(text) {
  return text.match(/(?<y>\\d{4})-\\d\\d|\\d\\d\\/(?<y>\\d{4})/).groups.y;
}`, test: `return jsx({"f":"twoWaysYear","args":["'2026-05'","'07/1999'"]},["\\"2026\\"","\\"1999\\""]);` } },
    { exercise: { task: { en: `Write the function \`safePattern\`. A search text of the user goes into a pattern: \`RegExp.escape(text)\`. How often does it occur (big letters do not matter)?

- \`safePattern('C++ and c++ (new)', 'c++')\` → \`2\`
- \`safePattern('a.b.c.d', '.')\` → \`3\``, hi: `Function \`safePattern\` likho. User ka search text pattern mein: \`RegExp.escape(text)\`. Kitni baar aata hai (bade-chhote same)?

- \`safePattern('C++ and c++ (new)', 'c++')\` → \`2\`
- \`safePattern('a.b.c.d', '.')\` → \`3\`` }, starter: `function safePattern(text, word) {
  
}`, solution: `function safePattern(text, word) {
  return (text.match(new RegExp(RegExp.escape(word), 'gi')) ?? []).length;
}`, test: `return jsx({"f":"safePattern","args":["'C++ and c++ (new)', 'c++'","'a.b.c.d', '.'","'tea', '('"]},["2","3","0"]);` } },
    { exercise: { task: { en: `Write the function \`doubledWords\`. The same word twice in a row (a typical typing mistake): back reference \`\\1\`. Give the words.

- \`doubledWords('the the cat sat on on a mat')\` → \`["the", "on"]\`
- \`doubledWords('all fine')\` → \`[]\``, hi: `Function \`doubledWords\` likho. Ek hi word lagataar do baar (aam typing galti): back reference \`\\1\`. Words do.

- \`doubledWords('the the cat sat on on a mat')\` → \`["the", "on"]\`
- \`doubledWords('all fine')\` → \`[]\`` }, starter: `function doubledWords(text) {
  
}`, solution: `function doubledWords(text) {
  return [...text.matchAll(/\\b(\\w+) \\1\\b/g)].map((m) => m[1]);
}`, test: `return jsx({"f":"doubledWords","args":["'the the cat sat on on a mat'","'all fine'"]},["[\\"the\\", \\"on\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`htmlQuotes\`. The value of \`name=…\` in single or double quotes: the closing one must be the same as the opening one (\`(?<q>["'])…\\k<q>\`).

- \`htmlQuotes(\`name="it's"\`)\` → \`"it's"\`
- \`htmlQuotes("name='x'")\` → \`"x"\``, hi: `Function \`htmlQuotes\` likho. \`name=…\` ki value single ya double quotes mein: band wala khulne wale jaisa (\`(?<q>["'])…\\k<q>\`).

- \`htmlQuotes(\`name="it's"\`)\` → \`"it's"\`
- \`htmlQuotes("name='x'")\` → \`"x"\`` }, starter: `function htmlQuotes(text) {
  
}`, solution: `function htmlQuotes(text) {
  return text.match(/name=(?<q>["'])(?<v>.*?)\\k<q>/)?.groups.v ?? null;
}`, test: `return jsx({"f":"htmlQuotes","args":["\`name=\\"it's\\"\`","\\"name='x'\\"","'name=x'"]},["\\"it's\\"","\\"x\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`notAfter\`. Prices that do **not** have a \`$\` in front: negative lookbehind \`(?<![$\\d])\\d+\`.

- \`notAfter('$50 and 30 and $7 or 8')\` → \`[30, 8]\`
- \`notAfter('$5')\` → \`[]\``, hi: `Function \`notAfter\` likho. Numbers jinke aage \`$\` **nahi**: negative lookbehind \`(?<![$\\d])\\d+\`.

- \`notAfter('$50 and 30 and $7 or 8')\` → \`[30, 8]\`
- \`notAfter('$5')\` → \`[]\`` }, starter: `function notAfter(text) {
  
}`, solution: `function notAfter(text) {
  return (text.match(/(?<![$\\d])\\d+/g) ?? []).map(Number);
}`, test: `return jsx({"f":"notAfter","args":["'$50 and 30 and $7 or 8'","'$5'"]},["[30, 8]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`namedSwap\`. \`$<name>\` in the replacement: \`'Sharma, Mia'\` → \`'Mia Sharma'\` for every line.

- \`namedSwap('Sharma, Mia\\nRao, Dev')\` → \`"Mia Sharma\\nDev Rao"\`
- \`namedSwap('X, Y')\` → \`"Y X"\``, hi: `Function \`namedSwap\` likho. Replacement mein \`$<name>\`: \`'Sharma, Mia'\` → \`'Mia Sharma'\`, har line.

- \`namedSwap('Sharma, Mia\\nRao, Dev')\` → \`"Mia Sharma\\nDev Rao"\`
- \`namedSwap('X, Y')\` → \`"Y X"\`` }, starter: `function namedSwap(text) {
  
}`, solution: `function namedSwap(text) {
  return text.replace(
    /^(?<last>\\w+), (?<first>\\w+)$/gm,
    '$<first> $<last>',
  );
}`, test: `return jsx({"f":"namedSwap","args":["'Sharma, Mia\\\\nRao, Dev'","'X, Y'"]},["\\"Mia Sharma\\\\nDev Rao\\"","\\"Y X\\""]);` } },
    { exercise: { task: { en: `Write the function \`emojiCount\`. How many emojis are in the text? \`\\p{RGI_Emoji}\` with \`v\` counts 👨‍👩‍👧 and 🇮🇳 as **one**.

- \`emojiCount('Hi 👨‍👩‍👧 🇮🇳!')\` → \`2\`
- \`emojiCount('no')\` → \`0\``, hi: `Function \`emojiCount\` likho. Text mein kitne emojis? \`v\` ke saath \`\\p{RGI_Emoji}\` 👨‍👩‍👧 aur 🇮🇳 ko **ek** ginta hai.

- \`emojiCount('Hi 👨‍👩‍👧 🇮🇳!')\` → \`2\`
- \`emojiCount('no')\` → \`0\`` }, starter: `function emojiCount(text) {
  
}`, solution: `function emojiCount(text) {
  return (text.match(/\\p{RGI_Emoji}/gv) ?? []).length;
}`, test: `return jsx({"f":"emojiCount","args":["'Hi 👨‍👩‍👧 🇮🇳!'","'no'","'😀'"]},["2","0","1"]);` } },
  ],
};
