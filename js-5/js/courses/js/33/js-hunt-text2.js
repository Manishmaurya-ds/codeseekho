export default {
  id: 'js-hunt-text2',
  title: { en: 'Bug hunt: cut in the wrong place (2)', hi: 'Bug hunt: Galat jagah kaata (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`frostNights\`: Nights with a forecast below \`limit\` degrees: dates; the warning goes out the evening before (ISO, one day earlier).

\`frostNights({ '2026-01-05': 1, '2026-01-06': 6 }, 3)\` gives \`["2026-01-04T"]\`. It should give \`["2026-01-04"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`frostNights\`: \`limit\` se kam forecast wali raatein: warning ek din pehle ki shaam (ISO, ek din pehle).

\`frostNights({ '2026-01-05': 1, '2026-01-06': 6 }, 3)\` \`["2026-01-04T"]\` deta hai. Hona chahiye \`["2026-01-04"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function frostNights(f, limit) {
  return Object.entries(f)
    .filter(([, t]) => t < limit)
    .map(([d]) =>
      new Date(Date.parse(d) - 864e5).toISOString().slice(0, 11),
    );
}`, solution: `function frostNights(f, limit) {
  return Object.entries(f)
    .filter(([, t]) => t < limit)
    .map(([d]) =>
      new Date(Date.parse(d) - 864e5).toISOString().slice(0, 10),
    );
}`, test: `return jsx({"f":"frostNights","args":["{ '2026-01-05': 1, '2026-01-06': 6 }, 3","{}, 0"]},["[\\"2026-01-04\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sqlTop\`: \`SELECT name, marks FROM students ORDER BY marks DESC, name LIMIT 2\`

\`sqlTop([{ id: 1, name: 'B', marks: 5 }, { id: 2, name: 'A', marks: 5 }, { id: 3, name: 'C', marks: 9 }])\` gives \`[{ name: "C", marks: 9 }, { name: "A", marks: 5 }, { name: "B", marks: 5 }]\`. It should give \`[{ name: "C", marks: 9 }, { name: "A", marks: 5 }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sqlTop\`: \`SELECT name, marks FROM students ORDER BY marks DESC, name LIMIT 2\`

\`sqlTop([{ id: 1, name: 'B', marks: 5 }, { id: 2, name: 'A', marks: 5 }, { id: 3, name: 'C', marks: 9 }])\` \`[{ name: "C", marks: 9 }, { name: "A", marks: 5 }, { name: "B", marks: 5 }]\` deta hai. Hona chahiye \`[{ name: "C", marks: 9 }, { name: "A", marks: 5 }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sqlTop(students) {
  return students
    .toSorted((a, b) => b.marks - a.marks || a.name.localeCompare(b.name))
    .slice(0, 3)
    .map(({ name, marks }) => ({ name, marks }));
}`, solution: `function sqlTop(students) {
  return students
    .toSorted((a, b) => b.marks - a.marks || a.name.localeCompare(b.name))
    .slice(0, 2)
    .map(({ name, marks }) => ({ name, marks }));
}`, test: `return jsx({"f":"sqlTop","args":["[{ id: 1, name: 'B', marks: 5 }, { id: 2, name: 'A', marks: 5 }, { id: 3, name: 'C', marks: 9 }]","[{ id: 1, name: 'X', marks: 1 }]"]},[["[{ name: \\"C\\", marks: 9 }, { name: \\"A\\", marks: 5 }]","[{ marks: 9, name: \\"C\\" }, { marks: 5, name: \\"A\\" }]"],["[{ name: \\"X\\", marks: 1 }]","[{ marks: 1, name: \\"X\\" }]"]]);` } },
    { exercise: { task: { en: `**Bug report.** \`cspHeader\`: From \`{ script: ['self', 'https://cdn.in'], img: ['*'] }\`: \`"script-src 'self' https://cdn.in; img-src *"\` (\`self\` and \`none\` in quotes).

\`cspHeader({ script: ['self', 'https://cdn.in'], img: ['*'] })\` gives \`"script-src 'self' https://cdn.in,img-src *"\`. It should give \`"script-src 'self' https://cdn.in; img-src *"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cspHeader\`: \`{ script: ['self', 'https://cdn.in'], img: ['*'] }\` se: \`"script-src 'self' https://cdn.in; img-src *"\` (\`self\`, \`none\` quotes mein).

\`cspHeader({ script: ['self', 'https://cdn.in'], img: ['*'] })\` \`"script-src 'self' https://cdn.in,img-src *"\` deta hai. Hona chahiye \`"script-src 'self' https://cdn.in; img-src *"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cspHeader(o) {
  return Object.entries(o)
    .map(
      ([k, l]) =>
        \`\${k}-src \${l.map((x) => (/^(self|none)$/.test(x) ? \`'\${x}'\` : x)).join(' ')}\`,
    )
    .join();
}`, solution: `function cspHeader(o) {
  return Object.entries(o)
    .map(
      ([k, l]) =>
        \`\${k}-src \${l.map((x) => (/^(self|none)$/.test(x) ? \`'\${x}'\` : x)).join(' ')}\`,
    )
    .join('; ');
}`, test: `return jsx({"f":"cspHeader","args":["{ script: ['self', 'https://cdn.in'], img: ['*'] }","{ object: ['none'] }"]},["\\"script-src 'self' https://cdn.in; img-src *\\"","\\"object-src 'none'\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`bigDigits\`: Digits as 3 × 3 LCD: give the three lines for \`'10'\`-like texts; only \`0\`, \`1\`, \`7\` are needed. 0: \` _ \`, \`| |\`, \`|_|\`; 1: \`   \`, \`  |\`, \`  |\`; 7: \` _ \`, \`  |\`, \`  |\`.

\`bigDigits('10')\` gives \`["     _ ", "  | | |", "  | |_|"]\`. It should give \`["    _ ", "  || |", "  ||_|"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bigDigits\`: 3 × 3 LCD digits: teen lines do; sirf \`0\`, \`1\`, \`7\`. 0: \` _ \`, \`| |\`, \`|_|\`; 1: \`   \`, \`  |\`, \`  |\`; 7: \` _ \`, \`  |\`, \`  |\`.

\`bigDigits('10')\` \`["     _ ", "  | | |", "  | |_|"]\` deta hai. Hona chahiye \`["    _ ", "  || |", "  ||_|"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bigDigits(t) {
  const d = {
    0: [' _ ', '| |', '|_|'],
    1: ['   ', '  |', '  |'],
    7: [' _ ', '  |', '  |'],
  };
  return [0, 1, 2].map((r) => [...t].map((c) => d[c][r]).join(' '));
}`, solution: `function bigDigits(t) {
  const d = {
    0: [' _ ', '| |', '|_|'],
    1: ['   ', '  |', '  |'],
    7: [' _ ', '  |', '  |'],
  };
  return [0, 1, 2].map((r) => [...t].map((c) => d[c][r]).join(''));
}`, test: `return jsx({"f":"bigDigits","args":["'10'","'7'"]},["[\\"    _ \\", \\"  || |\\", \\"  ||_|\\"]","[\\" _ \\", \\"  |\\", \\"  |\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`receipt\`: Lines \`{ name, price }\`: name on the left, price with two digits on the right, \`width\` signs, dots between.

\`receipt([{ name: 'Tea', price: 20 }, { name: 'Cake', price: 45.5 }], 16)\` gives \`"Tea........20.00,Cake.......45.50"\`. It should give \`"Tea........20.00\\nCake.......45.50"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`receipt\`: Lines \`{ name, price }\`: naam baayein, price do digits daayein, \`width\` signs, beech mein dots.

\`receipt([{ name: 'Tea', price: 20 }, { name: 'Cake', price: 45.5 }], 16)\` \`"Tea........20.00,Cake.......45.50"\` deta hai. Hona chahiye \`"Tea........20.00\\nCake.......45.50"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function receipt(items, width) {
  return items
    .map(({ name, price }) => {
      const p = price.toFixed(2);
      return name + '.'.repeat(width - name.length - p.length) + p;
    })
    .join();
}`, solution: `function receipt(items, width) {
  return items
    .map(({ name, price }) => {
      const p = price.toFixed(2);
      return name + '.'.repeat(width - name.length - p.length) + p;
    })
    .join('\\n');
}`, test: `return jsx({"f":"receipt","args":["[{ name: 'Tea', price: 20 }, { name: 'Cake', price: 45.5 }], 16","[{ name: 'A', price: 1 }], 8"]},["\\"Tea........20.00\\\\nCake.......45.50\\"","\\"A...1.00\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`streak\`: A learner's days (any order, doubles possible): how many days in a row up to \`today\`?

\`streak(['2026-01-13', '2026-01-15', '2026-01-14', '2026-01-10'], '2026-01-15')\` gives \`0\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`streak\`: Learner ke din (koi bhi order, doubles ho sakte hain): \`today\` tak lagataar kitne din?

\`streak(['2026-01-13', '2026-01-15', '2026-01-14', '2026-01-10'], '2026-01-15')\` \`0\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function streak(days, today) {
  const set = new Set(days);
  let n = 0;
  let t = Date.parse(today);
  while (set.has(new Date(t).toISOString().slice(0, 11))) {
    n++;
    t -= 86400000;
  }
  return n;
}`, solution: `function streak(days, today) {
  const set = new Set(days);
  let n = 0;
  let t = Date.parse(today);
  while (set.has(new Date(t).toISOString().slice(0, 10))) {
    n++;
    t -= 86400000;
  }
  return n;
}`, test: `return jsx({"f":"streak","args":["['2026-01-13', '2026-01-15', '2026-01-14', '2026-01-10'], '2026-01-15'","['2026-01-01'], '2026-01-15'","[], '2026-01-15'"]},["3","0","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`orderBy\`: A sort wish from an address such as \`'-marks'\` → \`'ORDER BY marks DESC'\`, \`'name'\` → \`'ORDER BY name ASC'\`. A column that is not in the list \`allowed\` gives \`''\`.

\`orderBy('-marks', ['name', 'marks'])\` gives \`""\`. It should give \`"ORDER BY marks DESC"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`orderBy\`: Address se sort \`'-marks'\` → \`'ORDER BY marks DESC'\`, \`'name'\` → \`'ORDER BY name ASC'\`. \`allowed\` list mein na ho toh \`''\`.

\`orderBy('-marks', ['name', 'marks'])\` \`""\` deta hai. Hona chahiye \`"ORDER BY marks DESC"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function orderBy(sort, allowed) {
  const down = sort.startsWith('-');
  const column = down ? sort.slice(2) : sort;
  return allowed.includes(column)
    ? \`ORDER BY \${column} \${down ? 'DESC' : 'ASC'}\`
    : '';
}`, solution: `function orderBy(sort, allowed) {
  const down = sort.startsWith('-');
  const column = down ? sort.slice(1) : sort;
  return allowed.includes(column)
    ? \`ORDER BY \${column} \${down ? 'DESC' : 'ASC'}\`
    : '';
}`, test: `return jsx({"f":"orderBy","args":["'-marks', ['name', 'marks']","'name', ['name', 'marks']","'id; DROP TABLE users', ['name']"]},["\\"ORDER BY marks DESC\\"","\\"ORDER BY name ASC\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`secondSaturday\`: The ISO date of the second Saturday of a month (banks are closed).

\`secondSaturday(2026, 8)\` gives \`"2026-08-8"\`. It should give \`"2026-08-08"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`secondSaturday\`: Mahine ke doosre Saturday ki ISO date (banks band).

\`secondSaturday(2026, 8)\` \`"2026-08-8"\` deta hai. Hona chahiye \`"2026-08-08"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function secondSaturday(year, month) {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const d = 1 + ((6 - first + 7) % 7) + 7;
  return \`\${year}-\${String(month).padStart(2, '0')}-\${String(d).padStart(1, '0')}\`;
}`, solution: `function secondSaturday(year, month) {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const d = 1 + ((6 - first + 7) % 7) + 7;
  return \`\${year}-\${String(month).padStart(2, '0')}-\${String(d).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"secondSaturday","args":["2026, 1","2026, 8","2025, 2"]},["\\"2026-01-10\\"","\\"2026-08-08\\"","\\"2025-02-08\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`diffLines\`: A tiny \`git diff\`: lines only in the old text with \`-\`, only in the new one with \`+\` (first all old, then all new).

\`diffLines('a\\nb\\nc', 'a\\nc\\nd')\` gives \`["- a\\nb\\nc", "+ a", "+ c", "+ d"]\`. It should give \`["- b", "+ d"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`diffLines\`: Chhota \`git diff\`: sirf purane text ki lines \`-\`, sirf naye ki \`+\` (pehle purani, phir nayi).

\`diffLines('a\\nb\\nc', 'a\\nc\\nd')\` \`["- a\\nb\\nc", "+ a", "+ c", "+ d"]\` deta hai. Hona chahiye \`["- b", "+ d"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function diffLines(before, after) {
  const a = before.split(' ');
  const b = after.split('\\n');
  return [
    ...a.filter((l) => !b.includes(l)).map((l) => \`- \${l}\`),
    ...b.filter((l) => !a.includes(l)).map((l) => \`+ \${l}\`),
  ];
}`, solution: `function diffLines(before, after) {
  const a = before.split('\\n');
  const b = after.split('\\n');
  return [
    ...a.filter((l) => !b.includes(l)).map((l) => \`- \${l}\`),
    ...b.filter((l) => !a.includes(l)).map((l) => \`+ \${l}\`),
  ];
}`, test: `return jsx({"f":"diffLines","args":["'a\\\\nb\\\\nc', 'a\\\\nc\\\\nd'","'x', 'x'"]},["[\\"- b\\", \\"+ d\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`tideNext\`: High water every 12 h 25 min: the next one (minutes of the day) after \`now\`, last one at \`last\`. As \`'14:05'\`; the next day with \`' +1'\`.

\`tideNext(700, 1000)\` gives \`"0:05 +1"\`. It should give \`"00:05 +1"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tideNext\`: High tide har 12 h 25 min: \`now\` ke baad agla, aakhri \`last\` par (din ke minutes). \`'14:05'\`; agle din \`' +1'\`.

\`tideNext(700, 1000)\` \`"0:05 +1"\` deta hai. Hona chahiye \`"00:05 +1"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tideNext(last, now) {
  let t = last;
  while (t <= now) t += 745;
  const d = Math.floor(t / 1440);
  t %= 1440;
  return \`\${String(Math.floor(t / 60)).padStart(1, '0')}:\${String(t % 60).padStart(2, '0')}\${d ? \` +\${d}\` : ''}\`;
}`, solution: `function tideNext(last, now) {
  let t = last;
  while (t <= now) t += 745;
  const d = Math.floor(t / 1440);
  t %= 1440;
  return \`\${String(Math.floor(t / 60)).padStart(2, '0')}:\${String(t % 60).padStart(2, '0')}\${d ? \` +\${d}\` : ''}\`;
}`, test: 'return jsx({"f":"tideNext","args":["100, 200","700, 1000"]},["\\"14:05\\"","\\"00:05 +1\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`richText\`: Split a post into parts: \`[['text', 'Hi '], ['mention', 'asha'], ['tag', 'goa']]\` for \`@name\` and \`#tag\`.

\`richText('Hi @asha see #goa!')\` gives \`[["text", "Hi "], ["mention", "sha"], ["text", " see "], ["tag", "goa"], ["text", "!"]]\`. It should give \`[["text", "Hi "], ["mention", "asha"], ["text", " see "], ["tag", "goa"], ["text", "!"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`richText\`: Post ko hisson mein: \`@name\` aur \`#tag\` ke liye \`[['text', 'Hi '], ['mention', 'asha'], ['tag', 'goa']]\`.

\`richText('Hi @asha see #goa!')\` \`[["text", "Hi "], ["mention", "sha"], ["text", " see "], ["tag", "goa"], ["text", "!"]]\` deta hai. Hona chahiye \`[["text", "Hi "], ["mention", "asha"], ["text", " see "], ["tag", "goa"], ["text", "!"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function richText(t) {
  return t
    .split(/([@#]\\w+)/)
    .filter(Boolean)
    .map((p) =>
      /^@\\w/.test(p)
        ? ['mention', p.slice(2)]
        : /^#\\w/.test(p)
          ? ['tag', p.slice(1)]
          : ['text', p],
    );
}`, solution: `function richText(t) {
  return t
    .split(/([@#]\\w+)/)
    .filter(Boolean)
    .map((p) =>
      /^@\\w/.test(p)
        ? ['mention', p.slice(1)]
        : /^#\\w/.test(p)
          ? ['tag', p.slice(1)]
          : ['text', p],
    );
}`, test: `return jsx({"f":"richText","args":["'Hi @asha see #goa!'","'plain'"]},["[[\\"text\\", \\"Hi \\"], [\\"mention\\", \\"asha\\"], [\\"text\\", \\" see \\"], [\\"tag\\", \\"goa\\"], [\\"text\\", \\"!\\"]]","[[\\"text\\", \\"plain\\"]]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`updateSql\`: \`['UPDATE users SET name = $1, city = $2 WHERE id = $3', ['A', 'Goa', 7]]\` from the table, the id and the changes.

\`updateSql('users', 7, { name: 'A', city: 'Goa' })\` gives \`["UPDATE users SET name = $1,city = $2 WHERE id = $3", ["A", "Goa", 7]]\`. It should give \`["UPDATE users SET name = $1, city = $2 WHERE id = $3", ["A", "Goa", 7]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`updateSql\`: Table, id aur badlaav se \`['UPDATE users SET name = $1, city = $2 WHERE id = $3', ['A', 'Goa', 7]]\`.

\`updateSql('users', 7, { name: 'A', city: 'Goa' })\` \`["UPDATE users SET name = $1,city = $2 WHERE id = $3", ["A", "Goa", 7]]\` deta hai. Hona chahiye \`["UPDATE users SET name = $1, city = $2 WHERE id = $3", ["A", "Goa", 7]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function updateSql(table, id, changes) {
  const keys = Object.keys(changes);
  return [
    \`UPDATE \${table} SET \${keys.map((k, i) => \`\${k} = $\${i + 1}\`).join()} WHERE id = $\${keys.length + 1}\`,
    [...Object.values(changes), id],
  ];
}`, solution: `function updateSql(table, id, changes) {
  const keys = Object.keys(changes);
  return [
    \`UPDATE \${table} SET \${keys.map((k, i) => \`\${k} = $\${i + 1}\`).join(', ')} WHERE id = $\${keys.length + 1}\`,
    [...Object.values(changes), id],
  ];
}`, test: `return jsx({"f":"updateSql","args":["'users', 7, { name: 'A', city: 'Goa' }","'todos', 1, { done: true }"]},["[\\"UPDATE users SET name = $1, city = $2 WHERE id = $3\\", [\\"A\\", \\"Goa\\", 7]]","[\\"UPDATE todos SET done = $1 WHERE id = $2\\", [true, 1]]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`matches\`: \`yes\` is a list \`[who, whom]\` in the order of time. Give all pairs that said yes to each other as texts \`a + b\` (alphabetically inside), in the order in which they became matches.

\`matches([['dev', 'mia'], ['asha', 'dev'], ['mia', 'dev'], ['dev', 'asha']])\` gives \`["dev,mia", "asha,dev"]\`. It should give \`["dev + mia", "asha + dev"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`matches\`: \`yes\` list \`[kaun, kisko]\` time ke order mein. Saare pairs jinhone ek doosre ko haan kaha, text \`a + b\` (andar alphabetically), match banne ke order mein.

\`matches([['dev', 'mia'], ['asha', 'dev'], ['mia', 'dev'], ['dev', 'asha']])\` \`["dev,mia", "asha,dev"]\` deta hai. Hona chahiye \`["dev + mia", "asha + dev"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function matches(yes) {
  const said = new Set();
  const out = [];
  for (const [a, b] of yes) {
    if (said.has(\`\${b}>\${a}\`) && !said.has(\`\${a}>\${b}\`))
      out.push([a, b].sort().join());
    said.add(\`\${a}>\${b}\`);
  }
  return out;
}`, solution: `function matches(yes) {
  const said = new Set();
  const out = [];
  for (const [a, b] of yes) {
    if (said.has(\`\${b}>\${a}\`) && !said.has(\`\${a}>\${b}\`))
      out.push([a, b].sort().join(' + '));
    said.add(\`\${a}>\${b}\`);
  }
  return out;
}`, test: `return jsx({"f":"matches","args":["[['dev', 'mia'], ['asha', 'dev'], ['mia', 'dev'], ['dev', 'asha']]","[['a', 'b'], ['a', 'b']]"]},["[\\"dev + mia\\", \\"asha + dev\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`tinyTemplate\`: \`'{{#each items}}- {{name}}\\n{{/each}}'\`: repeat the inside for each entry and fill in the fields.

\`tinyTemplate('{{#each items}}- {{name}}\\n{{/each}}end', { items: [{ name: 'A' }, { name: 'B' }] })\` gives \`"- A\\n - B\\nend"\`. It should give \`"- A\\n- B\\nend"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tinyTemplate\`: \`'{{#each items}}- {{name}}\\n{{/each}}'\`: andar ka har entry ke liye dohrao, fields bharo.

\`tinyTemplate('{{#each items}}- {{name}}\\n{{/each}}end', { items: [{ name: 'A' }, { name: 'B' }] })\` \`"- A\\n - B\\nend"\` deta hai. Hona chahiye \`"- A\\n- B\\nend"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tinyTemplate(t, data) {
  return t.replace(
    /\\{\\{#each (\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/each\\}\\}/g,
    (_, key, inner) =>
      data[key]
        .map((item) => inner.replace(/\\{\\{(\\w+)\\}\\}/g, (__, f) => item[f]))
        .join(' '),
  );
}`, solution: `function tinyTemplate(t, data) {
  return t.replace(
    /\\{\\{#each (\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/each\\}\\}/g,
    (_, key, inner) =>
      data[key]
        .map((item) => inner.replace(/\\{\\{(\\w+)\\}\\}/g, (__, f) => item[f]))
        .join(''),
  );
}`, test: `return jsx({"f":"tinyTemplate","args":["'{{#each items}}- {{name}}\\\\n{{/each}}end', { items: [{ name: 'A' }, { name: 'B' }] }","'x {{#each l}}{{n}}{{/each}}', { l: [] }"]},["\\"- A\\\\n- B\\\\nend\\"","\\"x \\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`textTable\`: Output of a tool: rows as a table; each column as wide as its longest cell, two spaces between, no spaces at the end of a line.

\`textTable([['name', 'size'], ['a.txt', '5'], ['picture.png', '1200']])\` gives \`"name         size,a.txt        5,picture.png  1200"\`. It should give \`"name         size\\na.txt        5\\npicture.png  1200"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`textTable\`: Tool ka output: rows table mein; har column sabse lambe cell jitna, beech mein do spaces, line ke end mein space nahi.

\`textTable([['name', 'size'], ['a.txt', '5'], ['picture.png', '1200']])\` \`"name         size,a.txt        5,picture.png  1200"\` deta hai. Hona chahiye \`"name         size\\na.txt        5\\npicture.png  1200"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function textTable(rows) {
  const w = rows[0].map((_, i) =>
    Math.max(...rows.map((r) => r[i].length)),
  );
  return rows
    .map((r) =>
      r
        .map((c, i) => c.padEnd(w[i]))
        .join('  ')
        .trimEnd(),
    )
    .join();
}`, solution: `function textTable(rows) {
  const w = rows[0].map((_, i) =>
    Math.max(...rows.map((r) => r[i].length)),
  );
  return rows
    .map((r) =>
      r
        .map((c, i) => c.padEnd(w[i]))
        .join('  ')
        .trimEnd(),
    )
    .join('\\n');
}`, test: `return jsx({"f":"textTable","args":["[['name', 'size'], ['a.txt', '5'], ['picture.png', '1200']]","[['x']]"]},["\\"name         size\\\\na.txt        5\\\\npicture.png  1200\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`gravityDown\`: After three in a row the fields are empty (\`.\`): let everything above fall down.

\`gravityDown(['ab', '.c', 'd.'])\` gives \`[". .", "a b", "d c"]\`. It should give \`["..", "ab", "dc"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`gravityDown\`: Teen in a row ke baad fields khaali (\`.\`): upar ka sab neeche gire.

\`gravityDown(['ab', '.c', 'd.'])\` \`[". .", "a b", "d c"]\` deta hai. Hona chahiye \`["..", "ab", "dc"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function gravityDown(grid) {
  const cols = [...grid[0]].map((_, x) =>
    grid
      .map((r) => r[x])
      .filter((s) => s !== '.')
      .join('')
      .padStart(grid.length, '.'),
  );
  return grid.map((_, y) => cols.map((col) => col[y]).join(' '));
}`, solution: `function gravityDown(grid) {
  const cols = [...grid[0]].map((_, x) =>
    grid
      .map((r) => r[x])
      .filter((s) => s !== '.')
      .join('')
      .padStart(grid.length, '.'),
  );
  return grid.map((_, y) => cols.map((col) => col[y]).join(''));
}`, test: `return jsx({"f":"gravityDown","args":["['ab', '.c', 'd.']","['x', '.', '.']","['ab']"]},["[\\"..\\", \\"ab\\", \\"dc\\"]","[\\".\\", \\".\\", \\"x\\"]","[\\"ab\\"]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`unflattenObject\`: And back: \`{ 'a.b': 1 }\` becomes \`{ a: { b: 1 } }\`.

\`unflattenObject({ 'a.b': 1, 'a.c.d': 2, x: 3 })\` gives \`{ a: { b: { b: 1 }, c: { d: { d: 2 } } }, x: { x: 3 } }\`. It should give \`{ a: { b: 1, c: { d: 2 } }, x: 3 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`unflattenObject\`: Aur wapas: \`{ 'a.b': 1 }\` se \`{ a: { b: 1 } }\`.

\`unflattenObject({ 'a.b': 1, 'a.c.d': 2, x: 3 })\` \`{ a: { b: { b: 1 }, c: { d: { d: 2 } } }, x: { x: 3 } }\` deta hai. Hona chahiye \`{ a: { b: 1, c: { d: 2 } }, x: 3 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function unflattenObject(flat) {
  const r = {};
  for (const [path, v] of Object.entries(flat)) {
    const keys = path.split('.');
    let o = r;
    keys.slice(0).forEach((k) => {
      o = o[k] ??= {};
    });
    o[keys.at(-1)] = v;
  }
  return r;
}`, solution: `function unflattenObject(flat) {
  const r = {};
  for (const [path, v] of Object.entries(flat)) {
    const keys = path.split('.');
    let o = r;
    keys.slice(0, -1).forEach((k) => {
      o = o[k] ??= {};
    });
    o[keys.at(-1)] = v;
  }
  return r;
}`, test: `return jsx({"f":"unflattenObject","args":["{ 'a.b': 1, 'a.c.d': 2, x: 3 }","{}"]},["{ a: { b: 1, c: { d: 2 } }, x: 3 }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`habitGrid\`: From dates on which a habit was done: the last \`n\` days until \`today\` as \`'x'\` and \`'.'\`.

\`habitGrid(['2026-03-01', '2026-03-03'], '2026-03-04', 5)\` gives \`"....."\`. It should give \`".x.x."\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`habitGrid\`: Aadat poori hone ki dates se: \`today\` tak aakhri \`n\` din \`'x'\` aur \`'.'\` mein.

\`habitGrid(['2026-03-01', '2026-03-03'], '2026-03-04', 5)\` \`"....."\` deta hai. Hona chahiye \`".x.x."\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function habitGrid(done, today, n) {
  const set = new Set(done);
  return Array.from({ length: n }, (_, i) =>
    set.has(
      new Date(Date.parse(today) - (n - 1 - i) * 864e5)
        .toISOString()
        .slice(0, 11),
    )
      ? 'x'
      : '.',
  ).join('');
}`, solution: `function habitGrid(done, today, n) {
  const set = new Set(done);
  return Array.from({ length: n }, (_, i) =>
    set.has(
      new Date(Date.parse(today) - (n - 1 - i) * 864e5)
        .toISOString()
        .slice(0, 10),
    )
      ? 'x'
      : '.',
  ).join('');
}`, test: `return jsx({"f":"habitGrid","args":["['2026-03-01', '2026-03-03'], '2026-03-04', 5","[], '2026-01-01', 3"]},["\\".x.x.\\"","\\"...\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`staysInside\`: Security: does the wished path stay inside of the folder \`/app/public\`? (\`../secret\` must not work.) Give the resolved path or null.

\`staysInside('a/b.txt')\` gives \`null\`. It should give \`"/app/public/a/b.txt"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`staysInside\`: Security: kya maanga path \`/app/public\` ke andar rehta hai? (\`../secret\` na chale.) Resolved path do ya null.

\`staysInside('a/b.txt')\` \`null\` deta hai. Hona chahiye \`"/app/public/a/b.txt"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function staysInside(wish) {
  const parts = ['app', 'public'];
  for (const p of wish.split('/')) {
    if (p === '..') parts.pop();
    else if (p && p !== '.') parts.push(p);
  }
  const full = \`/\${parts.join()}\`;
  return full.startsWith('/app/public/') ? full : null;
}`, solution: `function staysInside(wish) {
  const parts = ['app', 'public'];
  for (const p of wish.split('/')) {
    if (p === '..') parts.pop();
    else if (p && p !== '.') parts.push(p);
  }
  const full = \`/\${parts.join('/')}\`;
  return full.startsWith('/app/public/') ? full : null;
}`, test: `return jsx({"f":"staysInside","args":["'a/b.txt'","'../.env'","'x/../y.txt'","'../public2/a'"]},["\\"/app/public/a/b.txt\\"","null","\\"/app/public/y.txt\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`tfidf\`: Which word of text \`i\` is most typical: count in it × log(number of texts / texts with it); the first of equals.

\`tfidf(['tea tea milk', 'milk rice', 'rice milk'], 0)\` gives \`"t"\`. It should give \`"tea"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tfidf\`: Text \`i\` ka sabse khaas word: usme ginti × log(texts / us word wale texts); barabar mein pehla.

\`tfidf(['tea tea milk', 'milk rice', 'rice milk'], 0)\` \`"t"\` deta hai. Hona chahiye \`"tea"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tfidf(texts, i) {
  const docs = texts.map((t) => t.split(''));
  const s = (w) =>
    docs[i].filter((x) => x === w).length *
    Math.log(docs.length / docs.filter((d) => d.includes(w)).length);
  return [...new Set(docs[i])].reduce((a, b) => (s(b) > s(a) ? b : a));
}`, solution: `function tfidf(texts, i) {
  const docs = texts.map((t) => t.split(' '));
  const s = (w) =>
    docs[i].filter((x) => x === w).length *
    Math.log(docs.length / docs.filter((d) => d.includes(w)).length);
  return [...new Set(docs[i])].reduce((a, b) => (s(b) > s(a) ? b : a));
}`, test: `return jsx({"f":"tfidf","args":["['tea tea milk', 'milk rice', 'rice milk'], 0","['a b', 'a c'], 1"]},["\\"tea\\"","\\"c\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`outline\`: The table of contents: \`blocks\` = \`[{ type, text }]\` (\`h1\`, \`h2\`, \`h3\` or \`p\`) → lines with numbers \`1 Start\`, \`1.1 Why\`, \`2 End\`.

\`outline([{ type: 'h1', text: 'Start' }, { type: 'h2', text: 'Why' }, { type: 'p', text: 'x' }, { type: 'h2', text: 'How' }, { type: 'h1', text: 'End' }, { type: 'h2', text: 'Thanks' }])\` gives \`["1 Start", "1,1 Why", "1,2 How", "2 End", "2,1 Thanks"]\`. It should give \`["1 Start", "1.1 Why", "1.2 How", "2 End", "2.1 Thanks"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`outline\`: Contents: \`blocks\` = \`[{ type, text }]\` (\`h1\`, \`h2\`, \`h3\` ya \`p\`) → numbers wali lines \`1 Start\`, \`1.1 Why\`, \`2 End\`.

\`outline([{ type: 'h1', text: 'Start' }, { type: 'h2', text: 'Why' }, { type: 'p', text: 'x' }, { type: 'h2', text: 'How' }, { type: 'h1', text: 'End' }, { type: 'h2', text: 'Thanks' }])\` \`["1 Start", "1,1 Why", "1,2 How", "2 End", "2,1 Thanks"]\` deta hai. Hona chahiye \`["1 Start", "1.1 Why", "1.2 How", "2 End", "2.1 Thanks"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function outline(blocks) {
  const n = [0, 0, 0];
  const out = [];
  for (const { type, text } of blocks) {
    if (type[0] !== 'h') continue;
    const level = Number(type[1]);
    n[level - 1]++;
    n.fill(0, level);
    out.push(\`\${n.slice(0, level).join()} \${text}\`);
  }
  return out;
}`, solution: `function outline(blocks) {
  const n = [0, 0, 0];
  const out = [];
  for (const { type, text } of blocks) {
    if (type[0] !== 'h') continue;
    const level = Number(type[1]);
    n[level - 1]++;
    n.fill(0, level);
    out.push(\`\${n.slice(0, level).join('.')} \${text}\`);
  }
  return out;
}`, test: `return jsx({"f":"outline","args":["[{ type: 'h1', text: 'Start' }, { type: 'h2', text: 'Why' }, { type: 'p', text: 'x' }, { type: 'h2', text: 'How' }, { type: 'h1', text: 'End' }, { type: 'h2', text: 'Thanks' }]","[{ type: 'p', text: 'x' }]"]},["[\\"1 Start\\", \\"1.1 Why\\", \\"1.2 How\\", \\"2 End\\", \\"2.1 Thanks\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`barText\`: A bar chart as text: \`'Pune ████ 40'\`; the biggest value has \`max\` blocks, names padded.

\`barText({ Pune: 40, Goa: 10 }, 4)\` gives \`"Pune ████ 40,Goa  █ 10"\`. It should give \`"Pune ████ 40\\nGoa  █ 10"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`barText\`: Text mein bar chart: \`'Pune ████ 40'\`; sabse badi value ke \`max\` blocks, naam barabar chaude.

\`barText({ Pune: 40, Goa: 10 }, 4)\` \`"Pune ████ 40,Goa  █ 10"\` deta hai. Hona chahiye \`"Pune ████ 40\\nGoa  █ 10"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function barText(data, max) {
  const w = Math.max(...Object.keys(data).map((k) => k.length));
  const top = Math.max(...Object.values(data));
  return Object.entries(data)
    .map(
      ([k, v]) =>
        \`\${k.padEnd(w)} \${'█'.repeat(Math.round((v / top) * max))} \${v}\`,
    )
    .join();
}`, solution: `function barText(data, max) {
  const w = Math.max(...Object.keys(data).map((k) => k.length));
  const top = Math.max(...Object.values(data));
  return Object.entries(data)
    .map(
      ([k, v]) =>
        \`\${k.padEnd(w)} \${'█'.repeat(Math.round((v / top) * max))} \${v}\`,
    )
    .join('\\n');
}`, test: 'return jsx({"f":"barText","args":["{ Pune: 40, Goa: 10 }, 4","{ A: 5 }, 2"]},["\\"Pune ████ 40\\\\nGoa  █ 10\\"","\\"A ██ 5\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`nextVideos\`: What comes next? \`video\` and \`all\` are \`{ id, by, tags, views }\`. Points: 3 per common tag, 2 for the same author, \`log10(views)\` in addition. Give the ids of the best two others.

\`nextVideos({ id: 1, by: 'a', tags: ['hills', 'walk'], views: 10 }, [{ id: 2, by: 'b', tags: ['hills', 'walk'], views: 10 }, { id: 3, by: 'a', tags: [], views: 100000 }, { id: 4, by: 'c', tags: ['cat'], views: 1000 }])\` gives \`[2, 3, 4]\`. It should give \`[2, 3]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nextVideos\`: Aage kya? \`video\` aur \`all\` \`{ id, by, tags, views }\`. Points: har common tag 3, same author 2, plus \`log10(views)\`. Baaki mein se best do ki ids.

\`nextVideos({ id: 1, by: 'a', tags: ['hills', 'walk'], views: 10 }, [{ id: 2, by: 'b', tags: ['hills', 'walk'], views: 10 }, { id: 3, by: 'a', tags: [], views: 100000 }, { id: 4, by: 'c', tags: ['cat'], views: 1000 }])\` \`[2, 3, 4]\` deta hai. Hona chahiye \`[2, 3]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nextVideos(video, all) {
  const points = (x) =>
    3 * x.tags.filter((t) => video.tags.includes(t)).length +
    (x.by === video.by ? 2 : 0) +
    Math.log10(x.views);
  return all
    .filter((x) => x.id !== video.id)
    .sort((a, b) => points(b) - points(a))
    .slice(0, 3)
    .map((x) => x.id);
}`, solution: `function nextVideos(video, all) {
  const points = (x) =>
    3 * x.tags.filter((t) => video.tags.includes(t)).length +
    (x.by === video.by ? 2 : 0) +
    Math.log10(x.views);
  return all
    .filter((x) => x.id !== video.id)
    .sort((a, b) => points(b) - points(a))
    .slice(0, 2)
    .map((x) => x.id);
}`, test: `return jsx({"f":"nextVideos","args":["{ id: 1, by: 'a', tags: ['hills', 'walk'], views: 10 }, [{ id: 2, by: 'b', tags: ['hills', 'walk'], views: 10 }, { id: 3, by: 'a', tags: [], views: 100000 }, { id: 4, by: 'c', tags: ['cat'], views: 1000 }]","{ id: 1, by: 'a', tags: [], views: 1 }, [{ id: 1, by: 'a', tags: [], views: 1 }]"]},["[2, 3]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`packetLoss\`: Ping results in ms, \`null\` = lost: \`{ loss, average, jitter }\`: percent, average of the rest, average difference of neighbours (rounded).

\`packetLoss([20, 24, null, 22])\` gives \`{ loss: 25, average: 22, jitter: 2 }\`. It should give \`{ loss: 25, average: 22, jitter: 3 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`packetLoss\`: Ping results ms, \`null\` = khoya: \`{ loss, average, jitter }\`: percent, baaki ka average, padosiyon ka average fark (rounded).

\`packetLoss([20, 24, null, 22])\` \`{ loss: 25, average: 22, jitter: 2 }\` deta hai. Hona chahiye \`{ loss: 25, average: 22, jitter: 3 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function packetLoss(p) {
  const ok = p.filter((x) => x !== null);
  const d = ok.slice(2).map((x, i) => Math.abs(x - ok[i]));
  return {
    loss: Math.round(((p.length - ok.length) / p.length) * 100),
    average: Math.round(ok.reduce((a, b) => a + b, 0) / ok.length),
    jitter: d.length ? Math.round(d.reduce((a, b) => a + b) / d.length) : 0,
  };
}`, solution: `function packetLoss(p) {
  const ok = p.filter((x) => x !== null);
  const d = ok.slice(1).map((x, i) => Math.abs(x - ok[i]));
  return {
    loss: Math.round(((p.length - ok.length) / p.length) * 100),
    average: Math.round(ok.reduce((a, b) => a + b, 0) / ok.length),
    jitter: d.length ? Math.round(d.reduce((a, b) => a + b) / d.length) : 0,
  };
}`, test: 'return jsx({"f":"packetLoss","args":["[20, 24, null, 22]","[10]"]},[["{ loss: 25, average: 22, jitter: 3 }","{ average: 22, jitter: 3, loss: 25 }"],["{ loss: 0, average: 10, jitter: 0 }","{ average: 10, jitter: 0, loss: 0 }"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`pegMoves\`: Peg solitaire in a line: \`'##.#.'\` (\`#\` peg, \`.\` hole). A peg jumps over a neighbour into the hole behind it, the neighbour is taken away. Give all lines that are possible after one move (from left to right by the place of the jumping peg, first to the right, then to the left).

\`pegMoves('##.#.')\` gives \`[". . # # ."]\`. It should give \`["..##."]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pegMoves\`: Line mein peg solitaire: \`'##.#.'\` (\`#\` peg, \`.\` khaali). Peg padosi ke upar se peeche ke khaali mein kudta hai, padosi hatta hai. Ek move ke baad ki saari lines do (kudne wale peg ki jagah se baayein se daayein, pehle daayein, phir baayein).

\`pegMoves('##.#.')\` \`[". . # # ."]\` deta hai. Hona chahiye \`["..##."]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pegMoves(line) {
  const out = [];
  for (let i = 0; i < line.length; i++)
    for (const d of [1, -1]) {
      if (line[i] !== '#' || line[i + d] !== '#' || line[i + 2 * d] !== '.')
        continue;
      const next = [...line];
      next[i] = '.';
      next[i + d] = '.';
      next[i + 2 * d] = '#';
      out.push(next.join(' '));
    }
  return out;
}`, solution: `function pegMoves(line) {
  const out = [];
  for (let i = 0; i < line.length; i++)
    for (const d of [1, -1]) {
      if (line[i] !== '#' || line[i + d] !== '#' || line[i + 2 * d] !== '.')
        continue;
      const next = [...line];
      next[i] = '.';
      next[i + d] = '.';
      next[i + 2 * d] = '#';
      out.push(next.join(''));
    }
  return out;
}`, test: `return jsx({"f":"pegMoves","args":["'##.#.'","'.##.'","'###'"]},["[\\"..##.\\"]","[\\"...#\\", \\"#...\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`mailSearch\`: \`from:asha tea is:unread -milk\` → \`{ from: 'asha', is: ['unread'], words: ['tea'], not: ['milk'] }\` (missing parts: \`''\` and empty lists).

\`mailSearch('from:asha tea is:unread -milk')\` gives \`{ from: "asha", is: ["nread"], words: ["tea"], not: ["milk"] }\`. It should give \`{ from: "asha", is: ["unread"], words: ["tea"], not: ["milk"] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mailSearch\`: \`from:asha tea is:unread -milk\` → \`{ from: 'asha', is: ['unread'], words: ['tea'], not: ['milk'] }\` (missing: \`''\` aur khaali lists).

\`mailSearch('from:asha tea is:unread -milk')\` \`{ from: "asha", is: ["nread"], words: ["tea"], not: ["milk"] }\` deta hai. Hona chahiye \`{ from: "asha", is: ["unread"], words: ["tea"], not: ["milk"] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mailSearch(text) {
  const out = { from: '', is: [], words: [], not: [] };
  for (const w of text.split(/\\s+/).filter(Boolean)) {
    if (w.startsWith('from:')) out.from = w.slice(5);
    else if (w.startsWith('is:')) out.is.push(w.slice(4));
    else if (w.startsWith('-') && w.length > 1) out.not.push(w.slice(1));
    else out.words.push(w);
  }
  return out;
}`, solution: `function mailSearch(text) {
  const out = { from: '', is: [], words: [], not: [] };
  for (const w of text.split(/\\s+/).filter(Boolean)) {
    if (w.startsWith('from:')) out.from = w.slice(5);
    else if (w.startsWith('is:')) out.is.push(w.slice(3));
    else if (w.startsWith('-') && w.length > 1) out.not.push(w.slice(1));
    else out.words.push(w);
  }
  return out;
}`, test: `return jsx({"f":"mailSearch","args":["'from:asha tea is:unread -milk'","'is:unread is:star'","''"]},[["{ from: \\"asha\\", is: [\\"unread\\"], words: [\\"tea\\"], not: [\\"milk\\"] }","{ from: \\"asha\\", is: [\\"unread\\"], not: [\\"milk\\"], words: [\\"tea\\"] }"],["{ from: \\"\\", is: [\\"unread\\", \\"star\\"], words: [], not: [] }","{ from: \\"\\", is: [\\"unread\\", \\"star\\"], not: [], words: [] }"],["{ from: \\"\\", is: [], words: [], not: [] }","{ from: \\"\\", is: [], not: [], words: [] }"]]);` } },
    { exercise: { task: { en: `**Bug report.** \`birthdaysSoon\`: People \`{ name, born }\`: who has a birthday within \`days\` days from \`today\` (also over New Year)? Soonest first.

\`birthdaysSoon([{ name: 'A', born: '1990-01-03' }, { name: 'B', born: '1985-12-30' }, { name: 'C', born: '1999-06-01' }], '2025-12-28', 10)\` gives \`["B"]\`. It should give \`["B", "A"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`birthdaysSoon\`: Log \`{ name, born }\`: \`today\` se \`days\` din mein kiska birthday (New Year paar bhi)? Jaldi wala pehle.

\`birthdaysSoon([{ name: 'A', born: '1990-01-03' }, { name: 'B', born: '1985-12-30' }, { name: 'C', born: '1999-06-01' }], '2025-12-28', 10)\` \`["B"]\` deta hai. Hona chahiye \`["B", "A"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function birthdaysSoon(l, today, days) {
  const t = Date.parse(today);
  const y = Number(today.slice(0, 4));
  return l
    .map((p) => {
      let d = Date.parse(\`\${y}\${p.born.slice(4)}\`);
      if (d < t) d = Date.parse(\`\${y + 1}\${p.born.slice(5)}\`);
      return [p.name, (d - t) / 864e5];
    })
    .filter(([, n]) => n <= days)
    .sort((a, b) => a[1] - b[1])
    .map(([n]) => n);
}`, solution: `function birthdaysSoon(l, today, days) {
  const t = Date.parse(today);
  const y = Number(today.slice(0, 4));
  return l
    .map((p) => {
      let d = Date.parse(\`\${y}\${p.born.slice(4)}\`);
      if (d < t) d = Date.parse(\`\${y + 1}\${p.born.slice(4)}\`);
      return [p.name, (d - t) / 864e5];
    })
    .filter(([, n]) => n <= days)
    .sort((a, b) => a[1] - b[1])
    .map(([n]) => n);
}`, test: `return jsx({"f":"birthdaysSoon","args":["[{ name: 'A', born: '1990-01-03' }, { name: 'B', born: '1985-12-30' }, { name: 'C', born: '1999-06-01' }], '2025-12-28', 10","[], '2026-01-01', 5"]},["[\\"B\\", \\"A\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`richMessage\`: Small markdown: \`*bold*\` → \`<b>\`, \`_italic_\` → \`<i>\`, \`\` \`code\` \`\` → \`<code>\`; first make it safe; inside of code nothing else is changed.

Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`richMessage\`: Chhota markdown: \`*bold*\` → \`<b>\`, \`_italic_\` → \`<i>\`, \`\` \`code\` \`\` → \`<code>\`; pehle safe karo; code ke andar aur kuch nahi badle.

Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function richMessage(text) {
  const safe = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return safe
    .split(/(\`[^\`]+\`)/)
    .map((part) =>
      /^\`.+\`$/.test(part)
        ? \`<code>\${part.slice(1, -1)}</code>\`
        : part
            .replace(/\\*([^*]+)\\*/g, '<b>$1</b>')
            .replace(/_([^_]+)_/g, '<i>$1</i>'),
    )
    .join(' ');
}`, solution: `function richMessage(text) {
  const safe = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return safe
    .split(/(\`[^\`]+\`)/)
    .map((part) =>
      /^\`.+\`$/.test(part)
        ? \`<code>\${part.slice(1, -1)}</code>\`
        : part
            .replace(/\\*([^*]+)\\*/g, '<b>$1</b>')
            .replace(/_([^_]+)_/g, '<i>$1</i>'),
    )
    .join('');
}`, test: `return jsx({"f":"richMessage","args":["'a *b* _c_ \`*d*\`'","'<b>x</b> *y*'"]},["\\"a <b>b</b> <i>c</i> <code>*d*</code>\\"","\\"&lt;b&gt;x&lt;/b&gt; <b>y</b>\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`sheetCells\`: A small spreadsheet: cells as numbers or \`'=A1+B1*2'\` (only \`+\` and \`*\`, \`*\` first). Give all values.

\`sheetCells({ A1: 2, B1: 3, C1: '=A1+B1*2', D1: '=C1*C1' })\` gives \`{ A1: 2, B1: 3, C1: 7, D1: 7 }\`. It should give \`{ A1: 2, B1: 3, C1: 8, D1: 64 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sheetCells\`: Chhota spreadsheet: cells numbers ya \`'=A1+B1*2'\` (sirf \`+\` aur \`*\`, \`*\` pehle). Saari values do.

\`sheetCells({ A1: 2, B1: 3, C1: '=A1+B1*2', D1: '=C1*C1' })\` \`{ A1: 2, B1: 3, C1: 7, D1: 7 }\` deta hai. Hona chahiye \`{ A1: 2, B1: 3, C1: 8, D1: 64 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sheetCells(cells) {
  const get = (k) => {
    const v = cells[k];
    if (typeof v !== 'string') return v;
    return v
      .slice(2)
      .split('+')
      .reduce(
        (s, p) =>
          s +
          p
            .split('*')
            .reduce((m, x) => m * (/^\\d/.test(x) ? Number(x) : get(x)), 1),
        0,
      );
  };
  return Object.fromEntries(Object.keys(cells).map((k) => [k, get(k)]));
}`, solution: `function sheetCells(cells) {
  const get = (k) => {
    const v = cells[k];
    if (typeof v !== 'string') return v;
    return v
      .slice(1)
      .split('+')
      .reduce(
        (s, p) =>
          s +
          p
            .split('*')
            .reduce((m, x) => m * (/^\\d/.test(x) ? Number(x) : get(x)), 1),
        0,
      );
  };
  return Object.fromEntries(Object.keys(cells).map((k) => [k, get(k)]));
}`, test: `return jsx({"f":"sheetCells","args":["{ A1: 2, B1: 3, C1: '=A1+B1*2', D1: '=C1*C1' }","{ A1: 1 }"]},["{ A1: 2, B1: 3, C1: 8, D1: 64 }","{ A1: 1 }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`shipsPlace\`: Do ships fit? \`ships\` = lists of fields such as \`[['A1', 'A2'], ['C3']]\`: every ship lies straight and without gaps, no two ships touch (not even at corners).

\`shipsPlace([['A1', 'A2'], ['C3']])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`shipsPlace\`: Kya jahaaz fit? \`ships\` = fields ki lists \`[['A1', 'A2'], ['C3']]\`: har jahaaz seedha bina gap, koi do ek doosre ko na chhooyein (kone se bhi nahi).

\`shipsPlace([['A1', 'A2'], ['C3']])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function shipsPlace(ships) {
  const at = (f) => [f.charCodeAt(0) - 65, Number(f.slice(2))];
  const straight = (s) => {
    const p = s.map(at);
    const same = (k) => p.every((q) => q[k] === p[0][k]);
    if (!same(0) && !same(1)) return false;
    const k = same(0) ? 1 : 0;
    const v = p.map((q) => q[k]).sort((a, b) => a - b);
    return v.every((x, i) => !i || x === v[i - 1] + 1);
  };
  const near = (a, b) =>
    a.some((f) =>
      b.some(
        (g) =>
          Math.abs(at(f)[0] - at(g)[0]) <= 1 &&
          Math.abs(at(f)[1] - at(g)[1]) <= 1,
      ),
    );
  return (
    ships.every(straight) &&
    ships.every((a, i) => ships.every((b, k) => k <= i || !near(a, b)))
  );
}`, solution: `function shipsPlace(ships) {
  const at = (f) => [f.charCodeAt(0) - 65, Number(f.slice(1))];
  const straight = (s) => {
    const p = s.map(at);
    const same = (k) => p.every((q) => q[k] === p[0][k]);
    if (!same(0) && !same(1)) return false;
    const k = same(0) ? 1 : 0;
    const v = p.map((q) => q[k]).sort((a, b) => a - b);
    return v.every((x, i) => !i || x === v[i - 1] + 1);
  };
  const near = (a, b) =>
    a.some((f) =>
      b.some(
        (g) =>
          Math.abs(at(f)[0] - at(g)[0]) <= 1 &&
          Math.abs(at(f)[1] - at(g)[1]) <= 1,
      ),
    );
  return (
    ships.every(straight) &&
    ships.every((a, i) => ships.every((b, k) => k <= i || !near(a, b)))
  );
}`, test: `return jsx({"f":"shipsPlace","args":["[['A1', 'A2'], ['C3']]","[['A1', 'A2'], ['B3']]","[['A1', 'A3']]","[['A1', 'B2']]"]},["true","false","false","false"]);` } },
  ],
};
