export default {
  id: 'js-ft-7',
  title: { en: 'Test 7: async and data from a server', hi: 'Test 7: async aur server ka data' },
  blocks: [
    { en: 'In this test the practice server answers (`/api/students`, `/api/products`, `/api/orders` …), and `await` is allowed in every function.', hi: 'Is test mein practice server jawab deta hai (`/api/students`, `/api/products`, `/api/orders` …), aur har function mein `await` chalega.' },
    { exercise: { task: { en: `\`pause(ms)\`: a promise that is fulfilled after \`ms\` milliseconds with the text \`'waited 5'\`.`, hi: `\`pause(ms)\`: promise jo \`ms\` milliseconds baad \`'waited 5'\` text se fulfil ho.` }, starter: '', solution: `const pause = (ms) =>
  new Promise((resolve) => setTimeout(() => resolve(\`waited \${ms}\`), ms));`, test: 'return jsx({"do":[["x","pause(5)"]]},["\\"waited 5\\""]);' } },
    { exercise: { task: { en: '`namesFrom(city)`: the names of all students of a city, alphabetically.', hi: '`namesFrom(city)`: city ke saare students ke naam, alphabetical.' }, starter: '', solution: `async function namesFrom(city) {
  const answer = await fetch(
    \`/api/students?city=\${encodeURIComponent(city)}\`,
  );
  const students = await answer.json();
  return students.map((s) => s.name).sort();
}`, test: `return jsx({"do":[["x","namesFrom('Pune')"],["x","namesFrom('Nowhere')"]]},["[\\"Arjun\\", \\"Asha\\", \\"Lina\\", \\"Ravi\\"]","[]"]);` } },
    { exercise: { task: { en: `\`bestStudent()\`: name and marks of the best student as \`'Mia: 95'\`, with one single request that delivers only one entry.`, hi: `\`bestStudent()\`: sabse achhe student ka \`'Mia: 95'\`, ek hi request jo sirf ek entry laaye.` }, starter: '', solution: `async function bestStudent() {
  const answer = await fetch('/api/students?sort=-marks&limit=1');
  const [best] = await answer.json();
  return \`\${best.name}: \${best.marks}\`;
}`, test: 'return jsx({"do":[["x","bestStudent()"]],"src":[["/limit=1/","Ask only for one entry","Sirf ek entry maango"]]},["\\"Mia: 95\\""]);' } },
    { exercise: { task: { en: `\`load(url)\`: the data as JSON; if the status is not ok, \`{ error: 404 }\`; if the answer is no JSON, \`{ error: 'no json' }\`.`, hi: `\`load(url)\`: JSON data; status ok nahi: \`{ error: 404 }\`; jawab JSON nahi: \`{ error: 'no json' }\`.` }, starter: '', solution: `async function load(url) {
  const answer = await fetch(url);
  if (!answer.ok) return { error: answer.status };
  try {
    return await answer.json();
  } catch {
    return { error: 'no json' };
  }
}`, test: `return jsx({"do":[["x","load('/api/students/2')"],["x","load('/api/students/999')"],["x","load('/api/broken')"]]},[["{ id: 2, name: \\"Dev\\", city: \\"Goa\\", marks: 74 }","{ city: \\"Goa\\", id: 2, marks: 74, name: \\"Dev\\" }"],"{ error: 404 }","{ error: \\"no json\\" }"]);` } },
    { exercise: { task: { en: `\`orderText(id)\`: load an order (\`/api/orders/1\`), then its student and its product **at the same time**: \`'Asha buys 2 x Notebook for 120'\`.`, hi: `\`orderText(id)\`: order (\`/api/orders/1\`), phir student aur product **ek saath** load: \`'Asha buys 2 x Notebook for 120'\`.` }, starter: '', solution: `async function orderText(id) {
  const get = async (url) => (await fetch(url)).json();
  const order = await get(\`/api/orders/\${id}\`);
  const [student, product] = await Promise.all([
    get(\`/api/students/\${order.studentId}\`),
    get(\`/api/products/\${order.productId}\`),
  ]);
  return \`\${student.name} buys \${order.count} x \${product.name} for \${order.count * product.price}\`;
}`, test: 'return jsx({"do":[["x","orderText(1)"],["x","orderText(4)"]],"src":[["/Promise\\\\.all/","Load both at the same time","Dono ek saath load karo"]]},["\\"Asha buys 2 x Notebook for 120\\"","\\"Ravi buys 10 x Pen for 100\\""]);' } },
    { exercise: { task: { en: '`addTodo(text)`: send a new entry with POST as JSON to `/api/todos` and give `[status, text of the new entry]`.', hi: '`addTodo(text)`: naya entry POST se JSON mein `/api/todos` par bhejo, `[status, nayi entry ka text]` do.' }, starter: '', solution: `async function addTodo(text) {
  const answer = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, done: false }),
  });
  const made = await answer.json();
  return [answer.status, made.text];
}`, test: `return jsx({"do":[["x","addTodo('Pass the test')"]]},["[201, \\"Pass the test\\"]"]);` } },
    { exercise: { task: { en: '`whoAmI(name, password)`: log in at `/api/login`, then ask `/api/me` with the token in the header `Authorization: Bearer …`; give the name, or the `error` text of the failed login.', hi: '`whoAmI(name, password)`: `/api/login` par login, phir `/api/me` ko header `Authorization: Bearer …` mein token; naam do, ya fail login ka `error` text.' }, starter: '', solution: `async function whoAmI(name, password) {
  const login = await fetch('/api/login', {
    method: 'POST',
    body: JSON.stringify({ name, password }),
  });
  const data = await login.json();
  if (!login.ok) return data.error;
  const me = await fetch('/api/me', {
    headers: { Authorization: \`Bearer \${data.token}\` },
  });
  return (await me.json()).name;
}`, test: `return jsx({"do":[["x","whoAmI('Mia', 'open')"],["x","whoAmI('Mia', 'closed')"]]},["\\"Mia\\"","\\"wrong password\\""]);` } },
    { exercise: { task: { en: '`untilOk(url, max)`: ask again (without a pause) as long as the server says "not ok", at most `max` times. Give `[ok, number of tries]`.', hi: '`untilOk(url, max)`: jab tak server "not ok" kahe phir poochho (bina pause), zyada se zyada `max` baar. `[ok, tries]` do.' }, starter: '', solution: `async function untilOk(url, max) {
  for (let n = 1; n <= max; n++) {
    const { ok } = await fetch(url);
    if (ok) return [true, n];
  }
  return [false, max];
}`, test: `return jsx({"do":[["x","untilOk('/api/flaky', 5)"],["x","untilOk('/api/status/500', 2)"]]},["[true, 3]","[false, 2]"]);` } },
    { exercise: { task: { en: `\`fast(url, ms)\`: the JSON of the answer, or \`'too slow'\` if it takes longer than \`ms\`; the request is really cancelled (\`AbortSignal.timeout\`).`, hi: `\`fast(url, ms)\`: jawab ka JSON, ya \`ms\` se zyada lage toh \`'too slow'\`; request sach mein cancel (\`AbortSignal.timeout\`).` }, starter: '', solution: `async function fast(url, ms) {
  try {
    const answer = await fetch(url, { signal: AbortSignal.timeout(ms) });
    return await answer.json();
  } catch {
    return 'too slow';
  }
}`, test: `return jsx({"do":[["x","fast('/api/slow?ms=400', 40)"],["x","fast('/api/students/1', 3000)"]],"src":[["/signal/","Hand over a \`signal\`","\`signal\` do"]]},["\\"too slow\\"",["{ id: 1, name: \\"Asha\\", city: \\"Pune\\", marks: 88 }","{ city: \\"Pune\\", id: 1, marks: 88, name: \\"Asha\\" }"]]);` } },
    { exercise: { task: { en: '`allPages(limit)`: load all students page by page (`?page=1&limit=5`) until a page is no longer full. Give `[number of pages, number of students]`.', hi: '`allPages(limit)`: saare students page by page (`?page=1&limit=5`) jab tak page bhara na ho. `[pages, students]` do.' }, starter: '', solution: `async function allPages(limit) {
  let page = 0;
  let count = 0;
  let list;
  do {
    page++;
    list = await (
      await fetch(\`/api/students?page=\${page}&limit=\${limit}\`)
    ).json();
    count += list.length;
  } while (list.length === limit);
  return [page, count];
}`, test: 'return jsx({"do":[["x","allPages(5)"],["x","allPages(12)"]]},["[3, 12]","[2, 12]"]);' } },
    { exercise: { task: { en: '`salesByCategory()`: load orders and products and give the turnover (`count * price`) per category as an object.', hi: '`salesByCategory()`: orders aur products load, category ke hisaab se kamai (`count * price`) object mein.' }, starter: '', solution: `async function salesByCategory() {
  const [orders, products] = await Promise.all(
    ['orders', 'products'].map(async (x) =>
      (await fetch(\`/api/\${x}\`)).json(),
    ),
  );
  const byId = new Map(products.map((p) => [p.id, p]));
  const out = {};
  for (const { productId, count } of orders) {
    const { category, price } = byId.get(productId);
    out[category] = (out[category] ?? 0) + count * price;
  }
  return out;
}`, test: 'return jsx({"do":[["x","salesByCategory()"]]},[["{ paper: 220, bags: 1200, kitchen: 960, home: 5400 }","{ bags: 1200, home: 5400, kitchen: 960, paper: 220 }"]]);' } },
    { exercise: { task: { en: '`inOrder(list, f)`: run the async function `f` for one element after the other and collect the results; never two at the same time.', hi: '`inOrder(list, f)`: async function `f` ek-ek element ke liye, results jama; do kabhi ek saath nahi.' }, starter: '', solution: `async function inOrder(list, f) {
  const out = [];
  for (const x of list) out.push(await f(x));
  return out;
}`, test: 'return jsx({"do":[["x","(async () => { let now = 0; let most = 0; const r = await inOrder([3, 1, 2], async (x) => { now++; most = Math.max(most, now); await new Promise((d) => setTimeout(d, x)); now--; return x * x; }); return [r, most]; })()"]]},["[[9, 1, 4], 1]"]);' } },
  ],
};
