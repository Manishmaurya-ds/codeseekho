export default {
  id: 'js-ps-api',
  title: { en: 'A Python server, a JavaScript page', hi: 'Python server, JavaScript page' },
  blocks: [
    { en: `The most common team: the page in JavaScript, the server in Python (Flask, FastAPI, Django), the data in SQL. They only talk through **JSON over HTTP**, so each side can be exchanged.

\`\`\`
 # server.py (Python with Flask)
@app.get('/api/students')
def students():
    city = request.args.get('city')
    rows = db.execute('SELECT id, name, marks FROM students WHERE city = ? ORDER BY marks DESC', (city,))
    return jsonify([dict(r) for r in rows])
\`\`\`

\`\`\`
// page.js
const answer = await fetch(\`/api/students?city=\${encodeURIComponent(city)}\`);
const students = await answer.json();
\`\`\`

Agree on the form first: names of the fields, dates as ISO text (\`2026-01-31\`), money as whole paise, errors always as \`{ "error": "…" }\`.

Python in the browser is possible, too: **Pyodide** (this website runs its Python lessons with it, started by JavaScript in a worker).`, hi: `Sabse aam team: page JavaScript mein, server Python (Flask, FastAPI, Django), data SQL mein. Sirf **JSON over HTTP** se baat, isliye har side badli ja sakti hai.

\`\`\`
 # server.py (Python with Flask)
@app.get('/api/students')
def students():
    city = request.args.get('city')
    rows = db.execute('SELECT id, name, marks FROM students WHERE city = ? ORDER BY marks DESC', (city,))
    return jsonify([dict(r) for r in rows])
\`\`\`

\`\`\`
// page.js
const answer = await fetch(\`/api/students?city=\${encodeURIComponent(city)}\`);
const students = await answer.json();
\`\`\`

Pehle form tay karo: fields ke naam, dates ISO text (\`2026-01-31\`), paisa poore paise mein, errors hamesha \`{ "error": "…" }\`.

Python browser mein bhi chalti hai: **Pyodide** (ye website apne Python lessons isi se chalati hai, JavaScript worker mein shuru karta hai).` },
    { exercise: { task: { en: 'Load the students of the chosen city, best first (`/api/students?city=…&sort=-marks`), at the start and after each change. Show the rows and in `#avg` `Average: 73.5` (one digit).', hi: 'Chuni city ke students, sabse achhe pehle (`/api/students?city=…&sort=-marks`), shuru mein aur har badlaav par. Rows dikhao aur `#avg` mein `Average: 73.5` (ek digit).' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; margin-top: 12px; } th, td { padding: 8px 18px; border-bottom: 1px solid #d8dee9; text-align: left; } select { padding: 8px; border-radius: 8px; font: inherit; }
}
</style>
<label>City <select id="city"><option>Pune</option><option>Goa</option><option>Agra</option></select></label><table><thead><tr><th>Name</th><th>Marks</th></tr></thead><tbody id="rows"></tbody></table><p id="avg"></p>`, starter: '', solution: `const city = document.querySelector('#city');
async function load() {
  const answer = await fetch(
    \`/api/students?city=\${encodeURIComponent(city.value)}&sort=-marks\`,
  );
  const students = await answer.json();
  document.querySelector('#rows').replaceChildren(
    ...students.map((s) => {
      const tr = document.createElement('tr');
      for (const text of [s.name, s.marks])
        tr.insertCell().textContent = text;
      return tr;
    }),
  );
  const sum = students.reduce((a, s) => a + s.marks, 0);
  document.querySelector('#avg').textContent =
    \`Average: \${(sum / students.length).toFixed(1)}\`;
}
city.addEventListener('change', load);
load();`, test: `return jsx({"do":[["wait","120"],["x","[see('#rows td:first-child'), see('#avg')]"],["pick","#city","Goa"],["wait","120"],["x","[see('#rows td:first-child'), see('#avg')]"]]},["[[\\"Asha\\", \\"Lina\\", \\"Ravi\\", \\"Arjun\\"], \\"Average: 68.5\\"]","[[\\"Zoya\\", \\"Dev\\"], \\"Average: 82.5\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`checkStudent\`. Never trust the other side. Check a student from the network: \`name\` a text that is not empty, \`marks\` a number from 0 to 100, \`city\` a text. Give a list of the wrong field names in this order.

- \`checkStudent({ name: 'A', marks: 50, city: 'Goa' })\` → \`[]\`
- \`checkStudent({ name: '', marks: 101 })\` → \`["name", "marks", "city"]\``, hi: `Function \`checkStudent\` likho. Doosri side par bharosa mat karo. Network se student jaancho: \`name\` khaali na ho aisa text, \`marks\` 0 se 100 number, \`city\` text. Galat fields ke naam isi order mein do.

- \`checkStudent({ name: 'A', marks: 50, city: 'Goa' })\` → \`[]\`
- \`checkStudent({ name: '', marks: 101 })\` → \`["name", "marks", "city"]\`` }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; margin-top: 12px; } th, td { padding: 8px 18px; border-bottom: 1px solid #d8dee9; text-align: left; } select { padding: 8px; border-radius: 8px; font: inherit; }
}
</style>
<label>City <select id="city"><option>Pune</option><option>Goa</option><option>Agra</option></select></label><table><thead><tr><th>Name</th><th>Marks</th></tr></thead><tbody id="rows"></tbody></table><p id="avg"></p>`, starter: `function checkStudent(s) {
  
}`, solution: `function checkStudent(s) {
  const bad = [];
  if (typeof s.name !== 'string' || !s.name) bad.push('name');
  if (typeof s.marks !== 'number' || !(s.marks >= 0 && s.marks <= 100))
    bad.push('marks');
  if (typeof s.city !== 'string') bad.push('city');
  return bad;
}`, test: `return jsx({"f":"checkStudent","args":["{ name: 'A', marks: 50, city: 'Goa' }","{ name: '', marks: 101 }","{ name: 5, marks: '50', city: 'x' }"]},["[]","[\\"name\\", \\"marks\\", \\"city\\"]","[\\"name\\", \\"marks\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`errorText\`. Errors for people: 400 → the \`error\` of the data, 401 → \`'Please sign in'\`, 404 → \`'Not found'\`, 429 → \`'Too many requests, wait a moment'\`, 500 and above → \`'The server has a problem'\`, everything else → \`'Something went wrong'\`.

- \`errorText(400, { error: 'name is missing' })\` → \`"name is missing"\`
- \`errorText(401, {})\` → \`"Please sign in"\``, hi: `Function \`errorText\` likho. Logon ke liye errors: 400 → data ka \`error\`, 401 → \`'Please sign in'\`, 404 → \`'Not found'\`, 429 → \`'Too many requests, wait a moment'\`, 500 aur upar → \`'The server has a problem'\`, baaki → \`'Something went wrong'\`.

- \`errorText(400, { error: 'name is missing' })\` → \`"name is missing"\`
- \`errorText(401, {})\` → \`"Please sign in"\`` }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; margin-top: 12px; } th, td { padding: 8px 18px; border-bottom: 1px solid #d8dee9; text-align: left; } select { padding: 8px; border-radius: 8px; font: inherit; }
}
</style>
<label>City <select id="city"><option>Pune</option><option>Goa</option><option>Agra</option></select></label><table><thead><tr><th>Name</th><th>Marks</th></tr></thead><tbody id="rows"></tbody></table><p id="avg"></p>`, starter: `function errorText(status, data) {
  
}`, solution: `function errorText(status, data) {
  if (status === 400) return data.error;
  if (status >= 500) return 'The server has a problem';
  return (
    {
      401: 'Please sign in',
      404: 'Not found',
      429: 'Too many requests, wait a moment',
    }[status] ?? 'Something went wrong'
  );
}`, test: `return jsx({"f":"errorText","args":["400, { error: 'name is missing' }","401, {}","404, {}","429, {}","503, {}","418, {}"]},["\\"name is missing\\"","\\"Please sign in\\"","\\"Not found\\"","\\"Too many requests, wait a moment\\"","\\"The server has a problem\\"","\\"Something went wrong\\""]);` } },
    { quiz: [{ q: { en: 'The page is written in JavaScript, the server in Python. What do they need in common?', hi: 'Page JavaScript mein, server Python mein. Common kya chahiye?' }, options: [{ en: 'The same language', hi: 'Same language' }, { en: 'An agreed form of the data (JSON) and the addresses', hi: 'Data ka tay form (JSON) aur addresses' }, { en: 'The same computer', hi: 'Same computer' }], answer: 1, why: { en: 'That is why you can exchange the server without touching the page.', hi: 'Isliye page chhue bina server badal sakte ho.' } }] },
  ],
};
