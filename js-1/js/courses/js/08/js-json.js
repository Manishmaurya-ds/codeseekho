export default {
  id: 'js-json',
  title: { en: 'JSON: objects as text', hi: 'JSON: objects text ki tarah' },
  blocks: [
    { en: `To send data over the internet or to store it, it must be text. The common language for this is **JSON**. It looks like JavaScript, but is stricter: keys and texts in **double** quotes, no comments, no comma at the end, no functions, no \`undefined\`.

- \`JSON.stringify(value)\` makes text. The third parameter makes it pretty: \`JSON.stringify(o, null, 2)\`.
- \`JSON.parse(text)\` makes values again. Broken text throws a **SyntaxError**: catch it.

What gets lost: \`undefined\` and functions vanish, \`NaN\` becomes null, a \`Date\` becomes text, Map and Set become \`{}\`.`, hi: `Internet par bhejne ya store karne ke liye data text hona chahiye. Iski common bhasha **JSON** hai. JavaScript jaisi, par strict: keys aur texts **double** quotes mein, comments nahi, ant mein comma nahi, functions nahi, \`undefined\` nahi.

- \`JSON.stringify(value)\` text banata hai. Teesra parameter sundar: \`JSON.stringify(o, null, 2)\`.
- \`JSON.parse(text)\` wapas values. Toota text **SyntaxError** deta hai: pakdo.

Kya kho jaata hai: \`undefined\` aur functions gayab, \`NaN\` null, \`Date\` text, Map aur Set \`{}\`.` },
    { en: `| You write | What it does |
|---|---|
| \`JSON.stringify(x)\` | value to text |
| \`JSON.stringify(x, null, 2)\` | text with line breaks |
| \`JSON.stringify(x, ['a'])\` | only these keys |
| \`JSON.stringify(x, fn)\` | a function decides for every value |
| \`JSON.parse(text)\` | text to value |
| \`JSON.parse(text, fn)\` | a function may change every value |
| \`toJSON()\` | a method that says what should be written |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`JSON.stringify(x)\` | value se text |
| \`JSON.stringify(x, null, 2)\` | line breaks wala text |
| \`JSON.stringify(x, ['a'])\` | sirf ye keys |
| \`JSON.stringify(x, fn)\` | har value ke liye function decide kare |
| \`JSON.parse(text)\` | text se value |
| \`JSON.parse(text, fn)\` | function har value badal sakta hai |
| \`toJSON()\` | method jo bataye kya likha jaaye |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `console.log(JSON.stringify({ a: 1, b: [true, null] }));
console.log(JSON.stringify({ a: 1 }, null, 2));
console.log(JSON.stringify({ a: 1, b: 2 }, ['a']));
console.log(
  JSON.stringify({ a: 1, b: 'x' }, (k, v) =>
    typeof v === 'number' ? v * 2 : v,
  ),
);
console.log(JSON.parse('{"a":[1,2]}').a[1]);
console.log(JSON.parse('{"a":"5"}', (k, v) => (v === '5' ? 5 : v)));
console.log(
  JSON.stringify({
    secret: 1,
    toJSON() {
      return 'hidden';
    },
  }),
);
console.log(JSON.stringify(new Date(0)));` },
    { quiz: [{ q: { en: 'Which one do you need? A function may change every value.', hi: 'Kaunsa chahiye? Function har value badal sakta hai.' }, options: ['`toJSON()`', '`JSON.stringify(x)`', '`JSON.stringify(x, null, 2)`', '`JSON.parse(text, fn)`'], answer: 3, why: { en: '`JSON.parse(text, fn)`: a function may change every value.', hi: '`JSON.parse(text, fn)`: function har value badal sakta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log(
  JSON.stringify({
    secret: 1,
    toJSON() {
      return 'hidden';
    },
  }),
);`, out: true, answer: '"hidden"', why: { en: '`toJSON()`: a method that says what should be written.', hi: '`toJSON()`: method jo bataye kya likha jaaye.' } }] },
    { exercise: { task: { en: `Write the function \`toText\`. The value as JSON text.

- \`toText({ a: 1 })\` → \`"{\\"a\\":1}"\`
- \`toText([1, 'x'])\` → \`"[1,\\"x\\"]"\``, hi: `Function \`toText\` likho. Value JSON text mein.

- \`toText({ a: 1 })\` → \`"{\\"a\\":1}"\`
- \`toText([1, 'x'])\` → \`"[1,\\"x\\"]"\`` }, starter: `function toText(value) {
  
}`, solution: `function toText(value) {
  return JSON.stringify(value);
}`, test: `return jsx({"f":"toText","args":["{ a: 1 }","[1, 'x']","null"]},["\\"{\\\\\\"a\\\\\\":1}\\"","\\"[1,\\\\\\"x\\\\\\"]\\"","\\"null\\""]);` } },
    { exercise: { task: { en: `Write the function \`safeParse\`. It parses a text; if it is broken, it gives \`fallback\`.

- \`safeParse('{"a":1}', null)\` → \`{ a: 1 }\`
- \`safeParse('oops', {})\` → \`{}\``, hi: `Function \`safeParse\` likho. Text parse kare; toota ho toh \`fallback\`.

- \`safeParse('{"a":1}', null)\` → \`{ a: 1 }\`
- \`safeParse('oops', {})\` → \`{}\`` }, starter: `function safeParse(text, fallback) {
  
}`, solution: `function safeParse(text, fallback) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}`, test: `return jsx({"f":"safeParse","args":["'{\\"a\\":1}', null","'oops', {}","'', 0"]},["{ a: 1 }","{}","0"]);` } },
    { exercise: { task: { en: `Write the function \`jsonCopy\`. A complete copy with JSON.

- \`jsonCopy({ a: [1, { b: 2 }] })\` → \`{ a: [1, { b: 2 }] }\`
- \`jsonCopy([])\` → \`[]\``, hi: `Function \`jsonCopy\` likho. JSON se poori copy.

- \`jsonCopy({ a: [1, { b: 2 }] })\` → \`{ a: [1, { b: 2 }] }\`
- \`jsonCopy([])\` → \`[]\`` }, starter: `function jsonCopy(x) {
  
}`, solution: `function jsonCopy(x) {
  return JSON.parse(JSON.stringify(x));
}`, test: 'return jsx({"f":"jsonCopy","args":["{ a: [1, { b: 2 }] }","[]"]},["{ a: [1, { b: 2 }] }","[]"]);' } },
    { exercise: { task: { en: `Write the function \`totalFromJson\`. A JSON text with a list of \`{ price }\`: the sum of the prices.

- \`totalFromJson('[{"price":5},{"price":7}]')\` → \`12\`
- \`totalFromJson('[]')\` → \`0\``, hi: `Function \`totalFromJson\` likho. \`{ price }\` ki list wala JSON text: prices ka jod.

- \`totalFromJson('[{"price":5},{"price":7}]')\` → \`12\`
- \`totalFromJson('[]')\` → \`0\`` }, starter: `function totalFromJson(text) {
  
}`, solution: `function totalFromJson(text) {
  return JSON.parse(text).reduce((s, x) => s + x.price, 0);
}`, test: `return jsx({"f":"totalFromJson","args":["'[{\\"price\\":5},{\\"price\\":7}]'","'[]'"]},["12","0"]);` } },
    { exercise: { task: { en: `Write the function \`withoutSecrets\`. JSON text without the property \`password\`, on every level.

- \`withoutSecrets({ name: 'A', password: 'x' })\` → \`"{\\"name\\":\\"A\\"}"\`
- \`withoutSecrets({ user: { password: 1, id: 2 } })\` → \`"{\\"user\\":{\\"id\\":2}}"\``, hi: `Function \`withoutSecrets\` likho. \`password\` ke bina JSON text, har level par.

- \`withoutSecrets({ name: 'A', password: 'x' })\` → \`"{\\"name\\":\\"A\\"}"\`
- \`withoutSecrets({ user: { password: 1, id: 2 } })\` → \`"{\\"user\\":{\\"id\\":2}}"\`` }, starter: `function withoutSecrets(o) {
  
}`, solution: `function withoutSecrets(o) {
  return JSON.stringify(o, (k, v) => (k === 'password' ? undefined : v));
}`, test: `return jsx({"f":"withoutSecrets","args":["{ name: 'A', password: 'x' }","{ user: { password: 1, id: 2 } }"]},["\\"{\\\\\\"name\\\\\\":\\\\\\"A\\\\\\"}\\"","\\"{\\\\\\"user\\\\\\":{\\\\\\"id\\\\\\":2}}\\""]);` } },
    { exercise: { task: { en: `Write the function \`prettyJson\`. JSON with 2 spaces per level.

- \`prettyJson({ a: 1 })\` → \`"{\\n  \\"a\\": 1\\n}"\`
- \`prettyJson([])\` → \`"[]"\``, hi: `Function \`prettyJson\` likho. Har level 2 space wala JSON.

- \`prettyJson({ a: 1 })\` → \`"{\\n  \\"a\\": 1\\n}"\`
- \`prettyJson([])\` → \`"[]"\`` }, starter: `function prettyJson(o) {
  
}`, solution: `function prettyJson(o) {
  return JSON.stringify(o, null, 2);
}`, test: 'return jsx({"f":"prettyJson","args":["{ a: 1 }","[]"]},["\\"{\\\\n  \\\\\\"a\\\\\\": 1\\\\n}\\"","\\"[]\\""]);' } },
    { exercise: { task: { en: `Write the function \`reviveDates\`. It parses JSON and turns texts like \`'2026-01-15T00:00:00.000Z'\` into Date objects.

- \`reviveDates('{"d":"2026-01-15T00:00:00.000Z","n":1}')\` → \`{ d: Date(2026-01-15T00:00:00.000Z), n: 1 }\`
- \`reviveDates('["x"]')\` → \`["x"]\``, hi: `Function \`reviveDates\` likho. JSON parse kare aur \`'2026-01-15T00:00:00.000Z'\` jaise texts Date objects banaye.

- \`reviveDates('{"d":"2026-01-15T00:00:00.000Z","n":1}')\` → \`{ d: Date(2026-01-15T00:00:00.000Z), n: 1 }\`
- \`reviveDates('["x"]')\` → \`["x"]\`` }, starter: `function reviveDates(text) {
  
}`, solution: `function reviveDates(text) {
  return JSON.parse(text, (k, v) =>
    typeof v === 'string' && /^\\d{4}-\\d\\d-\\d\\dT[\\d:.]+Z$/.test(v)
      ? new Date(v)
      : v,
  );
}`, test: `return jsx({"f":"reviveDates","args":["'{\\"d\\":\\"2026-01-15T00:00:00.000Z\\",\\"n\\":1}'","'[\\"x\\"]'"]},["{ d: Date(2026-01-15T00:00:00.000Z), n: 1 }","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`isJson\`. Is the text valid JSON?

- \`isJson('{"a":1}')\` → \`true\`
- \`isJson("{a:1}")\` → \`false\``, hi: `Function \`isJson\` likho. Kya text sahi JSON hai?

- \`isJson('{"a":1}')\` → \`true\`
- \`isJson("{a:1}")\` → \`false\`` }, starter: `function isJson(text) {
  
}`, solution: `function isJson(text) {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}`, test: `return jsx({"f":"isJson","args":["'{\\"a\\":1}'","\\"{a:1}\\"","'\\"x\\"'","'[1,]'"]},["true","false","true","false"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`jsonLength\`: gives the length of the JSON text of a value.

- \`jsonLength([1, 2])\` → \`5\`
- \`jsonLength({ a: 1 })\` → \`7\``, hi: `**Galti dhoondho.** \`jsonLength\`: value ke JSON text ki length.

- \`jsonLength([1, 2])\` → \`5\`
- \`jsonLength({ a: 1 })\` → \`7\`` }, starter: `function jsonLength(value) {
  return JSON.parse(value).length;
}`, solution: `function jsonLength(value) {
  return JSON.stringify(value).length;
}`, test: 'return jsx({"f":"jsonLength","args":["[1, 2]","{ a: 1 }"]},["5","7"]);' } },
    { quiz: [{ q: { en: `What is wrong with \`{'a': 1,}\` as JSON?`, hi: `JSON ki tarah \`{'a': 1,}\` mein kya galat?` }, options: [{ en: 'Single quotes and the comma at the end', hi: 'Single quotes aur ant ka comma' }, { en: 'The number needs quotes', hi: 'Number ko quotes chahiye' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 0, why: { en: 'In JavaScript both are fine, in JSON not.', hi: 'JavaScript mein dono theek, JSON mein nahi.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(JSON.stringify({ a: undefined, b: () => 1, c: NaN, d: 0 }));', out: true, answer: '{"c":null,"d":0}', why: { en: 'undefined and functions disappear, NaN becomes null.', hi: 'undefined aur functions gayab, NaN null.' } }] },
  ],
};
