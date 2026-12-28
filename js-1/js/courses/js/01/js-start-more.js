export default {
  id: 'js-start-more',
  title: { en: 'Practice 2: thirty lines a day', hi: 'Practice 2: roz tees lines' },
  blocks: [
    { en: 'Whoever begins should write a lot of **small** programs. Type each one yourself, do not copy. Your fingers learn, too.', hi: 'Shuru karne wale ko bahut saare **chhote** programs likhne chahiye. Har ek khud type karo, copy mat karo. Ungliyan bhi seekhti hain.' },
    { exercise: { task: { en: `Print your day in three lines: \`6:00 wake up\`, \`8:00 school\`, \`21:00 sleep\`.

Output:

\`\`\`
6:00 wake up
8:00 school
21:00 sleep
\`\`\``, hi: `Apna din teen lines mein print karo: \`6:00 wake up\`, \`8:00 school\`, \`21:00 sleep\`.

Output:

\`\`\`
6:00 wake up
8:00 school
21:00 sleep
\`\`\`` }, starter: '', solution: `console.log('6:00 wake up');
console.log('8:00 school');
console.log('21:00 sleep');`, expect: `6:00 wake up
8:00 school
21:00 sleep` } },
    { exercise: { task: { en: `Three constants: \`city\` = \`Jaipur\`, \`state\` = \`Rajasthan\`, \`pin\` = \`302001\`. Print \`Jaipur, Rajasthan - 302001\`.

Output:

\`\`\`
Jaipur, Rajasthan - 302001
\`\`\``, hi: `Teen constants: \`city\` = \`Jaipur\`, \`state\` = \`Rajasthan\`, \`pin\` = \`302001\`. \`Jaipur, Rajasthan - 302001\` print karo.

Output:

\`\`\`
Jaipur, Rajasthan - 302001
\`\`\`` }, starter: '', solution: `const city = 'Jaipur';
const state = 'Rajasthan';
const pin = 302001;
console.log(\`\${city}, \${state} - \${pin}\`);`, expect: 'Jaipur, Rajasthan - 302001' } },
    { exercise: { task: { en: `How many minutes are in one week? Let the computer calculate and print \`10080 minutes\`.

Output:

\`\`\`
10080 minutes
\`\`\``, hi: `Ek hafte mein kitne minutes? Computer se calculate, \`10080 minutes\` print karo.

Output:

\`\`\`
10080 minutes
\`\`\`` }, starter: '', solution: 'console.log(`${7 * 24 * 60} minutes`);', expect: '10080 minutes' } },
    { exercise: { task: { en: `Water tank: \`litres\` begins with 500, 120 are used, then 80 are filled in. Change the variable twice and print \`460 litres left\`.

Output:

\`\`\`
460 litres left
\`\`\``, hi: `Paani ki tanki: \`litres\` 500 se, 120 kharch, phir 80 bhare. Variable do baar badlo, \`460 litres left\` print karo.

Output:

\`\`\`
460 litres left
\`\`\`` }, starter: '', solution: `let litres = 500;
litres = litres - 120;
litres = litres + 80;
console.log(\`\${litres} litres left\`);`, expect: '460 litres left' } },
    { exercise: { task: { en: `Three marks: 78, 85, 92. Print \`Average: 85\`.

Output:

\`\`\`
Average: 85
\`\`\``, hi: `Teen marks: 78, 85, 92. \`Average: 85\` print karo.

Output:

\`\`\`
Average: 85
\`\`\`` }, starter: '', solution: `const average = (78 + 85 + 92) / 3;
console.log(\`Average: \${average}\`);`, expect: 'Average: 85' } },
    { exercise: { task: { en: `A shop sells a shirt for 1200 with 25 percent off. Print \`You pay 900\`, calculated from two constants.

Output:

\`\`\`
You pay 900
\`\`\``, hi: `Dukaan shirt 1200 mein, 25 percent off. Do constants se calculate karke \`You pay 900\` print karo.

Output:

\`\`\`
You pay 900
\`\`\`` }, starter: '', solution: `const price = 1200;
const off = 25;
console.log(\`You pay \${price - (price * off) / 100}\`);`, expect: 'You pay 900' } },
    { exercise: { task: { en: `Print this little house (watch the spaces): \` /\\ \`, \`/  \\\`, \`|__|\`. The backslash has to be written twice.

Output:

\`\`\`
 /\\
/  \\
|__|
\`\`\``, hi: `Ye chhota ghar print karo (spaces dekho): \` /\\ \`, \`/  \\\`, \`|__|\`. Backslash do baar likhna padta hai.

Output:

\`\`\`
 /\\
/  \\
|__|
\`\`\`` }, starter: '', solution: `console.log(' /\\\\ ');
console.log('/  \\\\');
console.log('|__|');`, expect: ` /\\
/  \\
|__|` } },
    { exercise: { task: { en: `Turn 100 degrees Celsius into Fahrenheit (times 9, divided by 5, plus 32) and print \`212 F\`.

Output:

\`\`\`
212 F
\`\`\``, hi: `100 degree Celsius ko Fahrenheit mein (guna 9, bhaag 5, plus 32), \`212 F\` print karo.

Output:

\`\`\`
212 F
\`\`\`` }, starter: '', solution: `const celsius = 100;
console.log(\`\${(celsius * 9) / 5 + 32} F\`);`, expect: '212 F' } },
    { exercise: { task: { en: `A bus has 48 seats, 53 people are waiting. Print \`5 have to wait\`.

Output:

\`\`\`
5 have to wait
\`\`\``, hi: `Bus mein 48 seats, 53 log waiting. \`5 have to wait\` print karo.

Output:

\`\`\`
5 have to wait
\`\`\`` }, starter: '', solution: `const seats = 48;
const people = 53;
console.log(\`\${people - seats} have to wait\`);`, expect: '5 have to wait' } },
    { exercise: { task: { en: `1000 seconds: print the full minutes and the rest: \`16 min 40 s\` (\`Math.floor\` and \`%\`).

Output:

\`\`\`
16 min 40 s
\`\`\``, hi: `1000 seconds: poore minutes aur bacha: \`16 min 40 s\` (\`Math.floor\` aur \`%\`).

Output:

\`\`\`
16 min 40 s
\`\`\`` }, starter: '', solution: `const seconds = 1000;
console.log(\`\${Math.floor(seconds / 60)} min \${seconds % 60} s\`);`, expect: '16 min 40 s' } },
    { exercise: { task: { en: `The program prints \`undefined runs\`. The variable gets its value too late. Repair the order.

Output:

\`\`\`
52 runs
\`\`\``, hi: `Program \`undefined runs\` print karta hai. Variable ko value der se milti hai. Order theek karo.

Output:

\`\`\`
52 runs
\`\`\`` }, starter: `let runs;
console.log(\`\${runs} runs\`);
runs = 52;`, solution: `let runs;
runs = 52;
console.log(\`\${runs} runs\`);`, expect: '52 runs' } },
    { exercise: { task: { en: `This stops with "Assignment to constant variable". Repair it so that it prints \`Level 2\`.

Output:

\`\`\`
Level 2
\`\`\``, hi: `Ye "Assignment to constant variable" se rukta hai. Theek karo, \`Level 2\` print ho.

Output:

\`\`\`
Level 2
\`\`\`` }, starter: `const level = 1;
level = level + 1;
console.log(\`Level \${level}\`);`, solution: `let level = 1;
level = level + 1;
console.log(\`Level \${level}\`);`, expect: 'Level 2' } },
    { exercise: { task: { en: `It prints \`510\` instead of \`15\`. Repair it without changing the first two lines.

Output:

\`\`\`
15
\`\`\``, hi: `\`15\` ki jagah \`510\` print hota hai. Pehli do lines badle bina theek karo.

Output:

\`\`\`
15
\`\`\`` }, starter: `const a = '5';
const b = '10';
console.log(a + b);`, solution: `const a = '5';
const b = '10';
console.log(Number(a) + Number(b));`, expect: '15' } },
    { exercise: { task: { en: `Write the function \`milkWeek\`. A family needs \`perDay\` litres of milk a day. How many litres in a week?

- \`milkWeek(2)\` → \`14\`
- \`milkWeek(0.5)\` → \`3.5\``, hi: `Function \`milkWeek\` likho. Family ko roz \`perDay\` litre doodh. Hafte mein kitna?

- \`milkWeek(2)\` → \`14\`
- \`milkWeek(0.5)\` → \`3.5\`` }, starter: `function milkWeek(perDay) {
  
}`, solution: `function milkWeek(perDay) {
  return perDay * 7;
}`, test: 'return jsx({"f":"milkWeek","args":["2","0.5"]},["14","3.5"]);' } },
    { exercise: { task: { en: `Write the function \`seatText\`. \`Row 5, seat 12\` from the two numbers.

- \`seatText(5, 12)\` → \`"Row 5, seat 12"\`
- \`seatText(1, 1)\` → \`"Row 1, seat 1"\``, hi: `Function \`seatText\` likho. Do numbers se \`Row 5, seat 12\`.

- \`seatText(5, 12)\` → \`"Row 5, seat 12"\`
- \`seatText(1, 1)\` → \`"Row 1, seat 1"\`` }, starter: `function seatText(row, seat) {
  
}`, solution: `function seatText(row, seat) {
  return \`Row \${row}, seat \${seat}\`;
}`, test: 'return jsx({"f":"seatText","args":["5, 12","1, 1"]},["\\"Row 5, seat 12\\"","\\"Row 1, seat 1\\""]);' } },
    { exercise: { task: { en: `Write the function \`fieldFence\`. How many metres of fence does a field of \`a\` × \`b\` metres need, if a gate of 3 metres stays open?

- \`fieldFence(20, 30)\` → \`97\`
- \`fieldFence(10, 10)\` → \`37\``, hi: `Function \`fieldFence\` likho. \`a\` × \`b\` metre khet ko kitni fence, agar 3 metre ka gate khula?

- \`fieldFence(20, 30)\` → \`97\`
- \`fieldFence(10, 10)\` → \`37\`` }, starter: `function fieldFence(a, b) {
  
}`, solution: `function fieldFence(a, b) {
  return 2 * (a + b) - 3;
}`, test: 'return jsx({"f":"fieldFence","args":["20, 30","10, 10"]},["97","37"]);' } },
    { exercise: { task: { en: `Write the function \`changeBack\`. You pay with \`note\` for something that costs \`price\`. How much do you get back?

- \`changeBack(100, 35)\` → \`65\`
- \`changeBack(500, 500)\` → \`0\``, hi: `Function \`changeBack\` likho. \`note\` se \`price\` wali cheez lete ho. Kitna wapas?

- \`changeBack(100, 35)\` → \`65\`
- \`changeBack(500, 500)\` → \`0\`` }, starter: `function changeBack(note, price) {
  
}`, solution: `function changeBack(note, price) {
  return note - price;
}`, test: 'return jsx({"f":"changeBack","args":["100, 35","500, 500"]},["65","0"]);' } },
    { exercise: { task: { en: `Write the function \`nameTag\`. A name tag: \`*** MIA ***\` in big letters.

- \`nameTag('Mia')\` → \`"*** MIA ***"\`
- \`nameTag('dev')\` → \`"*** DEV ***"\``, hi: `Function \`nameTag\` likho. Name tag: \`*** MIA ***\` bade letters mein.

- \`nameTag('Mia')\` → \`"*** MIA ***"\`
- \`nameTag('dev')\` → \`"*** DEV ***"\`` }, starter: `function nameTag(name) {
  
}`, solution: `function nameTag(name) {
  return \`*** \${name.toUpperCase()} ***\`;
}`, test: `return jsx({"f":"nameTag","args":["'Mia'","'dev'"]},["\\"*** MIA ***\\"","\\"*** DEV ***\\""]);` } },
    { exercise: { task: { en: `Write the function \`sameAge\`. Were two people born in the same year?

- \`sameAge(2005, 2005)\` → \`true\`
- \`sameAge(2005, 2006)\` → \`false\``, hi: `Function \`sameAge\` likho. Kya do log same saal mein paida hue?

- \`sameAge(2005, 2005)\` → \`true\`
- \`sameAge(2005, 2006)\` → \`false\`` }, starter: `function sameAge(a, b) {
  
}`, solution: `function sameAge(a, b) {
  return a === b;
}`, test: 'return jsx({"f":"sameAge","args":["2005, 2005","2005, 2006"]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`pagesPerDay\`. A book of \`pages\` pages in \`days\` days: pages per day, rounded up.

- \`pagesPerDay(300, 7)\` → \`43\`
- \`pagesPerDay(10, 10)\` → \`1\``, hi: `Function \`pagesPerDay\` likho. \`pages\` pages ki book \`days\` din mein: roz kitne pages, upar round.

- \`pagesPerDay(300, 7)\` → \`43\`
- \`pagesPerDay(10, 10)\` → \`1\`` }, starter: `function pagesPerDay(pages, days) {
  
}`, solution: `function pagesPerDay(pages, days) {
  return Math.ceil(pages / days);
}`, test: 'return jsx({"f":"pagesPerDay","args":["300, 7","10, 10"]},["43","1"]);' } },
  ],
};
