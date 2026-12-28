export default {
  id: 'js-function-first',
  title: { en: 'Your first functions', hi: 'Tumhare pehle functions' },
  blocks: [
    { en: `A **function** is a small machine with a name. Something goes in, something comes out. You build it once and use it as often as you like.

- The **parameters** in the round brackets are names for what goes in.
- \`return\` says what comes out. The function ends there.
- Building it does nothing yet. It works only when you **call** it: name + round brackets with real values.

In this course you will write several thousand functions. The checker calls your function with different values and looks at what comes out. So always write \`return\`, not \`console.log\`, when the task says "write the function".`, hi: `**Function** naam wali chhoti machine hai. Kuch andar jaata hai, kuch bahar aata hai. Ek baar banao, jitni baar chaho use karo.

- Round brackets mein **parameters** andar aane wali cheezon ke naam hain.
- \`return\` batata hai kya bahar aayega. Function wahin khatam.
- Banane se kuch nahi hota. Kaam tab hota hai jab **call** karo: naam + round brackets mein asli values.

Is course mein tum hazaaron functions likhoge. Checker tumhare function ko alag-alag values se call karta hai aur dekhta hai kya bahar aaya. Isliye jab task kahe "function likho", toh \`console.log\` nahi, hamesha \`return\` likho.` },
    { title: { en: 'Build it once, call it often', hi: 'Ek baar banao, baar-baar bulao' }, code: `function double(number) {
  return number * 2;
}

console.log(double(4));
console.log(double(50));

function greet(name) {
  return \`Hello \${name}!\`;
}

console.log(greet('Asha'));` },
    { how: { en: `- \`double(4)\`: the 4 goes into \`number\`, \`4 * 2\` is calculated, and \`8\` comes out. In the program \`double(4)\` now stands for \`8\`.
- With \`greet('Asha')\` the name is \`'Asha'\` this time. Next time it can be another one.`, hi: `- \`double(4)\`: 4 \`number\` mein jaata hai, \`4 * 2\` calculate hota hai, \`8\` bahar aata hai. Program mein ab \`double(4)\` ki jagah \`8\` hai.
- \`greet('Asha')\` mein is baar name \`'Asha'\` hai. Agli baar koi aur ho sakta hai.` } },
    { exercise: { task: { en: `Write the function \`triple\`. It gives three times the number.

- \`triple(4)\` → \`12\`
- \`triple(10)\` → \`30\``, hi: `Function \`triple\` likho. Number ka teen guna de.

- \`triple(4)\` → \`12\`
- \`triple(10)\` → \`30\`` }, starter: `function triple(number) {
  
}`, solution: `function triple(number) {
  return number * 3;
}`, test: 'return jsx({"f":"triple","args":["4","10","-2"]},["12","30","-6"]);' } },
    { exercise: { task: { en: `Write the function \`addFive\`. It gives the number plus 5.

- \`addFive(1)\` → \`6\`
- \`addFive(20)\` → \`25\``, hi: `Function \`addFive\` likho. Number plus 5 de.

- \`addFive(1)\` → \`6\`
- \`addFive(20)\` → \`25\`` }, starter: `function addFive(number) {
  
}`, solution: `function addFive(number) {
  return number + 5;
}`, test: 'return jsx({"f":"addFive","args":["1","20","-5"]},["6","25","0"]);' } },
    { exercise: { task: { en: `Write the function \`rectangleArea\`. It gives the area of a rectangle: width times height.

- \`rectangleArea(3, 4)\` → \`12\`
- \`rectangleArea(10, 2.5)\` → \`25\``, hi: `Function \`rectangleArea\` likho. Rectangle ka area de: width guna height.

- \`rectangleArea(3, 4)\` → \`12\`
- \`rectangleArea(10, 2.5)\` → \`25\`` }, starter: `function rectangleArea(width, height) {
  
}`, solution: `function rectangleArea(width, height) {
  return width * height;
}`, test: 'return jsx({"f":"rectangleArea","args":["3, 4","10, 2.5","7, 7"]},["12","25","49"]);' } },
    { exercise: { task: { en: `Write the function \`sayHello\`. It gives a greeting like in the example.

- \`sayHello('Kabir')\` → \`"Hello Kabir, welcome!"\`
- \`sayHello('Zoya')\` → \`"Hello Zoya, welcome!"\``, hi: `Function \`sayHello\` likho. Example jaisa greeting de.

- \`sayHello('Kabir')\` → \`"Hello Kabir, welcome!"\`
- \`sayHello('Zoya')\` → \`"Hello Zoya, welcome!"\`` }, starter: `function sayHello(name) {
  
}`, solution: `function sayHello(name) {
  return \`Hello \${name}, welcome!\`;
}`, test: `return jsx({"f":"sayHello","args":["'Kabir'","'Zoya'"]},["\\"Hello Kabir, welcome!\\"","\\"Hello Zoya, welcome!\\""]);` } },
    { exercise: { task: { en: `Write the function \`fullName\`. It joins the first and the last name with one space.

- \`fullName('Meera', 'Nair')\` → \`"Meera Nair"\`
- \`fullName('Om', 'Prakash')\` → \`"Om Prakash"\``, hi: `Function \`fullName\` likho. Pehla aur aakhri naam ek space se jode.

- \`fullName('Meera', 'Nair')\` → \`"Meera Nair"\`
- \`fullName('Om', 'Prakash')\` → \`"Om Prakash"\`` }, starter: `function fullName(first, last) {
  
}`, solution: `function fullName(first, last) {
  return \`\${first} \${last}\`;
}`, test: `return jsx({"f":"fullName","args":["'Meera', 'Nair'","'Om', 'Prakash'"]},["\\"Meera Nair\\"","\\"Om Prakash\\""]);` } },
    { exercise: { task: { en: `Write the function \`halfPrice\`. It gives half of the price.

- \`halfPrice(500)\` → \`250\`
- \`halfPrice(99)\` → \`49.5\``, hi: `Function \`halfPrice\` likho. Price ka aadha de.

- \`halfPrice(500)\` → \`250\`
- \`halfPrice(99)\` → \`49.5\`` }, starter: `function halfPrice(price) {
  
}`, solution: `function halfPrice(price) {
  return price / 2;
}`, test: 'return jsx({"f":"halfPrice","args":["500","99","0"]},["250","49.5","0"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`subtract\`: gives \`a\` minus \`b\`.

- \`subtract(10, 3)\` → \`7\`
- \`subtract(5, 8)\` → \`-3\``, hi: `**Galti dhoondho.** \`subtract\`: \`a\` minus \`b\` de.

- \`subtract(10, 3)\` → \`7\`
- \`subtract(5, 8)\` → \`-3\`` }, starter: `function subtract(a, b) {
  return b - a;
}`, solution: `function subtract(a, b) {
  return a - b;
}`, test: 'return jsx({"f":"subtract","args":["10, 3","5, 8"]},["7","-3"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`square\`: gives the number times itself.

- \`square(5)\` → \`25\`
- \`square(9)\` → \`81\``, hi: `**Galti dhoondho.** \`square\`: number guna khud.

- \`square(5)\` → \`25\`
- \`square(9)\` → \`81\`` }, starter: `function square(n) {
  n * n;
}`, solution: `function square(n) {
  return n * n;
}`, test: 'return jsx({"f":"square","args":["5","9","2"]},["25","81","4"]);' } },
    { quiz: [{ q: { en: 'What is missing here, so that `add(2, 3)` gives 5?', hi: 'Yahan kya nahi hai, taaki `add(2, 3)` 5 de?' }, options: [{ en: '`return` before `a + b`', hi: '`a + b` ke pehle `return`' }, 'A `console.log`', { en: 'A third parameter', hi: 'Teesra parameter' }], answer: 0, code: `function add(a, b) {
  a + b;
}`, why: { en: 'Without `return` the result is thrown away, and the function gives `undefined`.', hi: 'Bina `return` result phenk diya jaata hai, aur function `undefined` deta hai.' } }, { q: { en: `What is the difference between \`greet\` and \`greet('Asha')\`?`, hi: `\`greet\` aur \`greet('Asha')\` mein fark?` }, options: [{ en: 'The first is the machine itself, the second one uses it', hi: 'Pehla machine khud hai, doosra use chalata hai' }, { en: 'None', hi: 'Kuch nahi' }, { en: 'The first one calls it without a name', hi: 'Pehla bina naam ke bulata hai' }], answer: 0, why: { en: 'Only the round brackets start the function.', hi: 'Sirf round brackets function ko chalate hain.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function inc(n) {
  return n + 1;
}
console.log(inc(inc(5)));`, out: true, answer: '7', why: { en: 'First `inc(5)` gives 6, then `inc(6)` gives 7.', hi: 'Pehle `inc(5)` 6 deta hai, phir `inc(6)` 7.' } }] },
  ],
};
