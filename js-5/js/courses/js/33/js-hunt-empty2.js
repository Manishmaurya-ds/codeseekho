export default {
  id: 'js-hunt-empty2',
  title: { en: 'Bug hunt: nothing there (2)', hi: 'Bug hunt: Kuch nahi hai (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`portionsLeft\`: How many portions of this recipe are still possible?

\`portionsLeft({ eggs: 2 }, {})\` gives \`NaN\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`portionsLeft\`: Is recipe ke kitne portions abhi ban sakte hain?

\`portionsLeft({ eggs: 2 }, {})\` \`NaN\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function portionsLeft(recipe, stock) {
  return Math.min(
    ...Object.entries(recipe).map(([i, n]) => Math.floor(stock[i] / n)),
  );
}`, solution: `function portionsLeft(recipe, stock) {
  return Math.min(
    ...Object.entries(recipe).map(([i, n]) =>
      Math.floor((stock[i] ?? 0) / n),
    ),
  );
}`, test: 'return jsx({"f":"portionsLeft","args":["{ milk: 100, leaves: 5 }, { milk: 950, leaves: 30 }","{ eggs: 2 }, {}"]},["6","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`commitType\`: Commit messages such as \`feat(cart): add coupons\` or \`fix: total\`: give \`{ type, scope, text }\`; without brackets \`scope\` is null; a message of another form gives null.

\`commitType('feat(cart): add coupons')\` gives \`{ type: "feat", scope: null, text: "add coupons" }\`. It should give \`{ type: "feat", scope: "cart", text: "add coupons" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`commitType\`: Commit messages jaise \`feat(cart): add coupons\` ya \`fix: total\`: \`{ type, scope, text }\`; bina brackets \`scope\` null; doosra form null.

\`commitType('feat(cart): add coupons')\` \`{ type: "feat", scope: null, text: "add coupons" }\` deta hai. Hona chahiye \`{ type: "feat", scope: "cart", text: "add coupons" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function commitType(message) {
  const m = message.match(/^(\\w+)(?:\\(([^)]+)\\))?: (.+)$/);
  return m ? { type: m[1], scope: m[2] && null, text: m[3] } : null;
}`, solution: `function commitType(message) {
  const m = message.match(/^(\\w+)(?:\\(([^)]+)\\))?: (.+)$/);
  return m ? { type: m[1], scope: m[2] ?? null, text: m[3] } : null;
}`, test: `return jsx({"f":"commitType","args":["'feat(cart): add coupons'","'fix: total'","'changed something'"]},[["{ type: \\"feat\\", scope: \\"cart\\", text: \\"add coupons\\" }","{ scope: \\"cart\\", text: \\"add coupons\\", type: \\"feat\\" }"],["{ type: \\"fix\\", scope: null, text: \\"total\\" }","{ scope: null, text: \\"total\\", type: \\"fix\\" }"],"null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`launchWindow\`: Allowed: wind under 10, clouds under 50, no lightning. First hour of \`[{ hour, wind, clouds, lightning }]\` from which on it stays good for 2 hours; otherwise null.

\`launchWindow([{ hour: 1, wind: 1, clouds: 1, lightning: true }])\` gives \`undefined\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`launchWindow\`: Allowed: hawa 10 se kam, baadal 50 se kam, bijli nahi. \`[{ hour, wind, clouds, lightning }]\` ka pehla ghanta jahan se 2 ghante achha; warna null.

\`launchWindow([{ hour: 1, wind: 1, clouds: 1, lightning: true }])\` \`undefined\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function launchWindow(l) {
  const ok = (h) => h && h.wind < 10 && h.clouds < 50 && !h.lightning;
  return l.find((h, i) => ok(h) && ok(l[i + 1]))?.hour;
}`, solution: `function launchWindow(l) {
  const ok = (h) => h && h.wind < 10 && h.clouds < 50 && !h.lightning;
  return l.find((h, i) => ok(h) && ok(l[i + 1]))?.hour ?? null;
}`, test: 'return jsx({"f":"launchWindow","args":["[{ hour: 6, wind: 12, clouds: 10, lightning: false }, { hour: 7, wind: 5, clouds: 10, lightning: false }, { hour: 8, wind: 6, clouds: 20, lightning: false }]","[{ hour: 1, wind: 1, clouds: 1, lightning: true }]"]},["7","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`linkedMiddle\`: The value in the middle of a linked list (with two middles the second one), with one pass: a slow and a fast pointer.

\`linkedMiddle({ value: 7, next: { value: 9, next: null } })\` crashes. It should give \`9\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`linkedMiddle\`: Linked list ke beech ki value (do ho toh doosri), ek pass: slow aur fast pointer.

\`linkedMiddle({ value: 7, next: { value: 9, next: null } })\` crash hota hai. Hona chahiye \`9\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function linkedMiddle(head) {
  let slow = head;
  let fast = head;
  while (fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow.value;
}`, solution: `function linkedMiddle(head) {
  let slow = head;
  let fast = head;
  while (fast?.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow.value;
}`, test: 'return jsx({"f":"linkedMiddle","args":["{ value: 1, next: { value: 2, next: { value: 3, next: null } } }","{ value: 7, next: { value: 9, next: null } }"]},["2","9"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cheapestItem\`: The name of the cheapest thing that is in stock (\`count > 0\`); nothing: null.

\`cheapestItem([])\` crashes. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cheapestItem\`: Stock (\`count > 0\`) mein sabse sasti cheez ka naam; na ho: null.

\`cheapestItem([])\` crash hota hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cheapestItem(items) {
  return (
    items
      .filter((i) => i.count > 0)
      .reduce((a, b) => (a && a.price <= b.price ? a : b), null).name ??
    null
  );
}`, solution: `function cheapestItem(items) {
  return (
    items
      .filter((i) => i.count > 0)
      .reduce((a, b) => (a && a.price <= b.price ? a : b), null)?.name ??
    null
  );
}`, test: `return jsx({"f":"cheapestItem","args":["[{ name: 'Pen', price: 10, count: 0 }, { name: 'Mug', price: 90, count: 2 }]","[]"]},["\\"Mug\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`findDeep\`: Find the object with this \`id\` in a tree with \`children\`; give its \`name\` or null.

\`findDeep([{ id: 1, name: 'A', children: [{ id: 2, name: 'B' }] }], 2)\` gives \`null\`. It should give \`"B"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`findDeep\`: \`children\` wale tree mein is \`id\` ka object; \`name\` ya null.

\`findDeep([{ id: 1, name: 'A', children: [{ id: 2, name: 'B' }] }], 2)\` \`null\` deta hai. Hona chahiye \`"B"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function findDeep(nodes, id) {
  for (const n of nodes) {
    if (n.id === id) return n.name;
    const hit = findDeep(n.children && [], id);
    if (hit !== null) return hit;
  }
  return null;
}`, solution: `function findDeep(nodes, id) {
  for (const n of nodes) {
    if (n.id === id) return n.name;
    const hit = findDeep(n.children ?? [], id);
    if (hit !== null) return hit;
  }
  return null;
}`, test: `return jsx({"f":"findDeep","args":["[{ id: 1, name: 'A', children: [{ id: 2, name: 'B' }] }], 2","[], 1"]},["\\"B\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`topArtists\`: Plays \`{ artist, seconds }\`: only plays of at least 30 s count; \`[artist, plays]\`, most first, equal ones alphabetically.

\`topArtists([{ artist: 'B', seconds: 200 }, { artist: 'A', seconds: 180 }, { artist: 'A', seconds: 5 }, { artist: 'A', seconds: 40 }])\` gives \`[["A", NaN], ["B", NaN]]\`. It should give \`[["A", 2], ["B", 1]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`topArtists\`: Plays \`{ artist, seconds }\`: kam se kam 30 s ginte; \`[artist, plays]\`, zyada pehle, barabar alphabetically.

\`topArtists([{ artist: 'B', seconds: 200 }, { artist: 'A', seconds: 180 }, { artist: 'A', seconds: 5 }, { artist: 'A', seconds: 40 }])\` \`[["A", NaN], ["B", NaN]]\` deta hai. Hona chahiye \`[["A", 2], ["B", 1]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function topArtists(l) {
  const n = {};
  for (const p of l)
    if (p.seconds >= 30) n[p.artist] = (n[p.artist] && 0) + 1;
  return Object.entries(n).sort(
    (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1),
  );
}`, solution: `function topArtists(l) {
  const n = {};
  for (const p of l)
    if (p.seconds >= 30) n[p.artist] = (n[p.artist] ?? 0) + 1;
  return Object.entries(n).sort(
    (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1),
  );
}`, test: `return jsx({"f":"topArtists","args":["[{ artist: 'B', seconds: 200 }, { artist: 'A', seconds: 180 }, { artist: 'A', seconds: 5 }, { artist: 'A', seconds: 40 }]","[]"]},["[[\\"A\\", 2], [\\"B\\", 1]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`nextLesson\`: The first lesson that is not done after the last done one; if none is left there, the first missing one; everything done: null.

\`nextLesson([1], [1])\` gives \`undefined\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`nextLesson\`: Aakhri kiye ke baad ka pehla adhoora lesson; wahan na ho toh pehla missing; sab done: null.

\`nextLesson([1], [1])\` \`undefined\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function nextLesson(all, done) {
  const last = Math.max(-1, ...done.map((d) => all.indexOf(d)));
  return [...all.slice(last + 1), ...all.slice(0, last + 1)].find(
    (x) => !done.includes(x),
  );
}`, solution: `function nextLesson(all, done) {
  const last = Math.max(-1, ...done.map((d) => all.indexOf(d)));
  return (
    [...all.slice(last + 1), ...all.slice(0, last + 1)].find(
      (x) => !done.includes(x),
    ) ?? null
  );
}`, test: 'return jsx({"f":"nextLesson","args":["[1, 2, 3, 4], [1, 3]","[1, 2, 3], [3]","[1], [1]"]},["4","1","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`claimSteps\`: Allowed ways of a claim: \`new → checking → approved → paid\`, \`checking → rejected\`. Is this history correct?

\`claimSteps(['new', 'checking', 'approved', 'paid'])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`claimSteps\`: Claim ke allowed raaste: \`new → checking → approved → paid\`, \`checking → rejected\`. Kya ye history sahi?

\`claimSteps(['new', 'checking', 'approved', 'paid'])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function claimSteps(h) {
  const next = {
    new: ['checking'],
    checking: ['approved', 'rejected'],
    approved: ['paid'],
  };
  return (
    h[0] === 'new' &&
    h.slice(1).every((s, i) => (next[h[i]] && []).includes(s))
  );
}`, solution: `function claimSteps(h) {
  const next = {
    new: ['checking'],
    checking: ['approved', 'rejected'],
    approved: ['paid'],
  };
  return (
    h[0] === 'new' &&
    h.slice(1).every((s, i) => (next[h[i]] ?? []).includes(s))
  );
}`, test: `return jsx({"f":"claimSteps","args":["['new', 'checking', 'approved', 'paid']","['new', 'approved']","['new', 'checking', 'rejected']"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`takeStock\`: Two customers want the last piece at the same time. The server handles the orders one after the other: \`stock\` is \`{ id: pieces }\`, \`orders\` a list \`{ who, id, pieces }\`. Give the names of those who get everything they want; the others get nothing.

\`takeStock({}, [{ who: 'A', id: 9, pieces: 1 }])\` gives \`["A"]\`. It should give \`[]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`takeStock\`: Do customers ek saath aakhri piece chahte hain. Server orders ek ke baad ek kare: \`stock\` \`{ id: pieces }\`, \`orders\` list \`{ who, id, pieces }\`. Unke naam do jinhe sab mila; baaki ko kuch nahi.

\`takeStock({}, [{ who: 'A', id: 9, pieces: 1 }])\` \`["A"]\` deta hai. Hona chahiye \`[]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function takeStock(stock, orders) {
  const left = { ...stock };
  return orders
    .filter(({ id, pieces }) => {
      if (left[id] < pieces) return false;
      left[id] -= pieces;
      return true;
    })
    .map((o) => o.who);
}`, solution: `function takeStock(stock, orders) {
  const left = { ...stock };
  return orders
    .filter(({ id, pieces }) => {
      if ((left[id] ?? 0) < pieces) return false;
      left[id] -= pieces;
      return true;
    })
    .map((o) => o.who);
}`, test: `return jsx({"f":"takeStock","args":["{ 1: 3 }, [{ who: 'A', id: 1, pieces: 2 }, { who: 'B', id: 1, pieces: 2 }, { who: 'C', id: 1, pieces: 1 }]","{}, [{ who: 'A', id: 9, pieces: 1 }]"]},["[\\"A\\", \\"C\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`questDone\`: A quest \`{ need: { wolf: 3, herb: 2 } }\` and progress: \`[percent, done]\` (more than needed doesn't count).

\`questDone({ a: 2 }, {})\` gives \`[NaN, false]\`. It should give \`[0, false]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`questDone\`: Quest \`{ need: { wolf: 3, herb: 2 } }\` aur progress: \`[percent, done]\` (zaroorat se zyada nahi ginta).

\`questDone({ a: 2 }, {})\` \`[NaN, false]\` deta hai. Hona chahiye \`[0, false]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function questDone(need, have) {
  const all = Object.values(need).reduce((a, b) => a + b);
  const got = Object.entries(need).reduce(
    (s, [k, n]) => s + Math.min(n, have[k]),
    0,
  );
  return [Math.floor((got / all) * 100), got === all];
}`, solution: `function questDone(need, have) {
  const all = Object.values(need).reduce((a, b) => a + b);
  const got = Object.entries(need).reduce(
    (s, [k, n]) => s + Math.min(n, have[k] ?? 0),
    0,
  );
  return [Math.floor((got / all) * 100), got === all];
}`, test: 'return jsx({"f":"questDone","args":["{ wolf: 3, herb: 2 }, { wolf: 3, herb: 1 }","{ a: 1 }, { a: 9 }","{ a: 2 }, {}"]},["[80, false]","[100, true]","[0, false]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fanOut\`: \`followers\` is \`{ asha: ['mia', 'dev'] }\`, \`posts\` a list \`{ id, who }\` (oldest first), \`star\` a number. Build the feed lists: each new post goes to the front of the list of each follower; people with \`star\` followers or more are left out. Lists only for those who got something.

\`fanOut({}, [{ id: 1, who: 'x' }], 3)\` crashes. It should give \`{}\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fanOut\`: \`followers\` \`{ asha: ['mia', 'dev'] }\`, \`posts\` list \`{ id, who }\` (purane pehle), \`star\` number. Feed lists banao: naya post har follower ki list ke aage; \`star\` ya zyada followers wale chhodo. List sirf unki jinhe kuch mila.

\`fanOut({}, [{ id: 1, who: 'x' }], 3)\` crash hota hai. Hona chahiye \`{}\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fanOut(followers, posts, star) {
  const feeds = {};
  for (const { id, who } of posts) {
    const list = followers[who];
    if (list.length >= star) continue;
    for (const f of list) (feeds[f] ??= []).unshift(id);
  }
  return feeds;
}`, solution: `function fanOut(followers, posts, star) {
  const feeds = {};
  for (const { id, who } of posts) {
    const list = followers[who] ?? [];
    if (list.length >= star) continue;
    for (const f of list) (feeds[f] ??= []).unshift(id);
  }
  return feeds;
}`, test: `return jsx({"f":"fanOut","args":["{ asha: ['mia', 'dev'], dev: ['mia'], ravi: ['a', 'b', 'c'] }, [{ id: 1, who: 'asha' }, { id: 2, who: 'dev' }, { id: 3, who: 'ravi' }], 3","{}, [{ id: 1, who: 'x' }], 3"]},[["{ mia: [2, 1], dev: [1] }","{ dev: [1], mia: [2, 1] }"],"{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`partsList\`: A bill of materials \`{ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32 } }\`: all basic parts for \`n\` pieces.

\`partsList({ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32, rim: 1 } }, 'bike', 3)\` gives \`{ spoke: NaN, rim: NaN, frame: NaN }\`. It should give \`{ spoke: 192, rim: 6, frame: 3 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`partsList\`: Bill of materials \`{ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32 } }\`: \`n\` pieces ke saare basic parts.

\`partsList({ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32, rim: 1 } }, 'bike', 3)\` \`{ spoke: NaN, rim: NaN, frame: NaN }\` deta hai. Hona chahiye \`{ spoke: 192, rim: 6, frame: 3 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function partsList(bom, item, n) {
  if (!bom[item]) return { [item]: n };
  const out = {};
  for (const [p, k] of Object.entries(bom[item]))
    for (const [q, m] of Object.entries(partsList(bom, p, k * n)))
      out[q] = out[q] + m;
  return out;
}`, solution: `function partsList(bom, item, n) {
  if (!bom[item]) return { [item]: n };
  const out = {};
  for (const [p, k] of Object.entries(bom[item]))
    for (const [q, m] of Object.entries(partsList(bom, p, k * n)))
      out[q] = (out[q] ?? 0) + m;
  return out;
}`, test: `return jsx({"f":"partsList","args":["{ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32, rim: 1 } }, 'bike', 3","{}, 'bolt', 5"]},[["{ spoke: 192, rim: 6, frame: 3 }","{ frame: 3, rim: 6, spoke: 192 }"],"{ bolt: 5 }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`cartonFit\`: Fits the thing into the box (all sides sorted compared)? Smallest box by volume from a list, or null.

\`cartonFit([9, 9, 9], [[1, 1, 1]])\` gives \`undefined\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cartonFit\`: Kya cheez box mein (sides sort karke milao)? List se sabse chhota box (volume), ya null.

\`cartonFit([9, 9, 9], [[1, 1, 1]])\` \`undefined\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cartonFit(thing, boxes) {
  const s = (x) => x.toSorted((a, b) => a - b);
  const t = s(thing);
  return boxes
    .filter((b) => s(b).every((v, i) => v >= t[i]))
    .sort((a, b) => a[0] * a[1] * a[2] - b[0] * b[1] * b[2])[0];
}`, solution: `function cartonFit(thing, boxes) {
  const s = (x) => x.toSorted((a, b) => a - b);
  const t = s(thing);
  return (
    boxes
      .filter((b) => s(b).every((v, i) => v >= t[i]))
      .sort((a, b) => a[0] * a[1] * a[2] - b[0] * b[1] * b[2])[0] ?? null
  );
}`, test: 'return jsx({"f":"cartonFit","args":["[10, 30, 20], [[40, 40, 40], [20, 10, 30], [5, 5, 5]]","[9, 9, 9], [[1, 1, 1]]"]},["[20, 10, 30]","null"]);' } },
    { exercise: { task: { en: `**Bug report.** \`walk\`: Commands \`'N3 E2 S1'\` from \`[0, 0]\`: where do you end (N is +y)?

\`walk('')\` crashes. It should give \`[0, 0]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`walk\`: \`[0, 0]\` se commands \`'N3 E2 S1'\`: kahan (N = +y)?

\`walk('')\` crash hota hai. Hona chahiye \`[0, 0]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function walk(t) {
  return t.match(/[NESW]\\d+/g).reduce(
    ([x, y], c) => {
      const n = Number(c.slice(1));
      const [a, b] = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] }[c[0]];
      return [x + a * n, y + b * n];
    },
    [0, 0],
  );
}`, solution: `function walk(t) {
  return (t.match(/[NESW]\\d+/g) ?? []).reduce(
    ([x, y], c) => {
      const n = Number(c.slice(1));
      const [a, b] = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] }[c[0]];
      return [x + a * n, y + b * n];
    },
    [0, 0],
  );
}`, test: `return jsx({"f":"walk","args":["'N3 E2 S1'","'W5'","''"]},["[2, 2]","[-5, 0]","[0, 0]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`changelog\`: From commit messages of this form a list for people: \`{ Added: [...], Fixed: [...] }\` from \`feat\` and \`fix\`; others are left out.

\`changelog(['feat: search', 'fix(cart): total', 'chore: deps', 'feat(ui): icons'])\` crashes. It should give \`{ Added: ["search", "icons"], Fixed: ["total"] }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`changelog\`: Aise commit messages se logon ke liye list: \`feat\` aur \`fix\` se \`{ Added: [...], Fixed: [...] }\`; baaki chhodo.

\`changelog(['feat: search', 'fix(cart): total', 'chore: deps', 'feat(ui): icons'])\` crash hota hai. Hona chahiye \`{ Added: ["search", "icons"], Fixed: ["total"] }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function changelog(messages) {
  const out = { Added: [], Fixed: [] };
  for (const m of messages) {
    const [, type, text] =
      m.match(/^(feat|fix)(?:\\([^)]+\\))?: (.+)$/) && [];
    if (type) out[type === 'feat' ? 'Added' : 'Fixed'].push(text);
  }
  return out;
}`, solution: `function changelog(messages) {
  const out = { Added: [], Fixed: [] };
  for (const m of messages) {
    const [, type, text] =
      m.match(/^(feat|fix)(?:\\([^)]+\\))?: (.+)$/) ?? [];
    if (type) out[type === 'feat' ? 'Added' : 'Fixed'].push(text);
  }
  return out;
}`, test: `return jsx({"f":"changelog","args":["['feat: search', 'fix(cart): total', 'chore: deps', 'feat(ui): icons']","[]"]},["{ Added: [\\"search\\", \\"icons\\"], Fixed: [\\"total\\"] }","{ Added: [], Fixed: [] }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`crossings\`: Walking with \`N E S W\`, one step each: which place is visited first for the second time? null if none.

\`crossings('NNESW')\` gives \`[0, 0]\`. It should give \`[0, 1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`crossings\`: \`N E S W\` se chalna, ek-ek step: kaunsi jagah pehle dobara? Nahi: null.

\`crossings('NNESW')\` \`[0, 0]\` deta hai. Hona chahiye \`[0, 1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function crossings(t) {
  let x = 0;
  let y = 0;
  const seen = new Set(['0,0']);
  for (const c of t) {
    x += { E: 1, W: -1 }[c] ?? 0;
    y += { N: 1, S: -1 }[c] && 0;
    const k = \`\${x},\${y}\`;
    if (seen.has(k)) return [x, y];
    seen.add(k);
  }
  return null;
}`, solution: `function crossings(t) {
  let x = 0;
  let y = 0;
  const seen = new Set(['0,0']);
  for (const c of t) {
    x += { E: 1, W: -1 }[c] ?? 0;
    y += { N: 1, S: -1 }[c] ?? 0;
    const k = \`\${x},\${y}\`;
    if (seen.has(k)) return [x, y];
    seen.add(k);
  }
  return null;
}`, test: `return jsx({"f":"crossings","args":["'NNESW'","'NES'","'NS'"]},["[0, 1]","null","[0, 0]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`slide2048\`: A row of 2048 to the left: equal neighbours melt together once.

\`slide2048([0, 4, 0, 4])\` gives \`[0, 4, 0, 4]\`. It should give \`[8, 0, 0, 0]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`slide2048\`: 2048 ki row baayein: barabar padosi ek baar mil jaate hain.

\`slide2048([0, 4, 0, 4])\` \`[0, 4, 0, 4]\` deta hai. Hona chahiye \`[8, 0, 0, 0]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function slide2048(row) {
  const l = row;
  const out = [];
  for (let i = 0; i < l.length; i++) {
    if (l[i] === l[i + 1]) {
      out.push(l[i] * 2);
      i++;
    } else out.push(l[i]);
  }
  return [...out, ...Array(row.length - out.length).fill(0)];
}`, solution: `function slide2048(row) {
  const l = row.filter(Boolean);
  const out = [];
  for (let i = 0; i < l.length; i++) {
    if (l[i] === l[i + 1]) {
      out.push(l[i] * 2);
      i++;
    } else out.push(l[i]);
  }
  return [...out, ...Array(row.length - out.length).fill(0)];
}`, test: 'return jsx({"f":"slide2048","args":["[2, 2, 4, 0]","[2, 2, 2, 2]","[0, 4, 0, 4]"]},["[4, 4, 0, 0]","[4, 4, 0, 0]","[8, 0, 0, 0]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`downtimeByCause\`: Stops \`{ cause, minutes }\`: sum per cause, biggest first, with the share in percent (Pareto): \`[[cause, minutes, percent]]\`.

\`downtimeByCause([{ cause: 'tool', minutes: 30 }, { cause: 'power', minutes: 60 }, { cause: 'tool', minutes: 10 }])\` gives \`[["tool", NaN, NaN], ["power", NaN, NaN]]\`. It should give \`[["power", 60, 60], ["tool", 40, 40]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`downtimeByCause\`: Stops \`{ cause, minutes }\`: har wajah ka jod, bada pehle, percent ke saath (Pareto): \`[[cause, minutes, percent]]\`.

\`downtimeByCause([{ cause: 'tool', minutes: 30 }, { cause: 'power', minutes: 60 }, { cause: 'tool', minutes: 10 }])\` \`[["tool", NaN, NaN], ["power", NaN, NaN]]\` deta hai. Hona chahiye \`[["power", 60, 60], ["tool", 40, 40]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function downtimeByCause(l) {
  const t = {};
  for (const s of l) t[s.cause] = t[s.cause] + s.minutes;
  const all = Object.values(t).reduce((a, b) => a + b, 0);
  return Object.entries(t)
    .sort((a, b) => b[1] - a[1])
    .map(([c, m]) => [c, m, Math.round((m / all) * 100)]);
}`, solution: `function downtimeByCause(l) {
  const t = {};
  for (const s of l) t[s.cause] = (t[s.cause] ?? 0) + s.minutes;
  const all = Object.values(t).reduce((a, b) => a + b, 0);
  return Object.entries(t)
    .sort((a, b) => b[1] - a[1])
    .map(([c, m]) => [c, m, Math.round((m / all) * 100)]);
}`, test: `return jsx({"f":"downtimeByCause","args":["[{ cause: 'tool', minutes: 30 }, { cause: 'power', minutes: 60 }, { cause: 'tool', minutes: 10 }]","[]"]},["[[\\"power\\", 60, 60], [\\"tool\\", 40, 40]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`shoppingFor\`: What must be bought for the recipes? Needs \`{ name: amount }\` summed up, minus what is there; only positive.

\`shoppingFor([{ milk: 2, eggs: 1 }, { milk: 1 }], { milk: 1, eggs: 5 })\` gives \`{}\`. It should give \`{ milk: 2 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`shoppingFor\`: Recipes ke liye kya kharidna? Needs \`{ name: amount }\` ka jod minus jo hai; sirf positive.

\`shoppingFor([{ milk: 2, eggs: 1 }, { milk: 1 }], { milk: 1, eggs: 5 })\` \`{}\` deta hai. Hona chahiye \`{ milk: 2 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function shoppingFor(needs, have) {
  const all = {};
  for (const n of needs)
    for (const [k, v] of Object.entries(n)) all[k] = all[k] + v;
  return Object.fromEntries(
    Object.entries(all)
      .map(([k, v]) => [k, v - (have[k] ?? 0)])
      .filter(([, v]) => v > 0),
  );
}`, solution: `function shoppingFor(needs, have) {
  const all = {};
  for (const n of needs)
    for (const [k, v] of Object.entries(n)) all[k] = (all[k] ?? 0) + v;
  return Object.fromEntries(
    Object.entries(all)
      .map(([k, v]) => [k, v - (have[k] ?? 0)])
      .filter(([, v]) => v > 0),
  );
}`, test: 'return jsx({"f":"shoppingFor","args":["[{ milk: 2, eggs: 1 }, { milk: 1 }], { milk: 1, eggs: 5 }","[], {}"]},["{ milk: 2 }","{}"]);' } },
    { exercise: { task: { en: `**Bug report.** \`huffman\`: Huffman code: how many bits does the text need? (Join the two rarest ones again and again; the sum of all joined counts. One kind of sign: 1 bit each.)

\`huffman('aabbbcccc')\` gives \`NaN\`. It should give \`14\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`huffman\`: Huffman code: text ko kitne bits? (Do sabse kam wale baar baar jodo; saare jode counts ka jod. Ek hi sign: 1 bit har ek.)

\`huffman('aabbbcccc')\` \`NaN\` deta hai. Hona chahiye \`14\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function huffman(t) {
  const m = {};
  for (const c of t) m[c] = (m[c] && 0) + 1;
  const q = Object.values(m);
  if (q.length === 1) return q[0];
  let bits = 0;
  while (q.length > 1) {
    q.sort((a, b) => a - b);
    const s = q.shift() + q.shift();
    bits += s;
    q.push(s);
  }
  return bits;
}`, solution: `function huffman(t) {
  const m = {};
  for (const c of t) m[c] = (m[c] ?? 0) + 1;
  const q = Object.values(m);
  if (q.length === 1) return q[0];
  let bits = 0;
  while (q.length > 1) {
    q.sort((a, b) => a - b);
    const s = q.shift() + q.shift();
    bits += s;
    q.push(s);
  }
  return bits;
}`, test: `return jsx({"f":"huffman","args":["'aabbbcccc'","'aaaa'","''"]},["14","4","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`reputation\`: Points of a person from events: \`up\` +10, \`down\` −2, \`accepted\` +15, \`spam\` −100; never below 1; more than 200 points per day from \`up\` do not count. \`events\` = \`[{ day, what }]\`. Begin with 1 and handle the days in order.

\`reputation(Array(25).fill({ day: 1, what: 'up' }))\` gives \`251\`. It should give \`201\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`reputation\`: Events se insaan ke points: \`up\` +10, \`down\` −2, \`accepted\` +15, \`spam\` −100; 1 se kam kabhi nahi; \`up\` se din ke 200 se zyada nahi. \`events\` = \`[{ day, what }]\`. 1 se shuru, order mein.

\`reputation(Array(25).fill({ day: 1, what: 'up' }))\` \`251\` deta hai. Hona chahiye \`201\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function reputation(events) {
  let points = 1;
  const ups = {};
  for (const { day, what } of events) {
    let p = { up: 10, down: -2, accepted: 15, spam: -100 }[what];
    if (what === 'up') {
      ups[day] = (ups[day] && 0) + 10;
      if (ups[day] > 200) p = 0;
    }
    points = Math.max(1, points + p);
  }
  return points;
}`, solution: `function reputation(events) {
  let points = 1;
  const ups = {};
  for (const { day, what } of events) {
    let p = { up: 10, down: -2, accepted: 15, spam: -100 }[what];
    if (what === 'up') {
      ups[day] = (ups[day] ?? 0) + 10;
      if (ups[day] > 200) p = 0;
    }
    points = Math.max(1, points + p);
  }
  return points;
}`, test: `return jsx({"f":"reputation","args":["[{ day: 1, what: 'up' }, { day: 1, what: 'accepted' }, { day: 2, what: 'down' }]","Array(25).fill({ day: 1, what: 'up' })","[{ day: 1, what: 'spam' }, { day: 1, what: 'up' }]"]},["24","201","11"]);` } },
    { exercise: { task: { en: `**Bug report.** \`suggestions\`: Who is no friend yet but shares the most friends with \`name\`? (friends object; equal: alphabetically; nobody: null)

\`suggestions({ A: [], B: [] }, 'A')\` gives \`undefined\`. It should give \`null\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`suggestions\`: Kaun abhi dost nahi par \`name\` ke saath sabse zyada common dost? (friends object; barabar: alphabetically; koi nahi: null)

\`suggestions({ A: [], B: [] }, 'A')\` \`undefined\` deta hai. Hona chahiye \`null\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function suggestions(friends, name) {
  const count = {};
  for (const f of friends[name])
    for (const x of friends[f])
      if (x !== name && !friends[name].includes(x))
        count[x] = (count[x] ?? 0) + 1;
  return Object.keys(count).sort(
    (a, b) => count[b] - count[a] || (a < b ? -1 : 1),
  )[0];
}`, solution: `function suggestions(friends, name) {
  const count = {};
  for (const f of friends[name])
    for (const x of friends[f])
      if (x !== name && !friends[name].includes(x))
        count[x] = (count[x] ?? 0) + 1;
  return (
    Object.keys(count).sort(
      (a, b) => count[b] - count[a] || (a < b ? -1 : 1),
    )[0] ?? null
  );
}`, test: `return jsx({"f":"suggestions","args":["{ A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D', 'E'], D: ['B', 'C'], E: ['C'] }, 'A'","{ A: [], B: [] }, 'A'"]},["\\"D\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`watchPoints\`: What did the user like? For each view \`{ tag, seconds, length }\`: below 20 % −1, from 80 % +2, watched more than once (over 100 %) +4, otherwise 0. Sum per tag; give the tags with more than 0, best first (equal: alphabetically).

\`watchPoints([{ tag: 'cats', seconds: 30, length: 10 }, { tag: 'cars', seconds: 1, length: 20 }, { tag: 'tea', seconds: 9, length: 10 }, { tag: 'cars', seconds: 20, length: 20 }])\` gives \`[]\`. It should give \`["cats", "tea", "cars"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`watchPoints\`: User ko kya pasand? Har view \`{ tag, seconds, length }\`: 20 % se kam −1, 80 % se +2, ek se zyada baar (100 % se upar) +4, warna 0. Tag ka jod; 0 se zyada wale tags, best pehle (barabar: alphabetically).

\`watchPoints([{ tag: 'cats', seconds: 30, length: 10 }, { tag: 'cars', seconds: 1, length: 20 }, { tag: 'tea', seconds: 9, length: 10 }, { tag: 'cars', seconds: 20, length: 20 }])\` \`[]\` deta hai. Hona chahiye \`["cats", "tea", "cars"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function watchPoints(views) {
  const sum = new Map();
  for (const { tag, seconds, length } of views) {
    const k = seconds / length;
    const p = k > 1 ? 4 : k >= 0.8 ? 2 : k < 0.2 ? -1 : 0;
    sum.set(tag, sum.get(tag) + p);
  }
  return [...sum]
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([t]) => t);
}`, solution: `function watchPoints(views) {
  const sum = new Map();
  for (const { tag, seconds, length } of views) {
    const k = seconds / length;
    const p = k > 1 ? 4 : k >= 0.8 ? 2 : k < 0.2 ? -1 : 0;
    sum.set(tag, (sum.get(tag) ?? 0) + p);
  }
  return [...sum]
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([t]) => t);
}`, test: `return jsx({"f":"watchPoints","args":["[{ tag: 'cats', seconds: 30, length: 10 }, { tag: 'cars', seconds: 1, length: 20 }, { tag: 'tea', seconds: 9, length: 10 }, { tag: 'cars', seconds: 20, length: 20 }]","[{ tag: 'a', seconds: 5, length: 10 }]"]},["[\\"cats\\", \\"tea\\", \\"cars\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`dijkstra\`: Shortest distances from \`start\` to all places in \`{ A: { B: 5 } }\` (only reachable ones), as an object.

\`dijkstra({ A: { B: 5, C: 1 }, B: {}, C: { B: 2 }, D: {} }, 'A')\` gives \`{ A: 0 }\`. It should give \`{ A: 0, B: 3, C: 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`dijkstra\`: \`{ A: { B: 5 } }\` mein \`start\` se sab tak sabse chhoti doori (sirf pahunchne layak), object.

\`dijkstra({ A: { B: 5, C: 1 }, B: {}, C: { B: 2 }, D: {} }, 'A')\` \`{ A: 0 }\` deta hai. Hona chahiye \`{ A: 0, B: 3, C: 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function dijkstra(graph, start) {
  const dist = { [start]: 0 };
  const open = new Set([start]);
  while (open.size) {
    const x = [...open].reduce((m, y) => (dist[y] < dist[m] ? y : m));
    open.delete(x);
    for (const [y, d] of Object.entries(graph[x]))
      if (dist[x] + d < (dist[y] && Infinity)) {
        dist[y] = dist[x] + d;
        open.add(y);
      }
  }
  return dist;
}`, solution: `function dijkstra(graph, start) {
  const dist = { [start]: 0 };
  const open = new Set([start]);
  while (open.size) {
    const x = [...open].reduce((m, y) => (dist[y] < dist[m] ? y : m));
    open.delete(x);
    for (const [y, d] of Object.entries(graph[x]))
      if (dist[x] + d < (dist[y] ?? Infinity)) {
        dist[y] = dist[x] + d;
        open.add(y);
      }
  }
  return dist;
}`, test: `return jsx({"f":"dijkstra","args":["{ A: { B: 5, C: 1 }, B: {}, C: { B: 2 }, D: {} }, 'A'","{ A: {} }, 'A'"]},["{ A: 0, B: 3, C: 1 }","{ A: 0 }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`artistMix\`: A radio for a song: from \`plays\` = \`[{ user, song }]\` find the songs that people who heard \`song\` also heard, by the number of different people, most first (equal: alphabetically), at most 3.

\`artistMix([{ user: 1, song: 'A' }, { user: 1, song: 'B' }, { user: 2, song: 'A' }, { user: 2, song: 'B' }, { user: 2, song: 'C' }, { user: 3, song: 'D' }, { user: 1, song: 'B' }], 'A')\` crashes. It should give \`["B", "C"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`artistMix\`: Ek gaane ka radio: \`plays\` = \`[{ user, song }]\` se wo gaane jo \`song\` sunne walon ne bhi sune, alag logon ki ginti se, zyada pehle (barabar: alphabetically), max 3.

\`artistMix([{ user: 1, song: 'A' }, { user: 1, song: 'B' }, { user: 2, song: 'A' }, { user: 2, song: 'B' }, { user: 2, song: 'C' }, { user: 3, song: 'D' }, { user: 1, song: 'B' }], 'A')\` crash hota hai. Hona chahiye \`["B", "C"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function artistMix(plays, song) {
  const fans = new Set(
    plays.filter((p) => p.song === song).map((p) => p.user),
  );
  const who = new Map();
  for (const p of plays)
    if (fans.has(p.user) && p.song !== song)
      who.set(p.song, (who.get(p.song) && new Set()).add(p.user));
  return [...who]
    .sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([s]) => s);
}`, solution: `function artistMix(plays, song) {
  const fans = new Set(
    plays.filter((p) => p.song === song).map((p) => p.user),
  );
  const who = new Map();
  for (const p of plays)
    if (fans.has(p.user) && p.song !== song)
      who.set(p.song, (who.get(p.song) ?? new Set()).add(p.user));
  return [...who]
    .sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([s]) => s);
}`, test: `return jsx({"f":"artistMix","args":["[{ user: 1, song: 'A' }, { user: 1, song: 'B' }, { user: 2, song: 'A' }, { user: 2, song: 'B' }, { user: 2, song: 'C' }, { user: 3, song: 'D' }, { user: 1, song: 'B' }], 'A'","[], 'A'"]},["[\\"B\\", \\"C\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`tambolaTicket\`: Is it a right tambola ticket? 3 rows of 9 numbers (0 = empty): 5 numbers per row; column c holds only \`c × 10 … c × 10 + 9\` (first 1–9, last 80–90), ascending from above; every column has at least one number.

\`tambolaTicket([[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 23, 0, 43, 0, 63, 0, 90]])\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tambolaTicket\`: Kya sahi tambola ticket? 3 rows, 9 numbers (0 = khaali): har row 5 numbers; column c mein sirf \`c × 10 … c × 10 + 9\` (pehla 1–9, aakhri 80–90), upar se badhte; har column mein kam se kam ek.

\`tambolaTicket([[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 23, 0, 43, 0, 63, 0, 90]])\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tambolaTicket(rows) {
  return (
    rows.every((r) => r.filter(Boolean).length === 5) &&
    Array.from({ length: 9 }, (_, c) => rows.map((r) => r[c])).every(
      (col, c) =>
        col.length > 0 &&
        col.every(
          (n, i) =>
            n >= (c ? c * 10 : 1) &&
            n <= (c === 8 ? 90 : c * 10 + 9) &&
            (!i || n > col[i - 1]),
        ),
    )
  );
}`, solution: `function tambolaTicket(rows) {
  return (
    rows.every((r) => r.filter(Boolean).length === 5) &&
    Array.from({ length: 9 }, (_, c) =>
      rows.map((r) => r[c]).filter(Boolean),
    ).every(
      (col, c) =>
        col.length > 0 &&
        col.every(
          (n, i) =>
            n >= (c ? c * 10 : 1) &&
            n <= (c === 8 ? 90 : c * 10 + 9) &&
            (!i || n > col[i - 1]),
        ),
    )
  );
}`, test: 'return jsx({"f":"tambolaTicket","args":["[[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 23, 0, 43, 0, 63, 0, 90]]","[[1, 11, 0, 31, 0, 51, 0, 71, 0], [0, 12, 22, 0, 42, 0, 62, 0, 82], [3, 0, 21, 0, 43, 0, 63, 0, 90]]","[[1, 2, 3, 4, 5, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0]]"]},["true","false","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sameQuestion\`: "Was it asked before?" Compare the words (small letters, only letters and digits, without the words \`how what is the a to do i in of\`): common / all different. Give the best older question if it reaches 0.5, otherwise \`null\`.

\`sameQuestion('How do I center a div?', ['What is a closure', 'How to center the div in CSS'])\` gives \`null\`. It should give \`"How to center the div in CSS"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sameQuestion\`: "Pehle poocha gaya?" Words compare karo (chhote letters, sirf letters aur digits, bina \`how what is the a to do i in of\`): common / saare alag. Sabse achha purana sawaal agar 0.5 tak, warna \`null\`.

\`sameQuestion('How do I center a div?', ['What is a closure', 'How to center the div in CSS'])\` \`null\` deta hai. Hona chahiye \`"How to center the div in CSS"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sameQuestion(text, old) {
  const words = (t) =>
    new Set(
      (t.toLowerCase().match(/[a-z0-9]+/g) && []).filter(
        (w) => !'how what is the a to do i in of'.split(' ').includes(w),
      ),
    );
  const mine = words(text);
  let best = null;
  let top = 0.5;
  for (const q of old) {
    const other = words(q);
    const all = new Set([...mine, ...other]);
    const s = [...mine].filter((w) => other.has(w)).length / all.size;
    if (s >= top) {
      best = q;
      top = s;
    }
  }
  return best;
}`, solution: `function sameQuestion(text, old) {
  const words = (t) =>
    new Set(
      (t.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter(
        (w) => !'how what is the a to do i in of'.split(' ').includes(w),
      ),
    );
  const mine = words(text);
  let best = null;
  let top = 0.5;
  for (const q of old) {
    const other = words(q);
    const all = new Set([...mine, ...other]);
    const s = [...mine].filter((w) => other.has(w)).length / all.size;
    if (s >= top) {
      best = q;
      top = s;
    }
  }
  return best;
}`, test: `return jsx({"f":"sameQuestion","args":["'How do I center a div?', ['What is a closure', 'How to center the div in CSS']","'tea or coffee', ['How to center a div']"]},["\\"How to center the div in CSS\\"","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`cheapestRoute\`: The shortest way with lengths, as \`[length, [places]]\`; none: null.

\`cheapestRoute({ A: { B: 5, C: 1 }, B: {}, C: { B: 2 } }, 'A', 'B')\` gives \`null\`. It should give \`[3, ["A", "C", "B"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cheapestRoute\`: Lambai ke saath sabse chhota raasta, \`[length, [places]]\`; na ho: null.

\`cheapestRoute({ A: { B: 5, C: 1 }, B: {}, C: { B: 2 } }, 'A', 'B')\` \`null\` deta hai. Hona chahiye \`[3, ["A", "C", "B"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cheapestRoute(graph, a, b) {
  const dist = { [a]: 0 };
  const from = {};
  const open = new Set([a]);
  while (open.size) {
    const x = [...open].reduce((m, y) => (dist[y] < dist[m] ? y : m));
    open.delete(x);
    for (const [y, d] of Object.entries(graph[x]))
      if (dist[x] + d < (dist[y] && Infinity)) {
        dist[y] = dist[x] + d;
        from[y] = x;
        open.add(y);
      }
  }
  if (!(b in dist)) return null;
  const way = [b];
  while (way[0] !== a) way.unshift(from[way[0]]);
  return [dist[b], way];
}`, solution: `function cheapestRoute(graph, a, b) {
  const dist = { [a]: 0 };
  const from = {};
  const open = new Set([a]);
  while (open.size) {
    const x = [...open].reduce((m, y) => (dist[y] < dist[m] ? y : m));
    open.delete(x);
    for (const [y, d] of Object.entries(graph[x]))
      if (dist[x] + d < (dist[y] ?? Infinity)) {
        dist[y] = dist[x] + d;
        from[y] = x;
        open.add(y);
      }
  }
  if (!(b in dist)) return null;
  const way = [b];
  while (way[0] !== a) way.unshift(from[way[0]]);
  return [dist[b], way];
}`, test: `return jsx({"f":"cheapestRoute","args":["{ A: { B: 5, C: 1 }, B: {}, C: { B: 2 } }, 'A', 'B'","{ A: {}, B: {} }, 'A', 'B'"]},["[3, [\\"A\\", \\"C\\", \\"B\\"]]","null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`wikiText\`: Wiki signs to HTML, line by line: \`== Title ==\` → \`<h2>Title</h2>\`, \`* point\` → \`<li>point</li>\` (all points that follow each other in one \`<ul>\`), others \`<p>…</p>\`, empty lines away; inside \`'''bold'''\` → \`<b>\`, \`[[Tea]]\` → \`<a href="#Tea">Tea</a>\`, \`[[Tea|chai]]\` → \`<a href="#Tea">chai</a>\`. Everything in one text without breaks.

\`wikiText("== Tea ==\\n'''Tea''' is a [[drink]].\\n* green\\n* [[Black tea|black]]\\nEnd")\` gives \`"<h2>Tea</h2><p><b>Tea</b> is a <a href=\\"#drink\\">undefined</a>.</p><ul><li>green</li><li><a href=\\"#Black tea\\">black</a></li></ul><p>End</p>"\`. It should give \`"<h2>Tea</h2><p><b>Tea</b> is a <a href=\\"#drink\\">drink</a>.</p><ul><li>green</li><li><a href=\\"#Black tea\\">black</a></li></ul><p>End</p>"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`wikiText\`: Wiki signs se HTML, line by line: \`== Title ==\` → \`<h2>Title</h2>\`, \`* point\` → \`<li>point</li>\` (lagataar points ek \`<ul>\` mein), baaki \`<p>…</p>\`, khaali lines nahi; andar \`'''bold'''\` → \`<b>\`, \`[[Tea]]\` → \`<a href="#Tea">Tea</a>\`, \`[[Tea|chai]]\` → \`<a href="#Tea">chai</a>\`. Sab ek text, bina breaks.

\`wikiText("== Tea ==\\n'''Tea''' is a [[drink]].\\n* green\\n* [[Black tea|black]]\\nEnd")\` \`"<h2>Tea</h2><p><b>Tea</b> is a <a href=\\"#drink\\">undefined</a>.</p><ul><li>green</li><li><a href=\\"#Black tea\\">black</a></li></ul><p>End</p>"\` deta hai. Hona chahiye \`"<h2>Tea</h2><p><b>Tea</b> is a <a href=\\"#drink\\">drink</a>.</p><ul><li>green</li><li><a href=\\"#Black tea\\">black</a></li></ul><p>End</p>"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function wikiText(text) {
  const inside = (t) =>
    t
      .replace(/'''(.+?)'''/g, '<b>$1</b>')
      .replace(
        /\\[\\[([^\\]|]+)(?:\\|([^\\]]+))?\\]\\]/g,
        (_, page, word) => \`<a href="#\${page}">\${word}</a>\`,
      );
  let out = '';
  let list = '';
  for (const line of [...text.split('\\n'), '']) {
    if (line.startsWith('* ')) {
      list += \`<li>\${inside(line.slice(2))}</li>\`;
      continue;
    }
    if (list) out += \`<ul>\${list}</ul>\`;
    list = '';
    const title = line.match(/^== (.+) ==$/);
    if (title) out += \`<h2>\${title[1]}</h2>\`;
    else if (line.trim()) out += \`<p>\${inside(line)}</p>\`;
  }
  return out;
}`, solution: `function wikiText(text) {
  const inside = (t) =>
    t
      .replace(/'''(.+?)'''/g, '<b>$1</b>')
      .replace(
        /\\[\\[([^\\]|]+)(?:\\|([^\\]]+))?\\]\\]/g,
        (_, page, word) => \`<a href="#\${page}">\${word ?? page}</a>\`,
      );
  let out = '';
  let list = '';
  for (const line of [...text.split('\\n'), '']) {
    if (line.startsWith('* ')) {
      list += \`<li>\${inside(line.slice(2))}</li>\`;
      continue;
    }
    if (list) out += \`<ul>\${list}</ul>\`;
    list = '';
    const title = line.match(/^== (.+) ==$/);
    if (title) out += \`<h2>\${title[1]}</h2>\`;
    else if (line.trim()) out += \`<p>\${inside(line)}</p>\`;
  }
  return out;
}`, test: `return jsx({"f":"wikiText","args":["\\"== Tea ==\\\\n'''Tea''' is a [[drink]].\\\\n* green\\\\n* [[Black tea|black]]\\\\nEnd\\"","''"]},["\\"<h2>Tea</h2><p><b>Tea</b> is a <a href=\\\\\\"#drink\\\\\\">drink</a>.</p><ul><li>green</li><li><a href=\\\\\\"#Black tea\\\\\\">black</a></li></ul><p>End</p>\\"","\\"\\""]);` } },
  ],
};
