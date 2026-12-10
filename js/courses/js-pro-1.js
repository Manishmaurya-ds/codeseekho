// JavaScript, part 1: the core language in depth. Original lessons.
// Code is written with String.raw. Inside it, ‹ stands for a backtick and ¤{ for ${ (so template literals survive).
const c = (s, ...v) => String.raw(s, ...v).replaceAll('‹', '`').replaceAll('¤{', '${');

export const coreA = {
  title: { en: 'The language in depth', hi: 'Language gehraai se' },
  lessons: [
    {
      id: 'datatypes-coercion',
      title: { en: 'Types, typeof and type conversion', hi: 'Types, typeof aur type conversion' },
      blocks: [
        { en: `JavaScript has seven **primitive** types and one **object** type:

| Type | Example | \`typeof\` |
|---|---|---|
| string | \`"hi"\`, \`'hi'\`, template literals | \`"string"\` |
| number | \`42\`, \`3.14\`, \`NaN\`, \`Infinity\` | \`"number"\` |
| bigint | \`9007199254740993n\` | \`"bigint"\` |
| boolean | \`true\`, \`false\` | \`"boolean"\` |
| undefined | a variable with no value yet | \`"undefined"\` |
| null | "no value", set on purpose | \`"object"\` (a famous old bug) |
| symbol | \`Symbol("id")\` | \`"symbol"\` |
| object | \`{}\`, \`[]\`, \`new Date()\`, functions | \`"object"\` (functions: \`"function"\`) |

So \`typeof\` can't tell arrays or null apart: use \`Array.isArray(x)\` and \`x === null\`.

**Special numbers**: \`NaN\` ("not a number", the result of \`"abc" * 2\`) is not equal even to itself; test with \`Number.isNaN(x)\`. \`Infinity\` comes from \`1 / 0\`. Integers are exact only up to \`Number.MAX_SAFE_INTEGER\` (about 9 quadrillion); beyond that use BigInt.`,
          hi: `JavaScript mein saat **primitive** types aur ek **object** type hai:

| Type | Example | \`typeof\` |
|---|---|---|
| string | \`"hi"\`, \`'hi'\`, template literals | \`"string"\` |
| number | \`42\`, \`3.14\`, \`NaN\`, \`Infinity\` | \`"number"\` |
| bigint | \`9007199254740993n\` | \`"bigint"\` |
| boolean | \`true\`, \`false\` | \`"boolean"\` |
| undefined | jis variable ki abhi value nahi | \`"undefined"\` |
| null | "koi value nahi", jaan-boojh kar | \`"object"\` (ek purana mashhoor bug) |
| symbol | \`Symbol("id")\` | \`"symbol"\` |
| object | \`{}\`, \`[]\`, \`new Date()\`, functions | \`"object"\` (functions: \`"function"\`) |

Isliye \`typeof\` arrays aur null ko alag nahi bata sakta: \`Array.isArray(x)\` aur \`x === null\` use karo.

**Khaas numbers**: \`NaN\` ("not a number", \`"abc" * 2\` ka result) khud ke barabar bhi nahi hota; \`Number.isNaN(x)\` se check karo. \`1 / 0\` se \`Infinity\` aata hai. Integers sirf \`Number.MAX_SAFE_INTEGER\` (lagbhag 9 quadrillion) tak bilkul sahi rehte hain; usse aage BigInt use karo.` },
        { code: c`const values = [42, "42", true, null, undefined, [1, 2], { a: 1 }, () => {}, 10n, Symbol("id")];
for (const v of values) {
  console.log(String(v).padEnd(16), typeof v);
}
console.log("Array.isArray([1, 2]):", Array.isArray([1, 2]));
console.log("NaN === NaN:", NaN === NaN, "| Number.isNaN(NaN):", Number.isNaN(NaN));
console.log("Biggest safe integer:", Number.MAX_SAFE_INTEGER);
console.log("2 ** 53 + 1 as number:", 2 ** 53 + 1, "| as BigInt:", 2n ** 53n + 1n);` },
        { en: `**Truthy and falsy**: in an \`if\`, these eight values count as false: \`false\`, \`0\`, \`-0\`, \`0n\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`. Everything else is truthy, including \`"0"\`, \`"false"\`, \`[]\` and \`{}\`.

**Conversion**
- Explicit (clear, prefer it): \`Number("42")\`, \`parseInt("42px")\` → 42, \`parseFloat("3.5kg")\`, \`String(99)\`, \`Boolean(x)\` or \`!!x\`, unary \`+"7"\`.
- Implicit (JavaScript guesses): \`+\` with a string joins text (\`"5" + 3\` is \`"53"\`), while \`-\`, \`*\`, \`/\` turn strings into numbers (\`"5" * "2"\` is \`10\`).

**\`==\` vs \`===\`**: \`===\` compares value **and** type. \`==\` converts first, which gives odd results (\`0 == ""\` is true, \`"1" == 1\` is true). Always use \`===\` and \`!==\`. The one handy use of \`==\`: \`x == null\` is true for both \`null\` and \`undefined\`.`,
          hi: `**Truthy aur falsy**: \`if\` mein ye aath values false maani jaati hain: \`false\`, \`0\`, \`-0\`, \`0n\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`. Baaki sab truthy hai, \`"0"\`, \`"false"\`, \`[]\` aur \`{}\` bhi.

**Conversion**
- Explicit (saaf, yahi chuno): \`Number("42")\`, \`parseInt("42px")\` → 42, \`parseFloat("3.5kg")\`, \`String(99)\`, \`Boolean(x)\` ya \`!!x\`, unary \`+"7"\`.
- Implicit (JavaScript andaaza lagati hai): string ke saath \`+\` text jodta hai (\`"5" + 3\` = \`"53"\`), jabki \`-\`, \`*\`, \`/\` strings ko number bana dete hain (\`"5" * "2"\` = \`10\`).

**\`==\` vs \`===\`**: \`===\` value **aur** type dono compare karta hai. \`==\` pehle convert karta hai, jisse ajeeb results aate hain (\`0 == ""\` true, \`"1" == 1\` true). Hamesha \`===\` aur \`!==\` use karo. \`==\` ka ek kaam ka use: \`x == null\` \`null\` aur \`undefined\` dono ke liye true hai.` },
        { code: c`console.log("5" + 3, "5" - 3, "5" * "2", true + 1, [] + []);
console.log(Number("42"), Number(""), Number("12abc"), parseInt("12abc"), parseFloat("3.5kg"));
console.log(+"7", String(99) + "!", Boolean(""), !!"0", !![]);

for (const v of [0, "0", "", " ", [], null, NaN, "false"]) {
  console.log(JSON.stringify(v), v ? "truthy" : "falsy");
}
console.log("1 == 1:", "1" == 1, "| '1' === 1:", "1" === 1);
console.log("null == undefined:", null == undefined, "| null === undefined:", null === undefined);` },
        {
          exercise: {
            task: { en: '`typeof` says "object" for both `null` and arrays. Print one line per value: its real kind, using `null` for null, `array` for arrays, and `typeof` for everything else.', hi: '`typeof` `null` aur arrays dono ke liye "object" kehta hai. Har value ke liye ek line print karo: uska asli type, null ke liye `null`, arrays ke liye `array`, baaki sab ke liye `typeof`.' },
            starter: 'const values = [42, "hi", true, null, [1, 2], { a: 1 }, undefined];\nfor (const v of values) {\n  console.log(typeof v);\n}\n',
            expect: 'number\nstring\nboolean\nnull\narray\nobject\nundefined',
            solution: 'const values = [42, "hi", true, null, [1, 2], { a: 1 }, undefined];\nfor (const v of values) {\n  if (v === null) console.log("null");\n  else if (Array.isArray(v)) console.log("array");\n  else console.log(typeof v);\n}',
          },
        },
      ],
    },
    {
      id: 'strings-deep',
      title: { en: 'Strings in depth: methods, templates and escapes', hi: 'Strings gehraai se: methods, templates aur escapes' },
      blocks: [
        { en: `Strings can't be changed in place; every method returns a **new** string.

| Job | Methods |
|---|---|
| Size and characters | \`.length\`, \`s[0]\`, \`s.at(-1)\` (last), \`s.charCodeAt(0)\` |
| Search | \`includes\`, \`startsWith\`, \`endsWith\`, \`indexOf\` (−1 if missing), \`lastIndexOf\` |
| Cut | \`slice(start, end)\` (negatives count from the end), \`substring\`, \`split(",")\` → array |
| Change | \`toUpperCase\`, \`toLowerCase\`, \`trim\`, \`trimStart\`, \`padStart(5, "0")\`, \`padEnd\`, \`repeat(3)\` |
| Replace | \`replace(a, b)\` (first match), \`replaceAll(a, b)\`, or a regex with \`/g\` |
| Compare | \`===\`, and \`a.localeCompare(b)\` for alphabetical sorting in any language |

Loop over characters with \`for (const ch of s)\`: it handles emoji correctly, while \`s.length\` counts some emoji as 2.`,
          hi: `Strings ko jagah par badla nahi ja sakta; har method ek **nayi** string deta hai.

| Kaam | Methods |
|---|---|
| Size aur characters | \`.length\`, \`s[0]\`, \`s.at(-1)\` (aakhri), \`s.charCodeAt(0)\` |
| Dhundhna | \`includes\`, \`startsWith\`, \`endsWith\`, \`indexOf\` (na mile to −1), \`lastIndexOf\` |
| Kaatna | \`slice(start, end)\` (negative end se ginte hain), \`substring\`, \`split(",")\` → array |
| Badalna | \`toUpperCase\`, \`toLowerCase\`, \`trim\`, \`trimStart\`, \`padStart(5, "0")\`, \`padEnd\`, \`repeat(3)\` |
| Replace | \`replace(a, b)\` (pehla match), \`replaceAll(a, b)\`, ya \`/g\` wala regex |
| Compare | \`===\`, aur kisi bhi bhasha mein alphabetical sorting ke liye \`a.localeCompare(b)\` |

Characters par \`for (const ch of s)\` se loop karo: ye emoji ko sahi sambhalta hai, jabki \`s.length\` kuch emoji ko 2 ginta hai.` },
        { code: c`const s = "  Learn JavaScript on CodeSeekho  ";
const t = s.trim();
console.log(JSON.stringify(t), t.length);
console.log(t.toUpperCase(), "|", t.toLowerCase());
console.log(t.includes("Script"), t.startsWith("Learn"), t.endsWith("!"));
console.log(t.indexOf("on"), t.indexOf("Python"));          // -1 = not found
console.log(t.slice(6, 16), "|", t.slice(-10), "|", t.at(-1));
console.log(t.split(" "));
console.log("a-b-c".replace("-", "+"), "a-b-c".replaceAll("-", "+"));
console.log("7".padStart(3, "0"), "ab".repeat(3), "Ok".padEnd(6, ".") + "|");
console.log(["kela", "aam", "Seb"].sort((a, b) => a.localeCompare(b)));
const emoji = "hi😀";
console.log(emoji.length, [...emoji].length);              // 4 vs 3 characters` },
        { en: `**Template literals** use backticks: they span lines and insert any expression with \`\${ }\`. A **tagged template** passes the pieces to a function first, useful for escaping or formatting.

**Escape sequences** inside quotes: \`\\n\` new line, \`\\t\` tab, \`\\\\\` a backslash, \`\\'\` and \`\\"\` quotes, \`\\u20B9\` or \`\\u{1F600}\` any Unicode character. \`String.raw\` keeps backslashes as typed.`,
          hi: `**Template literals** backticks use karte hain: kai lines tak chal sakte hain aur \`\${ }\` se koi bhi expression daal sakte hain. **Tagged template** pehle tukde ek function ko deta hai, escaping ya formatting ke liye kaam ka.

Quotes ke andar **escape sequences**: \`\\n\` nayi line, \`\\t\` tab, \`\\\\\` backslash, \`\\'\` aur \`\\"\` quotes, \`\\u20B9\` ya \`\\u{1F600}\` koi bhi Unicode character. \`String.raw\` backslashes ko jaise likha waise rakhta hai.` },
        { code: c`const name = "Diya", marks = 92;
console.log(‹¤{name} scored ¤{marks} (¤{marks >= 90 ? "A+" : "A"})‹);
const card = ‹
Name : ¤{name}
Total: ¤{marks * 5}‹;
console.log(card);

console.log("Line 1\nLine 2\tTabbed", "\u20B9", "\u{1F600}", 'It\'s', "say \"hi\"");
console.log(String.raw‹C:\new\folder‹);

// A tagged template: highlight every value
function shout(strings, ...values) {
  return strings.reduce((out, str, i) => out + str + (i < values.length ? String(values[i]).toUpperCase() : ""), "");
}
console.log(shout‹hello ¤{name}, you got ¤{"full"} marks‹);` },
        {
          exercise: {
            task: { en: 'Write `initials(name)` that returns the uppercase first letter of every word. Extra spaces must not break it: `initials("  arjun   reddy ")` is `"AR"`.', hi: '`initials(name)` likho jo har word ka pehla letter uppercase mein lautaye. Extra spaces se kuch na toote: `initials("  arjun   reddy ")` = `"AR"`.' },
            starter: 'function initials(name) {\n  // split into words, take the first letters\n}\nconsole.log(initials("priya kumari maurya"));\n',
            test: "return typeof initials === 'function' && initials('priya kumari maurya') === 'PKM' && initials('  arjun   reddy ') === 'AR' && initials('zoya') === 'Z';",
            solution: 'function initials(name) {\n  return name.trim().split(/\\s+/).map((w) => w[0].toUpperCase()).join("");\n}\nconsole.log(initials("priya kumari maurya"));',
          },
        },
      ],
    },
    {
      id: 'numbers-math',
      title: { en: 'Numbers and the Math object', hi: 'Numbers aur Math object' },
      blocks: [
        { en: `All ordinary numbers are 64-bit floating point, so decimals are stored in binary and some can't be exact: \`0.1 + 0.2\` is \`0.30000000000000004\`. For money, count in the smallest unit (paise) as integers, or round when you **display**: \`(0.1 + 0.2).toFixed(2)\`.

Useful pieces:
- \`toFixed(2)\` (string with 2 decimals), \`toPrecision\`, \`toString(2)\` (binary), \`Number.isInteger\`, \`Number.isFinite\`.
- \`parseInt("ff", 16)\` reads other bases. Always give the base.
- \`%\` is the remainder (\`-7 % 3\` is \`-1\`); \`**\` is power.
- \`new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" })\` formats ₹1,23,456.50 the Indian way.`,
          hi: `Saare aam numbers 64-bit floating point hain, isliye decimals binary mein store hote hain aur kuch bilkul sahi nahi ban paate: \`0.1 + 0.2\` = \`0.30000000000000004\`. Paison ke liye sabse chhoti unit (paise) mein integers gino, ya **dikhate waqt** round karo: \`(0.1 + 0.2).toFixed(2)\`.

Kaam ki cheezein:
- \`toFixed(2)\` (2 decimals wali string), \`toPrecision\`, \`toString(2)\` (binary), \`Number.isInteger\`, \`Number.isFinite\`.
- \`parseInt("ff", 16)\` doosre bases padhta hai. Base hamesha do.
- \`%\` remainder hai (\`-7 % 3\` = \`-1\`); \`**\` power.
- \`new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" })\` ₹1,23,456.50 Indian tareeke se format karta hai.` },
        { code: c`console.log(0.1 + 0.2, (0.1 + 0.2).toFixed(2), (0.1 * 100 + 0.2 * 100) / 100);
console.log((255).toString(2), (255).toString(16), parseInt("ff", 16), parseInt("0101", 2));
console.log(Number.isInteger(5.0), Number.isInteger(5.5), 7 % 3, -7 % 3, 2 ** 10);

console.log(Math.round(4.5), Math.floor(4.9), Math.ceil(4.1), Math.trunc(-4.9));
console.log(Math.max(3, 9, 2), Math.min(...[5, 1, 8]), Math.abs(-12), Math.sign(-3));
console.log(Math.sqrt(144), Math.cbrt(27), Math.hypot(3, 4), Math.PI.toFixed(4));
console.log(Math.sin(Math.PI / 2), Math.log10(1000), Math.log2(8));

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
console.log(inr.format(123456.5), new Intl.NumberFormat("en-IN").format(9876543));
console.log(12345678901234567890n * 2n);` },
        { en: `\`Math.random()\` returns a decimal from 0 (included) up to 1 (not included). To get a whole number between \`min\` and \`max\` **including both**:

\`Math.floor(Math.random() * (max - min + 1)) + min\`

For anything secret (tokens, OTPs) use \`crypto.getRandomValues\` or \`crypto.randomUUID()\` instead; \`Math.random\` is predictable.`,
          hi: `\`Math.random()\` 0 (shaamil) se 1 (shaamil nahi) tak ek decimal deta hai. \`min\` aur \`max\` ke beech, **dono shaamil**, poora number paane ke liye:

\`Math.floor(Math.random() * (max - min + 1)) + min\`

Kuch bhi secret (tokens, OTP) ke liye \`crypto.getRandomValues\` ya \`crypto.randomUUID()\` use karo; \`Math.random\` ka andaaza lagaya ja sakta hai.` },
        {
          exercise: {
            task: { en: 'Write `randInt(min, max)` that returns a random **whole** number from `min` to `max`, both included. A dice `randInt(1, 6)` must be able to give all six values.', hi: '`randInt(min, max)` likho jo `min` se `max` tak (dono shaamil) random **poora** number de. Dice `randInt(1, 6)` se chhahon values aa sakni chahiye.' },
            starter: 'function randInt(min, max) {\n  return Math.random() * max;\n}\nconsole.log(randInt(1, 6));\n',
            test: 'if (typeof randInt !== "function") return false; const seen = new Set(); for (let i = 0; i < 3000; i++) { const r = randInt(1, 6); if (!Number.isInteger(r) || r < 1 || r > 6) return false; seen.add(r); } for (let i = 0; i < 500; i++) { const r = randInt(-2, 2); if (r < -2 || r > 2) return false; } return seen.size === 6;',
            solution: 'function randInt(min, max) {\n  return Math.floor(Math.random() * (max - min + 1)) + min;\n}\nconsole.log(randInt(1, 6));',
          },
        },
      ],
    },
    {
      id: 'operators-deep',
      title: { en: 'Operators: logical, nullish, optional chaining, bitwise', hi: 'Operators: logical, nullish, optional chaining, bitwise' },
      blocks: [
        { en: `**Logical operators return values**, not just true/false:
- \`a || b\` gives \`a\` if it is truthy, otherwise \`b\`: a default value.
- \`a && b\` gives \`a\` if it is falsy, otherwise \`b\`: "do b only if a".
- \`a ?? b\` (**nullish coalescing**) gives \`b\` only when \`a\` is \`null\` or \`undefined\`. Unlike \`||\`, it keeps \`0\` and \`""\`, which are often valid values.

**Optional chaining** \`?.\` stops and returns \`undefined\` instead of crashing when something in the chain is missing: \`user?.address?.city\`, \`list?.[0]\`, \`obj.method?.()\`.

**Assignment shortcuts**: \`+=\`, \`-=\`, \`*=\`, \`**=\`, and the logical ones \`x ||= 5\`, \`x &&= y\`, \`x ??= "default"\`.

**Increment**: \`i++\` returns the old value then adds; \`++i\` adds first then returns.`,
          hi: `**Logical operators values lautate hain**, sirf true/false nahi:
- \`a || b\` agar \`a\` truthy hai to \`a\`, warna \`b\`: default value.
- \`a && b\` agar \`a\` falsy hai to \`a\`, warna \`b\`: "a ho tabhi b karo".
- \`a ?? b\` (**nullish coalescing**) \`b\` sirf tab deta hai jab \`a\` \`null\` ya \`undefined\` ho. \`||\` ke ulat ye \`0\` aur \`""\` ko rakhta hai, jo aksar sahi values hoti hain.

**Optional chaining** \`?.\` chain mein kuch missing ho to crash hone ki jagah ruk kar \`undefined\` deta hai: \`user?.address?.city\`, \`list?.[0]\`, \`obj.method?.()\`.

**Assignment shortcuts**: \`+=\`, \`-=\`, \`*=\`, \`**=\`, aur logical wale \`x ||= 5\`, \`x &&= y\`, \`x ??= "default"\`.

**Increment**: \`i++\` purani value lautata hai phir badhata hai; \`++i\` pehle badhata hai phir lautata hai.` },
        { code: c`const settings = { volume: 0, name: "", theme: null };
console.log(settings.volume || 50, "|", settings.volume ?? 50);   // 50 | 0
console.log(settings.name || "Guest", "|", JSON.stringify(settings.name ?? "Guest"));
console.log(settings.theme ?? "light");

const user = { name: "Kabir", address: { city: "Amritsar" }, greet() { return "Hi!"; } };
const guest = { name: "Guest" };
console.log(user.address?.city, guest.address?.city, guest.greet?.(), user.greet?.());

let isLoggedIn = true;
isLoggedIn && console.log("Show the dashboard");      // runs only if true

let count;
count ??= 10;   // only sets when null/undefined
count += 5;
console.log(count);

let i = 5;
console.log(i++, i, ++i, i);                          // 5 6 7 7
console.log(typeof user, "name" in user, user instanceof Object);
console.log(5 > 3 ? "yes" : "no", (1, 2, 3));        // ternary, comma operator` },
        { en: `**Bitwise operators** work on the 32-bit binary form of numbers: \`&\` (AND), \`|\` (OR), \`^\` (XOR), \`~\` (NOT), \`<<\` and \`>>\` (shift). Everyday uses: checking odd numbers with \`n & 1\`, packing several on/off **flags** into one number, and \`x | 0\` or \`~~x\` to drop decimals quickly. \`~\` turns \`-1\` into \`0\`, so old code wrote \`if (~s.indexOf("x"))\`; today \`s.includes("x")\` is clearer.

When in doubt about **precedence** (\`*\` before \`+\`, \`&&\` before \`||\`), add parentheses: they cost nothing and help the reader.`,
          hi: `**Bitwise operators** numbers ke 32-bit binary roop par kaam karte hain: \`&\` (AND), \`|\` (OR), \`^\` (XOR), \`~\` (NOT), \`<<\` aur \`>>\` (shift). Roz ke kaam: \`n & 1\` se odd number check karna, kai on/off **flags** ek number mein rakhna, aur \`x | 0\` ya \`~~x\` se jaldi decimals hatana. \`~\` \`-1\` ko \`0\` bana deta hai, isliye purana code \`if (~s.indexOf("x"))\` likhta tha; aaj \`s.includes("x")\` zyada saaf hai.

**Precedence** (\`+\` se pehle \`*\`, \`||\` se pehle \`&&\`) mein shak ho to brackets lagao: inka koi kharcha nahi aur padhne wale ki madad hoti hai.` },
        { code: c`console.log(5 & 3, 5 | 3, 5 ^ 3, ~5, 1 << 4, 32 >> 2);
console.log((5).toString(2), (3).toString(2), (5 & 3).toString(2));
for (const n of [4, 7]) console.log(n, n & 1 ? "odd" : "even");

// Permissions as flags
const READ = 1, WRITE = 2, DELETE = 4;       // 001, 010, 100
let perms = READ | WRITE;                     // 011
console.log("can write?", Boolean(perms & WRITE), "| can delete?", Boolean(perms & DELETE));
perms |= DELETE;                              // switch a flag on
perms &= ~WRITE;                              // switch a flag off
console.log("perms now:", perms.toString(2));
console.log(7.9 | 0, ~~-7.9, Math.trunc(-7.9));
console.log(2 + 3 * 4, (2 + 3) * 4, true || false && false);` },
        {
          exercise: {
            task: { en: 'Write `getCity(user)` that returns the user\'s `address.city`, or `"Unknown"` if the user, the address or the city is missing. Use `?.` and `??`.', hi: '`getCity(user)` likho jo user ka `address.city` lautaye, ya user, address ya city na ho to `"Unknown"`. `?.` aur `??` use karo.' },
            starter: 'function getCity(user) {\n  return user.address.city;\n}\n',
            test: "return getCity({ address: { city: 'Pune' } }) === 'Pune' && getCity({}) === 'Unknown' && getCity(null) === 'Unknown' && getCity({ address: {} }) === 'Unknown' && getCity({ address: { city: '' } }) === '';",
            solution: 'function getCity(user) {\n  return user?.address?.city ?? "Unknown";\n}',
          },
        },
      ],
    },
    {
      id: 'switch-loops-deep',
      title: { en: 'switch, and every kind of loop', hi: 'switch, aur har tarah ke loops' },
      blocks: [
        { en: `**switch** compares one value against many cases with \`===\`. Each case needs a \`break\`, otherwise it "falls through" into the next case, which you can use on purpose to group cases. \`default\` runs when nothing matches. \`switch (true)\` with conditions as cases is a tidy way to write ranges.

**Loops**
| Loop | Use it to |
|---|---|
| \`for (let i = 0; i < n; i++)\` | count, or when you need the index |
| \`while (cond)\` | repeat until something changes |
| \`do { } while (cond)\` | run the body **at least once** |
| \`for (const x of iterable)\` | go through **values** of arrays, strings, Maps, Sets |
| \`for (const key in obj)\` | go through **keys** of an object (avoid on arrays) |
| \`arr.forEach(fn)\` | call a function per item (can't \`break\`) |

\`break\` leaves a loop, \`continue\` skips to the next round, and a **label** (\`outer:\`) lets \`break outer\` leave nested loops at once.`,
          hi: `**switch** ek value ko kai cases se \`===\` se compare karta hai. Har case ko \`break\` chahiye, warna wo agle case mein "gir" jaata hai, jise cases ko group karne ke liye jaan-boojh kar use kar sakte ho. Kuch match na ho to \`default\` chalta hai. Conditions ko cases bana kar \`switch (true)\` ranges likhne ka saaf tareeka hai.

**Loops**
| Loop | Kab use karo |
|---|---|
| \`for (let i = 0; i < n; i++)\` | ginti, ya jab index chahiye |
| \`while (cond)\` | jab tak kuch badle tab tak dohrao |
| \`do { } while (cond)\` | body **kam se kam ek baar** chalao |
| \`for (const x of iterable)\` | arrays, strings, Maps, Sets ki **values** |
| \`for (const key in obj)\` | object ki **keys** (arrays par mat use karo) |
| \`arr.forEach(fn)\` | har item ke liye function (\`break\` nahi hota) |

\`break\` loop se bahar nikalta hai, \`continue\` agle round par jaata hai, aur **label** (\`outer:\`) se \`break outer\` nested loops se ek saath nikal jaata hai.` },
        { code: c`function grade(marks) {
  switch (true) {
    case marks >= 90: return "A+";
    case marks >= 75: return "A";
    case marks >= 40: return "Pass";
    default: return "Fail";
  }
}
console.log(grade(95), grade(80), grade(55), grade(12));

const fruit = "mango";
switch (fruit) {
  case "mango":
  case "banana":            // falls through: both share one result
    console.log(fruit, "is tropical");
    break;
  case "apple":
    console.log("apple");
    break;
  default:
    console.log("unknown fruit");
}

let tries = 0;
do { tries++; } while (tries < 0);           // body ran once even though the condition was false
console.log("tries:", tries);

for (const ch of "abc") console.log("char", ch);
const marks = { math: 90, hindi: 85 };
for (const subject in marks) console.log(subject, marks[subject]);
for (const [subject, m] of Object.entries(marks)) console.log(‹¤{subject}: ¤{m}‹);

outer: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (j === 2) continue;
    if (i * j === 6) break outer;
    console.log(i, j);
  }
}` },
        {
          exercise: {
            task: { en: 'Write `dayType(day)` with a `switch`: `"Saturday"` and `"Sunday"` give `"weekend"`, Monday to Friday give `"weekday"`, anything else gives `"invalid"`.', hi: '`switch` se `dayType(day)` likho: `"Saturday"` aur `"Sunday"` → `"weekend"`, Monday se Friday → `"weekday"`, baaki kuch bhi → `"invalid"`.' },
            starter: 'function dayType(day) {\n  switch (day) {\n\n  }\n}\n',
            test: "return dayType('Saturday') === 'weekend' && dayType('Sunday') === 'weekend' && ['Monday','Tuesday','Wednesday','Thursday','Friday'].every((d) => dayType(d) === 'weekday') && dayType('Funday') === 'invalid';",
            solution: 'function dayType(day) {\n  switch (day) {\n    case "Saturday":\n    case "Sunday":\n      return "weekend";\n    case "Monday":\n    case "Tuesday":\n    case "Wednesday":\n    case "Thursday":\n    case "Friday":\n      return "weekday";\n    default:\n      return "invalid";\n  }\n}',
          },
        },
      ],
    },
    {
      id: 'scope-hoisting',
      title: { en: 'Scope, hoisting, closures and strict mode', hi: 'Scope, hoisting, closures aur strict mode' },
      blocks: [
        { en: `**Scope** is where a variable can be seen.
- \`let\` and \`const\` are **block-scoped**: they live inside the nearest \`{ }\`.
- \`var\` is **function-scoped**: it ignores blocks like \`if\` and \`for\` and leaks out of them. That's one reason to avoid it.
- Inner functions can read variables of outer functions, never the other way round.

**Hoisting**: before running, JavaScript registers declarations. Function declarations can be called before the line they appear on. \`var\` exists early but is \`undefined\`. \`let\` and \`const\` exist but are in the **temporal dead zone**: touching them before their line throws a \`ReferenceError\`.

**Strict mode** (\`"use strict";\` at the top, automatic in modules and classes) turns silent mistakes into errors: assigning to an undeclared variable throws instead of creating a global.`,
          hi: `**Scope** wo jagah hai jahan variable dikhta hai.
- \`let\` aur \`const\` **block-scoped** hain: sabse paas ke \`{ }\` ke andar rehte hain.
- \`var\` **function-scoped** hai: \`if\` aur \`for\` jaise blocks ko ignore karke unse bahar nikal jaata hai. Isse bachne ki ek wajah ye bhi hai.
- Andar ke functions bahar ke functions ke variables padh sakte hain, ulta kabhi nahi.

**Hoisting**: chalne se pehle JavaScript declarations register karti hai. Function declarations apni line se pehle bhi call ho sakte hain. \`var\` pehle se hota hai lekin \`undefined\`. \`let\` aur \`const\` hote hain lekin **temporal dead zone** mein: unki line se pehle chhoone par \`ReferenceError\` aata hai.

**Strict mode** (sabse upar \`"use strict";\`, modules aur classes mein apne aap) chupchaap hone wali galtiyon ko errors bana deta hai: bina declare kiye variable ko assign karna global banane ki jagah error deta hai.` },
        { code: c`console.log(sayHi());                 // works: function declarations are hoisted
function sayHi() { return "hi from a hoisted function"; }

console.log(typeof early);           // "undefined": var is hoisted without its value
var early = 5;

try { console.log(later); } catch (e) { console.log(e.name + ":", e.message); }
let later = 10;

if (true) {
  var leaky = "var leaks out of blocks";
  let tidy = "let stays inside";
}
console.log(leaky, "|", typeof tidy);

function strictDemo() {
  "use strict";
  try { oops = 1; } catch (e) { console.log("strict mode:", e.message); }
}
strictDemo();` },
        { en: `A **closure** is a function together with the variables it remembers from where it was created. Even after the outer function returns, the inner one keeps access. That gives you **private state**: nothing outside can touch the variable except through the functions you return.

The classic bug: \`for (var i …)\` with a callback that runs later prints the final value every time, because there is only one \`var i\`. With \`let\`, each round gets its own \`i\`.`,
          hi: `**Closure** ek function hai jo apne bante waqt ke variables yaad rakhta hai. Bahar ka function return ho jaane ke baad bhi andar wale ki pahunch bani rehti hai. Isse **private state** milti hai: aapke lautaye functions ke alawa bahar koi us variable ko chhoo nahi sakta.

Classic bug: \`for (var i …)\` ke saath baad mein chalne wala callback har baar aakhri value print karta hai, kyunki \`var i\` ek hi hota hai. \`let\` ke saath har round ko apna \`i\` milta hai.` },
        { code: c`function makeGreeter(greeting) {
  return (name) => ‹¤{greeting}, ¤{name}!‹;      // remembers greeting
}
const namaste = makeGreeter("Namaste");
const hello = makeGreeter("Hello");
console.log(namaste("Meera"), hello("Sam"));

function makeBank(start) {
  let balance = start;                           // private
  return {
    deposit(n) { balance += n; return balance; },
    get balance() { return balance; },
  };
}
const acc = makeBank(100);
acc.deposit(50);
console.log("balance:", acc.balance, "| direct access:", acc.balance2);

for (var i = 1; i <= 3; i++) setTimeout(() => console.log("var i =", i), 0);
for (let j = 1; j <= 3; j++) setTimeout(() => console.log("let j =", j), 0);` },
        {
          exercise: {
            task: { en: 'Write `makeCounter()` that returns an object with `inc()` and `get()`. The count must be private, and each counter independent.', hi: '`makeCounter()` likho jo `inc()` aur `get()` wala object lautaye. Count private ho, aur har counter alag.' },
            starter: 'function makeCounter() {\n\n}\nconst a = makeCounter();\na.inc(); a.inc();\nconsole.log(a.get());\n',
            test: "const a = makeCounter(); a.inc(); a.inc(); a.inc(); const b = makeCounter(); b.inc(); return a.get() === 3 && b.get() === 1 && Object.keys(a).every((k) => typeof a[k] === 'function');",
            solution: 'function makeCounter() {\n  let count = 0;\n  return {\n    inc() { count++; },\n    get() { return count; },\n  };\n}\nconst a = makeCounter();\na.inc(); a.inc();\nconsole.log(a.get());',
          },
        },
      ],
    },
    {
      id: 'functions-deep',
      title: { en: 'Functions in depth: parameters, arrows and this', hi: 'Functions gehraai se: parameters, arrows aur this' },
      blocks: [
        { en: `Three ways to make a function:
- **Declaration**: \`function area(w, h) { return w * h; }\` (hoisted)
- **Expression**: \`const area = function (w, h) { … };\`
- **Arrow**: \`const area = (w, h) => w * h;\` One parameter needs no brackets: \`x => x * 2\`. A one-line body returns automatically; to return an object, wrap it: \`() => ({ ok: true })\`.

**Parameters**
- Defaults: \`function greet(name = "friend")\`.
- Rest: \`function total(...nums)\` collects any number of arguments into an array.
- Spread at the call: \`Math.max(...list)\`.
- Pass an object for many options and destructure it: \`function draw({ x = 0, y = 0, color = "red" } = {})\`.

Functions are values: store them, pass them to other functions (**callbacks**), and return them (**higher-order functions**). An **IIFE** \`(() => { … })()\` runs immediately and keeps its variables private.`,
          hi: `Function banane ke teen tareeke:
- **Declaration**: \`function area(w, h) { return w * h; }\` (hoisted)
- **Expression**: \`const area = function (w, h) { … };\`
- **Arrow**: \`const area = (w, h) => w * h;\` Ek parameter ho to brackets nahi chahiye: \`x => x * 2\`. Ek line ki body apne aap return karti hai; object lautana ho to lapeto: \`() => ({ ok: true })\`.

**Parameters**
- Defaults: \`function greet(name = "friend")\`.
- Rest: \`function total(...nums)\` kitne bhi arguments ko array mein jama karta hai.
- Call par spread: \`Math.max(...list)\`.
- Kai options ho to object bhejo aur destructure karo: \`function draw({ x = 0, y = 0, color = "red" } = {})\`.

Functions values hain: unhe store karo, doosre functions ko do (**callbacks**), aur lautao (**higher-order functions**). **IIFE** \`(() => { … })()\` turant chalta hai aur apne variables private rakhta hai.` },
        { code: c`function greet(name = "friend", greeting = "Namaste") {
  return ‹¤{greeting}, ¤{name}!‹;
}
console.log(greet(), greet("Riya"), greet("Riya", "Hello"));

const total = (...nums) => nums.reduce((s, n) => s + n, 0);
console.log(total(), total(5), total(1, 2, 3, 4));

const point = (x, y) => ({ x, y });          // object needs brackets
console.log(point(3, 4));

function draw({ shape = "circle", color = "red", size = 10 } = {}) {
  return ‹¤{color} ¤{shape} of size ¤{size}‹;
}
console.log(draw(), "|", draw({ color: "blue", size: 30 }));

const twice = (fn) => (x) => fn(fn(x));       // takes and returns functions
const addTen = (x) => x + 10;
console.log(twice(addTen)(1));

(() => {
  const secret = "only inside the IIFE";
  console.log(secret);
})();` },
        { en: `**\`this\`** depends on **how** a function is called, not where it is written:

| Call | \`this\` is |
|---|---|
| \`obj.method()\` | \`obj\` |
| \`plainFunction()\` | \`undefined\` in strict mode (the global object otherwise) |
| \`new Thing()\` | the new object |
| arrow function | whatever \`this\` was **outside** it (arrows have no own \`this\`) |
| \`fn.call(obj, a, b)\` / \`fn.apply(obj, [a, b])\` | \`obj\`, called right now |
| \`fn.bind(obj)\` | returns a new function that always uses \`obj\` |

The usual trap: passing \`obj.method\` as a callback loses \`obj\`. Fix it with \`bind\` or an arrow function.`,
          hi: `**\`this\`** is baat par nirbhar hai ki function **kaise** call hua, ye nahi ki kahan likha gaya:

| Call | \`this\` kya hai |
|---|---|
| \`obj.method()\` | \`obj\` |
| \`plainFunction()\` | strict mode mein \`undefined\` (warna global object) |
| \`new Thing()\` | naya object |
| arrow function | jo \`this\` uske **bahar** tha (arrows ka apna \`this\` nahi hota) |
| \`fn.call(obj, a, b)\` / \`fn.apply(obj, [a, b])\` | \`obj\`, abhi turant call |
| \`fn.bind(obj)\` | naya function jo hamesha \`obj\` use kare |

Aam jaal: \`obj.method\` ko callback ki tarah dene se \`obj\` kho jaata hai. \`bind\` ya arrow function se theek karo.` },
        { code: c`"use strict";
const player = {
  name: "Arjun",
  score: 0,
  addPoint() { this.score++; return this.score; },
  later() {
    setTimeout(() => console.log("arrow keeps this:", this.name), 0);
  },
};
console.log(player.addPoint());

const loose = player.addPoint;
try { loose(); } catch (e) { console.log("lost this:", e.message); }

const bound = player.addPoint.bind(player);
console.log("bound:", bound());

function introduce(city, country) { return ‹¤{this.name} from ¤{city}, ¤{country}‹; }
console.log(introduce.call({ name: "Zoya" }, "Kochi", "India"));
console.log(introduce.apply({ name: "Sam" }, ["Pune", "India"]));
player.later();` },
        {
          exercise: {
            task: { en: 'Write `sum(...nums)` (any number of arguments, `0` for none) and an arrow function `average` that uses `sum`. `average(2, 4)` is `3`.', hi: '`sum(...nums)` likho (kitne bhi arguments, kuch na ho to `0`) aur ek arrow function `average` jo `sum` use kare. `average(2, 4)` = `3`.' },
            starter: 'function sum() {\n\n}\nconst average = () => {};\n',
            test: "return sum() === 0 && sum(1, 2, 3) === 6 && sum(10) === 10 && average(2, 4) === 3 && average(1, 2, 3, 4) === 2.5;",
            solution: 'function sum(...nums) {\n  return nums.reduce((total, n) => total + n, 0);\n}\nconst average = (...nums) => sum(...nums) / nums.length;',
          },
        },
      ],
    },
    {
      id: 'array-methods',
      title: { en: 'Array methods: map, filter, reduce, sort and more', hi: 'Array methods: map, filter, reduce, sort aur aur bhi' },
      blocks: [
        { en: `Know which methods **change** the array and which **return a new one**:

| Changes the array | Returns something new |
|---|---|
| \`push\`, \`pop\` (end), \`unshift\`, \`shift\` (start) | \`slice\`, \`concat\`, \`[...arr]\` |
| \`splice(i, count, ...items)\` | \`map\`, \`filter\`, \`flat\`, \`flatMap\` |
| \`sort\`, \`reverse\`, \`fill\` | \`toSorted\`, \`toReversed\`, \`with(i, v)\` |

**Asking questions**: \`find\` (first match), \`findIndex\`, \`findLast\`, \`some\` (any?), \`every\` (all?), \`includes\`, \`indexOf\`.

**Transforming**: \`map\` (change each item), \`filter\` (keep some), \`reduce\` (combine into one value; always give a starting value), \`join(", ")\` (to text).

**Making arrays**: \`Array.from({ length: 5 }, (_, i) => i * i)\`, \`Array.from("abc")\`, \`Array.of(7)\`, \`new Array(3).fill(0)\`.`,
          hi: `Jaano kaunse methods array ko **badalte** hain aur kaunse **naya** lautate hain:

| Array badalte hain | Naya lautate hain |
|---|---|
| \`push\`, \`pop\` (end), \`unshift\`, \`shift\` (shuru) | \`slice\`, \`concat\`, \`[...arr]\` |
| \`splice(i, count, ...items)\` | \`map\`, \`filter\`, \`flat\`, \`flatMap\` |
| \`sort\`, \`reverse\`, \`fill\` | \`toSorted\`, \`toReversed\`, \`with(i, v)\` |

**Sawaal poochhna**: \`find\` (pehla match), \`findIndex\`, \`findLast\`, \`some\` (koi bhi?), \`every\` (sab?), \`includes\`, \`indexOf\`.

**Badalna**: \`map\` (har item badlo), \`filter\` (kuch rakho), \`reduce\` (ek value mein jodo; shuru ki value hamesha do), \`join(", ")\` (text mein).

**Arrays banana**: \`Array.from({ length: 5 }, (_, i) => i * i)\`, \`Array.from("abc")\`, \`Array.of(7)\`, \`new Array(3).fill(0)\`.` },
        { code: c`const marks = [72, 91, 85, 64, 88];
console.log(marks.map((m) => m + 5));
console.log(marks.filter((m) => m >= 80));
console.log(marks.reduce((sum, m) => sum + m, 0) / marks.length);
console.log(marks.find((m) => m > 80), marks.findIndex((m) => m > 80), marks.findLast((m) => m > 80));
console.log(marks.some((m) => m < 40), marks.every((m) => m >= 60), marks.includes(85));
console.log(marks.toSorted((a, b) => b - a), "original:", marks);

const list = ["a", "b", "c", "d"];
const removed = list.splice(1, 2, "X");        // at index 1 remove 2, insert "X"
console.log(list, removed);
console.log([[1, 2], [3, [4, 5]]].flat(2), ["hi there", "bye"].flatMap((s) => s.split(" ")));
console.log(Array.from({ length: 5 }, (_, i) => i * i), Array.from("abc"), new Array(3).fill(0));
console.log(marks.at(-1), marks.with(0, 100));` },
        { en: `Two important details:

1. \`sort()\` without a function sorts as **text**, so \`[10, 9, 1].sort()\` gives \`[1, 10, 9]\`. For numbers always pass \`(a, b) => a - b\` (ascending) or \`b - a\` (descending). For objects, compare a property: \`(a, b) => a.age - b.age\` or \`a.name.localeCompare(b.name)\`.
2. **Chain** methods to describe a pipeline: \`students.filter(…).map(…).join(", ")\` reads like a sentence.

\`reduce\` can build any shape, for example grouping items into an object.`,
          hi: `Do zaroori baatein:

1. Bina function ke \`sort()\` **text** ki tarah sort karta hai, isliye \`[10, 9, 1].sort()\` = \`[1, 10, 9]\`. Numbers ke liye hamesha \`(a, b) => a - b\` (chhote se bada) ya \`b - a\` (bade se chhota) do. Objects ke liye ek property compare karo: \`(a, b) => a.age - b.age\` ya \`a.name.localeCompare(b.name)\`.
2. Methods ko **chain** karke pipeline likho: \`students.filter(…).map(…).join(", ")\` ek vaakya jaisa padha jaata hai.

\`reduce\` koi bhi shape bana sakta hai, jaise items ko object mein group karna.` },
        { code: c`console.log([10, 9, 1, 25].sort(), "vs", [10, 9, 1, 25].sort((a, b) => a - b));

const people = [
  { name: "Asha", city: "Delhi", age: 21 },
  { name: "Ravi", city: "Pune", age: 19 },
  { name: "Zoya", city: "Delhi", age: 23 },
];
console.log(people.toSorted((a, b) => a.age - b.age).map((p) => p.name).join(" < "));

const byCity = people.reduce((groups, p) => {
  (groups[p.city] ??= []).push(p.name);
  return groups;
}, {});
console.log(byCity);
console.log(Object.groupBy ? Object.groupBy(people, (p) => p.city) : "Object.groupBy not in this browser");` },
        {
          exercise: {
            task: { en: 'From `students`, print the names in **UPPERCASE** of those with `marks >= 80`, sorted by marks **highest first**, joined by `", "` on one line.', hi: '`students` mein se jinke `marks >= 80` hain unke naam **UPPERCASE** mein, marks ke hisaab se **sabse zyada pehle**, `", "` se jod kar ek line mein print karo.' },
            starter: 'const students = [\n  { name: "Asha", marks: 72 },\n  { name: "Ravi", marks: 91 },\n  { name: "Zoya", marks: 85 },\n  { name: "Neel", marks: 64 },\n  { name: "Ira", marks: 88 },\n];\n// filter, sort, map, join\n',
            expect: 'RAVI, IRA, ZOYA',
            solution: 'const students = [\n  { name: "Asha", marks: 72 },\n  { name: "Ravi", marks: 91 },\n  { name: "Zoya", marks: 85 },\n  { name: "Neel", marks: 64 },\n  { name: "Ira", marks: 88 },\n];\nconsole.log(\n  students\n    .filter((s) => s.marks >= 80)\n    .sort((a, b) => b.marks - a.marks)\n    .map((s) => s.name.toUpperCase())\n    .join(", ")\n);',
          },
        },
      ],
    },
    {
      id: 'destructuring-spread',
      title: { en: 'Destructuring, rest and spread', hi: 'Destructuring, rest aur spread' },
      blocks: [
        { en: `**Destructuring** unpacks arrays and objects into variables in one line.

Arrays (by position):
- \`const [first, second] = list;\`, skip with commas \`const [, , third] = list;\`
- rest: \`const [head, ...tail] = list;\`; defaults: \`const [a = 1] = [];\`
- swap without a temp variable: \`[a, b] = [b, a];\`

Objects (by name):
- \`const { name, age } = user;\`
- rename: \`const { name: fullName } = user;\`; default: \`const { city = "Delhi" } = user;\`
- nested: \`const { address: { pin } } = user;\`; rest: \`const { password, ...safe } = user;\`
- in parameters: \`function show({ name, age = 18 }) { … }\``,
          hi: `**Destructuring** arrays aur objects ko ek line mein variables mein khol deta hai.

Arrays (position se):
- \`const [first, second] = list;\`, comma se chhodo \`const [, , third] = list;\`
- rest: \`const [head, ...tail] = list;\`; defaults: \`const [a = 1] = [];\`
- bina temp variable ke swap: \`[a, b] = [b, a];\`

Objects (naam se):
- \`const { name, age } = user;\`
- naam badlo: \`const { name: fullName } = user;\`; default: \`const { city = "Delhi" } = user;\`
- nested: \`const { address: { pin } } = user;\`; rest: \`const { password, ...safe } = user;\`
- parameters mein: \`function show({ name, age = 18 }) { … }\`` },
        { code: c`const scores = [95, 88, 76, 64];
const [best, second, ...others] = scores;
console.log(best, second, others);

let a = 1, b = 2;
[a, b] = [b, a];
console.log("swapped:", a, b);

const user = { name: "Meera Nair", age: 20, address: { city: "Kochi", pin: "682001" }, password: "s3cret" };
const { name: fullName, age, country = "India", address: { city } } = user;
console.log(fullName, age, country, city);

const { password, ...safeUser } = user;     // drop a field
console.log(safeUser);

function card({ name, age = 18, skills = [] }) {
  return ‹¤{name} (¤{age}) knows ¤{skills.length} skills‹;
}
console.log(card({ name: "Kabir", skills: ["JS", "CSS"] }));

for (const [i, s] of scores.entries()) if (i < 2) console.log(‹#¤{i + 1}: ¤{s}‹);` },
        { en: `**Spread** \`...\` does the opposite of rest: it expands an array or object.

- Copy: \`const copy = [...arr]\`, \`const clone = { ...obj }\`
- Merge: \`[...a, ...b]\`, \`{ ...defaults, ...options }\` (later keys win, so this is how you apply user options over defaults)
- Add or change while copying: \`{ ...user, age: 21 }\`, \`[0, ...arr, 99]\`
- Split a string: \`[..."hello"]\`

Spread copies are **shallow**: nested objects are still shared. For a full independent copy use \`structuredClone(obj)\`.`,
          hi: `**Spread** \`...\` rest ka ulta karta hai: array ya object ko faila deta hai.

- Copy: \`const copy = [...arr]\`, \`const clone = { ...obj }\`
- Jodna: \`[...a, ...b]\`, \`{ ...defaults, ...options }\` (baad ki keys jeetti hain, isliye user options ko defaults ke upar aise lagate hain)
- Copy karte waqt jodo ya badlo: \`{ ...user, age: 21 }\`, \`[0, ...arr, 99]\`
- String todna: \`[..."hello"]\`

Spread copies **shallow** hoti hain: andar ke objects ab bhi share hote hain. Poori alag copy ke liye \`structuredClone(obj)\` use karo.` },
        { code: c`const defaults = { theme: "light", fontSize: 16, lang: "en" };
const choices = { theme: "dark", lang: "hi" };
console.log({ ...defaults, ...choices });

const nums = [3, 1, 2];
console.log([0, ...nums, 99], Math.max(...nums), [..."hey"]);

const original = { name: "Asha", marks: { math: 90 } };
const shallow = { ...original };
const deep = structuredClone(original);
shallow.marks.math = 10;                       // also changes original!
console.log(original.marks.math, deep.marks.math);` },
        {
          exercise: {
            task: { en: 'Write `describe(person)` using destructuring in the parameter: it returns `"<name> from <city> knows <first skill>"`. `city` defaults to `"Unknown"`; with no skills use `"nothing yet"`.', hi: 'Parameter mein destructuring se `describe(person)` likho: ye `"<name> from <city> knows <first skill>"` lautaye. `city` ka default `"Unknown"`; skills na hon to `"nothing yet"`.' },
            starter: 'function describe(person) {\n\n}\nconsole.log(describe({ name: "Ira", city: "Pune", skills: ["SQL", "JS"] }));\n',
            test: "return describe({ name: 'Ira', city: 'Pune', skills: ['SQL', 'JS'] }) === 'Ira from Pune knows SQL' && describe({ name: 'Om' }) === 'Om from Unknown knows nothing yet' && describe({ name: 'Ann', skills: [] }) === 'Ann from Unknown knows nothing yet';",
            solution: 'function describe({ name, city = "Unknown", skills: [first] = [] }) {\n  return `${name} from ${city} knows ${first ?? "nothing yet"}`;\n}\nconsole.log(describe({ name: "Ira", city: "Pune", skills: ["SQL", "JS"] }));',
          },
        },
      ],
    },
  ],
};
