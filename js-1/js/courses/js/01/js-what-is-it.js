export default {
  id: 'js-what-is-it',
  title: { en: 'What JavaScript is, and your first program', hi: 'JavaScript kya hai, aur tumhara pehla program' },
  blocks: [
    { en: `A web page is made of three languages. **HTML** says what is there (a button, a text). **CSS** says how it looks. **JavaScript** says what **happens**: a click opens a menu, a number is calculated, a game runs, new messages arrive without loading the page again.

JavaScript is a real programming language. Today it runs in every browser on every phone, on servers, in desktop apps, in TVs and even in small machines. You need nothing to install: the browser you are reading this with understands it.

A program is a list of **orders**. The computer reads them from top to bottom, one after the other, and does exactly what is written, not what you meant.`, hi: `Web page teen languages se banta hai. **HTML** batata hai kya hai (button, text). **CSS** batata hai kaisa dikhta hai. **JavaScript** batata hai kya **hota** hai: click par menu khulta hai, number calculate hota hai, game chalta hai, naye messages bina page reload ke aate hain.

JavaScript ek asli programming language hai. Aaj ye har phone ke har browser mein, servers par, desktop apps mein, TV mein, chhoti machines mein bhi chalti hai. Kuch install nahi karna: jis browser mein tum ye padh rahe ho, wo ise samajhta hai.

Program **orders** ki list hai. Computer upar se neeche, ek ke baad ek padhta hai, aur wahi karta hai jo likha hai, wo nahi jo tum chahte the.` },
    { title: { en: 'Your first program', hi: 'Tumhara pehla program' }, code: `console.log('Namaste!');
console.log('I am learning JavaScript.');
console.log(2 + 3);` },
    { how: { en: `- \`console.log( … )\` shows something in the **console**, the black box below the editor. Developers use it all day long to look inside of a program.
- Text stands in quotes: \`'Namaste!'\`. Without quotes the computer thinks it is a name of something and does not find it.
- \`2 + 3\` has no quotes, so it is calculated: \`5\` appears, not \`2 + 3\`.
- The \`;\` ends an order, like the full stop in a sentence.`, hi: `- \`console.log( … )\` cheez ko **console** mein dikhata hai, editor ke neeche wala kaala box. Developers din bhar isi se program ke andar jhaankte hain.
- Text quotes mein hota hai: \`'Namaste!'\`. Bina quotes ke computer ise kisi cheez ka naam samajhta hai aur nahi milta.
- \`2 + 3\` mein quotes nahi, isliye hisaab hota hai: \`5\` aata hai, \`2 + 3\` nahi.
- \`;\` order khatam karta hai, jaise vaakya mein full stop.` } },
    { exercise: { task: { en: `Print the text \`Hello, India!\`.

Output:

\`\`\`
Hello, India!
\`\`\``, hi: `Text \`Hello, India!\` print karo.

Output:

\`\`\`
Hello, India!
\`\`\`` }, starter: '', solution: `console.log('Hello, India!');`, expect: 'Hello, India!' } },
    { exercise: { task: { en: `Print two lines: first \`Good morning\`, then \`Have a nice day\`.

Output:

\`\`\`
Good morning
Have a nice day
\`\`\``, hi: `Do lines print karo: pehle \`Good morning\`, phir \`Have a nice day\`.

Output:

\`\`\`
Good morning
Have a nice day
\`\`\`` }, starter: '', solution: `console.log('Good morning');
console.log('Have a nice day');`, expect: `Good morning
Have a nice day` } },
    { exercise: { task: { en: `Let the computer calculate \`125 + 75\` and print the result. Do not calculate it yourself.

Output:

\`\`\`
200
\`\`\``, hi: `Computer se \`125 + 75\` ka hisaab karwa ke result print karo. Khud hisaab mat karo.

Output:

\`\`\`
200
\`\`\`` }, starter: '', solution: 'console.log(125 + 75);', expect: '200' } },
    { exercise: { task: { en: `Print the calculation as **text**: \`125 + 75\`. The computer should not calculate this time.

Output:

\`\`\`
125 + 75
\`\`\``, hi: `Hisaab ko **text** ki tarah print karo: \`125 + 75\`. Is baar computer hisaab na kare.

Output:

\`\`\`
125 + 75
\`\`\`` }, starter: '', solution: `console.log('125 + 75');`, expect: '125 + 75' } },
    { exercise: { task: { en: `This program should print \`Namaste\`, but it stops with an error. Repair it.

Output:

\`\`\`
Namaste
\`\`\``, hi: `Ye program \`Namaste\` print kare, par error aata hai. Theek karo.

Output:

\`\`\`
Namaste
\`\`\`` }, starter: 'console.log(Namaste);', solution: `console.log('Namaste');`, expect: 'Namaste' } },
    { en: 'You may give `console.log` several things, with commas between. They appear in one line, with a space between them.', hi: '`console.log` ko kai cheezein de sakte ho, beech mein comma. Sab ek line mein aati hain, beech mein space.' },
    { title: { en: 'Several things in one line', hi: 'Ek line mein kai cheezein' }, code: `console.log('Price:', 250, 'rupees');
console.log('Sum:', 250 + 40);` },
    { how: { en: `\`'Sum:'\` is text and stays as it is. \`250 + 40\` is calculated first, and only the result is printed.`, hi: `\`'Sum:'\` text hai, waise hi rehta hai. \`250 + 40\` ka hisaab pehle hota hai, sirf result print hota hai.` } },
    { exercise: { task: { en: `Print one line with **one** \`console.log\`: the text \`Total marks:\` and then the result of \`78 + 85 + 91\`.

Output:

\`\`\`
Total marks: 254
\`\`\``, hi: `**Ek** \`console.log\` se ek line print karo: text \`Total marks:\` aur phir \`78 + 85 + 91\` ka result.

Output:

\`\`\`
Total marks: 254
\`\`\`` }, starter: '', solution: `console.log('Total marks:', 78 + 85 + 91);`, expect: 'Total marks: 254' } },
    { exercise: { task: { en: `Print \`Minutes in a day: 1440\`. The number must come from a calculation (hours × minutes, the sign is \`*\`).

Output:

\`\`\`
Minutes in a day: 1440
\`\`\``, hi: `\`Minutes in a day: 1440\` print karo. Number hisaab se aaye (ghante × minute, sign \`*\`).

Output:

\`\`\`
Minutes in a day: 1440
\`\`\`` }, starter: '', solution: `console.log('Minutes in a day:', 24 * 60);`, expect: 'Minutes in a day: 1440' } },
    { quiz: [{ q: { en: `What does \`console.log('5 + 5')\` print?`, hi: `\`console.log('5 + 5')\` kya print karta hai?` }, options: ['10', '5 + 5', { en: 'An error', hi: 'Error' }], answer: 1, why: { en: 'It stands in quotes, so it is text. Text is never calculated.', hi: 'Quotes mein hai, isliye text hai. Text ka hisaab nahi hota.' } }, { q: { en: 'In which order does a program run?', hi: 'Program kis order mein chalta hai?' }, options: [{ en: 'From top to bottom, line by line', hi: 'Upar se neeche, line by line' }, { en: 'All lines at the same time', hi: 'Saari lines ek saath' }, { en: 'The shortest line first', hi: 'Sabse chhoti line pehle' }], answer: 0, why: { en: 'Later you will learn orders that jump (loops, functions), but the normal way is from top to bottom.', hi: 'Baad mein jump karne wale orders seekhoge (loops, functions), par normal tareeka upar se neeche hai.' } }, { q: { en: 'Which language decides what happens after a click?', hi: 'Click ke baad kya ho, ye kaun si language decide karti hai?' }, options: ['HTML', 'CSS', 'JavaScript'], answer: 2, why: { en: 'HTML is the content, CSS the look, JavaScript the behaviour.', hi: 'HTML content, CSS look, JavaScript behaviour.' } }] },
  ],
};
