export default {
  id: 'js-big-code',
  title: { en: 'A home for code (like GitHub)', hi: 'Code ka ghar (GitHub jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`commitId\`. Each version has a fingerprint. Build a small one: begin with \`h = 5381\`; for each sign \`h = (h × 33 + code) % 4294967296\`; give it as 8 hexadecimal digits. (Git takes SHA-1.)

- \`commitId('')\` → \`"00001505"\`
- \`commitId('tea')\` → \`"0b88adbf"\``, hi: `Function \`commitId\` likho. Har version ka fingerprint. Chhota banao: \`h = 5381\` se; har sign \`h = (h × 33 + code) % 4294967296\`; 8 hexadecimal digits do. (Git SHA-1 leta hai.)

- \`commitId('')\` → \`"00001505"\`
- \`commitId('tea')\` → \`"0b88adbf"\`` }, starter: `function commitId(text) {
  
}`, solution: `function commitId(text) {
  let h = 5381;
  for (const c of text) h = (h * 33 + c.charCodeAt(0)) % 4294967296;
  return h.toString(16).padStart(8, '0');
}`, test: `return jsx({"f":"commitId","args":["''","'tea'","'eat'"]},["\\"00001505\\"","\\"0b88adbf\\"","\\"0b886d7f\\""]);` } },
    { exercise: { task: { en: `Write the function \`lineDiff\`. Compare two files line by line (longest common subsequence): lines \`- old\`, \`+ new\`, \`  same\` (two spaces). Equal length of ways: first \`-\`, then \`+\`.

- \`lineDiff('a\\nb\\nc', 'a\\nx\\nc\\nd')\` → \`["  a", "- b", "+ x", "  c", "+ d"]\`
- \`lineDiff('same', 'same')\` → \`["  same"]\``, hi: `Function \`lineDiff\` likho. Do files line by line compare (longest common subsequence): lines \`- old\`, \`+ new\`, \`  same\` (do spaces). Barabar raaste: pehle \`-\`, phir \`+\`.

- \`lineDiff('a\\nb\\nc', 'a\\nx\\nc\\nd')\` → \`["  a", "- b", "+ x", "  c", "+ d"]\`
- \`lineDiff('same', 'same')\` → \`["  same"]\`` }, starter: `function lineDiff(a, b) {
  
}`, solution: `function lineDiff(a, b) {
  const [p, q] = [a.split('\\n'), b.split('\\n')];
  const n = Array.from({ length: p.length + 1 }, () =>
    Array(q.length + 1).fill(0),
  );
  for (let i = p.length - 1; i >= 0; i--)
    for (let j = q.length - 1; j >= 0; j--)
      n[i][j] =
        p[i] === q[j]
          ? n[i + 1][j + 1] + 1
          : Math.max(n[i + 1][j], n[i][j + 1]);
  const out = [];
  let [i, j] = [0, 0];
  while (i < p.length || j < q.length) {
    if (i < p.length && j < q.length && p[i] === q[j]) {
      out.push(\`  \${p[i]}\`);
      i++;
      j++;
    } else if (
      j === q.length ||
      (i < p.length && n[i + 1][j] >= n[i][j + 1])
    )
      out.push(\`- \${p[i++]}\`);
    else out.push(\`+ \${q[j++]}\`);
  }
  return out;
}`, test: `return jsx({"f":"lineDiff","args":["'a\\\\nb\\\\nc', 'a\\\\nx\\\\nc\\\\nd'","'same', 'same'"]},["[\\"  a\\", \\"- b\\", \\"+ x\\", \\"  c\\", \\"+ d\\"]","[\\"  same\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`mergeLines\`. Two people changed the same file. \`base\`, \`mine\`, \`theirs\` are lists of lines of the **same length**. Per line: both the same: it; only one side changed: the changed one; both changed differently: \`<<< mine ||| theirs >>>\`.

- \`mergeLines(['a', 'b', 'c'], ['a', 'B', 'c'], ['a', 'b', 'C'])\` → \`["a", "B", "C"]\`
- \`mergeLines(['x'], ['y'], ['z'])\` → \`["<<< y ||| z >>>"]\``, hi: `Function \`mergeLines\` likho. Do logon ne same file badli. \`base\`, \`mine\`, \`theirs\` **same length** lines ki lists. Har line: dono same: wahi; sirf ek ne badla: badla hua; dono ne alag: \`<<< mine ||| theirs >>>\`.

- \`mergeLines(['a', 'b', 'c'], ['a', 'B', 'c'], ['a', 'b', 'C'])\` → \`["a", "B", "C"]\`
- \`mergeLines(['x'], ['y'], ['z'])\` → \`["<<< y ||| z >>>"]\`` }, starter: `function mergeLines(base, mine, theirs) {
  
}`, solution: `function mergeLines(base, mine, theirs) {
  return base.map((b, i) => {
    const [m, t] = [mine[i], theirs[i]];
    if (m === t || t === b) return m;
    if (m === b) return t;
    return \`<<< \${m} ||| \${t} >>>\`;
  });
}`, test: `return jsx({"f":"mergeLines","args":["['a', 'b', 'c'], ['a', 'B', 'c'], ['a', 'b', 'C']","['x'], ['y'], ['z']","['x'], ['y'], ['y']"]},["[\\"a\\", \\"B\\", \\"C\\"]","[\\"<<< y ||| z >>>\\"]","[\\"y\\"]"]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** The green squares: a button per day in `#year` with the class `l0` (0 commits), `l1` (1), `l2` (2–3), `l3` (4 and more). A click writes `3 commits on day 17` (`No commits on day 5`, `1 commit …`; days from 1) into `#tip`. `streak()` gives the longest row of days with commits.', hi: '**Step 1.** Hare squares: `#year` mein har din ka button class `l0` (0 commits), `l1` (1), `l2` (2–3), `l3` (4 aur zyada). Click `#tip` mein `3 commits on day 17` (`No commits on day 5`, `1 commit …`; din 1 se). `streak()` commits wale lagataar dino ki sabse lambi line.' }, html: `<style data-cs>
@layer base {
  html { background: #0e1420; } body { max-width: 460px; margin: auto; padding: 16px; color: #dbe4f3; font-family: system-ui, sans-serif; } #year { display: grid; grid-template-rows: repeat(7, 12px); grid-auto-flow: column; grid-auto-columns: 12px; gap: 3px; overflow-x: auto; padding-bottom: 6px; } #year button { padding: 0; border: 0; border-radius: 3px; background: #1b2536; } #year .l1 { background: #14532d; } #year .l2 { background: #15803d; } #year .l3 { background: #4ade80; } #files { border: 1px solid #263349; border-radius: 12px; overflow: hidden; } #files details { border-top: 1px solid #263349; } #files details:first-child { border: 0; } #files summary { padding: 12px 14px; cursor: pointer; } #files pre { margin: 0; padding: 10px 0; background: #0a0f19; font: 13px/1.6 ui-monospace, Menlo, monospace; overflow-x: auto; } #files pre span { display: block; padding: 0 14px; } .add { background: #12351f; } .del { background: #3d1620; }
}
</style>
<h2>tea-shop</h2><div id="year"></div><p id="tip">Tap a day</p><div id="files"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
// commits per day, 84 days, the first one is a Sunday
const DAYS = Array.from(
  { length: 84 },
  (_, i) => ((((i * 7 + (i % 5) * 3) % 11) % 9) % 7) % 6,
);
const CHANGES = {
  'menu.js': [
    '  const tea = 20;',
    '- const milk = 5;',
    '+ const milk = 7;',
    '+ const ginger = 3;',
  ],
  'style.css': ['- color: red;'],
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// commits per day, 84 days, the first one is a Sunday
const DAYS = Array.from(
  { length: 84 },
  (_, i) => ((((i * 7 + (i % 5) * 3) % 11) % 9) % 7) % 6,
);
const CHANGES = {
  'menu.js': [
    '  const tea = 20;',
    '- const milk = 5;',
    '+ const milk = 7;',
    '+ const ginger = 3;',
  ],
  'style.css': ['- color: red;'],
};

const level = (n) => (n >= 4 ? 3 : n >= 2 ? 2 : n);
DAYS.forEach((n, i) => {
  const b = document.createElement('button');
  b.className = \`l\${level(n)}\`;
  b.addEventListener('click', () => {
    $('#tip').textContent =
      \`\${n || 'No'} commit\${n === 1 ? '' : 's'} on day \${i + 1}\`;
  });
  $('#year').append(b);
});
function streak() {
  let best = 0;
  let run = 0;
  for (const n of DAYS) {
    run = n ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}`, test: `return jsx({"do":[["x","[document.querySelectorAll('#year button').length, ['l0', 'l1', 'l2', 'l3'].map((c) => document.querySelectorAll(\`#year .\${c}\`).length), streak()]"],["click","#year button:nth-child(1)"],["see","#tip"],["click","#year button:nth-child(4)"],["see","#tip"]]},["[84, [31, 23, 15, 15], 6]","\\"No commits on day 1\\"","\\"1 commit on day 4\\""]);` } },
    { exercise: { task: { en: '**Step 2.** The changes: per file `<details><summary>menu.js <b>+2 −1</b></summary><pre>…</pre></details>`, each line a `<span>` (class `add` for `+`, `del` for `-`, text with `textContent`). The first file is open.', hi: '**Step 2.** Badlaav: har file `<details><summary>menu.js <b>+2 −1</b></summary><pre>…</pre></details>`, har line `<span>` (`+` par class `add`, `-` par `del`, text `textContent` se). Pehli file khuli.' }, html: `<style data-cs>
@layer base {
  html { background: #0e1420; } body { max-width: 460px; margin: auto; padding: 16px; color: #dbe4f3; font-family: system-ui, sans-serif; } #year { display: grid; grid-template-rows: repeat(7, 12px); grid-auto-flow: column; grid-auto-columns: 12px; gap: 3px; overflow-x: auto; padding-bottom: 6px; } #year button { padding: 0; border: 0; border-radius: 3px; background: #1b2536; } #year .l1 { background: #14532d; } #year .l2 { background: #15803d; } #year .l3 { background: #4ade80; } #files { border: 1px solid #263349; border-radius: 12px; overflow: hidden; } #files details { border-top: 1px solid #263349; } #files details:first-child { border: 0; } #files summary { padding: 12px 14px; cursor: pointer; } #files pre { margin: 0; padding: 10px 0; background: #0a0f19; font: 13px/1.6 ui-monospace, Menlo, monospace; overflow-x: auto; } #files pre span { display: block; padding: 0 14px; } .add { background: #12351f; } .del { background: #3d1620; }
}
</style>
<h2>tea-shop</h2><div id="year"></div><p id="tip">Tap a day</p><div id="files"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
// commits per day, 84 days, the first one is a Sunday
const DAYS = Array.from(
  { length: 84 },
  (_, i) => ((((i * 7 + (i % 5) * 3) % 11) % 9) % 7) % 6,
);
const CHANGES = {
  'menu.js': [
    '  const tea = 20;',
    '- const milk = 5;',
    '+ const milk = 7;',
    '+ const ginger = 3;',
  ],
  'style.css': ['- color: red;'],
};

const level = (n) => (n >= 4 ? 3 : n >= 2 ? 2 : n);
DAYS.forEach((n, i) => {
  const b = document.createElement('button');
  b.className = \`l\${level(n)}\`;
  b.addEventListener('click', () => {
    $('#tip').textContent =
      \`\${n || 'No'} commit\${n === 1 ? '' : 's'} on day \${i + 1}\`;
  });
  $('#year').append(b);
});
function streak() {
  let best = 0;
  let run = 0;
  for (const n of DAYS) {
    run = n ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// commits per day, 84 days, the first one is a Sunday
const DAYS = Array.from(
  { length: 84 },
  (_, i) => ((((i * 7 + (i % 5) * 3) % 11) % 9) % 7) % 6,
);
const CHANGES = {
  'menu.js': [
    '  const tea = 20;',
    '- const milk = 5;',
    '+ const milk = 7;',
    '+ const ginger = 3;',
  ],
  'style.css': ['- color: red;'],
};

const level = (n) => (n >= 4 ? 3 : n >= 2 ? 2 : n);
DAYS.forEach((n, i) => {
  const b = document.createElement('button');
  b.className = \`l\${level(n)}\`;
  b.addEventListener('click', () => {
    $('#tip').textContent =
      \`\${n || 'No'} commit\${n === 1 ? '' : 's'} on day \${i + 1}\`;
  });
  $('#year').append(b);
});
function streak() {
  let best = 0;
  let run = 0;
  for (const n of DAYS) {
    run = n ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

Object.entries(CHANGES).forEach(([name, lines], i) => {
  const box = document.createElement('details');
  box.open = i === 0;
  const count = (sign) => lines.filter((l) => l.startsWith(sign)).length;
  const head = document.createElement('summary');
  head.append(
    \`\${name} \`,
    Object.assign(document.createElement('b'), {
      textContent: \`+\${count('+')} −\${count('-')}\`,
    }),
  );
  const pre = document.createElement('pre');
  pre.append(
    ...lines.map((l) =>
      Object.assign(document.createElement('span'), {
        textContent: l,
        className: { '+': 'add', '-': 'del' }[l[0]] ?? '',
      }),
    ),
  );
  box.append(head, pre);
  $('#files').append(box);
});`, test: `return jsx({"do":[["x","[see('#files summary'), see('.add'), see('.del'), document.querySelectorAll('details[open]').length]"]]},["[[\\"menu.js +2 −1\\", \\"style.css +0 −1\\"], [\\"+ const milk = 7;\\", \\"+ const ginger = 3;\\"], [\\"- const milk = 5;\\", \\"\\"], 1]"]);` } },
  ],
};
