export default {
  id: 'js-if',
  title: { en: 'if, else if, else', hi: 'if, else if, else' },
  blocks: [
    { en: `A program becomes clever when it can **decide**. \`if (question) { … }\` runs the block only when the answer is yes. \`else { … }\` is for all other cases, \`else if (…)\` asks a further question.

JavaScript goes from top to bottom and takes the **first** branch that fits. All others are jumped over. So the order matters: put the strictest question first.

Always write the braces \`{ }\`, even for one line. Without them only the first line belongs to the \`if\`, and that has caused famous security bugs.`, hi: `Program tab samajhdaar banta hai jab wo **decide** kar sake. \`if (sawaal) { … }\` block ko tabhi chalata hai jab jawab haan ho. \`else { … }\` baaki sab ke liye, \`else if (…)\` agla sawaal poochta hai.

JavaScript upar se neeche jaata hai aur **pehli** fit hone wali branch leta hai. Baaki chhod deta hai. Isliye order zaroori: sabse strict sawaal pehle.

Braces \`{ }\` hamesha likho, ek line ke liye bhi. Bina braces ke sirf pehli line \`if\` ki hoti hai, aur isse mashhoor security bugs hue hain.` },
    { title: { en: 'Which ticket?', hi: 'Kaunsa ticket?' }, code: `const age = 14;

if (age < 5) {
  console.log('Free');
} else if (age < 18) {
  console.log('Half price');
} else {
  console.log('Full price');
}
console.log('Next, please!');` },
    { how: { en: '14 is not smaller than 5, so the second question is asked: yes, `Half price`. The `else` is jumped over. The last line stands outside and always runs.', hi: '14 5 se chhota nahi, doosra sawaal: haan, `Half price`. `else` chhoda gaya. Aakhri line bahar hai, hamesha chalti hai.' } },
    { exercise: { task: { en: `Write the function \`trafficLight\`. \`'red'\` gives \`'stop'\`, \`'yellow'\` gives \`'wait'\`, \`'green'\` gives \`'go'\`, everything else \`'broken'\`.

- \`trafficLight('red')\` → \`"stop"\`
- \`trafficLight('green')\` → \`"go"\``, hi: `Function \`trafficLight\` likho. \`'red'\` par \`'stop'\`, \`'yellow'\` par \`'wait'\`, \`'green'\` par \`'go'\`, baaki sab \`'broken'\`.

- \`trafficLight('red')\` → \`"stop"\`
- \`trafficLight('green')\` → \`"go"\`` }, starter: `function trafficLight(color) {
  
}`, solution: `function trafficLight(color) {
  if (color === 'red') {
    return 'stop';
  } else if (color === 'yellow') {
    return 'wait';
  } else if (color === 'green') {
    return 'go';
  }
  return 'broken';
}`, test: `return jsx({"f":"trafficLight","args":["'red'","'green'","'yellow'","'blue'"]},["\\"stop\\"","\\"go\\"","\\"wait\\"","\\"broken\\""]);` } },
    { exercise: { task: { en: `Write the function \`gradeOf\`. From 90 \`'A'\`, from 75 \`'B'\`, from 50 \`'C'\`, below \`'F'\`.

- \`gradeOf(95)\` → \`"A"\`
- \`gradeOf(75)\` → \`"B"\``, hi: `Function \`gradeOf\` likho. 90 se \`'A'\`, 75 se \`'B'\`, 50 se \`'C'\`, neeche \`'F'\`.

- \`gradeOf(95)\` → \`"A"\`
- \`gradeOf(75)\` → \`"B"\`` }, starter: `function gradeOf(marks) {
  
}`, solution: `function gradeOf(marks) {
  if (marks >= 90) return 'A';
  if (marks >= 75) return 'B';
  if (marks >= 50) return 'C';
  return 'F';
}`, test: 'return jsx({"f":"gradeOf","args":["95","75","50","12"]},["\\"A\\"","\\"B\\"","\\"C\\"","\\"F\\""]);' } },
    { exercise: { task: { en: `Write the function \`waterState\`. Up to 0 degrees \`'ice'\`, from 100 on \`'steam'\`, between \`'water'\`.

- \`waterState(-5)\` → \`"ice"\`
- \`waterState(0)\` → \`"ice"\``, hi: `Function \`waterState\` likho. 0 degree tak \`'ice'\`, 100 se \`'steam'\`, beech mein \`'water'\`.

- \`waterState(-5)\` → \`"ice"\`
- \`waterState(0)\` → \`"ice"\`` }, starter: `function waterState(t) {
  
}`, solution: `function waterState(t) {
  if (t <= 0) return 'ice';
  if (t >= 100) return 'steam';
  return 'water';
}`, test: 'return jsx({"f":"waterState","args":["-5","0","50","100"]},["\\"ice\\"","\\"ice\\"","\\"water\\"","\\"steam\\""]);' } },
    { exercise: { task: { en: `Write the function \`daysInMonth\`. Months are 1 to 12. It gives the number of days (February always 28 here).

- \`daysInMonth(1)\` → \`31\`
- \`daysInMonth(2)\` → \`28\``, hi: `Function \`daysInMonth\` likho. Months 1 se 12. Dinon ki ginti de (February yahan hamesha 28).

- \`daysInMonth(1)\` → \`31\`
- \`daysInMonth(2)\` → \`28\`` }, starter: `function daysInMonth(month) {
  
}`, solution: `function daysInMonth(month) {
  if (month === 2) return 28;
  if (month === 4 || month === 6 || month === 9 || month === 11) return 30;
  return 31;
}`, test: 'return jsx({"f":"daysInMonth","args":["1","2","4","12"]},["31","28","30","31"]);' } },
    { exercise: { task: { en: `Write the function \`loginMessage\`. No name: \`'Name missing'\`. Name but no password: \`'Password missing'\`. Both: \`'Welcome NAME'\`.

- \`loginMessage('', 'x')\` → \`"Name missing"\`
- \`loginMessage('Dev', '')\` → \`"Password missing"\``, hi: `Function \`loginMessage\` likho. Naam nahi: \`'Name missing'\`. Naam hai par password nahi: \`'Password missing'\`. Dono: \`'Welcome NAME'\`.

- \`loginMessage('', 'x')\` → \`"Name missing"\`
- \`loginMessage('Dev', '')\` → \`"Password missing"\`` }, starter: `function loginMessage(name, password) {
  
}`, solution: `function loginMessage(name, password) {
  if (!name) return 'Name missing';
  if (!password) return 'Password missing';
  return \`Welcome \${name}\`;
}`, test: `return jsx({"f":"loginMessage","args":["'', 'x'","'Dev', ''","'Dev', 'abc'"]},["\\"Name missing\\"","\\"Password missing\\"","\\"Welcome Dev\\""]);` } },
    { exercise: { task: { en: `Write the function \`electricityBill\`. Units up to 100 cost 3 each, the next 100 cost 5 each, everything above 8 each.

- \`electricityBill(50)\` → \`150\`
- \`electricityBill(150)\` → \`550\``, hi: `Function \`electricityBill\` likho. 100 units tak 3 har ek, agle 100 par 5, uske upar 8.

- \`electricityBill(50)\` → \`150\`
- \`electricityBill(150)\` → \`550\`` }, starter: `function electricityBill(units) {
  
}`, solution: `function electricityBill(units) {
  if (units <= 100) return units * 3;
  if (units <= 200) return 300 + (units - 100) * 5;
  return 800 + (units - 200) * 8;
}`, test: 'return jsx({"f":"electricityBill","args":["50","150","250","100"]},["150","550","1200","300"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`sizeOf\`: gives \`'S'\` up to 36, \`'M'\` up to 40, otherwise \`'L'\`.

- \`sizeOf(34)\` → \`"S"\`
- \`sizeOf(38)\` → \`"M"\``, hi: `**Galti dhoondho.** \`sizeOf\`: 36 tak \`'S'\`, 40 tak \`'M'\`, warna \`'L'\`.

- \`sizeOf(34)\` → \`"S"\`
- \`sizeOf(38)\` → \`"M"\`` }, starter: `function sizeOf(chest) {
  if (chest <= 40) return 'M';
  if (chest <= 36) return 'S';
  return 'L';
}`, solution: `function sizeOf(chest) {
  if (chest <= 36) return 'S';
  if (chest <= 40) return 'M';
  return 'L';
}`, test: 'return jsx({"f":"sizeOf","args":["34","38","44","40"]},["\\"S\\"","\\"M\\"","\\"L\\"","\\"M\\""]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`isMonday\`: says whether the day is Monday.

- \`isMonday('Monday')\` → \`true\`
- \`isMonday('Friday')\` → \`false\``, hi: `**Galti dhoondho.** \`isMonday\`: kya din Monday hai.

- \`isMonday('Monday')\` → \`true\`
- \`isMonday('Friday')\` → \`false\`` }, starter: `function isMonday(day) {
  if ((day = 'Monday')) {
    return true;
  }
  return false;
}`, solution: `function isMonday(day) {
  if (day === 'Monday') {
    return true;
  }
  return false;
}`, hint: { en: 'One `=` writes a value, it does not ask.', hi: 'Ek `=` value likhta hai, poochta nahi.' }, test: `return jsx({"f":"isMonday","args":["'Monday'","'Friday'"]},["true","false"]);` } },
    { quiz: [{ q: { en: 'What is wrong with `if (x = 5)`?', hi: '`if (x = 5)` mein kya galat?' }, options: [{ en: 'It writes 5 into x, and 5 counts as yes, so the block always runs', hi: 'x mein 5 likh deta hai, aur 5 haan ginta hai, block hamesha chalta hai' }, { en: 'Nothing', hi: 'Kuch nahi' }, { en: '`if` needs three `=` signs, otherwise the program does not start', hi: '`if` ko teen `=` chahiye, warna program shuru nahi hota' }], answer: 0, why: { en: 'No error message appears. That makes this mistake so nasty.', hi: 'Koi error nahi aata. Isiliye ye galti itni buri hai.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `const n = 15;
if (n > 5) console.log('A');
else if (n > 10) console.log('B');
if (n > 12) console.log('C');`, out: true, answer: `A
C`, why: { en: 'The first question that fits wins.', hi: 'Pehla fit hone wala sawaal jeetta hai.' } }] },
  ],
};
