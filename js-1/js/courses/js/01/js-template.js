export default {
  id: 'js-template',
  title: { en: 'Text with gaps: ${ }', hi: 'Khaali jagah wala text: ${ }' },
  blocks: [
    { en: `Joining with \`+\` gets ugly quickly. The modern way is the **template string**: backticks \`\` \` \`\` instead of quotes, and \`\${ … }\` where a value should go. Inside of the braces you may also calculate.

You find the backtick on most keyboards left of the 1, on phones under the symbols.`, hi: `\`+\` se jodna jaldi ganda ho jaata hai. Naya tareeka **template string** hai: quotes ki jagah backtick \`\` \` \`\`, aur jahan value chahiye wahan \`\${ … }\`. Braces ke andar hisaab bhi kar sakte ho.

Backtick zyada keyboards par 1 ke left mein, phone par symbols mein milta hai.` },
    { title: { en: 'A receipt with gaps', hi: 'Khaali jagah wali receipt' }, code: `const item = 'Notebook';
const price = 60;
const count = 3;

console.log(item + ': ' + count + ' x ' + price + ' = ' + count * price);
console.log(\`\${item}: \${count} x \${price} = \${count * price}\`);

console.log(\`First line
Second line\`);` },
    { how: { en: 'Both lines in the middle print the same, but the second one looks like the result. A template may also go over several lines: the line break is part of the text.', hi: 'Beech ki dono lines same print karti hain, par doosri result jaisi dikhti hai. Template kai lines mein bhi ja sakta hai: line break text ka hissa hai.' } },
    { exercise: { task: { en: `Use a template string to print \`Hello Kabir, you are 12 years old.\` from the two variables.

Output:

\`\`\`
Hello Kabir, you are 12 years old.
\`\`\``, hi: `Template string se dono variables ka use karke \`Hello Kabir, you are 12 years old.\` print karo.

Output:

\`\`\`
Hello Kabir, you are 12 years old.
\`\`\`` }, starter: `const name = 'Kabir';
const age = 12;`, solution: `const name = 'Kabir';
const age = 12;
console.log(\`Hello \${name}, you are \${age} years old.\`);`, expect: 'Hello Kabir, you are 12 years old.' } },
    { exercise: { task: { en: `Print \`Next year: 2027\`. Calculate inside of the \`\${ }\`.

Output:

\`\`\`
Next year: 2027
\`\`\``, hi: `\`Next year: 2027\` print karo. Hisaab \`\${ }\` ke andar ho.

Output:

\`\`\`
Next year: 2027
\`\`\`` }, starter: 'const year = 2026;', solution: `const year = 2026;
console.log(\`Next year: \${year + 1}\`);`, expect: 'Next year: 2027' } },
    { exercise: { task: { en: `The gap is not filled, because the wrong quotes were used. Repair it: \`Room 12 is free\`

Output:

\`\`\`
Room 12 is free
\`\`\``, hi: `Jagah nahi bhari, kyunki galat quotes lage hain. Theek karo: \`Room 12 is free\`

Output:

\`\`\`
Room 12 is free
\`\`\`` }, starter: `const room = 12;
console.log('Room \${room} is free');`, solution: `const room = 12;
console.log(\`Room \${room} is free\`);`, expect: 'Room 12 is free' } },
    { exercise: { task: { en: 'Write this with **one** template string instead of `+`.', hi: 'Ise `+` ki jagah **ek** template string se likho.' }, starter: `const from = 'Pune';
const to = 'Goa';
const km = 445;
console.log(from + ' to ' + to + ': ' + km + ' km' /* use a template */);`, solution: `const from = 'Pune';
const to = 'Goa';
const km = 445;
console.log(\`\${from} to \${to}: \${km} km\`);`, test: 'return jsx({"do":[["out",""]],"src":[["/`/","Use backticks and ${ } instead of +","+ ki jagah backticks aur ${ } use karo"]]},["\\"Pune to Goa: 445 km\\""]);' } },
    { exercise: { task: { en: 'Make a variable `label` with three lines in **one** template string: `Asha Verma`, `12 Lake Road`, `Udaipur`.', hi: '`label` variable banao jisme **ek** template string mein teen lines hon: `Asha Verma`, `12 Lake Road`, `Udaipur`.' }, starter: '', solution: `const label = \`Asha Verma
12 Lake Road
Udaipur\`;`, test: 'return jsx({"do":[["x","label"]]},["\\"Asha Verma\\\\n12 Lake Road\\\\nUdaipur\\""]);' } },
    { quiz: [{ q: { en: 'Which signs belong around a template string?', hi: 'Template string ke aas-paas kaunse sign?' }, options: [`\`' '\``, '`" "`', '`` ` ` ``'], answer: 2, why: { en: 'Only between backticks does `${ }` work.', hi: '`${ }` sirf backticks ke beech kaam karta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const n = 4;
console.log(\`\${n} times \${n} is \${n * n}\`);`, out: true, answer: '4 times 4 is 16', why: { en: 'Inside of the braces it is calculated first.', hi: 'Braces ke andar pehle hisaab hota hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const n = 4;
console.log('\${n} apples');`, out: true, answer: '${n} apples', why: { en: 'Single quotes: nothing is filled in.', hi: 'Single quotes: kuch nahi bharta.' } }] },
  ],
};
