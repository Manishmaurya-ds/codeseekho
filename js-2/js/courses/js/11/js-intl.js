export default {
  id: 'js-intl',
  title: { en: 'Intl: the language box of the browser', hi: 'Intl: browser ka language box' },
  blocks: [
    { en: '`Intl` holds the rules of hundreds of languages: numbers, dates, sorting, plural, lists, relative times. All of it is built in, no library needed.', hi: '`Intl` mein saikdon languages ke niyam: numbers, dates, sorting, plural, lists, relative time. Sab built-in, library nahi chahiye.' },
    { en: `| You write | What it does |
|---|---|
| \`new Intl.NumberFormat(lang, o).format(n)\` | numbers, money, units |
| \`new Intl.DateTimeFormat(lang, o).format(d)\` | dates and times |
| \`new Intl.RelativeTimeFormat(lang, o).format(n, unit)\` | "yesterday", "in 3 days" |
| \`new Intl.ListFormat(lang, o).format(list)\` | "a, b, and c" |
| \`new Intl.PluralRules(lang, o).select(n)\` | which plural form? one, other, few … |
| \`new Intl.Collator(lang, o).compare\` | a fast compare function for sorting |
| \`new Intl.DisplayNames(lang, o).of(code)\` | names of countries, languages, currencies |
| \`new Intl.Segmenter(lang, o).segment(text)\` | cuts a text into real words, sentences or signs |
| \`new Intl.DurationFormat(lang, o).format(o)\` | "1 hr, 5 min" |
| \`new Intl.Locale(tag)\` | takes a language tag apart |
| \`Intl.supportedValuesOf(kind), Intl.getCanonicalLocales(tag)\` | what is known: time zones, currencies …; the right spelling of a tag |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`new Intl.NumberFormat(lang, o).format(n)\` | numbers, paisa, units |
| \`new Intl.DateTimeFormat(lang, o).format(d)\` | dates aur time |
| \`new Intl.RelativeTimeFormat(lang, o).format(n, unit)\` | "yesterday", "in 3 days" |
| \`new Intl.ListFormat(lang, o).format(list)\` | "a, b, and c" |
| \`new Intl.PluralRules(lang, o).select(n)\` | kaunsa plural? one, other, few … |
| \`new Intl.Collator(lang, o).compare\` | sorting ke liye tez compare function |
| \`new Intl.DisplayNames(lang, o).of(code)\` | deshon, languages, currencies ke naam |
| \`new Intl.Segmenter(lang, o).segment(text)\` | text ko asli words, sentences ya signs mein kaate |
| \`new Intl.DurationFormat(lang, o).format(o)\` | "1 hr, 5 min" |
| \`new Intl.Locale(tag)\` | language tag kholta hai |
| \`Intl.supportedValuesOf(kind), Intl.getCanonicalLocales(tag)\` | kya pata hai: time zones, currencies …; tag ki sahi spelling |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `console.log(new Intl.NumberFormat('en-IN').format(1234567));
console.log(
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC' }).format(0),
);
console.log(
  new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(-1, 'day'),
);
console.log(new Intl.RelativeTimeFormat('en').format(3, 'week'));
console.log(
  new Intl.ListFormat('en', { type: 'conjunction' }).format([
    'tea',
    'milk',
    'bread',
  ]),
);
console.log(new Intl.PluralRules('en').select(1));
console.log(new Intl.PluralRules('en', { type: 'ordinal' }).select(2));
console.log(['b', 'ä', 'a'].sort(new Intl.Collator('de').compare));
console.log(new Intl.DisplayNames('en', { type: 'region' }).of('IN'));
console.log(new Intl.DisplayNames('en', { type: 'currency' }).of('INR'));
console.log(
  [...new Intl.Segmenter('en', { granularity: 'word' }).segment('Hi you')]
    .length,
);
console.log(new Intl.DurationFormat('en').format({ hours: 1, minutes: 5 }));
console.log(new Intl.Locale('hi-IN').region);
console.log(Intl.supportedValuesOf('currency').includes('INR'));
console.log(Intl.getCanonicalLocales('EN-in'));` },
    { quiz: [{ q: { en: 'Which one do you need? Takes a language tag apart.', hi: 'Kaunsa chahiye? Language tag kholta hai.' }, options: ['`new Intl.DateTimeFormat(lang, o).format(d)`', '`new Intl.Locale(tag)`', '`Intl.supportedValuesOf(kind), Intl.getCanonicalLocales(tag)`', '`new Intl.NumberFormat(lang, o).format(n)`'], answer: 1, why: { en: '`new Intl.Locale(tag)`: takes a language tag apart.', hi: '`new Intl.Locale(tag)`: language tag kholta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(
  [...new Intl.Segmenter('en', { granularity: 'word' }).segment('Hi you')]
    .length,
);`, out: true, answer: '3', why: { en: '`new Intl.Segmenter(lang, o).segment(text)`: cuts a text into real words, sentences or signs.', hi: '`new Intl.Segmenter(lang, o).segment(text)`: text ko asli words, sentences ya signs mein kaate.' } }] },
    { exercise: { task: { en: `Write the function \`listWithOr\`. \`['tea', 'milk', 'juice']\` as \`'tea, milk, or juice'\` with ListFormat (\`type: 'disjunction'\`).

- \`listWithOr(['tea', 'milk', 'juice'])\` → \`"tea, milk, or juice"\`
- \`listWithOr(['a', 'b'])\` → \`"a or b"\``, hi: `Function \`listWithOr\` likho. \`['tea', 'milk', 'juice']\` se \`'tea, milk, or juice'\`, ListFormat (\`type: 'disjunction'\`).

- \`listWithOr(['tea', 'milk', 'juice'])\` → \`"tea, milk, or juice"\`
- \`listWithOr(['a', 'b'])\` → \`"a or b"\`` }, starter: `function listWithOr(list) {
  
}`, solution: `function listWithOr(list) {
  return new Intl.ListFormat('en', { type: 'disjunction' }).format(list);
}`, test: `return jsx({"f":"listWithOr","args":["['tea', 'milk', 'juice']","['a', 'b']","['x']"]},["\\"tea, milk, or juice\\"","\\"a or b\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`relativeDay\`. -1 gives \`'yesterday'\`, 0 \`'today'\`, 1 \`'tomorrow'\`, 5 \`'in 5 days'\`.

- \`relativeDay(-1)\` → \`"yesterday"\`
- \`relativeDay(0)\` → \`"today"\``, hi: `Function \`relativeDay\` likho. -1 \`'yesterday'\`, 0 \`'today'\`, 1 \`'tomorrow'\`, 5 \`'in 5 days'\`.

- \`relativeDay(-1)\` → \`"yesterday"\`
- \`relativeDay(0)\` → \`"today"\`` }, starter: `function relativeDay(n) {
  
}`, solution: `function relativeDay(n) {
  return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(
    n,
    'day',
  );
}`, test: 'return jsx({"f":"relativeDay","args":["-1","0","1","5","-30"]},["\\"yesterday\\"","\\"today\\"","\\"tomorrow\\"","\\"in 5 days\\"","\\"30 days ago\\""]);' } },
    { exercise: { task: { en: `Write the function \`ordinalIntl\`. \`'1st'\`, \`'2nd'\`, \`'3rd'\`, \`'4th'\` with PluralRules (\`type: 'ordinal'\`).

- \`ordinalIntl(1)\` → \`"1st"\`
- \`ordinalIntl(22)\` → \`"22nd"\``, hi: `Function \`ordinalIntl\` likho. \`'1st'\`, \`'2nd'\`, \`'3rd'\`, \`'4th'\` PluralRules (\`type: 'ordinal'\`) se.

- \`ordinalIntl(1)\` → \`"1st"\`
- \`ordinalIntl(22)\` → \`"22nd"\`` }, starter: `function ordinalIntl(n) {
  
}`, solution: `function ordinalIntl(n) {
  return (
    n +
    { one: 'st', two: 'nd', few: 'rd', other: 'th' }[
      new Intl.PluralRules('en', { type: 'ordinal' }).select(n)
    ]
  );
}`, test: 'return jsx({"f":"ordinalIntl","args":["1","22","13","103"]},["\\"1st\\"","\\"22nd\\"","\\"13th\\"","\\"103rd\\""]);' } },
    { exercise: { task: { en: `Write the function \`countryName\`. The name of a country code in a language.

- \`countryName('IN', 'en')\` → \`"India"\`
- \`countryName('DE', 'en')\` → \`"Germany"\``, hi: `Function \`countryName\` likho. Country code ka naam ek language mein.

- \`countryName('IN', 'en')\` → \`"India"\`
- \`countryName('DE', 'en')\` → \`"Germany"\`` }, starter: `function countryName(code, language) {
  
}`, solution: `function countryName(code, language) {
  return new Intl.DisplayNames(language, { type: 'region' }).of(code);
}`, test: `return jsx({"f":"countryName","args":["'IN', 'en'","'DE', 'en'","'DE', 'de'"]},["\\"India\\"","\\"Germany\\"","\\"Deutschland\\""]);` } },
    { exercise: { task: { en: `Write the function \`flagOf\`. The flag emoji of a country code: each letter becomes the sign \`0x1F1E6 + position\`.

- \`flagOf('IN')\` → \`"🇮🇳"\`
- \`flagOf('JP')\` → \`"🇯🇵"\``, hi: `Function \`flagOf\` likho. Country code ka flag emoji: har akshar sign \`0x1F1E6 + position\` bane.

- \`flagOf('IN')\` → \`"🇮🇳"\`
- \`flagOf('JP')\` → \`"🇯🇵"\`` }, starter: `function flagOf(code) {
  
}`, solution: `function flagOf(code) {
  return [...code]
    .map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65))
    .join('');
}`, test: `return jsx({"f":"flagOf","args":["'IN'","'JP'"]},["\\"🇮🇳\\"","\\"🇯🇵\\""]);` } },
    { exercise: { task: { en: `Write the function \`moneyIn\`. An amount in a currency for a language: \`(1500, 'INR', 'en-IN')\`.

- \`moneyIn(1500, 'INR', 'en-IN')\` → \`"₹1,500.00"\`
- \`moneyIn(9.5, 'USD', 'en-US')\` → \`"$9.50"\``, hi: `Function \`moneyIn\` likho. Ek language ke liye currency mein amount: \`(1500, 'INR', 'en-IN')\`.

- \`moneyIn(1500, 'INR', 'en-IN')\` → \`"₹1,500.00"\`
- \`moneyIn(9.5, 'USD', 'en-US')\` → \`"$9.50"\`` }, starter: `function moneyIn(n, currency, language) {
  
}`, solution: `function moneyIn(n, currency, language) {
  return new Intl.NumberFormat(language, {
    style: 'currency',
    currency,
  }).format(n);
}`, test: `return jsx({"f":"moneyIn","args":["1500, 'INR', 'en-IN'","9.5, 'USD', 'en-US'","5, 'JPY', 'en-US'"]},["\\"₹1,500.00\\"","\\"$9.50\\"","\\"¥5\\""]);` } },
    { exercise: { task: { en: `Write the function \`countRealWords\`. The number of real words (without signs) with Segmenter: \`isWordLike\`.

- \`countRealWords('Hello, you there!')\` → \`3\`
- \`countRealWords('')\` → \`0\``, hi: `Function \`countRealWords\` likho. Segmenter se asli words ki ginti (signs nahi): \`isWordLike\`.

- \`countRealWords('Hello, you there!')\` → \`3\`
- \`countRealWords('')\` → \`0\`` }, starter: `function countRealWords(text) {
  
}`, solution: `function countRealWords(text) {
  return [
    ...new Intl.Segmenter('en', { granularity: 'word' }).segment(text),
  ].filter((s) => s.isWordLike).length;
}`, test: `return jsx({"f":"countRealWords","args":["'Hello, you there!'","''","'one-two'"]},["3","0","2"]);` } },
  ],
};
