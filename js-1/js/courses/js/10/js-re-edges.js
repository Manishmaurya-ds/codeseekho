export default {
  id: 'js-re-edges',
  title: { en: 'Beginning, end and word edges: checking a whole text', hi: 'Shuru, ant, word ka kinara: poora text jaanchna' },
  blocks: [
    { en: `\`/\\d{6}/.test('abc123456xyz')\` is true, because somewhere inside there are 6 digits. If the **whole** text has to fit, put \`^\` at the beginning and \`$\` at the end: \`/^\\d{6}$/\`.

- \`^\` beginning, \`$\` end (with the flag \`m\` of every line)
- \`\\b\` the edge of a word: \`/\\bcat\\b/\` finds \`cat\`, but not \`category\`
- \`\\B\` no edge

Forgetting \`^\` and \`$\` is **the** classic mistake when checking forms.`, hi: `\`/\\d{6}/.test('abc123456xyz')\` true hai, kyunki andar kahin 6 digits hain. **Poora** text fit hona ho toh \`^\` shuru mein, \`$\` ant mein: \`/^\\d{6}$/\`.

- \`^\` shuru, \`$\` ant (flag \`m\` ke saath har line ka)
- \`\\b\` word ka kinara: \`/\\bcat\\b/\` \`cat\` dhoondhta hai, \`category\` nahi
- \`\\B\` kinara nahi

\`^\` aur \`$\` bhoolna forms jaanchne ki **classic** galti hai.` },
    { exercise: { task: { en: `Write the function \`isPin\`. An Indian PIN: 6 digits, the first one not 0.

- \`isPin('411001')\` → \`true\`
- \`isPin('011001')\` → \`false\``, hi: `Function \`isPin\` likho. Indian PIN: 6 digits, pehla 0 nahi.

- \`isPin('411001')\` → \`true\`
- \`isPin('011001')\` → \`false\`` }, starter: `function isPin(text) {
  
}`, solution: `function isPin(text) {
  return /^[1-9]\\d{5}$/.test(text);
}`, test: `return jsx({"f":"isPin","args":["'411001'","'011001'","'4110011'","'x411001'"]},["true","false","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isMobile\`. An Indian mobile number: 10 digits, begins with 6, 7, 8 or 9.

- \`isMobile('9876543210')\` → \`true\`
- \`isMobile('1234567890')\` → \`false\``, hi: `Function \`isMobile\` likho. Indian mobile: 10 digits, 6, 7, 8 ya 9 se shuru.

- \`isMobile('9876543210')\` → \`true\`
- \`isMobile('1234567890')\` → \`false\`` }, starter: `function isMobile(text) {
  
}`, solution: `function isMobile(text) {
  return /^[6-9]\\d{9}$/.test(text);
}`, test: `return jsx({"f":"isMobile","args":["'9876543210'","'1234567890'","'98765'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isTime\`. \`'00:00'\` to \`'23:59'\`.

- \`isTime('09:30')\` → \`true\`
- \`isTime('24:00')\` → \`false\``, hi: `Function \`isTime\` likho. \`'00:00'\` se \`'23:59'\`.

- \`isTime('09:30')\` → \`true\`
- \`isTime('24:00')\` → \`false\`` }, starter: `function isTime(text) {
  
}`, solution: `function isTime(text) {
  return /^([01]\\d|2[0-3]):[0-5]\\d$/.test(text);
}`, test: `return jsx({"f":"isTime","args":["'09:30'","'24:00'","'9:30'","'23:60'","'20:59'"]},["true","false","false","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`isHexColor\`. \`#\` with 3 or 6 hex digits.

- \`isHexColor('#ff8800')\` → \`true\`
- \`isHexColor('#F80')\` → \`true\``, hi: `Function \`isHexColor\` likho. \`#\` ke saath 3 ya 6 hex digits.

- \`isHexColor('#ff8800')\` → \`true\`
- \`isHexColor('#F80')\` → \`true\`` }, starter: `function isHexColor(text) {
  
}`, solution: `function isHexColor(text) {
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(text);
}`, test: `return jsx({"f":"isHexColor","args":["'#ff8800'","'#F80'","'#ff88'","'ff8800'"]},["true","true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isUserName\`. 3 to 15 signs, only small letters, digits and \`_\`, begins with a letter.

- \`isUserName('asha_91')\` → \`true\`
- \`isUserName('9lives')\` → \`false\``, hi: `Function \`isUserName\` likho. 3 se 15 signs, sirf chhote akshar, digits, \`_\`; akshar se shuru.

- \`isUserName('asha_91')\` → \`true\`
- \`isUserName('9lives')\` → \`false\`` }, starter: `function isUserName(text) {
  
}`, solution: `function isUserName(text) {
  return /^[a-z][a-z0-9_]{2,14}$/.test(text);
}`, test: `return jsx({"f":"isUserName","args":["'asha_91'","'9lives'","'ab'","'Asha'"]},["true","false","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isPan\`. A PAN number: 5 capital letters, 4 digits, 1 capital letter.

- \`isPan('ABCDE1234F')\` → \`true\`
- \`isPan('abcde1234f')\` → \`false\``, hi: `Function \`isPan\` likho. PAN number: 5 bade akshar, 4 digits, 1 bada akshar.

- \`isPan('ABCDE1234F')\` → \`true\`
- \`isPan('abcde1234f')\` → \`false\`` }, starter: `function isPan(text) {
  
}`, solution: `function isPan(text) {
  return /^[A-Z]{5}\\d{4}[A-Z]$/.test(text);
}`, test: `return jsx({"f":"isPan","args":["'ABCDE1234F'","'abcde1234f'","'ABCD1234F'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isVehicle\`. A plate like \`MH12AB1234\`: 2 letters, 1–2 digits, 1–3 letters, 4 digits.

- \`isVehicle('MH12AB1234')\` → \`true\`
- \`isVehicle('DL3CAB1234')\` → \`true\``, hi: `Function \`isVehicle\` likho. Plate \`MH12AB1234\` jaisi: 2 akshar, 1–2 digits, 1–3 akshar, 4 digits.

- \`isVehicle('MH12AB1234')\` → \`true\`
- \`isVehicle('DL3CAB1234')\` → \`true\`` }, starter: `function isVehicle(text) {
  
}`, solution: `function isVehicle(text) {
  return /^[A-Z]{2}\\d{1,2}[A-Z]{1,3}\\d{4}$/.test(text);
}`, test: `return jsx({"f":"isVehicle","args":["'MH12AB1234'","'DL3CAB1234'","'12MH1234'"]},["true","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`isSimpleMail\`. Something without spaces and \`@\`, then \`@\`, then something with a point in it.

- \`isSimpleMail('a.b@mail.in')\` → \`true\`
- \`isSimpleMail('a@b')\` → \`false\``, hi: `Function \`isSimpleMail\` likho. Bina space aur \`@\` ke kuch, phir \`@\`, phir point wala kuch.

- \`isSimpleMail('a.b@mail.in')\` → \`true\`
- \`isSimpleMail('a@b')\` → \`false\`` }, starter: `function isSimpleMail(text) {
  
}`, solution: `function isSimpleMail(text) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(text);
}`, test: `return jsx({"f":"isSimpleMail","args":["'a.b@mail.in'","'a@b'","'a b@c.d'","'x@y.z'"]},["true","false","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`isPrice\`. \`'5'\`, \`'5.5'\` or \`'5.50'\`, but not \`'5.'\` or \`'5.555'\`.

- \`isPrice('5')\` → \`true\`
- \`isPrice('5.50')\` → \`true\``, hi: `Function \`isPrice\` likho. \`'5'\`, \`'5.5'\` ya \`'5.50'\`, par \`'5.'\` ya \`'5.555'\` nahi.

- \`isPrice('5')\` → \`true\`
- \`isPrice('5.50')\` → \`true\`` }, starter: `function isPrice(text) {
  
}`, solution: `function isPrice(text) {
  return /^\\d+(\\.\\d{1,2})?$/.test(text);
}`, test: `return jsx({"f":"isPrice","args":["'5'","'5.50'","'5.'","'5.555'","'x'"]},["true","true","false","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`countWordCat\`. How often does the **word** \`cat\` appear (not \`category\`)?

- \`countWordCat('cat category Cat cat')\` → \`2\`
- \`countWordCat('dog')\` → \`0\``, hi: `Function \`countWordCat\` likho. **Word** \`cat\` kitni baar (\`category\` nahi)?

- \`countWordCat('cat category Cat cat')\` → \`2\`
- \`countWordCat('dog')\` → \`0\`` }, starter: `function countWordCat(text) {
  
}`, solution: `function countWordCat(text) {
  return (text.match(/\\bcat\\b/g) ?? []).length;
}`, test: `return jsx({"f":"countWordCat","args":["'cat category Cat cat'","'dog'"]},["2","0"]);` } },
    { exercise: { task: { en: `Write the function \`commentLines\`. How many lines begin with \`#\`? (flag \`m\`)

- \`commentLines('# a\\nb\\n# c')\` → \`2\`
- \`commentLines('x # y')\` → \`0\``, hi: `Function \`commentLines\` likho. Kitni lines \`#\` se shuru? (flag \`m\`)

- \`commentLines('# a\\nb\\n# c')\` → \`2\`
- \`commentLines('x # y')\` → \`0\`` }, starter: `function commentLines(text) {
  
}`, solution: `function commentLines(text) {
  return (text.match(/^#/gm) ?? []).length;
}`, test: `return jsx({"f":"commentLines","args":["'# a\\\\nb\\\\n# c'","'x # y'"]},["2","0"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`isYear\`: says whether the text is a year with 4 digits.

- \`isYear('2026')\` → \`true\`
- \`isYear('20266')\` → \`false\``, hi: `**Galti dhoondho.** \`isYear\`: kya text 4 digit ka saal hai.

- \`isYear('2026')\` → \`true\`
- \`isYear('20266')\` → \`false\`` }, starter: `function isYear(text) {
  return /\\d{4}/.test(text);
}`, solution: `function isYear(text) {
  return /^\\d{4}$/.test(text);
}`, test: `return jsx({"f":"isYear","args":["'2026'","'20266'","'in 2026'"]},["true","false","false"]);` } },
  ],
};
