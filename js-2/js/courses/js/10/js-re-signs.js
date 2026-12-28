export default {
  id: 'js-re-signs',
  title: { en: 'Which signs? Classes and sets', hi: 'Kaunse signs? Classes aur sets' },
  blocks: [
    { en: `| Pattern | Fits |
|---|---|
| \`.\` | any sign except a line break |
| \`\\d\` / \`\\D\` | a digit / no digit |
| \`\\w\` / \`\\W\` | letter, digit or \`_\` / none of these |
| \`\\s\` / \`\\S\` | space, tab, line break / none of these |
| \`[abc]\` | one of these three |
| \`[a-z0-9]\` | one sign from these ranges |
| \`[^abc]\` | one sign, but none of these |
| \`\\.\` \`\\?\` \`\\(\` \`\\/\` | the sign itself: with \`\\\` in front it loses its special meaning |
| \`\\p{L}\` with flag \`u\` | a letter of any language, also अ or é |
| \`a\\|b\` | a or b |

Each of these stands for exactly **one** sign. How many you want is said behind it (next lesson).`, hi: `| Pattern | Fit |
|---|---|
| \`.\` | line break chhodkar koi bhi sign |
| \`\\d\` / \`\\D\` | digit / digit nahi |
| \`\\w\` / \`\\W\` | akshar, digit ya \`_\` / inme se koi nahi |
| \`\\s\` / \`\\S\` | space, tab, line break / inme se koi nahi |
| \`[abc]\` | in teen mein se ek |
| \`[a-z0-9]\` | in ranges ka ek sign |
| \`[^abc]\` | ek sign, par inme se koi nahi |
| \`\\.\` \`\\?\` \`\\(\` \`\\/\` | khud wo sign: aage \`\\\` se special matlab khatam |
| \`\\p{L}\` flag \`u\` ke saath | kisi bhi language ka akshar, अ ya é bhi |
| \`a\\|b\` | a ya b |

Har ek theek **ek** sign ke liye. Kitne chahiye, uske peeche likhte hain (agla lesson).` },
    { exercise: { task: { en: `Write the function \`countVowelsRe\`. The number of vowels, big or small, with a set \`[ … ]\`.

- \`countVowelsRe('Education')\` → \`5\`
- \`countVowelsRe('xyz')\` → \`0\``, hi: `Function \`countVowelsRe\` likho. Vowels ki ginti, bade ya chhote, set \`[ … ]\` se.

- \`countVowelsRe('Education')\` → \`5\`
- \`countVowelsRe('xyz')\` → \`0\`` }, starter: `function countVowelsRe(text) {
  
}`, solution: `function countVowelsRe(text) {
  return (text.match(/[aeiou]/gi) ?? []).length;
}`, test: `return jsx({"f":"countVowelsRe","args":["'Education'","'xyz'","'AEIOU'"]},["5","0","5"]);` } },
    { exercise: { task: { en: `Write the function \`hasSpecial\`. Is there a sign that is neither letter, digit nor space?

- \`hasSpecial('abc!')\` → \`true\`
- \`hasSpecial('abc 12')\` → \`false\``, hi: `Function \`hasSpecial\` likho. Koi sign jo akshar, digit ya space nahi?

- \`hasSpecial('abc!')\` → \`true\`
- \`hasSpecial('abc 12')\` → \`false\`` }, starter: `function hasSpecial(text) {
  
}`, solution: `function hasSpecial(text) {
  return /[^a-z0-9\\s]/i.test(text);
}`, test: `return jsx({"f":"hasSpecial","args":["'abc!'","'abc 12'","'a_b'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`lettersOnly\`. Keeps only the letters a to z (big and small).

- \`lettersOnly('a1b2-C')\` → \`"abC"\`
- \`lettersOnly('123')\` → \`""\``, hi: `Function \`lettersOnly\` likho. Sirf a se z (bade-chhote) rakhe.

- \`lettersOnly('a1b2-C')\` → \`"abC"\`
- \`lettersOnly('123')\` → \`""\`` }, starter: `function lettersOnly(text) {
  
}`, solution: `function lettersOnly(text) {
  return text.replace(/[^a-z]/gi, '');
}`, test: `return jsx({"f":"lettersOnly","args":["'a1b2-C'","'123'","'ok'"]},["\\"abC\\"","\\"\\"","\\"ok\\""]);` } },
    { exercise: { task: { en: `Write the function \`splitDates\`. Splits \`'15/01/2026'\`, \`'15-01-2026'\` and \`'15.01.2026'\` into three numbers.

- \`splitDates('15/01/2026')\` → \`[15, 1, 2026]\`
- \`splitDates('1-2-1999')\` → \`[1, 2, 1999]\``, hi: `Function \`splitDates\` likho. \`'15/01/2026'\`, \`'15-01-2026'\`, \`'15.01.2026'\` ko teen numbers mein.

- \`splitDates('15/01/2026')\` → \`[15, 1, 2026]\`
- \`splitDates('1-2-1999')\` → \`[1, 2, 1999]\`` }, starter: `function splitDates(text) {
  
}`, solution: `function splitDates(text) {
  return text.split(/[/.-]/).map(Number);
}`, test: `return jsx({"f":"splitDates","args":["'15/01/2026'","'1-2-1999'","'31.12.2000'"]},["[15, 1, 2026]","[1, 2, 1999]","[31, 12, 2000]"]);` } },
    { exercise: { task: { en: `Write the function \`hasAnyLanguageLetter\`. Does the text begin with a letter of any language?

- \`hasAnyLanguageLetter('éclair')\` → \`true\`
- \`hasAnyLanguageLetter('5 tea')\` → \`false\``, hi: `Function \`hasAnyLanguageLetter\` likho. Kya text kisi bhi language ke akshar se shuru?

- \`hasAnyLanguageLetter('éclair')\` → \`true\`
- \`hasAnyLanguageLetter('5 tea')\` → \`false\`` }, starter: `function hasAnyLanguageLetter(text) {
  
}`, solution: `function hasAnyLanguageLetter(text) {
  return /^\\p{L}/u.test(text);
}`, test: `return jsx({"f":"hasAnyLanguageLetter","args":["'éclair'","'5 tea'","'नमस्ते'","''"]},["true","false","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`catOrDog\`. Does the text contain \`cat\` or \`dog\` (small)?

- \`catOrDog('my dog')\` → \`true\`
- \`catOrDog('a bird')\` → \`false\``, hi: `Function \`catOrDog\` likho. Text mein \`cat\` ya \`dog\` (chhota)?

- \`catOrDog('my dog')\` → \`true\`
- \`catOrDog('a bird')\` → \`false\`` }, starter: `function catOrDog(text) {
  
}`, solution: `function catOrDog(text) {
  return /cat|dog/.test(text);
}`, test: `return jsx({"f":"catOrDog","args":["'my dog'","'a bird'","'category'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`isDecimal\`: says whether a text contains a point between two digits.

- \`isDecimal('3.5')\` → \`true\`
- \`isDecimal('3x5')\` → \`false\``, hi: `**Galti dhoondho.** \`isDecimal\`: kya text mein do digits ke beech point hai.

- \`isDecimal('3.5')\` → \`true\`
- \`isDecimal('3x5')\` → \`false\`` }, starter: `function isDecimal(text) {
  return /\\d.\\d/.test(text);
}`, solution: `function isDecimal(text) {
  return /\\d\\.\\d/.test(text);
}`, test: `return jsx({"f":"isDecimal","args":["'3.5'","'3x5'","'35'"]},["true","false","false"]);` } },
    { quiz: [{ q: { en: 'What does `/a.c/` fit?', hi: '`/a.c/` kisme fit hota hai?' }, options: [{ en: `only \`'a.c'\``, hi: `sirf \`'a.c'\`` }, `\`'abc'\`, \`'a-c'\`, \`'a.c'\` …`, `\`'ac'\``], answer: 1, why: { en: 'The point means "any one sign". For a real point write `\\.`.', hi: 'Point matlab "koi ek sign". Asli point ke liye `\\.`.' } }] },
  ],
};
