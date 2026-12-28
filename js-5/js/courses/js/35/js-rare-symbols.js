export default {
  id: 'js-rare-symbols',
  title: { en: 'Symbols: change how the language treats your objects', hi: 'Symbols: language tumhare objects se kaise pesh aaye' },
  blocks: [
    { en: '`for … of`, `instanceof`, `+`, `concat`, `split`: all of them ask your object first whether it has a special method. The names of these methods are the *well-known symbols*. That is how libraries work their magic.', hi: '`for … of`, `instanceof`, `+`, `concat`, `split`: sab pehle tumhare object se poochhte hain ki uske paas special method hai ya nahi. In methods ke naam *well-known symbols*. Libraries ka jaadu yahi hai.' },
    { exercise: { task: { en: `Write the function \`moneyObject\`. Make an object that is \`₹500\` as text, 500 as a number: \`[Symbol.toPrimitive](hint)\`. Give \`[\`\${m}\`, m * 2, m + 1]\`.

- \`moneyObject(500)\` → \`["₹500", 1000, 501]\`
- \`moneyObject(0)\` → \`["₹0", 0, 1]\``, hi: `Function \`moneyObject\` likho. Object jo text mein \`₹500\`, number mein 500: \`[Symbol.toPrimitive](hint)\`. \`[\`\${m}\`, m * 2, m + 1]\` do.

- \`moneyObject(500)\` → \`["₹500", 1000, 501]\`
- \`moneyObject(0)\` → \`["₹0", 0, 1]\`` }, starter: `function moneyObject(amount) {
  
}`, solution: `function moneyObject(amount) {
  const m = {
    [Symbol.toPrimitive]: (hint) =>
      hint === 'string' ? \`₹\${amount}\` : amount,
  };
  return [\`\${m}\`, m * 2, m + 1];
}`, test: 'return jsx({"f":"moneyObject","args":["500","0"]},["[\\"₹500\\", 1000, 501]","[\\"₹0\\", 0, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`evenClass\`. \`x instanceof Even\` should be true for even numbers: \`static [Symbol.hasInstance](x)\`. Test a list.

- \`evenClass([2, 3, 0])\` → \`[true, false, true]\`
- \`evenClass([])\` → \`[]\``, hi: `Function \`evenClass\` likho. \`x instanceof Even\` even numbers par true: \`static [Symbol.hasInstance](x)\`. List test karo.

- \`evenClass([2, 3, 0])\` → \`[true, false, true]\`
- \`evenClass([])\` → \`[]\`` }, starter: `function evenClass(list) {
  
}`, solution: `function evenClass(list) {
  class Even {
    static [Symbol.hasInstance](x) {
      return x % 2 === 0;
    }
  }
  return list.map((x) => x instanceof Even);
}`, test: 'return jsx({"f":"evenClass","args":["[2, 3, 0]","[]"]},["[true, false, true]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`namedTag\`. \`Object.prototype.toString.call(x)\` gives \`[object Cart]\` if the class has a getter \`[Symbol.toStringTag]\`. Give this text for a class with the tag \`name\`.

- \`namedTag('Cart')\` → \`"[object Cart]"\`
- \`namedTag('Tea')\` → \`"[object Tea]"\``, hi: `Function \`namedTag\` likho. Class mein \`[Symbol.toStringTag]\` getter ho toh \`Object.prototype.toString.call(x)\` \`[object Cart]\` deta hai. Tag \`name\` wali class ke liye text do.

- \`namedTag('Cart')\` → \`"[object Cart]"\`
- \`namedTag('Tea')\` → \`"[object Tea]"\`` }, starter: `function namedTag(name) {
  
}`, solution: `function namedTag(name) {
  class Thing {
    get [Symbol.toStringTag]() {
      return name;
    }
  }
  return Object.prototype.toString.call(new Thing());
}`, test: `return jsx({"f":"namedTag","args":["'Cart'","'Tea'"]},["\\"[object Cart]\\"","\\"[object Tea]\\""]);` } },
    { exercise: { task: { en: `Write the function \`spreadable\`. \`[].concat(x)\` takes an array apart, an object not. With \`[Symbol.isConcatSpreadable]: true\` it does so with an object that has \`length\` and 0, 1 …. Give \`['start'].concat(thing)\`.

- \`spreadable(['a', 'b'])\` → \`["start", "a", "b"]\`
- \`spreadable([])\` → \`["start"]\``, hi: `Function \`spreadable\` likho. \`[].concat(x)\` array todta hai, object nahi. \`[Symbol.isConcatSpreadable]: true\` se \`length\` aur 0, 1 … wala object bhi. \`['start'].concat(thing)\` do.

- \`spreadable(['a', 'b'])\` → \`["start", "a", "b"]\`
- \`spreadable([])\` → \`["start"]\`` }, starter: `function spreadable(list) {
  
}`, solution: `function spreadable(list) {
  return ['start'].concat({
    ...list,
    length: list.length,
    [Symbol.isConcatSpreadable]: true,
  });
}`, test: `return jsx({"f":"spreadable","args":["['a', 'b']","[]"]},["[\\"start\\", \\"a\\", \\"b\\"]","[\\"start\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`splitWithTool\`. \`text.split(tool)\` calls \`tool[Symbol.split](text)\`. Build a tool that cuts a text into pieces of \`n\` signs.

- \`splitWithTool('abcdefg', 3)\` → \`["abc", "def", "g"]\`
- \`splitWithTool('ab', 5)\` → \`["ab"]\``, hi: `Function \`splitWithTool\` likho. \`text.split(tool)\` \`tool[Symbol.split](text)\` bulata hai. Tool banao jo text ko \`n\` signs ke tukdon mein kaate.

- \`splitWithTool('abcdefg', 3)\` → \`["abc", "def", "g"]\`
- \`splitWithTool('ab', 5)\` → \`["ab"]\`` }, starter: `function splitWithTool(text, n) {
  
}`, solution: `function splitWithTool(text, n) {
  const tool = {
    [Symbol.split]: (t) =>
      Array.from({ length: Math.ceil(t.length / n) }, (_, i) =>
        t.slice(i * n, i * n + n),
      ),
  };
  return text.split(tool);
}`, test: `return jsx({"f":"splitWithTool","args":["'abcdefg', 3","'ab', 5"]},["[\\"abc\\", \\"def\\", \\"g\\"]","[\\"ab\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`replaceWithTool\`. \`text.replace(tool, x)\` calls \`tool[Symbol.replace](text, x)\`. A tool that replaces every word of a list.

- \`replaceWithTool('tea and milk', ['tea', 'milk'], '*')\` → \`"* and *"\`
- \`replaceWithTool('x', [], '*')\` → \`"x"\``, hi: `Function \`replaceWithTool\` likho. \`text.replace(tool, x)\` \`tool[Symbol.replace](text, x)\` bulata hai. Tool jo list ke har word ko badle.

- \`replaceWithTool('tea and milk', ['tea', 'milk'], '*')\` → \`"* and *"\`
- \`replaceWithTool('x', [], '*')\` → \`"x"\`` }, starter: `function replaceWithTool(text, words, by) {
  
}`, solution: `function replaceWithTool(text, words, by) {
  const tool = {
    [Symbol.replace]: (t, x) =>
      words.reduce((all, w) => all.replaceAll(w, x), t),
  };
  return text.replace(tool, by);
}`, test: `return jsx({"f":"replaceWithTool","args":["'tea and milk', ['tea', 'milk'], '*'","'x', [], '*'"]},["\\"* and *\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`plainArrayBack\`. A class \`Stack extends Array\`: \`map\` normally gives a \`Stack\` again. With \`static get [Symbol.species]() { return Array; }\` it gives a plain array. Give \`[s instanceof Stack, s.map(x => x) instanceof Stack]\`.

- \`plainArrayBack(true)\` → \`[true, false]\`
- \`plainArrayBack(false)\` → \`[true, true]\``, hi: `Function \`plainArrayBack\` likho. \`Stack extends Array\`: \`map\` normally phir \`Stack\` deta hai. \`static get [Symbol.species]() { return Array; }\` se saada array. \`[s instanceof Stack, s.map(x => x) instanceof Stack]\` do.

- \`plainArrayBack(true)\` → \`[true, false]\`
- \`plainArrayBack(false)\` → \`[true, true]\`` }, starter: `function plainArrayBack(withSpecies) {
  
}`, solution: `function plainArrayBack(withSpecies) {
  class Stack extends Array {
    static get [Symbol.species]() {
      return withSpecies ? Array : Stack;
    }
  }
  const s = Stack.of(1, 2);
  return [s instanceof Stack, s.map((x) => x) instanceof Stack];
}`, test: 'return jsx({"f":"plainArrayBack","args":["true","false"]},["[true, false]","[true, true]"]);' } },
    { exercise: { task: { en: `Write the function \`closingLoop\`. Leaving a \`for … of\` early calls \`return()\` of the iterator: files can be closed there. Collect up to the first number over \`limit\` and note \`'closed'\` in the log.

- \`closingLoop([1, 2, 9, 3], 5)\` → \`[1, 2, "closed"]\`
- \`closingLoop([1, 2], 5)\` → \`[1, 2]\``, hi: `Function \`closingLoop\` likho. \`for … of\` se jaldi nikalne par iterator ka \`return()\` chalta hai: wahan files band. \`limit\` se bade pehle number tak jama karo, log mein \`'closed'\` likho.

- \`closingLoop([1, 2, 9, 3], 5)\` → \`[1, 2, "closed"]\`
- \`closingLoop([1, 2], 5)\` → \`[1, 2]\`` }, starter: `function closingLoop(list, limit) {
  
}`, solution: `function closingLoop(list, limit) {
  const log = [];
  const source = {
    [Symbol.iterator]() {
      let i = 0;
      return {
        next: () =>
          i < list.length
            ? { value: list[i++], done: false }
            : { value: undefined, done: true },
        return() {
          log.push('closed');
          return { value: undefined, done: true };
        },
      };
    },
  };
  for (const x of source) {
    if (x > limit) break;
    log.push(x);
  }
  return log;
}`, test: 'return jsx({"f":"closingLoop","args":["[1, 2, 9, 3], 5","[1, 2], 5"]},["[1, 2, \\"closed\\"]","[1, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`sharedSymbol\`. \`Symbol('x')\` is always new, \`Symbol.for('x')\` comes from a common register. \`[Symbol(k) === Symbol(k), Symbol.for(k) === Symbol.for(k), Symbol.keyFor(Symbol.for(k))]\`

- \`sharedSymbol('tea')\` → \`[false, true, "tea"]\`
- \`sharedSymbol('cup')\` → \`[false, true, "cup"]\``, hi: `Function \`sharedSymbol\` likho. \`Symbol('x')\` hamesha naya, \`Symbol.for('x')\` common register se. \`[Symbol(k) === Symbol(k), Symbol.for(k) === Symbol.for(k), Symbol.keyFor(Symbol.for(k))]\`

- \`sharedSymbol('tea')\` → \`[false, true, "tea"]\`
- \`sharedSymbol('cup')\` → \`[false, true, "cup"]\`` }, starter: `function sharedSymbol(k) {
  
}`, solution: `function sharedSymbol(k) {
  return [
    Symbol(k) === Symbol(k),
    Symbol.for(k) === Symbol.for(k),
    Symbol.keyFor(Symbol.for(k)),
  ];
}`, test: `return jsx({"f":"sharedSymbol","args":["'tea'","'cup'"]},["[false, true, \\"tea\\"]","[false, true, \\"cup\\"]"]);` } },
  ],
};
