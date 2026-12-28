export default {
  id: 'js-str-search',
  title: { en: 'Search in a text', hi: 'Text mein dhoondhna' },
  blocks: [
    { en: `Three questions can be answered with yes or no: is it in there, does it begin with it, does it end with it? And one gives the position: \`indexOf\`. If nothing is found, \`indexOf\` gives **-1**, because 0 is a real position. So never write \`if (text.indexOf('x'))\`.`, hi: `Teen sawaal haan-na mein: andar hai kya, isse shuru hota hai kya, isse khatam hota hai kya? Aur ek position deta hai: \`indexOf\`. Kuch na mile toh \`indexOf\` **-1** deta hai, kyunki 0 asli position hai. Isliye kabhi \`if (text.indexOf('x'))\` mat likho.` },
    { en: `| You write | What it does |
|---|---|
| \`s.includes('ain')\` | is it somewhere in there? |
| \`s.startsWith('The')\` | does it begin with it? (second value: from which position) |
| \`s.endsWith('ain')\` | does it end with it? |
| \`s.indexOf('ain')\` | the first position, or -1 |
| \`s.lastIndexOf('ain')\` | the last position, or -1 |
| \`s.search(/in/)\` | the first position for a pattern (RegExp) |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`s.includes('ain')\` | kahin andar hai? |
| \`s.startsWith('The')\` | isse shuru hota hai? (doosri value: kis position se) |
| \`s.endsWith('ain')\` | isse khatam hota hai? |
| \`s.indexOf('ain')\` | pehli position, ya -1 |
| \`s.lastIndexOf('ain')\` | aakhri position, ya -1 |
| \`s.search(/in/)\` | pattern (RegExp) ki pehli position |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const s = 'The rain in Spain';

console.log(s.includes('ain'));
console.log(s.includes('Ain'));
console.log(s.startsWith('The'));
console.log(s.startsWith('rain', 4));
console.log(s.endsWith('Spain'));
console.log('photo.png'.endsWith('.jpg'));
console.log(s.indexOf('ain'));
console.log(s.indexOf('ain', 7));
console.log(s.indexOf('xyz'));
console.log(s.lastIndexOf('ain'));
console.log(s.search(/\\s/));
console.log(s.search(/\\d/));` },
    { quiz: [{ q: { en: 'Which one do you need? The last position, or -1.', hi: 'Kaunsa chahiye? Aakhri position, ya -1.' }, options: [`\`s.startsWith('The')\``, `\`s.lastIndexOf('ain')\``, '`s.search(/in/)`', `\`s.includes('ain')\``], answer: 1, why: { en: `\`s.lastIndexOf('ain')\`: the last position, or -1.`, hi: `\`s.lastIndexOf('ain')\`: aakhri position, ya -1.` } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const s = 'The rain in Spain';
console.log(s.startsWith('The'));`, out: true, answer: 'true', why: { en: `\`s.startsWith('The')\`: does it begin with it? (second value: from which position).`, hi: `\`s.startsWith('The')\`: isse shuru hota hai? (doosri value: kis position se).` } }] },
    { exercise: { task: { en: `Write the function \`isImage\`. It says whether a file name ends with \`.png\` or \`.jpg\` (big letters are allowed too).

- \`isImage('cat.PNG')\` → \`true\`
- \`isImage('a.jpg')\` → \`true\``, hi: `Function \`isImage\` likho. Kya file name \`.png\` ya \`.jpg\` se khatam hota hai (bade akshar bhi)?

- \`isImage('cat.PNG')\` → \`true\`
- \`isImage('a.jpg')\` → \`true\`` }, starter: `function isImage(name) {
  
}`, solution: `function isImage(name) {
  const n = name.toLowerCase();
  return n.endsWith('.png') || n.endsWith('.jpg');
}`, test: `return jsx({"f":"isImage","args":["'cat.PNG'","'a.jpg'","'png.txt'"]},["true","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`hasWord\`. It says whether \`word\` is in the text, no matter whether big or small.

- \`hasWord('I love Chai', 'chai')\` → \`true\`
- \`hasWord('coffee', 'tea')\` → \`false\``, hi: `Function \`hasWord\` likho. Kya text mein \`word\` hai, bada-chhota koi baat nahi?

- \`hasWord('I love Chai', 'chai')\` → \`true\`
- \`hasWord('coffee', 'tea')\` → \`false\`` }, starter: `function hasWord(text, word) {
  
}`, solution: `function hasWord(text, word) {
  return text.toLowerCase().includes(word.toLowerCase());
}`, test: `return jsx({"f":"hasWord","args":["'I love Chai', 'chai'","'coffee', 'tea'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`isSecure\`. It says whether an address begins with \`https://\`.

- \`isSecure('https://a.in')\` → \`true\`
- \`isSecure('http://a.in')\` → \`false\``, hi: `Function \`isSecure\` likho. Kya address \`https://\` se shuru hota hai?

- \`isSecure('https://a.in')\` → \`true\`
- \`isSecure('http://a.in')\` → \`false\`` }, starter: `function isSecure(url) {
  
}`, solution: `function isSecure(url) {
  return url.startsWith('https://');
}`, test: `return jsx({"f":"isSecure","args":["'https://a.in'","'http://a.in'","'a https://'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`beforeAt\`. It gives the part of an e-mail before the \`@\`, or an empty text when there is none.

- \`beforeAt('asha@mail.in')\` → \`"asha"\`
- \`beforeAt('nothing')\` → \`""\``, hi: `Function \`beforeAt\` likho. E-mail ka \`@\` se pehle ka hissa, na ho toh khaali text.

- \`beforeAt('asha@mail.in')\` → \`"asha"\`
- \`beforeAt('nothing')\` → \`""\`` }, starter: `function beforeAt(mail) {
  
}`, solution: `function beforeAt(mail) {
  const i = mail.indexOf('@');
  return i === -1 ? '' : mail.slice(0, i);
}`, test: `return jsx({"f":"beforeAt","args":["'asha@mail.in'","'nothing'","'@x'"]},["\\"asha\\"","\\"\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`countOf\`. How often is \`part\` in the text? They don't overlap. Use \`indexOf\` with a start position, or \`split\`.

- \`countOf('banana', 'an')\` → \`2\`
- \`countOf('aaaa', 'aa')\` → \`2\``, hi: `Function \`countOf\` likho. Text mein \`part\` kitni baar? Overlap nahi. \`indexOf\` start position ke saath, ya \`split\`.

- \`countOf('banana', 'an')\` → \`2\`
- \`countOf('aaaa', 'aa')\` → \`2\`` }, starter: `function countOf(text, part) {
  
}`, solution: `function countOf(text, part) {
  return text.split(part).length - 1;
}`, test: `return jsx({"f":"countOf","args":["'banana', 'an'","'aaaa', 'aa'","'x', 'y'"]},["2","2","0"]);` } },
    { exercise: { task: { en: `Write the function \`fileEnding\`. It gives the ending without the point: \`'photo.old.png'\` gives \`'png'\`. No point: empty text.

- \`fileEnding('photo.old.png')\` → \`"png"\`
- \`fileEnding('readme')\` → \`""\``, hi: `Function \`fileEnding\` likho. Ending bina point: \`'photo.old.png'\` se \`'png'\`. Point nahi: khaali text.

- \`fileEnding('photo.old.png')\` → \`"png"\`
- \`fileEnding('readme')\` → \`""\`` }, starter: `function fileEnding(name) {
  
}`, solution: `function fileEnding(name) {
  const i = name.lastIndexOf('.');
  return i === -1 ? '' : name.slice(i + 1);
}`, test: `return jsx({"f":"fileEnding","args":["'photo.old.png'","'readme'","'a.b'"]},["\\"png\\"","\\"\\"","\\"b\\""]);` } },
    { exercise: { task: { en: `Write the function \`allPositions\`. It gives a list of all positions of a sign.

- \`allPositions('banana', 'a')\` → \`[1, 3, 5]\`
- \`allPositions('xyz', 'a')\` → \`[]\``, hi: `Function \`allPositions\` likho. Ek sign ki saari positions list mein.

- \`allPositions('banana', 'a')\` → \`[1, 3, 5]\`
- \`allPositions('xyz', 'a')\` → \`[]\`` }, starter: `function allPositions(text, sign) {
  
}`, solution: `function allPositions(text, sign) {
  const list = [];
  let i = text.indexOf(sign);
  while (i !== -1) {
    list.push(i);
    i = text.indexOf(sign, i + 1);
  }
  return list;
}`, test: `return jsx({"f":"allPositions","args":["'banana', 'a'","'xyz', 'a'"]},["[1, 3, 5]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`isComment\`. A line of code is a comment when it begins with \`//\`, spaces before it are allowed.

- \`isComment('  // hi')\` → \`true\`
- \`isComment('x = 1 // y')\` → \`false\``, hi: `Function \`isComment\` likho. Code ki line comment hai jab \`//\` se shuru ho, pehle spaces allowed.

- \`isComment('  // hi')\` → \`true\`
- \`isComment('x = 1 // y')\` → \`false\`` }, starter: `function isComment(line) {
  
}`, solution: `function isComment(line) {
  return line.trimStart().startsWith('//');
}`, test: `return jsx({"f":"isComment","args":["'  // hi'","'x = 1 // y'","'//'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`hasA\`: says whether the text contains an \`a\`.

- \`hasA('apple')\` → \`true\`
- \`hasA('kiwi')\` → \`false\``, hi: `**Galti dhoondho.** \`hasA\`: kya text mein \`a\` hai.

- \`hasA('apple')\` → \`true\`
- \`hasA('kiwi')\` → \`false\`` }, starter: `function hasA(text) {
  return text.indexOf('a') > 0;
}`, solution: `function hasA(text) {
  return text.indexOf('a') !== -1;
}`, test: `return jsx({"f":"hasA","args":["'apple'","'kiwi'","'bean'"]},["true","false","true"]);` } },
    { quiz: [{ q: { en: `What does \`'hello'.indexOf('z')\` give?`, hi: `\`'hello'.indexOf('z')\` kya deta hai?` }, options: ['0', '-1', 'undefined'], answer: 1, why: { en: '-1 means "not found". 0 would mean "right at the beginning".', hi: '-1 matlab "nahi mila". 0 matlab "bilkul shuru mein".' } }] },
  ],
};
