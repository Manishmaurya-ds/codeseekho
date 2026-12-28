export default {
  id: 'js-break-continue',
  title: { en: 'break, continue and labels', hi: 'break, continue aur labels' },
  blocks: [
    { en: `- \`break\` leaves the loop at once. Good when you have found what you searched.
- \`continue\` ends only this **round** and goes on with the next one. Good for jumping over things.
- With loops inside of loops both belong to the inner one. If you want to leave the outer one, give it a name (a **label**): \`outer: for (…)\` and \`break outer;\`. You need this rarely; often a function with \`return\` is nicer.`, hi: `- \`break\` loop se turant bahar. Jab mil gaya jo dhoondh rahe the.
- \`continue\` sirf ye **round** khatam karta hai aur agle par jaata hai. Cheezein chhodne ke liye.
- Loop ke andar loop ho toh dono andar wale ke hain. Bahar wale se nikalna ho toh use naam do (**label**): \`outer: for (…)\` aur \`break outer;\`. Kam zaroorat padti hai; aksar \`return\` wala function behtar.` },
    { title: { en: 'Search, and jump over', hi: 'Dhoondho, aur chhodo' }, code: `for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;   // jump over even numbers
  if (i > 7) break;            // enough
  console.log(i);
}

search: for (let row = 1; row <= 3; row++) {
  for (let seat = 1; seat <= 4; seat++) {
    if (row * seat === 6) {
      console.log(\`Found: row \${row}, seat \${seat}\`);
      break search;
    }
  }
}` },
    { exercise: { task: { en: `Write the function \`firstNegative\`. It gives the first negative number of the list, or null.

- \`firstNegative([3, -2, -5])\` → \`-2\`
- \`firstNegative([1, 2])\` → \`null\``, hi: `Function \`firstNegative\` likho. List ka pehla negative number, ya null.

- \`firstNegative([3, -2, -5])\` → \`-2\`
- \`firstNegative([1, 2])\` → \`null\`` }, starter: `function firstNegative(list) {
  
}`, solution: `function firstNegative(list) {
  for (const n of list) {
    if (n < 0) return n;
  }
  return null;
}`, test: 'return jsx({"f":"firstNegative","args":["[3, -2, -5]","[1, 2]","[-1]"]},["-2","null","-1"]);' } },
    { exercise: { task: { en: `Write the function \`sumUntilZero\`. It adds the numbers, but stops at the first 0.

- \`sumUntilZero([1, 2, 0, 5])\` → \`3\`
- \`sumUntilZero([0, 9])\` → \`0\``, hi: `Function \`sumUntilZero\` likho. Numbers jode, par pehle 0 par ruk jaaye.

- \`sumUntilZero([1, 2, 0, 5])\` → \`3\`
- \`sumUntilZero([0, 9])\` → \`0\`` }, starter: `function sumUntilZero(list) {
  
}`, solution: `function sumUntilZero(list) {
  let sum = 0;
  for (const n of list) {
    if (n === 0) break;
    sum += n;
  }
  return sum;
}`, test: 'return jsx({"f":"sumUntilZero","args":["[1, 2, 0, 5]","[0, 9]","[4, 4]"],"src":[["/break|return/","Leave the loop with break","break se loop chhodo"]]},["3","0","8"]);' } },
    { exercise: { task: { en: `Write the function \`sumWithoutThirteen\`. It adds the numbers, but jumps over every 13.

- \`sumWithoutThirteen([1, 13, 2])\` → \`3\`
- \`sumWithoutThirteen([13, 13])\` → \`0\``, hi: `Function \`sumWithoutThirteen\` likho. Numbers jode, par har 13 chhode.

- \`sumWithoutThirteen([1, 13, 2])\` → \`3\`
- \`sumWithoutThirteen([13, 13])\` → \`0\`` }, starter: `function sumWithoutThirteen(list) {
  
}`, solution: `function sumWithoutThirteen(list) {
  let sum = 0;
  for (const n of list) {
    if (n === 13) continue;
    sum += n;
  }
  return sum;
}`, test: 'return jsx({"f":"sumWithoutThirteen","args":["[1, 13, 2]","[13, 13]","[5]"],"src":[["/continue|!==\\\\s*13/","Jump over 13 with continue","13 ko continue se chhodo"]]},["3","0","5"]);' } },
    { exercise: { task: { en: `Write the function \`smallestDivisor\`. It gives the smallest divisor bigger than 1.

- \`smallestDivisor(15)\` → \`3\`
- \`smallestDivisor(49)\` → \`7\``, hi: `Function \`smallestDivisor\` likho. 1 se bada sabse chhota divisor.

- \`smallestDivisor(15)\` → \`3\`
- \`smallestDivisor(49)\` → \`7\`` }, starter: `function smallestDivisor(n) {
  
}`, solution: `function smallestDivisor(n) {
  let i = 2;
  while (n % i !== 0) {
    i++;
  }
  return i;
}`, test: 'return jsx({"f":"smallestDivisor","args":["15","49","13","100"]},["3","7","13","2"]);' } },
    { exercise: { task: { en: `Write the function \`findPair\`. It searches two **different positions** in the list whose numbers add up to \`sum\`, and gives them as \`[i, j]\` (the first pair found), or null.

- \`findPair([2, 7, 11], 9)\` → \`[0, 1]\`
- \`findPair([1, 2], 10)\` → \`null\``, hi: `Function \`findPair\` likho. List mein do **alag positions** dhoondho jinke numbers ka jod \`sum\` ho, \`[i, j]\` do (pehla pair), ya null.

- \`findPair([2, 7, 11], 9)\` → \`[0, 1]\`
- \`findPair([1, 2], 10)\` → \`null\`` }, starter: `function findPair(list, sum) {
  
}`, solution: `function findPair(list, sum) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] + list[j] === sum) return [i, j];
    }
  }
  return null;
}`, test: 'return jsx({"f":"findPair","args":["[2, 7, 11], 9","[1, 2], 10","[5, 1, 5], 10"]},["[0, 1]","null","[0, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`wordsBeforeStop\`. It gives the words before the word \`'stop'\` as a list.

- \`wordsBeforeStop(['a', 'b', 'stop', 'c'])\` → \`["a", "b"]\`
- \`wordsBeforeStop(['stop'])\` → \`[]\``, hi: `Function \`wordsBeforeStop\` likho. Shabd \`'stop'\` se pehle ke words ki list.

- \`wordsBeforeStop(['a', 'b', 'stop', 'c'])\` → \`["a", "b"]\`
- \`wordsBeforeStop(['stop'])\` → \`[]\`` }, starter: `function wordsBeforeStop(words) {
  
}`, solution: `function wordsBeforeStop(words) {
  const result = [];
  for (const w of words) {
    if (w === 'stop') break;
    result.push(w);
  }
  return result;
}`, test: `return jsx({"f":"wordsBeforeStop","args":["['a', 'b', 'stop', 'c']","['stop']","['x']"]},["[\\"a\\", \\"b\\"]","[]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`firstLong\`: gives the first word with more than 4 letters.

- \`firstLong(['tea', 'mango', 'banana'])\` → \`"mango"\`
- \`firstLong(['apple', 'kiwis'])\` → \`"apple"\``, hi: `**Galti dhoondho.** \`firstLong\`: 4 se zyada letters wala pehla word.

- \`firstLong(['tea', 'mango', 'banana'])\` → \`"mango"\`
- \`firstLong(['apple', 'kiwis'])\` → \`"apple"\`` }, starter: `function firstLong(words) {
  let found = '';
  for (const w of words) {
    if (w.length > 4) {
      found = w;
    }
  }
  return found;
}`, solution: `function firstLong(words) {
  let found = '';
  for (const w of words) {
    if (w.length > 4) {
      found = w;
      break;
    }
  }
  return found;
}`, test: `return jsx({"f":"firstLong","args":["['tea', 'mango', 'banana']","['apple', 'kiwis']"]},["\\"mango\\"","\\"apple\\""]);` } },
    { quiz: [{ q: { en: 'What does `continue` do?', hi: '`continue` kya karta hai?' }, options: [{ en: 'It ends the loop', hi: 'Loop khatam' }, { en: 'It goes to the next round', hi: 'Agle round par' }, { en: 'It starts the loop again from the beginning', hi: 'Loop shuru se' }], answer: 1, why: { en: 'Only the rest of this round is left out.', hi: 'Sirf is round ka baaki hissa chhoota hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `let s = '';
for (let i = 1; i < 9; i++) {
  if (i === 3) continue;
  if (i === 5) break;
  s += i;
}
console.log(s);`, out: true, answer: '124', why: { en: '3 is jumped over, at 5 it stops.', hi: '3 chhoota, 5 par ruka.' } }] },
  ],
};
