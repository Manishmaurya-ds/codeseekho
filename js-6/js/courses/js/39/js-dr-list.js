export default {
  id: 'js-dr-list',
  title: { en: 'Speed drills: array methods', hi: 'Speed drills: array methods' },
  blocks: [
    { exercise: { task: { en: `Write the function \`thirdFromEnd\`. \`at\`: The third element from the end, or null.

- \`thirdFromEnd([1, 2, 3, 4])\` → \`2\`
- \`thirdFromEnd([1])\` → \`null\``, hi: `Function \`thirdFromEnd\` likho. \`at\`: Ant se teesra element, ya null.

- \`thirdFromEnd([1, 2, 3, 4])\` → \`2\`
- \`thirdFromEnd([1])\` → \`null\`` }, starter: `function thirdFromEnd(l) {
  
}`, solution: `function thirdFromEnd(l) {
  return l.at(-3) ?? null;
}`, test: 'return jsx({"f":"thirdFromEnd","args":["[1, 2, 3, 4]","[1]"],"src":[["/\\\\.at\\\\(/","Use `at` here","Yahan `at` use karo"]]},["2","null"]);' } },
    { exercise: { task: { en: `Write the function \`twoShelves\`. \`concat\`: Two lists behind each other, both stay as they are.

- \`twoShelves([1], [2, 3])\` → \`[1, 2, 3]\`
- \`twoShelves([], [])\` → \`[]\``, hi: `Function \`twoShelves\` likho. \`concat\`: Do lists ek ke peeche ek, dono waisi hi.

- \`twoShelves([1], [2, 3])\` → \`[1, 2, 3]\`
- \`twoShelves([], [])\` → \`[]\`` }, starter: `function twoShelves(a, b) {
  
}`, solution: `function twoShelves(a, b) {
  return a.concat(b);
}`, test: 'return jsx({"f":"twoShelves","args":["[1], [2, 3]","[], []"],"src":[["/\\\\.concat\\\\(/","Use `concat` here","Yahan `concat` use karo"]]},["[1, 2, 3]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`headToTail\`. \`copyWithin\`: Copy the first two elements over the last two.

- \`headToTail([1, 2, 3, 4, 5])\` → \`[1, 2, 3, 1, 2]\`
- \`headToTail(['a', 'b', 'c'])\` → \`["a", "a", "b"]\``, hi: `Function \`headToTail\` likho. \`copyWithin\`: Pehle do elements aakhri do par copy.

- \`headToTail([1, 2, 3, 4, 5])\` → \`[1, 2, 3, 1, 2]\`
- \`headToTail(['a', 'b', 'c'])\` → \`["a", "a", "b"]\`` }, starter: `function headToTail(l) {
  
}`, solution: `function headToTail(l) {
  return [...l].copyWithin(l.length - 2, 0, 2);
}`, test: `return jsx({"f":"headToTail","args":["[1, 2, 3, 4, 5]","['a', 'b', 'c']"],"src":[["/\\\\.copyWithin\\\\(/","Use \`copyWithin\` here","Yahan \`copyWithin\` use karo"]]},["[1, 2, 3, 1, 2]","[\\"a\\", \\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`numberedList\`. \`entries\`: \`['1. tea', '2. cup']\` with \`entries()\`.

- \`numberedList(['tea', 'cup'])\` → \`["1. tea", "2. cup"]\`
- \`numberedList([])\` → \`[]\``, hi: `Function \`numberedList\` likho. \`entries\`: \`entries()\` se \`['1. tea', '2. cup']\`.

- \`numberedList(['tea', 'cup'])\` → \`["1. tea", "2. cup"]\`
- \`numberedList([])\` → \`[]\`` }, starter: `function numberedList(l) {
  
}`, solution: `function numberedList(l) {
  const out = [];
  for (const [i, x] of l.entries()) out.push(\`\${i + 1}. \${x}\`);
  return out;
}`, test: `return jsx({"f":"numberedList","args":["['tea', 'cup']","[]"],"src":[["/\\\\.entries\\\\(/","Use \`entries\` here","Yahan \`entries\` use karo"]]},["[\\"1. tea\\", \\"2. cup\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`allLong\`. \`every\`: Are all words longer than 2 letters?

- \`allLong(['tea', 'milk'])\` → \`true\`
- \`allLong(['a', 'tea'])\` → \`false\``, hi: `Function \`allLong\` likho. \`every\`: Kya saare words 2 letters se lambe?

- \`allLong(['tea', 'milk'])\` → \`true\`
- \`allLong(['a', 'tea'])\` → \`false\`` }, starter: `function allLong(l) {
  
}`, solution: `function allLong(l) {
  return l.every((w) => w.length > 2);
}`, test: `return jsx({"f":"allLong","args":["['tea', 'milk']","['a', 'tea']","[]"],"src":[["/\\\\.every\\\\(/","Use \`every\` here","Yahan \`every\` use karo"]]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`freshSeats\`. \`fill\`: \`n\` seats, all \`'free'\`.

- \`freshSeats(3)\` → \`["free", "free", "free"]\`
- \`freshSeats(0)\` → \`[]\``, hi: `Function \`freshSeats\` likho. \`fill\`: \`n\` seats, sab \`'free'\`.

- \`freshSeats(3)\` → \`["free", "free", "free"]\`
- \`freshSeats(0)\` → \`[]\`` }, starter: `function freshSeats(n) {
  
}`, solution: `function freshSeats(n) {
  return Array(n).fill('free');
}`, test: 'return jsx({"f":"freshSeats","args":["3","0"],"src":[["/\\\\.fill\\\\(/","Use `fill` here","Yahan `fill` use karo"]]},["[\\"free\\", \\"free\\", \\"free\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`realValues\`. \`filter\`: Without \`null\` and \`undefined\` (0 stays).

- \`realValues([1, null, 0, undefined, ''])\` → \`[1, 0, ""]\`
- \`realValues([null])\` → \`[]\``, hi: `Function \`realValues\` likho. \`filter\`: \`null\`, \`undefined\` ke bina (0 rahe).

- \`realValues([1, null, 0, undefined, ''])\` → \`[1, 0, ""]\`
- \`realValues([null])\` → \`[]\`` }, starter: `function realValues(l) {
  
}`, solution: `function realValues(l) {
  return l.filter((x) => x !== null && x !== undefined);
}`, test: `return jsx({"f":"realValues","args":["[1, null, 0, undefined, '']","[null]"],"src":[["/\\\\.filter\\\\(/","Use \`filter\` here","Yahan \`filter\` use karo"]]},["[1, 0, \\"\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`firstExpensive\`. \`find\`: The first price over 100, or null.

- \`firstExpensive([50, 120, 300])\` → \`120\`
- \`firstExpensive([1])\` → \`null\``, hi: `Function \`firstExpensive\` likho. \`find\`: 100 se zyada pehli price, ya null.

- \`firstExpensive([50, 120, 300])\` → \`120\`
- \`firstExpensive([1])\` → \`null\`` }, starter: `function firstExpensive(l) {
  
}`, solution: `function firstExpensive(l) {
  return l.find((p) => p > 100) ?? null;
}`, test: 'return jsx({"f":"firstExpensive","args":["[50, 120, 300]","[1]"],"src":[["/\\\\.find\\\\(/","Use `find` here","Yahan `find` use karo"]]},["120","null"]);' } },
    { exercise: { task: { en: `Write the function \`placeOfNegative\`. \`findIndex\`: The place of the first negative number.

- \`placeOfNegative([3, -1, -5])\` → \`1\`
- \`placeOfNegative([1])\` → \`-1\``, hi: `Function \`placeOfNegative\` likho. \`findIndex\`: Pehle negative number ki jagah.

- \`placeOfNegative([3, -1, -5])\` → \`1\`
- \`placeOfNegative([1])\` → \`-1\`` }, starter: `function placeOfNegative(l) {
  
}`, solution: `function placeOfNegative(l) {
  return l.findIndex((x) => x < 0);
}`, test: 'return jsx({"f":"placeOfNegative","args":["[3, -1, -5]","[1]"],"src":[["/\\\\.findIndex\\\\(/","Use `findIndex` here","Yahan `findIndex` use karo"]]},["1","-1"]);' } },
    { exercise: { task: { en: `Write the function \`latestDone\`. \`findLast\`: The last finished task \`{ text, done }\`: its text, or null.

- \`latestDone([{ text: 'a', done: true }, { text: 'b', done: true }, { text: 'c', done: false }])\` → \`"b"\`
- \`latestDone([])\` → \`null\``, hi: `Function \`latestDone\` likho. \`findLast\`: Aakhri poora task \`{ text, done }\`: text, ya null.

- \`latestDone([{ text: 'a', done: true }, { text: 'b', done: true }, { text: 'c', done: false }])\` → \`"b"\`
- \`latestDone([])\` → \`null\`` }, starter: `function latestDone(l) {
  
}`, solution: `function latestDone(l) {
  return l.findLast((t) => t.done)?.text ?? null;
}`, test: `return jsx({"f":"latestDone","args":["[{ text: 'a', done: true }, { text: 'b', done: true }, { text: 'c', done: false }]","[]"],"src":[["/\\\\.findLast\\\\(/","Use \`findLast\` here","Yahan \`findLast\` use karo"]]},["\\"b\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`lastEvenPlace\`. \`findLastIndex\`: The place of the last even number.

- \`lastEvenPlace([2, 4, 5])\` → \`1\`
- \`lastEvenPlace([1])\` → \`-1\``, hi: `Function \`lastEvenPlace\` likho. \`findLastIndex\`: Aakhri even number ki jagah.

- \`lastEvenPlace([2, 4, 5])\` → \`1\`
- \`lastEvenPlace([1])\` → \`-1\`` }, starter: `function lastEvenPlace(l) {
  
}`, solution: `function lastEvenPlace(l) {
  return l.findLastIndex((x) => x % 2 === 0);
}`, test: 'return jsx({"f":"lastEvenPlace","args":["[2, 4, 5]","[1]"],"src":[["/\\\\.findLastIndex\\\\(/","Use `findLastIndex` here","Yahan `findLastIndex` use karo"]]},["1","-1"]);' } },
    { exercise: { task: { en: `Write the function \`flattenTwo\`. \`flat\`: Flatten two levels.

- \`flattenTwo([1, [2, [3, [4]]]])\` → \`[1, 2, 3, [4]]\`
- \`flattenTwo([])\` → \`[]\``, hi: `Function \`flattenTwo\` likho. \`flat\`: Do levels flat.

- \`flattenTwo([1, [2, [3, [4]]]])\` → \`[1, 2, 3, [4]]\`
- \`flattenTwo([])\` → \`[]\`` }, starter: `function flattenTwo(l) {
  
}`, solution: `function flattenTwo(l) {
  return l.flat(2);
}`, test: 'return jsx({"f":"flattenTwo","args":["[1, [2, [3, [4]]]]","[]"],"src":[["/\\\\.flat\\\\(/","Use `flat` here","Yahan `flat` use karo"]]},["[1, 2, 3, [4]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`wordsOfAll\`. \`flatMap\`: All words of all sentences in one list.

- \`wordsOfAll(['hot tea', 'cup'])\` → \`["hot", "tea", "cup"]\`
- \`wordsOfAll([])\` → \`[]\``, hi: `Function \`wordsOfAll\` likho. \`flatMap\`: Saare sentences ke saare words ek list mein.

- \`wordsOfAll(['hot tea', 'cup'])\` → \`["hot", "tea", "cup"]\`
- \`wordsOfAll([])\` → \`[]\`` }, starter: `function wordsOfAll(l) {
  
}`, solution: `function wordsOfAll(l) {
  return l.flatMap((s) => s.split(' '));
}`, test: `return jsx({"f":"wordsOfAll","args":["['hot tea', 'cup']","[]"],"src":[["/\\\\.flatMap\\\\(/","Use \`flatMap\` here","Yahan \`flatMap\` use karo"]]},["[\\"hot\\", \\"tea\\", \\"cup\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`addWithPlace\`. \`forEach\`: The sum of number times place (first place 0), with \`forEach\`.

- \`addWithPlace([5, 6, 7])\` → \`20\`
- \`addWithPlace([9])\` → \`0\``, hi: `Function \`addWithPlace\` likho. \`forEach\`: Number × jagah (pehli 0) ka jod, \`forEach\` se.

- \`addWithPlace([5, 6, 7])\` → \`20\`
- \`addWithPlace([9])\` → \`0\`` }, starter: `function addWithPlace(l) {
  
}`, solution: `function addWithPlace(l) {
  let sum = 0;
  l.forEach((x, i) => {
    sum += x * i;
  });
  return sum;
}`, test: 'return jsx({"f":"addWithPlace","args":["[5, 6, 7]","[9]"],"src":[["/\\\\.forEach\\\\(/","Use `forEach` here","Yahan `forEach` use karo"]]},["20","0"]);' } },
    { exercise: { task: { en: `Write the function \`everyThird\`. \`Array.from\`: The numbers 3, 6, 9 … (\`n\` of them).

- \`everyThird(4)\` → \`[3, 6, 9, 12]\`
- \`everyThird(0)\` → \`[]\``, hi: `Function \`everyThird\` likho. \`Array.from\`: Numbers 3, 6, 9 … (\`n\`).

- \`everyThird(4)\` → \`[3, 6, 9, 12]\`
- \`everyThird(0)\` → \`[]\`` }, starter: `function everyThird(n) {
  
}`, solution: `function everyThird(n) {
  return Array.from({ length: n }, (_, i) => (i + 1) * 3);
}`, test: 'return jsx({"f":"everyThird","args":["4","0"],"src":[["/Array\\\\.from/","Use `Array.from` here","Yahan `Array.from` use karo"]]},["[3, 6, 9, 12]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`isOnList\`. \`includes\`: Is the name on the guest list?

- \`isOnList(['Mia', 'Dev'], 'Dev')\` → \`true\`
- \`isOnList([], 'x')\` → \`false\``, hi: `Function \`isOnList\` likho. \`includes\`: Kya naam guest list mein?

- \`isOnList(['Mia', 'Dev'], 'Dev')\` → \`true\`
- \`isOnList([], 'x')\` → \`false\`` }, starter: `function isOnList(l, n) {
  
}`, solution: `function isOnList(l, n) {
  return l.includes(n);
}`, test: `return jsx({"f":"isOnList","args":["['Mia', 'Dev'], 'Dev'","[], 'x'"],"src":[["/\\\\.includes\\\\(/","Use \`includes\` here","Yahan \`includes\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`rankOfName\`. \`indexOf\`: In which place (from 1) is the name? Not there: 0.

- \`rankOfName(['Mia', 'Dev'], 'Dev')\` → \`2\`
- \`rankOfName(['a'], 'b')\` → \`0\``, hi: `Function \`rankOfName\` likho. \`indexOf\`: Naam kis number (1 se) par? Nahi: 0.

- \`rankOfName(['Mia', 'Dev'], 'Dev')\` → \`2\`
- \`rankOfName(['a'], 'b')\` → \`0\`` }, starter: `function rankOfName(l, n) {
  
}`, solution: `function rankOfName(l, n) {
  return l.indexOf(n) + 1;
}`, test: `return jsx({"f":"rankOfName","args":["['Mia', 'Dev'], 'Dev'","['a'], 'b'"],"src":[["/\\\\.indexOf\\\\(/","Use \`indexOf\` here","Yahan \`indexOf\` use karo"]]},["2","0"]);` } },
    { exercise: { task: { en: `Write the function \`asList\`. \`Array.isArray\`: Always a list: a single value is packed into one.

- \`asList(5)\` → \`[5]\`
- \`asList([1, 2])\` → \`[1, 2]\``, hi: `Function \`asList\` likho. \`Array.isArray\`: Hamesha list: akeli value list mein pack.

- \`asList(5)\` → \`[5]\`
- \`asList([1, 2])\` → \`[1, 2]\`` }, starter: `function asList(x) {
  
}`, solution: `function asList(x) {
  return Array.isArray(x) ? x : [x];
}`, test: 'return jsx({"f":"asList","args":["5","[1, 2]"],"src":[["/Array\\\\.isArray/","Use `Array.isArray` here","Yahan `Array.isArray` use karo"]]},["[5]","[1, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`pathFrom\`. \`join\`: Folders to a path with \`/\`.

- \`pathFrom(['a', 'b'])\` → \`"a/b"\`
- \`pathFrom([])\` → \`""\``, hi: `Function \`pathFrom\` likho. \`join\`: Folders se \`/\` wala path.

- \`pathFrom(['a', 'b'])\` → \`"a/b"\`
- \`pathFrom([])\` → \`""\`` }, starter: `function pathFrom(l) {
  
}`, solution: `function pathFrom(l) {
  return l.join('/');
}`, test: `return jsx({"f":"pathFrom","args":["['a', 'b']","[]"],"src":[["/\\\\.join\\\\(/","Use \`join\` here","Yahan \`join\` use karo"]]},["\\"a/b\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`placesOf\`. \`keys\`: All places of the list: \`[0, 1, 2]\` with \`keys()\`.

- \`placesOf(['x', 'y', 'z'])\` → \`[0, 1, 2]\`
- \`placesOf([])\` → \`[]\``, hi: `Function \`placesOf\` likho. \`keys\`: List ki saari jagah: \`keys()\` se \`[0, 1, 2]\`.

- \`placesOf(['x', 'y', 'z'])\` → \`[0, 1, 2]\`
- \`placesOf([])\` → \`[]\`` }, starter: `function placesOf(l) {
  
}`, solution: `function placesOf(l) {
  return [...l.keys()];
}`, test: `return jsx({"f":"placesOf","args":["['x', 'y', 'z']","[]"],"src":[["/\\\\.keys\\\\(/","Use \`keys\` here","Yahan \`keys\` use karo"]]},["[0, 1, 2]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sinceLast\`. \`lastIndexOf\`: How many elements come after the last \`x\`? (Not there: all.)

- \`sinceLast([1, 2, 1, 5, 6], 1)\` → \`2\`
- \`sinceLast([1, 2, 3], 9)\` → \`3\``, hi: `Function \`sinceLast\` likho. \`lastIndexOf\`: Aakhri \`x\` ke baad kitne elements? (Nahi: saare.)

- \`sinceLast([1, 2, 1, 5, 6], 1)\` → \`2\`
- \`sinceLast([1, 2, 3], 9)\` → \`3\`` }, starter: `function sinceLast(l, x) {
  
}`, solution: `function sinceLast(l, x) {
  return l.length - 1 - l.lastIndexOf(x);
}`, test: 'return jsx({"f":"sinceLast","args":["[1, 2, 1, 5, 6], 1","[1, 2, 3], 9"],"src":[["/\\\\.lastIndexOf\\\\(/","Use `lastIndexOf` here","Yahan `lastIndexOf` use karo"]]},["2","3"]);' } },
    { exercise: { task: { en: `Write the function \`halfOfAll\`. \`map\`: Half of every price.

- \`halfOfAll([10, 5])\` → \`[5, 2.5]\`
- \`halfOfAll([])\` → \`[]\``, hi: `Function \`halfOfAll\` likho. \`map\`: Har price ka aadha.

- \`halfOfAll([10, 5])\` → \`[5, 2.5]\`
- \`halfOfAll([])\` → \`[]\`` }, starter: `function halfOfAll(l) {
  
}`, solution: `function halfOfAll(l) {
  return l.map((x) => x / 2);
}`, test: 'return jsx({"f":"halfOfAll","args":["[10, 5]","[]"],"src":[["/\\\\.map\\\\(/","Use `map` here","Yahan `map` use karo"]]},["[5, 2.5]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`singleSeven\`. \`Array.of\`: A list with exactly one element 7 (\`Array(7)\` would be 7 empty places!); here for any number \`n\`.

- \`singleSeven(7)\` → \`[7]\`
- \`singleSeven(0)\` → \`[0]\``, hi: `Function \`singleSeven\` likho. \`Array.of\`: Theek ek element 7 wali list (\`Array(7)\` = 7 khaali jagah!); yahan kisi bhi \`n\` ke liye.

- \`singleSeven(7)\` → \`[7]\`
- \`singleSeven(0)\` → \`[0]\`` }, starter: `function singleSeven(n) {
  
}`, solution: `function singleSeven(n) {
  return Array.of(n);
}`, test: 'return jsx({"f":"singleSeven","args":["7","0"],"src":[["/Array\\\\.of/","Use `Array.of` here","Yahan `Array.of` use karo"]]},["[7]","[0]"]);' } },
    { exercise: { task: { en: `Write the function \`takeTop\`. \`pop\`: Take the top plate of the pile (last): \`[plate, rest]\`.

- \`takeTop(['a', 'b'])\` → \`["b", ["a"]]\`
- \`takeTop(['x'])\` → \`["x", []]\``, hi: `Function \`takeTop\` likho. \`pop\`: Dher ki sabse upar wali plate (aakhri): \`[plate, rest]\`.

- \`takeTop(['a', 'b'])\` → \`["b", ["a"]]\`
- \`takeTop(['x'])\` → \`["x", []]\`` }, starter: `function takeTop(l) {
  
}`, solution: `function takeTop(l) {
  const pile = [...l];
  const top = pile.pop();
  return [top, pile];
}`, test: `return jsx({"f":"takeTop","args":["['a', 'b']","['x']"],"src":[["/\\\\.pop\\\\(/","Use \`pop\` here","Yahan \`pop\` use karo"]]},["[\\"b\\", [\\"a\\"]]","[\\"x\\", []]"]);` } },
    { exercise: { task: { en: `Write the function \`newLength\`. \`push\`: \`push\` gives the new length back: use it.

- \`newLength([1, 2], 9)\` → \`3\`
- \`newLength([], 'a')\` → \`1\``, hi: `Function \`newLength\` likho. \`push\`: \`push\` nayi length deta hai: use karo.

- \`newLength([1, 2], 9)\` → \`3\`
- \`newLength([], 'a')\` → \`1\`` }, starter: `function newLength(l, x) {
  
}`, solution: `function newLength(l, x) {
  return [...l].push(x);
}`, test: `return jsx({"f":"newLength","args":["[1, 2], 9","[], 'a'"],"src":[["/\\\\.push\\\\(/","Use \`push\` here","Yahan \`push\` use karo"]]},["3","1"]);` } },
    { exercise: { task: { en: `Write the function \`longestLength\`. \`reduce\`: The length of the longest word.

- \`longestLength(['tea', 'coffee'])\` → \`6\`
- \`longestLength([])\` → \`0\``, hi: `Function \`longestLength\` likho. \`reduce\`: Sabse lambe word ki length.

- \`longestLength(['tea', 'coffee'])\` → \`6\`
- \`longestLength([])\` → \`0\`` }, starter: `function longestLength(l) {
  
}`, solution: `function longestLength(l) {
  return l.reduce((best, w) => Math.max(best, w.length), 0);
}`, test: `return jsx({"f":"longestLength","args":["['tea', 'coffee']","[]"],"src":[["/\\\\.reduce\\\\(/","Use \`reduce\` here","Yahan \`reduce\` use karo"]]},["6","0"]);` } },
    { exercise: { task: { en: `Write the function \`nestedPath\`. \`reduceRight\`: \`['a', 'b']\`, 1 → \`{ a: { b: 1 } }\`: from the right.

- \`nestedPath(['a', 'b'], 1)\` → \`{ a: { b: 1 } }\`
- \`nestedPath([], 5)\` → \`5\``, hi: `Function \`nestedPath\` likho. \`reduceRight\`: \`['a', 'b']\`, 1 → \`{ a: { b: 1 } }\`: right se.

- \`nestedPath(['a', 'b'], 1)\` → \`{ a: { b: 1 } }\`
- \`nestedPath([], 5)\` → \`5\`` }, starter: `function nestedPath(keys, value) {
  
}`, solution: `function nestedPath(keys, value) {
  return keys.reduceRight((v, k) => ({ [k]: v }), value);
}`, test: `return jsx({"f":"nestedPath","args":["['a', 'b'], 1","[], 5"],"src":[["/\\\\.reduceRight\\\\(/","Use \`reduceRight\` here","Yahan \`reduceRight\` use karo"]]},["{ a: { b: 1 } }","5"]);` } },
    { exercise: { task: { en: `Write the function \`backwardsCopy\`. \`reverse\`: A reversed copy; the original must stay.

- \`backwardsCopy([1, 2, 3])\` → \`[3, 2, 1]\`
- \`backwardsCopy([])\` → \`[]\``, hi: `Function \`backwardsCopy\` likho. \`reverse\`: Ulti copy; original waisa rahe.

- \`backwardsCopy([1, 2, 3])\` → \`[3, 2, 1]\`
- \`backwardsCopy([])\` → \`[]\`` }, starter: `function backwardsCopy(l) {
  
}`, solution: `function backwardsCopy(l) {
  return [...l].reverse();
}`, test: 'return jsx({"f":"backwardsCopy","args":["[1, 2, 3]","[]"],"src":[["/\\\\.reverse\\\\(/","Use `reverse` here","Yahan `reverse` use karo"]]},["[3, 2, 1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`nextInLine\`. \`shift\`: Who is next, and who remains? \`[next, rest]\`

- \`nextInLine(['Mia', 'Dev'])\` → \`["Mia", ["Dev"]]\`
- \`nextInLine(['x'])\` → \`["x", []]\``, hi: `Function \`nextInLine\` likho. \`shift\`: Agla kaun, baaki kaun? \`[next, rest]\`

- \`nextInLine(['Mia', 'Dev'])\` → \`["Mia", ["Dev"]]\`
- \`nextInLine(['x'])\` → \`["x", []]\`` }, starter: `function nextInLine(l) {
  
}`, solution: `function nextInLine(l) {
  const queue = [...l];
  const next = queue.shift();
  return [next, queue];
}`, test: `return jsx({"f":"nextInLine","args":["['Mia', 'Dev']","['x']"],"src":[["/\\\\.shift\\\\(/","Use \`shift\` here","Yahan \`shift\` use karo"]]},["[\\"Mia\\", [\\"Dev\\"]]","[\\"x\\", []]"]);` } },
    { exercise: { task: { en: `Write the function \`pageThree\`. \`slice\`: The elements of page \`p\` (from 1) with 3 per page.

- \`pageThree([1, 2, 3, 4, 5], 2)\` → \`[4, 5]\`
- \`pageThree([1], 1)\` → \`[1]\``, hi: `Function \`pageThree\` likho. \`slice\`: Page \`p\` (1 se) ke elements, 3 per page.

- \`pageThree([1, 2, 3, 4, 5], 2)\` → \`[4, 5]\`
- \`pageThree([1], 1)\` → \`[1]\`` }, starter: `function pageThree(l, p) {
  
}`, solution: `function pageThree(l, p) {
  return l.slice((p - 1) * 3, p * 3);
}`, test: 'return jsx({"f":"pageThree","args":["[1, 2, 3, 4, 5], 2","[1], 1"],"src":[["/\\\\.slice\\\\(/","Use `slice` here","Yahan `slice` use karo"]]},["[4, 5]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`anyEmpty\`. \`some\`: Is there an empty text?

- \`anyEmpty(['a', ''])\` → \`true\`
- \`anyEmpty(['a'])\` → \`false\``, hi: `Function \`anyEmpty\` likho. \`some\`: Kya koi khaali text?

- \`anyEmpty(['a', ''])\` → \`true\`
- \`anyEmpty(['a'])\` → \`false\`` }, starter: `function anyEmpty(l) {
  
}`, solution: `function anyEmpty(l) {
  return l.some((t) => t === '');
}`, test: `return jsx({"f":"anyEmpty","args":["['a', '']","['a']"],"src":[["/\\\\.some\\\\(/","Use \`some\` here","Yahan \`some\` use karo"]]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`byLastLetter\`. \`sort\`: Sort words by their last letter.

- \`byLastLetter(['tea', 'cup', 'jam'])\` → \`["tea", "jam", "cup"]\`
- \`byLastLetter([])\` → \`[]\``, hi: `Function \`byLastLetter\` likho. \`sort\`: Words aakhri letter se sort.

- \`byLastLetter(['tea', 'cup', 'jam'])\` → \`["tea", "jam", "cup"]\`
- \`byLastLetter([])\` → \`[]\`` }, starter: `function byLastLetter(l) {
  
}`, solution: `function byLastLetter(l) {
  return [...l].sort((a, b) => a.at(-1).localeCompare(b.at(-1)));
}`, test: `return jsx({"f":"byLastLetter","args":["['tea', 'cup', 'jam']","[]"],"src":[["/\\\\.sort\\\\(/","Use \`sort\` here","Yahan \`sort\` use karo"]]},["[\\"tea\\", \\"jam\\", \\"cup\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`cutOut\`. \`splice\`: Take \`n\` elements out from place \`i\`: \`[taken, rest]\`.

- \`cutOut([1, 2, 3, 4], 1, 2)\` → \`[[2, 3], [1, 4]]\`
- \`cutOut([1], 0, 1)\` → \`[[1], []]\``, hi: `Function \`cutOut\` likho. \`splice\`: Jagah \`i\` se \`n\` elements nikaalo: \`[taken, rest]\`.

- \`cutOut([1, 2, 3, 4], 1, 2)\` → \`[[2, 3], [1, 4]]\`
- \`cutOut([1], 0, 1)\` → \`[[1], []]\`` }, starter: `function cutOut(l, i, n) {
  
}`, solution: `function cutOut(l, i, n) {
  const rest = [...l];
  const taken = rest.splice(i, n);
  return [taken, rest];
}`, test: 'return jsx({"f":"cutOut","args":["[1, 2, 3, 4], 1, 2","[1], 0, 1"],"src":[["/\\\\.splice\\\\(/","Use `splice` here","Yahan `splice` use karo"]]},["[[2, 3], [1, 4]]","[[1], []]"]);' } },
    { exercise: { task: { en: `Write the function \`newestFirst\`. \`toReversed\`: The list backwards as a new list.

- \`newestFirst([1, 2, 3])\` → \`[3, 2, 1]\`
- \`newestFirst(['a'])\` → \`["a"]\``, hi: `Function \`newestFirst\` likho. \`toReversed\`: List ulti, nayi list.

- \`newestFirst([1, 2, 3])\` → \`[3, 2, 1]\`
- \`newestFirst(['a'])\` → \`["a"]\`` }, starter: `function newestFirst(l) {
  
}`, solution: `function newestFirst(l) {
  return l.toReversed();
}`, test: `return jsx({"f":"newestFirst","args":["[1, 2, 3]","['a']"],"src":[["/\\\\.toReversed\\\\(/","Use \`toReversed\` here","Yahan \`toReversed\` use karo"]]},["[3, 2, 1]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`cheapestTwo\`. \`toSorted\`: The two smallest numbers, ascending.

- \`cheapestTwo([9, 1, 10, 2])\` → \`[1, 2]\`
- \`cheapestTwo([5])\` → \`[5]\``, hi: `Function \`cheapestTwo\` likho. \`toSorted\`: Do sabse chhote numbers, badhte.

- \`cheapestTwo([9, 1, 10, 2])\` → \`[1, 2]\`
- \`cheapestTwo([5])\` → \`[5]\`` }, starter: `function cheapestTwo(l) {
  
}`, solution: `function cheapestTwo(l) {
  return l.toSorted((a, b) => a - b).slice(0, 2);
}`, test: 'return jsx({"f":"cheapestTwo","args":["[9, 1, 10, 2]","[5]"],"src":[["/\\\\.toSorted\\\\(/","Use `toSorted` here","Yahan `toSorted` use karo"]]},["[1, 2]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`replaceTwo\`. \`toSpliced\`: From place 1 on, 2 elements are replaced by \`x\`; new list.

- \`replaceTwo([1, 2, 3, 4], 'x')\` → \`[1, "x", 4]\`
- \`replaceTwo([1], 'x')\` → \`[1, "x"]\``, hi: `Function \`replaceTwo\` likho. \`toSpliced\`: Jagah 1 se 2 elements ki jagah \`x\`; nayi list.

- \`replaceTwo([1, 2, 3, 4], 'x')\` → \`[1, "x", 4]\`
- \`replaceTwo([1], 'x')\` → \`[1, "x"]\`` }, starter: `function replaceTwo(l, x) {
  
}`, solution: `function replaceTwo(l, x) {
  return l.toSpliced(1, 2, x);
}`, test: `return jsx({"f":"replaceTwo","args":["[1, 2, 3, 4], 'x'","[1], 'x'"],"src":[["/\\\\.toSpliced\\\\(/","Use \`toSpliced\` here","Yahan \`toSpliced\` use karo"]]},["[1, \\"x\\", 4]","[1, \\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`putFirst\`. \`unshift\`: Put \`x\` in front of a copy.

- \`putFirst([2, 3], 1)\` → \`[1, 2, 3]\`
- \`putFirst([], 1)\` → \`[1]\``, hi: `Function \`putFirst\` likho. \`unshift\`: Copy ke aage \`x\`.

- \`putFirst([2, 3], 1)\` → \`[1, 2, 3]\`
- \`putFirst([], 1)\` → \`[1]\`` }, starter: `function putFirst(l, x) {
  
}`, solution: `function putFirst(l, x) {
  const copy = [...l];
  copy.unshift(x);
  return copy;
}`, test: 'return jsx({"f":"putFirst","args":["[2, 3], 1","[], 1"],"src":[["/\\\\.unshift\\\\(/","Use `unshift` here","Yahan `unshift` use karo"]]},["[1, 2, 3]","[1]"]);' } },
    { exercise: { task: { en: `Write the function \`changedSeat\`. \`with\`: A new list in which place \`i\` has the value \`x\`.

- \`changedSeat(['a', 'b', 'c'], 1, 'X')\` → \`["a", "X", "c"]\`
- \`changedSeat([1], 0, 2)\` → \`[2]\``, hi: `Function \`changedSeat\` likho. \`with\`: Nayi list jisme jagah \`i\` par \`x\`.

- \`changedSeat(['a', 'b', 'c'], 1, 'X')\` → \`["a", "X", "c"]\`
- \`changedSeat([1], 0, 2)\` → \`[2]\`` }, starter: `function changedSeat(l, i, x) {
  
}`, solution: `function changedSeat(l, i, x) {
  return l.with(i, x);
}`, test: `return jsx({"f":"changedSeat","args":["['a', 'b', 'c'], 1, 'X'","[1], 0, 2"],"src":[["/\\\\.with\\\\(/","Use \`with\` here","Yahan \`with\` use karo"]]},["[\\"a\\", \\"X\\", \\"c\\"]","[2]"]);` } },
    { exercise: { task: { en: `Write the function \`spelledOut\`. \`values\`: The values with \`values()\`, joined with dashes.

- \`spelledOut(['t', 'e', 'a'])\` → \`"t-e-a"\`
- \`spelledOut([])\` → \`""\``, hi: `Function \`spelledOut\` likho. \`values\`: \`values()\` se values, dash se jude.

- \`spelledOut(['t', 'e', 'a'])\` → \`"t-e-a"\`
- \`spelledOut([])\` → \`""\`` }, starter: `function spelledOut(l) {
  
}`, solution: `function spelledOut(l) {
  return [...l.values()].join('-');
}`, test: `return jsx({"f":"spelledOut","args":["['t', 'e', 'a']","[]"],"src":[["/\\\\.values\\\\(/","Use \`values\` here","Yahan \`values\` use karo"]]},["\\"t-e-a\\"","\\"\\""]);` } },
  ],
};
