export default {
  id: 'js-switch',
  title: { en: 'switch: one value, many cases', hi: 'switch: ek value, kai cases' },
  blocks: [
    { en: `When one value is compared with many fixed values, \`switch\` is easier to read than ten \`else if\`.

- It compares with \`===\`.
- \`break\` leaves the switch. If you forget it, the program **falls through** into the next case. That is a classic mistake.
- Several cases can stand above each other and share the lines.
- \`default\` is for everything else.
- In a function you can use \`return\` instead of \`break\`.

An **object as a table** is often even shorter: \`const prices = { tea: 15, coffee: 25 }; prices[drink] ?? 0\`.`, hi: `Jab ek value ko kai fixed values se compare karna ho, \`switch\` das \`else if\` se padhna aasaan hai.

- \`===\` se compare karta hai.
- \`break\` switch se bahar. Bhool gaye toh program agle case mein **gir** jaata hai. Classic galti.
- Kai cases ek ke upar ek ho sakte hain aur lines share karte hain.
- \`default\` baaki sab ke liye.
- Function mein \`break\` ki jagah \`return\`.

**Object ko table** ki tarah use karna aksar aur chhota: \`const prices = { tea: 15, coffee: 25 }; prices[drink] ?? 0\`.` },
    { title: { en: 'Two ways for the same menu', hi: 'Ek menu, do tareeke' }, code: `const drink = 'coffee';

switch (drink) {
  case 'tea':
  case 'milk':
    console.log(15);
    break;
  case 'coffee':
    console.log(25);
    break;
  default:
    console.log('Not on the menu');
}

const prices = { tea: 15, milk: 15, coffee: 25 };
console.log(prices[drink] ?? 'Not on the menu');` },
    { exercise: { task: { en: `Write the function \`weekdayName\`. 0 is \`'Sunday'\` … 6 is \`'Saturday'\`, everything else \`'?'\`. Use \`switch\`.

- \`weekdayName(0)\` → \`"Sunday"\`
- \`weekdayName(3)\` → \`"Wednesday"\``, hi: `Function \`weekdayName\` likho. 0 \`'Sunday'\` … 6 \`'Saturday'\`, baaki \`'?'\`. \`switch\` use karo.

- \`weekdayName(0)\` → \`"Sunday"\`
- \`weekdayName(3)\` → \`"Wednesday"\`` }, starter: `function weekdayName(day) {
  
}`, solution: `function weekdayName(day) {
  switch (day) {
    case 0:
      return 'Sunday';
    case 1:
      return 'Monday';
    case 2:
      return 'Tuesday';
    case 3:
      return 'Wednesday';
    case 4:
      return 'Thursday';
    case 5:
      return 'Friday';
    case 6:
      return 'Saturday';
    default:
      return '?';
  }
}`, test: 'return jsx({"f":"weekdayName","args":["0","3","6","9"],"src":[["/switch/","Use switch","switch use karo"]]},["\\"Sunday\\"","\\"Wednesday\\"","\\"Saturday\\"","\\"?\\""]);' } },
    { exercise: { task: { en: `Write the function \`calculate\`. It calculates with the sign \`'+'\`, \`'-'\`, \`'*'\` or \`'/'\`. Unknown signs give null.

- \`calculate(6, '+', 3)\` → \`9\`
- \`calculate(6, '/', 3)\` → \`2\``, hi: `Function \`calculate\` likho. Sign \`'+'\`, \`'-'\`, \`'*'\` ya \`'/'\` se hisaab kare. Anjaan sign par null.

- \`calculate(6, '+', 3)\` → \`9\`
- \`calculate(6, '/', 3)\` → \`2\`` }, starter: `function calculate(a, sign, b) {
  
}`, solution: `function calculate(a, sign, b) {
  switch (sign) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return a / b;
    default:
      return null;
  }
}`, test: `return jsx({"f":"calculate","args":["6, '+', 3","6, '/', 3","6, '*', 3","6, '?', 3","6, '-', 3"]},["9","2","18","null","3"]);` } },
    { exercise: { task: { en: `Write the function \`seasonOf\`. December to February \`'winter'\`, March to June \`'summer'\`, July to September \`'monsoon'\`, October and November \`'autumn'\`. Let several cases share a line.

- \`seasonOf(1)\` → \`"winter"\`
- \`seasonOf(5)\` → \`"summer"\``, hi: `Function \`seasonOf\` likho. December se February \`'winter'\`, March se June \`'summer'\`, July se September \`'monsoon'\`, October-November \`'autumn'\`. Kai cases ek line share karein.

- \`seasonOf(1)\` → \`"winter"\`
- \`seasonOf(5)\` → \`"summer"\`` }, starter: `function seasonOf(month) {
  
}`, solution: `function seasonOf(month) {
  switch (month) {
    case 12:
    case 1:
    case 2:
      return 'winter';
    case 3:
    case 4:
    case 5:
    case 6:
      return 'summer';
    case 7:
    case 8:
    case 9:
      return 'monsoon';
    default:
      return 'autumn';
  }
}`, test: 'return jsx({"f":"seasonOf","args":["1","5","8","11","12"]},["\\"winter\\"","\\"summer\\"","\\"monsoon\\"","\\"autumn\\"","\\"winter\\""]);' } },
    { exercise: { task: { en: `Write the function \`priceOf\`. Use an object as a table: samosa 20, dosa 80, thali 150. Unknown food costs 0.

- \`priceOf('dosa')\` → \`80\`
- \`priceOf('samosa')\` → \`20\``, hi: `Function \`priceOf\` likho. Object ko table ki tarah: samosa 20, dosa 80, thali 150. Anjaan food 0.

- \`priceOf('dosa')\` → \`80\`
- \`priceOf('samosa')\` → \`20\`` }, starter: `function priceOf(food) {
  
}`, solution: `function priceOf(food) {
  const table = { samosa: 20, dosa: 80, thali: 150 };
  return table[food] ?? 0;
}`, test: `return jsx({"f":"priceOf","args":["'dosa'","'samosa'","'pizza'"],"src":[["!/switch|if/","Use an object, no switch and no if","Object use karo, switch ya if nahi"]]},["80","20","0"]);` } },
    { exercise: { task: { en: `Write the function \`moveTo\`. A robot stands at \`x\`. \`'left'\` goes one back, \`'right'\` one forward, \`'jump'\` three forward, \`'reset'\` to 0. Everything else: it stays.

- \`moveTo(5, 'left')\` → \`4\`
- \`moveTo(5, 'jump')\` → \`8\``, hi: `Function \`moveTo\` likho. Robot \`x\` par hai. \`'left'\` ek peeche, \`'right'\` ek aage, \`'jump'\` teen aage, \`'reset'\` 0 par. Baaki: wahin.

- \`moveTo(5, 'left')\` → \`4\`
- \`moveTo(5, 'jump')\` → \`8\`` }, starter: `function moveTo(x, command) {
  
}`, solution: `function moveTo(x, command) {
  switch (command) {
    case 'left':
      return x - 1;
    case 'right':
      return x + 1;
    case 'jump':
      return x + 3;
    case 'reset':
      return 0;
    default:
      return x;
  }
}`, test: `return jsx({"f":"moveTo","args":["5, 'left'","5, 'jump'","5, 'reset'","5, 'dance'","5, 'right'"]},["4","8","0","5","6"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`fruitColor\`: gives the colour of a fruit.

- \`fruitColor('banana')\` → \`"yellow"\`
- \`fruitColor('apple')\` → \`"red"\``, hi: `**Galti dhoondho.** \`fruitColor\`: fruit ka colour de.

- \`fruitColor('banana')\` → \`"yellow"\`
- \`fruitColor('apple')\` → \`"red"\`` }, starter: `function fruitColor(fruit) {
  let color = 'unknown';
  switch (fruit) {
    case 'banana':
      color = 'yellow';
    case 'apple':
      color = 'red';
      break;
  }
  return color;
}`, solution: `function fruitColor(fruit) {
  let color = 'unknown';
  switch (fruit) {
    case 'banana':
      color = 'yellow';
      break;
    case 'apple':
      color = 'red';
      break;
  }
  return color;
}`, test: `return jsx({"f":"fruitColor","args":["'banana'","'apple'","'grape'"]},["\\"yellow\\"","\\"red\\"","\\"unknown\\""]);` } },
    { quiz: [{ q: { en: `\`switch ('5') { case 5: … }\` Does the case fit?`, hi: `\`switch ('5') { case 5: … }\` case fit hoga?` }, options: [{ en: 'Yes', hi: 'Haan' }, { en: 'No, `switch` compares with `===`', hi: 'Nahi, `switch` `===` se compare karta hai' }], answer: 1, why: { en: 'Text and number are different types.', hi: 'Text aur number alag type hain.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `switch (2) {
  case 1:
    console.log('one');
  case 2:
    console.log('two');
  case 3:
    console.log('three');
    break;
  default:
    console.log('many');
}`, out: true, answer: `two
three`, why: { en: 'Without `break` it falls into the next case.', hi: 'Bina `break` ke agle case mein girta hai.' } }] },
  ],
};
