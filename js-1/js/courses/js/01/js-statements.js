export default {
  id: 'js-statements',
  title: { en: 'Statements, semicolons, spaces and comments', hi: 'Statements, semicolon, space aur comments' },
  blocks: [
    { en: `One order is called a **statement**. Most people end it with a semicolon \`;\` and write one statement in each line.

JavaScript does not care about extra spaces and empty lines **between** words. You use them so that humans can read the program. But it cares about two things very much:

- **big and small letters**: \`console\` is right, \`Console\` does not exist
- **spelling**: \`console.lag\` is not \`console.log\`

A **comment** is a note for humans. The computer jumps over it. \`//\` makes the rest of the line a comment, \`/* … */\` can go over several lines.`, hi: `Ek order ko **statement** kehte hain. Zyada log ant mein semicolon \`;\` lagate hain aur har line mein ek statement likhte hain.

Shabdon ke **beech** extra space aur khaali lines se JavaScript ko fark nahi padta. Ye insaanon ke padhne ke liye hain. Par do cheezon se bahut fark padta hai:

- **bade aur chhote akshar**: \`console\` sahi, \`Console\` hota hi nahi
- **spelling**: \`console.lag\` aur \`console.log\` alag hain

**Comment** insaanon ke liye note hai. Computer use chhod deta hai. \`//\` baaki line ko comment banata hai, \`/* … */\` kai lines tak ja sakta hai.` },
    { title: { en: 'Notes in the program', hi: 'Program mein notes' }, code: `// This program greets a visitor
console.log('Welcome'); // this comes first

/* These lines are only a note.
   Nobody executes them. */
console.log('Your table is ready');` },
    { how: { en: 'Four lines are comments or parts of comments. Only the two `console.log` lines do something.', hi: 'Chaar lines comment hain ya comment ka hissa. Sirf do `console.log` lines kuch karti hain.' } },
    { tip: { en: 'A good comment says **why** something is done. "Adds 1" next to `+ 1` helps nobody. "The first day counts too" does.', hi: 'Accha comment **kyun** batata hai. `+ 1` ke paas "1 jodta hai" bekaar hai. "Pehla din bhi ginte hain" kaam ka hai.' } },
    { exercise: { task: { en: `This program prints three lines. Switch off the middle one with \`//\`. Do not delete it.

Output:

\`\`\`
Tea: 15
Juice: 40
\`\`\``, hi: `Ye program teen lines print karta hai. Beech wali ko \`//\` se band karo. Delete mat karo.

Output:

\`\`\`
Tea: 15
Juice: 40
\`\`\`` }, starter: `console.log('Tea: 15');
console.log('Coffee: 25');
console.log('Juice: 40');`, solution: `console.log('Tea: 15');
// console.log('Coffee: 25');
console.log('Juice: 40');`, expect: `Tea: 15
Juice: 40` } },
    { exercise: { task: { en: 'Both lines have a mistake in big and small letters. Repair them so that `Open` and `Closed` appear.', hi: 'Dono lines mein bade-chhote akshar ki galti hai. Theek karo taaki `Open` aur `Closed` dikhe.' }, starter: `Console.log('Open');
console.Log('Closed');`, solution: `console.log('Open');
console.log('Closed');`, test: `return jsx({"do":[],"src":[["/console\\\\.log\\\\(\\\\s*['\\"\`]Open['\\"\`]\\\\s*\\\\)[\\\\s\\\\S]*console\\\\.log\\\\(\\\\s*['\\"\`]Closed['\\"\`]\\\\s*\\\\)/","Two lines are needed: console.log('Open') and console.log('Closed')","Do lines chahiye: console.log('Open') aur console.log('Closed')"]]},[]);` } },
    { exercise: { task: { en: `Somebody put a comment around too much: \`Bus 21\` and \`Bus 34\` should be printed, \`Bus 28\` not. Move the signs of the comment.

Output:

\`\`\`
Bus 21
Bus 34
\`\`\``, hi: `Kisi ne zyada lines comment kar di: \`Bus 21\` aur \`Bus 34\` print hon, \`Bus 28\` nahi. Comment ke sign sahi jagah rakho.

Output:

\`\`\`
Bus 21
Bus 34
\`\`\`` }, starter: `/* console.log('Bus 21');
console.log('Bus 28');
console.log('Bus 34'); */`, solution: `console.log('Bus 21');
/* console.log('Bus 28'); */
console.log('Bus 34');`, expect: `Bus 21
Bus 34` } },
    { exercise: { task: { en: 'Everything stands in one line here. Give each statement its own line. (The output stays the same, but now you can read it.)', hi: 'Yahan sab ek line mein hai. Har statement ko apni line do. (Output same rahega, par ab padh sakte ho.)' }, starter: `console.log('Rice'); console.log('Dal'); console.log('Curd');`, solution: `console.log('Rice');
console.log('Dal');
console.log('Curd');`, test: 'return jsx({"do":[["out",""]],"src":[["/;\\\\s*\\\\n\\\\s*console[\\\\s\\\\S]*;?\\\\s*\\\\n\\\\s*console/","Each console.log should stand in a line of its own","Har console.log apni line mein ho"]]},["\\"Rice\\\\nDal\\\\nCurd\\""]);' } },
    { quiz: [{ q: { en: 'Which line prints something?', hi: 'Kaunsi line kuch print karti hai?' }, options: [`\`// console.log('A');\``, `\`/* console.log('B'); */\``, `\`console.log('C'); // console.log('D');\``], answer: 2, why: { en: 'In the third line only `D` is in the comment. `C` stands before it and is printed.', hi: 'Teesri line mein sirf `D` comment mein hai. `C` uske pehle hai aur print hota hai.' } }, { q: { en: `What is wrong with \`Console.log('Hi')\`?`, hi: `\`Console.log('Hi')\` mein kya galat hai?` }, options: [{ en: 'The big C', hi: 'Bada C' }, { en: 'The missing semicolon', hi: 'Semicolon nahi hai' }, { en: 'The single quotes', hi: 'Single quotes' }], answer: 0, why: { en: 'The name is `console` with a small c. A missing semicolon is no error here, and single quotes are fine.', hi: 'Naam `console` hai, chhote c se. Semicolon na hona yahan error nahi, aur single quotes theek hain.' } }, { q: { en: 'What is a comment good for?', hi: 'Comment kis kaam ka hai?' }, options: [{ en: 'It makes the program faster', hi: 'Program tez hota hai' }, { en: 'It explains the code to people, or switches a line off for a while', hi: 'Logon ko code samjhata hai, ya line ko thodi der band karta hai' }, { en: 'Visitors of the page see it as a hint', hi: 'Page ke visitors ko hint dikhta hai' }], answer: 1, why: { en: `The computer jumps over it. Visitors don't see it on the page, but they can read it in the source code: never write passwords into comments.`, hi: 'Computer chhod deta hai. Visitors ko page par nahi dikhta, par source code mein padh sakte hain: comments mein password kabhi mat likho.' } }] },
  ],
};
