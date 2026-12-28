export default {
  id: 'js-rare-intl2',
  title: { en: 'Intl: pieces and language profiles', hi: 'Intl: tukde aur language profiles' },
  blocks: [
    { exercise: { task: { en: `Write the function \`priceMarkup\`. \`formatToParts\` gives the pieces of a formatted number. Make \`<b>\` around the whole-number part of a price in rupees (\`en-IN\`): \`₹<b>1,234</b>.50\`.

- \`priceMarkup(1234.5)\` → \`"₹<b>1,234</b>.50"\`
- \`priceMarkup(7)\` → \`"₹<b>7</b>.00"\``, hi: `Function \`priceMarkup\` likho. \`formatToParts\` format kiye number ke tukde deta hai. Rupees (\`en-IN\`) price ke poore hisse par \`<b>\`: \`₹<b>1,234</b>.50\`.

- \`priceMarkup(1234.5)\` → \`"₹<b>1,234</b>.50"\`
- \`priceMarkup(7)\` → \`"₹<b>7</b>.00"\`` }, starter: `function priceMarkup(x) {
  
}`, solution: `function priceMarkup(x) {
  const parts = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).formatToParts(x);
  const whole = parts
    .filter((p) => p.type === 'integer' || p.type === 'group')
    .map((p) => p.value)
    .join('');
  const before = parts
    .filter((p) => p.type === 'currency')
    .map((p) => p.value)
    .join('');
  const after = parts
    .filter((p) => p.type === 'decimal' || p.type === 'fraction')
    .map((p) => p.value)
    .join('');
  return \`\${before}<b>\${whole}</b>\${after}\`;
}`, test: 'return jsx({"f":"priceMarkup","args":["1234.5","7"]},["\\"₹<b>1,234</b>.50\\"","\\"₹<b>7</b>.00\\""]);' } },
    { exercise: { task: { en: `Write the function \`decimalSign\`. Which sign separates the decimals in a language, \`.\` or \`,\`?

- \`decimalSign('en-IN')\` → \`"."\`
- \`decimalSign('de-DE')\` → \`","\``, hi: `Function \`decimalSign\` likho. Kisi language mein decimal ka sign kaunsa, \`.\` ya \`,\`?

- \`decimalSign('en-IN')\` → \`"."\`
- \`decimalSign('de-DE')\` → \`","\`` }, starter: `function decimalSign(tag) {
  
}`, solution: `function decimalSign(tag) {
  return new Intl.NumberFormat(tag)
    .formatToParts(1.5)
    .find((p) => p.type === 'decimal').value;
}`, test: `return jsx({"f":"decimalSign","args":["'en-IN'","'de-DE'"]},["\\".\\"","\\",\\""]);` } },
    { exercise: { task: { en: `Write the function \`sharedRange\`. \`formatRangeToParts\` tells for each piece whether it belongs to the start, the end or both (\`source\`). For two numbers: the texts of the start and the end.

- \`sharedRange(1000, 2500)\` → \`["1,000", "2,500"]\`
- \`sharedRange(3, 5)\` → \`["3", "5"]\``, hi: `Function \`sharedRange\` likho. \`formatRangeToParts\` har tukde ke liye batata hai start, end ya dono (\`source\`). Do numbers ke liye start aur end ke texts.

- \`sharedRange(1000, 2500)\` → \`["1,000", "2,500"]\`
- \`sharedRange(3, 5)\` → \`["3", "5"]\`` }, starter: `function sharedRange(a, b) {
  
}`, solution: `function sharedRange(a, b) {
  const parts = new Intl.NumberFormat('en-US').formatRangeToParts(a, b);
  const of = (source) =>
    parts
      .filter((p) => p.source === source)
      .map((p) => p.value)
      .join('');
  return [of('startRange'), of('endRange')];
}`, test: 'return jsx({"f":"sharedRange","args":["1000, 2500","3, 5"]},["[\\"1,000\\", \\"2,500\\"]","[\\"3\\", \\"5\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`localeWishes\`. Wishes can hang on a tag: \`hi-IN-u-ca-indian-nu-deva-hc-h12\`. Read \`calendar\`, \`numberingSystem\`, \`hourCycle\` with \`Intl.Locale\` (missing: null).

- \`localeWishes('hi-IN-u-ca-indian-nu-deva-hc-h12')\` → \`["indian", "deva", "h12"]\`
- \`localeWishes('en')\` → \`[null, null, null]\``, hi: `Function \`localeWishes\` likho. Tag par ichchhaayein latak sakti hain: \`hi-IN-u-ca-indian-nu-deva-hc-h12\`. \`Intl.Locale\` se \`calendar\`, \`numberingSystem\`, \`hourCycle\` padho (nahi: null).

- \`localeWishes('hi-IN-u-ca-indian-nu-deva-hc-h12')\` → \`["indian", "deva", "h12"]\`
- \`localeWishes('en')\` → \`[null, null, null]\`` }, starter: `function localeWishes(tag) {
  
}`, solution: `function localeWishes(tag) {
  const l = new Intl.Locale(tag);
  return [
    l.calendar ?? null,
    l.numberingSystem ?? null,
    l.hourCycle ?? null,
  ];
}`, test: `return jsx({"f":"localeWishes","args":["'hi-IN-u-ca-indian-nu-deva-hc-h12'","'en'"]},["[\\"indian\\", \\"deva\\", \\"h12\\"]","[null, null, null]"]);` } },
    { exercise: { task: { en: `Write the function \`sortWishes\`. The wishes for sorting: \`collation\`, \`numeric\`, \`caseFirst\` of a tag such as \`de-u-co-phonebk-kn-kf-upper\`.

- \`sortWishes('de-u-co-phonebk-kn-kf-upper')\` → \`["phonebk", true, "upper"]\`
- \`sortWishes('en-u-kn-false')\` → \`[null, false, null]\``, hi: `Function \`sortWishes\` likho. Sorting ki ichchhaayein: \`de-u-co-phonebk-kn-kf-upper\` jaise tag ka \`collation\`, \`numeric\`, \`caseFirst\`.

- \`sortWishes('de-u-co-phonebk-kn-kf-upper')\` → \`["phonebk", true, "upper"]\`
- \`sortWishes('en-u-kn-false')\` → \`[null, false, null]\`` }, starter: `function sortWishes(tag) {
  
}`, solution: `function sortWishes(tag) {
  const l = new Intl.Locale(tag);
  return [l.collation ?? null, l.numeric, l.caseFirst ?? null];
}`, test: `return jsx({"f":"sortWishes","args":["'de-u-co-phonebk-kn-kf-upper'","'en-u-kn-false'"]},["[\\"phonebk\\", true, \\"upper\\"]","[null, false, null]"]);` } },
    { exercise: { task: { en: `Write the function \`scriptOf\`. In which script is a language written? (\`maximize().script\`)

- \`scriptOf('hi')\` → \`"Deva"\`
- \`scriptOf('ta')\` → \`"Taml"\``, hi: `Function \`scriptOf\` likho. Language kis script mein likhi jaati hai? (\`maximize().script\`)

- \`scriptOf('hi')\` → \`"Deva"\`
- \`scriptOf('ta')\` → \`"Taml"\`` }, starter: `function scriptOf(tag) {
  
}`, solution: `function scriptOf(tag) {
  return new Intl.Locale(tag).maximize().script;
}`, test: `return jsx({"f":"scriptOf","args":["'hi'","'ta'","'en'"]},["\\"Deva\\"","\\"Taml\\"","\\"Latn\\""]);` } },
    { exercise: { task: { en: `Write the function \`weekStart\`. On which day does the week begin (1 Monday … 7 Sunday)? \`getWeekInfo().firstDay\`; a wish in the tag (\`-u-fw-mon\`, property \`firstDayOfWeek\`) counts more.

- \`weekStart('en-US')\` → \`7\`
- \`weekStart('de-DE')\` → \`1\``, hi: `Function \`weekStart\` likho. Hafta kis din shuru (1 Monday … 7 Sunday)? \`getWeekInfo().firstDay\`; tag mein ichchha (\`-u-fw-mon\`, property \`firstDayOfWeek\`) ho toh wahi.

- \`weekStart('en-US')\` → \`7\`
- \`weekStart('de-DE')\` → \`1\`` }, starter: `function weekStart(tag) {
  
}`, solution: `function weekStart(tag) {
  const locale = new Intl.Locale(tag);
  const wish = { mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6, sun: 7 }[
    locale.firstDayOfWeek
  ];
  return wish ?? locale.getWeekInfo().firstDay;
}`, test: `return jsx({"f":"weekStart","args":["'en-US'","'de-DE'","'en-US-u-fw-mon'"]},["7","1","1"]);` } },
    { exercise: { task: { en: `Write the function \`localeProfile\`. First choice of a country: \`[getCalendars()[0], getNumberingSystems()[0], more than one time zone? (getTimeZones)]\`.

- \`localeProfile('en-IN')\` → \`["gregory", "latn", false]\`
- \`localeProfile('th-TH')\` → \`["buddhist", "latn", false]\``, hi: `Function \`localeProfile\` likho. Desh ki pehli pasand: \`[getCalendars()[0], getNumberingSystems()[0], ek se zyada time zone? (getTimeZones)]\`.

- \`localeProfile('en-IN')\` → \`["gregory", "latn", false]\`
- \`localeProfile('th-TH')\` → \`["buddhist", "latn", false]\`` }, starter: `function localeProfile(tag) {
  
}`, solution: `function localeProfile(tag) {
  const l = new Intl.Locale(tag);
  return [
    l.getCalendars()[0],
    l.getNumberingSystems()[0],
    l.getTimeZones().length > 1,
  ];
}`, test: `return jsx({"f":"localeProfile","args":["'en-IN'","'th-TH'","'en-US'"]},["[\\"gregory\\", \\"latn\\", false]","[\\"buddhist\\", \\"latn\\", false]","[\\"gregory\\", \\"latn\\", true]"]);` } },
    { exercise: { task: { en: `Write the function \`is24Hours\`. Does a country use the 24-hour clock? \`getHourCycles()[0]\` begins with \`h2\`.

- \`is24Hours('de-DE')\` → \`true\`
- \`is24Hours('en-US')\` → \`false\``, hi: `Function \`is24Hours\` likho. Kya desh 24 ghante wali ghadi use karta hai? \`getHourCycles()[0]\` \`h2\` se shuru.

- \`is24Hours('de-DE')\` → \`true\`
- \`is24Hours('en-US')\` → \`false\`` }, starter: `function is24Hours(tag) {
  
}`, solution: `function is24Hours(tag) {
  return new Intl.Locale(tag).getHourCycles()[0].startsWith('h2');
}`, test: `return jsx({"f":"is24Hours","args":["'de-DE'","'en-US'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`sortKinds\`. Does a language know a special way of sorting, for example like a phone book (\`'phonebk'\`)? \`getCollations()\`

- \`sortKinds('de', 'phonebk')\` → \`true\`
- \`sortKinds('en-IN', 'phonebk')\` → \`false\``, hi: `Function \`sortKinds\` likho. Kya language sort ka special tareeka jaanti hai, jaise phone book (\`'phonebk'\`)? \`getCollations()\`

- \`sortKinds('de', 'phonebk')\` → \`true\`
- \`sortKinds('en-IN', 'phonebk')\` → \`false\`` }, starter: `function sortKinds(tag, kind) {
  
}`, solution: `function sortKinds(tag, kind) {
  return new Intl.Locale(tag).getCollations().includes(kind);
}`, test: `return jsx({"f":"sortKinds","args":["'de', 'phonebk'","'en-IN', 'phonebk'"]},["true","false"]);` } },
  ],
};
