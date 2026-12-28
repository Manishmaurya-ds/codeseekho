export default {
  id: 'js-az-1',
  title: { en: 'A to Z: Arrays, texts, numbers', hi: 'A se Z: Arrays, texts, numbers' },
  blocks: [
    { en: 'A register for looking things up, not for learning by heart. The last column leads to the lesson in which you meet it most. A name in brackets of a class (`Math.max`) is called with the class, all others (`list.at`) with a value.', hi: 'Dhoondhne ka register, ratne ka nahi. Aakhri column us lesson par le jaata hai jahan ye sabse zyada milta hai. Class wala naam (`Math.max`) class ke saath bulao, baaki (`list.at`) value ke saath.' },
    { h: { en: 'Array: lists', hi: 'Array: lists' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`at\` | element by place, negative from the end | [Make a list, read it, change it](#/c/js/js-arr-basics) |
| \`concat\` | joins lists into a new one | [Copies: slice, concat, spread and the trap](#/c/js/js-arr-copy) |
| \`copyWithin\` | copies a part inside of the same list | [Make and fill lists: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`entries\` \`keys\` \`values\` | iterators over pairs, places, values | [Make and fill lists: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`every\` \`some\` | do all / does one pass the test? | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`fill\` | the same value everywhere | [Make and fill lists: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`filter\` | keeps what passes the test | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`find\` \`findLast\` | first / last fitting element | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`findIndex\` \`findLastIndex\` | their places, or −1 | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`flat\` \`flatMap\` | flattens lists in lists; map + flat | [Lists in lists: flat and flatMap](#/c/js/js-arr-flat) |
| \`forEach\` | a function for each element | [map: turn every element into something else](#/c/js/js-arr-map) |
| \`includes\` \`indexOf\` \`lastIndexOf\` | is it in there, and where? | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`join\` | list to text | [Chains: small steps one after the other](#/c/js/js-arr-chain) |
| \`map\` | a new list from every element | [map: turn every element into something else](#/c/js/js-arr-map) |
| \`pop\` \`push\` | last out / in at the end | [Add and remove: push, pop, shift, unshift, splice](#/c/js/js-arr-ends) |
| \`shift\` \`unshift\` | first out / in at the front | [Add and remove: push, pop, shift, unshift, splice](#/c/js/js-arr-ends) |
| \`reduce\` \`reduceRight\` | many values to one | [reduce: many values become one](#/c/js/js-arr-reduce) |
| \`reverse\` \`toReversed\` | backwards, in place / as a copy | [Practice: arrays](#/c/js/js-arr-practice), [Copies: slice, concat, spread and the trap](#/c/js/js-arr-copy) |
| \`slice\` | copies a part | [Copies: slice, concat, spread and the trap](#/c/js/js-arr-copy) |
| \`sort\` \`toSorted\` | sorts, in place / as a copy | [sort: numbers, texts, objects](#/c/js/js-arr-sort) |
| \`splice\` \`toSpliced\` | takes out and puts in, in place / copy | [Add and remove: push, pop, shift, unshift, splice](#/c/js/js-arr-ends), [Copies: slice, concat, spread and the trap](#/c/js/js-arr-copy) |
| \`with\` | copy with one changed place | [Copies: slice, concat, spread and the trap](#/c/js/js-arr-copy) |
| \`length\` | number of places | [Practice: arrays](#/c/js/js-arr-practice) |
| \`toString\` \`toLocaleString\` | list as text | [Number: limits, tests and other number systems](#/c/js/js-num-object), [Numbers for people: 12,34,567.00](#/c/js/js-num-format) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`at\` | jagah se element, negative ant se | [List banao, padho, badlo](#/c/js/js-arr-basics) |
| \`concat\` | lists jodkar nayi | [Copies: slice, concat, spread aur jaal](#/c/js/js-arr-copy) |
| \`copyWithin\` | usi list mein hissa copy | [Lists banana aur bharna: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`entries\` \`keys\` \`values\` | pairs, jagah, values ke iterators | [Lists banana aur bharna: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`every\` \`some\` | sab / ek test pass? | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`fill\` | sab jagah same value | [Lists banana aur bharna: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`filter\` | jo test pass kare | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`find\` \`findLast\` | pehla / aakhri fit element | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`findIndex\` \`findLastIndex\` | unki jagah, ya −1 | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`flat\` \`flatMap\` | andar ki lists khole; map + flat | [List ke andar list: flat aur flatMap](#/c/js/js-arr-flat) |
| \`forEach\` | har element ke liye function | [map: har element ko kuch aur banao](#/c/js/js-arr-map) |
| \`includes\` \`indexOf\` \`lastIndexOf\` | hai kya, aur kahan? | [filter, find, some, every](#/c/js/js-arr-filter) |
| \`join\` | list se text | [Chains: chhote kadam ek ke baad ek](#/c/js/js-arr-chain) |
| \`map\` | har element se nayi list | [map: har element ko kuch aur banao](#/c/js/js-arr-map) |
| \`pop\` \`push\` | aakhri bahar / ant mein andar | [Jodna aur hatana: push, pop, shift, unshift, splice](#/c/js/js-arr-ends) |
| \`shift\` \`unshift\` | pehla bahar / aage andar | [Jodna aur hatana: push, pop, shift, unshift, splice](#/c/js/js-arr-ends) |
| \`reduce\` \`reduceRight\` | kai values se ek | [reduce: kai values se ek](#/c/js/js-arr-reduce) |
| \`reverse\` \`toReversed\` | ulta, wahin / copy | [Practice: arrays](#/c/js/js-arr-practice), [Copies: slice, concat, spread aur jaal](#/c/js/js-arr-copy) |
| \`slice\` | hissa copy | [Copies: slice, concat, spread aur jaal](#/c/js/js-arr-copy) |
| \`sort\` \`toSorted\` | sort, wahin / copy | [sort: numbers, texts, objects](#/c/js/js-arr-sort) |
| \`splice\` \`toSpliced\` | nikaale aur daale, wahin / copy | [Jodna aur hatana: push, pop, shift, unshift, splice](#/c/js/js-arr-ends), [Copies: slice, concat, spread aur jaal](#/c/js/js-arr-copy) |
| \`with\` | ek jagah badli copy | [Copies: slice, concat, spread aur jaal](#/c/js/js-arr-copy) |
| \`length\` | kitni jagah | [Practice: arrays](#/c/js/js-arr-practice) |
| \`toString\` \`toLocaleString\` | list text mein | [Number: limits, tests aur doosre number systems](#/c/js/js-num-object), [Logon ke liye numbers: 12,34,567.00](#/c/js/js-num-format) |` },
    { h: { en: 'Array: functions of the class', hi: 'Array: class ke functions' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Array.from\` | list from anything countable | [Make and fill lists: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`Array.fromAsync\` | the same with promises | [Streams of values: for await](#/c/js/js-async-iter) |
| \`Array.of\` | list from its arguments | [Make and fill lists: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`Array.isArray\` | is it a real list? | [Make and fill lists: Array.from, fill, keys, entries](#/c/js/js-arr-make) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Array.from\` | kisi bhi ginne layak cheez se list | [Lists banana aur bharna: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`Array.fromAsync\` | promises ke saath | [Values ki dhaara: for await](#/c/js/js-async-iter) |
| \`Array.of\` | arguments se list | [Lists banana aur bharna: Array.from, fill, keys, entries](#/c/js/js-arr-make) |
| \`Array.isArray\` | asli list? | [Lists banana aur bharna: Array.from, fill, keys, entries](#/c/js/js-arr-make) |` },
    { h: { en: 'String: texts', hi: 'String: texts' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`at\` \`charAt\` | sign at a place | [Letters, positions and length](#/c/js/js-str-index) |
| \`charCodeAt\` \`codePointAt\` | its code number | [Signs and their numbers: Unicode](#/c/js/js-str-codes) |
| \`concat\` | joins texts | [Replace, repeat, fill up](#/c/js/js-str-replace) |
| \`endsWith\` \`startsWith\` \`includes\` | ends / begins / contains | [Search in a text](#/c/js/js-str-search) |
| \`indexOf\` \`lastIndexOf\` \`search\` | place of a part or pattern | [Search in a text](#/c/js/js-str-search) |
| \`isWellFormed\` \`toWellFormed\` | broken halves of emojis | [Signs and their numbers: Unicode](#/c/js/js-str-codes) |
| \`localeCompare\` | order in the dictionary | [Compare and sort texts the right way](#/c/js/js-str-compare) |
| \`match\` \`matchAll\` | matches of a pattern | [How many? Quantifiers, greedy and lazy](#/c/js/js-re-many), [Groups: take the parts out](#/c/js/js-re-groups) |
| \`normalize\` | one spelling for é | [Signs and their numbers: Unicode](#/c/js/js-str-codes) |
| \`padEnd\` \`padStart\` | fill up to a length | [Replace, repeat, fill up](#/c/js/js-str-replace) |
| \`repeat\` | n times | [Replace, repeat, fill up](#/c/js/js-str-replace) |
| \`replace\` \`replaceAll\` | first / all replaced | [Replace, repeat, fill up](#/c/js/js-str-replace) |
| \`slice\` \`substring\` | part of the text | [Cut out a piece: slice, substring, split](#/c/js/js-str-cut) |
| \`substr\` | old kind of slice | [Old JavaScript: read it, do not write it](#/c/js/js-rare-old) |
| \`split\` | text to list | [Cut out a piece: slice, substring, split](#/c/js/js-str-cut) |
| \`toLowerCase\` \`toUpperCase\` | small / big letters | [Big, small, and spaces at the edges](#/c/js/js-str-case-trim) |
| \`toLocaleLowerCase\` \`toLocaleUpperCase\` | the same with the rules of a language | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [Big, small, and spaces at the edges](#/c/js/js-str-case-trim) |
| \`trim\` \`trimEnd\` \`trimStart\` | spaces away at the edges | [Big, small, and spaces at the edges](#/c/js/js-str-case-trim) |
| \`length\` | number of 16-bit units | [Letters, positions and length](#/c/js/js-str-index) |
| \`anchor\` \`big\` \`blink\` \`bold\` \`fixed\` \`fontcolor\` \`fontsize\` \`italics\` \`link\` \`small\` \`strike\` \`sub\` \`sup\` | old HTML makers, use CSS | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [Old JavaScript: read it, do not write it](#/c/js/js-rare-old) |
| \`trimLeft\` \`trimRight\` | old names of trimStart, trimEnd | [Old JavaScript: read it, do not write it](#/c/js/js-rare-old), [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`at\` \`charAt\` | jagah ka sign | [Akshar, position aur length](#/c/js/js-str-index) |
| \`charCodeAt\` \`codePointAt\` | uska code number | [Signs aur unke numbers: Unicode](#/c/js/js-str-codes) |
| \`concat\` | texts jode | [Badalna, dohrana, bharna](#/c/js/js-str-replace) |
| \`endsWith\` \`startsWith\` \`includes\` | khatam / shuru / shaamil | [Text mein dhoondhna](#/c/js/js-str-search) |
| \`indexOf\` \`lastIndexOf\` \`search\` | hisse ya pattern ki jagah | [Text mein dhoondhna](#/c/js/js-str-search) |
| \`isWellFormed\` \`toWellFormed\` | emojis ke toote aadhe | [Signs aur unke numbers: Unicode](#/c/js/js-str-codes) |
| \`localeCompare\` | dictionary order | [Texts ko sahi tareeke se compare aur sort karo](#/c/js/js-str-compare) |
| \`match\` \`matchAll\` | pattern ke matches | [Kitne? Quantifiers, laalchi aur aalsi](#/c/js/js-re-many), [Groups: hisse nikaalna](#/c/js/js-re-groups) |
| \`normalize\` | é ki ek spelling | [Signs aur unke numbers: Unicode](#/c/js/js-str-codes) |
| \`padEnd\` \`padStart\` | length tak bharo | [Badalna, dohrana, bharna](#/c/js/js-str-replace) |
| \`repeat\` | n baar | [Badalna, dohrana, bharna](#/c/js/js-str-replace) |
| \`replace\` \`replaceAll\` | pehla / sab badla | [Badalna, dohrana, bharna](#/c/js/js-str-replace) |
| \`slice\` \`substring\` | text ka hissa | [Tukda kaatna: slice, substring, split](#/c/js/js-str-cut) |
| \`substr\` | purana slice | [Purana JavaScript: padho, likho mat](#/c/js/js-rare-old) |
| \`split\` | text se list | [Tukda kaatna: slice, substring, split](#/c/js/js-str-cut) |
| \`toLowerCase\` \`toUpperCase\` | chhote / bade letters | [Bade, chhote, aur kinare ke spaces](#/c/js/js-str-case-trim) |
| \`toLocaleLowerCase\` \`toLocaleUpperCase\` | kisi language ke rules se | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Bade, chhote, aur kinare ke spaces](#/c/js/js-str-case-trim) |
| \`trim\` \`trimEnd\` \`trimStart\` | kinare ke spaces hatao | [Bade, chhote, aur kinare ke spaces](#/c/js/js-str-case-trim) |
| \`length\` | 16-bit units ki ginti | [Akshar, position aur length](#/c/js/js-str-index) |
| \`anchor\` \`big\` \`blink\` \`bold\` \`fixed\` \`fontcolor\` \`fontsize\` \`italics\` \`link\` \`small\` \`strike\` \`sub\` \`sup\` | purane HTML methods, CSS use karo | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Purana JavaScript: padho, likho mat](#/c/js/js-rare-old) |
| \`trimLeft\` \`trimRight\` | trimStart, trimEnd ke purane naam | [Purana JavaScript: padho, likho mat](#/c/js/js-rare-old), [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |` },
    { h: { en: 'String: functions of the class', hi: 'String: class ke functions' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`String.fromCharCode\` \`fromCodePoint\` | text from code numbers | [Signs and their numbers: Unicode](#/c/js/js-str-codes) |
| \`String.raw\` | template without escapes | [Templates in depth: tags and raw](#/c/js/js-str-template) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`String.fromCharCode\` \`fromCodePoint\` | code numbers se text | [Signs aur unke numbers: Unicode](#/c/js/js-str-codes) |
| \`String.raw\` | bina escapes template | [Templates gehraai mein: tags aur raw](#/c/js/js-str-template) |` },
    { h: { en: 'Number', hi: 'Number' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`toFixed\` \`toPrecision\` \`toExponential\` | text with digits after the point / important digits / e+ | [Rounding: four ways and digits after the point](#/c/js/js-num-round), [Number: limits, tests and other number systems](#/c/js/js-num-object) |
| \`toString\` | text, also in base 2–36 | [Number: limits, tests and other number systems](#/c/js/js-num-object) |
| \`toLocaleString\` | text as people write it | [Numbers for people: 12,34,567.00](#/c/js/js-num-format) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`toFixed\` \`toPrecision\` \`toExponential\` | point ke baad digits / zaroori digits / e+ text | [Round karna: chaar tareeke aur point ke baad ke digits](#/c/js/js-num-round), [Number: limits, tests aur doosre number systems](#/c/js/js-num-object) |
| \`toString\` | text, base 2–36 bhi | [Number: limits, tests aur doosre number systems](#/c/js/js-num-object) |
| \`toLocaleString\` | jaise log likhte hain | [Logon ke liye numbers: 12,34,567.00](#/c/js/js-num-format) |` },
    { h: { en: 'Number: functions and constants', hi: 'Number: functions aur constants' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Number.isFinite\` \`isInteger\` \`isNaN\` \`isSafeInteger\` | tests without conversion | [Number: limits, tests and other number systems](#/c/js/js-num-object) |
| \`Number.parseFloat\` \`parseInt\` | number at the beginning of a text | [Number: limits, tests and other number systems](#/c/js/js-num-object) |
| \`Number.EPSILON\` | smallest step near 1 | [Number: limits, tests and other number systems](#/c/js/js-num-object) |
| \`Number.MAX_SAFE_INTEGER\` \`MIN_SAFE_INTEGER\` | up to here whole numbers are exact | [Number: limits, tests and other number systems](#/c/js/js-num-object), [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |
| \`Number.MAX_VALUE\` \`MIN_VALUE\` | biggest / smallest positive number | [Number: limits, tests and other number systems](#/c/js/js-num-object) |
| \`Number.NEGATIVE_INFINITY\` \`POSITIVE_INFINITY\` \`NaN\` | special values | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [Number: limits, tests and other number systems](#/c/js/js-num-object) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Number.isFinite\` \`isInteger\` \`isNaN\` \`isSafeInteger\` | bina badle tests | [Number: limits, tests aur doosre number systems](#/c/js/js-num-object) |
| \`Number.parseFloat\` \`parseInt\` | text ke shuru ka number | [Number: limits, tests aur doosre number systems](#/c/js/js-num-object) |
| \`Number.EPSILON\` | 1 ke paas sabse chhota step | [Number: limits, tests aur doosre number systems](#/c/js/js-num-object) |
| \`Number.MAX_SAFE_INTEGER\` \`MIN_SAFE_INTEGER\` | yahan tak poore numbers exact | [Number: limits, tests aur doosre number systems](#/c/js/js-num-object), [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |
| \`Number.MAX_VALUE\` \`MIN_VALUE\` | sabse bada / chhota positive number | [Number: limits, tests aur doosre number systems](#/c/js/js-num-object) |
| \`Number.NEGATIVE_INFINITY\` \`POSITIVE_INFINITY\` \`NaN\` | special values | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Number: limits, tests aur doosre number systems](#/c/js/js-num-object) |` },
    { h: { en: 'Math', hi: 'Math' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Math.abs\` \`sign\` | distance from 0 / its sign | [Biggest, smallest, roots and powers](#/c/js/js-num-math) |
| \`Math.ceil\` \`floor\` \`round\` \`trunc\` | up / down / nearest / cut off | [Rounding: four ways and digits after the point](#/c/js/js-num-round), [Random numbers](#/c/js/js-num-random) |
| \`Math.max\` \`min\` | biggest / smallest | [Biggest, smallest, roots and powers](#/c/js/js-num-math) |
| \`Math.sqrt\` \`cbrt\` \`hypot\` \`pow\` | roots, diagonal, power | [Biggest, smallest, roots and powers](#/c/js/js-num-math) |
| \`Math.exp\` \`expm1\` | e to the power of x (minus 1) | [Angles, circles, waves and logarithms](#/c/js/js-num-trig) |
| \`Math.log\` \`log10\` \`log1p\` \`log2\` | logarithms | [Angles, circles, waves and logarithms](#/c/js/js-num-trig) |
| \`Math.sin\` \`cos\` \`tan\` | angles (radians) | [Angles, circles, waves and logarithms](#/c/js/js-num-trig) |
| \`Math.asin\` \`acos\` \`atan\` \`atan2\` | back to the angle | [Angles, circles, waves and logarithms](#/c/js/js-num-trig) |
| \`Math.sinh\` \`cosh\` \`tanh\` \`asinh\` \`acosh\` \`atanh\` | hyperbolic ones, for curves and AI | [Angles, circles, waves and logarithms](#/c/js/js-num-trig) |
| \`Math.random\` | 0 up to (not including) 1 | [Random numbers](#/c/js/js-num-random) |
| \`Math.clz32\` \`imul\` | bits: zeros in front, 32-bit product | [Math for bits and exact sums](#/c/js/js-rare-math) |
| \`Math.fround\` \`f16round\` | rounded to 32 / 16 bits | [Math for bits and exact sums](#/c/js/js-rare-math) |
| \`Math.sumPrecise\` | exact sum of a list | [Math for bits and exact sums](#/c/js/js-rare-math) |
| \`Math.E\` \`LN10\` \`LN2\` \`LOG10E\` \`LOG2E\` \`PI\` \`SQRT1_2\` \`SQRT2\` | constants | [Angles, circles, waves and logarithms](#/c/js/js-num-trig) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Math.abs\` \`sign\` | 0 se doori / sign | [Sabse bada, sabse chhota, root aur power](#/c/js/js-num-math) |
| \`Math.ceil\` \`floor\` \`round\` \`trunc\` | upar / neeche / paas / kaato | [Round karna: chaar tareeke aur point ke baad ke digits](#/c/js/js-num-round), [Random numbers](#/c/js/js-num-random) |
| \`Math.max\` \`min\` | sabse bada / chhota | [Sabse bada, sabse chhota, root aur power](#/c/js/js-num-math) |
| \`Math.sqrt\` \`cbrt\` \`hypot\` \`pow\` | roots, diagonal, power | [Sabse bada, sabse chhota, root aur power](#/c/js/js-num-math) |
| \`Math.exp\` \`expm1\` | e ki power x (minus 1) | [Angle, circle, wave aur logarithm](#/c/js/js-num-trig) |
| \`Math.log\` \`log10\` \`log1p\` \`log2\` | logarithms | [Angle, circle, wave aur logarithm](#/c/js/js-num-trig) |
| \`Math.sin\` \`cos\` \`tan\` | angles (radians) | [Angle, circle, wave aur logarithm](#/c/js/js-num-trig) |
| \`Math.asin\` \`acos\` \`atan\` \`atan2\` | wapas angle | [Angle, circle, wave aur logarithm](#/c/js/js-num-trig) |
| \`Math.sinh\` \`cosh\` \`tanh\` \`asinh\` \`acosh\` \`atanh\` | hyperbolic, curves aur AI ke liye | [Angle, circle, wave aur logarithm](#/c/js/js-num-trig) |
| \`Math.random\` | 0 se 1 (1 nahi) | [Random numbers](#/c/js/js-num-random) |
| \`Math.clz32\` \`imul\` | bits: aage zeros, 32-bit guna | [Bits aur exact jod wala Math](#/c/js/js-rare-math) |
| \`Math.fround\` \`f16round\` | 32 / 16 bits tak round | [Bits aur exact jod wala Math](#/c/js/js-rare-math) |
| \`Math.sumPrecise\` | list ka exact jod | [Bits aur exact jod wala Math](#/c/js/js-rare-math) |
| \`Math.E\` \`LN10\` \`LN2\` \`LOG10E\` \`LOG2E\` \`PI\` \`SQRT1_2\` \`SQRT2\` | constants | [Angle, circle, wave aur logarithm](#/c/js/js-num-trig) |` },
    { h: { en: 'BigInt', hi: 'BigInt' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`BigInt.asIntN\` \`asUintN\` | cut to n bits, with / without sign | [BigInt: whole numbers without limit](#/c/js/js-num-bigint) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`BigInt.asIntN\` \`asUintN\` | n bits tak, sign ke saath / bina | [BigInt: bina limit ke poore numbers](#/c/js/js-num-bigint) |` },
  ],
};
