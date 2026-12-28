export default {
  id: 'js-ps-sql',
  title: { en: 'What SQL does, done with lists', hi: 'Jo SQL karta hai, lists se karo' },
  blocks: [
    { en: `Tables arrive in JavaScript as lists of objects. Knowing both, you can decide what the **database** does (filter, join, sum: always there if the table is big) and what the page does (sort 50 visible rows).

| SQL | JavaScript |
|---|---|
| \`SELECT name\` | \`.map((r) => r.name)\` |
| \`WHERE marks > 50\` | \`.filter((r) => r.marks > 50)\` |
| \`ORDER BY marks DESC\` | \`.toSorted((a, b) => b.marks - a.marks)\` |
| \`LIMIT 10 OFFSET 20\` | \`.slice(20, 30)\` |
| \`COUNT(*)\`, \`SUM(x)\` | \`.length\`, \`.reduce(…)\` |
| \`GROUP BY city\` | \`Map.groupBy(rows, (r) => r.city)\` |
| \`DISTINCT\` | \`new Set(…)\` |
| \`JOIN\` | a \`Map\` from id to row, then \`map\` |

In the tasks: write a function that gives what the query gives. Tables: \`students(id, name, city, marks)\`, \`orders(id, student_id, amount)\`.`, hi: `Tables JavaScript mein objects ki lists ban kar aate hain. Dono aate hon toh tay kar sakte ho **database** kya kare (filter, join, sum: table badi ho toh hamesha wahan) aur page kya kare (50 dikhti rows sort).

| SQL | JavaScript |
|---|---|
| \`SELECT name\` | \`.map((r) => r.name)\` |
| \`WHERE marks > 50\` | \`.filter((r) => r.marks > 50)\` |
| \`ORDER BY marks DESC\` | \`.toSorted((a, b) => b.marks - a.marks)\` |
| \`LIMIT 10 OFFSET 20\` | \`.slice(20, 30)\` |
| \`COUNT(*)\`, \`SUM(x)\` | \`.length\`, \`.reduce(…)\` |
| \`GROUP BY city\` | \`Map.groupBy(rows, (r) => r.city)\` |
| \`DISTINCT\` | \`new Set(…)\` |
| \`JOIN\` | id se row ka \`Map\`, phir \`map\` |

Tasks: jo query deti hai wahi dene wala function likho. Tables: \`students(id, name, city, marks)\`, \`orders(id, student_id, amount)\`.` },
    { exercise: { task: { en: `Write the function \`sqlWhere\`. \`SELECT name FROM students WHERE city = 'Pune' AND marks >= 50\`

- \`sqlWhere([])\` → \`[]\``, hi: `Function \`sqlWhere\` likho. \`SELECT name FROM students WHERE city = 'Pune' AND marks >= 50\`

- \`sqlWhere([])\` → \`[]\`` }, starter: `function sqlWhere(students) {
  
}`, solution: `function sqlWhere(students) {
  return students
    .filter((s) => s.city === 'Pune' && s.marks >= 50)
    .map((s) => s.name);
}`, test: `return jsx({"f":"sqlWhere","args":["[{ name: 'A', city: 'Pune', marks: 50 }, { name: 'B', city: 'Goa', marks: 90 }, { name: 'C', city: 'Pune', marks: 40 }]","[]"]},["[\\"A\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlTop\`. \`SELECT name, marks FROM students ORDER BY marks DESC, name LIMIT 2\`

- \`sqlTop([{ id: 1, name: 'B', marks: 5 }, { id: 2, name: 'A', marks: 5 }, { id: 3, name: 'C', marks: 9 }])\` → \`[{ name: "C", marks: 9 }, { name: "A", marks: 5 }]\`
- \`sqlTop([{ id: 1, name: 'X', marks: 1 }])\` → \`[{ name: "X", marks: 1 }]\``, hi: `Function \`sqlTop\` likho. \`SELECT name, marks FROM students ORDER BY marks DESC, name LIMIT 2\`

- \`sqlTop([{ id: 1, name: 'B', marks: 5 }, { id: 2, name: 'A', marks: 5 }, { id: 3, name: 'C', marks: 9 }])\` → \`[{ name: "C", marks: 9 }, { name: "A", marks: 5 }]\`
- \`sqlTop([{ id: 1, name: 'X', marks: 1 }])\` → \`[{ name: "X", marks: 1 }]\`` }, starter: `function sqlTop(students) {
  
}`, solution: `function sqlTop(students) {
  return students
    .toSorted((a, b) => b.marks - a.marks || a.name.localeCompare(b.name))
    .slice(0, 2)
    .map(({ name, marks }) => ({ name, marks }));
}`, test: `return jsx({"f":"sqlTop","args":["[{ id: 1, name: 'B', marks: 5 }, { id: 2, name: 'A', marks: 5 }, { id: 3, name: 'C', marks: 9 }]","[{ id: 1, name: 'X', marks: 1 }]"]},[["[{ name: \\"C\\", marks: 9 }, { name: \\"A\\", marks: 5 }]","[{ marks: 9, name: \\"C\\" }, { marks: 5, name: \\"A\\" }]"],["[{ name: \\"X\\", marks: 1 }]","[{ marks: 1, name: \\"X\\" }]"]]);` } },
    { exercise: { task: { en: `Write the function \`sqlGroup\`. \`SELECT city, COUNT(*) AS n, AVG(marks) AS avg FROM students GROUP BY city ORDER BY city\`

- \`sqlGroup([{ city: 'Pune', marks: 50 }, { city: 'Goa', marks: 90 }, { city: 'Pune', marks: 40 }])\` → \`[{ city: "Goa", n: 1, avg: 90 }, { city: "Pune", n: 2, avg: 45 }]\`
- \`sqlGroup([])\` → \`[]\``, hi: `Function \`sqlGroup\` likho. \`SELECT city, COUNT(*) AS n, AVG(marks) AS avg FROM students GROUP BY city ORDER BY city\`

- \`sqlGroup([{ city: 'Pune', marks: 50 }, { city: 'Goa', marks: 90 }, { city: 'Pune', marks: 40 }])\` → \`[{ city: "Goa", n: 1, avg: 90 }, { city: "Pune", n: 2, avg: 45 }]\`
- \`sqlGroup([])\` → \`[]\`` }, starter: `function sqlGroup(students) {
  
}`, solution: `function sqlGroup(students) {
  return [...Map.groupBy(students, (s) => s.city)]
    .map(([city, rows]) => ({
      city,
      n: rows.length,
      avg: rows.reduce((a, r) => a + r.marks, 0) / rows.length,
    }))
    .sort((a, b) => a.city.localeCompare(b.city));
}`, test: `return jsx({"f":"sqlGroup","args":["[{ city: 'Pune', marks: 50 }, { city: 'Goa', marks: 90 }, { city: 'Pune', marks: 40 }]","[]"]},[["[{ city: \\"Goa\\", n: 1, avg: 90 }, { city: \\"Pune\\", n: 2, avg: 45 }]","[{ avg: 90, city: \\"Goa\\", n: 1 }, { avg: 45, city: \\"Pune\\", n: 2 }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlHaving\`. \`SELECT city FROM students GROUP BY city HAVING COUNT(*) >= 2 ORDER BY city\`

- \`sqlHaving([{ city: 'Pune' }, { city: 'Goa' }, { city: 'Pune' }, { city: 'Agra' }, { city: 'Agra' }])\` → \`["Agra", "Pune"]\`
- \`sqlHaving([{ city: 'Goa' }])\` → \`[]\``, hi: `Function \`sqlHaving\` likho. \`SELECT city FROM students GROUP BY city HAVING COUNT(*) >= 2 ORDER BY city\`

- \`sqlHaving([{ city: 'Pune' }, { city: 'Goa' }, { city: 'Pune' }, { city: 'Agra' }, { city: 'Agra' }])\` → \`["Agra", "Pune"]\`
- \`sqlHaving([{ city: 'Goa' }])\` → \`[]\`` }, starter: `function sqlHaving(students) {
  
}`, solution: `function sqlHaving(students) {
  return [...Map.groupBy(students, (s) => s.city)]
    .filter(([, rows]) => rows.length >= 2)
    .map(([city]) => city)
    .sort();
}`, test: `return jsx({"f":"sqlHaving","args":["[{ city: 'Pune' }, { city: 'Goa' }, { city: 'Pune' }, { city: 'Agra' }, { city: 'Agra' }]","[{ city: 'Goa' }]"]},["[\\"Agra\\", \\"Pune\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlJoin\`. \`SELECT s.name, o.amount FROM orders o JOIN students s ON s.id = o.student_id ORDER BY o.id\`

- \`sqlJoin([], [])\` → \`[]\``, hi: `Function \`sqlJoin\` likho. \`SELECT s.name, o.amount FROM orders o JOIN students s ON s.id = o.student_id ORDER BY o.id\`

- \`sqlJoin([], [])\` → \`[]\`` }, starter: `function sqlJoin(students, orders) {
  
}`, solution: `function sqlJoin(students, orders) {
  const byId = new Map(students.map((s) => [s.id, s]));
  return orders
    .filter((o) => byId.has(o.student_id))
    .sort((a, b) => a.id - b.id)
    .map((o) => ({ name: byId.get(o.student_id).name, amount: o.amount }));
}`, test: `return jsx({"f":"sqlJoin","args":["[{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ id: 2, student_id: 1, amount: 50 }, { id: 1, student_id: 2, amount: 70 }, { id: 3, student_id: 9, amount: 5 }]","[], []"]},[["[{ name: \\"B\\", amount: 70 }, { name: \\"A\\", amount: 50 }]","[{ amount: 70, name: \\"B\\" }, { amount: 50, name: \\"A\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlLeft\`. \`SELECT s.name, COALESCE(SUM(o.amount), 0) AS total FROM students s LEFT JOIN orders o ON o.student_id = s.id GROUP BY s.id ORDER BY s.id\`

- \`sqlLeft([{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ student_id: 1, amount: 50 }, { student_id: 1, amount: 20 }])\` → \`[{ name: "A", total: 70 }, { name: "B", total: 0 }]\`
- \`sqlLeft([], [{ student_id: 1, amount: 5 }])\` → \`[]\``, hi: `Function \`sqlLeft\` likho. \`SELECT s.name, COALESCE(SUM(o.amount), 0) AS total FROM students s LEFT JOIN orders o ON o.student_id = s.id GROUP BY s.id ORDER BY s.id\`

- \`sqlLeft([{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ student_id: 1, amount: 50 }, { student_id: 1, amount: 20 }])\` → \`[{ name: "A", total: 70 }, { name: "B", total: 0 }]\`
- \`sqlLeft([], [{ student_id: 1, amount: 5 }])\` → \`[]\`` }, starter: `function sqlLeft(students, orders) {
  
}`, solution: `function sqlLeft(students, orders) {
  const sums = new Map();
  for (const o of orders)
    sums.set(o.student_id, (sums.get(o.student_id) ?? 0) + o.amount);
  return students
    .toSorted((a, b) => a.id - b.id)
    .map((s) => ({ name: s.name, total: sums.get(s.id) ?? 0 }));
}`, test: `return jsx({"f":"sqlLeft","args":["[{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ student_id: 1, amount: 50 }, { student_id: 1, amount: 20 }]","[], [{ student_id: 1, amount: 5 }]"]},["[{ name: \\"A\\", total: 70 }, { name: \\"B\\", total: 0 }]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlNotExists\`. \`SELECT name FROM students s WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.student_id = s.id)\`

- \`sqlNotExists([{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ student_id: 1 }])\` → \`["B"]\`
- \`sqlNotExists([{ id: 5, name: 'Z' }], [])\` → \`["Z"]\``, hi: `Function \`sqlNotExists\` likho. \`SELECT name FROM students s WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.student_id = s.id)\`

- \`sqlNotExists([{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ student_id: 1 }])\` → \`["B"]\`
- \`sqlNotExists([{ id: 5, name: 'Z' }], [])\` → \`["Z"]\`` }, starter: `function sqlNotExists(students, orders) {
  
}`, solution: `function sqlNotExists(students, orders) {
  const ids = new Set(orders.map((o) => o.student_id));
  return students.filter((s) => !ids.has(s.id)).map((s) => s.name);
}`, test: `return jsx({"f":"sqlNotExists","args":["[{ id: 1, name: 'A' }, { id: 2, name: 'B' }], [{ student_id: 1 }]","[{ id: 5, name: 'Z' }], []"]},["[\\"B\\"]","[\\"Z\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlLike\`. \`SELECT name FROM students WHERE name LIKE 'A%' OR name LIKE '%a'\` (big and small letters count here)

- \`sqlLike([{ name: 'Asha' }, { name: 'Dev' }, { name: 'Tara' }, { name: 'Arjun' }])\` → \`["Asha", "Tara", "Arjun"]\`
- \`sqlLike([{ name: 'Om' }])\` → \`[]\``, hi: `Function \`sqlLike\` likho. \`SELECT name FROM students WHERE name LIKE 'A%' OR name LIKE '%a'\` (yahan bade-chhote akshar alag)

- \`sqlLike([{ name: 'Asha' }, { name: 'Dev' }, { name: 'Tara' }, { name: 'Arjun' }])\` → \`["Asha", "Tara", "Arjun"]\`
- \`sqlLike([{ name: 'Om' }])\` → \`[]\`` }, starter: `function sqlLike(students) {
  
}`, solution: `function sqlLike(students) {
  return students
    .map((s) => s.name)
    .filter((n) => n.startsWith('A') || n.endsWith('a'));
}`, test: `return jsx({"f":"sqlLike","args":["[{ name: 'Asha' }, { name: 'Dev' }, { name: 'Tara' }, { name: 'Arjun' }]","[{ name: 'Om' }]"]},["[\\"Asha\\", \\"Tara\\", \\"Arjun\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlCase\`. \`SELECT name, CASE WHEN marks >= 80 THEN 'A' WHEN marks >= 50 THEN 'B' ELSE 'C' END AS grade FROM students\`

- \`sqlCase([{ name: 'X', marks: 80 }, { name: 'Y', marks: 79 }, { name: 'Z', marks: 10 }])\` → \`[{ name: "X", grade: "A" }, { name: "Y", grade: "B" }, { name: "Z", grade: "C" }]\`
- \`sqlCase([])\` → \`[]\``, hi: `Function \`sqlCase\` likho. \`SELECT name, CASE WHEN marks >= 80 THEN 'A' WHEN marks >= 50 THEN 'B' ELSE 'C' END AS grade FROM students\`

- \`sqlCase([{ name: 'X', marks: 80 }, { name: 'Y', marks: 79 }, { name: 'Z', marks: 10 }])\` → \`[{ name: "X", grade: "A" }, { name: "Y", grade: "B" }, { name: "Z", grade: "C" }]\`
- \`sqlCase([])\` → \`[]\`` }, starter: `function sqlCase(students) {
  
}`, solution: `function sqlCase(students) {
  return students.map(({ name, marks }) => ({
    name,
    grade: marks >= 80 ? 'A' : marks >= 50 ? 'B' : 'C',
  }));
}`, test: `return jsx({"f":"sqlCase","args":["[{ name: 'X', marks: 80 }, { name: 'Y', marks: 79 }, { name: 'Z', marks: 10 }]","[]"]},[["[{ name: \\"X\\", grade: \\"A\\" }, { name: \\"Y\\", grade: \\"B\\" }, { name: \\"Z\\", grade: \\"C\\" }]","[{ grade: \\"A\\", name: \\"X\\" }, { grade: \\"B\\", name: \\"Y\\" }, { grade: \\"C\\", name: \\"Z\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlRank\`. \`SELECT name, RANK() OVER (ORDER BY marks DESC) AS place FROM students ORDER BY place, name\`

- \`sqlRank([{ name: 'A', marks: 90 }, { name: 'C', marks: 80 }, { name: 'B', marks: 90 }])\` → \`[{ name: "A", place: 1 }, { name: "B", place: 1 }, { name: "C", place: 3 }]\`
- \`sqlRank([{ name: 'Z', marks: 1 }])\` → \`[{ name: "Z", place: 1 }]\``, hi: `Function \`sqlRank\` likho. \`SELECT name, RANK() OVER (ORDER BY marks DESC) AS place FROM students ORDER BY place, name\`

- \`sqlRank([{ name: 'A', marks: 90 }, { name: 'C', marks: 80 }, { name: 'B', marks: 90 }])\` → \`[{ name: "A", place: 1 }, { name: "B", place: 1 }, { name: "C", place: 3 }]\`
- \`sqlRank([{ name: 'Z', marks: 1 }])\` → \`[{ name: "Z", place: 1 }]\`` }, starter: `function sqlRank(students) {
  
}`, solution: `function sqlRank(students) {
  return students
    .map((s) => ({
      name: s.name,
      place: 1 + students.filter((x) => x.marks > s.marks).length,
    }))
    .sort((a, b) => a.place - b.place || a.name.localeCompare(b.name));
}`, test: `return jsx({"f":"sqlRank","args":["[{ name: 'A', marks: 90 }, { name: 'C', marks: 80 }, { name: 'B', marks: 90 }]","[{ name: 'Z', marks: 1 }]"]},["[{ name: \\"A\\", place: 1 }, { name: \\"B\\", place: 1 }, { name: \\"C\\", place: 3 }]","[{ name: \\"Z\\", place: 1 }]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlRunning\`. \`SELECT id, SUM(amount) OVER (ORDER BY id) AS total FROM orders\`

- \`sqlRunning([{ id: 2, amount: 5 }, { id: 1, amount: 10 }, { id: 3, amount: 1 }])\` → \`[{ id: 1, total: 10 }, { id: 2, total: 15 }, { id: 3, total: 16 }]\`
- \`sqlRunning([])\` → \`[]\``, hi: `Function \`sqlRunning\` likho. \`SELECT id, SUM(amount) OVER (ORDER BY id) AS total FROM orders\`

- \`sqlRunning([{ id: 2, amount: 5 }, { id: 1, amount: 10 }, { id: 3, amount: 1 }])\` → \`[{ id: 1, total: 10 }, { id: 2, total: 15 }, { id: 3, total: 16 }]\`
- \`sqlRunning([])\` → \`[]\`` }, starter: `function sqlRunning(orders) {
  
}`, solution: `function sqlRunning(orders) {
  let total = 0;
  return orders
    .toSorted((a, b) => a.id - b.id)
    .map(({ id, amount }) => ({ id, total: (total += amount) }));
}`, test: 'return jsx({"f":"sqlRunning","args":["[{ id: 2, amount: 5 }, { id: 1, amount: 10 }, { id: 3, amount: 1 }]","[]"]},["[{ id: 1, total: 10 }, { id: 2, total: 15 }, { id: 3, total: 16 }]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`sqlLag\`. \`SELECT id, amount - LAG(amount) OVER (ORDER BY id) AS diff FROM orders\` (the first is \`null\`)

- \`sqlLag([{ id: 1, amount: 10 }, { id: 2, amount: 15 }, { id: 3, amount: 5 }])\` → \`[{ id: 1, diff: null }, { id: 2, diff: 5 }, { id: 3, diff: -10 }]\`
- \`sqlLag([{ id: 9, amount: 1 }])\` → \`[{ id: 9, diff: null }]\``, hi: `Function \`sqlLag\` likho. \`SELECT id, amount - LAG(amount) OVER (ORDER BY id) AS diff FROM orders\` (pehla \`null\`)

- \`sqlLag([{ id: 1, amount: 10 }, { id: 2, amount: 15 }, { id: 3, amount: 5 }])\` → \`[{ id: 1, diff: null }, { id: 2, diff: 5 }, { id: 3, diff: -10 }]\`
- \`sqlLag([{ id: 9, amount: 1 }])\` → \`[{ id: 9, diff: null }]\`` }, starter: `function sqlLag(orders) {
  
}`, solution: `function sqlLag(orders) {
  return orders
    .toSorted((a, b) => a.id - b.id)
    .map((o, i, l) => ({
      id: o.id,
      diff: i ? o.amount - l[i - 1].amount : null,
    }));
}`, test: 'return jsx({"f":"sqlLag","args":["[{ id: 1, amount: 10 }, { id: 2, amount: 15 }, { id: 3, amount: 5 }]","[{ id: 9, amount: 1 }]"]},[["[{ id: 1, diff: null }, { id: 2, diff: 5 }, { id: 3, diff: -10 }]","[{ diff: null, id: 1 }, { diff: 5, id: 2 }, { diff: -10, id: 3 }]"],["[{ id: 9, diff: null }]","[{ diff: null, id: 9 }]"]]);' } },
    { exercise: { task: { en: `Write the function \`sqlUnion\`. \`SELECT city FROM a UNION SELECT city FROM b ORDER BY city\`

- \`sqlUnion([{ city: 'Pune' }, { city: 'Goa' }], [{ city: 'Goa' }, { city: 'Agra' }])\` → \`["Agra", "Goa", "Pune"]\`
- \`sqlUnion([], [])\` → \`[]\``, hi: `Function \`sqlUnion\` likho. \`SELECT city FROM a UNION SELECT city FROM b ORDER BY city\`

- \`sqlUnion([{ city: 'Pune' }, { city: 'Goa' }], [{ city: 'Goa' }, { city: 'Agra' }])\` → \`["Agra", "Goa", "Pune"]\`
- \`sqlUnion([], [])\` → \`[]\`` }, starter: `function sqlUnion(a, b) {
  
}`, solution: `function sqlUnion(a, b) {
  return [...new Set([...a, ...b].map((r) => r.city))].sort();
}`, test: `return jsx({"f":"sqlUnion","args":["[{ city: 'Pune' }, { city: 'Goa' }], [{ city: 'Goa' }, { city: 'Agra' }]","[], []"]},["[\\"Agra\\", \\"Goa\\", \\"Pune\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlSecond\`. \`SELECT MAX(marks) FROM students WHERE marks < (SELECT MAX(marks) FROM students)\` (nothing there: \`null\`)

- \`sqlSecond([{ marks: 5 }, { marks: 9 }, { marks: 9 }, { marks: 7 }])\` → \`7\`
- \`sqlSecond([{ marks: 1 }])\` → \`null\``, hi: `Function \`sqlSecond\` likho. \`SELECT MAX(marks) FROM students WHERE marks < (SELECT MAX(marks) FROM students)\` (kuch nahi: \`null\`)

- \`sqlSecond([{ marks: 5 }, { marks: 9 }, { marks: 9 }, { marks: 7 }])\` → \`7\`
- \`sqlSecond([{ marks: 1 }])\` → \`null\`` }, starter: `function sqlSecond(students) {
  
}`, solution: `function sqlSecond(students) {
  const m = [...new Set(students.map((s) => s.marks))].sort(
    (a, b) => b - a,
  );
  return m[1] ?? null;
}`, test: 'return jsx({"f":"sqlSecond","args":["[{ marks: 5 }, { marks: 9 }, { marks: 9 }, { marks: 7 }]","[{ marks: 1 }]"]},["7","null"]);' } },
    { exercise: { task: { en: `Write the function \`sqlUpdate\`. \`UPDATE students SET marks = marks + 5 WHERE city = 'Goa'\` (give the new list, the old one stays)

- \`sqlUpdate([{ id: 1, city: 'Goa', marks: 50 }, { id: 2, city: 'Pune', marks: 60 }])\` → \`[{ id: 1, city: "Goa", marks: 55 }, { id: 2, city: "Pune", marks: 60 }]\`
- \`sqlUpdate([])\` → \`[]\``, hi: `Function \`sqlUpdate\` likho. \`UPDATE students SET marks = marks + 5 WHERE city = 'Goa'\` (nayi list do, purani na badle)

- \`sqlUpdate([{ id: 1, city: 'Goa', marks: 50 }, { id: 2, city: 'Pune', marks: 60 }])\` → \`[{ id: 1, city: "Goa", marks: 55 }, { id: 2, city: "Pune", marks: 60 }]\`
- \`sqlUpdate([])\` → \`[]\`` }, starter: `function sqlUpdate(students) {
  
}`, solution: `function sqlUpdate(students) {
  return students.map((s) =>
    s.city === 'Goa' ? { ...s, marks: s.marks + 5 } : s,
  );
}`, test: `return jsx({"f":"sqlUpdate","args":["[{ id: 1, city: 'Goa', marks: 50 }, { id: 2, city: 'Pune', marks: 60 }]","[]"]},[["[{ id: 1, city: \\"Goa\\", marks: 55 }, { id: 2, city: \\"Pune\\", marks: 60 }]","[{ city: \\"Goa\\", id: 1, marks: 55 }, { city: \\"Pune\\", id: 2, marks: 60 }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`sqlPivot\`. \`SELECT city, SUM(CASE WHEN paid THEN amount END) AS paid, SUM(CASE WHEN NOT paid THEN amount END) AS open …  GROUP BY city\` with 0 instead of NULL, as an object \`{ Goa: { paid, open } }\`

- \`sqlPivot([])\` → \`{}\``, hi: `Function \`sqlPivot\` likho. \`SELECT city, SUM(CASE WHEN paid THEN amount END) AS paid, SUM(CASE WHEN NOT paid THEN amount END) AS open … GROUP BY city\`, NULL ki jagah 0, object \`{ Goa: { paid, open } }\`

- \`sqlPivot([])\` → \`{}\`` }, starter: `function sqlPivot(rows) {
  
}`, solution: `function sqlPivot(rows) {
  const out = {};
  for (const r of rows) {
    out[r.city] ??= { paid: 0, open: 0 };
    out[r.city][r.paid ? 'paid' : 'open'] += r.amount;
  }
  return out;
}`, test: `return jsx({"f":"sqlPivot","args":["[{ city: 'Goa', amount: 5, paid: true }, { city: 'Goa', amount: 7, paid: false }, { city: 'Agra', amount: 2, paid: true }]","[]"]},[["{ Goa: { paid: 5, open: 7 }, Agra: { paid: 2, open: 0 } }","{ Agra: { open: 0, paid: 2 }, Goa: { open: 7, paid: 5 } }"],"{}"]);` } },
  ],
};
