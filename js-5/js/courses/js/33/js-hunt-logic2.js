export default {
  id: 'js-hunt-logic2',
  title: { en: 'Bug hunt: and, or, not (2)', hi: 'Bug hunt: And, or, not (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`sortByOrder\`: Sort texts by a given order; unknown ones at the end, alphabetically.

\`sortByOrder(['l', 's', 'x', 'm', 'a'], ['s', 'm', 'l'])\` gives \`["a", "l", "m", "s", "x"]\`. It should give \`["s", "m", "l", "a", "x"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sortByOrder\`: Texts ko diye order se; anjaan ant mein, alphabetically.

\`sortByOrder(['l', 's', 'x', 'm', 'a'], ['s', 'm', 'l'])\` \`["a", "l", "m", "s", "x"]\` deta hai. Hona chahiye \`["s", "m", "l", "a", "x"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sortByOrder(list, order) {
  const at = (x) => (order.includes(x) ? order.indexOf(x) : order.length);
  return list.toSorted((a, b) => at(a) - at(b) && (a < b ? -1 : 1));
}`, solution: `function sortByOrder(list, order) {
  const at = (x) => (order.includes(x) ? order.indexOf(x) : order.length);
  return list.toSorted((a, b) => at(a) - at(b) || (a < b ? -1 : 1));
}`, test: `return jsx({"f":"sortByOrder","args":["['l', 's', 'x', 'm', 'a'], ['s', 'm', 'l']","[], ['s']"]},["[\\"s\\", \\"m\\", \\"l\\", \\"a\\", \\"x\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`returnAllowed\`: Return within \`days\` days after delivery, not for \`'food'\` and \`'underwear'\`, only unopened electronics.

\`returnAllowed({ kind: 'books', opened: true }, 5, 10)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`returnAllowed\`: Delivery ke \`days\` din mein return, \`'food'\` aur \`'underwear'\` nahi, electronics sirf unopened.

\`returnAllowed({ kind: 'books', opened: true }, 5, 10)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function returnAllowed(item, since, days) {
  return (
    since <= days &&
    !['food', 'underwear'].includes(item.kind) &&
    !(item.kind === 'electronics' || item.opened)
  );
}`, solution: `function returnAllowed(item, since, days) {
  return (
    since <= days &&
    !['food', 'underwear'].includes(item.kind) &&
    !(item.kind === 'electronics' && item.opened)
  );
}`, test: `return jsx({"f":"returnAllowed","args":["{ kind: 'books', opened: true }, 5, 10","{ kind: 'food' }, 1, 10","{ kind: 'electronics', opened: true }, 1, 10","{ kind: 'books' }, 11, 10"]},["true","false","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`trainStops\`: Stops \`[name, arrival]\` in order: which ones come between \`from\` and \`to\` (without both)? Wrong direction: null.

\`trainStops([['A', '1'], ['B', '2']], 'B', 'A')\` gives \`[]\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`trainStops\`: Stops \`[name, arrival]\` order mein: \`from\` aur \`to\` ke beech kaunse (dono nahi)? Ulti disha: null.

\`trainStops([['A', '1'], ['B', '2']], 'B', 'A')\` \`[]\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function trainStops(stops, from, to) {
  const n = stops.map((s) => s[0]);
  const [a, b] = [n.indexOf(from), n.indexOf(to)];
  return a < 0 || (b < 0 && a > b) ? null : n.slice(a + 1, b);
}`, solution: `function trainStops(stops, from, to) {
  const n = stops.map((s) => s[0]);
  const [a, b] = [n.indexOf(from), n.indexOf(to)];
  return a < 0 || b < 0 || a > b ? null : n.slice(a + 1, b);
}`, test: `return jsx({"f":"trainStops","args":["[['Pune', '10:00'], ['Daund', '11:20'], ['Solapur', '14:00']], 'Pune', 'Solapur'","[['A', '1'], ['B', '2']], 'B', 'A'"]},["[\\"Daund\\"]","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`suspicious\`: Fraud rules for a payment \`{ amount, city, minute }\` and the last one: over 10 × the average, or another city within 60 minutes. List of reasons \`'amount'\`, \`'place'\`.

\`suspicious({ amount: 50000, city: 'Pune', minute: 100 }, { city: 'Pune', minute: 90 }, 1000)\` gives \`["amount", "place"]\`. It should give \`["amount"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`suspicious\`: Payment \`{ amount, city, minute }\` aur pichhla: average ke 10 × se zyada, ya 60 minute mein doosra city. Wajah ki list \`'amount'\`, \`'place'\`.

\`suspicious({ amount: 50000, city: 'Pune', minute: 100 }, { city: 'Pune', minute: 90 }, 1000)\` \`["amount", "place"]\` deta hai. Hona chahiye \`["amount"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function suspicious(p, last, avg) {
  return [
    ...(p.amount > avg * 10 ? ['amount'] : []),
    ...(p.city !== last.city || p.minute - last.minute <= 60
      ? ['place']
      : []),
  ];
}`, solution: `function suspicious(p, last, avg) {
  return [
    ...(p.amount > avg * 10 ? ['amount'] : []),
    ...(p.city !== last.city && p.minute - last.minute <= 60
      ? ['place']
      : []),
  ];
}`, test: `return jsx({"f":"suspicious","args":["{ amount: 50000, city: 'Pune', minute: 100 }, { city: 'Pune', minute: 90 }, 1000","{ amount: 50000, city: 'Delhi', minute: 100 }, { city: 'Pune', minute: 90 }, 1000","{ amount: 5, city: 'Delhi', minute: 200 }, { city: 'Pune', minute: 90 }, 100"]},["[\\"amount\\"]","[\\"amount\\", \\"place\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`mutualCount\`: How many followers do two people have in common, and does each follow the other? \`follows\` = \`{ who: [whom] }\`.

\`mutualCount({ A: ['B', 'C'], B: ['A'], C: ['A', 'B'], D: ['A', 'B'] }, 'A', 'B')\` gives \`{ common: 4, mutual: true }\`. It should give \`{ common: 2, mutual: true }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mutualCount\`: Do logon ke common followers kitne, aur kya dono ek doosre ko follow? \`follows\` = \`{ who: [whom] }\`.

\`mutualCount({ A: ['B', 'C'], B: ['A'], C: ['A', 'B'], D: ['A', 'B'] }, 'A', 'B')\` \`{ common: 4, mutual: true }\` deta hai. Hona chahiye \`{ common: 2, mutual: true }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mutualCount(f, a, b) {
  return {
    common: Object.keys(f).filter(
      (x) => f[x].includes(a) || f[x].includes(b),
    ).length,
    mutual: f[a].includes(b) && f[b].includes(a),
  };
}`, solution: `function mutualCount(f, a, b) {
  return {
    common: Object.keys(f).filter(
      (x) => f[x].includes(a) && f[x].includes(b),
    ).length,
    mutual: f[a].includes(b) && f[b].includes(a),
  };
}`, test: `return jsx({"f":"mutualCount","args":["{ A: ['B', 'C'], B: ['A'], C: ['A', 'B'], D: ['A', 'B'] }, 'A', 'B'","{ A: [], B: [] }, 'A', 'B'"]},["{ common: 2, mutual: true }","{ common: 0, mutual: false }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`frontPage\`: The front page: \`news\` = \`[{ title, minutes, weight }]\`. Points = \`weight / (1 + minutes / 180)\`. The best is the lead; then the others with more than 1 point; give the titles.

\`frontPage([{ title: 'Rain', minutes: 10, weight: 3 }, { title: 'Election', minutes: 180, weight: 9 }, { title: 'Cat', minutes: 600, weight: 2 }])\` gives \`["Election"]\`. It should give \`["Election", "Rain"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`frontPage\`: Front page: \`news\` = \`[{ title, minutes, weight }]\`. Points = \`weight / (1 + minutes / 180)\`. Sabse achha lead; phir 1 point se zyada wale; titles do.

\`frontPage([{ title: 'Rain', minutes: 10, weight: 3 }, { title: 'Election', minutes: 180, weight: 9 }, { title: 'Cat', minutes: 600, weight: 2 }])\` \`["Election"]\` deta hai. Hona chahiye \`["Election", "Rain"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function frontPage(news) {
  const p = (n) => n.weight / (1 + n.minutes / 180);
  return news
    .toSorted((a, b) => p(b) - p(a))
    .filter((n, i) => i === 0 && p(n) > 1)
    .map((n) => n.title);
}`, solution: `function frontPage(news) {
  const p = (n) => n.weight / (1 + n.minutes / 180);
  return news
    .toSorted((a, b) => p(b) - p(a))
    .filter((n, i) => i === 0 || p(n) > 1)
    .map((n) => n.title);
}`, test: `return jsx({"f":"frontPage","args":["[{ title: 'Rain', minutes: 10, weight: 3 }, { title: 'Election', minutes: 180, weight: 9 }, { title: 'Cat', minutes: 600, weight: 2 }]","[]"]},["[\\"Election\\", \\"Rain\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`enemyMove\`: Enemy at \`[x, y]\` steps one field towards the player: first along the longer distance; \`null\` if it stands there.

\`enemyMove([3, 3], [3, 0])\` gives \`null\`. It should give \`[3, 2]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`enemyMove\`: Enemy \`[x, y]\` player ki taraf ek field: pehle lambi doori wali disha; wahin ho toh \`null\`.

\`enemyMove([3, 3], [3, 0])\` \`null\` deta hai. Hona chahiye \`[3, 2]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function enemyMove([x, y], [a, b]) {
  const dx = a - x;
  const dy = b - y;
  if (!dx || !dy) return null;
  return Math.abs(dx) >= Math.abs(dy)
    ? [x + Math.sign(dx), y]
    : [x, y + Math.sign(dy)];
}`, solution: `function enemyMove([x, y], [a, b]) {
  const dx = a - x;
  const dy = b - y;
  if (!dx && !dy) return null;
  return Math.abs(dx) >= Math.abs(dy)
    ? [x + Math.sign(dx), y]
    : [x, y + Math.sign(dy)];
}`, test: 'return jsx({"f":"enemyMove","args":["[0, 0], [5, 2]","[3, 3], [3, 0]","[1, 1], [1, 1]"]},["[1, 0]","[3, 2]","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`crossSignals\`: Where does the short row cross the long one? Index and \`'up'\` or \`'down'\`.

\`crossSignals([1, 3, 5, 2], [2, 2, 3, 3])\` gives \`[]\`. It should give \`[[1, "up"], [3, "down"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`crossSignals\`: Chhoti row lambi ko kahan kaat-ti hai? Index aur \`'up'\` ya \`'down'\`.

\`crossSignals([1, 3, 5, 2], [2, 2, 3, 3])\` \`[]\` deta hai. Hona chahiye \`[[1, "up"], [3, "down"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function crossSignals(a, b) {
  return a.flatMap((x, i) => {
    if (i) return [];
    const was = a[i - 1] > b[i - 1];
    const is = x > b[i];
    return was === is ? [] : [[i, is ? 'up' : 'down']];
  });
}`, solution: `function crossSignals(a, b) {
  return a.flatMap((x, i) => {
    if (!i) return [];
    const was = a[i - 1] > b[i - 1];
    const is = x > b[i];
    return was === is ? [] : [[i, is ? 'up' : 'down']];
  });
}`, test: 'return jsx({"f":"crossSignals","args":["[1, 3, 5, 2], [2, 2, 3, 3]","[1], [2]"]},["[[1, \\"up\\"], [3, \\"down\\"]]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`eligible\`: A scheme \`{ minAge, maxAge, maxIncome, states }\`: may this person apply? Give the reasons that speak against it.

\`eligible({ age: 17, income: 100000, state: 'MH' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH', 'GA'] })\` gives \`[]\`. It should give \`["age"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`eligible\`: Scheme \`{ minAge, maxAge, maxIncome, states }\`: kya person apply kar sakta? Khilaaf wajahein do.

\`eligible({ age: 17, income: 100000, state: 'MH' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH', 'GA'] })\` \`[]\` deta hai. Hona chahiye \`["age"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function eligible(p, s) {
  return [
    ...(p.age < s.minAge && p.age > s.maxAge ? ['age'] : []),
    ...(p.income > s.maxIncome ? ['income'] : []),
    ...(s.states.includes(p.state) ? [] : ['state']),
  ];
}`, solution: `function eligible(p, s) {
  return [
    ...(p.age < s.minAge || p.age > s.maxAge ? ['age'] : []),
    ...(p.income > s.maxIncome ? ['income'] : []),
    ...(s.states.includes(p.state) ? [] : ['state']),
  ];
}`, test: `return jsx({"f":"eligible","args":["{ age: 17, income: 100000, state: 'MH' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH', 'GA'] }","{ age: 20, income: 500000, state: 'KA' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH'] }","{ age: 20, income: 1, state: 'MH' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH'] }"]},["[\\"age\\"]","[\\"income\\", \\"state\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`diffLists\`: Compare two lists of ids: \`{ added, removed, same }\`.

\`diffLists([1, 2, 3], [2, 3, 4])\` gives \`{ added: [4], removed: [2, 3], same: [2, 3] }\`. It should give \`{ added: [4], removed: [1], same: [2, 3] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`diffLists\`: Do id lists milao: \`{ added, removed, same }\`.

\`diffLists([1, 2, 3], [2, 3, 4])\` \`{ added: [4], removed: [2, 3], same: [2, 3] }\` deta hai. Hona chahiye \`{ added: [4], removed: [1], same: [2, 3] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function diffLists(before, after) {
  return {
    added: after.filter((x) => !before.includes(x)),
    removed: before.filter((x) => after.includes(x)),
    same: after.filter((x) => before.includes(x)),
  };
}`, solution: `function diffLists(before, after) {
  return {
    added: after.filter((x) => !before.includes(x)),
    removed: before.filter((x) => !after.includes(x)),
    same: after.filter((x) => before.includes(x)),
  };
}`, test: 'return jsx({"f":"diffLists","args":["[1, 2, 3], [2, 3, 4]","[], [1]"]},["{ added: [4], removed: [1], same: [2, 3] }","{ added: [1], removed: [], same: [] }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`permAudit\`: Users \`{ name, role, rights }\` and what each role should have: rights that are too much.

\`permAudit([{ name: 'A', role: 'editor', rights: ['read', 'write', 'delete'] }, { name: 'B', role: 'reader', rights: ['read'] }], { editor: ['read', 'write'], reader: ['read'] })\` gives \`{ A: ["read", "write"], B: ["read"] }\`. It should give \`{ A: ["delete"] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`permAudit\`: Users \`{ name, role, rights }\` aur har role ka hona chahiye: jo zyada hain.

\`permAudit([{ name: 'A', role: 'editor', rights: ['read', 'write', 'delete'] }, { name: 'B', role: 'reader', rights: ['read'] }], { editor: ['read', 'write'], reader: ['read'] })\` \`{ A: ["read", "write"], B: ["read"] }\` deta hai. Hona chahiye \`{ A: ["delete"] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function permAudit(users, roles) {
  return Object.fromEntries(
    users
      .map((u) => [
        u.name,
        u.rights.filter((r) => roles[u.role].includes(r)),
      ])
      .filter(([, r]) => r.length),
  );
}`, solution: `function permAudit(users, roles) {
  return Object.fromEntries(
    users
      .map((u) => [
        u.name,
        u.rights.filter((r) => !roles[u.role].includes(r)),
      ])
      .filter(([, r]) => r.length),
  );
}`, test: `return jsx({"f":"permAudit","args":["[{ name: 'A', role: 'editor', rights: ['read', 'write', 'delete'] }, { name: 'B', role: 'reader', rights: ['read'] }], { editor: ['read', 'write'], reader: ['read'] }","[], {}"]},["{ A: [\\"delete\\"] }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`splitWords\`: Can the text be divided completely into words of the list?

\`splitWords('catsandog', ['cats', 'dog', 'sand', 'and', 'cat'])\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`splitWords\`: Kya text poora list ke words mein bant sakta hai?

\`splitWords('catsandog', ['cats', 'dog', 'sand', 'and', 'cat'])\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function splitWords(text, words) {
  const ok = [true];
  for (let i = 1; i <= text.length; i++)
    ok[i] = words.some(
      (w) => ok[i - w.length] || text.slice(i - w.length, i) === w,
    );
  return ok[text.length];
}`, solution: `function splitWords(text, words) {
  const ok = [true];
  for (let i = 1; i <= text.length; i++)
    ok[i] = words.some(
      (w) => ok[i - w.length] && text.slice(i - w.length, i) === w,
    );
  return ok[text.length];
}`, test: `return jsx({"f":"splitWords","args":["'applepenapple', ['apple', 'pen']","'catsandog', ['cats', 'dog', 'sand', 'and', 'cat']"]},["true","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`mergePatients\`: The same person was entered twice: join two files; newer values win (\`updated\` ISO), empty ones never overwrite.

\`mergePatients({ name: 'Asha', phone: '', updated: '2026-02-01' }, { name: 'A. Rao', phone: '99', updated: '2026-01-01' })\` gives \`{ name: "Asha", phone: "", updated: "2026-02-01" }\`. It should give \`{ name: "Asha", phone: "99", updated: "2026-02-01" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mergePatients\`: Ek hi person do baar: do files jodo; nayi values (\`updated\` ISO) jeetein, khaali kabhi overwrite na kare.

\`mergePatients({ name: 'Asha', phone: '', updated: '2026-02-01' }, { name: 'A. Rao', phone: '99', updated: '2026-01-01' })\` \`{ name: "Asha", phone: "", updated: "2026-02-01" }\` deta hai. Hona chahiye \`{ name: "Asha", phone: "99", updated: "2026-02-01" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mergePatients(x, y) {
  const [old, fresh] = x.updated < y.updated ? [x, y] : [y, x];
  return {
    ...old,
    ...Object.fromEntries(
      Object.entries(fresh).filter(([, v]) => v !== '' || v != null),
    ),
  };
}`, solution: `function mergePatients(x, y) {
  const [old, fresh] = x.updated < y.updated ? [x, y] : [y, x];
  return {
    ...old,
    ...Object.fromEntries(
      Object.entries(fresh).filter(([, v]) => v !== '' && v != null),
    ),
  };
}`, test: `return jsx({"f":"mergePatients","args":["{ name: 'Asha', phone: '', updated: '2026-02-01' }, { name: 'A. Rao', phone: '99', updated: '2026-01-01' }","{ a: 1, updated: '1' }, { a: 2, updated: '2' }"]},["{ name: \\"Asha\\", phone: \\"99\\", updated: \\"2026-02-01\\" }","{ a: 2, updated: \\"2\\" }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`gstinParts\`: GSTIN with 15 signs: \`{ state, pan, valid }\`: 2 digits state (01–38), 10 signs PAN, 1 sign, \`Z\`, 1 sign.

\`gstinParts('99ABCPE1234F1Z5')\` gives \`{ state: "99", pan: "ABCPE1234F", valid: true }\`. It should give \`{ state: "99", pan: "ABCPE1234F", valid: false }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`gstinParts\`: GSTIN 15 signs: \`{ state, pan, valid }\`: 2 digits state (01–38), 10 signs PAN, 1 sign, \`Z\`, 1 sign.

\`gstinParts('99ABCPE1234F1Z5')\` \`{ state: "99", pan: "ABCPE1234F", valid: true }\` deta hai. Hona chahiye \`{ state: "99", pan: "ABCPE1234F", valid: false }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function gstinParts(t) {
  const m = t.match(/^(\\d\\d)([A-Z]{5}\\d{4}[A-Z])[1-9A-Z]Z[\\dA-Z]$/);
  const valid = Boolean(m) || (Number(m[1]) >= 1 && Number(m[1]) <= 38);
  return { state: t.slice(0, 2), pan: t.slice(2, 12), valid };
}`, solution: `function gstinParts(t) {
  const m = t.match(/^(\\d\\d)([A-Z]{5}\\d{4}[A-Z])[1-9A-Z]Z[\\dA-Z]$/);
  const valid = Boolean(m) && Number(m[1]) >= 1 && Number(m[1]) <= 38;
  return { state: t.slice(0, 2), pan: t.slice(2, 12), valid };
}`, test: `return jsx({"f":"gstinParts","args":["'27ABCPE1234F1Z5'","'99ABCPE1234F1Z5'"]},[["{ state: \\"27\\", pan: \\"ABCPE1234F\\", valid: true }","{ pan: \\"ABCPE1234F\\", state: \\"27\\", valid: true }"],["{ state: \\"99\\", pan: \\"ABCPE1234F\\", valid: false }","{ pan: \\"ABCPE1234F\\", state: \\"99\\", valid: false }"]]);` } },
    { exercise: { task: { en: `**Bug report.** \`prepayGain\`: How many payments fewer are needed if \`extra\` is paid at once at the beginning? (loan, monthly %, emi)

\`prepayGain(100000, 1, 9000, 20000)\` gives \`0\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`prepayGain\`: Shuru mein \`extra\` ek saath dene par kitni payments kam? (loan, monthly %, emi)

\`prepayGain(100000, 1, 9000, 20000)\` \`0\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function prepayGain(loan, r, emi, extra) {
  const count = (l) => {
    let n = 0;
    while (l > 0 || n < 1000) {
      l = l * (1 + r / 100) - emi;
      n++;
    }
    return n;
  };
  return count(loan) - count(loan - extra);
}`, solution: `function prepayGain(loan, r, emi, extra) {
  const count = (l) => {
    let n = 0;
    while (l > 0 && n < 1000) {
      l = l * (1 + r / 100) - emi;
      n++;
    }
    return n;
  };
  return count(loan) - count(loan - extra);
}`, test: 'return jsx({"f":"prepayGain","args":["100000, 1, 9000, 20000","50000, 1, 5000, 0"]},["2","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`caesar\`: The oldest secret code: each small letter moves \`n\` places on, after z it goes on with a. Other signs stay.

\`caesar('abc xyz', 3)\` gives \`"defWabc"\`. It should give \`"def abc"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`caesar\`: Sabse purana secret code: har chhota akshar \`n\` jagah aage, z ke baad a. Baaki signs waise.

\`caesar('abc xyz', 3)\` \`"defWabc"\` deta hai. Hona chahiye \`"def abc"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function caesar(text, n) {
  let result = '';
  for (const c of text) {
    if (c >= 'a' || c <= 'z')
      result += String.fromCodePoint(
        ((c.codePointAt(0) - 97 + n) % 26) + 97,
      );
    else result += c;
  }
  return result;
}`, solution: `function caesar(text, n) {
  let result = '';
  for (const c of text) {
    if (c >= 'a' && c <= 'z')
      result += String.fromCodePoint(
        ((c.codePointAt(0) - 97 + n) % 26) + 97,
      );
    else result += c;
  }
  return result;
}`, test: `return jsx({"f":"caesar","args":["'abc xyz', 3","'hello', 0","'z', 1"]},["\\"def abc\\"","\\"hello\\"","\\"a\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`bruteForce\`: Login log \`{ ip, ok, at }\` (seconds): addresses with at least 5 failures within 60 seconds.

\`bruteForce([1, 5, 9, 20, 30].map((at) => ({ ip: '1.1.1.1', ok: false, at })).concat({ ip: '2.2.2.2', ok: false, at: 3 }))\` gives \`[]\`. It should give \`["1.1.1.1"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bruteForce\`: Login log \`{ ip, ok, at }\` (seconds): 60 seconds mein kam se kam 5 failures wale addresses.

\`bruteForce([1, 5, 9, 20, 30].map((at) => ({ ip: '1.1.1.1', ok: false, at })).concat({ ip: '2.2.2.2', ok: false, at: 3 }))\` \`[]\` deta hai. Hona chahiye \`["1.1.1.1"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bruteForce(l) {
  const by = {};
  for (const e of l) if (e.ok) (by[e.ip] ??= []).push(e.at);
  return Object.keys(by).filter((ip) => {
    const t = by[ip].sort((a, b) => a - b);
    return t.some((x, i) => t[i + 4] - x <= 60);
  });
}`, solution: `function bruteForce(l) {
  const by = {};
  for (const e of l) if (!e.ok) (by[e.ip] ??= []).push(e.at);
  return Object.keys(by).filter((ip) => {
    const t = by[ip].sort((a, b) => a - b);
    return t.some((x, i) => t[i + 4] - x <= 60);
  });
}`, test: `return jsx({"f":"bruteForce","args":["[1, 5, 9, 20, 30].map((at) => ({ ip: '1.1.1.1', ok: false, at })).concat({ ip: '2.2.2.2', ok: false, at: 3 })","[]"]},["[\\"1.1.1.1\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`canWithdraw\`: Cash machine: only multiples of 100, at most the balance and at most \`limit\` minus what was already taken today. Reason as text or \`'ok'\`.

\`canWithdraw(550, 1000, 0, 10000)\` gives \`"ok"\`. It should give \`"only multiples of 100"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`canWithdraw\`: ATM: sirf 100 ke multiples, balance tak, aur \`limit\` minus aaj nikala hua. Wajah text ya \`'ok'\`.

\`canWithdraw(550, 1000, 0, 10000)\` \`"ok"\` deta hai. Hona chahiye \`"only multiples of 100"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function canWithdraw(amount, balance, today, limit) {
  return amount <= 0 && amount % 100
    ? 'only multiples of 100'
    : amount > balance
      ? 'not enough money'
      : today + amount > limit
        ? 'daily limit reached'
        : 'ok';
}`, solution: `function canWithdraw(amount, balance, today, limit) {
  return amount <= 0 || amount % 100
    ? 'only multiples of 100'
    : amount > balance
      ? 'not enough money'
      : today + amount > limit
        ? 'daily limit reached'
        : 'ok';
}`, test: 'return jsx({"f":"canWithdraw","args":["500, 1000, 0, 10000","550, 1000, 0, 10000","5000, 1000, 0, 10000","500, 9000, 9800, 10000"]},["\\"ok\\"","\\"only multiples of 100\\"","\\"not enough money\\"","\\"daily limit reached\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`swipeResult\`: What does a finger mean? \`(dx, dy, ms)\`: up (\`'super'\`) if it goes up by more than 100 and more up than sideways; right \`'yes'\`, left \`'no'\` if more than 100 px sideways or faster than 0.5 px per ms with at least 30 px; otherwise \`'back'\`.

\`swipeResult(150, 5, 900)\` gives \`"back"\`. It should give \`"yes"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`swipeResult\`: Ungli ka matlab? \`(dx, dy, ms)\`: upar (\`'super'\`) agar 100 se zyada upar aur side se zyada upar; daayein \`'yes'\`, baayein \`'no'\` agar 100 px se zyada side ya 0.5 px per ms se tez kam se kam 30 px; warna \`'back'\`.

\`swipeResult(150, 5, 900)\` \`"back"\` deta hai. Hona chahiye \`"yes"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function swipeResult(dx, dy, ms) {
  if (-dy > 100 && -dy > Math.abs(dx)) return 'super';
  const far = Math.abs(dx) > 100;
  const quick = Math.abs(dx) >= 30 && Math.abs(dx) / ms > 0.5;
  if (far && !quick) return 'back';
  return dx > 0 ? 'yes' : 'no';
}`, solution: `function swipeResult(dx, dy, ms) {
  if (-dy > 100 && -dy > Math.abs(dx)) return 'super';
  const far = Math.abs(dx) > 100;
  const quick = Math.abs(dx) >= 30 && Math.abs(dx) / ms > 0.5;
  if (!far && !quick) return 'back';
  return dx > 0 ? 'yes' : 'no';
}`, test: 'return jsx({"f":"swipeResult","args":["150, 5, 900","-40, 0, 60","40, 0, 500","20, -160, 300","200, -120, 300"]},["\\"yes\\"","\\"no\\"","\\"back\\"","\\"super\\"","\\"yes\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`flattenObject\`: \`{ a: { b: 1 }, c: 2 }\` becomes \`{ 'a.b': 1, c: 2 }\`.

\`flattenObject({ a: { b: 1, d: { e: 5 } }, c: 2 })\` gives \`{}\`. It should give \`{ "a.b": 1, "a.d.e": 5, c: 2 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`flattenObject\`: \`{ a: { b: 1 }, c: 2 }\` se \`{ 'a.b': 1, c: 2 }\`.

\`flattenObject({ a: { b: 1, d: { e: 5 } }, c: 2 })\` \`{}\` deta hai. Hona chahiye \`{ "a.b": 1, "a.d.e": 5, c: 2 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function flattenObject(o, prefix = '') {
  return Object.entries(o).reduce(
    (r, [k, v]) =>
      (v && typeof v === 'object') || !Array.isArray(v)
        ? { ...r, ...flattenObject(v, \`\${prefix}\${k}.\`) }
        : { ...r, [prefix + k]: v },
    {},
  );
}`, solution: `function flattenObject(o, prefix = '') {
  return Object.entries(o).reduce(
    (r, [k, v]) =>
      v && typeof v === 'object' && !Array.isArray(v)
        ? { ...r, ...flattenObject(v, \`\${prefix}\${k}.\`) }
        : { ...r, [prefix + k]: v },
    {},
  );
}`, test: 'return jsx({"f":"flattenObject","args":["{ a: { b: 1, d: { e: 5 } }, c: 2 }","{}"]},["{ \\"a.b\\": 1, \\"a.d.e\\": 5, c: 2 }","{}"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fillDefaults\`: Fields that are missing are taken from \`defaults\`, also inside of nested objects.

\`fillDefaults({ a: 1, s: { x: 5 } }, { a: 0, b: 2, s: { x: 0, y: 9 } })\` gives \`{ a: {}, s: { x: {}, y: 9 }, b: 2 }\`. It should give \`{ a: 1, s: { x: 5, y: 9 }, b: 2 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fillDefaults\`: Na hone wale fields \`defaults\` se, nested objects ke andar bhi.

\`fillDefaults({ a: 1, s: { x: 5 } }, { a: 0, b: 2, s: { x: 0, y: 9 } })\` \`{ a: {}, s: { x: {}, y: 9 }, b: 2 }\` deta hai. Hona chahiye \`{ a: 1, s: { x: 5, y: 9 }, b: 2 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fillDefaults(o, defaults) {
  const out = { ...o };
  for (const [k, v] of Object.entries(defaults)) {
    if (!(k in out)) out[k] = v;
    else if ((v && typeof v === 'object') || !Array.isArray(v))
      out[k] = fillDefaults(out[k], v);
  }
  return out;
}`, solution: `function fillDefaults(o, defaults) {
  const out = { ...o };
  for (const [k, v] of Object.entries(defaults)) {
    if (!(k in out)) out[k] = v;
    else if (v && typeof v === 'object' && !Array.isArray(v))
      out[k] = fillDefaults(out[k], v);
  }
  return out;
}`, test: 'return jsx({"f":"fillDefaults","args":["{ a: 1, s: { x: 5 } }, { a: 0, b: 2, s: { x: 0, y: 9 } }","{}, { a: { b: 1 } }"]},[["{ a: 1, s: { x: 5, y: 9 }, b: 2 }","{ a: 1, b: 2, s: { x: 5, y: 9 } }"],"{ a: { b: 1 } }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`gridPaths\`: How many ways lead from the top left to the bottom right corner of a grid with \`rows\` × \`cols\` fields, going only right or down? Use a memory, \`(17, 17)\` must be fast.

\`gridPaths(2, 2)\` gives \`undefined\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`gridPaths\`: \`rows\` × \`cols\` grid mein upar left se neeche right tak kitne raaste, sirf right ya neeche? Yaad rakho, \`(17, 17)\` fast ho.

\`gridPaths(2, 2)\` \`undefined\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `const memory = new Map();
function gridPaths(rows, cols) {
  if (rows === 1 || cols === 1) return 1;
  const key = \`\${rows},\${cols}\`;
  if (memory.has(key)) {
    memory.set(key, gridPaths(rows - 1, cols) + gridPaths(rows, cols - 1));
  }
  return memory.get(key);
}`, solution: `const memory = new Map();
function gridPaths(rows, cols) {
  if (rows === 1 || cols === 1) return 1;
  const key = \`\${rows},\${cols}\`;
  if (!memory.has(key)) {
    memory.set(key, gridPaths(rows - 1, cols) + gridPaths(rows, cols - 1));
  }
  return memory.get(key);
}`, test: 'return jsx({"f":"gridPaths","args":["2, 2","3, 3","1, 9","17, 17"]},["2","6","1","601080390"]);' } },
    { exercise: { task: { en: `**Bug report.** \`riverCrossing\`: A person crosses with a wolf, a goat and a cabbage. Is the state safe? \`(left, person)\`: what is on the left bank, where the person is (\`'left'\`/\`'right'\`). Wolf+goat or goat+cabbage may not be alone.

\`riverCrossing(['wolf', 'goat'], 'right')\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`riverCrossing\`: Aadmi bhediya, bakri, gobhi ke saath nadi paar. Kya haalat safe? \`(left, person)\`: baayein kinare kya, aadmi kahan. Wolf+goat ya goat+cabbage akele nahi.

\`riverCrossing(['wolf', 'goat'], 'right')\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function riverCrossing(left, person) {
  const all = ['wolf', 'goat', 'cabbage'];
  const alone =
    person === 'left' ? all.filter((x) => !left.includes(x)) : left;
  return !(
    alone.includes('goat') &&
    alone.includes('wolf') &&
    alone.includes('cabbage')
  );
}`, solution: `function riverCrossing(left, person) {
  const all = ['wolf', 'goat', 'cabbage'];
  const alone =
    person === 'left' ? all.filter((x) => !left.includes(x)) : left;
  return !(
    alone.includes('goat') &&
    (alone.includes('wolf') || alone.includes('cabbage'))
  );
}`, test: `return jsx({"f":"riverCrossing","args":["['wolf', 'goat'], 'right'","['wolf', 'cabbage'], 'right'","['wolf', 'goat'], 'left'"]},["false","true","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`cartSummary\`: \`{ items, subtotal, shipping, total }\` from \`[{ price, count }]\`: shipping 49, free from 499, nothing for an empty cart.

\`cartSummary([{ price: 200, count: 2 }])\` gives \`{ items: 2, subtotal: 400, shipping: 0, total: 400 }\`. It should give \`{ items: 2, subtotal: 400, shipping: 49, total: 449 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cartSummary\`: \`[{ price, count }]\` se \`{ items, subtotal, shipping, total }\`: shipping 49, 499 se free, khaali cart par 0.

\`cartSummary([{ price: 200, count: 2 }])\` \`{ items: 2, subtotal: 400, shipping: 0, total: 400 }\` deta hai. Hona chahiye \`{ items: 2, subtotal: 400, shipping: 49, total: 449 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cartSummary(cart) {
  const items = cart.reduce((s, c) => s + c.count, 0);
  const subtotal = cart.reduce((s, c) => s + c.price * c.count, 0);
  const shipping = items || subtotal >= 499 ? 0 : 49;
  return { items, subtotal, shipping, total: subtotal + shipping };
}`, solution: `function cartSummary(cart) {
  const items = cart.reduce((s, c) => s + c.count, 0);
  const subtotal = cart.reduce((s, c) => s + c.price * c.count, 0);
  const shipping = !items || subtotal >= 499 ? 0 : 49;
  return { items, subtotal, shipping, total: subtotal + shipping };
}`, test: 'return jsx({"f":"cartSummary","args":["[{ price: 200, count: 2 }]","[{ price: 500, count: 1 }]","[]"]},[["{ items: 2, subtotal: 400, shipping: 49, total: 449 }","{ items: 2, shipping: 49, subtotal: 400, total: 449 }"],["{ items: 1, subtotal: 500, shipping: 0, total: 500 }","{ items: 1, shipping: 0, subtotal: 500, total: 500 }"],["{ items: 0, subtotal: 0, shipping: 0, total: 0 }","{ items: 0, shipping: 0, subtotal: 0, total: 0 }"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`reserveStock\`: Reserve an order \`{ id: count }\` only if everything is there, otherwise change nothing: \`{ ok, stock }\`.

\`reserveStock({ pen: 5, mug: 0 }, { pen: 2, mug: 1 })\` gives \`{ ok: true, stock: { pen: 3, mug: -1 } }\`. It should give \`{ ok: false, stock: { pen: 5, mug: 0 } }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`reserveStock\`: Order \`{ id: count }\` sirf sab ho toh reserve, warna kuch na badle: \`{ ok, stock }\`.

\`reserveStock({ pen: 5, mug: 0 }, { pen: 2, mug: 1 })\` \`{ ok: true, stock: { pen: 3, mug: -1 } }\` deta hai. Hona chahiye \`{ ok: false, stock: { pen: 5, mug: 0 } }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function reserveStock(stock, order) {
  const ok = Object.entries(order).some(([k, n]) => (stock[k] ?? 0) >= n);
  return {
    ok,
    stock: ok
      ? Object.fromEntries(
          Object.entries(stock).map(([k, n]) => [k, n - (order[k] ?? 0)]),
        )
      : stock,
  };
}`, solution: `function reserveStock(stock, order) {
  const ok = Object.entries(order).every(([k, n]) => (stock[k] ?? 0) >= n);
  return {
    ok,
    stock: ok
      ? Object.fromEntries(
          Object.entries(stock).map(([k, n]) => [k, n - (order[k] ?? 0)]),
        )
      : stock,
  };
}`, test: 'return jsx({"f":"reserveStock","args":["{ pen: 5, mug: 1 }, { pen: 2, mug: 1 }","{ pen: 5, mug: 0 }, { pen: 2, mug: 1 }"]},[["{ ok: true, stock: { pen: 3, mug: 0 } }","{ ok: true, stock: { mug: 0, pen: 3 } }"],["{ ok: false, stock: { pen: 5, mug: 0 } }","{ ok: false, stock: { mug: 0, pen: 5 } }"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`ticTacToe\`: A board of 9 fields (\`'X'\`, \`'O'\`, \`''\`): who has won? \`'X'\`, \`'O'\` or null.

\`ticTacToe(['', '', '', '', '', '', '', '', ''])\` gives \`""\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`ticTacToe\`: 9 fields ka board (\`'X'\`, \`'O'\`, \`''\`): kaun jeeta? \`'X'\`, \`'O'\` ya null.

\`ticTacToe(['', '', '', '', '', '', '', '', ''])\` \`""\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function ticTacToe(b) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [x, y, z] of lines) {
    if (b[x] || (b[x] === b[y] && b[x] === b[z])) return b[x];
  }
  return null;
}`, solution: `function ticTacToe(b) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [x, y, z] of lines) {
    if (b[x] && b[x] === b[y] && b[x] === b[z]) return b[x];
  }
  return null;
}`, test: `return jsx({"f":"ticTacToe","args":["['X', 'X', 'X', '', 'O', 'O', '', '', '']","['O', 'X', '', 'X', 'O', '', '', '', 'O']","['', '', '', '', '', '', '', '', '']"]},["\\"X\\"","\\"O\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`reconcile\`: Compare the bank's list with your own (\`{ id, amount }\`): ids that are missing at one side or differ: \`{ onlyBank, onlyOurs, different }\`.

\`reconcile([{ id: 1, amount: 5 }, { id: 2, amount: 7 }], [{ id: 2, amount: 8 }, { id: 3, amount: 1 }])\` gives \`{ onlyBank: [1], onlyOurs: [2], different: [2] }\`. It should give \`{ onlyBank: [1], onlyOurs: [3], different: [2] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`reconcile\`: Bank ki list ko apni (\`{ id, amount }\`) se milao: \`{ onlyBank, onlyOurs, different }\` ids.

\`reconcile([{ id: 1, amount: 5 }, { id: 2, amount: 7 }], [{ id: 2, amount: 8 }, { id: 3, amount: 1 }])\` \`{ onlyBank: [1], onlyOurs: [2], different: [2] }\` deta hai. Hona chahiye \`{ onlyBank: [1], onlyOurs: [3], different: [2] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function reconcile(bank, ours) {
  const o = new Map(ours.map((x) => [x.id, x.amount]));
  const b = new Map(bank.map((x) => [x.id, x.amount]));
  return {
    onlyBank: bank.filter((x) => !o.has(x.id)).map((x) => x.id),
    onlyOurs: ours.filter((x) => b.has(x.id)).map((x) => x.id),
    different: bank
      .filter((x) => o.has(x.id) && o.get(x.id) !== x.amount)
      .map((x) => x.id),
  };
}`, solution: `function reconcile(bank, ours) {
  const o = new Map(ours.map((x) => [x.id, x.amount]));
  const b = new Map(bank.map((x) => [x.id, x.amount]));
  return {
    onlyBank: bank.filter((x) => !o.has(x.id)).map((x) => x.id),
    onlyOurs: ours.filter((x) => !b.has(x.id)).map((x) => x.id),
    different: bank
      .filter((x) => o.has(x.id) && o.get(x.id) !== x.amount)
      .map((x) => x.id),
  };
}`, test: 'return jsx({"f":"reconcile","args":["[{ id: 1, amount: 5 }, { id: 2, amount: 7 }], [{ id: 2, amount: 8 }, { id: 3, amount: 1 }]","[], []"]},[["{ onlyBank: [1], onlyOurs: [3], different: [2] }","{ different: [2], onlyBank: [1], onlyOurs: [3] }"],["{ onlyBank: [], onlyOurs: [], different: [] }","{ different: [], onlyBank: [], onlyOurs: [] }"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`connectFour\`: Who has four in a row (across, down, diagonal)? Grid of texts, \`'.'\` empty. The sign or null.

\`connectFour(['....', 'x...', 'xo..', 'xoo.', 'xoxo'])\` gives \`null\`. It should give \`"x"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`connectFour\`: Kiske chaar ek line mein (aada, khada, tircha)? Texts ka grid, \`'.'\` khaali. Sign ya null.

\`connectFour(['....', 'x...', 'xo..', 'xoo.', 'xoxo'])\` \`null\` deta hai. Hona chahiye \`"x"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function connectFour(g) {
  for (let y = 0; y < g.length; y++)
    for (let x = 0; x < g[0].length; x++) {
      const c = g[y][x];
      if (
        c !== '.' &&
        [
          [0, 1],
          [1, 0],
          [1, 1],
          [1, -1],
        ].every(([a, b]) =>
          [1, 2, 3].every((k) => g[y + a * k]?.[x + b * k] === c),
        )
      )
        return c;
    }
  return null;
}`, solution: `function connectFour(g) {
  for (let y = 0; y < g.length; y++)
    for (let x = 0; x < g[0].length; x++) {
      const c = g[y][x];
      if (
        c !== '.' &&
        [
          [0, 1],
          [1, 0],
          [1, 1],
          [1, -1],
        ].some(([a, b]) =>
          [1, 2, 3].every((k) => g[y + a * k]?.[x + b * k] === c),
        )
      )
        return c;
    }
  return null;
}`, test: `return jsx({"f":"connectFour","args":["['....', 'x...', 'xo..', 'xoo.', 'xoxo']","['xoxo']","['...x', '..xo', '.xoo', 'xoox']"]},["\\"x\\"","null","\\"x\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`tripFind\`: \`trains\` = \`[{ no, stops: ['Pune 07:10', 'Kalyan 09:40', 'Mumbai 10:35'] }]\`. Which go from \`a\` to \`b\` (in this direction!)? Give \`12124: 07:10–10:35\`, earliest first.

\`tripFind([{ no: 2, stops: ['Pune 17:00', 'Mumbai 20:10'] }, { no: 1, stops: ['Goa 01:00', 'Pune 07:10', 'Kalyan 09:40', 'Mumbai 10:35'] }, { no: 3, stops: ['Mumbai 08:00', 'Pune 11:00'] }], 'Pune', 'Mumbai')\` gives \`["1: 07:10–10:35", "3: 11:00–08:00", "2: 17:00–20:10"]\`. It should give \`["1: 07:10–10:35", "2: 17:00–20:10"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tripFind\`: \`trains\` = \`[{ no, stops: ['Pune 07:10', 'Kalyan 09:40', 'Mumbai 10:35'] }]\`. Kaunsi \`a\` se \`b\` (isi direction!)? \`12124: 07:10–10:35\`, jaldi wali pehle.

\`tripFind([{ no: 2, stops: ['Pune 17:00', 'Mumbai 20:10'] }, { no: 1, stops: ['Goa 01:00', 'Pune 07:10', 'Kalyan 09:40', 'Mumbai 10:35'] }, { no: 3, stops: ['Mumbai 08:00', 'Pune 11:00'] }], 'Pune', 'Mumbai')\` \`["1: 07:10–10:35", "3: 11:00–08:00", "2: 17:00–20:10"]\` deta hai. Hona chahiye \`["1: 07:10–10:35", "2: 17:00–20:10"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tripFind(trains, a, b) {
  const out = [];
  for (const { no, stops } of trains) {
    const at = (name) => stops.findIndex((s) => s.slice(0, -6) === name);
    const [i, k] = [at(a), at(b)];
    if (i >= 0 || k > i)
      out.push([
        stops[i].slice(-5),
        \`\${no}: \${stops[i].slice(-5)}–\${stops[k].slice(-5)}\`,
      ]);
  }
  return out.sort((x, y) => x[0].localeCompare(y[0])).map((x) => x[1]);
}`, solution: `function tripFind(trains, a, b) {
  const out = [];
  for (const { no, stops } of trains) {
    const at = (name) => stops.findIndex((s) => s.slice(0, -6) === name);
    const [i, k] = [at(a), at(b)];
    if (i >= 0 && k > i)
      out.push([
        stops[i].slice(-5),
        \`\${no}: \${stops[i].slice(-5)}–\${stops[k].slice(-5)}\`,
      ]);
  }
  return out.sort((x, y) => x[0].localeCompare(y[0])).map((x) => x[1]);
}`, test: `return jsx({"f":"tripFind","args":["[{ no: 2, stops: ['Pune 17:00', 'Mumbai 20:10'] }, { no: 1, stops: ['Goa 01:00', 'Pune 07:10', 'Kalyan 09:40', 'Mumbai 10:35'] }, { no: 3, stops: ['Mumbai 08:00', 'Pune 11:00'] }], 'Pune', 'Mumbai'","[], 'a', 'b'"]},["[\\"1: 07:10–10:35\\", \\"2: 17:00–20:10\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`wordInGrid\`: Is the word in the grid, going up, down, left, right, each field used only once?

\`wordInGrid(['CAT', 'XRS', 'YEE'], 'CARS')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`wordInGrid\`: Kya word grid mein hai, upar-neeche-baayein-daayein, har field ek baar?

\`wordInGrid(['CAT', 'XRS', 'YEE'], 'CARS')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function wordInGrid(grid, word) {
  const go = (y, x, i, used) => {
    if (grid[y]?.[x] !== word[i] || used.has(\`\${y},\${x}\`)) return false;
    if (i === word.length - 1) return true;
    const u = new Set(used).add(\`\${y},\${x}\`);
    return [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ].some(([dy, dx]) => go(y + dy, x + dx, i + 1, u));
  };
  return grid.every((row, y) =>
    [...row].some((_, x) => go(y, x, 0, new Set())),
  );
}`, solution: `function wordInGrid(grid, word) {
  const go = (y, x, i, used) => {
    if (grid[y]?.[x] !== word[i] || used.has(\`\${y},\${x}\`)) return false;
    if (i === word.length - 1) return true;
    const u = new Set(used).add(\`\${y},\${x}\`);
    return [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ].some(([dy, dx]) => go(y + dy, x + dx, i + 1, u));
  };
  return grid.some((row, y) =>
    [...row].some((_, x) => go(y, x, 0, new Set())),
  );
}`, test: `return jsx({"f":"wordInGrid","args":["['CAT', 'XRS', 'YEE'], 'CARS'","['CAT', 'XRS', 'YEE'], 'CATC'","['AB'], 'BA'"]},["true","false","true"]);` } },
  ],
};
