export default {
  id: 'js-rare-syntax',
  title: { en: 'Syntax almost nobody has seen', hi: 'Syntax jo shayad hi kisi ne dekha ho' },
  blocks: [
    { en: 'You will not write most of this every day. But you will meet it in the code of others, in minified files and in job interviews, and then you will be the one who knows.', hi: 'Ye roz nahi likhoge. Par doosron ke code, minified files aur job interviews mein milega, aur tab tum hi honge jo jaante ho.' },
    { exercise: { task: { en: `Write the function \`labelledSearch\`. A **label** in front of a loop: \`rows: for (…)\`, then \`break rows\` leaves both loops. \`[row, column]\` of the first \`x\`, or null.

- \`labelledSearch([[1, 2], [3, 4]], 3)\` → \`[1, 0]\`
- \`labelledSearch([[1]], 9)\` → \`null\``, hi: `Function \`labelledSearch\` likho. Loop ke aage **label**: \`rows: for (…)\`, phir \`break rows\` dono loops chhodta hai. Pehle \`x\` ki \`[row, column]\`, ya null.

- \`labelledSearch([[1, 2], [3, 4]], 3)\` → \`[1, 0]\`
- \`labelledSearch([[1]], 9)\` → \`null\`` }, starter: `function labelledSearch(grid, x) {
  
}`, solution: `function labelledSearch(grid, x) {
  let found = null;
  rows: for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === x) {
        found = [r, c];
        break rows;
      }
    }
  }
  return found;
}`, test: 'return jsx({"f":"labelledSearch","args":["[[1, 2], [3, 4]], 3","[[1]], 9"]},["[1, 0]","null"]);' } },
    { exercise: { task: { en: `Write the function \`skipBadRows\`. \`continue rows\` jumps to the next row: sum of all rows that contain no negative number.

- \`skipBadRows([[1, 2], [3, -1, 50], [4]])\` → \`7\`
- \`skipBadRows([[-1]])\` → \`0\``, hi: `Function \`skipBadRows\` likho. \`continue rows\` agli row par: un rows ka jod jinme koi negative nahi.

- \`skipBadRows([[1, 2], [3, -1, 50], [4]])\` → \`7\`
- \`skipBadRows([[-1]])\` → \`0\`` }, starter: `function skipBadRows(grid) {
  
}`, solution: `function skipBadRows(grid) {
  let total = 0;
  rows: for (const row of grid) {
    let sum = 0;
    for (const x of row) {
      if (x < 0) continue rows;
      sum += x;
    }
    total += sum;
  }
  return total;
}`, test: 'return jsx({"f":"skipBadRows","args":["[[1, 2], [3, -1, 50], [4]]","[[-1]]"]},["7","0"]);' } },
    { exercise: { task: { en: `Write the function \`twoCounters\`. The comma in a \`for\`: two counters at once, one up, one down. Is the text the same from both sides?

- \`twoCounters('level')\` → \`true\`
- \`twoCounters('tea')\` → \`false\``, hi: `Function \`twoCounters\` likho. \`for\` mein comma: do counters ek saath, ek upar, ek neeche. Kya text dono taraf se same?

- \`twoCounters('level')\` → \`true\`
- \`twoCounters('tea')\` → \`false\`` }, starter: `function twoCounters(text) {
  
}`, solution: `function twoCounters(text) {
  for (let i = 0, k = text.length - 1; i < k; i++, k--)
    if (text[i] !== text[k]) return false;
  return true;
}`, test: `return jsx({"f":"twoCounters","args":["'level'","'tea'","''"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`dynamicMethods\`. Computed names: an object with a method \`getName\`, \`getAge\` … for each key, which gives the value. Call all of them and give the results as an object \`{ getName: 'Mia' }\`.

- \`dynamicMethods({ name: 'Mia', age: 21 })\` → \`{ getName: "Mia", getAge: 21 }\`
- \`dynamicMethods({})\` → \`{}\``, hi: `Function \`dynamicMethods\` likho. Computed names: har key ke liye \`getName\`, \`getAge\` … method, jo value de. Sab bulao, results object \`{ getName: 'Mia' }\` mein.

- \`dynamicMethods({ name: 'Mia', age: 21 })\` → \`{ getName: "Mia", getAge: 21 }\`
- \`dynamicMethods({})\` → \`{}\`` }, starter: `function dynamicMethods(data) {
  
}`, solution: `function dynamicMethods(data) {
  const tool = {};
  for (const key of Object.keys(data)) {
    Object.assign(tool, {
      [\`get\${key[0].toUpperCase()}\${key.slice(1)}\`]() {
        return data[key];
      },
    });
  }
  return Object.fromEntries(
    Object.entries(tool).map(([name, f]) => [name, f()]),
  );
}`, test: `return jsx({"f":"dynamicMethods","args":["{ name: 'Mia', age: 21 }","{}"]},[["{ getName: \\"Mia\\", getAge: 21 }","{ getAge: 21, getName: \\"Mia\\" }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`ifMissing\`. Logical assignment: \`??=\` only if null or undefined, \`||=\` if falsy, \`&&=\` if truthy. Settings: \`size ??= 10\`, \`name ||= 'Guest'\`, \`token &&= '***'\`. Give a new object.

- \`ifMissing({ size: 0, name: '', token: 'abc' })\` → \`{ size: 0, name: "Guest", token: "***" }\`
- \`ifMissing({ name: 'Mia', token: null })\` → \`{ name: "Mia", token: null, size: 10 }\``, hi: `Function \`ifMissing\` likho. Logical assignment: \`??=\` sirf null/undefined, \`||=\` falsy, \`&&=\` truthy par. Settings: \`size ??= 10\`, \`name ||= 'Guest'\`, \`token &&= '***'\`. Naya object.

- \`ifMissing({ size: 0, name: '', token: 'abc' })\` → \`{ size: 0, name: "Guest", token: "***" }\`
- \`ifMissing({ name: 'Mia', token: null })\` → \`{ name: "Mia", token: null, size: 10 }\`` }, starter: `function ifMissing(settings) {
  
}`, solution: `function ifMissing(settings) {
  const s = { ...settings };
  s.size ??= 10;
  s.name ||= 'Guest';
  s.token &&= '***';
  return s;
}`, test: `return jsx({"f":"ifMissing","args":["{ size: 0, name: '', token: 'abc' }","{ name: 'Mia', token: null }"]},[["{ size: 0, name: \\"Guest\\", token: \\"***\\" }","{ name: \\"Guest\\", size: 0, token: \\"***\\" }"],["{ name: \\"Mia\\", token: null, size: 10 }","{ name: \\"Mia\\", size: 10, token: null }"]]);` } },
    { exercise: { task: { en: `Write the function \`deepTake\`. Destructuring with new names, defaults and rest: from \`{ user: { name, address: { city = 'unknown' } = {} }, ...others }\` give \`[name, city, others]\`.

- \`deepTake({ user: { name: 'Mia', address: { city: 'Pune' } }, a: 1 })\` → \`["Mia", "Pune", { a: 1 }]\`
- \`deepTake({ user: { name: 'Dev' } })\` → \`["Dev", "unknown", {}]\``, hi: `Function \`deepTake\` likho. Naye naam, defaults aur rest wali destructuring: \`{ user: { name, address: { city = 'unknown' } = {} }, ...others }\` se \`[name, city, others]\`.

- \`deepTake({ user: { name: 'Mia', address: { city: 'Pune' } }, a: 1 })\` → \`["Mia", "Pune", { a: 1 }]\`
- \`deepTake({ user: { name: 'Dev' } })\` → \`["Dev", "unknown", {}]\`` }, starter: `function deepTake({
  user: { name, address: { city = 'unknown' } = {} },
  ...others
}) {
  
}`, solution: `function deepTake({
  user: { name, address: { city = 'unknown' } = {} },
  ...others
}) {
  return [name, city, others];
}`, test: `return jsx({"f":"deepTake","args":["{ user: { name: 'Mia', address: { city: 'Pune' } }, a: 1 }","{ user: { name: 'Dev' } }"]},["[\\"Mia\\", \\"Pune\\", { a: 1 }]","[\\"Dev\\", \\"unknown\\", {}]"]);` } },
    { exercise: { task: { en: `Write the function \`swapThree\`. Rotate three variables in one line with destructuring: \`[a, b, c]\` → \`[c, a, b]\`.

- \`swapThree(1, 2, 3)\` → \`[3, 1, 2]\`
- \`swapThree('x', 'y', 'z')\` → \`["z", "x", "y"]\``, hi: `Function \`swapThree\` likho. Teen variables ko ek line mein ghumao: \`[a, b, c]\` → \`[c, a, b]\`.

- \`swapThree(1, 2, 3)\` → \`[3, 1, 2]\`
- \`swapThree('x', 'y', 'z')\` → \`["z", "x", "y"]\`` }, starter: `function swapThree(a, b, c) {
  
}`, solution: `function swapThree(a, b, c) {
  [a, b, c] = [c, a, b];
  return [a, b, c];
}`, test: `return jsx({"f":"swapThree","args":["1, 2, 3","'x', 'y', 'z'"]},["[3, 1, 2]","[\\"z\\", \\"x\\", \\"y\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`defaultFromBefore\`. A default value may use the parameters before it: \`(width, height = width, area = width * height)\`. Give \`[width, height, area]\`.

- \`defaultFromBefore(4)\` → \`[4, 4, 16]\`
- \`defaultFromBefore(4, 5)\` → \`[4, 5, 20]\``, hi: `Function \`defaultFromBefore\` likho. Default value pehle wale parameters use kar sakti hai: \`(width, height = width, area = width * height)\`. \`[width, height, area]\` do.

- \`defaultFromBefore(4)\` → \`[4, 4, 16]\`
- \`defaultFromBefore(4, 5)\` → \`[4, 5, 20]\`` }, starter: `function defaultFromBefore(width, height = width, area = width * height) {
  
}`, solution: `function defaultFromBefore(width, height = width, area = width * height) {
  return [width, height, area];
}`, test: 'return jsx({"f":"defaultFromBefore","args":["4","4, 5","4, 5, 1"]},["[4, 4, 16]","[4, 5, 20]","[4, 5, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`numberForms\`. The same number in different clothes: \`0b…\`, \`0o…\`, \`0x…\`, \`1_000\`, \`1e3\`, \`5n\`. Read such a text (without \`n\`) with \`Number\` (the \`_\` must go first).

- \`numberForms('0b101')\` → \`5\`
- \`numberForms('0xff')\` → \`255\``, hi: `Function \`numberForms\` likho. Ek hi number alag kapdon mein: \`0b…\`, \`0o…\`, \`0x…\`, \`1_000\`, \`1e3\`. Aisa text \`Number\` se padho (\`_\` pehle hatao).

- \`numberForms('0b101')\` → \`5\`
- \`numberForms('0xff')\` → \`255\`` }, starter: `function numberForms(text) {
  
}`, solution: `function numberForms(text) {
  return Number(text.replaceAll('_', ''));
}`, test: `return jsx({"f":"numberForms","args":["'0b101'","'0xff'","'1_000_000'","'0o17'","'2e3'"]},["5","255","1000000","15","2000"]);` } },
    { exercise: { task: { en: `Write the function \`rawTemplate\`. \`String.raw\` leaves the backslashes as they are. Build a Windows path from the parts: \`C:\\new\\test\`.

- \`rawTemplate('C:', ['new', 'test'])\` → \`"C:\\\\new\\\\test"\`
- \`rawTemplate('D:', [])\` → \`"D:"\``, hi: `Function \`rawTemplate\` likho. \`String.raw\` backslashes waise hi rakhta hai. Parts se Windows path: \`C:\\new\\test\`.

- \`rawTemplate('C:', ['new', 'test'])\` → \`"C:\\\\new\\\\test"\`
- \`rawTemplate('D:', [])\` → \`"D:"\`` }, starter: `function rawTemplate(drive, parts) {
  
}`, solution: `function rawTemplate(drive, parts) {
  return [drive, ...parts].join(String.raw\`\\ \`.trim());
}`, test: `return jsx({"f":"rawTemplate","args":["'C:', ['new', 'test']","'D:', []"]},["\\"C:\\\\\\\\new\\\\\\\\test\\"","\\"D:\\""]);` } },
    { exercise: { task: { en: `Write the function \`tagParts\`. A tag function gets the fixed parts and the values separately. Write \`mark\` and use it for \`\` mark\`Hi \${name}, you are \${age}.\` \`\`: values go into \`<b>\`.

- \`tagParts('Mia', 21)\` → \`"Hi <b>Mia</b>, you are <b>21</b>."\`
- \`tagParts('Dev', 0)\` → \`"Hi <b>Dev</b>, you are <b>0</b>."\``, hi: `Function \`tagParts\` likho. Tag function ko fixed parts aur values alag milti hain. \`mark\` likho, \`\` mark\`Hi \${name}, you are \${age}.\` \`\` mein use karo: values \`<b>\` mein.

- \`tagParts('Mia', 21)\` → \`"Hi <b>Mia</b>, you are <b>21</b>."\`
- \`tagParts('Dev', 0)\` → \`"Hi <b>Dev</b>, you are <b>0</b>."\`` }, starter: `function tagParts(name, age) {
  
}`, solution: `function tagParts(name, age) {
  const mark = (texts, ...values) =>
    texts.reduce((all, t, i) => \`\${all}<b>\${values[i - 1]}</b>\${t}\`);
  return mark\`Hi \${name}, you are \${age}.\`;
}`, test: `return jsx({"f":"tagParts","args":["'Mia', 21","'Dev', 0"]},["\\"Hi <b>Mia</b>, you are <b>21</b>.\\"","\\"Hi <b>Dev</b>, you are <b>0</b>.\\""]);` } },
    { exercise: { task: { en: `Write the function \`newOrNot\`. \`new.target\` tells whether a function was called with \`new\`. Give the answers of both ways of calling \`Tea\`: \`'with new'\` and \`other\`.

- \`newOrNot('without')\` → \`["with new", "without"]\`
- \`newOrNot('plain call')\` → \`["with new", "plain call"]\``, hi: `Function \`newOrNot\` likho. \`new.target\` batata hai function \`new\` se bulaya ya nahi. \`Tea\` dono tareekon se bulao, jawab do: \`'with new'\` aur \`other\`.

- \`newOrNot('without')\` → \`["with new", "without"]\`
- \`newOrNot('plain call')\` → \`["with new", "plain call"]\`` }, starter: `function newOrNot(other) {
  
}`, solution: `function newOrNot(other) {
  function Tea() {
    const how = new.target ? 'with new' : other;
    if (!new.target) return how;
    this.how = how;
  }
  return [new Tea().how, Tea()];
}`, test: `return jsx({"f":"newOrNot","args":["'without'","'plain call'"]},["[\\"with new\\", \\"without\\"]","[\\"with new\\", \\"plain call\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`staticBlock\`. A \`static { … }\` block runs once when the class is made. Fill a private table with it and look up a price.

- \`staticBlock(['tea', 'coffee'], 'coffee')\` → \`20\`
- \`staticBlock(['tea'], 'milk')\` → \`null\``, hi: `Function \`staticBlock\` likho. \`static { … }\` block class bante hi ek baar chalta hai. Private table bharo, price dekho.

- \`staticBlock(['tea', 'coffee'], 'coffee')\` → \`20\`
- \`staticBlock(['tea'], 'milk')\` → \`null\`` }, starter: `function staticBlock(names, wanted) {
  
}`, solution: `function staticBlock(names, wanted) {
  class Menu {
    static #prices = new Map();
    static {
      names.forEach((n, i) => Menu.#prices.set(n, (i + 1) * 10));
    }
    static price = (name) => Menu.#prices.get(name) ?? null;
  }
  return Menu.price(wanted);
}`, test: `return jsx({"f":"staticBlock","args":["['tea', 'coffee'], 'coffee'","['tea'], 'milk'"]},["20","null"]);` } },
    { exercise: { task: { en: `Write the function \`privateCheck\`. \`#key in object\` says whether an object really comes from this class. Test a list of \`'real'\` (a real ticket), \`'copy'\` (\`{ ...real }\`) and other values (a number or \`null\` must not crash).

- \`privateCheck(['real', 'copy'])\` → \`[true, false]\`
- \`privateCheck([5, null, 'real'])\` → \`[false, false, true]\``, hi: `Function \`privateCheck\` likho. \`#key in object\` batata hai object sach mein is class ka hai. List test karo: \`'real'\` (asli ticket), \`'copy'\` (\`{ ...real }\`) aur doosri values (number ya \`null\` par crash nahi).

- \`privateCheck(['real', 'copy'])\` → \`[true, false]\`
- \`privateCheck([5, null, 'real'])\` → \`[false, false, true]\`` }, starter: `function privateCheck(list) {
  
}`, solution: `function privateCheck(list) {
  class Ticket {
    #key = 1;
    static isReal(thing) {
      return typeof thing === 'object' && thing !== null && #key in thing;
    }
  }
  const real = new Ticket();
  const things = { real, copy: { ...real } };
  return list.map((x) => Ticket.isReal(things[x] ?? x));
}`, test: `return jsx({"f":"privateCheck","args":["['real', 'copy']","[5, null, 'real']"]},["[true, false]","[false, false, true]"]);` } },
    { exercise: { task: { en: `Write the function \`functionFromText\`. \`new Function('a', 'b', 'return a + b')\` makes a function out of text (never with foreign texts!). Calculate a formula with \`x\`.

- \`functionFromText('x * x + 1', 3)\` → \`10\`
- \`functionFromText('Math.sqrt(x)', 16)\` → \`4\``, hi: `Function \`functionFromText\` likho. \`new Function('a', 'b', 'return a + b')\` text se function banata hai (kabhi paraye text se nahi!). \`x\` wala formula calculate karo.

- \`functionFromText('x * x + 1', 3)\` → \`10\`
- \`functionFromText('Math.sqrt(x)', 16)\` → \`4\`` }, starter: `function functionFromText(formula, x) {
  
}`, solution: `function functionFromText(formula, x) {
  return new Function('x', \`return \${formula}\`)(x);
}`, test: `return jsx({"f":"functionFromText","args":["'x * x + 1', 3","'Math.sqrt(x)', 16"]},["10","4"]);` } },
    { exercise: { task: { en: `Write the function \`generatorKinds\`. There is no name \`GeneratorFunction\` in the language, you have to fetch it: \`Object.getPrototypeOf(function* () {}).constructor\`. Make from the text \`'yield 1; yield 2;'\` a generator and give its values.

- \`generatorKinds('yield 1; yield 2;')\` → \`[1, 2]\`
- \`generatorKinds('yield* [5, 6]')\` → \`[5, 6]\``, hi: `Function \`generatorKinds\` likho. Language mein \`GeneratorFunction\` naam seedha nahi, lana padta hai: \`Object.getPrototypeOf(function* () {}).constructor\`. Text \`'yield 1; yield 2;'\` se generator, uski values do.

- \`generatorKinds('yield 1; yield 2;')\` → \`[1, 2]\`
- \`generatorKinds('yield* [5, 6]')\` → \`[5, 6]\`` }, starter: `function generatorKinds(code) {
  
}`, solution: `function generatorKinds(code) {
  const GeneratorFunction = Object.getPrototypeOf(
    function* () {},
  ).constructor;
  return [...new GeneratorFunction(code)()];
}`, test: `return jsx({"f":"generatorKinds","args":["'yield 1; yield 2;'","'yield* [5, 6]'"]},["[1, 2]","[5, 6]"]);` } },
  ],
};
