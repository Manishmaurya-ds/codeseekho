export default {
  id: 'js-names',
  title: { en: 'Good names, allowed names', hi: 'Achhe naam, allowed naam' },
  blocks: [
    { en: `The computer accepts almost every name, but there are rules:

- letters, digits, \`_\` and \`$\` are allowed; the first sign may not be a digit
- no spaces, no \`-\`
- words of the language are taken: \`let\`, \`if\`, \`class\`, \`return\` …
- big and small letters count: \`total\` and \`Total\` are two names

People in JavaScript write names of several words in **camelCase**: the first word small, every next one with a big letter: \`ticketPrice\`, \`isLoggedIn\`. Values that are fixed for the whole program are often written \`MAX_SEATS\`. Classes start with a big letter: \`Customer\`.`, hi: `Computer lagbhag har naam maan leta hai, par niyam hain:

- akshar, ank, \`_\` aur \`$\` allowed; pehla sign ank nahi ho sakta
- space nahi, \`-\` nahi
- language ke shabd liye hue hain: \`let\`, \`if\`, \`class\`, \`return\` …
- bade-chhote akshar alag: \`total\` aur \`Total\` do naam hain

JavaScript mein kai shabdon ke naam **camelCase** mein likhte hain: pehla shabd chhota, har agla bade akshar se: \`ticketPrice\`, \`isLoggedIn\`. Poore program mein fixed values aksar \`MAX_SEATS\` likhte hain. Classes bade akshar se: \`Customer\`.` },
    { title: { en: 'Names that explain themselves', hi: 'Khud samjhane wale naam' }, code: `const d = 86400;                 // what is d?
const secondsPerDay = 86400;     // no question left

const firstName = 'Asha';
const isMember = true;
const MAX_SEATS = 72;
console.log(secondsPerDay, firstName, isMember, MAX_SEATS);` },
    { how: { en: 'Both lines at the top do the same, but only the second one can be understood in half a year. Names for yes/no values often start with `is`, `has` or `can`.', hi: 'Upar ki dono lines same kaam karti hain, par chhe mahine baad sirf doosri samajh aayegi. Yes/no values ke naam aksar `is`, `has` ya `can` se shuru hote hain.' } },
    { exercise: { task: { en: 'These names are not allowed. Repair them in camelCase: `roomNumber` and `totalAmount`.', hi: 'Ye naam allowed nahi. camelCase mein theek karo: `roomNumber` aur `totalAmount`.' }, starter: `const room-number = 204;
const total amount = 3500;`, solution: `const roomNumber = 204;
const totalAmount = 3500;`, test: 'return jsx({"do":[["x","roomNumber"],["x","totalAmount"]]},["204","3500"]);' } },
    { exercise: { task: { en: 'A name may not start with a digit. Call it `secondFloor`.', hi: 'Naam ank se shuru nahi ho sakta. Ise `secondFloor` naam do.' }, starter: `const 2ndFloor = 'Library';`, solution: `const secondFloor = 'Library';`, test: 'return jsx({"do":[["x","secondFloor"]]},["\\"Library\\""]);' } },
    { exercise: { task: { en: 'Give the variables names that explain themselves: `price` for `p`, `quantity` for `q`, `totalPrice` for `t`.', hi: 'Variables ko khud samjhane wale naam do: `p` ki jagah `price`, `q` ki jagah `quantity`, `t` ki jagah `totalPrice`.' }, starter: `const p = 45;
const q = 6;
const t = p * q;`, solution: `const price = 45;
const quantity = 6;
const totalPrice = price * quantity;`, test: 'return jsx({"do":[["x","price"],["x","quantity"],["x","totalPrice"]]},["45","6","270"]);' } },
    { quiz: [{ q: { en: 'Which name is allowed?', hi: 'Kaunsa naam allowed hai?' }, options: ['`2players`', '`first-name`', '`_count2`', '`class`'], answer: 2, why: { en: 'A digit at the start, a minus and a word of the language are not allowed.', hi: 'Shuru mein ank, minus, aur language ka shabd allowed nahi.' } }, { q: { en: 'Which one is written in camelCase?', hi: 'Kaunsa camelCase mein hai?' }, options: ['`total_price`', '`TotalPrice`', '`totalPrice`'], answer: 2, why: { en: 'Small first word, then a big letter for each next word.', hi: 'Pehla shabd chhota, phir har agle shabd ka bada akshar.' } }, { q: { en: 'A good name for "Is the shop open?"', hi: '"Dukaan khuli hai?" ke liye achha naam' }, options: ['`shop`', '`x`', '`isOpen`'], answer: 2, why: { en: '`is…` tells the reader: here lives a yes or a no.', hi: '`is…` batata hai: yahan haan ya na rehta hai.' } }] },
  ],
};
