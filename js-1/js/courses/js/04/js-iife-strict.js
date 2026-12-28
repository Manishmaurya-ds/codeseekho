export default {
  id: 'js-iife-strict',
  title: { en: 'Functions that run at once, and strict mode', hi: 'Turant chalne wale functions, aur strict mode' },
  blocks: [
    { en: `An **IIFE** is a function that is made and called in the same moment: \`(() => { … })();\`. Before 2015 it was the only way to get a room of your own without \`let\` and modules. Today you meet it when a value needs several lines to be calculated, and in the form \`(async () => { … })()\`.

**Strict mode** makes JavaScript less forgiving: \`'use strict';\` in the first line of a file or function. It is always on in modules and classes. It turns silent mistakes into errors: writing to a name that was never made, changing a frozen object, deleting what cannot be deleted. And \`this\` is \`undefined\` in a plain call instead of the whole window.`, hi: `**IIFE** function hai jo bante hi turant bulaya jaata hai: \`(() => { … })();\`. 2015 se pehle \`let\` aur modules ke bina apna kamra paane ka yahi tareeka tha. Aaj jab value banane mein kai lines lagein, aur \`(async () => { … })()\` ke roop mein milta hai.

**Strict mode** JavaScript ko kam maaf karne wala banata hai: file ya function ki pehli line mein \`'use strict';\`. Modules aur classes mein hamesha on. Chup galtiyan error ban jaati hain: na bane naam mein likhna, frozen object badalna, jo delete na ho sake use delete karna. Aur seedhe call mein \`this\` poori window ki jagah \`undefined\`.` },
    { title: { en: 'A value that needs some lines', hi: 'Value jise kuch lines chahiye' }, code: `const discountText = (() => {
  const day = 'Sunday';
  if (day === 'Sunday') return '10 % off today';
  return 'No discount';
})();
console.log(discountText);

(function () {
  'use strict';
  try {
    typo = 5;               // never made
  } catch (error) {
    console.log(error.name, 'in strict mode');
  }
})();` },
    { exercise: { task: { en: `Fill \`label\` with an IIFE: with \`stock\` 0 \`'Sold out'\`, below 5 \`'Only a few'\`, otherwise \`'In stock'\`.`, hi: `\`label\` ko IIFE se bharo: \`stock\` 0 par \`'Sold out'\`, 5 se kam \`'Only a few'\`, warna \`'In stock'\`.` }, starter: `const stock = 3;
const label = '';`, solution: `const stock = 3;
const label = (() => {
  if (stock === 0) return 'Sold out';
  if (stock < 5) return 'Only a few';
  return 'In stock';
})();`, test: 'return jsx({"do":[["x","label"]],"src":[["/\\\\}\\\\s*\\\\)\\\\s*\\\\(\\\\s*\\\\)|\\\\}\\\\s*\\\\(\\\\s*\\\\)\\\\s*\\\\)/","Call the function at once: (() => { … })()","Function turant bulao: (() => { … })()"]]},["\\"Only a few\\""]);' } },
    { exercise: { task: { en: 'In strict mode this stops, because `count` was never made. Repair it so that `3` is printed.', hi: 'Strict mode mein ye rukta hai, kyunki `count` bana hi nahi. Theek karo taaki `3` print ho.' }, starter: `'use strict';
count = 3;
console.log(count);`, solution: `'use strict';
const count = 3;
console.log(count);`, test: 'return jsx({"do":[["out",""]],"src":[["/use strict/","Leave strict mode on","Strict mode on rakho"]]},["\\"3\\""]);' } },
    { quiz: [{ q: { en: 'Where is strict mode always on?', hi: 'Strict mode hamesha kahan on hota hai?' }, options: [{ en: 'In modules and classes', hi: 'Modules aur classes mein' }, { en: 'In every `<script>`', hi: 'Har `<script>` mein' }, { en: 'Nowhere', hi: 'Kahin nahi' }], answer: 0, why: { en: `In a normal script you have to write \`'use strict'\`.`, hi: `Normal script mein \`'use strict'\` likhna padta hai.` } }] },
  ],
};
