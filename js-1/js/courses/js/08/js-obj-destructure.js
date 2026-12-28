export default {
  id: 'js-obj-destructure',
  title: { en: 'Unpack objects', hi: 'Objects kholna' },
  blocks: [
    { en: `\`const { name, age } = user\` makes two variables from two properties. The names decide, not the order.

- another name: \`const { name: title } = book\`
- default: \`const { color = 'black' } = pen\`
- both: \`const { c: color = 'black' } = pen\`
- deeper: \`const { address: { city } } = user\`
- in parameters: \`function card({ name, age = 18 } = {})\`. The \`= {}\` allows a call without anything.`, hi: `\`const { name, age } = user\` do properties se do variables. Naam decide karte hain, order nahi.

- doosra naam: \`const { name: title } = book\`
- default: \`const { color = 'black' } = pen\`
- dono: \`const { c: color = 'black' } = pen\`
- gehra: \`const { address: { city } } = user\`
- parameters mein: \`function card({ name, age = 18 } = {})\`. \`= {}\` bina kuch diye call allow karta hai.` },
    { title: { en: 'Unpacked in the parameters', hi: 'Parameters mein khola' }, code: `const user = { name: 'Mia', address: { city: 'Agra' }, tags: ['new', 'vip'] };
const { name: title, address: { city }, tags: [firstTag], phone = 'none' } = user;
console.log(title, city, firstTag, phone);

function button({ label = 'OK', size = 'm', onPress } = {}) {
  return \`[\${label}] \${size} \${typeof onPress}\`;
}
console.log(button({ label: 'Send', onPress: () => {} }));
console.log(button());` },
    { exercise: { task: { en: `Write the function \`cardText\`. Takes \`{ name, city = 'somewhere' }\` apart: \`'Dev lives in Goa'\`.

- \`cardText({ name: 'Dev', city: 'Goa' })\` → \`"Dev lives in Goa"\`
- \`cardText({ name: 'Mia' })\` → \`"Mia lives in somewhere"\``, hi: `Function \`cardText\` likho. \`{ name, city = 'somewhere' }\` khole: \`'Dev lives in Goa'\`.

- \`cardText({ name: 'Dev', city: 'Goa' })\` → \`"Dev lives in Goa"\`
- \`cardText({ name: 'Mia' })\` → \`"Mia lives in somewhere"\`` }, starter: 'function cardText() {}', solution: `function cardText({ name, city = 'somewhere' }) {
  return \`\${name} lives in \${city}\`;
}`, test: `return jsx({"f":"cardText","args":["{ name: 'Dev', city: 'Goa' }","{ name: 'Mia' }"]},["\\"Dev lives in Goa\\"","\\"Mia lives in somewhere\\""]);` } },
    { exercise: { task: { en: `Write the function \`areaOfBox\`. Takes \`{ size: { width, height } }\` and gives the area.

- \`areaOfBox({ size: { width: 3, height: 4 } })\` → \`12\`
- \`areaOfBox({ size: { width: 1, height: 0 } })\` → \`0\``, hi: `Function \`areaOfBox\` likho. \`{ size: { width, height } }\` le, area de.

- \`areaOfBox({ size: { width: 3, height: 4 } })\` → \`12\`
- \`areaOfBox({ size: { width: 1, height: 0 } })\` → \`0\`` }, starter: `function areaOfBox({ size: { width, height } }) {
  
}`, solution: `function areaOfBox({ size: { width, height } }) {
  return width * height;
}`, test: 'return jsx({"f":"areaOfBox","args":["{ size: { width: 3, height: 4 } }","{ size: { width: 1, height: 0 } }"]},["12","0"]);' } },
    { exercise: { task: { en: `Write the function \`renameKeys\`. \`{ first_name, last_name }\` becomes \`{ firstName, lastName }\`.

- \`renameKeys({ first_name: 'A', last_name: 'B' })\` → \`{ firstName: "A", lastName: "B" }\`
- \`renameKeys({ first_name: 'X', last_name: 'Y', z: 1 })\` → \`{ firstName: "X", lastName: "Y" }\``, hi: `Function \`renameKeys\` likho. \`{ first_name, last_name }\` se \`{ firstName, lastName }\`.

- \`renameKeys({ first_name: 'A', last_name: 'B' })\` → \`{ firstName: "A", lastName: "B" }\`
- \`renameKeys({ first_name: 'X', last_name: 'Y', z: 1 })\` → \`{ firstName: "X", lastName: "Y" }\`` }, starter: `function renameKeys({ first_name: firstName, last_name: lastName }) {
  
}`, solution: `function renameKeys({ first_name: firstName, last_name: lastName }) {
  return { firstName, lastName };
}`, test: `return jsx({"f":"renameKeys","args":["{ first_name: 'A', last_name: 'B' }","{ first_name: 'X', last_name: 'Y', z: 1 }"]},["{ firstName: \\"A\\", lastName: \\"B\\" }","{ firstName: \\"X\\", lastName: \\"Y\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`openShop\`. \`openShop()\` without parameters gives \`'9 to 17'\`; \`{ from, to }\` can change both.

- \`openShop()\` → \`"9 to 17"\`
- \`openShop({ from: 10 })\` → \`"10 to 17"\``, hi: `Function \`openShop\` likho. Bina parameter \`openShop()\` \`'9 to 17'\`; \`{ from, to }\` dono badal sakte hain.

- \`openShop()\` → \`"9 to 17"\`
- \`openShop({ from: 10 })\` → \`"10 to 17"\`` }, starter: 'function openShop() {}', solution: `function openShop({ from = 9, to = 17 } = {}) {
  return \`\${from} to \${to}\`;
}`, test: 'return jsx({"f":"openShop","args":["","{ from: 10 }","{ from: 8, to: 20 }"]},["\\"9 to 17\\"","\\"10 to 17\\"","\\"8 to 20\\""]);' } },
    { exercise: { task: { en: 'Take the variables `title`, `year` and `firstActor` out of the object in **one** statement.', hi: '**Ek** statement mein object se `title`, `year` aur `firstActor` variables nikaalo.' }, starter: `const movie = {
  title: 'Sholay',
  info: { year: 1975 },
  actors: ['Dharmendra', 'Sanjeev'],
};`, solution: `const movie = {
  title: 'Sholay',
  info: { year: 1975 },
  actors: ['Dharmendra', 'Sanjeev'],
};
const {
  title,
  info: { year },
  actors: [firstActor],
} = movie;`, test: 'return jsx({"do":[["x","title"],["x","year"],["x","firstActor"]],"src":[["/const\\\\s*\\\\{[\\\\s\\\\S]*\\\\}\\\\s*=\\\\s*movie/","One statement: const { … } = movie","Ek statement: const { … } = movie"]]},["\\"Sholay\\"","1975","\\"Dharmendra\\""]);' } },
  ],
};
