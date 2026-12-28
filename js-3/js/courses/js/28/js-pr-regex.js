export default {
  id: 'js-pr-regex',
  title: { en: 'Patterns and parsing', hi: 'Patterns aur parsing' },
  blocks: [
    { exercise: { task: { en: `Write the function \`isTime24\`. A valid time \`'00:00'\` to \`'23:59'\`?

- \`isTime24('23:59')\` → \`true\`
- \`isTime24('24:00')\` → \`false\``, hi: `Function \`isTime24\` likho. Valid time \`'00:00'\` se \`'23:59'\`?

- \`isTime24('23:59')\` → \`true\`
- \`isTime24('24:00')\` → \`false\`` }, starter: `function isTime24(t) {
  
}`, solution: `function isTime24(t) {
  return /^([01]\\d|2[0-3]):[0-5]\\d$/.test(t);
}`, test: `return jsx({"f":"isTime24","args":["'23:59'","'24:00'","'7:30'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isHashtag\`. A valid hashtag: \`#\`, then letters, digits, \`_\`, not only digits.

- \`isHashtag('#tea2')\` → \`true\`
- \`isHashtag('#123')\` → \`false\``, hi: `Function \`isHashtag\` likho. Valid hashtag: \`#\`, phir letters, digits, \`_\`, sirf digits nahi.

- \`isHashtag('#tea2')\` → \`true\`
- \`isHashtag('#123')\` → \`false\`` }, starter: `function isHashtag(t) {
  
}`, solution: `function isHashtag(t) {
  return /^#(?!\\d+$)\\w+$/.test(t);
}`, test: `return jsx({"f":"isHashtag","args":["'#tea2'","'#123'","'tea'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isPinCode\`. An Indian PIN code: six digits, not beginning with 0, a space after the third is allowed.

- \`isPinCode('411001')\` → \`true\`
- \`isPinCode('411 001')\` → \`true\``, hi: `Function \`isPinCode\` likho. Indian PIN code: chhe digits, 0 se shuru nahi, teesre ke baad space chalega.

- \`isPinCode('411001')\` → \`true\`
- \`isPinCode('411 001')\` → \`true\`` }, starter: `function isPinCode(t) {
  
}`, solution: `function isPinCode(t) {
  return /^[1-9]\\d{2} ?\\d{3}$/.test(t);
}`, test: `return jsx({"f":"isPinCode","args":["'411001'","'411 001'","'011001'","'41100'"]},["true","true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isIfsc\`. A bank code (IFSC): four big letters, a 0, six big letters or digits.

- \`isIfsc('SBIN0001234')\` → \`true\`
- \`isIfsc('SBIN1001234')\` → \`false\``, hi: `Function \`isIfsc\` likho. Bank code (IFSC): chaar bade letters, ek 0, chhe bade letters ya digits.

- \`isIfsc('SBIN0001234')\` → \`true\`
- \`isIfsc('SBIN1001234')\` → \`false\`` }, starter: `function isIfsc(t) {
  
}`, solution: `function isIfsc(t) {
  return /^[A-Z]{4}0[A-Z\\d]{6}$/.test(t);
}`, test: `return jsx({"f":"isIfsc","args":["'SBIN0001234'","'SBIN1001234'","'sbin0001234'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isRoman\`. A correct Roman number (I to MMMCMXCIX)?

- \`isRoman('XIV')\` → \`true\`
- \`isRoman('IIII')\` → \`false\``, hi: `Function \`isRoman\` likho. Sahi Roman number (I se MMMCMXCIX)?

- \`isRoman('XIV')\` → \`true\`
- \`isRoman('IIII')\` → \`false\`` }, starter: `function isRoman(t) {
  
}`, solution: `function isRoman(t) {
  return (
    t !== '' &&
    /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(t)
  );
}`, test: `return jsx({"f":"isRoman","args":["'XIV'","'IIII'","''","'MCMXC'"]},["true","false","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`numbersIn\`. All numbers of a text, also with minus and point, as numbers.

- \`numbersIn('From -5 to 3.75 and 12')\` → \`[-5, 3.75, 12]\`
- \`numbersIn('none')\` → \`[]\``, hi: `Function \`numbersIn\` likho. Text ke saare numbers, minus aur point ke saath bhi, numbers mein.

- \`numbersIn('From -5 to 3.75 and 12')\` → \`[-5, 3.75, 12]\`
- \`numbersIn('none')\` → \`[]\`` }, starter: `function numbersIn(t) {
  
}`, solution: `function numbersIn(t) {
  return (t.match(/-?\\d+(\\.\\d+)?/g) ?? []).map(Number);
}`, test: `return jsx({"f":"numbersIn","args":["'From -5 to 3.75 and 12'","'none'"]},["[-5, 3.75, 12]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`hashtagsIn\`. All hashtags without \`#\`, small, each once.

- \`hashtagsIn('I like #Tea and #coffee, #tea!')\` → \`["tea", "coffee"]\`
- \`hashtagsIn('')\` → \`[]\``, hi: `Function \`hashtagsIn\` likho. Saare hashtags bina \`#\`, chhote, har ek ek baar.

- \`hashtagsIn('I like #Tea and #coffee, #tea!')\` → \`["tea", "coffee"]\`
- \`hashtagsIn('')\` → \`[]\`` }, starter: `function hashtagsIn(t) {
  
}`, solution: `function hashtagsIn(t) {
  return [
    ...new Set([...t.matchAll(/#(\\w+)/g)].map((m) => m[1].toLowerCase())),
  ];
}`, test: `return jsx({"f":"hashtagsIn","args":["'I like #Tea and #coffee, #tea!'","''"]},["[\\"tea\\", \\"coffee\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`domainsIn\`. All host names of the links in a text.

- \`domainsIn('See https://a.in/x and http://www.b.org.')\` → \`["a.in", "www.b.org"]\`
- \`domainsIn('no')\` → \`[]\``, hi: `Function \`domainsIn\` likho. Text ke links ke saare host names.

- \`domainsIn('See https://a.in/x and http://www.b.org.')\` → \`["a.in", "www.b.org"]\`
- \`domainsIn('no')\` → \`[]\`` }, starter: `function domainsIn(t) {
  
}`, solution: `function domainsIn(t) {
  return [...t.matchAll(/https?:\\/\\/([\\w.-]*\\w)/g)].map((m) => m[1]);
}`, test: `return jsx({"f":"domainsIn","args":["'See https://a.in/x and http://www.b.org.'","'no'"]},["[\\"a.in\\", \\"www.b.org\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`swapDate\`. \`'31-12-2026'\` or \`'31/12/2026'\` anywhere in a text → \`'2026-12-31'\`.

- \`swapDate('on 31-12-2026 and 01/02/2027')\` → \`"on 2026-12-31 and 2027-02-01"\`
- \`swapDate('x')\` → \`"x"\``, hi: `Function \`swapDate\` likho. Text mein kahin bhi \`'31-12-2026'\` ya \`'31/12/2026'\` → \`'2026-12-31'\`.

- \`swapDate('on 31-12-2026 and 01/02/2027')\` → \`"on 2026-12-31 and 2027-02-01"\`
- \`swapDate('x')\` → \`"x"\`` }, starter: `function swapDate(t) {
  
}`, solution: `function swapDate(t) {
  return t.replace(/(\\d\\d)[-/](\\d\\d)[-/](\\d{4})/g, '$3-$2-$1');
}`, test: `return jsx({"f":"swapDate","args":["'on 31-12-2026 and 01/02/2027'","'x'"]},["\\"on 2026-12-31 and 2027-02-01\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`collapseDots\`. Three or more points become \`…\`, several \`!\` or \`?\` only one.

- \`collapseDots('Well... Really??? Yes!!')\` → \`"Well… Really? Yes!"\`
- \`collapseDots('ok.')\` → \`"ok."\``, hi: `Function \`collapseDots\` likho. Teen ya zyada dots \`…\`, kai \`!\` ya \`?\` sirf ek.

- \`collapseDots('Well... Really??? Yes!!')\` → \`"Well… Really? Yes!"\`
- \`collapseDots('ok.')\` → \`"ok."\`` }, starter: `function collapseDots(t) {
  
}`, solution: `function collapseDots(t) {
  return t.replace(/\\.{3,}/g, '…').replace(/([!?])\\1+/g, '$1');
}`, test: `return jsx({"f":"collapseDots","args":["'Well... Really??? Yes!!'","'ok.'"]},["\\"Well… Really? Yes!\\"","\\"ok.\\""]);` } },
    { exercise: { task: { en: `Write the function \`censorNumbers\`. Replace every digit of phone numbers (10 digits in a row) with \`x\`, except the last two.

- \`censorNumbers('Call 9876543210 now')\` → \`"Call xxxxxxxx10 now"\`
- \`censorNumbers('Room 12')\` → \`"Room 12"\``, hi: `Function \`censorNumbers\` likho. Phone numbers (10 digits lagataar) ke har digit ko \`x\`, aakhri do chhodkar.

- \`censorNumbers('Call 9876543210 now')\` → \`"Call xxxxxxxx10 now"\`
- \`censorNumbers('Room 12')\` → \`"Room 12"\`` }, starter: `function censorNumbers(t) {
  
}`, solution: `function censorNumbers(t) {
  return t.replace(/\\b\\d{8}(?=\\d{2}\\b)/g, 'x'.repeat(8));
}`, test: `return jsx({"f":"censorNumbers","args":["'Call 9876543210 now'","'Room 12'"]},["\\"Call xxxxxxxx10 now\\"","\\"Room 12\\""]);` } },
    { exercise: { task: { en: `Write the function \`camelToWords\`. \`'myFirstValue'\` → \`'My first value'\`.

- \`camelToWords('myFirstValue')\` → \`"My first value"\`
- \`camelToWords('x')\` → \`"X"\``, hi: `Function \`camelToWords\` likho. \`'myFirstValue'\` → \`'My first value'\`.

- \`camelToWords('myFirstValue')\` → \`"My first value"\`
- \`camelToWords('x')\` → \`"X"\`` }, starter: `function camelToWords(t) {
  
}`, solution: `function camelToWords(t) {
  const s = t.replace(/([A-Z])/g, ' $1').toLowerCase();
  return s[0].toUpperCase() + s.slice(1);
}`, test: `return jsx({"f":"camelToWords","args":["'myFirstValue'","'x'","'openUrl'"]},["\\"My first value\\"","\\"X\\"","\\"Open url\\""]);` } },
    { exercise: { task: { en: `Write the function \`parseKeyValues\`. \`'a=1; b = two ;c='\` → \`{ a: '1', b: 'two', c: '' }\`.

- \`parseKeyValues('a=1; b = two ;c=')\` → \`{ a: "1", b: "two", c: "" }\`
- \`parseKeyValues('')\` → \`{}\``, hi: `Function \`parseKeyValues\` likho. \`'a=1; b = two ;c='\` → \`{ a: '1', b: 'two', c: '' }\`.

- \`parseKeyValues('a=1; b = two ;c=')\` → \`{ a: "1", b: "two", c: "" }\`
- \`parseKeyValues('')\` → \`{}\`` }, starter: `function parseKeyValues(t) {
  
}`, solution: `function parseKeyValues(t) {
  return Object.fromEntries(
    t
      .split(';')
      .filter((p) => p.trim())
      .map((p) => p.split('=').map((x) => x.trim())),
  );
}`, test: `return jsx({"f":"parseKeyValues","args":["'a=1; b = two ;c='","''"]},["{ a: \\"1\\", b: \\"two\\", c: \\"\\" }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`parseIni\`. An INI file: \`[section]\` and \`key = value\` → nested object.

- \`parseIni('[db]\\nhost = local\\nport = 5\\n[ui]\\ntheme = dark')\` → \`{ db: { host: "local", port: "5" }, ui: { theme: "dark" } }\`
- \`parseIni('')\` → \`{}\``, hi: `Function \`parseIni\` likho. INI file: \`[section]\` aur \`key = value\` → nested object.

- \`parseIni('[db]\\nhost = local\\nport = 5\\n[ui]\\ntheme = dark')\` → \`{ db: { host: "local", port: "5" }, ui: { theme: "dark" } }\`
- \`parseIni('')\` → \`{}\`` }, starter: `function parseIni(t) {
  
}`, solution: `function parseIni(t) {
  const out = {};
  let now = out;
  for (const l of t.split('\\n')) {
    const s = l.match(/^\\[(.+)\\]$/);
    const kv = l.match(/^(.+?)\\s*=\\s*(.*)$/);
    if (s) now = out[s[1]] = {};
    else if (kv) now[kv[1]] = kv[2];
  }
  return out;
}`, test: `return jsx({"f":"parseIni","args":["'[db]\\\\nhost = local\\\\nport = 5\\\\n[ui]\\\\ntheme = dark'","''"]},["{ db: { host: \\"local\\", port: \\"5\\" }, ui: { theme: \\"dark\\" } }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`parseRange\`. \`'1-3,7,9-10'\` → \`[1, 2, 3, 7, 9, 10]\` (pages for printing).

- \`parseRange('1-3,7,9-10')\` → \`[1, 2, 3, 7, 9, 10]\`
- \`parseRange('5')\` → \`[5]\``, hi: `Function \`parseRange\` likho. \`'1-3,7,9-10'\` → \`[1, 2, 3, 7, 9, 10]\` (print ke pages).

- \`parseRange('1-3,7,9-10')\` → \`[1, 2, 3, 7, 9, 10]\`
- \`parseRange('5')\` → \`[5]\`` }, starter: `function parseRange(t) {
  
}`, solution: `function parseRange(t) {
  return t.split(',').flatMap((p) => {
    const [a, b = a] = p.split('-').map(Number);
    return Array.from({ length: b - a + 1 }, (_, i) => a + i);
  });
}`, test: `return jsx({"f":"parseRange","args":["'1-3,7,9-10'","'5'"]},["[1, 2, 3, 7, 9, 10]","[5]"]);` } },
    { exercise: { task: { en: `Write the function \`toRange\`. The opposite: \`[1, 2, 3, 7]\` → \`'1-3,7'\` (sorted input).

- \`toRange([1, 2, 3, 7, 9, 10])\` → \`"1-3,7,9-10"\`
- \`toRange([5])\` → \`"5"\``, hi: `Function \`toRange\` likho. Ulta: \`[1, 2, 3, 7]\` → \`'1-3,7'\` (sorted input).

- \`toRange([1, 2, 3, 7, 9, 10])\` → \`"1-3,7,9-10"\`
- \`toRange([5])\` → \`"5"\`` }, starter: `function toRange(list) {
  
}`, solution: `function toRange(list) {
  const parts = [];
  for (const n of list) {
    const last = parts.at(-1);
    if (last && last[1] === n - 1) last[1] = n;
    else parts.push([n, n]);
  }
  return parts.map(([a, b]) => (a === b ? \`\${a}\` : \`\${a}-\${b}\`)).join(',');
}`, test: 'return jsx({"f":"toRange","args":["[1, 2, 3, 7, 9, 10]","[5]","[]"]},["\\"1-3,7,9-10\\"","\\"5\\"","\\"\\""]);' } },
    { exercise: { task: { en: `Write the function \`parseHeader\`. The header of an HTTP answer: lines \`Name: value\` → object with small names.

- \`parseHeader('Content-Type: text/html\\nX-Id: 5: a')\` → \`{ "content-type": "text/html", "x-id": "5: a" }\`
- \`parseHeader('')\` → \`{}\``, hi: `Function \`parseHeader\` likho. HTTP jawab ka header: lines \`Name: value\` → chhote naamon wala object.

- \`parseHeader('Content-Type: text/html\\nX-Id: 5: a')\` → \`{ "content-type": "text/html", "x-id": "5: a" }\`
- \`parseHeader('')\` → \`{}\`` }, starter: `function parseHeader(t) {
  
}`, solution: `function parseHeader(t) {
  return Object.fromEntries(
    t
      .split('\\n')
      .filter(Boolean)
      .map((l) => {
        const i = l.indexOf(':');
        return [l.slice(0, i).toLowerCase(), l.slice(i + 1).trim()];
      }),
  );
}`, test: `return jsx({"f":"parseHeader","args":["'Content-Type: text/html\\\\nX-Id: 5: a'","''"]},["{ \\"content-type\\": \\"text/html\\", \\"x-id\\": \\"5: a\\" }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`parseDuration2\`. \`'1h 30m'\`, \`'45m'\`, \`'2h'\`, \`'90s'\` → seconds.

- \`parseDuration2('1h 30m')\` → \`5400\`
- \`parseDuration2('45m')\` → \`2700\``, hi: `Function \`parseDuration2\` likho. \`'1h 30m'\`, \`'45m'\`, \`'2h'\`, \`'90s'\` → seconds.

- \`parseDuration2('1h 30m')\` → \`5400\`
- \`parseDuration2('45m')\` → \`2700\`` }, starter: `function parseDuration2(t) {
  
}`, solution: `function parseDuration2(t) {
  return [...t.matchAll(/(\\d+)([hms])/g)].reduce(
    (s, [, n, u]) => s + n * { h: 3600, m: 60, s: 1 }[u],
    0,
  );
}`, test: `return jsx({"f":"parseDuration2","args":["'1h 30m'","'45m'","'1m 5s'"]},["5400","2700","65"]);` } },
    { exercise: { task: { en: `Write the function \`logStats\`. Log lines \`'2026-01-01 ERROR text'\`: how many of each level?

- \`logStats('2026-01-01 ERROR a\\n2026-01-01 INFO b\\n2026-01-02 ERROR c')\` → \`{ ERROR: 2, INFO: 1 }\`
- \`logStats('')\` → \`{}\``, hi: `Function \`logStats\` likho. Log lines \`'2026-01-01 ERROR text'\`: har level kitne?

- \`logStats('2026-01-01 ERROR a\\n2026-01-01 INFO b\\n2026-01-02 ERROR c')\` → \`{ ERROR: 2, INFO: 1 }\`
- \`logStats('')\` → \`{}\`` }, starter: `function logStats(t) {
  
}`, solution: `function logStats(t) {
  const out = {};
  for (const [, l] of t.matchAll(/^\\S+ ([A-Z]+) /gm))
    out[l] = (out[l] ?? 0) + 1;
  return out;
}`, test: `return jsx({"f":"logStats","args":["'2026-01-01 ERROR a\\\\n2026-01-01 INFO b\\\\n2026-01-02 ERROR c'","''"]},["{ ERROR: 2, INFO: 1 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`simpleMath\`. Calculate \`'3 + 4 * 2 - 1'\` with point before line (only \`+ - *\`, whole numbers), without \`eval\`.

- \`simpleMath('3 + 4 * 2 - 1')\` → \`10\`
- \`simpleMath('2*3*4')\` → \`24\``, hi: `Function \`simpleMath\` likho. \`'3 + 4 * 2 - 1'\` calculate karo, guna pehle (sirf \`+ - *\`, poore numbers), bina \`eval\`.

- \`simpleMath('3 + 4 * 2 - 1')\` → \`10\`
- \`simpleMath('2*3*4')\` → \`24\`` }, starter: `function simpleMath(t) {
  
}`, solution: `function simpleMath(t) {
  const s = t.replaceAll(' ', '');
  return s.match(/[+-]?[^+-]+/g).reduce((sum, p) => {
    const sign = p[0] === '-' ? -1 : 1;
    return (
      sum +
      sign *
        p
          .replace(/^[+-]/, '')
          .split('*')
          .reduce((a, b) => a * b, 1)
    );
  }, 0);
}`, test: `return jsx({"f":"simpleMath","args":["'3 + 4 * 2 - 1'","'2*3*4'","'10-2-3'"],"src":[["!/\\\\beval\\\\(|new Function/","Do it without eval","Bina eval ke karo"]]},["10","24","5"]);` } },
    { exercise: { task: { en: `Write the function \`calcBrackets\`. Now with brackets and \`/\`: a small parser (term → factor → number or bracket).

- \`calcBrackets('(1 + 2) * 3')\` → \`9\`
- \`calcBrackets('10 / (4 - 2) - 1')\` → \`4\``, hi: `Function \`calcBrackets\` likho. Ab brackets aur \`/\` bhi: chhota parser (term → factor → number ya bracket).

- \`calcBrackets('(1 + 2) * 3')\` → \`9\`
- \`calcBrackets('10 / (4 - 2) - 1')\` → \`4\`` }, starter: `function calcBrackets(t) {
  
}`, solution: `function calcBrackets(t) {
  const k = t.match(/\\d+(\\.\\d+)?|[-+*/()]/g);
  let i = 0;
  const atom = () => {
    if (k[i] === '(') {
      i++;
      const v = sum();
      i++;
      return v;
    }
    if (k[i] === '-') {
      i++;
      return -atom();
    }
    return Number(k[i++]);
  };
  const product = () => {
    let v = atom();
    while (k[i] === '*' || k[i] === '/')
      v = k[i++] === '*' ? v * atom() : v / atom();
    return v;
  };
  function sum() {
    let v = product();
    while (k[i] === '+' || k[i] === '-')
      v = k[i++] === '+' ? v + product() : v - product();
    return v;
  }
  return sum();
}`, test: `return jsx({"f":"calcBrackets","args":["'(1 + 2) * 3'","'10 / (4 - 2) - 1'","'2 * (3 + (4 - 1)) * 2'"],"src":[["!/\\\\beval\\\\(|new Function/","Do it without eval","Bina eval ke karo"]]},["9","4","24"]);` } },
    { exercise: { task: { en: `Write the function \`globMatch\`. File patterns: \`*\` stands for any signs except \`/\`, \`?\` for one. Does the name fit?

- \`globMatch('*.js', 'app.js')\` → \`true\`
- \`globMatch('*.js', 'src/app.js')\` → \`false\``, hi: `Function \`globMatch\` likho. File patterns: \`*\` = \`/\` ke alawa kuch bhi, \`?\` = ek. Naam fit hai?

- \`globMatch('*.js', 'app.js')\` → \`true\`
- \`globMatch('*.js', 'src/app.js')\` → \`false\`` }, starter: `function globMatch(pattern, name) {
  
}`, solution: `function globMatch(pattern, name) {
  return new RegExp(
    \`^\${pattern
      .replace(/[.+^\${}()|[\\]\\\\]/g, '\\\\$&')
      .replaceAll('*', '[^/]*')
      .replaceAll('?', '[^/]')}$\`,
  ).test(name);
}`, test: `return jsx({"f":"globMatch","args":["'*.js', 'app.js'","'*.js', 'src/app.js'","'a?c.*', 'abc.txt'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`tinyTemplate\`. \`'{{#each items}}- {{name}}\\n{{/each}}'\`: repeat the inside for each entry and fill in the fields.

- \`tinyTemplate('{{#each items}}- {{name}}\\n{{/each}}end', { items: [{ name: 'A' }, { name: 'B' }] })\` → \`"- A\\n- B\\nend"\`
- \`tinyTemplate('x {{#each l}}{{n}}{{/each}}', { l: [] })\` → \`"x "\``, hi: `Function \`tinyTemplate\` likho. \`'{{#each items}}- {{name}}\\n{{/each}}'\`: andar ka har entry ke liye dohrao, fields bharo.

- \`tinyTemplate('{{#each items}}- {{name}}\\n{{/each}}end', { items: [{ name: 'A' }, { name: 'B' }] })\` → \`"- A\\n- B\\nend"\`
- \`tinyTemplate('x {{#each l}}{{n}}{{/each}}', { l: [] })\` → \`"x "\`` }, starter: `function tinyTemplate(t, data) {
  
}`, solution: `function tinyTemplate(t, data) {
  return t.replace(
    /\\{\\{#each (\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/each\\}\\}/g,
    (_, key, inner) =>
      data[key]
        .map((item) => inner.replace(/\\{\\{(\\w+)\\}\\}/g, (__, f) => item[f]))
        .join(''),
  );
}`, test: `return jsx({"f":"tinyTemplate","args":["'{{#each items}}- {{name}}\\\\n{{/each}}end', { items: [{ name: 'A' }, { name: 'B' }] }","'x {{#each l}}{{n}}{{/each}}', { l: [] }"]},["\\"- A\\\\n- B\\\\nend\\"","\\"x \\""]);` } },
  ],
};
