export default {
  id: 'js-arr-ends',
  title: { en: 'Add and remove: push, pop, shift, unshift, splice', hi: 'Jodna aur hatana: push, pop, shift, unshift, splice' },
  blocks: [
    { en: `These methods change the list **itself**. At the end they are fast, at the beginning slower, because all others have to move.

\`splice(start, howMany, ...new)\` is the Swiss army knife: remove, insert and replace anywhere. It gives back what was removed.`, hi: `Ye methods list ko **khud** badalte hain. Ant mein tez, shuru mein dheeme, kyunki baaki sabko khisakna padta hai.

\`splice(start, kitne, ...naye)\` Swiss knife hai: kahin bhi hatao, daalo, badlo. Jo hataya wo wapas deta hai.` },
    { en: `| You write | What it does |
|---|---|
| \`a.push(x, …)\` | adds at the end; gives the new length |
| \`a.pop()\` | removes the last one and gives it |
| \`a.unshift(x, …)\` | adds at the beginning |
| \`a.shift()\` | removes the first one and gives it |
| \`a.splice(i, n)\` | removes n elements from position i on |
| \`a.splice(i, 0, x, …)\` | inserts before position i |
| \`a.splice(i, n, x, …)\` | replaces n elements |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`a.push(x, …)\` | ant mein jode; nayi length de |
| \`a.pop()\` | aakhri hataye aur wapas de |
| \`a.unshift(x, …)\` | shuru mein jode |
| \`a.shift()\` | pehla hataye aur wapas de |
| \`a.splice(i, n)\` | position i se n elements hataye |
| \`a.splice(i, 0, x, …)\` | position i se pehle daale |
| \`a.splice(i, n, x, …)\` | n elements badle |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const a = [1, 2];
console.log(a.push(3));
console.log(a);
console.log(a.pop());
console.log(a);
console.log(a.unshift(0));
console.log(a);
console.log(a.shift());
console.log(a);
const b = ['a', 'b', 'c', 'd'];
console.log(b.splice(1, 2));
console.log(b);
console.log(b.splice(1, 0, 'X', 'Y'));
console.log(b);
console.log(b.splice(0, 1, 'first'));
console.log(b);` },
    { quiz: [{ q: { en: 'Which one do you need? Adds at the beginning.', hi: 'Kaunsa chahiye? Shuru mein jode.' }, options: ['`a.unshift(x, …)`', '`a.shift()`', '`a.splice(i, n)`', '`a.splice(i, 0, x, …)`'], answer: 0, why: { en: '`a.unshift(x, …)`: adds at the beginning.', hi: '`a.unshift(x, …)`: shuru mein jode.' } }] },
    { exercise: { task: { en: `Write the function \`addGuest\`. It adds \`name\` at the end of the list, but only if it is not in there yet.

- \`addGuest(['Asha'], 'Dev')\` ⟶ \`["Asha", "Dev"]\`
- \`addGuest(['Asha'], 'Asha')\` ⟶ \`["Asha"]\``, hi: `Function \`addGuest\` likho. List ke ant mein \`name\` jode, par sirf agar pehle se na ho.

- \`addGuest(['Asha'], 'Dev')\` ⟶ \`["Asha", "Dev"]\`
- \`addGuest(['Asha'], 'Asha')\` ⟶ \`["Asha"]\`` }, starter: `function addGuest(list, name) {
  
}`, solution: `function addGuest(list, name) {
  if (!list.includes(name)) list.push(name);
}`, test: `return jsx({"f":"addGuest","args":["['Asha'], 'Dev'","['Asha'], 'Asha'","[], 'Mia'"],"mut":0},["[\\"Asha\\", \\"Dev\\"]","[\\"Asha\\"]","[\\"Mia\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`removeAt\`. It removes the element at position \`i\` from the list itself.

- \`removeAt(['a', 'b', 'c'], 1)\` ⟶ \`["a", "c"]\`
- \`removeAt([1], 0)\` ⟶ \`[]\``, hi: `Function \`removeAt\` likho. List se hi position \`i\` ka element hataye.

- \`removeAt(['a', 'b', 'c'], 1)\` ⟶ \`["a", "c"]\`
- \`removeAt([1], 0)\` ⟶ \`[]\`` }, starter: `function removeAt(list, i) {
  
}`, solution: `function removeAt(list, i) {
  list.splice(i, 1);
}`, test: `return jsx({"f":"removeAt","args":["['a', 'b', 'c'], 1","[1], 0"],"mut":0},["[\\"a\\", \\"c\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`insertAt\`. It puts \`value\` into the list, so that it stands at position \`i\`.

- \`insertAt([1, 2, 4], 2, 3)\` ⟶ \`[1, 2, 3, 4]\`
- \`insertAt([], 0, 'x')\` ⟶ \`["x"]\``, hi: `Function \`insertAt\` likho. \`value\` ko list mein aise daale ki position \`i\` par ho.

- \`insertAt([1, 2, 4], 2, 3)\` ⟶ \`[1, 2, 3, 4]\`
- \`insertAt([], 0, 'x')\` ⟶ \`["x"]\`` }, starter: `function insertAt(list, i, value) {
  
}`, solution: `function insertAt(list, i, value) {
  list.splice(i, 0, value);
}`, test: `return jsx({"f":"insertAt","args":["[1, 2, 4], 2, 3","[], 0, 'x'","['b'], 0, 'a'"],"mut":0},["[1, 2, 3, 4]","[\\"x\\"]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`removeValue\`. It removes the first element equal to \`value\`. If it is not there, nothing happens.

- \`removeValue([1, 2, 1], 1)\` ⟶ \`[2, 1]\`
- \`removeValue(['a'], 'z')\` ⟶ \`["a"]\``, hi: `Function \`removeValue\` likho. \`value\` ke barabar pehla element hataye. Na ho toh kuch na ho.

- \`removeValue([1, 2, 1], 1)\` ⟶ \`[2, 1]\`
- \`removeValue(['a'], 'z')\` ⟶ \`["a"]\`` }, starter: `function removeValue(list, value) {
  
}`, solution: `function removeValue(list, value) {
  const i = list.indexOf(value);
  if (i !== -1) list.splice(i, 1);
}`, test: `return jsx({"f":"removeValue","args":["[1, 2, 1], 1","['a'], 'z'","[5, 6], 6"],"mut":0},["[2, 1]","[\\"a\\"]","[5]"]);` } },
    { exercise: { task: { en: `Write the function \`rotateLeft\`. The first element goes to the end.

- \`rotateLeft([1, 2, 3])\` ⟶ \`[2, 3, 1]\`
- \`rotateLeft(['x'])\` ⟶ \`["x"]\``, hi: `Function \`rotateLeft\` likho. Pehla element ant mein jaaye.

- \`rotateLeft([1, 2, 3])\` ⟶ \`[2, 3, 1]\`
- \`rotateLeft(['x'])\` ⟶ \`["x"]\`` }, starter: `function rotateLeft(list) {
  
}`, solution: `function rotateLeft(list) {
  if (list.length) list.push(list.shift());
}`, test: `return jsx({"f":"rotateLeft","args":["[1, 2, 3]","['x']","[]"],"mut":0},["[2, 3, 1]","[\\"x\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`keepLast\`. It keeps only the last \`n\` elements of the list (removes at the front).

- \`keepLast([1, 2, 3, 4], 2)\` ⟶ \`[3, 4]\`
- \`keepLast([1], 5)\` ⟶ \`[1]\``, hi: `Function \`keepLast\` likho. Sirf aakhri \`n\` elements rakhe (shuru se hataye).

- \`keepLast([1, 2, 3, 4], 2)\` ⟶ \`[3, 4]\`
- \`keepLast([1], 5)\` ⟶ \`[1]\`` }, starter: `function keepLast(list, n) {
  
}`, solution: `function keepLast(list, n) {
  while (list.length > n) list.shift();
}`, test: 'return jsx({"f":"keepLast","args":["[1, 2, 3, 4], 2","[1], 5","[1, 2], 0"],"mut":0},["[3, 4]","[1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`queueDemo\`. Orders come as a list: \`'+Asha'\` puts somebody at the end of the queue, \`'-'\` serves the first one. It gives who still waits.

- \`queueDemo(['+Asha', '+Dev', '-', '+Mia'])\` → \`["Dev", "Mia"]\`
- \`queueDemo(['-'])\` → \`[]\``, hi: `Function \`queueDemo\` likho. Orders ki list: \`'+Asha'\` line ke ant mein, \`'-'\` pehle wale ko serve. Jo ab bhi khade hain wo de.

- \`queueDemo(['+Asha', '+Dev', '-', '+Mia'])\` → \`["Dev", "Mia"]\`
- \`queueDemo(['-'])\` → \`[]\`` }, starter: `function queueDemo(orders) {
  
}`, solution: `function queueDemo(orders) {
  const queue = [];
  for (const o of orders) {
    if (o === '-') queue.shift();
    else queue.push(o.slice(1));
  }
  return queue;
}`, test: `return jsx({"f":"queueDemo","args":["['+Asha', '+Dev', '-', '+Mia']","['-']","['+X']"]},["[\\"Dev\\", \\"Mia\\"]","[]","[\\"X\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`removeEven\`. Removes all even numbers from the list itself. Go from the end to the beginning, otherwise you jump over some.

- \`removeEven([1, 2, 4, 5, 6])\` ⟶ \`[1, 5]\`
- \`removeEven([2, 2, 2])\` ⟶ \`[]\``, hi: `Function \`removeEven\` likho. List se hi saare even numbers hataye. Ant se shuru tak jao, warna kuch chhoot jaate hain.

- \`removeEven([1, 2, 4, 5, 6])\` ⟶ \`[1, 5]\`
- \`removeEven([2, 2, 2])\` ⟶ \`[]\`` }, starter: `function removeEven(list) {
  
}`, solution: `function removeEven(list) {
  for (let i = list.length - 1; i >= 0; i--) {
    if (list[i] % 2 === 0) list.splice(i, 1);
  }
}`, test: 'return jsx({"f":"removeEven","args":["[1, 2, 4, 5, 6]","[2, 2, 2]","[1]"],"mut":0},["[1, 5]","[]","[1]"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`addTopic\`: gives the list with the new topic at the end.

- \`addTopic(['a'], 'b')\` → \`["a", "b"]\`
- \`addTopic([], 'x')\` → \`["x"]\``, hi: `**Galti dhoondho.** \`addTopic\`: naye topic ke saath list de.

- \`addTopic(['a'], 'b')\` → \`["a", "b"]\`
- \`addTopic([], 'x')\` → \`["x"]\`` }, starter: `function addTopic(list, topic) {
  return list.push(topic);
}`, solution: `function addTopic(list, topic) {
  list.push(topic);
  return list;
}`, test: `return jsx({"f":"addTopic","args":["['a'], 'b'","[], 'x'"]},["[\\"a\\", \\"b\\"]","[\\"x\\"]"]);` } },
    { quiz: [{ q: { en: 'What does `[1, 2].push(3)` give back?', hi: '`[1, 2].push(3)` kya wapas deta hai?' }, options: ['`[1, 2, 3]`', '3', 'undefined'], answer: 1, why: { en: 'The new length. A classic trap: `list = list.push(3)` destroys the list.', hi: 'Nayi length. Classic jaal: `list = list.push(3)` list barbaad kar deta hai.' } }, { q: { en: '`splice` or `slice`: which one changes the list?', hi: '`splice` ya `slice`: list kaun badalta hai?' }, options: ['`splice`', '`slice`'], answer: 0, why: { en: 'slice copies a piece, splice operates on the list itself.', hi: 'slice tukda copy karta hai, splice list par operation.' } }] },
  ],
};
