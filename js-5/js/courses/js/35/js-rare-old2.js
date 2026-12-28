export default {
  id: 'js-rare-old2',
  title: { en: 'The museum: every old command, and what stands in its place', hi: 'Museum: har purana command, aur uski jagah kya' },
  blocks: [
    { en: `These commands still work, because the web never breaks old pages. Know them, replace them, never write them anew. (\`f.caller\`, \`f.arguments\` and \`with\` are even forbidden in modules and strict mode.)

| Old | Gives | Today |
|---|---|---|
| \`'x'.anchor('a')\` \`link(url)\` | \`<a name="a">x</a>\`, \`<a href="url">x</a>\` | HTML |
| \`big()\` \`small()\` \`bold()\` \`italics()\` \`strike()\` \`sub()\` \`sup()\` \`blink()\` \`fixed()\` | \`<big>x</big>\` … | HTML and CSS |
| \`fontcolor('red')\` \`fontsize(7)\` | \`<font color="red">x</font>\` | \`color\`, \`font-size\` |
| \`trimLeft()\` \`trimRight()\` | | \`trimStart()\` \`trimEnd()\` |
| \`date.setYear(99)\` \`toGMTString()\` | 1999, English text | \`setFullYear\` \`toUTCString\` |
| \`o.__defineGetter__\` \`__defineSetter__\` \`__lookupGetter__\` \`__lookupSetter__\` | getters | \`get x() { }\`, \`Object.getOwnPropertyDescriptor\` |
| \`pattern.compile('b')\` | changes the pattern | a new \`RegExp\` |
| \`RegExp.$1\` \`lastMatch\` \`lastParen\` \`leftContext\` \`rightContext\` \`input\` | rest of the last match | the result of \`match\` |`, hi: `Ye commands ab bhi chalte hain, kyunki web purane pages nahi todta. Jaano, badlo, naya kabhi mat likho. (\`f.caller\`, \`f.arguments\`, \`with\` modules aur strict mode mein mana hain.)

| Purana | Deta hai | Aaj |
|---|---|---|
| \`'x'.anchor('a')\` \`link(url)\` | \`<a name="a">x</a>\`, \`<a href="url">x</a>\` | HTML |
| \`big()\` \`small()\` \`bold()\` \`italics()\` \`strike()\` \`sub()\` \`sup()\` \`blink()\` \`fixed()\` | \`<big>x</big>\` … | HTML aur CSS |
| \`fontcolor('red')\` \`fontsize(7)\` | \`<font color="red">x</font>\` | \`color\`, \`font-size\` |
| \`trimLeft()\` \`trimRight()\` | | \`trimStart()\` \`trimEnd()\` |
| \`date.setYear(99)\` \`toGMTString()\` | 1999, English text | \`setFullYear\` \`toUTCString\` |
| \`o.__defineGetter__\` \`__defineSetter__\` \`__lookupGetter__\` \`__lookupSetter__\` | getters | \`get x() { }\`, \`Object.getOwnPropertyDescriptor\` |
| \`pattern.compile('b')\` | pattern badal deta hai | naya \`RegExp\` |
| \`RegExp.$1\` \`lastMatch\` \`lastParen\` \`leftContext\` \`rightContext\` \`input\` | pichhle match ka bacha | \`match\` ka result |` },
    { exercise: { task: { en: `Write the function \`modernTag\`. Replace \`text.fontcolor(color)\`: give \`<span style="color:red">text</span>\`, with \`<\` and \`&\` of the text made safe.

- \`modernTag('tea & cup', 'red')\` → \`"<span style=\\"color:red\\">tea &amp; cup</span>"\`
- \`modernTag('<b>', 'navy')\` → \`"<span style=\\"color:navy\\">&lt;b></span>"\``, hi: `Function \`modernTag\` likho. \`text.fontcolor(color)\` ki jagah: \`<span style="color:red">text</span>\`, text ke \`<\` aur \`&\` safe.

- \`modernTag('tea & cup', 'red')\` → \`"<span style=\\"color:red\\">tea &amp; cup</span>"\`
- \`modernTag('<b>', 'navy')\` → \`"<span style=\\"color:navy\\">&lt;b></span>"\`` }, starter: `function modernTag(text, color) {
  
}`, solution: `function modernTag(text, color) {
  return \`<span style="color:\${color}">\${text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</span>\`;
}`, test: `return jsx({"f":"modernTag","args":["'tea & cup', 'red'","'<b>', 'navy'"]},["\\"<span style=\\\\\\"color:red\\\\\\">tea &amp; cup</span>\\"","\\"<span style=\\\\\\"color:navy\\\\\\">&lt;b></span>\\""]);` } },
    { exercise: { task: { en: `Write the function \`aroundMatch\`. Replace \`RegExp.leftContext\` and \`rightContext\`: the text before and after the first match of a word, or null.

- \`aroundMatch('hot tea please', 'tea')\` → \`["hot ", " please"]\`
- \`aroundMatch('milk', 'tea')\` → \`null\``, hi: `Function \`aroundMatch\` likho. \`RegExp.leftContext\`, \`rightContext\` ki jagah: word ke pehle match ke aage aur peeche ka text, ya null.

- \`aroundMatch('hot tea please', 'tea')\` → \`["hot ", " please"]\`
- \`aroundMatch('milk', 'tea')\` → \`null\`` }, starter: `function aroundMatch(text, word) {
  
}`, solution: `function aroundMatch(text, word) {
  const i = text.indexOf(word);
  return i < 0 ? null : [text.slice(0, i), text.slice(i + word.length)];
}`, test: `return jsx({"f":"aroundMatch","args":["'hot tea please', 'tea'","'milk', 'tea'"]},["[\\"hot \\", \\" please\\"]","null"]);` } },
    { exercise: { task: { en: `Write the function \`getterLook\`. Replace \`__lookupGetter__\`: does the property \`key\` have a getter, a setter, both? \`[true, false]\`.

- \`getterLook({ get x() { return 1; } }, 'x')\` → \`[true, false]\`
- \`getterLook({ x: 1 }, 'x')\` → \`[false, false]\``, hi: `Function \`getterLook\` likho. \`__lookupGetter__\` ki jagah: property \`key\` ka getter, setter? \`[true, false]\`.

- \`getterLook({ get x() { return 1; } }, 'x')\` → \`[true, false]\`
- \`getterLook({ x: 1 }, 'x')\` → \`[false, false]\`` }, starter: `function getterLook(o, key) {
  
}`, solution: `function getterLook(o, key) {
  const d = Object.getOwnPropertyDescriptor(o, key);
  return [Boolean(d.get), Boolean(d.set)];
}`, test: `return jsx({"f":"getterLook","args":["{ get x() { return 1; } }, 'x'","{ x: 1 }, 'x'","{ get x() { return 1; }, set x(v) {} }, 'x'"]},["[true, false]","[false, false]","[true, true]"]);` } },
    { exercise: { task: { en: `Write the function \`ownTest\`. \`o.hasOwnProperty(k)\` crashes if the object has no prototype or an own key with this name. Write a safe version that works for all.

- \`ownTest({ a: 1 }, 'a')\` → \`true\`
- \`ownTest(Object.create(null), 'a')\` → \`false\``, hi: `Function \`ownTest\` likho. \`o.hasOwnProperty(k)\` crash hota hai agar prototype na ho ya isi naam ki apni key ho. Safe version likho jo sab par chale.

- \`ownTest({ a: 1 }, 'a')\` → \`true\`
- \`ownTest(Object.create(null), 'a')\` → \`false\`` }, starter: `function ownTest(o, k) {
  
}`, solution: `function ownTest(o, k) {
  return Object.prototype.hasOwnProperty.call(o, k);
}`, test: `return jsx({"f":"ownTest","args":["{ a: 1 }, 'a'","Object.create(null), 'a'","{ hasOwnProperty: 5, b: 1 }, 'b'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`turkishI\`. \`toLocaleLowerCase('tr')\` knows that Turkish has two i: \`I\` → \`ı\`. Give the result in English and in Turkish.

- \`turkishI('TITLE')\` → \`["title", "tıtle"]\`
- \`turkishI('A')\` → \`["a", "a"]\``, hi: `Function \`turkishI\` likho. \`toLocaleLowerCase('tr')\` jaanta hai Turkish mein do i: \`I\` → \`ı\`. English aur Turkish ka result do.

- \`turkishI('TITLE')\` → \`["title", "tıtle"]\`
- \`turkishI('A')\` → \`["a", "a"]\`` }, starter: `function turkishI(t) {
  
}`, solution: `function turkishI(t) {
  return [t.toLocaleLowerCase('en'), t.toLocaleLowerCase('tr')];
}`, test: `return jsx({"f":"turkishI","args":["'TITLE'","'A'"]},["[\\"title\\", \\"tıtle\\"]","[\\"a\\", \\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`limits\`. The borders of numbers: is \`n\` below \`Number.MIN_SAFE_INTEGER\`, equal to \`Number.NEGATIVE_INFINITY\`, or \`Number.NaN\`? \`[…, …, …]\`

- \`limits(-9007199254740993)\` → \`[true, false, false]\`
- \`limits(-Infinity)\` → \`[true, true, false]\``, hi: `Function \`limits\` likho. Numbers ki seema: \`n\` \`Number.MIN_SAFE_INTEGER\` se neeche, \`Number.NEGATIVE_INFINITY\` ke barabar, ya \`Number.NaN\`? \`[…, …, …]\`

- \`limits(-9007199254740993)\` → \`[true, false, false]\`
- \`limits(-Infinity)\` → \`[true, true, false]\`` }, starter: `function limits(n) {
  
}`, solution: `function limits(n) {
  return [
    n < Number.MIN_SAFE_INTEGER,
    n === Number.NEGATIVE_INFINITY,
    Object.is(n, Number.NaN),
  ];
}`, test: 'return jsx({"f":"limits","args":["-9007199254740993","-Infinity","NaN","5"]},["[true, false, false]","[true, true, false]","[false, false, true]","[false, false, false]"]);' } },
    { exercise: { task: { en: `Write the function \`exactClock\`. Set minutes, seconds and milliseconds of a moment in UTC to 0 with \`setUTCMinutes(0, 0, 0)\` and give the ISO text. (\`setUTCSeconds\` and \`setUTCMilliseconds\` change only the smaller parts.)

- \`exactClock('2026-01-01T10:20:30.400Z')\` → \`"2026-01-01T10:00:00.000Z"\`
- \`exactClock('2026-01-01T00:00:00Z')\` → \`"2026-01-01T00:00:00.000Z"\``, hi: `Function \`exactClock\` likho. Pal ke minutes, seconds, milliseconds UTC mein 0: \`setUTCMinutes(0, 0, 0)\`, ISO text do. (\`setUTCSeconds\`, \`setUTCMilliseconds\` sirf chhote hisse badalte hain.)

- \`exactClock('2026-01-01T10:20:30.400Z')\` → \`"2026-01-01T10:00:00.000Z"\`
- \`exactClock('2026-01-01T00:00:00Z')\` → \`"2026-01-01T00:00:00.000Z"\`` }, starter: `function exactClock(t) {
  
}`, solution: `function exactClock(t) {
  const d = new Date(t);
  d.setUTCMinutes(0, 0, 0);
  return d.toISOString();
}`, test: `return jsx({"f":"exactClock","args":["'2026-01-01T10:20:30.400Z'","'2026-01-01T00:00:00Z'"]},["\\"2026-01-01T10:00:00.000Z\\"","\\"2026-01-01T00:00:00.000Z\\""]);` } },
    { exercise: { task: { en: `Write the function \`englishDate\`. Only the date part in English, local time: \`toDateString()\` for year, month (1–12), day.

- \`englishDate(2026, 1, 5)\` → \`"Mon Jan 05 2026"\`
- \`englishDate(2026, 12, 25)\` → \`"Fri Dec 25 2026"\``, hi: `Function \`englishDate\` likho. Sirf date ka hissa English mein, local time: year, month (1–12), day ke liye \`toDateString()\`.

- \`englishDate(2026, 1, 5)\` → \`"Mon Jan 05 2026"\`
- \`englishDate(2026, 12, 25)\` → \`"Fri Dec 25 2026"\`` }, starter: `function englishDate(y, m, d) {
  
}`, solution: `function englishDate(y, m, d) {
  return new Date(y, m - 1, d).toDateString();
}`, test: 'return jsx({"f":"englishDate","args":["2026, 1, 5","2026, 12, 25"]},["\\"Mon Jan 05 2026\\"","\\"Fri Dec 25 2026\\""]);' } },
    { exercise: { task: { en: `Write the function \`dateToTemporal\`. From the old \`Date\` to the new world: \`date.toTemporalInstant()\`, in the zone as \`'2026-01-01T05:30'\` (to the minute).

- \`dateToTemporal(1767225600000, 'Asia/Kolkata')\` → \`"2026-01-01T05:30"\`
- \`dateToTemporal(0, 'UTC')\` → \`"1970-01-01T00:00"\``, hi: `Function \`dateToTemporal\` likho. Purane \`Date\` se nayi duniya: \`date.toTemporalInstant()\`, zone mein \`'2026-01-01T05:30'\` (minute tak).

- \`dateToTemporal(1767225600000, 'Asia/Kolkata')\` → \`"2026-01-01T05:30"\`
- \`dateToTemporal(0, 'UTC')\` → \`"1970-01-01T00:00"\`` }, starter: `function dateToTemporal(ms, zone) {
  
}`, solution: `function dateToTemporal(ms, zone) {
  return new Date(ms)
    .toTemporalInstant()
    .toZonedDateTimeISO(zone)
    .toPlainDateTime()
    .toString({ smallestUnit: 'minute' });
}`, test: `return jsx({"f":"dateToTemporal","args":["1767225600000, 'Asia/Kolkata'","0, 'UTC'"]},["\\"2026-01-01T05:30\\"","\\"1970-01-01T00:00\\""]);` } },
    { exercise: { task: { en: `Write the function \`ownSearch\`. \`text.match(tool)\` and \`text.search(tool)\` ask \`tool[Symbol.match]\` and \`tool[Symbol.search]\`. A tool for a list of words: \`match\` gives those that occur, \`search\` the first place of any of them (−1).

- \`ownSearch('hot tea and milk', ['milk', 'tea', 'cup'])\` → \`[["milk", "tea"], 4]\`
- \`ownSearch('x', ['y'])\` → \`[[], -1]\``, hi: `Function \`ownSearch\` likho. \`text.match(tool)\` aur \`text.search(tool)\` \`tool[Symbol.match]\` aur \`tool[Symbol.search]\` se poochhte hain. Words ki list ka tool: \`match\` jo milein, \`search\` kisi bhi ek ki pehli jagah (−1).

- \`ownSearch('hot tea and milk', ['milk', 'tea', 'cup'])\` → \`[["milk", "tea"], 4]\`
- \`ownSearch('x', ['y'])\` → \`[[], -1]\`` }, starter: `function ownSearch(text, words) {
  
}`, solution: `function ownSearch(text, words) {
  const tool = {
    [Symbol.match]: (t) => words.filter((w) => t.includes(w)),
    [Symbol.search](t) {
      const places = words.map((w) => t.indexOf(w)).filter((i) => i >= 0);
      return places.length ? Math.min(...places) : -1;
    },
  };
  return [text.match(tool), text.search(tool)];
}`, test: `return jsx({"f":"ownSearch","args":["'hot tea and milk', ['milk', 'tea', 'cup']","'x', ['y']"]},["[[\\"milk\\", \\"tea\\"], 4]","[[], -1]"]);` } },
    { exercise: { task: { en: `Write the function \`rawOrNot\`. \`JSON.isRawJSON(x)\`: which values of \`[JSON.rawJSON(text), text, 5]\` are raw JSON? And what does \`JSON.stringify\` make of the list?

- \`rawOrNot('1.50')\` → \`[[true, false, false], "[1.50,\\"1.50\\",5]"]\`
- \`rawOrNot('true')\` → \`[[true, false, false], "[true,\\"true\\",5]"]\``, hi: `Function \`rawOrNot\` likho. \`JSON.isRawJSON(x)\`: \`[JSON.rawJSON(text), text, 5]\` mein kaunse raw JSON? Aur \`JSON.stringify\` list ka kya banata hai?

- \`rawOrNot('1.50')\` → \`[[true, false, false], "[1.50,\\"1.50\\",5]"]\`
- \`rawOrNot('true')\` → \`[[true, false, false], "[true,\\"true\\",5]"]\`` }, starter: `function rawOrNot(text) {
  
}`, solution: `function rawOrNot(text) {
  const list = [JSON.rawJSON(text), text, 5];
  return [list.map((x) => JSON.isRawJSON(x)), JSON.stringify(list)];
}`, test: `return jsx({"f":"rawOrNot","args":["'1.50'","'true'"]},["[[true, false, false], \\"[1.50,\\\\\\"1.50\\\\\\",5]\\"]","[[true, false, false], \\"[true,\\\\\\"true\\\\\\",5]\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`cleanAsync\`. An \`AsyncDisposableStack\` tidies up in reverse order, and waits for each. \`use\` it with \`defer\`: log of the names.

- \`cleanAsync(['file', 'network'])\` → \`["network", "file"]\`
- \`cleanAsync([])\` → \`[]\``, hi: `Function \`cleanAsync\` likho. \`AsyncDisposableStack\` ulte order mein saaf karta hai, har ek ka intezaar karke. \`defer\` se: naamon ka log.

- \`cleanAsync(['file', 'network'])\` → \`["network", "file"]\`
- \`cleanAsync([])\` → \`[]\`` }, starter: `async function cleanAsync(names) {
  
}`, solution: `async function cleanAsync(names) {
  const log = [];
  const stack = new AsyncDisposableStack();
  for (const name of names) {
    stack.defer(async () => {
      await null;
      log.push(name);
    });
  }
  await stack.disposeAsync();
  return log;
}`, test: `return jsx({"f":"cleanAsync","args":["['file', 'network']","[]"]},[{"soon":"[\\"network\\", \\"file\\"]"},{"soon":"[]"}]);` } },
    { exercise: { task: { en: `Write the function \`whereError\`. \`Error.captureStackTrace(object)\` writes the way of the calls into \`object.stack\` (Chrome, Safari, Node; \`Error.stackTraceLimit\` says how many lines). Does the stack of an object made in a function with a name contain this name? Without the command (old Firefox): take \`new Error().stack\`.

- \`whereError('brewTea')\` → \`true\`
- \`whereError('nothingLikeThis')\` → \`false\``, hi: `Function \`whereError\` likho. \`Error.captureStackTrace(object)\` calls ka raasta \`object.stack\` mein likhta hai (Chrome, Safari, Node; \`Error.stackTraceLimit\` kitni lines). Naam wale function mein bane object ke stack mein naam hai? Command na ho (purana Firefox): \`new Error().stack\`.

- \`whereError('brewTea')\` → \`true\`
- \`whereError('nothingLikeThis')\` → \`false\`` }, starter: `function whereError(name) {
  
}`, solution: `function whereError(name) {
  function brewTea() {
    const o = {};
    if (Error.captureStackTrace) Error.captureStackTrace(o);
    else o.stack = new Error().stack;
    return o.stack;
  }
  return brewTea().includes(name);
}`, test: `return jsx({"f":"whereError","args":["'brewTea'","'nothingLikeThis'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`snooze\`. An alarm at \`h:m\` rings \`n\` minutes later: \`setMinutes\` rolls over the hour and the day by itself. Local time as \`'07:05'\`.

- \`snooze(6, 55, 10)\` → \`"07:05"\`
- \`snooze(23, 58, 5)\` → \`"00:03"\``, hi: `Function \`snooze\` likho. \`h:m\` ka alarm \`n\` minutes baad: \`setMinutes\` ghanta aur din khud badalta hai. Local time \`'07:05'\`.

- \`snooze(6, 55, 10)\` → \`"07:05"\`
- \`snooze(23, 58, 5)\` → \`"00:03"\`` }, starter: `function snooze(h, m, n) {
  
}`, solution: `function snooze(h, m, n) {
  const d = new Date(2026, 0, 1, h, m);
  d.setMinutes(d.getMinutes() + n);
  return \`\${String(d.getHours()).padStart(2, '0')}:\${String(d.getMinutes()).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"snooze","args":["6, 55, 10","23, 58, 5","7, 0, 0"]},["\\"07:05\\"","\\"00:03\\"","\\"07:00\\""]);' } },
    { exercise: { task: { en: `Write the function \`fullMinute\`. Cut a moment (milliseconds) down to the full minute with \`setSeconds(0, 0)\` and give how many milliseconds were cut off.

- \`fullMinute(61500)\` → \`1500\`
- \`fullMinute(120000)\` → \`0\``, hi: `Function \`fullMinute\` likho. Pal (milliseconds) ko poore minute tak kaato: \`setSeconds(0, 0)\`, kitne milliseconds kate?

- \`fullMinute(61500)\` → \`1500\`
- \`fullMinute(120000)\` → \`0\`` }, starter: `function fullMinute(ms) {
  
}`, solution: `function fullMinute(ms) {
  const d = new Date(ms);
  d.setSeconds(0, 0);
  return ms - d.getTime();
}`, test: 'return jsx({"f":"fullMinute","args":["61500","120000"]},["1500","0"]);' } },
    { exercise: { task: { en: `Write the function \`timeOnly\`. \`toTimeString()\` gives \`'09:05:07 GMT+0530 (…)'\`. Only the first part, for hour, minute, second.

- \`timeOnly(9, 5, 7)\` → \`"09:05:07"\`
- \`timeOnly(23, 0, 0)\` → \`"23:00:00"\``, hi: `Function \`timeOnly\` likho. \`toTimeString()\` deta hai \`'09:05:07 GMT+0530 (…)'\`. Hour, minute, second ke liye sirf pehla hissa.

- \`timeOnly(9, 5, 7)\` → \`"09:05:07"\`
- \`timeOnly(23, 0, 0)\` → \`"23:00:00"\`` }, starter: `function timeOnly(h, m, s) {
  
}`, solution: `function timeOnly(h, m, s) {
  return new Date(2026, 0, 1, h, m, s).toTimeString().slice(0, 8);
}`, test: 'return jsx({"f":"timeOnly","args":["9, 5, 7","23, 0, 0"]},["\\"09:05:07\\"","\\"23:00:00\\""]);' } },
    { exercise: { task: { en: `Write the function \`addressBack\`. \`decodeURI\` leaves \`%2F\`, \`%3F\`, \`%26\` as they are, because they would change the address; \`decodeURIComponent\` turns back everything. Give both.

- \`addressBack('a%20b%2Fc%3Fd')\` → \`["a b%2Fc%3Fd", "a b/c?d"]\`
- \`addressBack('caf%C3%A9')\` → \`["café", "café"]\``, hi: `Function \`addressBack\` likho. \`decodeURI\` \`%2F\`, \`%3F\`, \`%26\` waise hi rakhta hai, warna address badal jaata; \`decodeURIComponent\` sab wapas. Dono do.

- \`addressBack('a%20b%2Fc%3Fd')\` → \`["a b%2Fc%3Fd", "a b/c?d"]\`
- \`addressBack('caf%C3%A9')\` → \`["café", "café"]\`` }, starter: `function addressBack(t) {
  
}`, solution: `function addressBack(t) {
  return [decodeURI(t), decodeURIComponent(t)];
}`, test: `return jsx({"f":"addressBack","args":["'a%20b%2Fc%3Fd'","'caf%C3%A9'"]},["[\\"a b%2Fc%3Fd\\", \\"a b/c?d\\"]","[\\"café\\", \\"café\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`asyncFromText\`. The hidden class \`AsyncFunction\` = \`(async () => {}).constructor\` makes an async function out of text. Run the code with \`x\`.

- \`asyncFromText('return (await x) * 2', 5)\` → \`10\`
- \`asyncFromText('return [await x]', 'a')\` → \`["a"]\``, hi: `Function \`asyncFromText\` likho. Chhupi class \`AsyncFunction\` = \`(async () => {}).constructor\` text se async function banati hai. Code \`x\` ke saath chalao.

- \`asyncFromText('return (await x) * 2', 5)\` → \`10\`
- \`asyncFromText('return [await x]', 'a')\` → \`["a"]\`` }, starter: `async function asyncFromText(code, x) {
  
}`, solution: `async function asyncFromText(code, x) {
  const AsyncFunction = (async () => {}).constructor;
  return new AsyncFunction('x', code)(x);
}`, test: `return jsx({"f":"asyncFromText","args":["'return (await x) * 2', 5","'return [await x]', 'a'"]},[{"soon":"10"},{"soon":"[\\"a\\"]"}]);` } },
    { exercise: { task: { en: `Write the function \`bothFailed\`. The work fails **and** the tidying up fails: with \`using\`, a \`SuppressedError\` arrives, with \`error\` (the last) and \`suppressed\` (the first). Give both messages.

- \`bothFailed('work', 'cleaning')\` → \`["SuppressedError", "work", "cleaning"]\`
- \`bothFailed('a', 'b')\` → \`["SuppressedError", "a", "b"]\``, hi: `Function \`bothFailed\` likho. Kaam fail **aur** safai bhi fail: \`using\` ke saath \`SuppressedError\` aata hai, \`error\` (aakhri) aur \`suppressed\` (pehla). Dono messages do.

- \`bothFailed('work', 'cleaning')\` → \`["SuppressedError", "work", "cleaning"]\`
- \`bothFailed('a', 'b')\` → \`["SuppressedError", "a", "b"]\`` }, starter: `function bothFailed(first, second) {
  
}`, solution: `function bothFailed(first, second) {
  const stack = new DisposableStack();
  stack.defer(() => {
    throw new Error(first);
  });
  stack.defer(() => {
    throw new Error(second);
  });
  try {
    stack.dispose();
  } catch (e) {
    return [e.name, e.error.message, e.suppressed.message];
  }
  return [];
}`, test: `return jsx({"f":"bothFailed","args":["'work', 'cleaning'","'a', 'b'"]},["[\\"SuppressedError\\", \\"work\\", \\"cleaning\\"]","[\\"SuppressedError\\", \\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`forgetMe\`. A \`FinalizationRegistry\` calls a function some time after an object was thrown away (never rely on when!). \`register(object, value, token)\`; \`unregister(token)\` takes it back: true if there was something. Try it twice.

- \`forgetMe('cup')\` → \`["cup", true, false]\`
- \`forgetMe('tea')\` → \`["tea", true, false]\``, hi: `Function \`forgetMe\` likho. \`FinalizationRegistry\` object phenkne ke kuch der baad function bulata hai (kab, us par bharosa mat karo!). \`register(object, value, token)\`; \`unregister(token)\` wapas le: true agar kuch tha. Do baar try.

- \`forgetMe('cup')\` → \`["cup", true, false]\`
- \`forgetMe('tea')\` → \`["tea", true, false]\`` }, starter: `function forgetMe(name) {
  
}`, solution: `function forgetMe(name) {
  const registry = new FinalizationRegistry(() => {});
  const object = { name };
  registry.register(object, name, object);
  return [name, registry.unregister(object), registry.unregister(object)];
}`, test: `return jsx({"f":"forgetMe","args":["'cup'","'tea'"]},["[\\"cup\\", true, false]","[\\"tea\\", true, false]"]);` } },
    { exercise: { task: { en: `Write the function \`hugeSwap\`. Write a BigInt with \`setBigInt64\` (big end first) and read it with the small end first: the bytes stand the other way round. As text.

- \`hugeSwap(1n)\` → \`"72057594037927936"\`
- \`hugeSwap(-1n)\` → \`"-1"\``, hi: `Function \`hugeSwap\` likho. BigInt ko \`setBigInt64\` se likho (big end pehle), small end pehle padho: bytes ulte. Text mein.

- \`hugeSwap(1n)\` → \`"72057594037927936"\`
- \`hugeSwap(-1n)\` → \`"-1"\`` }, starter: `function hugeSwap(n) {
  
}`, solution: `function hugeSwap(n) {
  const v = new DataView(new ArrayBuffer(8));
  v.setBigInt64(0, n);
  return String(v.getBigInt64(0, true));
}`, test: 'return jsx({"f":"hugeSwap","args":["1n","-1n","256n"]},["\\"72057594037927936\\"","\\"-1\\"","\\"281474976710656\\""]);' } },
    { en: 'The very last names: `Symbol.unscopables` hides names from the old `with`; `Symbol.matchAll` is asked by `text.matchAll(tool)`; a `SharedArrayBuffer(8, { maxByteLength: 16 })` is `growable` and gets bigger with `grow(16)`. `document.createDocumentFragment()` is the old way of writing `new DocumentFragment()`, and `await answer.formData()` reads an answer that was sent as a form.', hi: 'Bilkul aakhri naam: `Symbol.unscopables` purane `with` se naam chhupata hai; `text.matchAll(tool)` `Symbol.matchAll` se poochhta hai; `SharedArrayBuffer(8, { maxByteLength: 16 })` `growable` hai aur `grow(16)` se bada. `document.createDocumentFragment()` `new DocumentFragment()` ka purana roop, aur `await answer.formData()` form ki tarah bheja jawab padhta hai.' },
  ],
};
