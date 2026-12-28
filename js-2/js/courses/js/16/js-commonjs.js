export default {
  id: 'js-commonjs',
  title: { en: 'require: the older system of Node.js', hi: 'require: Node.js ka purana system' },
  blocks: [
    { en: `Before 2015 JavaScript had no modules. Node.js invented its own: **CommonJS**. You still find it in many projects:

| CommonJS | ES modules |
|---|---|
| \`const fs = require('fs')\` | \`import fs from 'node:fs'\` |
| \`module.exports = { add }\` | \`export { add }\` |
| \`exports.add = …\` | \`export const add = …\` |
| loads at once, line by line | is prepared before the start |

New projects use ES modules. In Node.js: file ending \`.mjs\`, or \`"type": "module"\` in \`package.json\`. From here on a small practice Node runs inside of the lessons, so you can try everything in the browser.`, hi: `2015 se pehle JavaScript mein modules nahi the. Node.js ne apna banaya: **CommonJS**. Bahut projects mein abhi bhi:

| CommonJS | ES modules |
|---|---|
| \`const fs = require('fs')\` | \`import fs from 'node:fs'\` |
| \`module.exports = { add }\` | \`export { add }\` |
| \`exports.add = …\` | \`export const add = …\` |
| turant load, line by line | start se pehle tayyar |

Naye projects ES modules use karte hain. Node.js mein: file ending \`.mjs\`, ya \`package.json\` mein \`"type": "module"\`. Yahan se lessons ke andar ek chhota practice Node chalta hai, sab browser mein try kar sakte ho.` },
    { title: { en: 'Old and new', hi: 'Purana aur naya' }, code: `const { withTax, VAT } = require('./tools');
const path = require('path');
console.log(withTax(100), VAT);
console.log(path.basename('/photos/2026/goa.jpg', '.jpg'));`, html: `<script type="text/plain" data-file="tools.js">
const VAT = 18;
module.exports = { withTax: (n) => n + (n * VAT) / 100, VAT };
</script>` },
    { exercise: { task: { en: 'Write a CommonJS file that offers `add` and `sub` in `module.exports`.', hi: 'CommonJS file likho jo `module.exports` mein `add` aur `sub` de.' }, html: `<script type="text/plain" data-file="tools.js">
const VAT = 18;
module.exports = { withTax: (n) => n + (n * VAT) / 100, VAT };
</script>`, starter: '', solution: `const add = (a, b) => a + b;
const sub = (a, b) => a - b;
module.exports = { add, sub };`, test: 'return jsx({"do":[["x","module.exports.add(2, 3)"],["x","module.exports.sub(2, 3)"]]},["5","-1"]);' } },
    { exercise: { task: { en: `Load \`./tools\` with \`require\` and print the price 250 with tax.

Output:

\`\`\`
295
\`\`\``, hi: `\`require\` se \`./tools\` load karo aur 250 ki tax ke saath price print karo.

Output:

\`\`\`
295
\`\`\`` }, html: `<script type="text/plain" data-file="tools.js">
const VAT = 18;
module.exports = { withTax: (n) => n + (n * VAT) / 100, VAT };
</script>`, starter: '', solution: `const tools = require('./tools');
console.log(tools.withTax(250));`, expect: '295' } },
  ],
};
