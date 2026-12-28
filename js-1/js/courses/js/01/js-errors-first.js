export default {
  id: 'js-errors-first',
  title: { en: 'When a red message appears', hi: 'Jab laal message aaye' },
  blocks: [
    { en: `Errors are normal. Professional developers see them many times a day. A red message is not a punishment, it is a **hint**: it tells you what the computer did not understand, and in which line.

The three you will meet first:

| Message | What it means |
|---|---|
| \`ReferenceError: x is not defined\` | A name is used that does not exist: a spelling mistake, or forgotten quotes |
| \`SyntaxError: …\` | The grammar is wrong: a bracket or a quote is missing. **Nothing** of the program runs |
| \`TypeError: … is not a function\` | You call something that cannot be called, for example \`console.lag()\` |

Read the first message first. Often the others are only its consequences.`, hi: `Errors normal hain. Professional developers din mein kai baar dekhte hain. Laal message saza nahi, **hint** hai: batata hai computer kya nahi samjha, aur kaunsi line mein.

Pehle ye teen milenge:

| Message | Matlab |
|---|---|
| \`ReferenceError: x is not defined\` | Aisa naam use hua jo hai hi nahi: spelling galat, ya quotes bhool gaye |
| \`SyntaxError: …\` | Grammar galat: bracket ya quote nahi hai. Program ka **kuch bhi** nahi chalta |
| \`TypeError: … is not a function\` | Aisi cheez ko call kiya jo call nahi hoti, jaise \`console.lag()\` |

Pehla message pehle padho. Aksar baaki sirf uske nateeje hote hain.` },
    { title: { en: 'Run it and read the message', hi: 'Chalao aur message padho' }, code: `console.log('Before');
console.log(hello); // ReferenceError
console.log('After');` },
    { how: { en: '`Before` is printed. Then `hello` without quotes is taken for a name, nothing has that name, and the program **stops**. `After` never comes.', hi: '`Before` print hota hai. Phir bina quotes ka `hello` naam samjha jaata hai, us naam ka kuch nahi, aur program **ruk** jaata hai. `After` kabhi nahi aata.' } },
    { exercise: { task: { en: `Repair the program: a bracket is missing at the end. It should print \`Bill: 480\`.

Output:

\`\`\`
Bill: 480
\`\`\``, hi: `Program theek karo: ant mein bracket nahi hai. \`Bill: 480\` print hona chahiye.

Output:

\`\`\`
Bill: 480
\`\`\`` }, starter: `console.log('Bill:', 400 + 80;`, solution: `console.log('Bill:', 400 + 80);`, expect: 'Bill: 480' } },
    { exercise: { task: { en: `Repair the program: the text is not closed. It should print \`Ticket booked\`.

Output:

\`\`\`
Ticket booked
\`\`\``, hi: `Program theek karo: text band nahi hua. \`Ticket booked\` print hona chahiye.

Output:

\`\`\`
Ticket booked
\`\`\`` }, starter: `console.log('Ticket booked);`, solution: `console.log('Ticket booked');`, expect: 'Ticket booked' } },
    { exercise: { task: { en: `Two mistakes hide here. The program should print \`Start\` and \`Finish\`.

Output:

\`\`\`
Start
Finish
\`\`\``, hi: `Yahan do galtiyan chhupi hain. Program \`Start\` aur \`Finish\` print kare.

Output:

\`\`\`
Start
Finish
\`\`\`` }, starter: `console.lag('Start');
console.log(Finish);`, solution: `console.log('Start');
console.log('Finish');`, expect: `Start
Finish` } },
    { exercise: { task: { en: `One quote is single, the other one double. That does not fit together. Print \`Seat 14B\`.

Output:

\`\`\`
Seat 14B
\`\`\``, hi: `Ek quote single hai, doosra double. Ye saath nahi chalta. \`Seat 14B\` print karo.

Output:

\`\`\`
Seat 14B
\`\`\`` }, starter: `console.log("Seat 14B');`, solution: `console.log('Seat 14B');`, expect: 'Seat 14B' } },
    { quiz: [{ q: { en: 'The program has a `SyntaxError` in line 10. How many lines run before it stops?', hi: 'Program ki line 10 mein `SyntaxError` hai. Rukne se pehle kitni lines chalti hain?' }, options: [{ en: 'None', hi: 'Ek bhi nahi' }, { en: 'The first nine', hi: 'Pehli nau' }, { en: 'All except line 10', hi: 'Line 10 chhodkar sab' }], answer: 0, why: { en: 'The computer reads the whole program first. If the grammar is broken, nothing starts.', hi: 'Computer pehle poora program padhta hai. Grammar tooti ho toh kuch shuru nahi hota.' } }, { q: { en: '`ReferenceError: totl is not defined`. What is the most likely reason?', hi: '`ReferenceError: totl is not defined`. Sabse sambhav wajah?' }, options: [{ en: '`total` is spelled wrong somewhere', hi: 'Kahin `total` ki spelling galat hai' }, { en: 'The internet is slow', hi: 'Internet slow hai' }, { en: 'A number is too big', hi: 'Number bahut bada hai' }], answer: 0, why: { en: 'The message names the word that nobody knows. Search it in your code.', hi: 'Message wahi shabd batata hai jo koi nahi jaanta. Use apne code mein dhoondho.' } }, { q: { en: 'Several red messages appear. Which one do you read first?', hi: 'Kai laal messages aaye. Pehle kaunsa padhoge?' }, options: [{ en: 'The first one', hi: 'Pehla' }, { en: 'The last one', hi: 'Aakhri' }, { en: 'The longest one', hi: 'Sabse lamba' }], answer: 0, why: { en: 'Later messages are often only consequences of the first.', hi: 'Baad ke messages aksar pehle ke nateeje hote hain.' } }] },
  ],
};
