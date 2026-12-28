export default {
  id: 'js-numbers-calc',
  title: { en: 'Calculating: + - * / % **', hi: 'Hisaab: + - * / % **' },
  blocks: [
    { en: `JavaScript has one normal kind of number, for whole numbers and for numbers with a point. The signs:

| Sign | Meaning | Example |
|---|---|---|
| \`+\` \`-\` \`*\` \`/\` | plus, minus, times, divided by | \`7 / 2\` is \`3.5\` |
| \`%\` | the **rest** of a division | \`17 % 5\` is \`2\` |
| \`**\` | to the power of | \`2 ** 10\` is \`1024\` |

\`*\`, \`/\` and \`%\` are calculated before \`+\` and \`-\`, like in school. Brackets come first of all. When in doubt, write brackets: they cost nothing and help everybody.

The rest \`%\` looks unimportant, but it is used everywhere: is a number even (\`n % 2 === 0\`)? Which day of the week is in 100 days? How many minutes remain after full hours?`, hi: `JavaScript mein number ka ek hi normal type hai, poore number aur point wale dono ke liye. Signs:

| Sign | Matlab | Example |
|---|---|---|
| \`+\` \`-\` \`*\` \`/\` | plus, minus, guna, bhaag | \`7 / 2\` = \`3.5\` |
| \`%\` | bhaag ka **remainder** | \`17 % 5\` = \`2\` |
| \`**\` | power | \`2 ** 10\` = \`1024\` |

\`*\`, \`/\`, \`%\` pehle, phir \`+\` aur \`-\`, jaise school mein. Bracket sabse pehle. Shak ho toh bracket lagao: free hai aur sabki madad karta hai.

Remainder \`%\` chhota lagta hai par har jagah kaam aata hai: number even hai kya (\`n % 2 === 0\`)? 100 din baad kaunsa din? Poore ghanton ke baad kitne minute bache?` },
    { title: { en: 'Minutes into hours and minutes', hi: 'Minutes ko ghante aur minute mein' }, code: `const total = 200;
const minutes = total % 60;
const hours = (total - minutes) / 60;

console.log(\`\${hours} h \${minutes} min\`);
console.log(2 + 3 * 4, (2 + 3) * 4);
console.log(2 ** 3, 9 ** 0.5);` },
    { how: { en: '`200 % 60` is `20`: three full hours fit in, 20 minutes are left over. `9 ** 0.5` is the square root of 9.', hi: '`200 % 60` `20` hai: teen poore ghante aa gaye, 20 minute bache. `9 ** 0.5` 9 ka square root hai.' } },
    { exercise: { task: { en: `Write the function \`averageOfThree\`. It gives the average of three numbers.

- \`averageOfThree(4, 6, 8)\` → \`6\`
- \`averageOfThree(10, 10, 40)\` → \`20\``, hi: `Function \`averageOfThree\` likho. Teen numbers ka average de.

- \`averageOfThree(4, 6, 8)\` → \`6\`
- \`averageOfThree(10, 10, 40)\` → \`20\`` }, starter: `function averageOfThree(a, b, c) {
  
}`, solution: `function averageOfThree(a, b, c) {
  return (a + b + c) / 3;
}`, test: 'return jsx({"f":"averageOfThree","args":["4, 6, 8","10, 10, 40","-3, 0, 3"]},["6","20","0"]);' } },
    { exercise: { task: { en: `Write the function \`perimeter\`. It gives the way around a rectangle.

- \`perimeter(3, 4)\` → \`14\`
- \`perimeter(10, 1)\` → \`22\``, hi: `Function \`perimeter\` likho. Rectangle ka perimeter de.

- \`perimeter(3, 4)\` → \`14\`
- \`perimeter(10, 1)\` → \`22\`` }, starter: `function perimeter(width, height) {
  
}`, solution: `function perimeter(width, height) {
  return 2 * (width + height);
}`, test: 'return jsx({"f":"perimeter","args":["3, 4","10, 1","2.5, 2.5"]},["14","22","10"]);' } },
    { exercise: { task: { en: `Write the function \`withTax\`. It gives the price including 18 % tax.

- \`withTax(100)\` → \`118\`
- \`withTax(250)\` → \`295\``, hi: `Function \`withTax\` likho. 18 % tax ke saath price de.

- \`withTax(100)\` → \`118\`
- \`withTax(250)\` → \`295\`` }, starter: `function withTax(price) {
  
}`, solution: `function withTax(price) {
  return price + (price * 18) / 100;
}`, test: 'return jsx({"f":"withTax","args":["100","250","50"]},["118","295","59"]);' } },
    { exercise: { task: { en: `Write the function \`lastDigit\`. It gives the last digit of a positive whole number.

- \`lastDigit(345)\` → \`5\`
- \`lastDigit(70)\` → \`0\``, hi: `Function \`lastDigit\` likho. Positive poore number ka aakhri digit de.

- \`lastDigit(345)\` → \`5\`
- \`lastDigit(70)\` → \`0\`` }, starter: `function lastDigit(n) {
  
}`, solution: `function lastDigit(n) {
  return n % 10;
}`, test: 'return jsx({"f":"lastDigit","args":["345","70","8"]},["5","0","8"]);' } },
    { exercise: { task: { en: `Write the function \`leftoverSweets\`. \`sweets\` are shared fairly between \`children\`. How many are left over?

- \`leftoverSweets(23, 5)\` → \`3\`
- \`leftoverSweets(20, 4)\` → \`0\``, hi: `Function \`leftoverSweets\` likho. \`sweets\` \`children\` mein barabar baante. Kitne bache?

- \`leftoverSweets(23, 5)\` → \`3\`
- \`leftoverSweets(20, 4)\` → \`0\`` }, starter: `function leftoverSweets(sweets, children) {
  
}`, solution: `function leftoverSweets(sweets, children) {
  return sweets % children;
}`, test: 'return jsx({"f":"leftoverSweets","args":["23, 5","20, 4","3, 7"]},["3","0","3"]);' } },
    { exercise: { task: { en: `Write the function \`cubeVolume\`. It gives the volume of a cube: side to the power of 3. Use \`**\`.

- \`cubeVolume(3)\` → \`27\`
- \`cubeVolume(10)\` → \`1000\``, hi: `Function \`cubeVolume\` likho. Cube ka volume de: side ki power 3. \`**\` use karo.

- \`cubeVolume(3)\` → \`27\`
- \`cubeVolume(10)\` → \`1000\`` }, starter: `function cubeVolume(side) {
  
}`, solution: `function cubeVolume(side) {
  return side ** 3;
}`, test: 'return jsx({"f":"cubeVolume","args":["3","10","0.5"],"src":[["/\\\\*\\\\*/","Use the sign **","** sign use karo"]]},["27","1000","0.125"]);' } },
    { exercise: { task: { en: `Write the function \`minutesOnly\`. How many minutes remain after the full hours?

- \`minutesOnly(135)\` → \`15\`
- \`minutesOnly(60)\` → \`0\``, hi: `Function \`minutesOnly\` likho. Poore ghanton ke baad kitne minute bachte hain?

- \`minutesOnly(135)\` → \`15\`
- \`minutesOnly(60)\` → \`0\`` }, starter: `function minutesOnly(total) {
  
}`, solution: `function minutesOnly(total) {
  return total % 60;
}`, test: 'return jsx({"f":"minutesOnly","args":["135","60","59"]},["15","0","59"]);' } },
    { exercise: { task: { en: `Write the function \`toCelsius\`. It turns Fahrenheit into Celsius: minus 32, then times 5, divided by 9.

- \`toCelsius(212)\` → \`100\`
- \`toCelsius(32)\` → \`0\``, hi: `Function \`toCelsius\` likho. Fahrenheit ko Celsius banao: minus 32, phir guna 5, bhaag 9.

- \`toCelsius(212)\` → \`100\`
- \`toCelsius(32)\` → \`0\`` }, starter: `function toCelsius(f) {
  
}`, solution: `function toCelsius(f) {
  return ((f - 32) * 5) / 9;
}`, test: 'return jsx({"f":"toCelsius","args":["212","32","-40"]},["100","0","-40"]);' } },
    { exercise: { task: { en: `Write the function \`weekdayAfter\`. Days are numbers from 0 (Sunday) to 6. Which day is it in \`days\` days?

- \`weekdayAfter(3, 10)\` → \`6\`
- \`weekdayAfter(6, 1)\` → \`0\``, hi: `Function \`weekdayAfter\` likho. Din 0 (Sunday) se 6 tak numbers hain. \`days\` din baad kaunsa din?

- \`weekdayAfter(3, 10)\` → \`6\`
- \`weekdayAfter(6, 1)\` → \`0\`` }, starter: `function weekdayAfter(today, days) {
  
}`, solution: `function weekdayAfter(today, days) {
  return (today + days) % 7;
}`, test: 'return jsx({"f":"weekdayAfter","args":["3, 10","6, 1","0, 100"]},["6","0","2"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`averageSpeed\`: gives kilometres divided by the time in hours. The time comes as hours and minutes.

- \`averageSpeed(150, 2, 30)\` → \`60\`
- \`averageSpeed(45, 1, 0)\` → \`45\``, hi: `**Galti dhoondho.** \`averageSpeed\`: kilometre bhaag ghante de. Time ghante aur minute mein aata hai.

- \`averageSpeed(150, 2, 30)\` → \`60\`
- \`averageSpeed(45, 1, 0)\` → \`45\`` }, starter: `function averageSpeed(km, hours, minutes) {
  return km / hours + minutes / 60;
}`, solution: `function averageSpeed(km, hours, minutes) {
  return km / (hours + minutes / 60);
}`, test: 'return jsx({"f":"averageSpeed","args":["150, 2, 30","45, 1, 0"]},["60","45"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`discount\`: takes \`percent\` percent off the price.

- \`discount(200, 10)\` → \`180\`
- \`discount(999, 50)\` → \`499.5\``, hi: `**Galti dhoondho.** \`discount\`: price se \`percent\` percent kam kare.

- \`discount(200, 10)\` → \`180\`
- \`discount(999, 50)\` → \`499.5\`` }, starter: `function discount(price, percent) {
  return price - percent / 100;
}`, solution: `function discount(price, percent) {
  return price - (price * percent) / 100;
}`, test: 'return jsx({"f":"discount","args":["200, 10","999, 50","80, 0"]},["180","499.5","80"]);' } },
    { quiz: [{ q: { en: 'What is `19 % 4`?', hi: '`19 % 4` kya hai?' }, options: ['4', '4.75', '3'], answer: 2, why: { en: '4 fits four times into 19 (that is 16), and 3 are left.', hi: '19 mein 4 chaar baar aata hai (16), 3 bacha.' } }, { q: { en: 'How do you test whether `n` can be divided by 5 without a rest?', hi: '`n` 5 se poora bhaag hota hai, kaise jaanchoge?' }, options: ['`n / 5 === 0`', '`n % 5 === 0`', '`n ** 5 === 0`'], answer: 1, why: { en: 'No rest means: the remainder is 0.', hi: 'Kuch nahi bacha matlab remainder 0.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: 'console.log(10 - 2 * 3, (10 - 2) * 3, (10 % 4) + 1);', out: true, answer: '4 24 3', why: { en: 'Times comes before plus, brackets before everything.', hi: 'Guna plus se pehle, bracket sabse pehle.' } }] },
  ],
};
