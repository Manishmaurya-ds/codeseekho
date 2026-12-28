export default {
  id: 'js-pr-words',
  title: { en: 'Words and letters', hi: 'Words aur letters' },
  blocks: [
    { exercise: { task: { en: `Write the function \`countChar\`. How often does a sign appear in a text (big and small are the same)?

- \`countChar('Banana', 'a')\` → \`3\`
- \`countChar('Anna', 'a')\` → \`2\``, hi: `Function \`countChar\` likho. Text mein ek sign kitni baar (bada-chhota same)?

- \`countChar('Banana', 'a')\` → \`3\`
- \`countChar('Anna', 'a')\` → \`2\`` }, starter: `function countChar(text, c) {
  
}`, solution: `function countChar(text, c) {
  return text.toLowerCase().split(c.toLowerCase()).length - 1;
}`, test: `return jsx({"f":"countChar","args":["'Banana', 'a'","'Anna', 'a'","'', 'x'"]},["3","2","0"]);` } },
    { exercise: { task: { en: `Write the function \`firstWord\`. The first word of a text (spaces in front don't matter); empty text: \`''\`.

- \`firstWord('  Hello big world')\` → \`"Hello"\`
- \`firstWord('')\` → \`""\``, hi: `Function \`firstWord\` likho. Text ka pehla word (aage ke spaces chhodo); khaali: \`''\`.

- \`firstWord('  Hello big world')\` → \`"Hello"\`
- \`firstWord('')\` → \`""\`` }, starter: `function firstWord(text) {
  
}`, solution: `function firstWord(text) {
  return text.trim().split(/\\s+/)[0];
}`, test: `return jsx({"f":"firstWord","args":["'  Hello big world'","''","'One'"]},["\\"Hello\\"","\\"\\"","\\"One\\""]);` } },
    { exercise: { task: { en: `Write the function \`lastWordLength\`. The length of the last word.

- \`lastWordLength('Hello big world')\` → \`5\`
- \`lastWordLength('a  ')\` → \`1\``, hi: `Function \`lastWordLength\` likho. Aakhri word ki length.

- \`lastWordLength('Hello big world')\` → \`5\`
- \`lastWordLength('a  ')\` → \`1\`` }, starter: `function lastWordLength(text) {
  
}`, solution: `function lastWordLength(text) {
  return text.trim().split(' ').at(-1).length;
}`, test: `return jsx({"f":"lastWordLength","args":["'Hello big world'","'a  '","''"]},["5","1","0"]);` } },
    { exercise: { task: { en: `Write the function \`shortestWord\`. The shortest word (the first of equals).

- \`shortestWord('I like tea')\` → \`"I"\`
- \`shortestWord('red fox')\` → \`"red"\``, hi: `Function \`shortestWord\` likho. Sabse chhota word (barabar mein pehla).

- \`shortestWord('I like tea')\` → \`"I"\`
- \`shortestWord('red fox')\` → \`"red"\`` }, starter: `function shortestWord(text) {
  
}`, solution: `function shortestWord(text) {
  return text.split(' ').reduce((a, b) => (b.length < a.length ? b : a));
}`, test: `return jsx({"f":"shortestWord","args":["'I like tea'","'red fox'"]},["\\"I\\"","\\"red\\""]);` } },
    { exercise: { task: { en: `Write the function \`startsSame\`. Do all words begin with the same letter (big or small)?

- \`startsSame('Peter piper picked')\` → \`true\`
- \`startsSame('red blue')\` → \`false\``, hi: `Function \`startsSame\` likho. Kya saare words same letter se (bada ya chhota)?

- \`startsSame('Peter piper picked')\` → \`true\`
- \`startsSame('red blue')\` → \`false\`` }, starter: `function startsSame(text) {
  
}`, solution: `function startsSame(text) {
  return new Set(text.split(' ').map((w) => w[0].toLowerCase())).size === 1;
}`, test: `return jsx({"f":"startsSame","args":["'Peter piper picked'","'red blue'","'one'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`doubleEach\`. Double each letter: \`'ab'\` → \`'aabb'\`.

- \`doubleEach('ab')\` → \`"aabb"\`
- \`doubleEach('tea')\` → \`"tteeaa"\``, hi: `Function \`doubleEach\` likho. Har letter double: \`'ab'\` → \`'aabb'\`.

- \`doubleEach('ab')\` → \`"aabb"\`
- \`doubleEach('tea')\` → \`"tteeaa"\`` }, starter: `function doubleEach(text) {
  
}`, solution: `function doubleEach(text) {
  return [...text].map((c) => c + c).join('');
}`, test: `return jsx({"f":"doubleEach","args":["'ab'","'tea'","''"]},["\\"aabb\\"","\\"tteeaa\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`stretch\`. \`'abc'\` → \`'A-Bb-Ccc'\`.

- \`stretch('abc')\` → \`"A-Bb-Ccc"\`
- \`stretch('z')\` → \`"Z"\``, hi: `Function \`stretch\` likho. \`'abc'\` → \`'A-Bb-Ccc'\`.

- \`stretch('abc')\` → \`"A-Bb-Ccc"\`
- \`stretch('z')\` → \`"Z"\`` }, starter: `function stretch(text) {
  
}`, solution: `function stretch(text) {
  return [...text]
    .map((c, i) => c.toUpperCase() + c.toLowerCase().repeat(i))
    .join('-');
}`, test: `return jsx({"f":"stretch","args":["'abc'","'z'"]},["\\"A-Bb-Ccc\\"","\\"Z\\""]);` } },
    { exercise: { task: { en: `Write the function \`withoutVowels\`. Remove all vowels.

- \`withoutVowels('JavaScript')\` → \`"JvScrpt"\`
- \`withoutVowels('AEIOU')\` → \`""\``, hi: `Function \`withoutVowels\` likho. Saare vowels hatao.

- \`withoutVowels('JavaScript')\` → \`"JvScrpt"\`
- \`withoutVowels('AEIOU')\` → \`""\`` }, starter: `function withoutVowels(text) {
  
}`, solution: `function withoutVowels(text) {
  return text.replace(/[aeiou]/gi, '');
}`, test: `return jsx({"f":"withoutVowels","args":["'JavaScript'","'AEIOU'","'sky'"]},["\\"JvScrpt\\"","\\"\\"","\\"sky\\""]);` } },
    { exercise: { task: { en: `Write the function \`vowelPattern\`. Vowels as \`v\`, other letters as \`c\`, everything else stays.

- \`vowelPattern('Hi you!')\` → \`"cv cvv!"\`
- \`vowelPattern('tea')\` → \`"cvv"\``, hi: `Function \`vowelPattern\` likho. Vowels \`v\`, baaki letters \`c\`, baaki sab waisa.

- \`vowelPattern('Hi you!')\` → \`"cv cvv!"\`
- \`vowelPattern('tea')\` → \`"cvv"\`` }, starter: `function vowelPattern(text) {
  
}`, solution: `function vowelPattern(text) {
  return text.replace(/[a-z]/gi, (x) => (/[aeiou]/i.test(x) ? 'v' : 'c'));
}`, test: `return jsx({"f":"vowelPattern","args":["'Hi you!'","'tea'"]},["\\"cv cvv!\\"","\\"cvv\\""]);` } },
    { exercise: { task: { en: `Write the function \`alternateCase\`. \`'hello'\` → \`'HeLlO'\` (only letters count).

- \`alternateCase('hello')\` → \`"HeLlO"\`
- \`alternateCase('a b c')\` → \`"A b C"\``, hi: `Function \`alternateCase\` likho. \`'hello'\` → \`'HeLlO'\` (sirf letters ginte hain).

- \`alternateCase('hello')\` → \`"HeLlO"\`
- \`alternateCase('a b c')\` → \`"A b C"\`` }, starter: `function alternateCase(text) {
  
}`, solution: `function alternateCase(text) {
  let i = 0;
  return text.replace(/[a-z]/gi, (c) =>
    i++ % 2 ? c.toLowerCase() : c.toUpperCase(),
  );
}`, test: `return jsx({"f":"alternateCase","args":["'hello'","'a b c'"]},["\\"HeLlO\\"","\\"A b C\\""]);` } },
    { exercise: { task: { en: `Write the function \`sortLetters\`. Letters of a word in alphabetical order.

- \`sortLetters('mango')\` → \`"agmno"\`
- \`sortLetters('zoo')\` → \`"ooz"\``, hi: `Function \`sortLetters\` likho. Word ke letters alphabetical order mein.

- \`sortLetters('mango')\` → \`"agmno"\`
- \`sortLetters('zoo')\` → \`"ooz"\`` }, starter: `function sortLetters(word) {
  
}`, solution: `function sortLetters(word) {
  return [...word].sort().join('');
}`, test: `return jsx({"f":"sortLetters","args":["'mango'","'zoo'","''"]},["\\"agmno\\"","\\"ooz\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`groupAnagrams\`. Words made of the same letters into groups, in the order in which they appear.

- \`groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])\` → \`[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]\`
- \`groupAnagrams(['x'])\` → \`[["x"]]\``, hi: `Function \`groupAnagrams\` likho. Same letters wale words groups mein, aane ke order mein.

- \`groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])\` → \`[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]\`
- \`groupAnagrams(['x'])\` → \`[["x"]]\`` }, starter: `function groupAnagrams(words) {
  
}`, solution: `function groupAnagrams(words) {
  const m = new Map();
  for (const w of words) {
    const k = [...w].sort().join('');
    m.set(k, [...(m.get(k) ?? []), w]);
  }
  return [...m.values()];
}`, test: `return jsx({"f":"groupAnagrams","args":["['eat', 'tea', 'tan', 'ate', 'nat', 'bat']","['x']"]},["[[\\"eat\\", \\"tea\\", \\"ate\\"], [\\"tan\\", \\"nat\\"], [\\"bat\\"]]","[[\\"x\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`commonLetters\`. Letters that both words have, sorted, each once.

- \`commonLetters('table', 'late')\` → \`"aelt"\`
- \`commonLetters('abc', 'xyz')\` → \`""\``, hi: `Function \`commonLetters\` likho. Dono words ke letters, sorted, har ek ek baar.

- \`commonLetters('table', 'late')\` → \`"aelt"\`
- \`commonLetters('abc', 'xyz')\` → \`""\`` }, starter: `function commonLetters(a, b) {
  
}`, solution: `function commonLetters(a, b) {
  return [...new Set(a)]
    .filter((c) => b.includes(c))
    .sort()
    .join('');
}`, test: `return jsx({"f":"commonLetters","args":["'table', 'late'","'abc', 'xyz'"]},["\\"aelt\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`lettersMissing\`. Which letters of the alphabet are missing for a pangram?

- \`lettersMissing('The quick brown fox jumps over the dog')\` → \`"alyz"\`
- \`lettersMissing('abcdefghijklmnopqrstuvwxyz')\` → \`""\``, hi: `Function \`lettersMissing\` likho. Pangram ke liye alphabet ke kaunse letters nahi?

- \`lettersMissing('The quick brown fox jumps over the dog')\` → \`"alyz"\`
- \`lettersMissing('abcdefghijklmnopqrstuvwxyz')\` → \`""\`` }, starter: `function lettersMissing(text) {
  
}`, solution: `function lettersMissing(text) {
  return [...'abcdefghijklmnopqrstuvwxyz']
    .filter((c) => !text.toLowerCase().includes(c))
    .join('');
}`, test: `return jsx({"f":"lettersMissing","args":["'The quick brown fox jumps over the dog'","'abcdefghijklmnopqrstuvwxyz'"]},["\\"alyz\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`wordChain\`. Does each word begin with the last letter of the one before?

- \`wordChain(['tea', 'apple', 'egg'])\` → \`true\`
- \`wordChain(['a', 'b'])\` → \`false\``, hi: `Function \`wordChain\` likho. Kya har word pichhle ke aakhri letter se shuru?

- \`wordChain(['tea', 'apple', 'egg'])\` → \`true\`
- \`wordChain(['a', 'b'])\` → \`false\`` }, starter: `function wordChain(words) {
  
}`, solution: `function wordChain(words) {
  return words.every((w, i) => i === 0 || w[0] === words[i - 1].at(-1));
}`, test: `return jsx({"f":"wordChain","args":["['tea', 'apple', 'egg']","['a', 'b']","['x']"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`scrabbleValue\`. Points of a word: \`aeilnorstu\` 1, \`dg\` 2, \`bcmp\` 3, \`fhvwy\` 4, \`k\` 5, \`jx\` 8, \`qz\` 10.

- \`scrabbleValue('quiz')\` → \`22\`
- \`scrabbleValue('tea')\` → \`3\``, hi: `Function \`scrabbleValue\` likho. Word ke points: \`aeilnorstu\` 1, \`dg\` 2, \`bcmp\` 3, \`fhvwy\` 4, \`k\` 5, \`jx\` 8, \`qz\` 10.

- \`scrabbleValue('quiz')\` → \`22\`
- \`scrabbleValue('tea')\` → \`3\`` }, starter: `function scrabbleValue(word) {
  
}`, solution: `function scrabbleValue(word) {
  const p = {
    aeilnorstu: 1,
    dg: 2,
    bcmp: 3,
    fhvwy: 4,
    k: 5,
    jx: 8,
    qz: 10,
  };
  return [...word.toLowerCase()].reduce(
    (s, c) => s + Object.entries(p).find(([l]) => l.includes(c))[1],
    0,
  );
}`, test: `return jsx({"f":"scrabbleValue","args":["'quiz'","'tea'","'Jazz'"]},["22","3","29"]);` } },
    { exercise: { task: { en: `Write the function \`pigLatin\`. A word with a vowel first gets \`way\` at the end; otherwise the consonants before the first vowel go to the end, plus \`ay\`.

- \`pigLatin('apple')\` → \`"appleway"\`
- \`pigLatin('string')\` → \`"ingstray"\``, hi: `Function \`pigLatin\` likho. Vowel se shuru word ke ant mein \`way\`; warna pehle vowel se pehle ke consonants ant mein, plus \`ay\`.

- \`pigLatin('apple')\` → \`"appleway"\`
- \`pigLatin('string')\` → \`"ingstray"\`` }, starter: `function pigLatin(w) {
  
}`, solution: `function pigLatin(w) {
  const i = w.search(/[aeiou]/);
  return i <= 0 ? \`\${w}way\` : \`\${w.slice(i) + w.slice(0, i)}ay\`;
}`, test: `return jsx({"f":"pigLatin","args":["'apple'","'string'","'tea'"]},["\\"appleway\\"","\\"ingstray\\"","\\"eatay\\""]);` } },
    { exercise: { task: { en: `Write the function \`hangman\`. The word, guessed letters visible, others \`_\`, separated by spaces.

- \`hangman('mango', ['a', 'o'])\` → \`"_ a _ _ o"\`
- \`hangman('tea', [])\` → \`"_ _ _"\``, hi: `Function \`hangman\` likho. Word, guess kiye letters dikhein, baaki \`_\`, beech mein space.

- \`hangman('mango', ['a', 'o'])\` → \`"_ a _ _ o"\`
- \`hangman('tea', [])\` → \`"_ _ _"\`` }, starter: `function hangman(word, letters) {
  
}`, solution: `function hangman(word, letters) {
  return [...word].map((c) => (letters.includes(c) ? c : '_')).join(' ');
}`, test: `return jsx({"f":"hangman","args":["'mango', ['a', 'o']","'tea', []","'tea', ['t', 'e', 'a']"]},["\\"_ a _ _ o\\"","\\"_ _ _\\"","\\"t e a\\""]);` } },
    { exercise: { task: { en: `Write the function \`wordleHint\`. Compare a guess with the solution: \`g\` right place, \`y\` in the word but elsewhere, \`-\` not (each letter of the solution counts once).

- \`wordleHint('crane', 'cared')\` → \`"gyyy-"\`
- \`wordleHint('apple', 'paper')\` → \`"yygy-"\``, hi: `Function \`wordleHint\` likho. Guess ko solution se: \`g\` sahi jagah, \`y\` word mein par kahin aur, \`-\` nahi (solution ka har letter ek baar).

- \`wordleHint('crane', 'cared')\` → \`"gyyy-"\`
- \`wordleHint('apple', 'paper')\` → \`"yygy-"\`` }, starter: `function wordleHint(solution, guess) {
  
}`, solution: `function wordleHint(solution, guess) {
  const left = [...solution];
  const out = [...guess].map((c, i) => {
    if (c !== solution[i]) return null;
    left[i] = '';
    return 'g';
  });
  return out
    .map((r, i) => {
      if (r) return r;
      const k = left.indexOf(guess[i]);
      if (k < 0) return '-';
      left[k] = '';
      return 'y';
    })
    .join('');
}`, test: `return jsx({"f":"wordleHint","args":["'crane', 'cared'","'apple', 'paper'","'geese', 'elder'"]},["\\"gyyy-\\"","\\"yygy-\\"","\\"y--y-\\""]);` } },
    { exercise: { task: { en: `Write the function \`acrostic\`. The first letters of all lines as one word in big letters.

- \`acrostic('tea\\nevery\\nafternoon')\` → \`"TEA"\`
- \`acrostic('x')\` → \`"X"\``, hi: `Function \`acrostic\` likho. Saari lines ke pehle letters ek word mein, bade.

- \`acrostic('tea\\nevery\\nafternoon')\` → \`"TEA"\`
- \`acrostic('x')\` → \`"X"\`` }, starter: `function acrostic(text) {
  
}`, solution: `function acrostic(text) {
  return text
    .split('\\n')
    .map((l) => l[0].toUpperCase())
    .join('');
}`, test: `return jsx({"f":"acrostic","args":["'tea\\\\nevery\\\\nafternoon'","'x'"]},["\\"TEA\\"","\\"X\\""]);` } },
    { exercise: { task: { en: `Write the function \`sentenceCase\`. Small letters, but the beginning of the text and after \`. \`, \`! \`, \`? \` big.

- \`sentenceCase('HELLO THERE. HOW ARE YOU? FINE')\` → \`"Hello there. How are you? Fine"\`
- \`sentenceCase('one')\` → \`"One"\``, hi: `Function \`sentenceCase\` likho. Chhote letters, par text ki shuruaat aur \`. \`, \`! \`, \`? \` ke baad bada.

- \`sentenceCase('HELLO THERE. HOW ARE YOU? FINE')\` → \`"Hello there. How are you? Fine"\`
- \`sentenceCase('one')\` → \`"One"\`` }, starter: `function sentenceCase(text) {
  
}`, solution: `function sentenceCase(text) {
  return text
    .toLowerCase()
    .replace(/(^|[.!?] )([a-z])/g, (_, a, c) => a + c.toUpperCase());
}`, test: `return jsx({"f":"sentenceCase","args":["'HELLO THERE. HOW ARE YOU? FINE'","'one'"]},["\\"Hello there. How are you? Fine\\"","\\"One\\""]);` } },
    { exercise: { task: { en: `Write the function \`readingTime\`. Minutes for reading at 200 words per minute, rounded up; at least 1.

- \`readingTime('word '.repeat(450))\` → \`3\`
- \`readingTime('hi')\` → \`1\``, hi: `Function \`readingTime\` likho. 200 words per minute par padhne ke minutes, upar round; kam se kam 1.

- \`readingTime('word '.repeat(450))\` → \`3\`
- \`readingTime('hi')\` → \`1\`` }, starter: `function readingTime(text) {
  
}`, solution: `function readingTime(text) {
  return Math.max(1, Math.ceil((text.match(/\\S+/g) ?? []).length / 200));
}`, test: `return jsx({"f":"readingTime","args":["'word '.repeat(450)","'hi'","'a '.repeat(200)"]},["3","1","1"]);` } },
    { exercise: { task: { en: `Write the function \`syllables\`. Roughly the syllables: groups of vowels (with y), a silent \`e\` at the end does not count, at least 1.

- \`syllables('banana')\` → \`3\`
- \`syllables('cake')\` → \`1\``, hi: `Function \`syllables\` likho. Lagbhag syllables: vowels ke groups (y bhi), ant ka chup \`e\` nahi, kam se kam 1.

- \`syllables('banana')\` → \`3\`
- \`syllables('cake')\` → \`1\`` }, starter: `function syllables(word) {
  
}`, solution: `function syllables(word) {
  return Math.max(
    1,
    (
      word
        .toLowerCase()
        .replace(/e$/, '')
        .match(/[aeiouy]+/g) ?? []
    ).length,
  );
}`, test: `return jsx({"f":"syllables","args":["'banana'","'cake'","'rhythm'","'the'"]},["3","1","1","1"]);` } },
  ],
};
