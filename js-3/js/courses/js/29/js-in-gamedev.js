export default {
  id: 'js-in-gamedev',
  title: { en: 'Game studios', hi: 'Game studios' },
  blocks: [
    { exercise: { task: { en: `Write the function \`damage\`. Attack minus half the defence, at least 1; a critical hit × 2; \`weak\` × 1.5; rounded down.

- \`damage(20, 10, false, false)\` → \`15\`
- \`damage(5, 50, false, false)\` → \`1\``, hi: `Function \`damage\` likho. Attack minus aadha defence, kam se kam 1; critical × 2; \`weak\` × 1.5; neeche round.

- \`damage(20, 10, false, false)\` → \`15\`
- \`damage(5, 50, false, false)\` → \`1\`` }, starter: `function damage(attack, defence, critical, weak) {
  
}`, solution: `function damage(attack, defence, critical, weak) {
  return Math.floor(
    Math.max(1, attack - defence / 2) *
      (critical ? 2 : 1) *
      (weak ? 1.5 : 1),
  );
}`, test: 'return jsx({"f":"damage","args":["20, 10, false, false","5, 50, false, false","21, 10, true, true"]},["15","1","48"]);' } },
    { exercise: { task: { en: `Write the function \`lootDrop\`. Loot table \`[[name, percent]]\` and a dice value 0–99.99: what drops? Nothing: null.

- \`lootDrop([['sword', 5], ['potion', 30]], 3)\` → \`"sword"\`
- \`lootDrop([['sword', 5], ['potion', 30]], 20)\` → \`"potion"\``, hi: `Function \`lootDrop\` likho. Loot table \`[[name, percent]]\` aur dice 0–99.99: kya gira? Kuch nahi: null.

- \`lootDrop([['sword', 5], ['potion', 30]], 3)\` → \`"sword"\`
- \`lootDrop([['sword', 5], ['potion', 30]], 20)\` → \`"potion"\`` }, starter: `function lootDrop(t, r) {
  
}`, solution: `function lootDrop(t, r) {
  for (const [n, p] of t) {
    if (r < p) return n;
    r -= p;
  }
  return null;
}`, test: `return jsx({"f":"lootDrop","args":["[['sword', 5], ['potion', 30]], 3","[['sword', 5], ['potion', 30]], 20","[['sword', 5]], 50"]},["\\"sword\\"","\\"potion\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`stackItems\`. Put \`n\` of an item into an inventory \`[{ id, n }]\` with stacks of at most \`max\`, first fill existing ones (new list).

- \`stackItems([{ id: 'arrow', n: 95 }], 'arrow', 20, 99)\` → \`[{ id: "arrow", n: 99 }, { id: "arrow", n: 16 }]\`
- \`stackItems([], 'gem', 5, 2)\` → \`[{ id: "gem", n: 2 }, { id: "gem", n: 2 }, { id: "gem", n: 1 }]\``, hi: `Function \`stackItems\` likho. Item ke \`n\` inventory \`[{ id, n }]\` mein, stack zyada se zyada \`max\`, pehle maujood bharo (nayi list).

- \`stackItems([{ id: 'arrow', n: 95 }], 'arrow', 20, 99)\` → \`[{ id: "arrow", n: 99 }, { id: "arrow", n: 16 }]\`
- \`stackItems([], 'gem', 5, 2)\` → \`[{ id: "gem", n: 2 }, { id: "gem", n: 2 }, { id: "gem", n: 1 }]\`` }, starter: `function stackItems(inv, id, n, max) {
  
}`, solution: `function stackItems(inv, id, n, max) {
  const out = inv.map((s) => {
    if (s.id !== id) return s;
    const x = Math.min(n, max - s.n);
    n -= x;
    return { ...s, n: s.n + x };
  });
  while (n > 0) {
    const x = Math.min(n, max);
    out.push({ id, n: x });
    n -= x;
  }
  return out;
}`, test: `return jsx({"f":"stackItems","args":["[{ id: 'arrow', n: 95 }], 'arrow', 20, 99","[], 'gem', 5, 2"]},["[{ id: \\"arrow\\", n: 99 }, { id: \\"arrow\\", n: 16 }]","[{ id: \\"gem\\", n: 2 }, { id: \\"gem\\", n: 2 }, { id: \\"gem\\", n: 1 }]"]);` } },
    { exercise: { task: { en: `Write the function \`cooldowns\`. Skill \`{ name: { every, last } }\` at second \`now\`: which are ready, how long do the others take?

- \`cooldowns({ fire: { every: 10, last: 3 }, heal: { every: 30, last: 0 } }, 15)\` → \`{ fire: 0, heal: 15 }\`
- \`cooldowns({}, 1)\` → \`{}\``, hi: `Function \`cooldowns\` likho. Skill \`{ name: { every, last } }\`, second \`now\`: kaunse ready, baaki kitna?

- \`cooldowns({ fire: { every: 10, last: 3 }, heal: { every: 30, last: 0 } }, 15)\` → \`{ fire: 0, heal: 15 }\`
- \`cooldowns({}, 1)\` → \`{}\`` }, starter: `function cooldowns(s, now) {
  
}`, solution: `function cooldowns(s, now) {
  return Object.fromEntries(
    Object.entries(s).map(([k, { every, last }]) => [
      k,
      Math.max(0, last + every - now),
    ]),
  );
}`, test: 'return jsx({"f":"cooldowns","args":["{ fire: { every: 10, last: 3 }, heal: { every: 30, last: 0 } }, 15","{}, 1"]},["{ fire: 0, heal: 15 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`cameraX\`. The camera (width \`view\`) keeps the player in the middle but never shows outside of the world.

- \`cameraX(50, 200, 1000)\` → \`0\`
- \`cameraX(500, 200, 1000)\` → \`400\``, hi: `Function \`cameraX\` likho. Camera (chaudai \`view\`) player ko beech mein rakhe par duniya ke bahar na dikhaye.

- \`cameraX(50, 200, 1000)\` → \`0\`
- \`cameraX(500, 200, 1000)\` → \`400\`` }, starter: `function cameraX(player, view, world) {
  
}`, solution: `function cameraX(player, view, world) {
  return Math.max(0, Math.min(world - view, player - view / 2));
}`, test: 'return jsx({"f":"cameraX","args":["50, 200, 1000","500, 200, 1000","980, 200, 1000"]},["0","400","800"]);' } },
    { exercise: { task: { en: `Write the function \`tileAt\`. Which tile is under the pixel \`[x, y]\`? Map as texts, tiles \`size\` px; outside \`'#'\`.

- \`tileAt(['..#', '.~.'], 40, 20, 32)\` → \`"."\`
- \`tileAt(['..'], -5, 0, 32)\` → \`"#"\``, hi: `Function \`tileAt\` likho. Pixel \`[x, y]\` ke neeche kaunsa tile? Map texts mein, tile \`size\` px; bahar \`'#'\`.

- \`tileAt(['..#', '.~.'], 40, 20, 32)\` → \`"."\`
- \`tileAt(['..'], -5, 0, 32)\` → \`"#"\`` }, starter: `function tileAt(map, x, y, size) {
  
}`, solution: `function tileAt(map, x, y, size) {
  return map[Math.floor(y / size)]?.[Math.floor(x / size)] ?? '#';
}`, test: `return jsx({"f":"tileAt","args":["['..#', '.~.'], 40, 20, 32","['..'], -5, 0, 32","['..#', '.~.'], 70, 5, 32"]},["\\".\\"","\\"#\\"","\\"#\\""]);` } },
    { exercise: { task: { en: `Write the function \`enemyMove\`. Enemy at \`[x, y]\` steps one field towards the player: first along the longer distance; \`null\` if it stands there.

- \`enemyMove([0, 0], [5, 2])\` → \`[1, 0]\`
- \`enemyMove([3, 3], [3, 0])\` → \`[3, 2]\``, hi: `Function \`enemyMove\` likho. Enemy \`[x, y]\` player ki taraf ek field: pehle lambi doori wali disha; wahin ho toh \`null\`.

- \`enemyMove([0, 0], [5, 2])\` → \`[1, 0]\`
- \`enemyMove([3, 3], [3, 0])\` → \`[3, 2]\`` }, starter: `function enemyMove([x, y], [a, b]) {
  
}`, solution: `function enemyMove([x, y], [a, b]) {
  const dx = a - x;
  const dy = b - y;
  if (!dx && !dy) return null;
  return Math.abs(dx) >= Math.abs(dy)
    ? [x + Math.sign(dx), y]
    : [x, y + Math.sign(dy)];
}`, test: 'return jsx({"f":"enemyMove","args":["[0, 0], [5, 2]","[3, 3], [3, 0]","[1, 1], [1, 1]"]},["[1, 0]","[3, 2]","null"]);' } },
    { exercise: { task: { en: `Write the function \`comboScore\`. Hits \`[time, points]\`: each hit within 1 s after the last raises the factor by 1 (max. 5), otherwise back to 1. Total.

- \`comboScore([[0, 10], [0.5, 10], [3, 10], [3.9, 10]])\` → \`60\`
- \`comboScore([])\` → \`0\``, hi: `Function \`comboScore\` likho. Hits \`[time, points]\`: pichhle ke 1 s ke andar har hit factor 1 badhata (max. 5), warna 1. Total.

- \`comboScore([[0, 10], [0.5, 10], [3, 10], [3.9, 10]])\` → \`60\`
- \`comboScore([])\` → \`0\`` }, starter: `function comboScore(hits) {
  
}`, solution: `function comboScore(hits) {
  let f = 0;
  let last = -9;
  let s = 0;
  for (const [t, p] of hits) {
    f = t - last <= 1 ? Math.min(5, f + 1) : 1;
    last = t;
    s += p * f;
  }
  return s;
}`, test: 'return jsx({"f":"comboScore","args":["[[0, 10], [0.5, 10], [3, 10], [3.9, 10]]","[]"]},["60","0"]);' } },
    { exercise: { task: { en: `Write the function \`wavePlan\`. Wave \`n\` (from 1): \`5 + 2n\` enemies, every fifth wave a boss in addition, fast ones from wave 3 on a third of all (rounded down).

- \`wavePlan(1)\` → \`{ normal: 7, fast: 0, boss: 0 }\`
- \`wavePlan(3)\` → \`{ normal: 8, fast: 3, boss: 0 }\``, hi: `Function \`wavePlan\` likho. Wave \`n\` (1 se): \`5 + 2n\` enemies, har paanchvi mein boss bhi, wave 3 se ek tihaai (neeche round) tez.

- \`wavePlan(1)\` → \`{ normal: 7, fast: 0, boss: 0 }\`
- \`wavePlan(3)\` → \`{ normal: 8, fast: 3, boss: 0 }\`` }, starter: `function wavePlan(n) {
  
}`, solution: `function wavePlan(n) {
  const all = 5 + 2 * n;
  const fast = n >= 3 ? Math.floor(all / 3) : 0;
  return { normal: all - fast, fast, boss: n % 5 === 0 ? 1 : 0 };
}`, test: 'return jsx({"f":"wavePlan","args":["1","3","5"]},[["{ normal: 7, fast: 0, boss: 0 }","{ boss: 0, fast: 0, normal: 7 }"],["{ normal: 8, fast: 3, boss: 0 }","{ boss: 0, fast: 3, normal: 8 }"],["{ normal: 10, fast: 5, boss: 1 }","{ boss: 1, fast: 5, normal: 10 }"]]);' } },
    { exercise: { task: { en: `Write the function \`questDone\`. A quest \`{ need: { wolf: 3, herb: 2 } }\` and progress: \`[percent, done]\` (more than needed doesn't count).

- \`questDone({ wolf: 3, herb: 2 }, { wolf: 3, herb: 1 })\` → \`[80, false]\`
- \`questDone({ a: 1 }, { a: 9 })\` → \`[100, true]\``, hi: `Function \`questDone\` likho. Quest \`{ need: { wolf: 3, herb: 2 } }\` aur progress: \`[percent, done]\` (zaroorat se zyada nahi ginta).

- \`questDone({ wolf: 3, herb: 2 }, { wolf: 3, herb: 1 })\` → \`[80, false]\`
- \`questDone({ a: 1 }, { a: 9 })\` → \`[100, true]\`` }, starter: `function questDone(need, have) {
  
}`, solution: `function questDone(need, have) {
  const all = Object.values(need).reduce((a, b) => a + b);
  const got = Object.entries(need).reduce(
    (s, [k, n]) => s + Math.min(n, have[k] ?? 0),
    0,
  );
  return [Math.floor((got / all) * 100), got === all];
}`, test: 'return jsx({"f":"questDone","args":["{ wolf: 3, herb: 2 }, { wolf: 3, herb: 1 }","{ a: 1 }, { a: 9 }","{ a: 2 }, {}"]},["[80, false]","[100, true]","[0, false]"]);' } },
    { exercise: { task: { en: `Write the function \`saveCode\`. Save game as text: \`{ level: 3, coins: 50 }\` → base64 of the JSON, plus \`.\` and the sum of all char codes of the JSON % 97.

- \`saveCode({ level: 3, coins: 50 })\` → \`"eyJsZXZlbCI6MywiY29pbnMiOjUwfQ==.26"\`
- \`saveCode({})\` → \`"e30=.54"\``, hi: `Function \`saveCode\` likho. Save game text mein: JSON ka base64, plus \`.\` aur JSON ke saare char codes ka jod % 97.

- \`saveCode({ level: 3, coins: 50 })\` → \`"eyJsZXZlbCI6MywiY29pbnMiOjUwfQ==.26"\`
- \`saveCode({})\` → \`"e30=.54"\`` }, starter: `function saveCode(o) {
  
}`, solution: `function saveCode(o) {
  const j = JSON.stringify(o);
  return \`\${btoa(j)}.\${[...j].reduce((s, c) => s + c.charCodeAt(0), 0) % 97}\`;
}`, test: 'return jsx({"f":"saveCode","args":["{ level: 3, coins: 50 }","{}"]},["\\"eyJsZXZlbCI6MywiY29pbnMiOjUwfQ==.26\\"","\\"e30=.54\\""]);' } },
    { exercise: { task: { en: `Write the function \`loadCode\`. Read such a code back; if the check number is wrong: null.

- \`loadCode('eyJsZXZlbCI6MywiY29pbnMiOjUwfQ==.27')\` → \`null\`
- \`loadCode('eyJsZXZlbCI6MywiY29pbnMiOjUwfQ==.5')\` → \`null\``, hi: `Function \`loadCode\` likho. Aisa code wapas padho; check number galat: null.

- \`loadCode('eyJsZXZlbCI6MywiY29pbnMiOjUwfQ==.27')\` → \`null\`
- \`loadCode('eyJsZXZlbCI6MywiY29pbnMiOjUwfQ==.5')\` → \`null\`` }, starter: `function loadCode(t) {
  
}`, solution: `function loadCode(t) {
  const [b, n] = t.split('.');
  const j = atob(b);
  return [...j].reduce((s, c) => s + c.charCodeAt(0), 0) % 97 === Number(n)
    ? JSON.parse(j)
    : null;
}`, test: `return jsx({"f":"loadCode","args":["'eyJsZXZlbCI6MywiY29pbnMiOjUwfQ==.27'","'eyJsZXZlbCI6MywiY29pbnMiOjUwfQ==.5'","'e30=.54'"]},["null","null","{}"]);` } },
  ],
};
