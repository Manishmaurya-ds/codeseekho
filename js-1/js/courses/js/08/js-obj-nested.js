export default {
  id: 'js-obj-nested',
  title: { en: 'Objects in objects and lists of objects', hi: 'Object mein object aur objects ki list' },
  blocks: [
    { en: `Real data is nested: an order has a customer, the customer an address, and a list of items. You reach everything step by step from outside to inside: \`order.customer.address.city\`, \`order.items[0].name\`.

If a part may be missing, use \`?.\`: \`order.customer?.address?.city ?? 'unknown'\`. It also works with brackets and calls: \`list?.[0]\`, \`object.method?.()\`.`, hi: `Asli data nested hota hai: order mein customer, customer mein address, aur items ki list. Bahar se andar step by step: \`order.customer.address.city\`, \`order.items[0].name\`.

Koi hissa na ho sakta ho toh \`?.\`: \`order.customer?.address?.city ?? 'unknown'\`. Brackets aur calls ke saath bhi: \`list?.[0]\`, \`object.method?.()\`.` },
    { title: { en: 'One order', hi: 'Ek order' }, code: `const order = {
  id: 501,
  customer: { name: 'Dev', address: { city: 'Goa', pin: '403001' } },
  items: [
    { name: 'Pen', price: 10, count: 5 },
    { name: 'Bag', price: 700, count: 1 },
  ],
};
console.log(order.customer.address.city);
console.log(order.items[1].name, order.items.length);
let total = 0;
for (const item of order.items) total += item.price * item.count;
console.log(total);
console.log(order.coupon?.code ?? 'no coupon', order.print?.());` },
    { exercise: { task: { en: `Write the function \`cityOfOrder\`. The city of the customer, or \`'unknown'\` when something is missing on the way.

- \`cityOfOrder({ customer: { address: { city: 'Goa' } } })\` → \`"Goa"\`
- \`cityOfOrder({ customer: {} })\` → \`"unknown"\``, hi: `Function \`cityOfOrder\` likho. Customer ka city, raaste mein kuch na ho toh \`'unknown'\`.

- \`cityOfOrder({ customer: { address: { city: 'Goa' } } })\` → \`"Goa"\`
- \`cityOfOrder({ customer: {} })\` → \`"unknown"\`` }, starter: `function cityOfOrder(order) {
  
}`, solution: `function cityOfOrder(order) {
  return order.customer?.address?.city ?? 'unknown';
}`, test: `return jsx({"f":"cityOfOrder","args":["{ customer: { address: { city: 'Goa' } } }","{ customer: {} }","{}"]},["\\"Goa\\"","\\"unknown\\"","\\"unknown\\""]);` } },
    { exercise: { task: { en: `Write the function \`orderTotal\`. The sum of \`price * count\` of all \`items\`. No items property: 0.

- \`orderTotal({ items: [{ price: 10, count: 5 }, { price: 7, count: 1 }] })\` → \`57\`
- \`orderTotal({ items: [] })\` → \`0\``, hi: `Function \`orderTotal\` likho. Saare \`items\` ka \`price * count\` jod. Items hi na ho: 0.

- \`orderTotal({ items: [{ price: 10, count: 5 }, { price: 7, count: 1 }] })\` → \`57\`
- \`orderTotal({ items: [] })\` → \`0\`` }, starter: `function orderTotal(order) {
  
}`, solution: `function orderTotal(order) {
  return (order.items ?? []).reduce((s, x) => s + x.price * x.count, 0);
}`, test: 'return jsx({"f":"orderTotal","args":["{ items: [{ price: 10, count: 5 }, { price: 7, count: 1 }] }","{ items: [] }","{}"]},["57","0","0"]);' } },
    { exercise: { task: { en: `Write the function \`firstItemName\`. The name of the first item, or null.

- \`firstItemName({ items: [{ name: 'Pen' }] })\` → \`"Pen"\`
- \`firstItemName({ items: [] })\` → \`null\``, hi: `Function \`firstItemName\` likho. Pehle item ka naam, ya null.

- \`firstItemName({ items: [{ name: 'Pen' }] })\` → \`"Pen"\`
- \`firstItemName({ items: [] })\` → \`null\`` }, starter: `function firstItemName(order) {
  
}`, solution: `function firstItemName(order) {
  return order.items?.[0]?.name ?? null;
}`, test: `return jsx({"f":"firstItemName","args":["{ items: [{ name: 'Pen' }] }","{ items: [] }","{}"]},["\\"Pen\\"","null","null"]);` } },
    { exercise: { task: { en: `Write the function \`oldestFriend\`. A person has a list \`friends\` of \`{ name, age }\`. The name of the oldest one, or null.

- \`oldestFriend({ friends: [{ name: 'A', age: 20 }, { name: 'B', age: 30 }] })\` → \`"B"\`
- \`oldestFriend({ friends: [] })\` → \`null\``, hi: `Function \`oldestFriend\` likho. Person ke paas \`friends\` list \`{ name, age }\`. Sabse bade ka naam, ya null.

- \`oldestFriend({ friends: [{ name: 'A', age: 20 }, { name: 'B', age: 30 }] })\` → \`"B"\`
- \`oldestFriend({ friends: [] })\` → \`null\`` }, starter: `function oldestFriend(person) {
  
}`, solution: `function oldestFriend(person) {
  return person.friends.toSorted((a, b) => b.age - a.age)[0]?.name ?? null;
}`, test: `return jsx({"f":"oldestFriend","args":["{ friends: [{ name: 'A', age: 20 }, { name: 'B', age: 30 }] }","{ friends: [] }"]},["\\"B\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`addItemTo\`. It adds the item to \`order.items\`. If the list does not exist yet, it is made.

- \`addItemTo({ items: ['a'] }, 'b')\` ⟶ \`{ items: ["a", "b"] }\`
- \`addItemTo({}, 'x')\` ⟶ \`{ items: ["x"] }\``, hi: `Function \`addItemTo\` likho. Item ko \`order.items\` mein jode. List na ho toh banaye.

- \`addItemTo({ items: ['a'] }, 'b')\` ⟶ \`{ items: ["a", "b"] }\`
- \`addItemTo({}, 'x')\` ⟶ \`{ items: ["x"] }\`` }, starter: `function addItemTo(order, item) {
  
}`, solution: `function addItemTo(order, item) {
  (order.items ??= []).push(item);
}`, test: `return jsx({"f":"addItemTo","args":["{ items: ['a'] }, 'b'","{}, 'x'"],"mut":0},["{ items: [\\"a\\", \\"b\\"] }","{ items: [\\"x\\"] }"]);` } },
    { exercise: { task: { en: `Write the function \`classAverage\`. A school class: \`{ students: [{ name, marks: [ … ] }] }\`. The average of all marks of all students, rounded.

- \`classAverage({ students: [{ name: 'A', marks: [50, 70] }, { name: 'B', marks: [90] }] })\` → \`70\`
- \`classAverage({ students: [{ name: 'C', marks: [33] }] })\` → \`33\``, hi: `Function \`classAverage\` likho. Class: \`{ students: [{ name, marks: [ … ] }] }\`. Sab students ke sab marks ka average, round.

- \`classAverage({ students: [{ name: 'A', marks: [50, 70] }, { name: 'B', marks: [90] }] })\` → \`70\`
- \`classAverage({ students: [{ name: 'C', marks: [33] }] })\` → \`33\`` }, starter: `function classAverage(room) {
  
}`, solution: `function classAverage(room) {
  const all = room.students.flatMap((s) => s.marks);
  return Math.round(all.reduce((a, b) => a + b, 0) / all.length);
}`, test: `return jsx({"f":"classAverage","args":["{ students: [{ name: 'A', marks: [50, 70] }, { name: 'B', marks: [90] }] }","{ students: [{ name: 'C', marks: [33] }] }"]},["70","33"]);` } },
    { exercise: { task: { en: `Write the function \`getPath\`. It follows a path like \`'customer.address.city'\`. Anything missing: undefined becomes null.

- \`getPath({ a: { b: { c: 5 } } }, 'a.b.c')\` → \`5\`
- \`getPath({ a: 1 }, 'a.x.y')\` → \`null\``, hi: `Function \`getPath\` likho. \`'customer.address.city'\` jaisa path follow kare. Kuch na ho toh null.

- \`getPath({ a: { b: { c: 5 } } }, 'a.b.c')\` → \`5\`
- \`getPath({ a: 1 }, 'a.x.y')\` → \`null\`` }, starter: `function getPath(object, path) {
  
}`, solution: `function getPath(object, path) {
  return path.split('.').reduce((o, k) => o?.[k], object) ?? null;
}`, test: `return jsx({"f":"getPath","args":["{ a: { b: { c: 5 } } }, 'a.b.c'","{ a: 1 }, 'a.x.y'","{ items: ['p', 'q'] }, 'items.1'"]},["5","null","\\"q\\""]);` } },
    { exercise: { task: { en: `Write the function \`setPath\`. It writes a value at the end of a path and makes missing objects on the way.

- \`setPath({}, 'a.b.c', 5)\` ⟶ \`{ a: { b: { c: 5 } } }\`
- \`setPath({ a: { x: 1 } }, 'a.y', 2)\` ⟶ \`{ a: { x: 1, y: 2 } }\``, hi: `Function \`setPath\` likho. Path ke ant mein value likhe aur raaste ke missing objects banaye.

- \`setPath({}, 'a.b.c', 5)\` ⟶ \`{ a: { b: { c: 5 } } }\`
- \`setPath({ a: { x: 1 } }, 'a.y', 2)\` ⟶ \`{ a: { x: 1, y: 2 } }\`` }, starter: `function setPath(object, path, value) {
  
}`, solution: `function setPath(object, path, value) {
  const keys = path.split('.');
  const last = keys.pop();
  let o = object;
  for (const k of keys) o = o[k] ??= {};
  o[last] = value;
}`, test: `return jsx({"f":"setPath","args":["{}, 'a.b.c', 5","{ a: { x: 1 } }, 'a.y', 2"],"mut":0},["{ a: { b: { c: 5 } } }","{ a: { x: 1, y: 2 } }"]);` } },
  ],
};
