export default {
  id: 'js-console-more',
  title: { en: 'The console can do more', hi: 'Console aur bhi bahut kuch karta hai' },
  blocks: [
    { en: `\`console.log\` has brothers and sisters. In the browser you open the console with **F12** (or right click → Inspect → Console).

| Call | For |
|---|---|
| \`console.warn('…')\` | a yellow warning |
| \`console.error('…')\` | a red error message (the program goes on) |
| \`console.table(list)\` | a list as a table |
| \`console.group('Name')\` … \`console.groupEnd()\` | messages that belong together, moved to the right |
| \`console.count('clicks')\` | counts how often this line was reached |
| \`console.time('a')\` … \`console.timeEnd('a')\` | measures how long something takes |
| \`console.assert(test, '…')\` | says something only when the test is **false** |`, hi: `\`console.log\` ke bhai-behen bhi hain. Browser mein **F12** se console khulta hai (ya right click → Inspect → Console).

| Call | Kis liye |
|---|---|
| \`console.warn('…')\` | peeli warning |
| \`console.error('…')\` | laal error message (program chalta rehta hai) |
| \`console.table(list)\` | list table ki tarah |
| \`console.group('Name')\` … \`console.groupEnd()\` | saath ke messages, thoda right mein |
| \`console.count('clicks')\` | ye line kitni baar aayi, ginta hai |
| \`console.time('a')\` … \`console.timeEnd('a')\` | kitna time laga, naapta hai |
| \`console.assert(test, '…')\` | sirf tab bolta hai jab test **false** ho |` },
    { title: { en: 'Messages with order', hi: 'Tareeke se messages' }, code: `console.group('Order 501');
console.log('2 x Samosa');
console.log('1 x Lassi');
console.groupEnd();

console.count('order');
console.count('order');
console.warn('Only 3 plates left');
console.assert(2 + 2 === 4, 'This is never shown');
console.assert(2 + 2 === 5, 'Something is wrong with maths');` },
    { how: { en: '`group` moves everything until `groupEnd` a little to the right. `count` counts for each label. The first `assert` is true and stays silent, the second one speaks.', hi: '`group` `groupEnd` tak sab thoda right mein karta hai. `count` har label ke liye ginta hai. Pehla `assert` true hai, chup rehta hai; doosra bolta hai.' } },
    { exercise: { task: { en: `Print a group with the title \`Trip\` and the two lines \`Train 7:15\` and \`Hotel Lotus\` in it, then close it and print \`Done\` outside.

Output:

\`\`\`
Trip
  Train 7:15
  Hotel Lotus
Done
\`\`\``, hi: `\`Trip\` title ka group print karo, usme do lines \`Train 7:15\` aur \`Hotel Lotus\`, phir band karo aur bahar \`Done\` print karo.

Output:

\`\`\`
Trip
  Train 7:15
  Hotel Lotus
Done
\`\`\`` }, starter: '', solution: `console.group('Trip');
console.log('Train 7:15');
console.log('Hotel Lotus');
console.groupEnd();
console.log('Done');`, expect: `Trip
  Train 7:15
  Hotel Lotus
Done` } },
    { exercise: { task: { en: `Use \`console.count\` with the label \`visit\` three times.

Output:

\`\`\`
visit: 1
visit: 2
visit: 3
\`\`\``, hi: `\`console.count\` ko label \`visit\` ke saath teen baar use karo.

Output:

\`\`\`
visit: 1
visit: 2
visit: 3
\`\`\`` }, starter: '', solution: `console.count('visit');
console.count('visit');
console.count('visit');`, expect: `visit: 1
visit: 2
visit: 3` } },
    { quiz: [{ q: { en: `What happens at \`console.error('No stock')\`?`, hi: `\`console.error('No stock')\` par kya hota hai?` }, options: [{ en: 'The program stops', hi: 'Program ruk jaata hai' }, { en: 'A red message appears, the program goes on', hi: 'Laal message aata hai, program chalta rehta hai' }, { en: 'The visitor sees a box', hi: 'Visitor ko box dikhta hai' }], answer: 1, why: { en: 'It only looks like an error. To stop the program you use `throw` (a later lesson).', hi: 'Ye sirf error jaisa dikhta hai. Program rokne ke liye `throw` hota hai (aage ka lesson).' } }, { q: { en: 'Which one do you take to see how often a line was reached?', hi: 'Line kitni baar aayi, ye dekhne ke liye kya loge?' }, options: ['`console.table`', '`console.count`', '`console.time`'], answer: 1, why: { en: '`count` remembers the number for you.', hi: '`count` number yaad rakhta hai.' } }] },
  ],
};
