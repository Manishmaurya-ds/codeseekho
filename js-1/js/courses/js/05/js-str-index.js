export default {
  id: 'js-str-index',
  title: { en: 'Letters, positions and length', hi: 'Akshar, position aur length' },
  blocks: [
    { en: `A text is a chain of signs. Each one has a **position**, and counting starts at 0. In \`'Hello'\` the \`H\` has position 0, the \`o\` position 4, and \`length\` is 5. So the last sign is always at \`length - 1\`, or simply \`at(-1)\`.

Strings can **never be changed**. \`text[0] = 'J'\` does nothing. Every method gives a **new** string, and you have to keep it: \`text = text.trim()\`. Forgetting this is the most common mistake with strings.`, hi: `Text signs ki chain hai. Har ek ki **position** hai, ginti 0 se. \`'Hello'\` mein \`H\` position 0, \`o\` position 4, \`length\` 5. Isliye aakhri sign hamesha \`length - 1\` par, ya simply \`at(-1)\`.

Strings **kabhi badalti nahi**. \`text[0] = 'J'\` kuch nahi karta. Har method **nayi** string deta hai, use rakhna padta hai: \`text = text.trim()\`. Ye bhoolna strings ki sabse aam galti hai.` },
    { en: `| You write | What it does |
|---|---|
| \`text.length\` | the number of signs |
| \`text[i]\` | the sign at position i, or undefined |
| \`text.at(i)\` | the same, but negative numbers count from the end |
| \`text.charAt(i)\` | the old way; gives an empty text when there is nothing |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`text.length\` | signs ki ginti |
| \`text[i]\` | position i ka sign, ya undefined |
| \`text.at(i)\` | same, par negative number ant se ginte hain |
| \`text.charAt(i)\` | purana tareeka; kuch na ho toh khaali text |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const text = 'Varanasi';

console.log(text.length);
console.log(text[0]);
console.log(text[99]);
console.log(text.at(0));
console.log(text.at(-1));
console.log(text.at(-3));
console.log(text.charAt(2));
console.log(text.charAt(99) === '');` },
    { quiz: [{ q: { en: 'Which one do you need? The same, but negative numbers count from the end.', hi: 'Kaunsa chahiye? Same, par negative number ant se ginte hain.' }, options: ['`text.length`', '`text[i]`', '`text.at(i)`', '`text.charAt(i)`'], answer: 2, why: { en: '`text.at(i)`: the same, but negative numbers count from the end.', hi: '`text.at(i)`: same, par negative number ant se ginte hain.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const text = 'Varanasi';
console.log(text.charAt(2));`, out: true, answer: 'r', why: { en: '`text.charAt(i)`: the old way; gives an empty text when there is nothing.', hi: '`text.charAt(i)`: purana tareeka; kuch na ho toh khaali text.' } }] },
    { exercise: { task: { en: `Write the function \`lastLetter\`. It gives the last letter of a word.

- \`lastLetter('India')\` → \`"a"\`
- \`lastLetter('x')\` → \`"x"\``, hi: `Function \`lastLetter\` likho. Word ka aakhri akshar de.

- \`lastLetter('India')\` → \`"a"\`
- \`lastLetter('x')\` → \`"x"\`` }, starter: `function lastLetter(word) {
  
}`, solution: `function lastLetter(word) {
  return word.at(-1);
}`, test: `return jsx({"f":"lastLetter","args":["'India'","'x'","'Surat'"]},["\\"a\\"","\\"x\\"","\\"t\\""]);` } },
    { exercise: { task: { en: `Write the function \`firstAndLast\`. It gives the first and the last letter joined.

- \`firstAndLast('India')\` → \`"Ia"\`
- \`firstAndLast('ab')\` → \`"ab"\``, hi: `Function \`firstAndLast\` likho. Pehla aur aakhri akshar jodkar de.

- \`firstAndLast('India')\` → \`"Ia"\`
- \`firstAndLast('ab')\` → \`"ab"\`` }, starter: `function firstAndLast(word) {
  
}`, solution: `function firstAndLast(word) {
  return word[0] + word.at(-1);
}`, test: `return jsx({"f":"firstAndLast","args":["'India'","'ab'","'x'"]},["\\"Ia\\"","\\"ab\\"","\\"xx\\""]);` } },
    { exercise: { task: { en: `Write the function \`isLongName\`. It says whether a name has more than 10 signs.

- \`isLongName('Venkataraman')\` → \`true\`
- \`isLongName('Asha')\` → \`false\``, hi: `Function \`isLongName\` likho. Kya naam mein 10 se zyada signs hain?

- \`isLongName('Venkataraman')\` → \`true\`
- \`isLongName('Asha')\` → \`false\`` }, starter: `function isLongName(name) {
  
}`, solution: `function isLongName(name) {
  return name.length > 10;
}`, test: `return jsx({"f":"isLongName","args":["'Venkataraman'","'Asha'","'1234567890'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`middleLetter\`. It gives the letter in the middle. With an even length it gives the two in the middle.

- \`middleLetter('abc')\` → \`"b"\`
- \`middleLetter('abcd')\` → \`"bc"\``, hi: `Function \`middleLetter\` likho. Beech ka akshar de. Even length ho toh beech ke do.

- \`middleLetter('abc')\` → \`"b"\`
- \`middleLetter('abcd')\` → \`"bc"\`` }, starter: `function middleLetter(word) {
  
}`, solution: `function middleLetter(word) {
  const m = Math.floor(word.length / 2);
  return word.length % 2 ? word[m] : word[m - 1] + word[m];
}`, test: `return jsx({"f":"middleLetter","args":["'abc'","'abcd'","'x'"]},["\\"b\\"","\\"bc\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`everySecond\`. It gives the letters at the positions 0, 2, 4 …

- \`everySecond('abcdef')\` → \`"ace"\`
- \`everySecond('x')\` → \`"x"\``, hi: `Function \`everySecond\` likho. Position 0, 2, 4 … ke akshar de.

- \`everySecond('abcdef')\` → \`"ace"\`
- \`everySecond('x')\` → \`"x"\`` }, starter: `function everySecond(text) {
  
}`, solution: `function everySecond(text) {
  let result = '';
  for (let i = 0; i < text.length; i += 2) result += text[i];
  return result;
}`, test: `return jsx({"f":"everySecond","args":["'abcdef'","'x'","'hello'"]},["\\"ace\\"","\\"x\\"","\\"hlo\\""]);` } },
    { exercise: { task: { en: `Write the function \`sameEnds\`. It says whether a text begins and ends with the same letter.

- \`sameEnds('level')\` → \`true\`
- \`sameEnds('India')\` → \`false\``, hi: `Function \`sameEnds\` likho. Kya text same akshar se shuru aur khatam hota hai?

- \`sameEnds('level')\` → \`true\`
- \`sameEnds('India')\` → \`false\`` }, starter: `function sameEnds(text) {
  
}`, solution: `function sameEnds(text) {
  return text[0] === text.at(-1);
}`, test: `return jsx({"f":"sameEnds","args":["'level'","'India'","'a'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`charsBetween\`: gives the number of signs between the first and the last one.

- \`charsBetween('hello')\` → \`3\`
- \`charsBetween('ab')\` → \`0\``, hi: `**Galti dhoondho.** \`charsBetween\`: pehle aur aakhri ke beech ke signs ki ginti.

- \`charsBetween('hello')\` → \`3\`
- \`charsBetween('ab')\` → \`0\`` }, starter: `function charsBetween(text) {
  return text.length() - 2;
}`, solution: `function charsBetween(text) {
  return text.length - 2;
}`, test: `return jsx({"f":"charsBetween","args":["'hello'","'ab'","'abc'"]},["3","0","1"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`nthFromEnd\`: gives the sign that is \`n\`-th from the end (1 = the last).

- \`nthFromEnd('hello', 1)\` → \`"o"\`
- \`nthFromEnd('hello', 5)\` → \`"h"\``, hi: `**Galti dhoondho.** \`nthFromEnd\`: ant se \`n\`-th sign (1 = aakhri).

- \`nthFromEnd('hello', 1)\` → \`"o"\`
- \`nthFromEnd('hello', 5)\` → \`"h"\`` }, starter: `function nthFromEnd(text, n) {
  return text[text.length - n - 1];
}`, solution: `function nthFromEnd(text, n) {
  return text[text.length - n];
}`, test: `return jsx({"f":"nthFromEnd","args":["'hello', 1","'hello', 5","'abc', 2"]},["\\"o\\"","\\"h\\"","\\"b\\""]);` } },
    { quiz: [{ q: { en: `\`let t = 'cat'; t[0] = 'b';\` What is \`t\`?`, hi: `\`let t = 'cat'; t[0] = 'b';\` \`t\` kya hai?` }, options: [`\`'cat'\``, `\`'bat'\``, { en: 'An error', hi: 'Error' }], answer: 0, why: { en: `Strings cannot be changed. (In strict mode it is even an error.) Build a new one: \`'b' + t.slice(1)\`.`, hi: `Strings badalti nahi. (Strict mode mein error bhi.) Nayi banao: \`'b' + t.slice(1)\`.` } }] },
  ],
};
