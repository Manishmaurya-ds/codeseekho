export default {
  id: 'js-obj-basics',
  title: { en: 'Make an object, read and change it', hi: 'Object banao, padho, badlo' },
  blocks: [
    { en: `A list has numbers for its places. An **object** has **names** (keys) for them: \`{ name: 'Asha', age: 31 }\`. One object describes one thing: a user, a product, an order. Nearly all data on the web looks like this.

- read: \`user.name\`, or \`user['name']\`. The brackets are needed when the key is in a variable or has a space or a minus: \`user[key]\`, \`prices['green tea']\`.
- change or add: \`user.city = 'Pune'\`
- remove: \`delete user.city\`
- is it there: \`'city' in user\`, or better \`Object.hasOwn(user, 'city')\`
- Something that is not there gives \`undefined\`.`, hi: `List ki jagahon ke number hote hain. **Object** ki jagahon ke **naam** (keys): \`{ name: 'Asha', age: 31 }\`. Ek object ek cheez batata hai: user, product, order. Web ka lagbhag saara data aisa hi hai.

- padho: \`user.name\`, ya \`user['name']\`. Brackets tab jab key variable mein ho ya usme space/minus ho: \`user[key]\`, \`prices['green tea']\`.
- badlo ya jodo: \`user.city = 'Pune'\`
- hatao: \`delete user.city\`
- hai kya: \`'city' in user\`, ya behtar \`Object.hasOwn(user, 'city')\`
- Jo nahi hai wo \`undefined\`.` },
    { title: { en: 'A user with properties', hi: 'Properties wala user' }, code: `const user = { name: 'Asha', age: 31, 'favourite food': 'dosa' };
console.log(user.name, user['favourite food']);

user.age++;
user.city = 'Pune';
delete user['favourite food'];
console.log(user);

const key = 'city';
console.log(user[key], user.key);        // user.key searches the name "key"
console.log('age' in user, Object.hasOwn(user, 'phone'), user.phone);` },
    { exercise: { task: { en: `Make an object \`book\` with \`title\` \`'Malgudi Days'\`, \`pages\` 264 and \`read\` true.`, hi: `Object \`book\` banao: \`title\` \`'Malgudi Days'\`, \`pages\` 264, \`read\` true.` }, starter: '', solution: `const book = { title: 'Malgudi Days', pages: 264, read: true };`, test: 'return jsx({"do":[["x","book"]]},[["{ title: \\"Malgudi Days\\", pages: 264, read: true }","{ pages: 264, read: true, title: \\"Malgudi Days\\" }"]]);' } },
    { exercise: { task: { en: `The phone gets a new price (\`12999\`), a property \`color\` with \`'blue'\`, and loses the property \`old\`.`, hi: `Phone ko nayi price (\`12999\`), property \`color\` \`'blue'\`, aur \`old\` property hatao.` }, starter: `const phone = { name: 'Nova 5', price: 14999, old: true };`, solution: `const phone = { name: 'Nova 5', price: 14999, old: true };
phone.price = 12999;
phone.color = 'blue';
delete phone.old;`, test: 'return jsx({"do":[["x","phone"]]},[["{ name: \\"Nova 5\\", price: 12999, color: \\"blue\\" }","{ color: \\"blue\\", name: \\"Nova 5\\", price: 12999 }"]]);' } },
    { exercise: { task: { en: `Write the function \`valueOf\`. It gives the value of the property whose name is in \`key\`.

- \`valueOf({ a: 1, b: 2 }, 'b')\` → \`2\`
- \`valueOf({ 'green tea': 40 }, 'green tea')\` → \`40\``, hi: `Function \`valueOf\` likho. Us property ki value jiska naam \`key\` mein hai.

- \`valueOf({ a: 1, b: 2 }, 'b')\` → \`2\`
- \`valueOf({ 'green tea': 40 }, 'green tea')\` → \`40\`` }, starter: `function valueOf(object, key) {
  
}`, solution: `function valueOf(object, key) {
  return object[key];
}`, test: `return jsx({"f":"valueOf","args":["{ a: 1, b: 2 }, 'b'","{ 'green tea': 40 }, 'green tea'","{ x: 'y' }, 'x'"]},["2","40","\\"y\\""]);` } },
    { exercise: { task: { en: `Write the function \`hasProperty\`. Does the object have this property itself? Also when its value is undefined.

- \`hasProperty({ a: undefined }, 'a')\` → \`true\`
- \`hasProperty({ a: 1 }, 'b')\` → \`false\``, hi: `Function \`hasProperty\` likho. Kya object mein khud ye property hai? Value undefined ho tab bhi.

- \`hasProperty({ a: undefined }, 'a')\` → \`true\`
- \`hasProperty({ a: 1 }, 'b')\` → \`false\`` }, starter: `function hasProperty(object, key) {
  
}`, solution: `function hasProperty(object, key) {
  return Object.hasOwn(object, key);
}`, test: `return jsx({"f":"hasProperty","args":["{ a: undefined }, 'a'","{ a: 1 }, 'b'","{}, 'toString'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`makeProduct\`. It makes \`{ name, price, tags: [] }\`.

- \`makeProduct('Pen', 10)\` → \`{ name: "Pen", price: 10, tags: [] }\`
- \`makeProduct('Bag', 500)\` → \`{ name: "Bag", price: 500, tags: [] }\``, hi: `Function \`makeProduct\` likho. \`{ name, price, tags: [] }\` banaye.

- \`makeProduct('Pen', 10)\` → \`{ name: "Pen", price: 10, tags: [] }\`
- \`makeProduct('Bag', 500)\` → \`{ name: "Bag", price: 500, tags: [] }\`` }, starter: `function makeProduct(name, price) {
  
}`, solution: `function makeProduct(name, price) {
  return { name, price, tags: [] };
}`, test: `return jsx({"f":"makeProduct","args":["'Pen', 10","'Bag', 500"]},["{ name: \\"Pen\\", price: 10, tags: [] }","{ name: \\"Bag\\", price: 500, tags: [] }"]);` } },
    { exercise: { task: { en: `Write the function \`setKey\`. It gives an object with one property: its name is \`key\`, its value \`value\`. Use \`{ [key]: value }\`.

- \`setKey('size', 'XL')\` → \`{ size: "XL" }\`
- \`setKey('a b', 1)\` → \`{ "a b": 1 }\``, hi: `Function \`setKey\` likho. Ek property wala object: naam \`key\`, value \`value\`. \`{ [key]: value }\` use karo.

- \`setKey('size', 'XL')\` → \`{ size: "XL" }\`
- \`setKey('a b', 1)\` → \`{ "a b": 1 }\`` }, starter: `function setKey(key, value) {
  
}`, solution: `function setKey(key, value) {
  return { [key]: value };
}`, test: `return jsx({"f":"setKey","args":["'size', 'XL'","'a b', 1"]},["{ size: \\"XL\\" }","{ \\"a b\\": 1 }"]);` } },
    { exercise: { task: { en: `Write the function \`birthday\`. It makes the person one year older (changes the object itself).

- \`birthday({ name: 'Om', age: 9 })\` ⟶ \`{ name: "Om", age: 10 }\`
- \`birthday({ age: 0 })\` ⟶ \`{ age: 1 }\``, hi: `Function \`birthday\` likho. Person ko ek saal bada kare (object ko hi badle).

- \`birthday({ name: 'Om', age: 9 })\` ⟶ \`{ name: "Om", age: 10 }\`
- \`birthday({ age: 0 })\` ⟶ \`{ age: 1 }\`` }, starter: `function birthday(person) {
  
}`, solution: `function birthday(person) {
  person.age += 1;
}`, test: `return jsx({"f":"birthday","args":["{ name: 'Om', age: 9 }","{ age: 0 }"],"mut":0},[["{ name: \\"Om\\", age: 10 }","{ age: 10, name: \\"Om\\" }"],"{ age: 1 }"]);` } },
    { exercise: { task: { en: `**Find the mistake.** \`priceTag\`: reads the property whose name comes in \`field\`.

- \`priceTag({ price: 5, cost: 3 }, 'price')\` → \`5\`
- \`priceTag({ price: 5, cost: 3 }, 'cost')\` → \`3\``, hi: `**Galti dhoondho.** \`priceTag\`: wo property padhe jiska naam \`field\` mein aata hai.

- \`priceTag({ price: 5, cost: 3 }, 'price')\` → \`5\`
- \`priceTag({ price: 5, cost: 3 }, 'cost')\` → \`3\`` }, starter: `function priceTag(item, field) {
  return item.field;
}`, solution: `function priceTag(item, field) {
  return item[field];
}`, test: `return jsx({"f":"priceTag","args":["{ price: 5, cost: 3 }, 'price'","{ price: 5, cost: 3 }, 'cost'"]},["5","3"]);` } },
    { quiz: [{ q: { en: 'When do you need `object[key]` instead of `object.key`?', hi: '`object.key` ki jagah `object[key]` kab chahiye?' }, options: [{ en: 'When the name of the property is in a variable', hi: 'Jab property ka naam variable mein ho' }, { en: 'When the value is a number', hi: 'Jab value number ho' }, { en: 'Never', hi: 'Kabhi nahi' }], answer: 0, why: { en: '`object.key` always searches the property that is really called "key".', hi: '`object.key` hamesha "key" naam ki property dhoondhta hai.' } }, { q: { en: 'What does `user.phone` give if there is no phone?', hi: 'Phone na ho toh `user.phone` kya deta hai?' }, options: [{ en: 'An error', hi: 'Error' }, 'undefined', 'null'], answer: 1, why: { en: 'But `user.phone.number` would be a TypeError then. That is what `?.` is for.', hi: 'Par tab `user.phone.number` TypeError hota. Isi ke liye `?.` hai.' } }] },
  ],
};
