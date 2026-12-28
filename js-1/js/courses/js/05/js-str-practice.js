export default {
  id: 'js-str-practice',
  title: { en: 'Practice: strings', hi: 'Practice: strings' },
  blocks: [
    { en: 'Classic text problems, from easy to hard.', hi: 'Text ke classic problems, easy se hard.' },
    { exercise: { task: { en: `Write the function \`isPalindrome\`. It reads the same from both sides, ignoring spaces, signs like \`,\` and big letters: \`'Never odd or even'\`.

- \`isPalindrome('Never odd or even')\` → \`true\`
- \`isPalindrome('hello')\` → \`false\``, hi: `Function \`isPalindrome\` likho. Dono taraf se same, spaces, \`,\` jaise signs aur bade akshar chhodkar: \`'Never odd or even'\`.

- \`isPalindrome('Never odd or even')\` → \`true\`
- \`isPalindrome('hello')\` → \`false\`` }, starter: `function isPalindrome(text) {
  
}`, solution: `function isPalindrome(text) {
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === [...clean].reverse().join('');
}`, test: `return jsx({"f":"isPalindrome","args":["'Never odd or even'","'hello'","'Madam, I\\\\'m Adam'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`areAnagrams\`. Two words with exactly the same letters: \`'listen'\` and \`'silent'\`.

- \`areAnagrams('listen', 'silent')\` → \`true\`
- \`areAnagrams('ab', 'abb')\` → \`false\``, hi: `Function \`areAnagrams\` likho. Bilkul same aksharon wale do words: \`'listen'\` aur \`'silent'\`.

- \`areAnagrams('listen', 'silent')\` → \`true\`
- \`areAnagrams('ab', 'abb')\` → \`false\`` }, starter: `function areAnagrams(a, b) {
  
}`, solution: `function areAnagrams(a, b) {
  const key = (t) => [...t.toLowerCase()].sort().join('');
  return key(a) === key(b);
}`, test: `return jsx({"f":"areAnagrams","args":["'listen', 'silent'","'ab', 'abb'","'Tea', 'eat'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`countLetters\`. It gives an object with the number of each letter: \`'aab'\` gives \`{ a: 2, b: 1 }\`.

- \`countLetters('aab')\` → \`{ a: 2, b: 1 }\`
- \`countLetters('')\` → \`{}\``, hi: `Function \`countLetters\` likho. Har akshar ki ginti ka object: \`'aab'\` se \`{ a: 2, b: 1 }\`.

- \`countLetters('aab')\` → \`{ a: 2, b: 1 }\`
- \`countLetters('')\` → \`{}\`` }, starter: `function countLetters(text) {
  
}`, solution: `function countLetters(text) {
  const count = {};
  for (const c of text) count[c] = (count[c] ?? 0) + 1;
  return count;
}`, test: `return jsx({"f":"countLetters","args":["'aab'","''","'hello'"]},["{ a: 2, b: 1 }","{}",["{ h: 1, e: 1, l: 2, o: 1 }","{ e: 1, h: 1, l: 2, o: 1 }"]]);` } },
    { exercise: { task: { en: `Write the function \`firstUnique\`. It gives the first letter that appears only once, or null.

- \`firstUnique('swiss')\` → \`"w"\`
- \`firstUnique('aabb')\` → \`null\``, hi: `Function \`firstUnique\` likho. Pehla akshar jo sirf ek baar aaye, ya null.

- \`firstUnique('swiss')\` → \`"w"\`
- \`firstUnique('aabb')\` → \`null\`` }, starter: `function firstUnique(text) {
  
}`, solution: `function firstUnique(text) {
  for (const c of text) {
    if (text.indexOf(c) === text.lastIndexOf(c)) return c;
  }
  return null;
}`, test: `return jsx({"f":"firstUnique","args":["'swiss'","'aabb'","'x'"]},["\\"w\\"","null","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`removeDoubles\`. Each letter appears only once, in the order of its first appearance.

- \`removeDoubles('banana')\` → \`"ban"\`
- \`removeDoubles('abc')\` → \`"abc"\``, hi: `Function \`removeDoubles\` likho. Har akshar sirf ek baar, pehli baar ke order mein.

- \`removeDoubles('banana')\` → \`"ban"\`
- \`removeDoubles('abc')\` → \`"abc"\`` }, starter: `function removeDoubles(text) {
  
}`, solution: `function removeDoubles(text) {
  return [...new Set(text)].join('');
}`, test: `return jsx({"f":"removeDoubles","args":["'banana'","'abc'","''"]},["\\"ban\\"","\\"abc\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`squeeze\`. Equal neighbours become one: \`'aaabbc'\` gives \`'abc'\`, \`'aabaa'\` gives \`'aba'\`.

- \`squeeze('aaabbc')\` → \`"abc"\`
- \`squeeze('aabaa')\` → \`"aba"\``, hi: `Function \`squeeze\` likho. Barabar padosi ek: \`'aaabbc'\` se \`'abc'\`, \`'aabaa'\` se \`'aba'\`.

- \`squeeze('aaabbc')\` → \`"abc"\`
- \`squeeze('aabaa')\` → \`"aba"\`` }, starter: `function squeeze(text) {
  
}`, solution: `function squeeze(text) {
  let result = '';
  for (const c of text) {
    if (c !== result.at(-1)) result += c;
  }
  return result;
}`, test: `return jsx({"f":"squeeze","args":["'aaabbc'","'aabaa'","''"]},["\\"abc\\"","\\"aba\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`runLength\`. A simple compression: \`'aaabcc'\` gives \`'a3b1c2'\`.

- \`runLength('aaabcc')\` → \`"a3b1c2"\`
- \`runLength('x')\` → \`"x1"\``, hi: `Function \`runLength\` likho. Simple compression: \`'aaabcc'\` se \`'a3b1c2'\`.

- \`runLength('aaabcc')\` → \`"a3b1c2"\`
- \`runLength('x')\` → \`"x1"\`` }, starter: `function runLength(text) {
  
}`, solution: `function runLength(text) {
  let result = '';
  for (let i = 0; i < text.length;) {
    let n = 1;
    while (text[i + n] === text[i]) n++;
    result += text[i] + n;
    i += n;
  }
  return result;
}`, test: `return jsx({"f":"runLength","args":["'aaabcc'","'x'","''"]},["\\"a3b1c2\\"","\\"x1\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`runLengthBack\`. And back again: \`'a3b1c12'\` gives the long text. The numbers may have several digits.

- \`runLengthBack('a3b1')\` → \`"aaab"\`
- \`runLengthBack('x12')\` → \`"xxxxxxxxxxxx"\``, hi: `Function \`runLengthBack\` likho. Aur wapas: \`'a3b1'\` se lamba text. Numbers kai digit ke ho sakte hain.

- \`runLengthBack('a3b1')\` → \`"aaab"\`
- \`runLengthBack('x12')\` → \`"xxxxxxxxxxxx"\`` }, starter: `function runLengthBack(text) {
  
}`, solution: `function runLengthBack(text) {
  let result = '';
  let i = 0;
  while (i < text.length) {
    const letter = text[i++];
    let digits = '';
    while (i < text.length && text[i] >= '0' && text[i] <= '9')
      digits += text[i++];
    result += letter.repeat(Number(digits));
  }
  return result;
}`, test: `return jsx({"f":"runLengthBack","args":["'a3b1'","'x12'","''"]},["\\"aaab\\"","\\"xxxxxxxxxxxx\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`camelCase\`. \`'first_name'\` and \`'first-name'\` become \`'firstName'\`.

- \`camelCase('first_name')\` → \`"firstName"\`
- \`camelCase('my-big-shop')\` → \`"myBigShop"\``, hi: `Function \`camelCase\` likho. \`'first_name'\` aur \`'first-name'\` se \`'firstName'\`.

- \`camelCase('first_name')\` → \`"firstName"\`
- \`camelCase('my-big-shop')\` → \`"myBigShop"\`` }, starter: `function camelCase(text) {
  
}`, solution: `function camelCase(text) {
  const [first, ...rest] = text.split(/[-_]/);
  return first + rest.map((w) => w[0].toUpperCase() + w.slice(1)).join('');
}`, test: `return jsx({"f":"camelCase","args":["'first_name'","'my-big-shop'","'x'"]},["\\"firstName\\"","\\"myBigShop\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`snakeCase\`. \`'firstName'\` becomes \`'first_name'\`.

- \`snakeCase('firstName')\` → \`"first_name"\`
- \`snakeCase('x')\` → \`"x"\``, hi: `Function \`snakeCase\` likho. \`'firstName'\` se \`'first_name'\`.

- \`snakeCase('firstName')\` → \`"first_name"\`
- \`snakeCase('x')\` → \`"x"\`` }, starter: `function snakeCase(text) {
  
}`, solution: `function snakeCase(text) {
  let result = '';
  for (const c of text)
    result +=
      c === c.toUpperCase() && c !== c.toLowerCase()
        ? \`_\${c.toLowerCase()}\`
        : c;
  return result;
}`, test: `return jsx({"f":"snakeCase","args":["'firstName'","'x'","'myBigShop'"]},["\\"first_name\\"","\\"x\\"","\\"my_big_shop\\""]);` } },
    { exercise: { task: { en: `Write the function \`commonStart\`. The longest beginning that all words share.

- \`commonStart(['flower', 'flow', 'flight'])\` → \`"fl"\`
- \`commonStart(['a', 'b'])\` → \`""\``, hi: `Function \`commonStart\` likho. Sab words ka sabse lamba common shuruaati hissa.

- \`commonStart(['flower', 'flow', 'flight'])\` → \`"fl"\`
- \`commonStart(['a', 'b'])\` → \`""\`` }, starter: `function commonStart(words) {
  
}`, solution: `function commonStart(words) {
  let start = words[0];
  for (const w of words) {
    while (!w.startsWith(start)) start = start.slice(0, -1);
  }
  return start;
}`, test: `return jsx({"f":"commonStart","args":["['flower', 'flow', 'flight']","['a', 'b']","['same', 'same']"]},["\\"fl\\"","\\"\\"","\\"same\\""]);` } },
    { exercise: { task: { en: `Write the function \`isRotation\`. Is \`b\` the word \`a\`, rotated? \`'cdab'\` is a rotation of \`'abcd'\`. Trick: look into \`a + a\`.

- \`isRotation('abcd', 'cdab')\` → \`true\`
- \`isRotation('abc', 'acb')\` → \`false\``, hi: `Function \`isRotation\` likho. Kya \`b\` ghumaya hua \`a\` hai? \`'cdab'\` \`'abcd'\` ka rotation. Trick: \`a + a\` mein dekho.

- \`isRotation('abcd', 'cdab')\` → \`true\`
- \`isRotation('abc', 'acb')\` → \`false\`` }, starter: `function isRotation(a, b) {
  
}`, solution: `function isRotation(a, b) {
  return a.length === b.length && (a + a).includes(b);
}`, test: `return jsx({"f":"isRotation","args":["'abcd', 'cdab'","'abc', 'acb'","'a', 'a'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`wrapText\`. It breaks a text into lines of at most \`width\` signs, only between words. It gives a list.

- \`wrapText('the quick brown fox', 10)\` → \`["the quick", "brown fox"]\`
- \`wrapText('a b c', 1)\` → \`["a", "b", "c"]\``, hi: `Function \`wrapText\` likho. Text ko zyada se zyada \`width\` signs ki lines mein, sirf words ke beech. List de.

- \`wrapText('the quick brown fox', 10)\` → \`["the quick", "brown fox"]\`
- \`wrapText('a b c', 1)\` → \`["a", "b", "c"]\`` }, starter: `function wrapText(text, width) {
  
}`, solution: `function wrapText(text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > width) {
      lines.push(line);
      line = word;
    } else line = line ? \`\${line} \${word}\` : word;
  }
  if (line) lines.push(line);
  return lines;
}`, test: `return jsx({"f":"wrapText","args":["'the quick brown fox', 10","'a b c', 1"]},["[\\"the quick\\", \\"brown fox\\"]","[\\"a\\", \\"b\\", \\"c\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`passwordScore\`. One point each: at least 8 signs, a small letter, a big letter, a digit, another sign.

- \`passwordScore('Abc123!x')\` → \`5\`
- \`passwordScore('abc')\` → \`1\``, hi: `Function \`passwordScore\` likho. Ek-ek point: kam se kam 8 signs, chhota akshar, bada akshar, digit, koi aur sign.

- \`passwordScore('Abc123!x')\` → \`5\`
- \`passwordScore('abc')\` → \`1\`` }, starter: `function passwordScore(p) {
  
}`, solution: `function passwordScore(p) {
  let score = 0;
  if (p.length >= 8) score++;
  if (p !== p.toUpperCase()) score++;
  if (p !== p.toLowerCase()) score++;
  if ([...p].some((c) => c >= '0' && c <= '9')) score++;
  if ([...p].some((c) => !/[a-zA-Z0-9]/.test(c))) score++;
  return score;
}`, test: `return jsx({"f":"passwordScore","args":["'Abc123!x'","'abc'","'12345678'"]},["5","1","2"]);` } },
    { exercise: { task: { en: `Write the function \`bracketsMatch\`. Are all brackets \`()[]{}\` closed in the right order?

- \`bracketsMatch('([]{})')\` → \`true\`
- \`bracketsMatch('(]')\` → \`false\``, hi: `Function \`bracketsMatch\` likho. Kya saare brackets \`()[]{}\` sahi order mein band hain?

- \`bracketsMatch('([]{})')\` → \`true\`
- \`bracketsMatch('(]')\` → \`false\`` }, starter: `function bracketsMatch(text) {
  
}`, solution: `function bracketsMatch(text) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const c of text) {
    if ('([{'.includes(c)) stack.push(c);
    else if (c in pairs && stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}`, test: `return jsx({"f":"bracketsMatch","args":["'([]{})'","'(]'","'(('","''"]},["true","false","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`indianNumber\`. 1234567 becomes \`'12,34,567'\`: the last three digits, then groups of two. Without \`toLocaleString\`.

- \`indianNumber(1234567)\` → \`"12,34,567"\`
- \`indianNumber(999)\` → \`"999"\``, hi: `Function \`indianNumber\` likho. 1234567 se \`'12,34,567'\`: aakhri teen digits, phir do-do. Bina \`toLocaleString\`.

- \`indianNumber(1234567)\` → \`"12,34,567"\`
- \`indianNumber(999)\` → \`"999"\`` }, starter: `function indianNumber(n) {
  
}`, solution: `function indianNumber(n) {
  const text = String(n);
  let rest = text.slice(0, -3);
  const parts = [text.slice(-3)];
  while (rest) {
    parts.unshift(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  return parts.join(',');
}`, test: 'return jsx({"f":"indianNumber","args":["1234567","999","100000"],"src":[["!/toLocaleString|Intl/","Without toLocaleString","Bina toLocaleString"]]},["\\"12,34,567\\"","\\"999\\"","\\"1,00,000\\""]);' } },
    { exercise: { task: { en: `Write the function \`vowelsToFront\`. All vowels first, then all other signs, each in their old order.

- \`vowelsToFront('education')\` → \`"euaiodctn"\`
- \`vowelsToFront('xyz')\` → \`"xyz"\``, hi: `Function \`vowelsToFront\` likho. Pehle saare vowels, phir baaki signs, purane order mein.

- \`vowelsToFront('education')\` → \`"euaiodctn"\`
- \`vowelsToFront('xyz')\` → \`"xyz"\`` }, starter: `function vowelsToFront(text) {
  
}`, solution: `function vowelsToFront(text) {
  let a = '';
  let b = '';
  for (const c of text) {
    if ('aeiouAEIOU'.includes(c)) a += c;
    else b += c;
  }
  return a + b;
}`, test: `return jsx({"f":"vowelsToFront","args":["'education'","'xyz'","'aei'"]},["\\"euaiodctn\\"","\\"xyz\\"","\\"aei\\""]);` } },
    { exercise: { task: { en: `Write the function \`editDistance\`. How many steps (insert, delete or replace a letter) turn \`a\` into \`b\`? Fill a table row by row.

- \`editDistance('kitten', 'sitting')\` → \`3\`
- \`editDistance('a', 'a')\` → \`0\``, hi: `Function \`editDistance\` likho. \`a\` ko \`b\` banane mein kitne steps (akshar jodna, hatana, badalna)? Table row-by-row bharo.

- \`editDistance('kitten', 'sitting')\` → \`3\`
- \`editDistance('a', 'a')\` → \`0\`` }, starter: `function editDistance(a, b) {
  
}`, solution: `function editDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] =
        a[i - 1] === b[j - 1]
          ? row[j - 1]
          : 1 + Math.min(row[j - 1], row[j], next[j - 1]);
    }
    row = next;
  }
  return row[b.length];
}`, test: `return jsx({"f":"editDistance","args":["'kitten', 'sitting'","'a', 'a'","'', 'abc'"]},["3","0","3"]);` } },
    { exercise: { task: { en: `Write the function \`morse\`. It writes a word in Morse code with spaces between (only the letters of SOS, E and T here): S \`...\`, O \`---\`, E \`.\`, T \`-\`.

- \`morse('SOS')\` → \`"... --- ..."\`
- \`morse('test')\` → \`"- . ... -"\``, hi: `Function \`morse\` likho. Word ko Morse code mein, beech mein space (yahan sirf S, O, E, T): S \`...\`, O \`---\`, E \`.\`, T \`-\`.

- \`morse('SOS')\` → \`"... --- ..."\`
- \`morse('test')\` → \`"- . ... -"\`` }, starter: `function morse(word) {
  
}`, solution: `function morse(word) {
  const code = { S: '...', O: '---', E: '.', T: '-' };
  return [...word.toUpperCase()].map((c) => code[c]).join(' ');
}`, test: `return jsx({"f":"morse","args":["'SOS'","'test'"]},["\\"... --- ...\\"","\\"- . ... -\\""]);` } },
    { exercise: { task: { en: `Write the function \`diamondWord\`. It writes a word as a growing and shrinking staircase: \`'abc'\` gives \`['a', 'ab', 'abc', 'ab', 'a']\`.

- \`diamondWord('abc')\` → \`["a", "ab", "abc", "ab", "a"]\`
- \`diamondWord('x')\` → \`["x"]\``, hi: `Function \`diamondWord\` likho. Word badhti-ghatti seedhi mein: \`'abc'\` se \`['a', 'ab', 'abc', 'ab', 'a']\`.

- \`diamondWord('abc')\` → \`["a", "ab", "abc", "ab", "a"]\`
- \`diamondWord('x')\` → \`["x"]\`` }, starter: `function diamondWord(word) {
  
}`, solution: `function diamondWord(word) {
  const up = [];
  for (let i = 1; i <= word.length; i++) up.push(word.slice(0, i));
  return [...up, ...up.slice(0, -1).reverse()];
}`, test: `return jsx({"f":"diamondWord","args":["'abc'","'x'"]},["[\\"a\\", \\"ab\\", \\"abc\\", \\"ab\\", \\"a\\"]","[\\"x\\"]"]);` } },
  ],
};
