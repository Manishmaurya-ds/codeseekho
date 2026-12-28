export default {
  id: 'js-ps-safe',
  title: { en: 'SQL from JavaScript: safe and simple', hi: 'JavaScript se SQL: safe aur simple' },
  blocks: [
    { en: `A server in Node talks to the database:

\`\`\`
const { rows } = await db.query('SELECT name FROM students WHERE city = $1 AND marks > $2', [city, 50]);
\`\`\`

**Never** glue values into the SQL text: \`'… WHERE name = \\'' + name + '\\''\`. With the "name" \`' OR 1=1 --\` everybody can read the whole table (**SQL injection**). Values always go in as **parameters** (\`$1\` or \`?\`).

Names of columns cannot be parameters. Compare them with a list of allowed names.`, hi: `Node ka server database se baat karta hai:

\`\`\`
const { rows } = await db.query('SELECT name FROM students WHERE city = $1 AND marks > $2', [city, 50]);
\`\`\`

Values ko SQL text mein **kabhi** mat jodo: \`'… WHERE name = \\'' + name + '\\''\`. "Naam" \`' OR 1=1 --\` se koi bhi poori table padh lega (**SQL injection**). Values hamesha **parameters** (\`$1\` ya \`?\`) mein.

Column ke naam parameters nahi ho sakte. Unhe allowed naamon ki list se milao.` },
    { exercise: { task: { en: `Write the function \`whereClause\`. Build the condition and the parameters from an object: \`{ city: 'Goa', year: 2 }\` → \`['WHERE city = $1 AND year = $2', ['Goa', 2]]\`; empty object → \`['', []]\`.

- \`whereClause({ city: 'Goa', year: 2 })\` → \`["WHERE city = $1 AND year = $2", ["Goa", 2]]\`
- \`whereClause({})\` → \`["", []]\``, hi: `Function \`whereClause\` likho. Object se condition aur parameters: \`{ city: 'Goa', year: 2 }\` → \`['WHERE city = $1 AND year = $2', ['Goa', 2]]\`; khaali object → \`['', []]\`.

- \`whereClause({ city: 'Goa', year: 2 })\` → \`["WHERE city = $1 AND year = $2", ["Goa", 2]]\`
- \`whereClause({})\` → \`["", []]\`` }, starter: `function whereClause(filter) {
  
}`, solution: `function whereClause(filter) {
  const keys = Object.keys(filter);
  return [
    keys.length
      ? \`WHERE \${keys.map((k, i) => \`\${k} = $\${i + 1}\`).join(' AND ')}\`
      : '',
    Object.values(filter),
  ];
}`, test: `return jsx({"f":"whereClause","args":["{ city: 'Goa', year: 2 }","{}","{ name: \\"O'Neil\\" }"]},["[\\"WHERE city = $1 AND year = $2\\", [\\"Goa\\", 2]]","[\\"\\", []]","[\\"WHERE name = $1\\", [\\"O'Neil\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`insertSql\`. \`insertSql('todos', { text: 'Tea', done: false })\` → \`['INSERT INTO todos (text, done) VALUES ($1, $2)', ['Tea', false]]\`.

- \`insertSql('todos', { text: 'Tea', done: false })\` → \`["INSERT INTO todos (text, done) VALUES ($1, $2)", ["Tea", false]]\`
- \`insertSql('users', { name: 'Asha' })\` → \`["INSERT INTO users (name) VALUES ($1)", ["Asha"]]\``, hi: `Function \`insertSql\` likho. \`insertSql('todos', { text: 'Tea', done: false })\` → \`['INSERT INTO todos (text, done) VALUES ($1, $2)', ['Tea', false]]\`.

- \`insertSql('todos', { text: 'Tea', done: false })\` → \`["INSERT INTO todos (text, done) VALUES ($1, $2)", ["Tea", false]]\`
- \`insertSql('users', { name: 'Asha' })\` → \`["INSERT INTO users (name) VALUES ($1)", ["Asha"]]\`` }, starter: `function insertSql(table, row) {
  
}`, solution: `function insertSql(table, row) {
  const keys = Object.keys(row);
  return [
    \`INSERT INTO \${table} (\${keys.join(', ')}) VALUES (\${keys.map((_, i) => \`$\${i + 1}\`).join(', ')})\`,
    Object.values(row),
  ];
}`, test: `return jsx({"f":"insertSql","args":["'todos', { text: 'Tea', done: false }","'users', { name: 'Asha' }"]},["[\\"INSERT INTO todos (text, done) VALUES ($1, $2)\\", [\\"Tea\\", false]]","[\\"INSERT INTO users (name) VALUES ($1)\\", [\\"Asha\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`updateSql\`. \`['UPDATE users SET name = $1, city = $2 WHERE id = $3', ['A', 'Goa', 7]]\` from the table, the id and the changes.

- \`updateSql('users', 7, { name: 'A', city: 'Goa' })\` → \`["UPDATE users SET name = $1, city = $2 WHERE id = $3", ["A", "Goa", 7]]\`
- \`updateSql('todos', 1, { done: true })\` → \`["UPDATE todos SET done = $1 WHERE id = $2", [true, 1]]\``, hi: `Function \`updateSql\` likho. Table, id aur badlaav se \`['UPDATE users SET name = $1, city = $2 WHERE id = $3', ['A', 'Goa', 7]]\`.

- \`updateSql('users', 7, { name: 'A', city: 'Goa' })\` → \`["UPDATE users SET name = $1, city = $2 WHERE id = $3", ["A", "Goa", 7]]\`
- \`updateSql('todos', 1, { done: true })\` → \`["UPDATE todos SET done = $1 WHERE id = $2", [true, 1]]\`` }, starter: `function updateSql(table, id, changes) {
  
}`, solution: `function updateSql(table, id, changes) {
  const keys = Object.keys(changes);
  return [
    \`UPDATE \${table} SET \${keys.map((k, i) => \`\${k} = $\${i + 1}\`).join(', ')} WHERE id = $\${keys.length + 1}\`,
    [...Object.values(changes), id],
  ];
}`, test: `return jsx({"f":"updateSql","args":["'users', 7, { name: 'A', city: 'Goa' }","'todos', 1, { done: true }"]},["[\\"UPDATE users SET name = $1, city = $2 WHERE id = $3\\", [\\"A\\", \\"Goa\\", 7]]","[\\"UPDATE todos SET done = $1 WHERE id = $2\\", [true, 1]]"]);` } },
    { exercise: { task: { en: `Write the function \`orderBy\`. A sort wish from an address such as \`'-marks'\` → \`'ORDER BY marks DESC'\`, \`'name'\` → \`'ORDER BY name ASC'\`. A column that is not in the list \`allowed\` gives \`''\`.

- \`orderBy('-marks', ['name', 'marks'])\` → \`"ORDER BY marks DESC"\`
- \`orderBy('name', ['name', 'marks'])\` → \`"ORDER BY name ASC"\``, hi: `Function \`orderBy\` likho. Address se sort \`'-marks'\` → \`'ORDER BY marks DESC'\`, \`'name'\` → \`'ORDER BY name ASC'\`. \`allowed\` list mein na ho toh \`''\`.

- \`orderBy('-marks', ['name', 'marks'])\` → \`"ORDER BY marks DESC"\`
- \`orderBy('name', ['name', 'marks'])\` → \`"ORDER BY name ASC"\`` }, starter: `function orderBy(sort, allowed) {
  
}`, solution: `function orderBy(sort, allowed) {
  const down = sort.startsWith('-');
  const column = down ? sort.slice(1) : sort;
  return allowed.includes(column)
    ? \`ORDER BY \${column} \${down ? 'DESC' : 'ASC'}\`
    : '';
}`, test: `return jsx({"f":"orderBy","args":["'-marks', ['name', 'marks']","'name', ['name', 'marks']","'id; DROP TABLE users', ['name']"]},["\\"ORDER BY marks DESC\\"","\\"ORDER BY name ASC\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`likeSafe\`. Text for \`LIKE\` that means exactly these signs: put a backslash before \`%\`, \`_\` and backslash itself, then \`%\` around it.

- \`likeSafe('50%')\` → \`"%50\\\\%%"\`
- \`likeSafe('a_b')\` → \`"%a\\\\_b%"\``, hi: `Function \`likeSafe\` likho. \`LIKE\` ke liye text jo theek yahi signs matlab: \`%\`, \`_\` aur backslash se pehle backslash, phir dono taraf \`%\`.

- \`likeSafe('50%')\` → \`"%50\\\\%%"\`
- \`likeSafe('a_b')\` → \`"%a\\\\_b%"\`` }, starter: `function likeSafe(text) {
  
}`, solution: `function likeSafe(text) {
  return \`%\${text.replace(/[\\\\%_]/g, '\\\\$&')}%\`;
}`, test: `return jsx({"f":"likeSafe","args":["'50%'","'a_b'","'tea'"]},["\\"%50\\\\\\\\%%\\"","\\"%a\\\\\\\\_b%\\"","\\"%tea%\\""]);` } },
    { exercise: { task: { en: `Write the function \`rowsToTree\`. A join gives flat rows. Build orders with their items: \`[{ id, items: [names] }]\`, in the order of appearance.

- \`rowsToTree([{ id: 1, item: 'Pen' }, { id: 1, item: 'Mug' }, { id: 2, item: 'Pen' }])\` → \`[{ id: 1, items: ["Pen", "Mug"] }, { id: 2, items: ["Pen"] }]\`
- \`rowsToTree([])\` → \`[]\``, hi: `Function \`rowsToTree\` likho. Join flat rows deta hai. Orders banao items ke saath: \`[{ id, items: [names] }]\`, aane ke order mein.

- \`rowsToTree([{ id: 1, item: 'Pen' }, { id: 1, item: 'Mug' }, { id: 2, item: 'Pen' }])\` → \`[{ id: 1, items: ["Pen", "Mug"] }, { id: 2, items: ["Pen"] }]\`
- \`rowsToTree([])\` → \`[]\`` }, starter: `function rowsToTree(rows) {
  
}`, solution: `function rowsToTree(rows) {
  const m = new Map();
  for (const { id, item } of rows) {
    if (!m.has(id)) m.set(id, { id, items: [] });
    m.get(id).items.push(item);
  }
  return [...m.values()];
}`, test: `return jsx({"f":"rowsToTree","args":["[{ id: 1, item: 'Pen' }, { id: 1, item: 'Mug' }, { id: 2, item: 'Pen' }]","[]"]},["[{ id: 1, items: [\\"Pen\\", \\"Mug\\"] }, { id: 2, items: [\\"Pen\\"] }]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`snakeToCamel\`. Databases like \`student_id\`, JavaScript likes \`studentId\`. Change all keys of a row.

- \`snakeToCamel({ student_id: 1, first_name: 'A' })\` → \`{ studentId: 1, firstName: "A" }\`
- \`snakeToCamel({ id: 5 })\` → \`{ id: 5 }\``, hi: `Function \`snakeToCamel\` likho. Database ko \`student_id\` pasand, JavaScript ko \`studentId\`. Row ki saari keys badlo.

- \`snakeToCamel({ student_id: 1, first_name: 'A' })\` → \`{ studentId: 1, firstName: "A" }\`
- \`snakeToCamel({ id: 5 })\` → \`{ id: 5 }\`` }, starter: `function snakeToCamel(row) {
  
}`, solution: `function snakeToCamel(row) {
  return Object.fromEntries(
    Object.entries(row).map(([k, v]) => [
      k.replace(/_([a-z])/g, (_, c) => c.toUpperCase()),
      v,
    ]),
  );
}`, test: `return jsx({"f":"snakeToCamel","args":["{ student_id: 1, first_name: 'A' }","{ id: 5 }"]},[["{ studentId: 1, firstName: \\"A\\" }","{ firstName: \\"A\\", studentId: 1 }"],"{ id: 5 }"]);` } },
    { quiz: [{ q: { en: `\`db.query("SELECT * FROM users WHERE name = '" + name + "'")\`. What is the problem?`, hi: `\`db.query("SELECT * FROM users WHERE name = '" + name + "'")\`. Problem kya?` }, options: [{ en: 'A clever "name" can change the query: SQL injection', hi: 'Chalaak "naam" query badal sakta hai: SQL injection' }, { en: 'It is slow', hi: 'Slow hai' }, { en: '`+` is forbidden', hi: '`+` mana hai' }], answer: 0, why: { en: 'Use a parameter: `WHERE name = $1`.', hi: 'Parameter lo: `WHERE name = $1`.' } }] },
  ],
};
