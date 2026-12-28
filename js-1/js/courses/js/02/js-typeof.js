export default {
  id: 'js-typeof',
  title: { en: 'All types, and typeof', hi: 'Saare types, aur typeof' },
  blocks: [
    { en: `JavaScript has eight types. Seven are **simple** values (primitives), one is everything else:

| Type | Examples | \`typeof\` says |
|---|---|---|
| string | \`'Hi'\` | \`'string'\` |
| number | \`7\`, \`NaN\` | \`'number'\` |
| bigint | \`9007199254740993n\` | \`'bigint'\` |
| boolean | \`true\` | \`'boolean'\` |
| undefined | \`undefined\` | \`'undefined'\` |
| null | \`null\` | \`'object'\` (an old mistake) |
| symbol | \`Symbol('id')\` | \`'symbol'\` |
| object | \`{}\`, \`[]\`, dates, … | \`'object'\` |

Functions are objects too, but \`typeof\` calls them \`'function'\`. Lists are objects: you recognise them with \`Array.isArray(x)\`.

The big difference: simple values are **copied** when you write \`b = a\`. With objects both names point to **the same** thing.`, hi: `JavaScript mein aath types hain. Saat **simple** values (primitives), ek baaki sab:

| Type | Example | \`typeof\` kehta hai |
|---|---|---|
| string | \`'Hi'\` | \`'string'\` |
| number | \`7\`, \`NaN\` | \`'number'\` |
| bigint | \`9007199254740993n\` | \`'bigint'\` |
| boolean | \`true\` | \`'boolean'\` |
| undefined | \`undefined\` | \`'undefined'\` |
| null | \`null\` | \`'object'\` (purani galti) |
| symbol | \`Symbol('id')\` | \`'symbol'\` |
| object | \`{}\`, \`[]\`, dates, … | \`'object'\` |

Functions bhi object hain, par \`typeof\` unhe \`'function'\` kehta hai. Lists object hain: \`Array.isArray(x)\` se pehchaano.

Bada fark: simple values \`b = a\` par **copy** hoti hain. Objects mein dono naam **usi ek** cheez ko dikhate hain.` },
    { title: { en: 'Copy or the same thing?', hi: 'Copy ya wahi cheez?' }, code: `let a = 5;
let b = a;
b = 9;
console.log(a, b);

const list1 = [1, 2];
const list2 = list1;
list2.push(3);
console.log(list1, list2, list1 === list2);
console.log([1, 2] === [1, 2]);` },
    { how: { en: '`a` stays 5: numbers are copied. But `list1` and `list2` are two names for one list, so both show the 3. Two lists with the same content are still two different things: `false`.', hi: '`a` 5 rehta hai: numbers copy hote hain. Par `list1` aur `list2` ek hi list ke do naam hain, isliye dono mein 3 dikhta hai. Same content wali do lists phir bhi alag cheezein hain: `false`.' } },
    { exercise: { task: { en: `Write the function \`kindOf\`. It gives the type like \`typeof\`, but \`'null'\` for null and \`'array'\` for lists.

- \`kindOf(5)\` → \`"number"\`
- \`kindOf(null)\` → \`"null"\``, hi: `Function \`kindOf\` likho. \`typeof\` jaisa type de, par null ke liye \`'null'\` aur list ke liye \`'array'\`.

- \`kindOf(5)\` → \`"number"\`
- \`kindOf(null)\` → \`"null"\`` }, starter: `function kindOf(value) {
  
}`, solution: `function kindOf(value) {
  return value === null
    ? 'null'
    : Array.isArray(value)
      ? 'array'
      : typeof value;
}`, test: `return jsx({"f":"kindOf","args":["5","null","[1]","{}","'x'"]},["\\"number\\"","\\"null\\"","\\"array\\"","\\"object\\"","\\"string\\""]);` } },
    { exercise: { task: { en: `Write the function \`isText\`. It says whether the value is a text.

- \`isText('a')\` → \`true\`
- \`isText(5)\` → \`false\``, hi: `Function \`isText\` likho. Kya value text hai?

- \`isText('a')\` → \`true\`
- \`isText(5)\` → \`false\`` }, starter: `function isText(value) {
  
}`, solution: `function isText(value) {
  return typeof value === 'string';
}`, test: `return jsx({"f":"isText","args":["'a'","5","''","null"]},["true","false","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`isRealNumber\`. It says whether the value has the type number and is not NaN.

- \`isRealNumber(3)\` → \`true\`
- \`isRealNumber(NaN)\` → \`false\``, hi: `Function \`isRealNumber\` likho. Kya value ka type number hai aur NaN nahi?

- \`isRealNumber(3)\` → \`true\`
- \`isRealNumber(NaN)\` → \`false\`` }, starter: `function isRealNumber(value) {
  
}`, solution: `function isRealNumber(value) {
  return typeof value === 'number' && !Number.isNaN(value);
}`, test: `return jsx({"f":"isRealNumber","args":["3","NaN","'3'","Infinity"]},["true","false","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`isRealObject\`. It is true for objects, but not for null and not for lists.

- \`isRealObject({})\` → \`true\`
- \`isRealObject(null)\` → \`false\``, hi: `Function \`isRealObject\` likho. Object ke liye true, par null aur list ke liye nahi.

- \`isRealObject({})\` → \`true\`
- \`isRealObject(null)\` → \`false\`` }, starter: `function isRealObject(value) {
  
}`, solution: `function isRealObject(value) {
  return (
    typeof value === 'object' && value !== null && !Array.isArray(value)
  );
}`, test: `return jsx({"f":"isRealObject","args":["{}","null","[]","'x'"]},["true","false","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`doubleOrRepeat\`. Numbers are doubled, texts are written twice, everything else gives null.

- \`doubleOrRepeat(4)\` → \`8\`
- \`doubleOrRepeat('ab')\` → \`"abab"\``, hi: `Function \`doubleOrRepeat\` likho. Number dugna, text do baar likha, baaki sab null.

- \`doubleOrRepeat(4)\` → \`8\`
- \`doubleOrRepeat('ab')\` → \`"abab"\`` }, starter: `function doubleOrRepeat(value) {
  
}`, solution: `function doubleOrRepeat(value) {
  return typeof value === 'number'
    ? value * 2
    : typeof value === 'string'
      ? value + value
      : null;
}`, test: `return jsx({"f":"doubleOrRepeat","args":["4","'ab'","true"]},["8","\\"abab\\"","null"]);` } },
    { quiz: [{ q: { en: 'What does `typeof null` give?', hi: '`typeof null` kya deta hai?' }, options: [`\`'null'\``, `\`'object'\``, `\`'undefined'\``], answer: 1, why: { en: 'An old mistake of the language. Test with `value === null`.', hi: 'Language ki purani galti. `value === null` se jaancho.' } }, { q: { en: '`const a = { n: 1 }; const b = a; b.n = 2;` What is `a.n`?', hi: '`const a = { n: 1 }; const b = a; b.n = 2;` `a.n` kya hai?' }, options: ['1', '2'], answer: 1, why: { en: 'Both names point to the same object.', hi: 'Dono naam ek hi object ko dikhate hain.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(typeof 1n, typeof (() => 1), typeof typeof 5);', out: true, answer: 'bigint function string', why: { en: 'The type of a type is a text.', hi: 'Type ka type text hota hai.' } }] },
  ],
};
