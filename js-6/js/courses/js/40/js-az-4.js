export default {
  id: 'js-az-4',
  title: { en: 'A to Z: Patterns, promises, symbols, memory, errors', hi: 'A se Z: Patterns, promises, symbols, memory, errors' },
  blocks: [
    { h: { en: 'RegExp: patterns', hi: 'RegExp: patterns' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`exec\` \`test\` | next match / does it fit? | [Look around, and the object RegExp](#/c/js/js-re-look), [Beginning, end and word edges: checking a whole text](#/c/js/js-re-edges) |
| \`source\` \`flags\` \`lastIndex\` | the pattern, its flags, where it goes on | [Look around, and the object RegExp](#/c/js/js-re-look) |
| \`global\` \`ignoreCase\` \`multiline\` \`dotAll\` \`unicode\` \`unicodeSets\` \`sticky\` \`hasIndices\` | is a flag set (g i m s u v y d)? | [Look around, and the object RegExp](#/c/js/js-re-look) |
| \`compile\` | old, make a new one | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`exec\` \`test\` | agla match / fit hai? | [Aas-paas dekhna, aur RegExp object](#/c/js/js-re-look), [Shuru, ant, word ka kinara: poora text jaanchna](#/c/js/js-re-edges) |
| \`source\` \`flags\` \`lastIndex\` | pattern, flags, aage kahan se | [Aas-paas dekhna, aur RegExp object](#/c/js/js-re-look) |
| \`global\` \`ignoreCase\` \`multiline\` \`dotAll\` \`unicode\` \`unicodeSets\` \`sticky\` \`hasIndices\` | flag laga hai (g i m s u v y d)? | [Aas-paas dekhna, aur RegExp object](#/c/js/js-re-look) |
| \`compile\` | purana, naya banao | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |` },
    { h: { en: 'RegExp: of the class', hi: 'RegExp: class ke' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`RegExp.escape\` | makes a text harmless for a pattern | [Look around, and the object RegExp](#/c/js/js-re-look) |
| \`$1\` \`lastMatch\` \`lastParen\` \`leftContext\` \`rightContext\` \`input\` | old leftovers of the last match | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`RegExp.escape\` | text ko pattern ke liye safe | [Aas-paas dekhna, aur RegExp object](#/c/js/js-re-look) |
| \`$1\` \`lastMatch\` \`lastParen\` \`leftContext\` \`rightContext\` \`input\` | purane, pichhle match ke bache hisse | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |` },
    { h: { en: 'Promise', hi: 'Promise' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Promise.all\` \`allSettled\` \`any\` \`race\` | wait for several | [Several promises: all, allSettled, race, any](#/c/js/js-promise-many), [async and await: read it like normal code](#/c/js/js-async-await) |
| \`Promise.resolve\` \`reject\` | finished from the start | [Several promises: all, allSettled, race, any](#/c/js/js-promise-many) |
| \`Promise.withResolvers\` | promise plus its two switches | [Several promises: all, allSettled, race, any](#/c/js/js-promise-many) |
| \`Promise.try\` | starts a function safely | [Several promises: all, allSettled, race, any](#/c/js/js-promise-many) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Promise.all\` \`allSettled\` \`any\` \`race\` | kai ka intezaar | [Kai promises: all, allSettled, race, any](#/c/js/js-promise-many), [async aur await: normal code ki tarah padho](#/c/js/js-async-await) |
| \`Promise.resolve\` \`reject\` | shuru se tayyar | [Kai promises: all, allSettled, race, any](#/c/js/js-promise-many) |
| \`Promise.withResolvers\` | promise aur uske do switch | [Kai promises: all, allSettled, race, any](#/c/js/js-promise-many) |
| \`Promise.try\` | function safe shuru | [Kai promises: all, allSettled, race, any](#/c/js/js-promise-many) |` },
    { h: { en: 'Promise: members', hi: 'Promise: members' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`then\` \`catch\` \`finally\` | on success / failure / always | [Promises: a value that comes later](#/c/js/js-promise-first) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`then\` \`catch\` \`finally\` | safalta / fail / hamesha | [Promises: baad mein aane wali value](#/c/js/js-promise-first) |` },
    { h: { en: 'Iterator, generator', hi: 'Iterator, generator' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`next\` \`return\` \`throw\` | next value / stop / throw in | [Generators: functions that pause](#/c/js/js-generators) |
| \`map\` \`filter\` \`take\` \`drop\` \`flatMap\` \`reduce\` \`toArray\` \`forEach\` \`some\` \`every\` \`find\` | array tools, but lazy | [Iterator helpers: map and filter without lists](#/c/js/js-iterator-helpers), [Marketplace: product page and order](#/c/js/js-big-market2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`next\` \`return\` \`throw\` | agli value / band / error daalo | [Generators: rukne wale functions](#/c/js/js-generators) |
| \`map\` \`filter\` \`take\` \`drop\` \`flatMap\` \`reduce\` \`toArray\` \`forEach\` \`some\` \`every\` \`find\` | array tools, par lazy | [Iterator helpers: bina list ke map aur filter](#/c/js/js-iterator-helpers), [Marketplace: product page aur order](#/c/js/js-big-market2) |` },
    { h: { en: 'Iterator: of the class', hi: 'Iterator: class ke' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Iterator.from\` \`concat\` \`zip\` \`zipKeyed\` | make / one after the other / in parallel | [Map, WeakMap, iterators: the newest helpers](#/c/js/js-rare-collections), [Iterator helpers: map and filter without lists](#/c/js/js-iterator-helpers) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Iterator.from\` \`concat\` \`zip\` \`zipKeyed\` | banao / ek ke baad ek / saath-saath | [Map, WeakMap, iterators: sabse naye helpers](#/c/js/js-rare-collections), [Iterator helpers: bina list ke map aur filter](#/c/js/js-iterator-helpers) |` },
    { h: { en: 'Symbol', hi: 'Symbol' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Symbol.iterator\` \`asyncIterator\` | makes \`for … of\` work | [Iterators: how for … of works inside](#/c/js/js-iterators), [Streams of values: for await](#/c/js/js-async-iter) |
| \`Symbol.toPrimitive\` \`toStringTag\` \`hasInstance\` | conversion, name, \`instanceof\` | [Symbols: names that are never the same](#/c/js/js-symbols) |
| \`Symbol.isConcatSpreadable\` \`species\` \`unscopables\` | \`concat\`, derived classes, \`with\` | [Symbols: names that are never the same](#/c/js/js-symbols), [Symbols: change how the language treats your objects](#/c/js/js-rare-symbols) |
| \`Symbol.match\` \`matchAll\` \`replace\` \`search\` \`split\` | own pattern tools | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [Symbols: names that are never the same](#/c/js/js-symbols) |
| \`Symbol.dispose\` \`asyncDispose\` | tidy up with \`using\` | [using: tidy up by itself](#/c/js/js-using) |
| \`Symbol.for\` \`keyFor\` | the common register | [Symbols: names that are never the same](#/c/js/js-symbols) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Symbol.iterator\` \`asyncIterator\` | \`for … of\` chalaye | [Iterators: for … of andar se kaise chalta hai](#/c/js/js-iterators), [Values ki dhaara: for await](#/c/js/js-async-iter) |
| \`Symbol.toPrimitive\` \`toStringTag\` \`hasInstance\` | badalna, naam, \`instanceof\` | [Symbols: naam jo kabhi same nahi](#/c/js/js-symbols) |
| \`Symbol.isConcatSpreadable\` \`species\` \`unscopables\` | \`concat\`, derived classes, \`with\` | [Symbols: naam jo kabhi same nahi](#/c/js/js-symbols), [Symbols: language tumhare objects se kaise pesh aaye](#/c/js/js-rare-symbols) |
| \`Symbol.match\` \`matchAll\` \`replace\` \`search\` \`split\` | apne pattern tools | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Symbols: naam jo kabhi same nahi](#/c/js/js-symbols) |
| \`Symbol.dispose\` \`asyncDispose\` | \`using\` se saaf | [using: khud saaf ho jaana](#/c/js/js-using) |
| \`Symbol.for\` \`keyFor\` | common register | [Symbols: naam jo kabhi same nahi](#/c/js/js-symbols) |` },
    { h: { en: 'Proxy and Reflect', hi: 'Proxy aur Reflect' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Reflect.get\` \`set\` \`has\` \`deleteProperty\` | read, write, \`in\`, \`delete\` | [Reflect and all traps](#/c/js/js-reflect) |
| \`Reflect.ownKeys\` \`getOwnPropertyDescriptor\` \`defineProperty\` | keys and rules | [Reflect and all traps](#/c/js/js-reflect) |
| \`Reflect.getPrototypeOf\` \`setPrototypeOf\` \`isExtensible\` \`preventExtensions\` | prototype, new keys | [Reflect and all traps](#/c/js/js-reflect) |
| \`Reflect.apply\` \`construct\` | call, \`new\` | [Reflect and all traps](#/c/js/js-reflect) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Reflect.get\` \`set\` \`has\` \`deleteProperty\` | padho, likho, \`in\`, \`delete\` | [Reflect aur saare traps](#/c/js/js-reflect) |
| \`Reflect.ownKeys\` \`getOwnPropertyDescriptor\` \`defineProperty\` | keys aur rules | [Reflect aur saare traps](#/c/js/js-reflect) |
| \`Reflect.getPrototypeOf\` \`setPrototypeOf\` \`isExtensible\` \`preventExtensions\` | prototype, nayi keys | [Reflect aur saare traps](#/c/js/js-reflect) |
| \`Reflect.apply\` \`construct\` | bulao, \`new\` | [Reflect aur saare traps](#/c/js/js-reflect) |` },
    { h: { en: 'Typed arrays and memory', hi: 'Typed arrays aur memory' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Int8Array\` \`Uint8Array\` \`Uint8ClampedArray\` \`Int16Array\` \`Uint16Array\` \`Int32Array\` \`Uint32Array\` \`BigInt64Array\` \`BigUint64Array\` \`Float16Array\` \`Float32Array\` \`Float64Array\` | memory as numbers | [Typed arrays: lists of raw numbers](#/c/js/js-typed-arrays), [Every typed array and DataView](#/c/js/js-rare-typed) |
| \`ArrayBuffer\` \`SharedArrayBuffer\` \`DataView\` | the memory, shared memory, mixed reading | [Typed arrays: lists of raw numbers](#/c/js/js-typed-arrays) |
| \`buffer\` \`byteLength\` \`byteOffset\` \`BYTES_PER_ELEMENT\` \`subarray\` | where and how big | [Typed arrays: lists of raw numbers](#/c/js/js-typed-arrays), [Every typed array and DataView](#/c/js/js-rare-typed) |
| \`resize\` \`resizable\` \`maxByteLength\` \`transfer\` \`transferToFixedLength\` \`detached\` \`grow\` \`growable\` | change the size, hand over | [Typed arrays: lists of raw numbers](#/c/js/js-typed-arrays), [Every typed array and DataView](#/c/js/js-rare-typed) |
| \`fromBase64\` \`fromHex\` \`toBase64\` \`toHex\` \`setFromBase64\` \`setFromHex\` | bytes and text | [Typed arrays: lists of raw numbers](#/c/js/js-typed-arrays), [Shared memory: Atomics and all DataView tools](#/c/js/js-rare-memory2) |
| \`getInt8\` \`getUint8\` \`getInt16\` \`getUint16\` \`getInt32\` \`getUint32\` \`getBigInt64\` \`getBigUint64\` \`getFloat16\` \`getFloat32\` \`getFloat64\` | DataView reads | [Shared memory: Atomics and all DataView tools](#/c/js/js-rare-memory2), [Typed arrays: lists of raw numbers](#/c/js/js-typed-arrays) |
| \`setInt8\` \`setUint8\` \`setInt16\` \`setUint16\` \`setInt32\` \`setUint32\` \`setBigInt64\` \`setBigUint64\` \`setFloat16\` \`setFloat32\` \`setFloat64\` | DataView writes | [Shared memory: Atomics and all DataView tools](#/c/js/js-rare-memory2), [Every typed array and DataView](#/c/js/js-rare-typed) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Int8Array\` \`Uint8Array\` \`Uint8ClampedArray\` \`Int16Array\` \`Uint16Array\` \`Int32Array\` \`Uint32Array\` \`BigInt64Array\` \`BigUint64Array\` \`Float16Array\` \`Float32Array\` \`Float64Array\` | memory numbers ki tarah | [Typed arrays: kachche numbers ki lists](#/c/js/js-typed-arrays), [Har typed array aur DataView](#/c/js/js-rare-typed) |
| \`ArrayBuffer\` \`SharedArrayBuffer\` \`DataView\` | memory, shared memory, mila-jula padhna | [Typed arrays: kachche numbers ki lists](#/c/js/js-typed-arrays) |
| \`buffer\` \`byteLength\` \`byteOffset\` \`BYTES_PER_ELEMENT\` \`subarray\` | kahan aur kitna bada | [Typed arrays: kachche numbers ki lists](#/c/js/js-typed-arrays), [Har typed array aur DataView](#/c/js/js-rare-typed) |
| \`resize\` \`resizable\` \`maxByteLength\` \`transfer\` \`transferToFixedLength\` \`detached\` \`grow\` \`growable\` | size badlo, saunpo | [Typed arrays: kachche numbers ki lists](#/c/js/js-typed-arrays), [Har typed array aur DataView](#/c/js/js-rare-typed) |
| \`fromBase64\` \`fromHex\` \`toBase64\` \`toHex\` \`setFromBase64\` \`setFromHex\` | bytes aur text | [Typed arrays: kachche numbers ki lists](#/c/js/js-typed-arrays), [Shared memory: Atomics aur saare DataView tools](#/c/js/js-rare-memory2) |
| \`getInt8\` \`getUint8\` \`getInt16\` \`getUint16\` \`getInt32\` \`getUint32\` \`getBigInt64\` \`getBigUint64\` \`getFloat16\` \`getFloat32\` \`getFloat64\` | DataView padhe | [Shared memory: Atomics aur saare DataView tools](#/c/js/js-rare-memory2), [Typed arrays: kachche numbers ki lists](#/c/js/js-typed-arrays) |
| \`setInt8\` \`setUint8\` \`setInt16\` \`setUint16\` \`setInt32\` \`setUint32\` \`setBigInt64\` \`setBigUint64\` \`setFloat16\` \`setFloat32\` \`setFloat64\` | DataView likhe | [Shared memory: Atomics aur saare DataView tools](#/c/js/js-rare-memory2), [Har typed array aur DataView](#/c/js/js-rare-typed) |` },
    { h: { en: 'Atomics: several workers, one memory', hi: 'Atomics: kai workers, ek memory' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Atomics.load\` \`store\` \`add\` \`sub\` \`and\` \`or\` \`xor\` \`exchange\` \`compareExchange\` | steps nobody can interrupt | [Shared memory: Atomics and all DataView tools](#/c/js/js-rare-memory2), [Typed arrays: lists of raw numbers](#/c/js/js-typed-arrays) |
| \`Atomics.wait\` \`waitAsync\` \`notify\` \`pause\` \`isLockFree\` | sleep and wake up | [Shared memory: Atomics and all DataView tools](#/c/js/js-rare-memory2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Atomics.load\` \`store\` \`add\` \`sub\` \`and\` \`or\` \`xor\` \`exchange\` \`compareExchange\` | steps jinhe koi rok na sake | [Shared memory: Atomics aur saare DataView tools](#/c/js/js-rare-memory2), [Typed arrays: kachche numbers ki lists](#/c/js/js-typed-arrays) |
| \`Atomics.wait\` \`waitAsync\` \`notify\` \`pause\` \`isLockFree\` | sona aur jagaana | [Shared memory: Atomics aur saare DataView tools](#/c/js/js-rare-memory2) |` },
    { h: { en: 'JSON', hi: 'JSON' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`JSON.parse\` \`stringify\` | text to data / data to text | [JSON: objects as text](#/c/js/js-json) |
| \`JSON.rawJSON\` \`isRawJSON\` | numbers written exactly | [Errors and JSON to the last detail](#/c/js/js-rare-errors), [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`JSON.parse\` \`stringify\` | text se data / data se text | [JSON: objects text ki tarah](#/c/js/js-json) |
| \`JSON.rawJSON\` \`isRawJSON\` | numbers exact likhe | [Errors aur JSON aakhri detail tak](#/c/js/js-rare-errors), [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |` },
    { h: { en: 'Errors', hi: 'Errors' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Error\` \`TypeError\` \`RangeError\` \`SyntaxError\` \`ReferenceError\` \`URIError\` \`EvalError\` | the seven kinds | [The kinds of errors, and your own ones](#/c/js/js-error-kinds), [try, catch, finally and throw](#/c/js/js-try-catch) |
| \`AggregateError\` \`SuppressedError\` | several errors in one | [The kinds of errors, and your own ones](#/c/js/js-error-kinds) |
| \`message\` \`name\` \`stack\` \`cause\` | what, which kind, where, why | [Practice 2: programs that survive](#/c/js/js-errors-more), [using: tidy up by itself](#/c/js/js-using) |
| \`isError\` \`captureStackTrace\` \`stackTraceLimit\` | tests and traces | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [Errors and JSON to the last detail](#/c/js/js-rare-errors) |
| \`DisposableStack\` \`AsyncDisposableStack\` | tidy up a whole pile | [using: tidy up by itself](#/c/js/js-using), [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Error\` \`TypeError\` \`RangeError\` \`SyntaxError\` \`ReferenceError\` \`URIError\` \`EvalError\` | saat prakaar | [Errors ke prakaar, aur apne khud ke](#/c/js/js-error-kinds), [try, catch, finally aur throw](#/c/js/js-try-catch) |
| \`AggregateError\` \`SuppressedError\` | ek mein kai errors | [Errors ke prakaar, aur apne khud ke](#/c/js/js-error-kinds) |
| \`message\` \`name\` \`stack\` \`cause\` | kya, kaunsa, kahan, kyun | [Practice 2: programs jo zinda rehte hain](#/c/js/js-errors-more), [using: khud saaf ho jaana](#/c/js/js-using) |
| \`isError\` \`captureStackTrace\` \`stackTraceLimit\` | tests aur traces | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Errors aur JSON aakhri detail tak](#/c/js/js-rare-errors) |
| \`DisposableStack\` \`AsyncDisposableStack\` | poora dher saaf | [using: khud saaf ho jaana](#/c/js/js-using), [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |` },
    { h: { en: 'Global functions', hi: 'Global functions' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`parseInt\` \`parseFloat\` \`isNaN\` \`isFinite\` | text and numbers | [Number: limits, tests and other number systems](#/c/js/js-num-object) |
| \`encodeURIComponent\` \`decodeURIComponent\` \`encodeURI\` \`decodeURI\` | text for addresses | [Speed drills: iterators, Reflect, functions, dates](#/c/js/js-dr-tools), [Errors and JSON to the last detail](#/c/js/js-rare-errors) |
| \`escape\` \`unescape\` \`eval\` | old or dangerous | [Regular expressions: the last secrets](#/c/js/js-rare-regex), [Old JavaScript: read it, do not write it](#/c/js/js-rare-old) |
| \`globalThis\` \`undefined\` \`NaN\` \`Infinity\` | always there | [Biggest, smallest, roots and powers](#/c/js/js-num-math), [Rebuild bind, call, new, instanceof …](#/c/js/js-iv-own-functions) |
| \`structuredClone\` \`queueMicrotask\` \`setTimeout\` \`clearTimeout\` \`setInterval\` \`clearInterval\` | copy, soon, later, again and again | [Timers: later, and again and again](#/c/js/js-timers), [Speed drills: objects, maps, sets](#/c/js/js-dr-object) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`parseInt\` \`parseFloat\` \`isNaN\` \`isFinite\` | text aur numbers | [Number: limits, tests aur doosre number systems](#/c/js/js-num-object) |
| \`encodeURIComponent\` \`decodeURIComponent\` \`encodeURI\` \`decodeURI\` | addresses ke liye text | [Speed drills: iterators, Reflect, functions, dates](#/c/js/js-dr-tools), [Errors aur JSON aakhri detail tak](#/c/js/js-rare-errors) |
| \`escape\` \`unescape\` \`eval\` | purane ya khatarnaak | [Regular expressions: aakhri raaz](#/c/js/js-rare-regex), [Purana JavaScript: padho, likho mat](#/c/js/js-rare-old) |
| \`globalThis\` \`undefined\` \`NaN\` \`Infinity\` | hamesha maujood | [Sabse bada, sabse chhota, root aur power](#/c/js/js-num-math), [bind, call, new, instanceof … khud banao](#/c/js/js-iv-own-functions) |
| \`structuredClone\` \`queueMicrotask\` \`setTimeout\` \`clearTimeout\` \`setInterval\` \`clearInterval\` | copy, abhi baad, baad mein, baar-baar | [Timers: baad mein, aur baar-baar](#/c/js/js-timers), [Speed drills: objects, maps, sets](#/c/js/js-dr-object) |` },
  ],
};
