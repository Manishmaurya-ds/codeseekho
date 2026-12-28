export default {
  id: 'js-symbols',
  title: { en: 'Symbols: names that are never the same', hi: 'Symbols: naam jo kabhi same nahi' },
  blocks: [
    { en: `\`Symbol('id')\` makes a value that is **unique**: \`Symbol('id') === Symbol('id')\` is false. As a key it can never collide with another key, and it does not appear in \`Object.keys\` or JSON. Good for hidden notes on foreign objects.

And with **well-known symbols** you answer questions of the language: how is my object turned into a number? How does \`instanceof\` behave? What does \`for … of\` do?`, hi: `\`Symbol('id')\` **unique** value banata hai: \`Symbol('id') === Symbol('id')\` false. Key ki tarah kabhi doosri key se nahi takrata, aur \`Object.keys\` ya JSON mein nahi dikhta. Doosron ke objects par chhupe notes ke liye achha.

Aur **well-known symbols** se language ke sawaalon ke jawab dete ho: mera object number kaise bane? \`instanceof\` kaise chale? \`for … of\` kya kare?` },
    { en: `| You write | What it does |
|---|---|
| \`Symbol(text)\` | a new unique value; the text is only a note |
| \`object[symbol]\` | a hidden property |
| \`Object.getOwnPropertySymbols(o)\` | finds them anyway |
| \`Symbol.for(key), Symbol.keyFor(s)\` | a shared symbol from a global list |
| \`[Symbol.toPrimitive](hint)\` | how the object becomes a number or text |
| \`get [Symbol.toStringTag]()\` | the name in \`[object …]\` |
| \`static [Symbol.hasInstance](x)\` | what \`instanceof\` answers |
| \`[Symbol.isConcatSpreadable]\` | should concat spread it? |
| \`[Symbol.replace], match, search, split, matchAll\` | an object that works like a pattern in text methods |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`Symbol(text)\` | naya unique value; text sirf note |
| \`object[symbol]\` | chhupi property |
| \`Object.getOwnPropertySymbols(o)\` | phir bhi dhoondh leta hai |
| \`Symbol.for(key), Symbol.keyFor(s)\` | global list ka shared symbol |
| \`[Symbol.toPrimitive](hint)\` | object number ya text kaise bane |
| \`get [Symbol.toStringTag]()\` | \`[object …]\` mein naam |
| \`static [Symbol.hasInstance](x)\` | \`instanceof\` kya jawab de |
| \`[Symbol.isConcatSpreadable]\` | concat phailaye ya nahi? |
| \`[Symbol.replace], match, search, split, matchAll\` | text methods mein pattern ki tarah chalne wala object |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const id = Symbol('id'),
  user = { name: 'Asha', [id]: 7 };

console.log(Symbol('a') === Symbol('a'));
console.log(id.description);
console.log(id.toString());
console.log(user[id]);
console.log(Object.keys(user));
console.log(JSON.stringify(user));
console.log(Object.getOwnPropertySymbols(user).length);
console.log(Symbol.for('app') === Symbol.for('app'));
console.log(Symbol.keyFor(Symbol.for('app')));
const price = {
  [Symbol.toPrimitive]: (hint) => (hint === 'number' ? 50 : '50 rupees'),
};
console.log(+price);
console.log(\`\${price}\`);
console.log(
  String({
    get [Symbol.toStringTag]() {
      return 'Shop';
    },
  }),
);
const Even = { [Symbol.hasInstance]: (n) => n % 2 === 0 };
console.log(4 instanceof Even);
console.log(
  [1].concat({ length: 1, 0: 'x', [Symbol.isConcatSpreadable]: true }),
);
console.log(
  'a-b'.replace({ [Symbol.replace]: (text) => text.toUpperCase() }),
);` },
    { quiz: [{ q: { en: 'Which one do you need? A new unique value; the text is only a note.', hi: 'Kaunsa chahiye? Naya unique value; text sirf note.' }, options: ['`Symbol.for(key), Symbol.keyFor(s)`', '`Symbol(text)`', '`object[symbol]`', '`Object.getOwnPropertySymbols(o)`'], answer: 1, why: { en: '`Symbol(text)`: a new unique value; the text is only a note.', hi: '`Symbol(text)`: naya unique value; text sirf note.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const id = Symbol('id'),
  user = { name: 'Asha', [id]: 7 };
console.log(Object.getOwnPropertySymbols(user).length);`, out: true, answer: '1', why: { en: '`Object.getOwnPropertySymbols(o)`: finds them anyway.', hi: '`Object.getOwnPropertySymbols(o)`: phir bhi dhoondh leta hai.' } }] },
    { exercise: { task: { en: 'Hide a note on an object: `markSeen(o)` sets a symbol property, `isSeen(o)` asks for it. `Object.keys(o)` and JSON must not show it.', hi: 'Object par chhupa note: `markSeen(o)` symbol property lagaye, `isSeen(o)` pooche. `Object.keys(o)` aur JSON mein na dikhe.' }, starter: '', solution: `const SEEN = Symbol('seen');
function markSeen(o) {
  o[SEEN] = true;
}
function isSeen(o) {
  return o[SEEN] === true;
}`, test: 'return jsx({"do":[["x","(() => { const o = { a: 1 }; const before = isSeen(o); markSeen(o); return [before, isSeen(o), Object.keys(o), JSON.stringify(o)]; })()"]]},["[false, true, [\\"a\\"], \\"{\\\\\\"a\\\\\\":1}\\"]"]);' } },
    { exercise: { task: { en: `Write the class \`Distance(km)\`: in calculations it is the number of kilometres, in texts \`'5 km'\`.`, hi: `Class \`Distance(km)\`: hisaab mein kilometre ka number, text mein \`'5 km'\`.` }, starter: '', solution: `class Distance {
  constructor(km) {
    this.km = km;
  }
  [Symbol.toPrimitive](hint) {
    return hint === 'string' ? \`\${this.km} km\` : this.km;
  }
}`, test: 'return jsx({"do":[["x","new Distance(5) * 2"],["x","`${new Distance(5)}`"],["x","new Distance(5) > new Distance(3)"]]},["10","\\"5 km\\"","true"]);' } },
    { quiz: [{ q: { en: 'Why does `JSON.stringify` not show symbol properties?', hi: '`JSON.stringify` symbol properties kyun nahi dikhata?' }, options: [{ en: 'They are left out in all normal ways of going through an object', hi: 'Object mein ghoomne ke saare normal tareekon mein chhod diye jaate hain' }, { en: 'They are deleted', hi: 'Delete ho jaate hain' }, { en: 'They are secret passwords', hi: 'Secret passwords hain' }], answer: 0, why: { en: 'Hidden, but not secret: `Object.getOwnPropertySymbols` finds them.', hi: 'Chhupe hain, secret nahi: `Object.getOwnPropertySymbols` dhoondh leta hai.' } }] },
  ],
};
