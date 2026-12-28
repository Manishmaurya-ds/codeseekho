export default {
  id: 'js-br-fetch',
  title: { en: 'Talk to a server: fetch, GET and POST', hi: 'Server se baat: fetch, GET aur POST' },
  blocks: [
    { en: `\`fetch\` sends a request and gives a promise. **Two** waits: first the answer's head, then its content.

\`\`\`
const answer = await fetch('/api/products');
if (!answer.ok) throw new Error(\`Server says \${answer.status}\`);
const products = await answer.json();
\`\`\`

Remember: \`fetch\` only fails if the network fails. For 404 or 500 it does **not**. That is why the line with \`answer.ok\` is always necessary.

Sending:

\`\`\`
await fetch('/api/todos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'Buy milk' }),
});
\`\`\`

In these lessons a small **practice server** answers: \`/api/students\`, \`/api/products\`, \`/api/orders\`, \`/api/posts\`, \`/api/todos\`, with \`?city=Pune\`, \`?sort=-marks\`, \`?page=2&limit=5\`, \`?q=as\`.`, hi: `\`fetch\` request bhejta hai aur promise deta hai. **Do** baar intezaar: pehle jawab ka head, phir content.

\`\`\`
const answer = await fetch('/api/products');
if (!answer.ok) throw new Error(\`Server says \${answer.status}\`);
const products = await answer.json();
\`\`\`

Yaad rakho: \`fetch\` sirf network fail hone par fail hota hai. 404 ya 500 par **nahi**. Isliye \`answer.ok\` wali line hamesha zaroori.

Bhejna:

\`\`\`
await fetch('/api/todos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'Buy milk' }),
});
\`\`\`

In lessons mein chhota **practice server** jawab deta hai: \`/api/students\`, \`/api/products\`, \`/api/orders\`, \`/api/posts\`, \`/api/todos\`, \`?city=Pune\`, \`?sort=-marks\`, \`?page=2&limit=5\`, \`?q=as\` ke saath.` },
    { title: { en: 'Read and send', hi: 'Padho aur bhejo' }, code: `const answer = await fetch('/api/students?city=Pune&sort=-marks');
console.log(answer.status, answer.ok, answer.headers.get('X-Total-Count'));
const students = await answer.json();
console.log(students.map((s) => \`\${s.name} \${s.marks}\`));

const made = await fetch('/api/todos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'Buy tea', done: false }),
});
console.log(made.status, await made.json());

const lost = await fetch('/api/students/999');
console.log(lost.ok, lost.status, await lost.json());` },
    { exercise: { task: { en: 'Write `getStudent(id)`: the student from `/api/students/id`, or `null` for 404.', hi: '`getStudent(id)` likho: `/api/students/id` se student, 404 par `null`.' }, starter: '', solution: `async function getStudent(id) {
  const answer = await fetch(\`/api/students/\${id}\`);
  if (answer.status === 404) return null;
  return answer.json();
}`, test: 'return jsx({"do":[["x","getStudent(3)"],["x","getStudent(99).then((s) => s === null)"]]},[["{ id: 3, name: \\"Mia\\", city: \\"Agra\\", marks: 95 }","{ city: \\"Agra\\", id: 3, marks: 95, name: \\"Mia\\" }"],"true"]);' } },
    { exercise: { task: { en: 'Write `getJson(url)`: gives the data; for a bad status it throws an `Error` with the text `HTTP 404` (with the real number).', hi: '`getJson(url)` likho: data de; kharab status par `Error` throw kare, text `HTTP 404` (asli number).' }, starter: '', solution: `async function getJson(url) {
  const answer = await fetch(url);
  if (!answer.ok) throw new Error(\`HTTP \${answer.status}\`);
  return answer.json();
}`, test: `return jsx({"do":[["x","getJson('/api/products/1').then((p) => p.name)"],["x","getJson('/api/status/500').catch((e) => e.message)"],["x","getJson('/api/nothing').catch((e) => e.message)"]]},["\\"Notebook\\"","\\"HTTP 500\\"","\\"HTTP 404\\""]);` } },
    { exercise: { task: { en: 'Write `addTodo(text)`: sends `{ text, done: false }` with POST to `/api/todos` and gives the new object with its id.', hi: '`addTodo(text)` likho: `{ text, done: false }` POST se `/api/todos` ko, naya object id ke saath de.' }, starter: '', solution: `async function addTodo(text) {
  const answer = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, done: false }),
  });
  return answer.json();
}`, test: `return jsx({"do":[["x","addTodo('Learn JS').then((t) => [t.text, t.done, t.id])"],["x","fetch('/api/todos').then((a) => a.json()).then((l) => l.at(-1).text)"]]},["[\\"Learn JS\\", false, 4]","\\"Learn JS\\""]);` } },
    { exercise: { task: { en: 'Write `finish(id)`: sets `done: true` for a todo with PATCH and gives the changed object. Then `remove(id)`: deletes it, gives true if it worked.', hi: '`finish(id)` likho: PATCH se todo ka `done: true`, badla object de. Phir `remove(id)`: delete, kaam hua toh true.' }, starter: '', solution: `async function finish(id) {
  const answer = await fetch(\`/api/todos/\${id}\`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done: true }),
  });
  return answer.json();
}
async function remove(id) {
  const answer = await fetch(\`/api/todos/\${id}\`, { method: 'DELETE' });
  return answer.ok;
}`, test: 'return jsx({"do":[["x","finish(1)"],["x","remove(1)"],["x","remove(1)"]]},[["{ id: 1, text: \\"Buy milk\\", done: true }","{ done: true, id: 1, text: \\"Buy milk\\" }"],"true","false"]);' } },
    { exercise: { task: { en: 'Write `allPages()`: all student names, loaded in pages of 5 (`?page=1&limit=5` …) until the number in the header `X-Total-Count` is reached.', hi: '`allPages()` likho: saare student naam, 5-5 ke pages (`?page=1&limit=5` …) jab tak header `X-Total-Count` ki ginti poori.' }, starter: '', solution: `async function allPages() {
  const names = [];
  for (let page = 1; ; page++) {
    const answer = await fetch(\`/api/students?page=\${page}&limit=5\`);
    const list = await answer.json();
    names.push(...list.map((s) => s.name));
    if (names.length >= Number(answer.headers.get('X-Total-Count')))
      return names;
  }
}`, test: 'return jsx({"do":[["x","allPages()"],["x","window.__requests.length","The number of requests","Requests ki ginti"]]},["[\\"Asha\\", \\"Dev\\", \\"Mia\\", \\"Ravi\\", \\"Tara\\", \\"Imran\\", \\"Zoya\\", \\"Om\\", \\"Lina\\", \\"Kabir\\", \\"Nina\\", \\"Arjun\\"]","3"]);' } },
    { exercise: { task: { en: 'Write `login(name, password)`: POST to `/api/login`. Success: use the `token` for `GET /api/me` (header `Authorization: Bearer …`) and give the name. Failure: give the text in `error`. (The right password is `open`.)', hi: '`login(name, password)` likho: `/api/login` ko POST. Safal: `token` se `GET /api/me` (header `Authorization: Bearer …`) aur naam do. Asafal: `error` ka text. (Sahi password `open`.)' }, starter: '', solution: `async function login(name, password) {
  const answer = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, password }),
  });
  const data = await answer.json();
  if (!answer.ok) return data.error;
  const me = await fetch('/api/me', {
    headers: { Authorization: \`Bearer \${data.token}\` },
  });
  return (await me.json()).name;
}`, test: `return jsx({"do":[["x","login('Asha', 'open')"],["x","login('Asha', 'wrong')"]]},["\\"Asha\\"","\\"wrong password\\""]);` } },
    { quiz: [{ q: { en: 'The server answers 500. What does `await fetch(url)` do?', hi: 'Server 500 deta hai. `await fetch(url)` kya karega?' }, options: [{ en: 'It throws an error', hi: 'Error throw' }, { en: 'It gives an answer with `ok` false', hi: 'Jawab deta hai jisme `ok` false' }, { en: 'It waits forever', hi: 'Hamesha intezaar' }], answer: 1, why: { en: 'Only a broken network or a wrong address rejects the promise.', hi: 'Sirf toota network ya galat address promise reject karta hai.' } }] },
  ],
};
