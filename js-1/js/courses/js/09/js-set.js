export default {
  id: 'js-set',
  title: { en: 'Set: each value only once', hi: 'Set: har value sirf ek baar' },
  blocks: [
    { en: `A **Set** holds every value only once. Adding something twice does nothing. And \`set.has(x)\` is fast, even with a million values, while \`list.includes(x)\` looks at each one.

The most famous one-liner: \`[...new Set(list)]\` removes doubles.

Since 2024 Sets can calculate like in school: union, intersection, difference.`, hi: `**Set** har value sirf ek baar rakhta hai. Do baar jodna kuch nahi karta. \`set.has(x)\` das lakh values par bhi tez, jabki \`list.includes(x)\` har ek dekhta hai.

Sabse mashhoor one-liner: \`[...new Set(list)]\` doubles hataata hai.

2024 se Sets school jaisa hisaab karte hain: union, intersection, difference.` },
    { en: `| You write | What it does |
|---|---|
| \`s.add(x)\` | adds a value; gives the set |
| \`s.has(x)\` | is it in there? |
| \`s.delete(x)\` | removes it |
| \`s.size\` | the number of values |
| \`a.union(b)\` | everything from both |
| \`a.intersection(b)\` | only what is in both |
| \`a.difference(b)\` | what is in a, but not in b |
| \`a.symmetricDifference(b)\` | what is in exactly one of them |
| \`a.isSubsetOf(b)\` | is everything of a also in b? |
| \`a.isSupersetOf(b)\` | does a contain everything of b? |
| \`a.isDisjointFrom(b)\` | do they have nothing in common? |
| \`s.values()\` | all values (\`keys\` and \`entries\` exist too, \`forEach\`, \`clear\` as well) |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`s.add(x)\` | value jode; set wapas |
| \`s.has(x)\` | andar hai? |
| \`s.delete(x)\` | hataye |
| \`s.size\` | values ki ginti |
| \`a.union(b)\` | dono ka sab |
| \`a.intersection(b)\` | sirf jo dono mein |
| \`a.difference(b)\` | jo a mein, b mein nahi |
| \`a.symmetricDifference(b)\` | jo theek ek mein |
| \`a.isSubsetOf(b)\` | a ka sab b mein bhi? |
| \`a.isSupersetOf(b)\` | a mein b ka sab? |
| \`a.isDisjointFrom(b)\` | kuch common nahi? |
| \`s.values()\` | saari values (\`keys\`, \`entries\`, \`forEach\`, \`clear\` bhi) |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const a = new Set([1, 2, 3]),
  b = new Set([3, 4]);

console.log(a.add(3).size);
console.log(a.has(2));
console.log(a.has(9));
console.log(new Set([1]).delete(1));
console.log(a.size);
console.log(a.union(b));
console.log(a.intersection(b));
console.log(a.difference(b));
console.log(a.symmetricDifference(b));
console.log(new Set([1]).isSubsetOf(a));
console.log(a.isSupersetOf(b));
console.log(a.isDisjointFrom(b));
console.log([...a.values()]);
console.log([...a.keys()].length);
console.log([...b.entries()][0]);` },
    { quiz: [{ q: { en: 'Which one do you need? Do they have nothing in common?.', hi: 'Kaunsa chahiye? Kuch common nahi?.' }, options: ['`s.has(x)`', '`a.isDisjointFrom(b)`', '`s.values()`', '`s.add(x)`'], answer: 1, why: { en: '`a.isDisjointFrom(b)`: do they have nothing in common?.', hi: '`a.isDisjointFrom(b)`: kuch common nahi?.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const a = new Set([1, 2, 3]),
  b = new Set([3, 4]);
console.log(new Set([1]).isSubsetOf(a));`, out: true, answer: 'true', why: { en: '`a.isSubsetOf(b)`: is everything of a also in b?.', hi: '`a.isSubsetOf(b)`: a ka sab b mein bhi?.' } }] },
    { exercise: { task: { en: `Write the function \`uniqueList\`. The list without doubles, with a Set.

- \`uniqueList([1, 2, 1])\` → \`[1, 2]\`
- \`uniqueList([])\` → \`[]\``, hi: `Function \`uniqueList\` likho. Set se bina doubles ki list.

- \`uniqueList([1, 2, 1])\` → \`[1, 2]\`
- \`uniqueList([])\` → \`[]\`` }, starter: `function uniqueList(list) {
  
}`, solution: `function uniqueList(list) {
  return [...new Set(list)];
}`, test: `return jsx({"f":"uniqueList","args":["[1, 2, 1]","[]","['a', 'a']"]},["[1, 2]","[]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`countDifferent\`. How many different letters has a text (big and small count as the same)?

- \`countDifferent('Banana')\` → \`3\`
- \`countDifferent('')\` → \`0\``, hi: `Function \`countDifferent\` likho. Text mein kitne alag akshar (bade-chhote same)?

- \`countDifferent('Banana')\` → \`3\`
- \`countDifferent('')\` → \`0\`` }, starter: `function countDifferent(text) {
  
}`, solution: `function countDifferent(text) {
  return new Set(text.toLowerCase()).size;
}`, test: `return jsx({"f":"countDifferent","args":["'Banana'","''","'aA'"]},["3","0","1"]);` } },
    { exercise: { task: { en: `Write the function \`commonFriends\`. The friends that two people share, sorted.

- \`commonFriends(['Mia', 'Dev', 'Om'], ['Om', 'Mia'])\` → \`["Mia", "Om"]\`
- \`commonFriends(['A'], ['B'])\` → \`[]\``, hi: `Function \`commonFriends\` likho. Do logon ke common dost, sorted.

- \`commonFriends(['Mia', 'Dev', 'Om'], ['Om', 'Mia'])\` → \`["Mia", "Om"]\`
- \`commonFriends(['A'], ['B'])\` → \`[]\`` }, starter: `function commonFriends(a, b) {
  
}`, solution: `function commonFriends(a, b) {
  return [...new Set(a).intersection(new Set(b))].sort();
}`, test: `return jsx({"f":"commonFriends","args":["['Mia', 'Dev', 'Om'], ['Om', 'Mia']","['A'], ['B']"]},["[\\"Mia\\", \\"Om\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`missingSkills\`. Which skills of the job are missing in the person? In the order of the job.

- \`missingSkills(['js', 'css', 'sql'], ['css'])\` → \`["js", "sql"]\`
- \`missingSkills(['a'], ['a'])\` → \`[]\``, hi: `Function \`missingSkills\` likho. Job ki kaunsi skills person mein nahi? Job ke order mein.

- \`missingSkills(['js', 'css', 'sql'], ['css'])\` → \`["js", "sql"]\`
- \`missingSkills(['a'], ['a'])\` → \`[]\`` }, starter: `function missingSkills(job, person) {
  
}`, solution: `function missingSkills(job, person) {
  return [...new Set(job).difference(new Set(person))];
}`, test: `return jsx({"f":"missingSkills","args":["['js', 'css', 'sql'], ['css']","['a'], ['a']"]},["[\\"js\\", \\"sql\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`isPangram\`. Does the text contain every letter from a to z?

- \`isPangram('The quick brown fox jumps over the lazy dog')\` → \`true\`
- \`isPangram('abc')\` → \`false\``, hi: `Function \`isPangram\` likho. Kya text mein a se z tak har akshar?

- \`isPangram('The quick brown fox jumps over the lazy dog')\` → \`true\`
- \`isPangram('abc')\` → \`false\`` }, starter: `function isPangram(text) {
  
}`, solution: `function isPangram(text) {
  return new Set(text.toLowerCase().replace(/[^a-z]/g, '')).size === 26;
}`, test: `return jsx({"f":"isPangram","args":["'The quick brown fox jumps over the lazy dog'","'abc'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`canWrite\`. Can you write the message with the letters of the magazine, each letter used once?

- \`canWrite('hello', 'oxlhxel')\` → \`true\`
- \`canWrite('aa', 'a')\` → \`false\``, hi: `Function \`canWrite\` likho. Kya magazine ke aksharon se message likh sakte ho, har akshar ek baar?

- \`canWrite('hello', 'oxlhxel')\` → \`true\`
- \`canWrite('aa', 'a')\` → \`false\`` }, starter: `function canWrite(message, magazine) {
  
}`, solution: `function canWrite(message, magazine) {
  const count = new Map();
  for (const c of magazine) count.set(c, (count.get(c) ?? 0) + 1);
  for (const c of message) {
    if (!count.get(c)) return false;
    count.set(c, count.get(c) - 1);
  }
  return true;
}`, test: `return jsx({"f":"canWrite","args":["'hello', 'oxlhxel'","'aa', 'a'","'', 'x'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`longestWithoutRepeat\`. The length of the longest piece of a text without a repeated letter: \`'abcabcbb'\` gives 3.

- \`longestWithoutRepeat('abcabcbb')\` → \`3\`
- \`longestWithoutRepeat('bbbb')\` → \`1\``, hi: `Function \`longestWithoutRepeat\` likho. Bina repeat akshar ke text ke sabse lambe tukde ki length: \`'abcabcbb'\` se 3.

- \`longestWithoutRepeat('abcabcbb')\` → \`3\`
- \`longestWithoutRepeat('bbbb')\` → \`1\`` }, starter: `function longestWithoutRepeat(text) {
  
}`, solution: `function longestWithoutRepeat(text) {
  const seen = new Set();
  let start = 0;
  let best = 0;
  for (const c of text) {
    while (seen.has(c)) {
      seen.delete(text[start]);
      start++;
    }
    seen.add(c);
    best = Math.max(best, seen.size);
  }
  return best;
}`, test: `return jsx({"f":"longestWithoutRepeat","args":["'abcabcbb'","'bbbb'","''","'pwwkew'"]},["3","1","0","3"]);` } },
    { exercise: { task: { en: `Write the function \`longestSequence\`. The longest row of numbers that follow each other, in any order: \`[100, 4, 200, 1, 3, 2]\` gives 4 (1, 2, 3, 4).

- \`longestSequence([100, 4, 200, 1, 3, 2])\` → \`4\`
- \`longestSequence([])\` → \`0\``, hi: `Function \`longestSequence\` likho. Ek ke baad ek aane wale numbers ki sabse lambi line, kisi bhi order mein: \`[100, 4, 200, 1, 3, 2]\` se 4 (1, 2, 3, 4).

- \`longestSequence([100, 4, 200, 1, 3, 2])\` → \`4\`
- \`longestSequence([])\` → \`0\`` }, starter: `function longestSequence(list) {
  
}`, solution: `function longestSequence(list) {
  const s = new Set(list);
  let best = 0;
  for (const n of s) {
    if (s.has(n - 1)) continue;
    let k = 1;
    while (s.has(n + k)) k++;
    best = Math.max(best, k);
  }
  return best;
}`, test: 'return jsx({"f":"longestSequence","args":["[100, 4, 200, 1, 3, 2]","[]","[5, 5]"]},["4","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`sudokuRow\`. Is a row of a Sudoku fine? Numbers 1 to 9 at most once, 0 means empty.

- \`sudokuRow([5, 3, 0, 0, 7, 0, 0, 0, 0])\` → \`true\`
- \`sudokuRow([5, 5, 0, 0, 0, 0, 0, 0, 0])\` → \`false\``, hi: `Function \`sudokuRow\` likho. Sudoku ki row sahi? 1 se 9 zyada se zyada ek baar, 0 khaali.

- \`sudokuRow([5, 3, 0, 0, 7, 0, 0, 0, 0])\` → \`true\`
- \`sudokuRow([5, 5, 0, 0, 0, 0, 0, 0, 0])\` → \`false\`` }, starter: `function sudokuRow(row) {
  
}`, solution: `function sudokuRow(row) {
  const n = row.filter((x) => x !== 0);
  return new Set(n).size === n.length;
}`, test: 'return jsx({"f":"sudokuRow","args":["[5, 3, 0, 0, 7, 0, 0, 0, 0]","[5, 5, 0, 0, 0, 0, 0, 0, 0]"]},["true","false"]);' } },
    { quiz: [{ q: { en: `How many elements has \`new Set([1, '1', 1, NaN, NaN])\`?`, hi: `\`new Set([1, '1', 1, NaN, NaN])\` mein kitne elements?` }, options: ['5', '3', '4'], answer: 1, why: { en: `Number 1, text '1' and NaN. A Set treats NaN as equal to itself.`, hi: `Number 1, text '1' aur NaN. Set NaN ko khud ke barabar maanta hai.` } }] },
  ],
};
