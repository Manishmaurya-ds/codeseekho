export default {
  id: 'js-re-first',
  title: { en: 'A pattern instead of a fixed word', hi: 'Fixed word ki jagah pattern' },
  blocks: [
    { en: `\`includes('cat')\` searches a fixed word. But how do you find "any 6 digits" or "something that looks like an e-mail"? With a **regular expression**: a pattern between two slashes: \`/\\d{6}/\`.

- \`/cat/.test(text)\`: is it in there? true or false
- \`text.match(/\\d+/)\`: the first hit (with details), or null
- \`text.match(/\\d+/g)\`: all hits as a list, or null
- \`text.replace(/\\s+/g, ' ')\`: replace
- **Flags** stand behind the second slash: \`i\` big/small doesn't matter, \`g\` all hits, not only the first.`, hi: `\`includes('cat')\` fixed word dhoondhta hai. Par "koi bhi 6 digits" ya "e-mail jaisa kuch" kaise? **Regular expression** se: do slash ke beech pattern: \`/\\d{6}/\`.

- \`/cat/.test(text)\`: andar hai? true ya false
- \`text.match(/\\d+/)\`: pehla hit (details ke saath), ya null
- \`text.match(/\\d+/g)\`: saare hits list mein, ya null
- \`text.replace(/\\s+/g, ' ')\`: badlo
- **Flags** doosre slash ke baad: \`i\` bada-chhota koi baat nahi, \`g\` saare hits, sirf pehla nahi.` },
    { title: { en: 'First patterns', hi: 'Pehle patterns' }, code: `const text = 'Order 501 from Pune, 3 items, pin 411001';
console.log(/pune/.test(text), /pune/i.test(text));
console.log(text.match(/\\d+/)[0]);
console.log(text.match(/\\d+/g));
console.log(text.match(/\\d{6}/)[0]);
console.log(text.replace(/\\d/g, '#'));
console.log('a,b;  c'.split(/[,;]\\s*/));` },
    { exercise: { task: { en: `Write the function \`hasDigit\`. Is there at least one digit in the text?

- \`hasDigit('room 5')\` → \`true\`
- \`hasDigit('room')\` → \`false\``, hi: `Function \`hasDigit\` likho. Text mein kam se kam ek digit?

- \`hasDigit('room 5')\` → \`true\`
- \`hasDigit('room')\` → \`false\`` }, starter: `function hasDigit(text) {
  
}`, solution: `function hasDigit(text) {
  return /\\d/.test(text);
}`, test: `return jsx({"f":"hasDigit","args":["'room 5'","'room'","''"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`allNumbers\`. All whole numbers of a text as real numbers. None: an empty list.

- \`allNumbers('3 cups, 12 plates')\` → \`[3, 12]\`
- \`allNumbers('none')\` → \`[]\``, hi: `Function \`allNumbers\` likho. Text ke saare poore numbers, asli numbers mein. Koi nahi: khaali list.

- \`allNumbers('3 cups, 12 plates')\` → \`[3, 12]\`
- \`allNumbers('none')\` → \`[]\`` }, starter: `function allNumbers(text) {
  
}`, solution: `function allNumbers(text) {
  return (text.match(/\\d+/g) ?? []).map(Number);
}`, test: `return jsx({"f":"allNumbers","args":["'3 cups, 12 plates'","'none'","'7'"]},["[3, 12]","[]","[7]"]);` } },
    { exercise: { task: { en: `Write the function \`mentionsTea\`. Is the word \`tea\` in the text, no matter whether big or small?

- \`mentionsTea('Green TEA')\` → \`true\`
- \`mentionsTea('coffee')\` → \`false\``, hi: `Function \`mentionsTea\` likho. Text mein \`tea\` hai, bada-chhota koi baat nahi?

- \`mentionsTea('Green TEA')\` → \`true\`
- \`mentionsTea('coffee')\` → \`false\`` }, starter: `function mentionsTea(text) {
  
}`, solution: `function mentionsTea(text) {
  return /tea/i.test(text);
}`, test: `return jsx({"f":"mentionsTea","args":["'Green TEA'","'coffee'","'steam'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`squeezeSpaces\`. Several spaces become one, and none at the edges.

- \`squeezeSpaces('  a   b  c ')\` → \`"a b c"\`
- \`squeezeSpaces('x')\` → \`"x"\``, hi: `Function \`squeezeSpaces\` likho. Kai spaces ek banein, kinare par koi nahi.

- \`squeezeSpaces('  a   b  c ')\` → \`"a b c"\`
- \`squeezeSpaces('x')\` → \`"x"\`` }, starter: `function squeezeSpaces(text) {
  
}`, solution: `function squeezeSpaces(text) {
  return text.trim().replace(/\\s+/g, ' ');
}`, test: `return jsx({"f":"squeezeSpaces","args":["'  a   b  c '","'x'","'   '"]},["\\"a b c\\"","\\"x\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`onlyDigits\`. Removes everything that is no digit.

- \`onlyDigits('+91 98765-43210')\` → \`"919876543210"\`
- \`onlyDigits('abc')\` → \`""\``, hi: `Function \`onlyDigits\` likho. Jo digit nahi wo sab hataye.

- \`onlyDigits('+91 98765-43210')\` → \`"919876543210"\`
- \`onlyDigits('abc')\` → \`""\`` }, starter: `function onlyDigits(text) {
  
}`, solution: `function onlyDigits(text) {
  return text.replace(/\\D/g, '');
}`, test: `return jsx({"f":"onlyDigits","args":["'+91 98765-43210'","'abc'","'1a2'"]},["\\"919876543210\\"","\\"\\"","\\"12\\""]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`countDigitsIn\`: counts all digits in a text.

- \`countDigitsIn('a1b22')\` → \`3\`
- \`countDigitsIn('7')\` → \`1\``, hi: `**Galti dhoondho.** \`countDigitsIn\`: text ke saare digits gine.

- \`countDigitsIn('a1b22')\` → \`3\`
- \`countDigitsIn('7')\` → \`1\`` }, starter: `function countDigitsIn(text) {
  return (text.match(/\\d/) ?? []).length;
}`, solution: `function countDigitsIn(text) {
  return (text.match(/\\d/g) ?? []).length;
}`, test: `return jsx({"f":"countDigitsIn","args":["'a1b22'","'7'","'123'"]},["3","1","3"]);` } },
    { quiz: [{ q: { en: 'What does the flag `g` do?', hi: 'Flag `g` kya karta hai?' }, options: [{ en: 'It finds all hits, not only the first', hi: 'Saare hits dhoondhta hai, sirf pehla nahi' }, { en: 'It ignores big and small letters', hi: 'Bade-chhote akshar chhodta hai' }, { en: 'It makes the search faster', hi: 'Search tez karta hai' }], answer: 0, why: { en: '`g` stands for global. For big and small there is `i`.', hi: '`g` matlab global. Bade-chhote ke liye `i`.' } }] },
  ],
};
