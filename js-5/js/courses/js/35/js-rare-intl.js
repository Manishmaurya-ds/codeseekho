export default {
  id: 'js-rare-intl',
  title: { en: 'Intl: the options hardly anybody uses', hi: 'Intl: options jo shayad hi koi use karta hai' },
  blocks: [
    { en: 'The browser carries the writing rules of the whole world with it: 700 languages, all currencies, calendars, plural rules. For free, without a library. Whoever knows the options saves hundreds of lines.', hi: 'Browser poori duniya ke likhne ke rules saath rakhta hai: 700 languages, saari currencies, calendars, plural rules. Free, bina library. Options jaanne wala sainkdon lines bachata hai.' },
    { exercise: { task: { en: `Write the function \`roundedCash\`. Swiss shops know no coins under 0.05: \`roundingIncrement: 5\` with two digits (\`en-US\`).

- \`roundedCash(12.32)\` → \`"12.30"\`
- \`roundedCash(12.33)\` → \`"12.35"\``, hi: `Function \`roundedCash\` likho. Swiss dukaanon mein 0.05 se chhote sikke nahi: \`roundingIncrement: 5\`, do digits (\`en-US\`).

- \`roundedCash(12.32)\` → \`"12.30"\`
- \`roundedCash(12.33)\` → \`"12.35"\`` }, starter: `function roundedCash(x) {
  
}`, solution: `function roundedCash(x) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    roundingIncrement: 5,
  }).format(x);
}`, test: 'return jsx({"f":"roundedCash","args":["12.32","12.33","7"]},["\\"12.30\\"","\\"12.35\\"","\\"7.00\\""]);' } },
    { exercise: { task: { en: `Write the function \`cutNotRound\`. Taxes are often cut, not rounded: \`roundingMode: 'trunc'\`, two digits, \`en-IN\`.

- \`cutNotRound(123456.789)\` → \`"1,23,456.78"\`
- \`cutNotRound(0.999)\` → \`"0.99"\``, hi: `Function \`cutNotRound\` likho. Tax aksar kaata jaata hai, round nahi: \`roundingMode: 'trunc'\`, do digits, \`en-IN\`.

- \`cutNotRound(123456.789)\` → \`"1,23,456.78"\`
- \`cutNotRound(0.999)\` → \`"0.99"\`` }, starter: `function cutNotRound(x) {
  
}`, solution: `function cutNotRound(x) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
    roundingMode: 'trunc',
  }).format(x);
}`, test: 'return jsx({"f":"cutNotRound","args":["123456.789","0.999","-1.239"]},["\\"1,23,456.78\\"","\\"0.99\\"","\\"-1.23\\""]);' } },
    { exercise: { task: { en: `Write the function \`withSign\`. A change with its sign (\`+3\`, \`-2\`, but \`0\` without): \`signDisplay: 'exceptZero'\`.

- \`withSign(3)\` → \`"+3"\`
- \`withSign(-2)\` → \`"-2"\``, hi: `Function \`withSign\` likho. Badlaav sign ke saath (\`+3\`, \`-2\`, par \`0\` bina): \`signDisplay: 'exceptZero'\`.

- \`withSign(3)\` → \`"+3"\`
- \`withSign(-2)\` → \`"-2"\`` }, starter: `function withSign(n) {
  
}`, solution: `function withSign(n) {
  return new Intl.NumberFormat('en-US', {
    signDisplay: 'exceptZero',
  }).format(n);
}`, test: 'return jsx({"f":"withSign","args":["3","-2","0"]},["\\"+3\\"","\\"-2\\"","\\"0\\""]);' } },
    { exercise: { task: { en: `Write the function \`bookkeeper\`. Bookkeepers write losses in brackets: \`($5.00)\`. \`currencySign: 'accounting'\`, dollars, \`en-US\`.

- \`bookkeeper(-5)\` → \`"($5.00)"\`
- \`bookkeeper(1200.5)\` → \`"$1,200.50"\``, hi: `Function \`bookkeeper\` likho. Bookkeepers nuksaan brackets mein likhte hain: \`($5.00)\`. \`currencySign: 'accounting'\`, dollars, \`en-US\`.

- \`bookkeeper(-5)\` → \`"($5.00)"\`
- \`bookkeeper(1200.5)\` → \`"$1,200.50"\`` }, starter: `function bookkeeper(x) {
  
}`, solution: `function bookkeeper(x) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    currencySign: 'accounting',
  }).format(x);
}`, test: 'return jsx({"f":"bookkeeper","args":["-5","1200.5"]},["\\"($5.00)\\"","\\"$1,200.50\\""]);' } },
    { exercise: { task: { en: `Write the function \`threeDigits\`. Always exactly three important digits: \`0.00123\`, \`1.50\`, \`123,000\`. \`minimumSignificantDigits\` and \`maximumSignificantDigits\`.

- \`threeDigits(0.0012345)\` → \`"0.00123"\`
- \`threeDigits(1.5)\` → \`"1.50"\``, hi: `Function \`threeDigits\` likho. Hamesha theek teen zaroori digits: \`0.00123\`, \`1.50\`, \`123,000\`. \`minimumSignificantDigits\`, \`maximumSignificantDigits\`.

- \`threeDigits(0.0012345)\` → \`"0.00123"\`
- \`threeDigits(1.5)\` → \`"1.50"\`` }, starter: `function threeDigits(x) {
  
}`, solution: `function threeDigits(x) {
  return new Intl.NumberFormat('en-US', {
    minimumSignificantDigits: 3,
    maximumSignificantDigits: 3,
  }).format(x);
}`, test: 'return jsx({"f":"threeDigits","args":["0.0012345","1.5","123456"]},["\\"0.00123\\"","\\"1.50\\"","\\"123,000\\""]);' } },
    { exercise: { task: { en: `Write the function \`withoutEmptyPaise\`. ₹5 without \`.00\`, but ₹5.50 with both digits: \`trailingZeroDisplay: 'stripIfInteger'\`, INR, \`en-IN\`.

- \`withoutEmptyPaise(5)\` → \`"₹5"\`
- \`withoutEmptyPaise(5.5)\` → \`"₹5.50"\``, hi: `Function \`withoutEmptyPaise\` likho. ₹5 bina \`.00\`, par ₹5.50 dono digits ke saath: \`trailingZeroDisplay: 'stripIfInteger'\`, INR, \`en-IN\`.

- \`withoutEmptyPaise(5)\` → \`"₹5"\`
- \`withoutEmptyPaise(5.5)\` → \`"₹5.50"\`` }, starter: `function withoutEmptyPaise(x) {
  
}`, solution: `function withoutEmptyPaise(x) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    trailingZeroDisplay: 'stripIfInteger',
  }).format(x);
}`, test: 'return jsx({"f":"withoutEmptyPaise","args":["5","5.5","100000"]},["\\"₹5\\"","\\"₹5.50\\"","\\"₹1,00,000\\""]);' } },
    { exercise: { task: { en: `Write the function \`hugeExact\`. A number that is too long for JavaScript comes as text: \`format('12345678901234567890')\` keeps every digit (\`en-US\`).

- \`hugeExact('12345678901234567890')\` → \`"12,345,678,901,234,567,890"\`
- \`hugeExact('1000')\` → \`"1,000"\``, hi: `Function \`hugeExact\` likho. JavaScript ke liye bahut lamba number text mein aata hai: \`format('12345678901234567890')\` har digit rakhta hai (\`en-US\`).

- \`hugeExact('12345678901234567890')\` → \`"12,345,678,901,234,567,890"\`
- \`hugeExact('1000')\` → \`"1,000"\`` }, starter: `function hugeExact(text) {
  
}`, solution: `function hugeExact(text) {
  return new Intl.NumberFormat('en-US').format(text);
}`, test: `return jsx({"f":"hugeExact","args":["'12345678901234567890'","'1000'"]},["\\"12,345,678,901,234,567,890\\"","\\"1,000\\""]);` } },
    { exercise: { task: { en: `Write the function \`hindiDigits\`. Write a number with the digits of the Devanagari script: \`numberingSystem: 'deva'\`, \`en-IN\`.

- \`hindiDigits(2026)\` → \`"२,०२६"\`
- \`hindiDigits(1234567)\` → \`"१२,३४,५६७"\``, hi: `Function \`hindiDigits\` likho. Number Devanagari digits mein: \`numberingSystem: 'deva'\`, \`en-IN\`.

- \`hindiDigits(2026)\` → \`"२,०२६"\`
- \`hindiDigits(1234567)\` → \`"१२,३४,५६७"\`` }, starter: `function hindiDigits(n) {
  
}`, solution: `function hindiDigits(n) {
  return new Intl.NumberFormat('en-IN', { numberingSystem: 'deva' }).format(
    n,
  );
}`, test: 'return jsx({"f":"hindiDigits","args":["2026","1234567"]},["\\"२,०२६\\"","\\"१२,३४,५६७\\""]);' } },
    { exercise: { task: { en: `Write the function \`minuteHand\`. Whole numbers with at least two digits (\`07\`): \`minimumIntegerDigits: 2\`, no groups.

- \`minuteHand(7)\` → \`"07"\`
- \`minuteHand(12)\` → \`"12"\``, hi: `Function \`minuteHand\` likho. Kam se kam do digits wale poore numbers (\`07\`): \`minimumIntegerDigits: 2\`, bina groups.

- \`minuteHand(7)\` → \`"07"\`
- \`minuteHand(12)\` → \`"12"\`` }, starter: `function minuteHand(n) {
  
}`, solution: `function minuteHand(n) {
  return new Intl.NumberFormat('en-US', {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(n);
}`, test: 'return jsx({"f":"minuteHand","args":["7","12","1234"]},["\\"07\\"","\\"12\\"","\\"1234\\""]);' } },
    { exercise: { task: { en: `Write the function \`naturalOrder\`. Sort file names as people do: \`img2\` before \`img10\` (\`Intl.Collator\` with \`numeric\`), and \`A\` equals \`a\` (\`sensitivity: 'base'\`). New list.

- \`naturalOrder(['img10', 'img2', 'IMG1'])\` → \`["IMG1", "img2", "img10"]\`
- \`naturalOrder(['b', 'A', 'c'])\` → \`["A", "b", "c"]\``, hi: `Function \`naturalOrder\` likho. File names insaanon ki tarah sort: \`img2\`, phir \`img10\` (\`Intl.Collator\` + \`numeric\`), \`A\` = \`a\` (\`sensitivity: 'base'\`). Nayi list.

- \`naturalOrder(['img10', 'img2', 'IMG1'])\` → \`["IMG1", "img2", "img10"]\`
- \`naturalOrder(['b', 'A', 'c'])\` → \`["A", "b", "c"]\`` }, starter: `function naturalOrder(names) {
  
}`, solution: `function naturalOrder(names) {
  return names.toSorted(
    new Intl.Collator('en', { numeric: true, sensitivity: 'base' }).compare,
  );
}`, test: `return jsx({"f":"naturalOrder","args":["['img10', 'img2', 'IMG1']","['b', 'A', 'c']"]},["[\\"IMG1\\", \\"img2\\", \\"img10\\"]","[\\"A\\", \\"b\\", \\"c\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`capitalsFirst\`. Sort so that of two equal words the one with the big letter comes first: \`caseFirst: 'upper'\`.

- \`capitalsFirst(['tea', 'Tea', 'Apple', 'apple'])\` → \`["Apple", "apple", "Tea", "tea"]\`
- \`capitalsFirst(['b', 'a', 'B'])\` → \`["a", "B", "b"]\``, hi: `Function \`capitalsFirst\` likho. Same words mein bada letter pehle: \`caseFirst: 'upper'\`.

- \`capitalsFirst(['tea', 'Tea', 'Apple', 'apple'])\` → \`["Apple", "apple", "Tea", "tea"]\`
- \`capitalsFirst(['b', 'a', 'B'])\` → \`["a", "B", "b"]\`` }, starter: `function capitalsFirst(words) {
  
}`, solution: `function capitalsFirst(words) {
  return words.toSorted(
    new Intl.Collator('en', { caseFirst: 'upper' }).compare,
  );
}`, test: `return jsx({"f":"capitalsFirst","args":["['tea', 'Tea', 'Apple', 'apple']","['b', 'a', 'B']"]},["[\\"Apple\\", \\"apple\\", \\"Tea\\", \\"tea\\"]","[\\"a\\", \\"B\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`accentsFree\`. Search without accents and big letters: does \`word\` occur in the list if \`é\` counts as \`e\`?

- \`accentsFree(['Café', 'Tea'], 'cafe')\` → \`true\`
- \`accentsFree(['Café'], 'coffee')\` → \`false\``, hi: `Function \`accentsFree\` likho. Accents aur bade letters ke bina search: kya \`word\` list mein hai, agar \`é\` = \`e\`?

- \`accentsFree(['Café', 'Tea'], 'cafe')\` → \`true\`
- \`accentsFree(['Café'], 'coffee')\` → \`false\`` }, starter: `function accentsFree(list, word) {
  
}`, solution: `function accentsFree(list, word) {
  const c = new Intl.Collator('en', {
    sensitivity: 'base',
    usage: 'search',
  });
  return list.some((x) => c.compare(x, word) === 0);
}`, test: `return jsx({"f":"accentsFree","args":["['Café', 'Tea'], 'cafe'","['Café'], 'coffee'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`fromTo\`. A range is written only once: \`3–5\`, \`$3 – $5\`… Here plain numbers with \`formatRange\` in \`en-US\`; if both look the same, take only one (\`~3\`).

- \`fromTo(3, 5)\` → \`"3–5"\`
- \`fromTo(1000, 2500)\` → \`"1,000–2,500"\``, hi: `Function \`fromTo\` likho. Range ek saath: \`formatRange\`, \`en-US\`, saade numbers; dono same dikhein toh \`~3\`.

- \`fromTo(3, 5)\` → \`"3–5"\`
- \`fromTo(1000, 2500)\` → \`"1,000–2,500"\`` }, starter: `function fromTo(a, b) {
  
}`, solution: `function fromTo(a, b) {
  return new Intl.NumberFormat('en-US').formatRange(a, b);
}`, test: 'return jsx({"f":"fromTo","args":["3, 5","1000, 2500","3, 3"]},["\\"3–5\\"","\\"1,000–2,500\\"","\\"~3\\""]);' } },
    { exercise: { task: { en: `Write the function \`bestLocale\`. Which of the wanted languages does the browser really know for numbers? (\`Intl.NumberFormat.supportedLocalesOf\`) The first one, or \`'en'\`.

- \`bestLocale(['xx', 'hi-IN', 'en'])\` → \`"hi-IN"\`
- \`bestLocale(['xx'])\` → \`"en"\``, hi: `Function \`bestLocale\` likho. Wanted languages mein se browser numbers ke liye sach mein kaunsi jaanta hai? (\`Intl.NumberFormat.supportedLocalesOf\`) Pehli, ya \`'en'\`.

- \`bestLocale(['xx', 'hi-IN', 'en'])\` → \`"hi-IN"\`
- \`bestLocale(['xx'])\` → \`"en"\`` }, starter: `function bestLocale(wanted) {
  
}`, solution: `function bestLocale(wanted) {
  return Intl.NumberFormat.supportedLocalesOf(wanted)[0] ?? 'en';
}`, test: `return jsx({"f":"bestLocale","args":["['xx', 'hi-IN', 'en']","['xx']"]},["\\"hi-IN\\"","\\"en\\""]);` } },
    { exercise: { task: { en: `Write the function \`localeParts\`. Take a language tag apart with \`Intl.Locale\`: \`{ language, script, region }\`; first \`maximize()\` it (fills in what is most probable).

- \`localeParts('hi')\` → \`{ language: "hi", script: "Deva", region: "IN" }\`
- \`localeParts('en-IN')\` → \`{ language: "en", script: "Latn", region: "IN" }\``, hi: `Function \`localeParts\` likho. Language tag ko \`Intl.Locale\` se todo: \`{ language, script, region }\`; pehle \`maximize()\` (sabse mumkin cheez bhar deta hai).

- \`localeParts('hi')\` → \`{ language: "hi", script: "Deva", region: "IN" }\`
- \`localeParts('en-IN')\` → \`{ language: "en", script: "Latn", region: "IN" }\`` }, starter: `function localeParts(tag) {
  
}`, solution: `function localeParts(tag) {
  const { language, script, region } = new Intl.Locale(tag).maximize();
  return { language, script, region };
}`, test: `return jsx({"f":"localeParts","args":["'hi'","'en-IN'","'zh-TW'"]},[["{ language: \\"hi\\", script: \\"Deva\\", region: \\"IN\\" }","{ language: \\"hi\\", region: \\"IN\\", script: \\"Deva\\" }"],["{ language: \\"en\\", script: \\"Latn\\", region: \\"IN\\" }","{ language: \\"en\\", region: \\"IN\\", script: \\"Latn\\" }"],["{ language: \\"zh\\", script: \\"Hant\\", region: \\"TW\\" }","{ language: \\"zh\\", region: \\"TW\\", script: \\"Hant\\" }"]]);` } },
    { exercise: { task: { en: `Write the function \`readsRightToLeft\`. Is a language written from right to left? (\`new Intl.Locale(tag)\`, \`getTextInfo().direction\`)

- \`readsRightToLeft('ar')\` → \`true\`
- \`readsRightToLeft('hi')\` → \`false\``, hi: `Function \`readsRightToLeft\` likho. Kya language daayein se baayein likhi jaati hai? (\`new Intl.Locale(tag)\`, \`getTextInfo().direction\`)

- \`readsRightToLeft('ar')\` → \`true\`
- \`readsRightToLeft('hi')\` → \`false\`` }, starter: `function readsRightToLeft(tag) {
  
}`, solution: `function readsRightToLeft(tag) {
  return new Intl.Locale(tag).getTextInfo().direction === 'rtl';
}`, test: `return jsx({"f":"readsRightToLeft","args":["'ar'","'hi'","'ur'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`shortTag\`. The shortest tag that says the same: \`hi-Deva-IN\` → \`hi\` (\`minimize\`).

- \`shortTag('hi-Deva-IN')\` → \`"hi"\`
- \`shortTag('en-Latn-GB')\` → \`"en-GB"\``, hi: `Function \`shortTag\` likho. Sabse chhota tag jo wahi kahe: \`hi-Deva-IN\` → \`hi\` (\`minimize\`).

- \`shortTag('hi-Deva-IN')\` → \`"hi"\`
- \`shortTag('en-Latn-GB')\` → \`"en-GB"\`` }, starter: `function shortTag(tag) {
  
}`, solution: `function shortTag(tag) {
  return new Intl.Locale(tag).minimize().baseName;
}`, test: `return jsx({"f":"shortTag","args":["'hi-Deva-IN'","'en-Latn-GB'"]},["\\"hi\\"","\\"en-GB\\""]);` } },
    { exercise: { task: { en: `Write the function \`wordAt\`. Which word stands at place \`i\` of the text? \`new Intl.Segmenter('en', { granularity: 'word' }).segment(text).containing(i)\`. No word (space): \`''\`.

- \`wordAt('Hot tea, please', 5)\` → \`"tea"\`
- \`wordAt('Hot tea', 3)\` → \`""\``, hi: `Function \`wordAt\` likho. Text ki jagah \`i\` par kaunsa word? \`new Intl.Segmenter('en', { granularity: 'word' }).segment(text).containing(i)\`. Word nahi (space): \`''\`.

- \`wordAt('Hot tea, please', 5)\` → \`"tea"\`
- \`wordAt('Hot tea', 3)\` → \`""\`` }, starter: `function wordAt(text, i) {
  
}`, solution: `function wordAt(text, i) {
  const s = new Intl.Segmenter('en', { granularity: 'word' })
    .segment(text)
    .containing(i);
  return s?.isWordLike ? s.segment : '';
}`, test: `return jsx({"f":"wordAt","args":["'Hot tea, please', 5","'Hot tea', 3"]},["\\"tea\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`rangePlural\`. "1–1 day", "1–2 days": \`new Intl.PluralRules('en').selectRange(a, b)\`. Give the text \`'1–2 days'\` or \`'day'\` for the rule \`one\`.

- \`rangePlural(1, 2)\` → \`"1–2 days"\`
- \`rangePlural(0, 1)\` → \`"0–1 days"\``, hi: `Function \`rangePlural\` likho. "1–1 day", "1–2 days": \`new Intl.PluralRules('en').selectRange(a, b)\`. Text \`'1–2 days'\`, rule \`one\` par \`'day'\`.

- \`rangePlural(1, 2)\` → \`"1–2 days"\`
- \`rangePlural(0, 1)\` → \`"0–1 days"\`` }, starter: `function rangePlural(a, b) {
  
}`, solution: `function rangePlural(a, b) {
  return \`\${a}–\${b} \${new Intl.PluralRules('en').selectRange(a, b) === 'one' ? 'day' : 'days'}\`;
}`, test: 'return jsx({"f":"rangePlural","args":["1, 2","0, 1"]},["\\"1–2 days\\"","\\"0–1 days\\""]);' } },
    { exercise: { task: { en: `Write the function \`isCurrency\`. Does this currency exist? \`Intl.supportedValuesOf('currency')\`.

- \`isCurrency('INR')\` → \`true\`
- \`isCurrency('TEA')\` → \`false\``, hi: `Function \`isCurrency\` likho. Kya ye currency hai? \`Intl.supportedValuesOf('currency')\`.

- \`isCurrency('INR')\` → \`true\`
- \`isCurrency('TEA')\` → \`false\`` }, starter: `function isCurrency(code) {
  
}`, solution: `function isCurrency(code) {
  return Intl.supportedValuesOf('currency').includes(code);
}`, test: `return jsx({"f":"isCurrency","args":["'INR'","'TEA'","'USD'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`isUnit\`. Can \`Intl\` write this unit (\`'liter'\`, \`'kilometer'\`)?

- \`isUnit('liter')\` → \`true\`
- \`isUnit('handful')\` → \`false\``, hi: `Function \`isUnit\` likho. Kya \`Intl\` ye unit likh sakta hai (\`'liter'\`, \`'kilometer'\`)?

- \`isUnit('liter')\` → \`true\`
- \`isUnit('handful')\` → \`false\`` }, starter: `function isUnit(unit) {
  
}`, solution: `function isUnit(unit) {
  return Intl.supportedValuesOf('unit').includes(unit);
}`, test: `return jsx({"f":"isUnit","args":["'liter'","'handful'","'celsius'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`dayOnly24\`. A time with 24 hours, without 24:00 at midnight: \`hourCycle: 'h23'\`, UTC, \`en-GB\`, two digits.

- \`dayOnly24('2026-01-01T00:05:00Z')\` → \`"00:05"\`
- \`dayOnly24('2026-01-01T18:30:00Z')\` → \`"18:30"\``, hi: `Function \`dayOnly24\` likho. 24 ghante wala time, midnight 24:00 nahi: \`hourCycle: 'h23'\`, UTC, \`en-GB\`, do digits.

- \`dayOnly24('2026-01-01T00:05:00Z')\` → \`"00:05"\`
- \`dayOnly24('2026-01-01T18:30:00Z')\` → \`"18:30"\`` }, starter: `function dayOnly24(text) {
  
}`, solution: `function dayOnly24(text) {
  return new Date(text).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: 'UTC',
  });
}`, test: `return jsx({"f":"dayOnly24","args":["'2026-01-01T00:05:00Z'","'2026-01-01T18:30:00Z'"]},["\\"00:05\\"","\\"18:30\\""]);` } },
    { exercise: { task: { en: `Write the function \`settingsOf\`. Which currency digits does a currency have? Yen 0, rupee 2, dinar 3: \`resolvedOptions().maximumFractionDigits\`.

- \`settingsOf('JPY')\` → \`0\`
- \`settingsOf('INR')\` → \`2\``, hi: `Function \`settingsOf\` likho. Currency ke kitne digits? Yen 0, rupee 2, dinar 3: \`resolvedOptions().maximumFractionDigits\`.

- \`settingsOf('JPY')\` → \`0\`
- \`settingsOf('INR')\` → \`2\`` }, starter: `function settingsOf(currency) {
  
}`, solution: `function settingsOf(currency) {
  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency,
  }).resolvedOptions().maximumFractionDigits;
}`, test: `return jsx({"f":"settingsOf","args":["'JPY'","'INR'","'KWD'"]},["0","2","3"]);` } },
  ],
};
