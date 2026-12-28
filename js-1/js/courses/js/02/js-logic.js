export default {
  id: 'js-logic',
  title: { en: 'And, or, not: && || !', hi: 'Aur, ya, nahi: && || !' },
  blocks: [
    { en: `Several questions can be put together:

| Sign | Name | true when |
|---|---|---|
| \`&&\` | and | **both** sides are true |
| \`||\` | or | **at least one** side is true |
| \`!\` | not | it turns true into false and the other way round |

\`&&\` is stronger than \`||\`, like times is stronger than plus. Put brackets when you mix them.

JavaScript is lazy here: as soon as the answer is clear, it stops. In \`a && b\` the right side is not even looked at when \`a\` is false. This is called **short circuit** and is used on purpose: \`user && user.name\` does not crash when there is no user.`, hi: `Kai sawaal jod sakte ho:

| Sign | Naam | true kab |
|---|---|---|
| \`&&\` | aur | **dono** side true |
| \`||\` | ya | **kam se kam ek** side true |
| \`!\` | nahi | true ko false aur false ko true |

\`&&\` \`||\` se zyada strong hai, jaise guna plus se. Mix karo toh bracket lagao.

JavaScript yahan aalsi hai: jaise hi jawab saaf ho, ruk jaata hai. \`a && b\` mein \`a\` false ho toh right side dekha bhi nahi jaata. Ise **short circuit** kehte hain aur jaan-boojhkar use hota hai: \`user && user.name\` user na hone par crash nahi karta.` },
    { title: { en: 'May she go on the ride?', hi: 'Kya wo ride par ja sakti hai?' }, code: `const age = 11;
const height = 142;
const withParent = true;

console.log(age >= 10 && height >= 140);
console.log(age >= 12 || withParent);
console.log(!withParent);
console.log((age >= 12 || withParent) && height >= 140);` },
    { exercise: { task: { en: `Write the function \`inRange\`. It says whether \`n\` lies between \`min\` and \`max\` (both ends included).

- \`inRange(5, 1, 10)\` → \`true\`
- \`inRange(10, 1, 10)\` → \`true\``, hi: `Function \`inRange\` likho. Kya \`n\` \`min\` aur \`max\` ke beech hai (dono sire shaamil)?

- \`inRange(5, 1, 10)\` → \`true\`
- \`inRange(10, 1, 10)\` → \`true\`` }, starter: `function inRange(n, min, max) {
  
}`, solution: `function inRange(n, min, max) {
  return n >= min && n <= max;
}`, test: 'return jsx({"f":"inRange","args":["5, 1, 10","10, 1, 10","11, 1, 10"]},["true","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`canVote\`. Allowed: at least 18 **and** a citizen.

- \`canVote(20, true)\` → \`true\`
- \`canVote(20, false)\` → \`false\``, hi: `Function \`canVote\` likho. Allowed: kam se kam 18 **aur** citizen.

- \`canVote(20, true)\` → \`true\`
- \`canVote(20, false)\` → \`false\`` }, starter: `function canVote(age, isCitizen) {
  
}`, solution: `function canVote(age, isCitizen) {
  return age >= 18 && isCitizen;
}`, test: 'return jsx({"f":"canVote","args":["20, true","20, false","16, true"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`isWeekend\`. Days are 0 (Sunday) to 6 (Saturday).

- \`isWeekend(0)\` → \`true\`
- \`isWeekend(6)\` → \`true\``, hi: `Function \`isWeekend\` likho. Din 0 (Sunday) se 6 (Saturday).

- \`isWeekend(0)\` → \`true\`
- \`isWeekend(6)\` → \`true\`` }, starter: `function isWeekend(day) {
  
}`, solution: `function isWeekend(day) {
  return day === 0 || day === 6;
}`, test: 'return jsx({"f":"isWeekend","args":["0","6","3"]},["true","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`isClosed\`. \`isOpen\` comes in, the opposite goes out.

- \`isClosed(true)\` → \`false\`
- \`isClosed(false)\` → \`true\``, hi: `Function \`isClosed\` likho. \`isOpen\` aata hai, ulta jaata hai.

- \`isClosed(true)\` → \`false\`
- \`isClosed(false)\` → \`true\`` }, starter: `function isClosed(isOpen) {
  
}`, solution: `function isClosed(isOpen) {
  return !isOpen;
}`, test: 'return jsx({"f":"isClosed","args":["true","false"]},["false","true"]);' } },
    { exercise: { task: { en: `Write the function \`freeDelivery\`. Delivery is free from 500 rupees on, or for members.

- \`freeDelivery(600, false)\` → \`true\`
- \`freeDelivery(100, true)\` → \`true\``, hi: `Function \`freeDelivery\` likho. 500 rupaye se ya members ke liye delivery free.

- \`freeDelivery(600, false)\` → \`true\`
- \`freeDelivery(100, true)\` → \`true\`` }, starter: `function freeDelivery(total, isMember) {
  
}`, solution: `function freeDelivery(total, isMember) {
  return total >= 500 || isMember;
}`, test: 'return jsx({"f":"freeDelivery","args":["600, false","100, true","100, false"]},["true","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`isLeapYear\`. Every 4th year is a leap year, but not the full hundreds, unless they can be divided by 400.

- \`isLeapYear(2024)\` → \`true\`
- \`isLeapYear(1900)\` → \`false\``, hi: `Function \`isLeapYear\` likho. Har chautha saal leap year, par poore sau wale nahi, jab tak 400 se bhaag na ho.

- \`isLeapYear(2024)\` → \`true\`
- \`isLeapYear(1900)\` → \`false\`` }, starter: `function isLeapYear(year) {
  
}`, solution: `function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}`, test: 'return jsx({"f":"isLeapYear","args":["2024","1900","2000","2026"]},["true","false","true","false"]);' } },
    { exercise: { task: { en: `Write the function \`exactlyOne\`. It is true when exactly one of the two values is true, not both.

- \`exactlyOne(true, false)\` → \`true\`
- \`exactlyOne(true, true)\` → \`false\``, hi: `Function \`exactlyOne\` likho. true jab do mein se theek ek true ho, dono nahi.

- \`exactlyOne(true, false)\` → \`true\`
- \`exactlyOne(true, true)\` → \`false\`` }, starter: `function exactlyOne(a, b) {
  
}`, solution: `function exactlyOne(a, b) {
  return a !== b;
}`, test: 'return jsx({"f":"exactlyOne","args":["true, false","true, true","false, false"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`validTriangle\`. Three sides make a triangle when any two together are longer than the third one.

- \`validTriangle(3, 4, 5)\` → \`true\`
- \`validTriangle(1, 2, 3)\` → \`false\``, hi: `Function \`validTriangle\` likho. Teen sides triangle banate hain jab koi do milkar teesre se lambe hon.

- \`validTriangle(3, 4, 5)\` → \`true\`
- \`validTriangle(1, 2, 3)\` → \`false\`` }, starter: `function validTriangle(a, b, c) {
  
}`, solution: `function validTriangle(a, b, c) {
  return a + b > c && a + c > b && b + c > a;
}`, test: 'return jsx({"f":"validTriangle","args":["3, 4, 5","1, 2, 3","5, 5, 9"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`canBoard\`. You may board with a ticket and an ID card, and only when the gate is not closed.

- \`canBoard(true, true, false)\` → \`true\`
- \`canBoard(true, true, true)\` → \`false\``, hi: `Function \`canBoard\` likho. Ticket aur ID card ho, aur gate band na ho, tabhi board karo.

- \`canBoard(true, true, false)\` → \`true\`
- \`canBoard(true, true, true)\` → \`false\`` }, starter: `function canBoard(ticket, idCard, gateClosed) {
  
}`, solution: `function canBoard(ticket, idCard, gateClosed) {
  return ticket && idCard && !gateClosed;
}`, test: 'return jsx({"f":"canBoard","args":["true, true, false","true, true, true","false, true, false"]},["true","false","false"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`isWorkingHour\`: is true from 9 to 17 o'clock, but not in the lunch hour 13.

- \`isWorkingHour(10)\` → \`true\`
- \`isWorkingHour(13)\` → \`false\``, hi: `**Galti dhoondho.** \`isWorkingHour\`: 9 se 17 baje tak true, par lunch ke ghante 13 mein nahi.

- \`isWorkingHour(10)\` → \`true\`
- \`isWorkingHour(13)\` → \`false\`` }, starter: `function isWorkingHour(hour) {
  return hour >= 9 || (hour <= 17 && hour !== 13);
}`, solution: `function isWorkingHour(hour) {
  return hour >= 9 && hour <= 17 && hour !== 13;
}`, test: 'return jsx({"f":"isWorkingHour","args":["10","13","20","17"]},["true","false","false","true"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`isVowel\`: says whether a small letter is a vowel.

- \`isVowel('a')\` → \`true\`
- \`isVowel('b')\` → \`false\``, hi: `**Galti dhoondho.** \`isVowel\`: kya chhota akshar vowel hai.

- \`isVowel('a')\` → \`true\`
- \`isVowel('b')\` → \`false\`` }, starter: `function isVowel(c) {
  return (c === 'a' && c === 'e') || c === 'i' || c === 'o' || c === 'u';
}`, solution: `function isVowel(c) {
  return c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u';
}`, test: `return jsx({"f":"isVowel","args":["'a'","'b'","'u'"]},["true","false","true"]);` } },
    { quiz: [{ q: { en: '`true || false && false` is …', hi: '`true || false && false` kya hai?' }, options: ['`true`', '`false`'], answer: 0, why: { en: '`&&` comes first: `false && false` is false. Then `true || false` is true.', hi: 'Pehle `&&`: `false && false` false. Phir `true || false` true.' } }, { q: { en: 'Which question means "x is NOT between 1 and 10"?', hi: '"x 1 aur 10 ke beech NAHI" kaunsa hai?' }, options: ['`x < 1 || x > 10`', '`x < 1 && x > 10`', '`!x > 1 && x < 10`'], answer: 0, why: { en: 'Nothing can be smaller than 1 **and** bigger than 10 at the same time. "or" is right.', hi: 'Koi cheez ek saath 1 se chhoti **aur** 10 se badi nahi ho sakti. "ya" sahi hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const rain = true;
console.log(!rain, !rain || rain, !(rain && !rain));`, out: true, answer: 'false true true', why: { en: 'Not true is false; false or true is true.', hi: 'Not true false hai; false ya true true hai.' } }] },
  ],
};
