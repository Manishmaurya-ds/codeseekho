export default {
  id: 'js-str-template',
  title: { en: 'Templates in depth: tags and raw', hi: 'Templates gehraai mein: tags aur raw' },
  blocks: [
    { en: `A function name directly before a template is called a **tag**: \`\` money\`Price: \${50}\` \`\`. The function gets the pieces of text as a list and the values as further parameters, and may give back whatever it wants. Libraries use this for safe HTML, for SQL and for styles.

\`String.raw\` is a ready-made tag: backslashes stay as they are. Practical for paths and patterns.`, hi: `Template ke theek pehle function ka naam **tag** kehlata hai: \`\` money\`Price: \${50}\` \`\`. Function ko text ke tukde list mein aur values parameters mein milti hain, wo kuch bhi wapas de sakta hai. Libraries isse safe HTML, SQL aur styles ke liye use karti hain.

\`String.raw\` bana-banaya tag hai: backslash waise hi rehte hain. Paths aur patterns ke liye kaam ka.` },
    { title: { en: 'A tag that marks the values', hi: 'Values ko mark karne wala tag' }, code: `function mark(texts, ...values) {
  let result = '';
  texts.forEach((t, i) => {
    result += t;
    if (i < values.length) result += \`[\${values[i]}]\`;
  });
  return result;
}
const name = 'Asha', n = 3;
console.log(mark\`\${name} has \${n} messages\`);

console.log(String.raw\`C:\\new\\table\`);
console.log('C:\\\\new\\\\table');
console.log(\`line one\\nline two\`);` },
    { exercise: { task: { en: 'Write the tag `upper`: all inserted values appear in capital letters.', hi: 'Tag `upper` likho: saari values bade aksharon mein.' }, starter: '', solution: `function upper(texts, ...values) {
  let result = texts[0];
  values.forEach((v, i) => {
    result += String(v).toUpperCase() + texts[i + 1];
  });
  return result;
}`, test: `return jsx({"do":[["x","upper\`Hello \${'asha'}, welcome to \${'goa'}.\`"],["x","upper\`nothing\`"]]},["\\"Hello ASHA, welcome to GOA.\\"","\\"nothing\\""]);` } },
    { exercise: { task: { en: 'Write the tag `safe`: in the values `<` becomes `&lt;` and `>` becomes `&gt;`, so that nobody can smuggle HTML in. The text itself stays.', hi: 'Tag `safe` likho: values mein `<` `&lt;` aur `>` `&gt;` bane, taaki koi HTML na ghusa sake. Text khud waisa rahe.' }, starter: '', solution: `function safe(texts, ...values) {
  const clean = (v) =>
    String(v).replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return texts.reduce((out, t, i) => out + clean(values[i - 1]) + t);
}`, test: `return jsx({"do":[["x","safe\`<b>\${'<script>'}</b>\`"],["x","safe\`<i>\${5}</i> \${'a>b'}\`"]]},["\\"<b>&lt;script&gt;</b>\\"","\\"<i>5</i> a&gt;b\\""]);` } },
    { exercise: { task: { en: `Write the function \`windowsPath\`. It joins folders with one backslash between: \`['C:', 'work']\` gives \`C:\\work\`.

- \`windowsPath(['C:', 'work'])\` → \`"C:\\\\work"\`
- \`windowsPath(['a', 'b', 'c'])\` → \`"a\\\\b\\\\c"\``, hi: `Function \`windowsPath\` likho. Folders ko beech mein ek backslash se jode: \`['C:', 'work']\` se \`C:\\work\`.

- \`windowsPath(['C:', 'work'])\` → \`"C:\\\\work"\`
- \`windowsPath(['a', 'b', 'c'])\` → \`"a\\\\b\\\\c"\`` }, starter: `function windowsPath(folders) {
  
}`, solution: `function windowsPath(folders) {
  return folders.join('\\\\');
}`, test: `return jsx({"f":"windowsPath","args":["['C:', 'work']","['a', 'b', 'c']"]},["\\"C:\\\\\\\\work\\"","\\"a\\\\\\\\b\\\\\\\\c\\""]);` } },
    { quiz: [{ q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `console.log('a\\\\b'.length, String.raw\`a\\\\b\`.length);`, out: true, answer: '3 4', why: { en: 'Two backslashes in the code are one in the text.', hi: 'Code mein do backslash text mein ek.' } }] },
  ],
};
