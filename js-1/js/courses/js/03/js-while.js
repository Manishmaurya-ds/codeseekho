export default {
  id: 'js-while',
  title: { en: 'while and do while: repeat until …', hi: 'while aur do while: jab tak … dohrao' },
  blocks: [
    { en: `\`while (question) { … }\` repeats the block as long as the answer is yes. Before each round the question is asked again.

Three things belong to every loop: a **start** (\`let n = 1\`), a **question** (\`n <= 5\`), and a **step** that changes something (\`n++\`). If you forget the step, the loop never ends and the page hangs. (Here in the course an endless loop is stopped after three seconds.)

\`do { … } while (question);\` asks **after** the round, so it runs at least once. Good for: "ask for the password until it is right".`, hi: `\`while (sawaal) { … }\` block ko tab tak dohrata hai jab tak jawab haan ho. Har round se pehle sawaal phir poocha jaata hai.

Har loop mein teen cheezein: **shuruaat** (\`let n = 1\`), **sawaal** (\`n <= 5\`), aur **kadam** jo kuch badle (\`n++\`). Kadam bhool gaye toh loop kabhi khatam nahi hota aur page atak jaata hai. (Is course mein endless loop teen second baad rok diya jaata hai.)

\`do { … } while (sawaal);\` round ke **baad** poochta hai, isliye kam se kam ek baar chalta hai. Achha hai: "jab tak password sahi na ho, poochte raho".` },
    { title: { en: 'Counting and saving', hi: 'Ginti aur bachat' }, code: `let n = 1;
while (n <= 5) {
  console.log(n);
  n++;
}

let money = 1000, years = 0;
while (money < 2000) {
  money *= 1.08;    // 8 percent each year
  years++;
}
console.log(\`Doubled after \${years} years\`);

let tries = 0;
do {
  tries++;
} while (tries < 1);
console.log('tries:', tries);` },
    { how: { en: `In the second loop we don't know before how many rounds it takes. That is the typical case for \`while\`: repeat **until something is reached**.`, hi: 'Doosre loop mein pehle se nahi pata kitne rounds lagenge. Yahi `while` ka typical case hai: dohrao **jab tak kuch mil na jaaye**.' } },
    { exercise: { task: { en: 'Count down with `while`: 5, 4, 3, 2, 1 and then `Start!`, each in its own line.', hi: '`while` se ulti ginti: 5, 4, 3, 2, 1 phir `Start!`, har ek alag line mein.' }, starter: '', solution: `let n = 5;
while (n > 0) {
  console.log(n);
  n--;
}
console.log('Start!');`, test: 'return jsx({"do":[["out",""]],"src":[["/while/","Use while","while use karo"]]},["\\"5\\\\n4\\\\n3\\\\n2\\\\n1\\\\nStart!\\""]);' } },
    { exercise: { task: { en: `Write the function \`sumTo\`. It adds all whole numbers from 1 to \`n\` in a loop.

- \`sumTo(5)\` → \`15\`
- \`sumTo(100)\` → \`5050\``, hi: `Function \`sumTo\` likho. 1 se \`n\` tak saare poore numbers loop se jode.

- \`sumTo(5)\` → \`15\`
- \`sumTo(100)\` → \`5050\`` }, starter: `function sumTo(n) {
  
}`, solution: `function sumTo(n) {
  let sum = 0;
  let i = 1;
  while (i <= n) {
    sum += i;
    i++;
  }
  return sum;
}`, test: 'return jsx({"f":"sumTo","args":["5","100","1","0"]},["15","5050","1","0"]);' } },
    { exercise: { task: { en: `Write the function \`digitSum\`. It adds the digits of a positive whole number: 472 gives 13. Take the last digit with \`% 10\`, then cut it off.

- \`digitSum(472)\` → \`13\`
- \`digitSum(9)\` → \`9\``, hi: `Function \`digitSum\` likho. Positive poore number ke digits jode: 472 se 13. Aakhri digit \`% 10\` se lo, phir kaato.

- \`digitSum(472)\` → \`13\`
- \`digitSum(9)\` → \`9\`` }, starter: `function digitSum(n) {
  
}`, solution: `function digitSum(n) {
  let sum = 0;
  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return sum;
}`, test: 'return jsx({"f":"digitSum","args":["472","9","1000"]},["13","9","1"]);' } },
    { exercise: { task: { en: `Write the function \`countDigits\`. How many digits does a positive whole number have? Divide by 10 again and again.

- \`countDigits(7)\` → \`1\`
- \`countDigits(1234)\` → \`4\``, hi: `Function \`countDigits\` likho. Positive poore number mein kitne digits? Baar-baar 10 se bhaag do.

- \`countDigits(7)\` → \`1\`
- \`countDigits(1234)\` → \`4\`` }, starter: `function countDigits(n) {
  
}`, solution: `function countDigits(n) {
  let count = 0;
  while (n >= 1) {
    n /= 10;
    count++;
  }
  return count;
}`, test: 'return jsx({"f":"countDigits","args":["7","1234","10"]},["1","4","2"]);' } },
    { exercise: { task: { en: `Write the function \`yearsToGoal\`. You save \`perYear\` each year. After how many years is \`goal\` reached?

- \`yearsToGoal(100, 1000)\` → \`10\`
- \`yearsToGoal(300, 1000)\` → \`4\``, hi: `Function \`yearsToGoal\` likho. Har saal \`perYear\` bachate ho. Kitne saal mein \`goal\` milega?

- \`yearsToGoal(100, 1000)\` → \`10\`
- \`yearsToGoal(300, 1000)\` → \`4\`` }, starter: `function yearsToGoal(perYear, goal) {
  
}`, solution: `function yearsToGoal(perYear, goal) {
  let saved = 0;
  let years = 0;
  while (saved < goal) {
    saved += perYear;
    years++;
  }
  return years;
}`, test: 'return jsx({"f":"yearsToGoal","args":["100, 1000","300, 1000","500, 0"]},["10","4","0"]);' } },
    { exercise: { task: { en: `Write the function \`halvings\`. How often can a number be halved until it is smaller than 1?

- \`halvings(8)\` → \`4\`
- \`halvings(1)\` → \`1\``, hi: `Function \`halvings\` likho. Number ko kitni baar aadha karein ki 1 se chhota ho jaaye?

- \`halvings(8)\` → \`4\`
- \`halvings(1)\` → \`1\`` }, starter: `function halvings(n) {
  
}`, solution: `function halvings(n) {
  let times = 0;
  while (n >= 1) {
    n /= 2;
    times++;
  }
  return times;
}`, test: 'return jsx({"f":"halvings","args":["8","1","100"]},["4","1","7"]);' } },
    { exercise: { task: { en: `Write the function \`greatestDivisor\`. The greatest common divisor of two numbers: as long as \`b\` is not 0, replace (a, b) by (b, a % b).

- \`greatestDivisor(12, 18)\` → \`6\`
- \`greatestDivisor(7, 5)\` → \`1\``, hi: `Function \`greatestDivisor\` likho. Do numbers ka greatest common divisor: jab tak \`b\` 0 nahi, (a, b) ko (b, a % b) se badlo.

- \`greatestDivisor(12, 18)\` → \`6\`
- \`greatestDivisor(7, 5)\` → \`1\`` }, starter: `function greatestDivisor(a, b) {
  
}`, solution: `function greatestDivisor(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}`, test: 'return jsx({"f":"greatestDivisor","args":["12, 18","7, 5","100, 75"]},["6","1","25"]);' } },
    { exercise: { task: { en: `Write the function \`collatzSteps\`. Even: halve it. Odd: times 3 plus 1. How many steps until 1 is reached? (Nobody has proved yet that this always ends.)

- \`collatzSteps(6)\` → \`8\`
- \`collatzSteps(1)\` → \`0\``, hi: `Function \`collatzSteps\` likho. Even: aadha. Odd: guna 3 plus 1. 1 tak kitne steps? (Abhi tak kisi ne prove nahi kiya ki ye hamesha khatam hota hai.)

- \`collatzSteps(6)\` → \`8\`
- \`collatzSteps(1)\` → \`0\`` }, starter: `function collatzSteps(n) {
  
}`, solution: `function collatzSteps(n) {
  let steps = 0;
  while (n !== 1) {
    n = n % 2 === 0 ? n / 2 : n * 3 + 1;
    steps++;
  }
  return steps;
}`, test: 'return jsx({"f":"collatzSteps","args":["6","1","27"]},["8","0","111"]);' } },
    { exercise: { task: { en: `Write the function \`reverseNumber\`. It turns the digits round, only with calculating: 123 gives 321.

- \`reverseNumber(123)\` → \`321\`
- \`reverseNumber(500)\` → \`5\``, hi: `Function \`reverseNumber\` likho. Digits ulte kare, sirf hisaab se: 123 se 321.

- \`reverseNumber(123)\` → \`321\`
- \`reverseNumber(500)\` → \`5\`` }, starter: `function reverseNumber(n) {
  
}`, solution: `function reverseNumber(n) {
  let result = 0;
  while (n > 0) {
    result = result * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  return result;
}`, test: 'return jsx({"f":"reverseNumber","args":["123","500","7"]},["321","5","7"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`firstPowerOver\`: gives the first power of 2 that is bigger than \`limit\`.

- \`firstPowerOver(100)\` → \`128\`
- \`firstPowerOver(1)\` → \`2\``, hi: `**Galti dhoondho.** \`firstPowerOver\`: 2 ki pehli power jo \`limit\` se badi ho.

- \`firstPowerOver(100)\` → \`128\`
- \`firstPowerOver(1)\` → \`2\`` }, starter: `function firstPowerOver(limit) {
  let p = 1;
  while (p < limit) {
    p *= 2;
  }
  return p;
}`, solution: `function firstPowerOver(limit) {
  let p = 1;
  while (p <= limit) {
    p *= 2;
  }
  return p;
}`, test: 'return jsx({"f":"firstPowerOver","args":["100","1","64"]},["128","2","128"]);' } },
    { quiz: [{ q: { en: 'What is the danger of a loop without a step?', hi: 'Bina kadam wale loop ka khatra?' }, options: [{ en: 'It never ends, and the page does not react any more', hi: 'Kabhi khatam nahi hota, page jawab nahi deta' }, { en: 'It runs only once', hi: 'Sirf ek baar chalta hai' }, { en: 'The numbers become negative', hi: 'Numbers negative ho jaate hain' }], answer: 0, why: { en: 'The question always gets the same answer.', hi: 'Sawaal ko hamesha same jawab milta hai.' } }, { q: { en: '`do … while` differs from `while`, because …', hi: '`do … while` `while` se alag hai, kyunki …' }, options: [{ en: 'the block runs at least once', hi: 'block kam se kam ek baar chalta hai' }, { en: 'it is faster', hi: 'tez hai' }, { en: 'it needs no question', hi: 'sawaal nahi chahiye' }], answer: 0, why: { en: 'The question comes at the end.', hi: 'Sawaal ant mein hai.' } }] },
  ],
};
