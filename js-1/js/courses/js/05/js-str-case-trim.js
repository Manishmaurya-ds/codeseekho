export default {
  id: 'js-str-case-trim',
  title: { en: 'Big, small, and spaces at the edges', hi: 'Bade, chhote, aur kinare ke spaces' },
  blocks: [
    { en: `Text from people is never clean: \`'  ASHA@Mail.com '\`. Before you compare or store it, tidy it up: cut spaces at the edges, write everything small.

\`trim()\` removes spaces, tabs and line breaks at both ends, but none inside.`, hi: `Logon ka likha text kabhi saaf nahi hota: \`'  ASHA@Mail.com '\`. Compare ya store karne se pehle saaf karo: kinare ke spaces kaato, sab chhota likho.

\`trim()\` dono siron ke spaces, tabs aur line breaks hataata hai, andar ke nahi.` },
    { en: `| You write | What it does |
|---|---|
| \`t.toLowerCase()\` | all letters small |
| \`t.toUpperCase()\` | all letters big |
| \`t.trim()\` | cuts the spaces at both ends |
| \`t.trimStart()\` | only at the beginning |
| \`t.trimEnd()\` | only at the end |
| \`t.toLocaleUpperCase('tr')\` | big letters with the rules of a language |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`t.toLowerCase()\` | saare akshar chhote |
| \`t.toUpperCase()\` | saare akshar bade |
| \`t.trim()\` | dono siron ke spaces kaate |
| \`t.trimStart()\` | sirf shuru ke |
| \`t.trimEnd()\` | sirf ant ke |
| \`t.toLocaleUpperCase('tr')\` | ek language ke niyam se bade akshar |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const t = '  Good Tea ';

console.log('Good Tea'.toLowerCase());
console.log('Good Tea'.toUpperCase());
console.log('[' + t.trim() + ']');
console.log('[' + t.trimStart() + ']');
console.log('[' + t.trimEnd() + ']');
console.log('istanbul'.toLocaleUpperCase('tr'));
console.log('istanbul'.toUpperCase());` },
    { quiz: [{ q: { en: 'Which one do you need? All letters big.', hi: 'Kaunsa chahiye? Saare akshar bade.' }, options: ['`t.trimEnd()`', '`t.toUpperCase()`', '`t.trim()`', '`t.trimStart()`'], answer: 1, why: { en: '`t.toUpperCase()`: all letters big.', hi: '`t.toUpperCase()`: saare akshar bade.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const t = '  Good Tea ';
console.log('[' + t.trim() + ']');`, out: true, answer: '[Good Tea]', why: { en: '`t.trim()`: cuts the spaces at both ends.', hi: '`t.trim()`: dono siron ke spaces kaate.' } }] },
    { exercise: { task: { en: `Write the function \`cleanMail\`. It cleans a typed e-mail: no spaces at the edges, all small.

- \`cleanMail('  ASHA@Mail.com ')\` → \`"asha@mail.com"\`
- \`cleanMail('a@b.in')\` → \`"a@b.in"\``, hi: `Function \`cleanMail\` likho. Likha hua e-mail saaf kare: kinare spaces nahi, sab chhota.

- \`cleanMail('  ASHA@Mail.com ')\` → \`"asha@mail.com"\`
- \`cleanMail('a@b.in')\` → \`"a@b.in"\`` }, starter: `function cleanMail(mail) {
  
}`, solution: `function cleanMail(mail) {
  return mail.trim().toLowerCase();
}`, test: `return jsx({"f":"cleanMail","args":["'  ASHA@Mail.com '","'a@b.in'","' X@Y.Z'"]},["\\"asha@mail.com\\"","\\"a@b.in\\"","\\"x@y.z\\""]);` } },
    { exercise: { task: { en: `Write the function \`capitalize\`. First letter big, all others small. An empty text stays empty.

- \`capitalize('vARANASI')\` → \`"Varanasi"\`
- \`capitalize('a')\` → \`"A"\``, hi: `Function \`capitalize\` likho. Pehla akshar bada, baaki chhote. Khaali text khaali rahe.

- \`capitalize('vARANASI')\` → \`"Varanasi"\`
- \`capitalize('a')\` → \`"A"\`` }, starter: `function capitalize(word) {
  
}`, solution: `function capitalize(word) {
  return word ? word[0].toUpperCase() + word.slice(1).toLowerCase() : '';
}`, test: `return jsx({"f":"capitalize","args":["'vARANASI'","'a'","''"]},["\\"Varanasi\\"","\\"A\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`sameWord\`. It says whether two texts are equal, ignoring big and small letters and spaces at the edges.

- \`sameWord(' Yes', 'yes ')\` → \`true\`
- \`sameWord('yes', 'no')\` → \`false\``, hi: `Function \`sameWord\` likho. Kya do texts barabar hain, bade-chhote akshar aur kinare spaces chhodkar?

- \`sameWord(' Yes', 'yes ')\` → \`true\`
- \`sameWord('yes', 'no')\` → \`false\`` }, starter: `function sameWord(a, b) {
  
}`, solution: `function sameWord(a, b) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}`, test: `return jsx({"f":"sameWord","args":["' Yes', 'yes '","'yes', 'no'","'A B', 'a b'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`titleCase\`. Each word begins with a big letter, the rest small.

- \`titleCase('the taj mahal')\` → \`"The Taj Mahal"\`
- \`titleCase('NEW DELHI')\` → \`"New Delhi"\``, hi: `Function \`titleCase\` likho. Har word bade akshar se, baaki chhote.

- \`titleCase('the taj mahal')\` → \`"The Taj Mahal"\`
- \`titleCase('NEW DELHI')\` → \`"New Delhi"\`` }, starter: `function titleCase(text) {
  
}`, solution: `function titleCase(text) {
  return text
    .split(' ')
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}`, test: `return jsx({"f":"titleCase","args":["'the taj mahal'","'NEW DELHI'","'x'"]},["\\"The Taj Mahal\\"","\\"New Delhi\\"","\\"X\\""]);` } },
    { exercise: { task: { en: `Write the function \`swapCase\`. Big letters become small and small ones big.

- \`swapCase('Hello World')\` → \`"hELLO wORLD"\`
- \`swapCase('abC')\` → \`"ABc"\``, hi: `Function \`swapCase\` likho. Bade akshar chhote, chhote bade.

- \`swapCase('Hello World')\` → \`"hELLO wORLD"\`
- \`swapCase('abC')\` → \`"ABc"\`` }, starter: `function swapCase(text) {
  
}`, solution: `function swapCase(text) {
  let result = '';
  for (const c of text)
    result += c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase();
  return result;
}`, test: `return jsx({"f":"swapCase","args":["'Hello World'","'abC'","'12a'"]},["\\"hELLO wORLD\\"","\\"ABc\\"","\\"12A\\""]);` } },
    { exercise: { task: { en: `Write the function \`isShouting\`. It says whether a text is written in capital letters only (and has at least one letter).

- \`isShouting('HELP ME!')\` → \`true\`
- \`isShouting('Help')\` → \`false\``, hi: `Function \`isShouting\` likho. Kya text sirf bade aksharon mein hai (aur kam se kam ek akshar)?

- \`isShouting('HELP ME!')\` → \`true\`
- \`isShouting('Help')\` → \`false\`` }, starter: `function isShouting(text) {
  
}`, solution: `function isShouting(text) {
  return text === text.toUpperCase() && text !== text.toLowerCase();
}`, test: `return jsx({"f":"isShouting","args":["'HELP ME!'","'Help'","'123'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`countSpacesCut\`. How many signs does \`trim\` cut off?

- \`countSpacesCut('  a ')\` → \`3\`
- \`countSpacesCut('abc')\` → \`0\``, hi: `Function \`countSpacesCut\` likho. \`trim\` kitne signs kaatta hai?

- \`countSpacesCut('  a ')\` → \`3\`
- \`countSpacesCut('abc')\` → \`0\`` }, starter: `function countSpacesCut(text) {
  
}`, solution: `function countSpacesCut(text) {
  return text.length - text.trim().length;
}`, test: `return jsx({"f":"countSpacesCut","args":["'  a '","'abc'","'   '"]},["3","0","3"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`tidyName\`: gives the name without spaces at the edges and in capital letters.

- \`tidyName(' asha ')\` → \`"ASHA"\`
- \`tidyName('Dev')\` → \`"DEV"\``, hi: `**Galti dhoondho.** \`tidyName\`: naam bina kinare spaces ke aur bade aksharon mein.

- \`tidyName(' asha ')\` → \`"ASHA"\`
- \`tidyName('Dev')\` → \`"DEV"\`` }, starter: `function tidyName(name) {
  name.trim();
  return name.toUpperCase();
}`, solution: `function tidyName(name) {
  name = name.trim();
  return name.toUpperCase();
}`, test: `return jsx({"f":"tidyName","args":["' asha '","'Dev'"]},["\\"ASHA\\"","\\"DEV\\""]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`isYes\`: is true for yes, Yes, YES …

- \`isYes('YES')\` → \`true\`
- \`isYes('yes')\` → \`true\``, hi: `**Galti dhoondho.** \`isYes\`: yes, Yes, YES … ke liye true.

- \`isYes('YES')\` → \`true\`
- \`isYes('yes')\` → \`true\`` }, starter: `function isYes(answer) {
  return answer.toLowerCase() === 'Yes';
}`, solution: `function isYes(answer) {
  return answer.toLowerCase() === 'yes';
}`, test: `return jsx({"f":"isYes","args":["'YES'","'yes'","'no'"]},["true","true","false"]);` } },
  ],
};
