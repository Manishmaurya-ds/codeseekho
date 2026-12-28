export default {
  id: 'js-pr-mind',
  title: { en: 'Think first: short puzzles with a trick', hi: 'Pehle socho: trick wale chhote puzzles' },
  blocks: [
    { en: 'Each of these can be solved with a long program or with one good idea. Take a sheet of paper, try three examples, look for the pattern.', hi: 'Har ek lambe program se ya ek achhe idea se. Kaagaz lo, teen examples try karo, pattern dhoondho.' },
    { exercise: { task: { en: `Write the function \`lastBean\`. A bag has \`white\` and \`black\` beans. Two are taken out: same colour → a white one goes back, different → a black one goes back. Which colour is the last bean? (The trick: does the number of black ones stay odd or even?)

- \`lastBean(3, 5)\` → \`"black"\`
- \`lastBean(7, 4)\` → \`"white"\``, hi: `Function \`lastBean\` likho. Thaile mein \`white\` aur \`black\` beans. Do nikaalo: same rang → ek white wapas, alag → ek black wapas. Aakhri bean ka rang? (Trick: black ki ginti odd ya even rehti hai?)

- \`lastBean(3, 5)\` → \`"black"\`
- \`lastBean(7, 4)\` → \`"white"\`` }, starter: `function lastBean(white, black) {
  
}`, solution: `function lastBean(white, black) {
  return black % 2 ? 'black' : 'white';
}`, test: 'return jsx({"f":"lastBean","args":["3, 5","7, 4","1, 0"]},["\\"black\\"","\\"white\\"","\\"white\\""]);' } },
    { exercise: { task: { en: `Write the function \`zerosOfFactorial\`. How many zeros stand at the end of \`n!\`? (Count the fives.)

- \`zerosOfFactorial(25)\` → \`6\`
- \`zerosOfFactorial(4)\` → \`0\``, hi: `Function \`zerosOfFactorial\` likho. \`n!\` ke ant mein kitne zeros? (Fives gino.)

- \`zerosOfFactorial(25)\` → \`6\`
- \`zerosOfFactorial(4)\` → \`0\`` }, starter: `function zerosOfFactorial(n) {
  
}`, solution: `function zerosOfFactorial(n) {
  let count = 0;
  for (let p = 5; p <= n; p *= 5) count += Math.floor(n / p);
  return count;
}`, test: 'return jsx({"f":"zerosOfFactorial","args":["25","4","100"]},["6","0","24"]);' } },
    { exercise: { task: { en: `Write the function \`chocolate\`. A bar of \`a\` × \`b\` pieces is broken into single pieces; each break divides one piece. How many breaks?

- \`chocolate(4, 6)\` → \`23\`
- \`chocolate(1, 1)\` → \`0\``, hi: `Function \`chocolate\` likho. \`a\` × \`b\` ki chocolate akele pieces mein todni; har baar ek tukda tootta hai. Kitni baar?

- \`chocolate(4, 6)\` → \`23\`
- \`chocolate(1, 1)\` → \`0\`` }, starter: `function chocolate(a, b) {
  
}`, solution: `function chocolate(a, b) {
  return a * b - 1;
}`, test: 'return jsx({"f":"chocolate","args":["4, 6","1, 1"]},["23","0"]);' } },
    { exercise: { task: { en: `Write the function \`knockoutGames\`. A tournament with \`n\` teams, whoever loses is out. How many games until the winner is known?

- \`knockoutGames(16)\` → \`15\`
- \`knockoutGames(100)\` → \`99\``, hi: `Function \`knockoutGames\` likho. \`n\` teams ka tournament, jo haare bahar. Winner tak kitne games?

- \`knockoutGames(16)\` → \`15\`
- \`knockoutGames(100)\` → \`99\`` }, starter: `function knockoutGames(n) {
  
}`, solution: `function knockoutGames(n) {
  return n - 1;
}`, test: 'return jsx({"f":"knockoutGames","args":["16","100","1"]},["15","99","0"]);' } },
    { exercise: { task: { en: `Write the function \`twoFlies\`. Two trains \`km\` apart drive towards each other with \`v\` km/h each. A fly with \`f\` km/h flies to and fro between them until they meet. How far does it fly?

- \`twoFlies(100, 50, 75)\` → \`75\`
- \`twoFlies(60, 30, 10)\` → \`10\``, hi: `Function \`twoFlies\` likho. Do trains \`km\` door, ek doosre ki taraf \`v\` km/h. Makkhi \`f\` km/h dono ke beech aati-jaati jab tak milein. Kitna udti hai?

- \`twoFlies(100, 50, 75)\` → \`75\`
- \`twoFlies(60, 30, 10)\` → \`10\`` }, starter: `function twoFlies(km, v, f) {
  
}`, solution: `function twoFlies(km, v, f) {
  return (km / (2 * v)) * f;
}`, test: 'return jsx({"f":"twoFlies","args":["100, 50, 75","60, 30, 10"]},["75","10"]);' } },
    { exercise: { task: { en: `Write the function \`sumOneToN\`. 1 + 2 + … + n without a loop.

- \`sumOneToN(100)\` → \`5050\`
- \`sumOneToN(1)\` → \`1\``, hi: `Function \`sumOneToN\` likho. 1 + 2 + … + n bina loop.

- \`sumOneToN(100)\` → \`5050\`
- \`sumOneToN(1)\` → \`1\`` }, starter: `function sumOneToN(n) {
  
}`, solution: `function sumOneToN(n) {
  return (n * (n + 1)) / 2;
}`, test: 'return jsx({"f":"sumOneToN","args":["100","1","7"],"src":[["!/for|while|reduce/","Without a loop","Bina loop"]]},["5050","1","28"]);' } },
    { exercise: { task: { en: `Write the function \`missingTwo\`. The numbers 1 … n, two are missing. Find both, ascending.

- \`missingTwo([1, 3, 5, 6], 6)\` → \`[2, 4]\`
- \`missingTwo([3], 3)\` → \`[1, 2]\``, hi: `Function \`missingTwo\` likho. Numbers 1 … n, do gayab. Dono dhoondho, badhte.

- \`missingTwo([1, 3, 5, 6], 6)\` → \`[2, 4]\`
- \`missingTwo([3], 3)\` → \`[1, 2]\`` }, starter: `function missingTwo(list, n) {
  
}`, solution: `function missingTwo(list, n) {
  const there = new Set(list);
  return Array.from({ length: n }, (_, i) => i + 1).filter(
    (x) => !there.has(x),
  );
}`, test: 'return jsx({"f":"missingTwo","args":["[1, 3, 5, 6], 6","[3], 3"]},["[2, 4]","[1, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`clockMirror\`. A clock is seen in a mirror and shows \`h:m\`. What time is it really (12-hour clock, \`'3:05'\`)?

- \`clockMirror(9, 0)\` → \`"3:00"\`
- \`clockMirror(1, 20)\` → \`"10:40"\``, hi: `Function \`clockMirror\` likho. Ghadi sheeshe mein \`h:m\` dikhati hai. Asli time (12 ghante, \`'3:05'\`)?

- \`clockMirror(9, 0)\` → \`"3:00"\`
- \`clockMirror(1, 20)\` → \`"10:40"\`` }, starter: `function clockMirror(h, m) {
  
}`, solution: `function clockMirror(h, m) {
  const t = (720 - ((h % 12) * 60 + m)) % 720;
  return \`\${Math.floor(t / 60) || 12}:\${String(t % 60).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"clockMirror","args":["9, 0","1, 20","12, 0"]},["\\"3:00\\"","\\"10:40\\"","\\"12:00\\""]);' } },
    { exercise: { task: { en: `Write the function \`stringCut\`. A rope is folded in half \`n\` times and then cut once through the middle. How many pieces?

- \`stringCut(1)\` → \`3\`
- \`stringCut(3)\` → \`9\``, hi: `Function \`stringCut\` likho. Rassi \`n\` baar aadhi mod ke beech se ek baar kaati. Kitne tukde?

- \`stringCut(1)\` → \`3\`
- \`stringCut(3)\` → \`9\`` }, starter: `function stringCut(n) {
  
}`, solution: `function stringCut(n) {
  return 2 ** n + 1;
}`, test: 'return jsx({"f":"stringCut","args":["1","3","0"]},["3","9","2"]);' } },
    { exercise: { task: { en: `Write the function \`evenGift\`. \`n\` people give each other presents, each to every other. How many presents? And greeting cards, one per pair? \`[presents, cards]\`

- \`evenGift(4)\` → \`[12, 6]\`
- \`evenGift(1)\` → \`[0, 0]\``, hi: `Function \`evenGift\` likho. \`n\` log ek doosre ko gift, har ek sabko. Kitne gifts? Aur cards, har pair ka ek? \`[presents, cards]\`

- \`evenGift(4)\` → \`[12, 6]\`
- \`evenGift(1)\` → \`[0, 0]\`` }, starter: `function evenGift(n) {
  
}`, solution: `function evenGift(n) {
  return [n * (n - 1), (n * (n - 1)) / 2];
}`, test: 'return jsx({"f":"evenGift","args":["4","1"]},["[12, 6]","[0, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`digitOne\`. Which digit stands at place \`n\` of the endless row \`123456789101112…\` (from 1)?

- \`digitOne(5)\` → \`5\`
- \`digitOne(11)\` → \`0\``, hi: `Function \`digitOne\` likho. Endless row \`123456789101112…\` ki jagah \`n\` (1 se) par kaunsa digit?

- \`digitOne(5)\` → \`5\`
- \`digitOne(11)\` → \`0\`` }, starter: `function digitOne(n) {
  
}`, solution: `function digitOne(n) {
  let row = '';
  for (let i = 1; row.length < n; i++) row += i;
  return Number(row[n - 1]);
}`, test: 'return jsx({"f":"digitOne","args":["5","11","190"]},["5","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`socksDark\`. A drawer has \`pairs\` pairs of socks in each of \`colors\` colours, it is dark. How many must you take to have a matching pair for sure? And for a certain colour a pair for sure? \`[any, certain]\`

- \`socksDark(3, 4)\` → \`[4, 18]\`
- \`socksDark(1, 2)\` → \`[2, 2]\``, hi: `Function \`socksDark\` likho. Drawer mein \`colors\` rangon ke \`pairs\` pairs, andhera. Pakka ek matching pair ke liye kitne? Aur ek khaas rang ka pair? \`[any, certain]\`

- \`socksDark(3, 4)\` → \`[4, 18]\`
- \`socksDark(1, 2)\` → \`[2, 2]\`` }, starter: `function socksDark(colors, pairs) {
  
}`, solution: `function socksDark(colors, pairs) {
  return [colors + 1, (colors - 1) * pairs * 2 + 2];
}`, test: 'return jsx({"f":"socksDark","args":["3, 4","1, 2"]},["[4, 18]","[2, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`ageRiddle\`. "I am \`x\` times as old as my son. In \`n\` years only twice as old." How old is the son? (x·s + n = 2(s + n))

- \`ageRiddle(4, 20)\` → \`10\`
- \`ageRiddle(3, 12)\` → \`12\``, hi: `Function \`ageRiddle\` likho. "Main bete se \`x\` guna bada. \`n\` saal baad sirf do guna." Beta kitne saal ka? (x·s + n = 2(s + n))

- \`ageRiddle(4, 20)\` → \`10\`
- \`ageRiddle(3, 12)\` → \`12\`` }, starter: `function ageRiddle(x, n) {
  
}`, solution: `function ageRiddle(x, n) {
  return n / (x - 2);
}`, test: 'return jsx({"f":"ageRiddle","args":["4, 20","3, 12"]},["10","12"]);' } },
    { exercise: { task: { en: `Write the function \`pageDigits\`. A book has \`n\` pages. How many digits are needed for all page numbers?

- \`pageDigits(9)\` → \`9\`
- \`pageDigits(12)\` → \`15\``, hi: `Function \`pageDigits\` likho. Book mein \`n\` pages. Saare page numbers mein kitne digits?

- \`pageDigits(9)\` → \`9\`
- \`pageDigits(12)\` → \`15\`` }, starter: `function pageDigits(n) {
  
}`, solution: `function pageDigits(n) {
  let sum = 0;
  for (let from = 1, d = 1; from <= n; from *= 10, d++)
    sum += (Math.min(n, from * 10 - 1) - from + 1) * d;
  return sum;
}`, test: 'return jsx({"f":"pageDigits","args":["9","12","100"]},["9","15","192"]);' } },
  ],
};
