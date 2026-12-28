export default {
  id: 'js-dr-tools',
  title: { en: 'Speed drills: iterators, Reflect, functions, dates', hi: 'Speed drills: iterators, Reflect, functions, dates' },
  blocks: [
    { exercise: { task: { en: `Write the function \`firstPowers\`. \`take\`: The first \`n\` powers of two from an endless generator.

- \`firstPowers(5)\` → \`[1, 2, 4, 8, 16]\`
- \`firstPowers(0)\` → \`[]\``, hi: `Function \`firstPowers\` likho. \`take\`: Endless generator se pehli \`n\` powers of two.

- \`firstPowers(5)\` → \`[1, 2, 4, 8, 16]\`
- \`firstPowers(0)\` → \`[]\`` }, starter: `function firstPowers(n) {
  
}`, solution: `function firstPowers(n) {
  function* powers() {
    for (let x = 1; ; x *= 2) yield x;
  }
  return powers().take(n).toArray();
}`, test: 'return jsx({"f":"firstPowers","args":["5","0"],"src":[["/\\\\.take\\\\(/","Use `take` here","Yahan `take` use karo"]]},["[1, 2, 4, 8, 16]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`afterIntro\`. \`drop\`: Skip the first \`n\` values of an iterator.

- \`afterIntro([1, 2, 3, 4], 2)\` → \`[3, 4]\`
- \`afterIntro([1], 5)\` → \`[]\``, hi: `Function \`afterIntro\` likho. \`drop\`: Iterator ki pehli \`n\` values chhodo.

- \`afterIntro([1, 2, 3, 4], 2)\` → \`[3, 4]\`
- \`afterIntro([1], 5)\` → \`[]\`` }, starter: `function afterIntro(l, n) {
  
}`, solution: `function afterIntro(l, n) {
  return l.values().drop(n).toArray();
}`, test: 'return jsx({"f":"afterIntro","args":["[1, 2, 3, 4], 2","[1], 5"],"src":[["/\\\\.drop\\\\(/","Use `drop` here","Yahan `drop` use karo"]]},["[3, 4]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`iterateAnything\`. \`Iterator.from\`: \`Iterator.from(set)\` gives a \`Set\` the iterator methods: squares of the values.

- \`iterateAnything(new Set([1, 2, 3]))\` → \`[1, 4, 9]\`
- \`iterateAnything(new Set())\` → \`[]\``, hi: `Function \`iterateAnything\` likho. \`Iterator.from\`: \`Iterator.from(set)\` \`Set\` ko iterator methods deta hai: values ke squares.

- \`iterateAnything(new Set([1, 2, 3]))\` → \`[1, 4, 9]\`
- \`iterateAnything(new Set())\` → \`[]\`` }, starter: `function iterateAnything(s) {
  
}`, solution: `function iterateAnything(s) {
  return Iterator.from(s)
    .map((x) => x * x)
    .toArray();
}`, test: 'return jsx({"f":"iterateAnything","args":["new Set([1, 2, 3])","new Set()"],"src":[["/Iterator\\\\.from/","Use `Iterator.from` here","Yahan `Iterator.from` use karo"]]},["[1, 4, 9]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`everyKey\`. \`Reflect.ownKeys\`: How many own keys, symbols and hidden ones included?

- \`everyKey({ a: 1, [Symbol('s')]: 2 })\` → \`2\`
- \`everyKey([])\` → \`1\``, hi: `Function \`everyKey\` likho. \`Reflect.ownKeys\`: Kitni apni keys, symbols aur chhupi samet?

- \`everyKey({ a: 1, [Symbol('s')]: 2 })\` → \`2\`
- \`everyKey([])\` → \`1\`` }, starter: `function everyKey(o) {
  
}`, solution: `function everyKey(o) {
  return Reflect.ownKeys(o).length;
}`, test: `return jsx({"f":"everyKey","args":["{ a: 1, [Symbol('s')]: 2 }","[]"],"src":[["/Reflect\\\\.ownKeys/","Use \`Reflect.ownKeys\` here","Yahan \`Reflect.ownKeys\` use karo"]]},["2","1"]);` } },
    { exercise: { task: { en: `Write the function \`hasAnywhere\`. \`Reflect.has\`: Does the object have the key, inherited ones included?

- \`hasAnywhere({}, 'toString')\` → \`true\`
- \`hasAnywhere({ a: 1 }, 'b')\` → \`false\``, hi: `Function \`hasAnywhere\` likho. \`Reflect.has\`: Kya object mein key hai, inherited samet?

- \`hasAnywhere({}, 'toString')\` → \`true\`
- \`hasAnywhere({ a: 1 }, 'b')\` → \`false\`` }, starter: `function hasAnywhere(o, k) {
  
}`, solution: `function hasAnywhere(o, k) {
  return Reflect.has(o, k);
}`, test: `return jsx({"f":"hasAnywhere","args":["{}, 'toString'","{ a: 1 }, 'b'"],"src":[["/Reflect\\\\.has/","Use \`Reflect.has\` here","Yahan \`Reflect.has\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`readWithThis\`. \`Reflect.get\`: Read the getter \`full\` of \`o\`, but with \`other\` as \`this\`: \`Reflect.get(o, 'full', other)\`.

- \`readWithThis({ name: 'A', get full() { return \`Mr \${this.name}\`; } }, { name: 'B' })\` → \`"Mr B"\`
- \`readWithThis({ get full() { return this.x; } }, { x: 5 })\` → \`5\``, hi: `Function \`readWithThis\` likho. \`Reflect.get\`: \`o\` ka getter \`full\` padho, par \`this\` = \`other\`: \`Reflect.get(o, 'full', other)\`.

- \`readWithThis({ name: 'A', get full() { return \`Mr \${this.name}\`; } }, { name: 'B' })\` → \`"Mr B"\`
- \`readWithThis({ get full() { return this.x; } }, { x: 5 })\` → \`5\`` }, starter: `function readWithThis(o, other) {
  
}`, solution: `function readWithThis(o, other) {
  return Reflect.get(o, 'full', other);
}`, test: `return jsx({"f":"readWithThis","args":["{ name: 'A', get full() { return \`Mr \${this.name}\`; } }, { name: 'B' }","{ get full() { return this.x; } }, { x: 5 }"],"src":[["/Reflect\\\\.get/","Use \`Reflect.get\` here","Yahan \`Reflect.get\` use karo"]]},["\\"Mr B\\"","5"]);` } },
    { exercise: { task: { en: `Write the function \`trySet\`. \`Reflect.set\`: Try to set \`a\` to 9: true or false instead of an error.

- \`trySet({ a: 1 })\` → \`true\`
- \`trySet(Object.freeze({ a: 1 }))\` → \`false\``, hi: `Function \`trySet\` likho. \`Reflect.set\`: \`a\` ko 9 karne ki koshish: error ki jagah true/false.

- \`trySet({ a: 1 })\` → \`true\`
- \`trySet(Object.freeze({ a: 1 }))\` → \`false\`` }, starter: `function trySet(o) {
  
}`, solution: `function trySet(o) {
  return Reflect.set(o, 'a', 9);
}`, test: 'return jsx({"f":"trySet","args":["{ a: 1 }","Object.freeze({ a: 1 })"],"src":[["/Reflect\\\\.set/","Use `Reflect.set` here","Yahan `Reflect.set` use karo"]]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`tryDelete\`. \`Reflect.deleteProperty\`: Try to delete \`a\`: did it work?

- \`tryDelete({ a: 1 })\` → \`true\`
- \`tryDelete(Object.freeze({ a: 1 }))\` → \`false\``, hi: `Function \`tryDelete\` likho. \`Reflect.deleteProperty\`: \`a\` delete karne ki koshish: hua?

- \`tryDelete({ a: 1 })\` → \`true\`
- \`tryDelete(Object.freeze({ a: 1 }))\` → \`false\`` }, starter: `function tryDelete(o) {
  
}`, solution: `function tryDelete(o) {
  return Reflect.deleteProperty(o, 'a');
}`, test: 'return jsx({"f":"tryDelete","args":["{ a: 1 }","Object.freeze({ a: 1 })"],"src":[["/Reflect\\\\.deleteProperty/","Use `Reflect.deleteProperty` here","Yahan `Reflect.deleteProperty` use karo"]]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`makeFrom\`. \`Reflect.construct\`: Create an object of the class with a list of arguments.

- \`makeFrom(Date, [2026, 0, 5])\` → \`0\`
- \`makeFrom(Array, [3])\` → \`3\``, hi: `Function \`makeFrom\` likho. \`Reflect.construct\`: Arguments ki list se class ka object.

- \`makeFrom(Date, [2026, 0, 5])\` → \`0\`
- \`makeFrom(Array, [3])\` → \`3\`` }, starter: `function makeFrom(Class, args) {
  
}`, solution: `function makeFrom(Class, args) {
  const x = Reflect.construct(Class, args);
  return x instanceof Date ? x.getMonth() : x.length;
}`, test: 'return jsx({"f":"makeFrom","args":["Date, [2026, 0, 5]","Array, [3]"],"src":[["/Reflect\\\\.construct/","Use `Reflect.construct` here","Yahan `Reflect.construct` use karo"]]},["0","3"]);' } },
    { exercise: { task: { en: `Write the function \`callWith\`. \`Reflect.apply\`: Call \`f\` with this \`this\` and a list of arguments.

- \`callWith(function (x) { return this.n * x; }, { n: 3 }, [4])\` → \`12\`
- \`callWith(Math.max, null, [1, 5])\` → \`5\``, hi: `Function \`callWith\` likho. \`Reflect.apply\`: \`f\` ko is \`this\` aur arguments ki list se bulao.

- \`callWith(function (x) { return this.n * x; }, { n: 3 }, [4])\` → \`12\`
- \`callWith(Math.max, null, [1, 5])\` → \`5\`` }, starter: `function callWith(f, self, args) {
  
}`, solution: `function callWith(f, self, args) {
  return Reflect.apply(f, self, args);
}`, test: 'return jsx({"f":"callWith","args":["function (x) { return this.n * x; }, { n: 3 }, [4]","Math.max, null, [1, 5]"],"src":[["/Reflect\\\\.apply/","Use `Reflect.apply` here","Yahan `Reflect.apply` use karo"]]},["12","5"]);' } },
    { exercise: { task: { en: `Write the function \`biggestApply\`. \`apply\`: Before spread: the biggest number of a list with \`Math.max.apply\`.

- \`biggestApply([3, 8, 5])\` → \`8\`
- \`biggestApply([1])\` → \`1\``, hi: `Function \`biggestApply\` likho. \`apply\`: Spread se pehle: \`Math.max.apply\` se list ka sabse bada.

- \`biggestApply([3, 8, 5])\` → \`8\`
- \`biggestApply([1])\` → \`1\`` }, starter: `function biggestApply(l) {
  
}`, solution: `function biggestApply(l) {
  return Math.max.apply(null, l);
}`, test: 'return jsx({"f":"biggestApply","args":["[3, 8, 5]","[1]"],"src":[["/\\\\.apply\\\\(/","Use `apply` here","Yahan `apply` use karo"]]},["8","1"]);' } },
    { exercise: { task: { en: `Write the function \`realKind\`. \`call\`: The precise kind of a value: \`'Array'\`, \`'Null'\`, \`'Date'\` with \`Object.prototype.toString.call\`.

- \`realKind([])\` → \`"Array"\`
- \`realKind(null)\` → \`"Null"\``, hi: `Function \`realKind\` likho. \`call\`: Value ka theek type: \`'Array'\`, \`'Null'\`, \`'Date'\`, \`Object.prototype.toString.call\` se.

- \`realKind([])\` → \`"Array"\`
- \`realKind(null)\` → \`"Null"\`` }, starter: `function realKind(x) {
  
}`, solution: `function realKind(x) {
  return Object.prototype.toString.call(x).slice(8, -1);
}`, test: 'return jsx({"f":"realKind","args":["[]","null","new Date()"],"src":[["/\\\\.call\\\\(/","Use `call` here","Yahan `call` use karo"]]},["\\"Array\\"","\\"Null\\"","\\"Date\\""]);' } },
    { exercise: { task: { en: `Write the function \`fixedTax\`. \`bind\`: From \`calc(percent, price)\` make a function with 18 percent fixed and use it for all prices.

- \`fixedTax([100, 50])\` → \`[118, 59]\`
- \`fixedTax([])\` → \`[]\``, hi: `Function \`fixedTax\` likho. \`bind\`: \`calc(percent, price)\` se 18 percent fixed function, saari prices par.

- \`fixedTax([100, 50])\` → \`[118, 59]\`
- \`fixedTax([])\` → \`[]\`` }, starter: `function fixedTax(prices) {
  
}`, solution: `function fixedTax(prices) {
  const calc = (percent, price) => price * (1 + percent / 100);
  const gst = calc.bind(null, 18);
  return prices.map((p) => gst(p));
}`, test: 'return jsx({"f":"fixedTax","args":["[100, 50]","[]"],"src":[["/\\\\.bind\\\\(/","Use `bind` here","Yahan `bind` use karo"]]},["[118, 59]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`utcMoment\`. \`Date.UTC\`: Milliseconds of 1 January of a year, world time.

- \`utcMoment(2026)\` → \`1767225600000\`
- \`utcMoment(1970)\` → \`0\``, hi: `Function \`utcMoment\` likho. \`Date.UTC\`: Saal ke 1 January ke milliseconds, world time.

- \`utcMoment(2026)\` → \`1767225600000\`
- \`utcMoment(1970)\` → \`0\`` }, starter: `function utcMoment(y) {
  
}`, solution: `function utcMoment(y) {
  return Date.UTC(y, 0, 1);
}`, test: 'return jsx({"f":"utcMoment","args":["2026","1970"],"src":[["/Date\\\\.UTC/","Use `Date.UTC` here","Yahan `Date.UTC` use karo"]]},["1767225600000","0"]);' } },
    { exercise: { task: { en: `Write the function \`weekdayNumber\`. \`getDay\`: The weekday (0 = Sunday) of year, month (1–12), day.

- \`weekdayNumber(2026, 1, 1)\` → \`4\`
- \`weekdayNumber(2026, 12, 25)\` → \`5\``, hi: `Function \`weekdayNumber\` likho. \`getDay\`: Year, month (1–12), day ka weekday (0 = Sunday).

- \`weekdayNumber(2026, 1, 1)\` → \`4\`
- \`weekdayNumber(2026, 12, 25)\` → \`5\`` }, starter: `function weekdayNumber(y, m, d) {
  
}`, solution: `function weekdayNumber(y, m, d) {
  return new Date(y, m - 1, d).getDay();
}`, test: 'return jsx({"f":"weekdayNumber","args":["2026, 1, 1","2026, 12, 25"],"src":[["/\\\\.getDay\\\\(/","Use `getDay` here","Yahan `getDay` use karo"]]},["4","5"]);' } },
    { exercise: { task: { en: `Write the function \`yearLater\`. \`getFullYear\`: In which year are we 100 days after year, month, day?

- \`yearLater(2026, 10, 1)\` → \`2027\`
- \`yearLater(2026, 1, 1)\` → \`2026\``, hi: `Function \`yearLater\` likho. \`getFullYear\`: Year, month, day ke 100 din baad kaunsa saal?

- \`yearLater(2026, 10, 1)\` → \`2027\`
- \`yearLater(2026, 1, 1)\` → \`2026\`` }, starter: `function yearLater(y, m, d) {
  
}`, solution: `function yearLater(y, m, d) {
  return new Date(y, m - 1, d + 100).getFullYear();
}`, test: 'return jsx({"f":"yearLater","args":["2026, 10, 1","2026, 1, 1"],"src":[["/\\\\.getFullYear\\\\(/","Use `getFullYear` here","Yahan `getFullYear` use karo"]]},["2027","2026"]);' } },
    { exercise: { task: { en: `Write the function \`lastDayOf\`. \`setDate\`: The last day of the month: \`setDate(0)\` on the first of the next one.

- \`lastDayOf(2026, 2)\` → \`28\`
- \`lastDayOf(2024, 2)\` → \`29\``, hi: `Function \`lastDayOf\` likho. \`setDate\`: Month ka aakhri din: agle month ki 1 par \`setDate(0)\`.

- \`lastDayOf(2026, 2)\` → \`28\`
- \`lastDayOf(2024, 2)\` → \`29\`` }, starter: `function lastDayOf(y, m) {
  
}`, solution: `function lastDayOf(y, m) {
  const d = new Date(y, m, 1);
  d.setDate(0);
  return d.getDate();
}`, test: 'return jsx({"f":"lastDayOf","args":["2026, 2","2024, 2","2026, 4"],"src":[["/\\\\.setDate\\\\(/","Use `setDate` here","Yahan `setDate` use karo"]]},["28","29","30"]);' } },
    { exercise: { task: { en: `Write the function \`halfYearLater\`. \`setMonth\`: Which month (1–12) is it six months after month \`m\` of \`y\`?

- \`halfYearLater(2026, 3)\` → \`9\`
- \`halfYearLater(2026, 9)\` → \`3\``, hi: `Function \`halfYearLater\` likho. \`setMonth\`: \`y\` ke month \`m\` ke chhe mahine baad kaunsa month (1–12)?

- \`halfYearLater(2026, 3)\` → \`9\`
- \`halfYearLater(2026, 9)\` → \`3\`` }, starter: `function halfYearLater(y, m) {
  
}`, solution: `function halfYearLater(y, m) {
  const d = new Date(y, m - 1, 1);
  d.setMonth(d.getMonth() + 6);
  return d.getMonth() + 1;
}`, test: 'return jsx({"f":"halfYearLater","args":["2026, 3","2026, 9"],"src":[["/\\\\.setMonth\\\\(/","Use `setMonth` here","Yahan `setMonth` use karo"]]},["9","3"]);' } },
    { exercise: { task: { en: `Write the function \`lateEvening\`. \`setHours\`: Hours after midnight for \`h\` + 5 hours (\`setHours\` rolls over): \`[hour, next day?]\`.

- \`lateEvening(20)\` → \`[1, true]\`
- \`lateEvening(10)\` → \`[15, false]\``, hi: `Function \`lateEvening\` likho. \`setHours\`: \`h\` + 5 ghante ke hours (\`setHours\` aage badhta hai): \`[hour, agla din?]\`.

- \`lateEvening(20)\` → \`[1, true]\`
- \`lateEvening(10)\` → \`[15, false]\`` }, starter: `function lateEvening(h) {
  
}`, solution: `function lateEvening(h) {
  const d = new Date(2026, 0, 1);
  d.setHours(h + 5);
  return [d.getHours(), d.getDate() === 2];
}`, test: 'return jsx({"f":"lateEvening","args":["20","10"],"src":[["/\\\\.setHours\\\\(/","Use `setHours` here","Yahan `setHours` use karo"]]},["[1, true]","[15, false]"]);' } },
    { exercise: { task: { en: `Write the function \`isoDay\`. \`toISOString\`: The date part of milliseconds in world time.

- \`isoDay(0)\` → \`"1970-01-01"\`
- \`isoDay(1767225600000)\` → \`"2026-01-01"\``, hi: `Function \`isoDay\` likho. \`toISOString\`: Milliseconds ka date part, world time.

- \`isoDay(0)\` → \`"1970-01-01"\`
- \`isoDay(1767225600000)\` → \`"2026-01-01"\`` }, starter: `function isoDay(ms) {
  
}`, solution: `function isoDay(ms) {
  return new Date(ms).toISOString().slice(0, 10);
}`, test: 'return jsx({"f":"isoDay","args":["0","1767225600000"],"src":[["/\\\\.toISOString\\\\(/","Use `toISOString` here","Yahan `toISOString` use karo"]]},["\\"1970-01-01\\"","\\"2026-01-01\\""]);' } },
    { exercise: { task: { en: `Write the function \`searchLink\`. \`encodeURIComponent\`: A safe search link \`/search?q=…\`.

- \`searchLink('tea & milk?')\` → \`"/search?q=tea%20%26%20milk%3F"\`
- \`searchLink('a')\` → \`"/search?q=a"\``, hi: `Function \`searchLink\` likho. \`encodeURIComponent\`: Safe search link \`/search?q=…\`.

- \`searchLink('tea & milk?')\` → \`"/search?q=tea%20%26%20milk%3F"\`
- \`searchLink('a')\` → \`"/search?q=a"\`` }, starter: `function searchLink(q) {
  
}`, solution: `function searchLink(q) {
  return \`/search?q=\${encodeURIComponent(q)}\`;
}`, test: `return jsx({"f":"searchLink","args":["'tea & milk?'","'a'"],"src":[["/encodeURIComponent/","Use \`encodeURIComponent\` here","Yahan \`encodeURIComponent\` use karo"]]},["\\"/search?q=tea%20%26%20milk%3F\\"","\\"/search?q=a\\""]);` } },
    { exercise: { task: { en: `Write the function \`fromLink\`. \`decodeURIComponent\`: The search text from \`/search?q=…\` back.

- \`fromLink('/search?q=tea%20%26%20milk')\` → \`"tea & milk"\`
- \`fromLink('/search?q=a')\` → \`"a"\``, hi: `Function \`fromLink\` likho. \`decodeURIComponent\`: \`/search?q=…\` se search text wapas.

- \`fromLink('/search?q=tea%20%26%20milk')\` → \`"tea & milk"\`
- \`fromLink('/search?q=a')\` → \`"a"\`` }, starter: `function fromLink(u) {
  
}`, solution: `function fromLink(u) {
  return decodeURIComponent(u.split('q=')[1]);
}`, test: `return jsx({"f":"fromLink","args":["'/search?q=tea%20%26%20milk'","'/search?q=a'"],"src":[["/decodeURIComponent/","Use \`decodeURIComponent\` here","Yahan \`decodeURIComponent\` use karo"]]},["\\"tea & milk\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`queryOf\`. \`new URLSearchParams\`: The value of a parameter in \`a=1&b=2\`, or null.

- \`queryOf('a=1&b=2', 'b')\` → \`"2"\`
- \`queryOf('a=1', 'x')\` → \`null\``, hi: `Function \`queryOf\` likho. \`new URLSearchParams\`: \`a=1&b=2\` mein parameter ki value, ya null.

- \`queryOf('a=1&b=2', 'b')\` → \`"2"\`
- \`queryOf('a=1', 'x')\` → \`null\`` }, starter: `function queryOf(q, key) {
  
}`, solution: `function queryOf(q, key) {
  return new URLSearchParams(q).get(key);
}`, test: `return jsx({"f":"queryOf","args":["'a=1&b=2', 'b'","'a=1', 'x'"],"src":[["/new URLSearchParams/","Use \`new URLSearchParams\` here","Yahan \`new URLSearchParams\` use karo"]]},["\\"2\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`hostOf\`. \`new URL\`: The host name of an address.

- \`hostOf('https://shop.tea.in:8080/a?b=1')\` → \`"shop.tea.in"\`
- \`hostOf('http://a.b/')\` → \`"a.b"\``, hi: `Function \`hostOf\` likho. \`new URL\`: Address ka host naam.

- \`hostOf('https://shop.tea.in:8080/a?b=1')\` → \`"shop.tea.in"\`
- \`hostOf('http://a.b/')\` → \`"a.b"\`` }, starter: `function hostOf(u) {
  
}`, solution: `function hostOf(u) {
  return new URL(u).hostname;
}`, test: `return jsx({"f":"hostOf","args":["'https://shop.tea.in:8080/a?b=1'","'http://a.b/'"],"src":[["/new URL\\\\(/","Use \`new URL\` here","Yahan \`new URL\` use karo"]]},["\\"shop.tea.in\\"","\\"a.b\\""]);` } },
    { exercise: { task: { en: `Write the function \`toBasic\`. \`btoa\`: The header \`Basic …\` for name and password: Base64 of \`name:password\`.

- \`toBasic('mia', 'tea')\` → \`"Basic bWlhOnRlYQ=="\`
- \`toBasic('a', 'b')\` → \`"Basic YTpi"\``, hi: `Function \`toBasic\` likho. \`btoa\`: Naam aur password ka header \`Basic …\`: \`name:password\` ka Base64.

- \`toBasic('mia', 'tea')\` → \`"Basic bWlhOnRlYQ=="\`
- \`toBasic('a', 'b')\` → \`"Basic YTpi"\`` }, starter: `function toBasic(n, p) {
  
}`, solution: `function toBasic(n, p) {
  return \`Basic \${btoa(\`\${n}:\${p}\`)}\`;
}`, test: `return jsx({"f":"toBasic","args":["'mia', 'tea'","'a', 'b'"],"src":[["/btoa\\\\(/","Use \`btoa\` here","Yahan \`btoa\` use karo"]]},["\\"Basic bWlhOnRlYQ==\\"","\\"Basic YTpi\\""]);` } },
    { exercise: { task: { en: `Write the function \`fromBasic\`. \`atob\`: Read name and password from \`Basic …\`.

- \`fromBasic('Basic bWlhOnRlYQ==')\` → \`["mia", "tea"]\`
- \`fromBasic('Basic YTpi')\` → \`["a", "b"]\``, hi: `Function \`fromBasic\` likho. \`atob\`: \`Basic …\` se naam aur password.

- \`fromBasic('Basic bWlhOnRlYQ==')\` → \`["mia", "tea"]\`
- \`fromBasic('Basic YTpi')\` → \`["a", "b"]\`` }, starter: `function fromBasic(h) {
  
}`, solution: `function fromBasic(h) {
  return atob(h.split(' ')[1]).split(':');
}`, test: `return jsx({"f":"fromBasic","args":["'Basic bWlhOnRlYQ=='","'Basic YTpi'"],"src":[["/atob\\\\(/","Use \`atob\` here","Yahan \`atob\` use karo"]]},["[\\"mia\\", \\"tea\\"]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`bytesNeeded\`. \`new TextEncoder\`: How many bytes does a text need in UTF-8 (\`₹\` 3, \`😀\` 4)?

- \`bytesNeeded('₹5')\` → \`4\`
- \`bytesNeeded('😀')\` → \`4\``, hi: `Function \`bytesNeeded\` likho. \`new TextEncoder\`: UTF-8 mein text ko kitne bytes (\`₹\` 3, \`😀\` 4)?

- \`bytesNeeded('₹5')\` → \`4\`
- \`bytesNeeded('😀')\` → \`4\`` }, starter: `function bytesNeeded(t) {
  
}`, solution: `function bytesNeeded(t) {
  return new TextEncoder().encode(t).length;
}`, test: `return jsx({"f":"bytesNeeded","args":["'₹5'","'😀'","'tea'"],"src":[["/new TextEncoder/","Use \`new TextEncoder\` here","Yahan \`new TextEncoder\` use karo"]]},["4","4","3"]);` } },
    { exercise: { task: { en: `Write the function \`textFromBytes\`. \`new TextDecoder\`: UTF-8 bytes back to text.

- \`textFromBytes([226, 130, 185, 53])\` → \`"₹5"\`
- \`textFromBytes([])\` → \`""\``, hi: `Function \`textFromBytes\` likho. \`new TextDecoder\`: UTF-8 bytes se text.

- \`textFromBytes([226, 130, 185, 53])\` → \`"₹5"\`
- \`textFromBytes([])\` → \`""\`` }, starter: `function textFromBytes(b) {
  
}`, solution: `function textFromBytes(b) {
  return new TextDecoder().decode(new Uint8Array(b));
}`, test: 'return jsx({"f":"textFromBytes","args":["[226, 130, 185, 53]","[]"],"src":[["/new TextDecoder/","Use `new TextDecoder` here","Yahan `new TextDecoder` use karo"]]},["\\"₹5\\"","\\"\\""]);' } },
    { exercise: { task: { en: `Write the function \`secretKey\`. \`Symbol\`: Store \`value\` under a symbol: it does not appear in JSON. \`[JSON, value]\`

- \`secretKey(5)\` → \`["{\\"a\\":1}", 5]\`
- \`secretKey('x')\` → \`["{\\"a\\":1}", "x"]\``, hi: `Function \`secretKey\` likho. \`Symbol\`: \`value\` symbol ke neeche rakho: JSON mein nahi dikhti. \`[JSON, value]\`

- \`secretKey(5)\` → \`["{\\"a\\":1}", 5]\`
- \`secretKey('x')\` → \`["{\\"a\\":1}", "x"]\`` }, starter: `function secretKey(value) {
  
}`, solution: `function secretKey(value) {
  const key = Symbol('secret');
  const o = { a: 1, [key]: value };
  return [JSON.stringify(o), o[key]];
}`, test: `return jsx({"f":"secretKey","args":["5","'x'"],"src":[["/Symbol\\\\(/","Use \`Symbol\` here","Yahan \`Symbol\` use karo"]]},["[\\"{\\\\\\"a\\\\\\":1}\\", 5]","[\\"{\\\\\\"a\\\\\\":1}\\", \\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`whichError\`. \`instanceof\`: \`'range'\`, \`'type'\` or \`'other'\` for an error object.

- \`whichError(new RangeError('a'))\` → \`"range"\`
- \`whichError(new TypeError('b'))\` → \`"type"\``, hi: `Function \`whichError\` likho. \`instanceof\`: Error object ke liye \`'range'\`, \`'type'\` ya \`'other'\`.

- \`whichError(new RangeError('a'))\` → \`"range"\`
- \`whichError(new TypeError('b'))\` → \`"type"\`` }, starter: `function whichError(e) {
  
}`, solution: `function whichError(e) {
  return e instanceof RangeError
    ? 'range'
    : e instanceof TypeError
      ? 'type'
      : 'other';
}`, test: `return jsx({"f":"whichError","args":["new RangeError('a')","new TypeError('b')","new Error('c')"],"src":[["/instanceof/","Use \`instanceof\` here","Yahan \`instanceof\` use karo"]]},["\\"range\\"","\\"type\\"","\\"other\\""]);` } },
  ],
};
