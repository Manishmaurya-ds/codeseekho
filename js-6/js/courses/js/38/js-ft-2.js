export default {
  id: 'js-ft-2',
  title: { en: 'Test 2: texts and numbers', hi: 'Test 2: texts aur numbers' },
  blocks: [
    { exercise: { task: { en: `Write the function \`vowelsIn\`. How many vowels (big and small)?

- \`vowelsIn('Education')\` → \`5\`
- \`vowelsIn('xyz')\` → \`0\``, hi: `Function \`vowelsIn\` likho. Kitne vowels (bade, chhote)?

- \`vowelsIn('Education')\` → \`5\`
- \`vowelsIn('xyz')\` → \`0\`` }, starter: `function vowelsIn(t) {
  
}`, solution: `function vowelsIn(t) {
  return [...t.toLowerCase()].filter((c) => 'aeiou'.includes(c)).length;
}`, test: `return jsx({"f":"vowelsIn","args":["'Education'","'xyz'"]},["5","0"]);` } },
    { exercise: { task: { en: `Write the function \`titleOf\`. Each word with a big first letter, the rest small.

- \`titleOf('hELLO wORLD')\` → \`"Hello World"\`
- \`titleOf('a b')\` → \`"A B"\``, hi: `Function \`titleOf\` likho. Har word ka pehla letter bada, baaki chhote.

- \`titleOf('hELLO wORLD')\` → \`"Hello World"\`
- \`titleOf('a b')\` → \`"A B"\`` }, starter: `function titleOf(t) {
  
}`, solution: `function titleOf(t) {
  return t
    .split(' ')
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}`, test: `return jsx({"f":"titleOf","args":["'hELLO wORLD'","'a b'"]},["\\"Hello World\\"","\\"A B\\""]);` } },
    { exercise: { task: { en: `Write the function \`round2\`. Round to two digits, as a number.

- \`round2(3.14159)\` → \`3.14\`
- \`round2(2)\` → \`2\``, hi: `Function \`round2\` likho. Do digits tak round, number mein.

- \`round2(3.14159)\` → \`3.14\`
- \`round2(2)\` → \`2\`` }, starter: `function round2(x) {
  
}`, solution: `function round2(x) {
  return Math.round(x * 100) / 100;
}`, test: 'return jsx({"f":"round2","args":["3.14159","2"]},["3.14","2"]);' } },
    { exercise: { task: { en: `Write the function \`betweenMarks\`. What stands between the first \`(\` and the next \`)\`? None: \`''\`.

- \`betweenMarks('tea (hot) now (x)')\` → \`"hot"\`
- \`betweenMarks('tea')\` → \`""\``, hi: `Function \`betweenMarks\` likho. Pehle \`(\` aur agle \`)\` ke beech kya? Nahi: \`''\`.

- \`betweenMarks('tea (hot) now (x)')\` → \`"hot"\`
- \`betweenMarks('tea')\` → \`""\`` }, starter: `function betweenMarks(t) {
  
}`, solution: `function betweenMarks(t) {
  return t.match(/\\(([^)]*)\\)/)?.[1] ?? '';
}`, test: `return jsx({"f":"betweenMarks","args":["'tea (hot) now (x)'","'tea'"]},["\\"hot\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`fileName\`. From \`'/a/b/photo.min.jpg'\` the name without the last ending: \`'photo.min'\`.

- \`fileName('/a/b/photo.min.jpg')\` → \`"photo.min"\`
- \`fileName('x.txt')\` → \`"x"\``, hi: `Function \`fileName\` likho. \`'/a/b/photo.min.jpg'\` se naam bina aakhri ending: \`'photo.min'\`.

- \`fileName('/a/b/photo.min.jpg')\` → \`"photo.min"\`
- \`fileName('x.txt')\` → \`"x"\`` }, starter: `function fileName(p) {
  
}`, solution: `function fileName(p) {
  return p
    .split('/')
    .at(-1)
    .replace(/\\.[^.]*$/, '');
}`, test: `return jsx({"f":"fileName","args":["'/a/b/photo.min.jpg'","'x.txt'"]},["\\"photo.min\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`digitReverse\`. The digits of a number backwards, as a number (sign stays).

- \`digitReverse(1234)\` → \`4321\`
- \`digitReverse(-50)\` → \`-5\``, hi: `Function \`digitReverse\` likho. Number ke digits ulte, number mein (sign wahi).

- \`digitReverse(1234)\` → \`4321\`
- \`digitReverse(-50)\` → \`-5\`` }, starter: `function digitReverse(n) {
  
}`, solution: `function digitReverse(n) {
  return Math.sign(n) * Number([...String(Math.abs(n))].reverse().join(''));
}`, test: 'return jsx({"f":"digitReverse","args":["1234","-50"]},["4321","-5"]);' } },
    { exercise: { task: { en: `Write the function \`padCode\`. A code with 6 digits, zeros in front: 42 → \`'000042'\`.

- \`padCode(42)\` → \`"000042"\`
- \`padCode(1234567)\` → \`"1234567"\``, hi: `Function \`padCode\` likho. 6 digits ka code, aage zeros: 42 → \`'000042'\`.

- \`padCode(42)\` → \`"000042"\`
- \`padCode(1234567)\` → \`"1234567"\`` }, starter: `function padCode(n) {
  
}`, solution: `function padCode(n) {
  return String(n).padStart(6, '0');
}`, test: 'return jsx({"f":"padCode","args":["42","1234567"]},["\\"000042\\"","\\"1234567\\""]);' } },
    { exercise: { task: { en: `Write the function \`mostLetter\`. The most frequent letter (spaces do not count; equal: the first).

- \`mostLetter('hello world')\` → \`"l"\`
- \`mostLetter('ab')\` → \`"a"\``, hi: `Function \`mostLetter\` likho. Sabse zyada aane wala letter (spaces nahi; barabar: pehla).

- \`mostLetter('hello world')\` → \`"l"\`
- \`mostLetter('ab')\` → \`"a"\`` }, starter: `function mostLetter(t) {
  
}`, solution: `function mostLetter(t) {
  const n = {};
  for (const c of t.replaceAll(' ', '')) n[c] = (n[c] ?? 0) + 1;
  return Object.keys(n).reduce((a, b) => (n[b] > n[a] ? b : a));
}`, test: `return jsx({"f":"mostLetter","args":["'hello world'","'ab'"]},["\\"l\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `Write the function \`percentText\`. Part and whole as \`'25.0 %'\` (one digit).

- \`percentText(1, 4)\` → \`"25.0 %"\`
- \`percentText(1, 3)\` → \`"33.3 %"\``, hi: `Function \`percentText\` likho. Hissa aur poora \`'25.0 %'\` (ek digit).

- \`percentText(1, 4)\` → \`"25.0 %"\`
- \`percentText(1, 3)\` → \`"33.3 %"\`` }, starter: `function percentText(part, all) {
  
}`, solution: `function percentText(part, all) {
  return \`\${((part / all) * 100).toFixed(1)} %\`;
}`, test: 'return jsx({"f":"percentText","args":["1, 4","1, 3"]},["\\"25.0 %\\"","\\"33.3 %\\""]);' } },
    { exercise: { task: { en: `Write the function \`noRepeat\`. Remove signs that repeat directly: \`'aabbbc'\` → \`'abc'\`.

- \`noRepeat('aabbbc')\` → \`"abc"\`
- \`noRepeat('abab')\` → \`"abab"\``, hi: `Function \`noRepeat\` likho. Turant repeat signs hatao: \`'aabbbc'\` → \`'abc'\`.

- \`noRepeat('aabbbc')\` → \`"abc"\`
- \`noRepeat('abab')\` → \`"abab"\`` }, starter: `function noRepeat(t) {
  
}`, solution: `function noRepeat(t) {
  return t.replace(/(.)\\1+/g, '$1');
}`, test: `return jsx({"f":"noRepeat","args":["'aabbbc'","'abab'"]},["\\"abc\\"","\\"abab\\""]);` } },
    { exercise: { task: { en: `Write the function \`isNumberText\`. Is the text a whole number, perhaps with a sign (\`'-42'\`, but not \`'4.2'\`, \`''\`)?

- \`isNumberText('-42')\` → \`true\`
- \`isNumberText('4.2')\` → \`false\``, hi: `Function \`isNumberText\` likho. Kya text poora number, sign chalega (\`'-42'\`, par \`'4.2'\`, \`''\` nahi)?

- \`isNumberText('-42')\` → \`true\`
- \`isNumberText('4.2')\` → \`false\`` }, starter: `function isNumberText(t) {
  
}`, solution: `function isNumberText(t) {
  return /^[+-]?\\d+$/.test(t);
}`, test: `return jsx({"f":"isNumberText","args":["'-42'","'4.2'","''"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`hideMiddle\`. \`'9876543210'\` → \`'98******10'\`.

- \`hideMiddle('9876543210')\` → \`"98******10"\`
- \`hideMiddle('12345')\` → \`"12*45"\``, hi: `Function \`hideMiddle\` likho. \`'9876543210'\` → \`'98******10'\`.

- \`hideMiddle('9876543210')\` → \`"98******10"\`
- \`hideMiddle('12345')\` → \`"12*45"\`` }, starter: `function hideMiddle(t) {
  
}`, solution: `function hideMiddle(t) {
  return t.slice(0, 2) + '*'.repeat(t.length - 4) + t.slice(-2);
}`, test: `return jsx({"f":"hideMiddle","args":["'9876543210'","'12345'"]},["\\"98******10\\"","\\"12*45\\""]);` } },
    { exercise: { task: { en: `Write the function \`secondsText\`. 3725 → \`'1:02:05'\`.

- \`secondsText(3725)\` → \`"1:02:05"\`
- \`secondsText(59)\` → \`"0:00:59"\``, hi: `Function \`secondsText\` likho. 3725 → \`'1:02:05'\`.

- \`secondsText(3725)\` → \`"1:02:05"\`
- \`secondsText(59)\` → \`"0:00:59"\`` }, starter: `function secondsText(s) {
  
}`, solution: `function secondsText(s) {
  return \`\${Math.floor(s / 3600)}:\${String(Math.floor(s / 60) % 60).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"secondsText","args":["3725","59"]},["\\"1:02:05\\"","\\"0:00:59\\""]);' } },
    { exercise: { task: { en: `Write the function \`countIn\`. How often does \`part\` occur in the text (not overlapping)?

- \`countIn('banana', 'an')\` → \`2\`
- \`countIn('aaaa', 'aa')\` → \`2\``, hi: `Function \`countIn\` likho. \`part\` text mein kitni baar (overlap nahi)?

- \`countIn('banana', 'an')\` → \`2\`
- \`countIn('aaaa', 'aa')\` → \`2\`` }, starter: `function countIn(t, part) {
  
}`, solution: `function countIn(t, part) {
  return t.split(part).length - 1;
}`, test: `return jsx({"f":"countIn","args":["'banana', 'an'","'aaaa', 'aa'","'x', 'y'"]},["2","2","0"]);` } },
    { exercise: { task: { en: `Write the function \`binaryAdd\`. Add two binary texts: \`'101'\`, \`'11'\` → \`'1000'\`.

- \`binaryAdd('101', '11')\` → \`"1000"\`
- \`binaryAdd('0', '0')\` → \`"0"\``, hi: `Function \`binaryAdd\` likho. Do binary texts jodo: \`'101'\`, \`'11'\` → \`'1000'\`.

- \`binaryAdd('101', '11')\` → \`"1000"\`
- \`binaryAdd('0', '0')\` → \`"0"\`` }, starter: `function binaryAdd(a, b) {
  
}`, solution: `function binaryAdd(a, b) {
  return (parseInt(a, 2) + parseInt(b, 2)).toString(2);
}`, test: `return jsx({"f":"binaryAdd","args":["'101', '11'","'0', '0'"]},["\\"1000\\"","\\"0\\""]);` } },
  ],
};
