export default {
  id: 'js-big-judge',
  title: { en: 'A website that checks code', hi: 'Code check karne wali website' },
  blocks: [
    { en: `Exercises, a text field, tests, green or red: this website works like that, too. The user's code is **foreign code**: it must run in a locked room (\`<iframe sandbox>\` or a worker) and with a time limit.`, hi: 'Exercises, text field, tests, green ya red: ye website bhi aise hi chalti hai. User ka code **paraya code** hai: band kamre mein chale (`<iframe sandbox>` ya worker) aur time limit ke saath.' },
    { exercise: { task: { en: `Write the function \`verdict\`. \`results\` = \`[{ ok, ms, error }]\`, \`limit\` in ms. The first problem counts: \`Error in test 2: …\`, \`Too slow in test 3\`, \`Wrong answer in test 1\`; all fine: \`Accepted (12 ms)\` (the slowest).

- \`verdict([{ ok: true, ms: 5 }, { ok: true, ms: 12 }], 100)\` → \`"Accepted (12 ms)"\`
- \`verdict([{ ok: true, ms: 5 }, { ok: true, ms: 200 }, { ok: false, ms: 1 }], 100)\` → \`"Too slow in test 2"\``, hi: `Function \`verdict\` likho. \`results\` = \`[{ ok, ms, error }]\`, \`limit\` ms mein. Pehli problem ginti: \`Error in test 2: …\`, \`Too slow in test 3\`, \`Wrong answer in test 1\`; sab theek: \`Accepted (12 ms)\` (sabse slow).

- \`verdict([{ ok: true, ms: 5 }, { ok: true, ms: 12 }], 100)\` → \`"Accepted (12 ms)"\`
- \`verdict([{ ok: true, ms: 5 }, { ok: true, ms: 200 }, { ok: false, ms: 1 }], 100)\` → \`"Too slow in test 2"\`` }, starter: `function verdict(results, limit) {
  
}`, solution: `function verdict(results, limit) {
  for (const [i, r] of results.entries()) {
    if (r.error) return \`Error in test \${i + 1}: \${r.error}\`;
    if (r.ms > limit) return \`Too slow in test \${i + 1}\`;
    if (!r.ok) return \`Wrong answer in test \${i + 1}\`;
  }
  return \`Accepted (\${Math.max(...results.map((r) => r.ms))} ms)\`;
}`, test: `return jsx({"f":"verdict","args":["[{ ok: true, ms: 5 }, { ok: true, ms: 12 }], 100","[{ ok: true, ms: 5 }, { ok: true, ms: 200 }, { ok: false, ms: 1 }], 100","[{ ok: false, ms: 1, error: 'x is not defined' }], 100","[{ ok: false, ms: 1 }], 100"]},["\\"Accepted (12 ms)\\"","\\"Too slow in test 2\\"","\\"Error in test 1: x is not defined\\"","\\"Wrong answer in test 1\\""]);` } },
    { exercise: { task: { en: `Write the function \`rankList\`. Places in a contest: \`users\` = \`[{ name, solved, minutes }]\`: more solved first, then fewer minutes; equal in both: the same place, and the next number is skipped: \`['1 Asha', '2 Dev', '2 Mia', '4 Om']\` (equal ones alphabetically).

- \`rankList([])\` → \`[]\``, hi: `Function \`rankList\` likho. Contest ki jagah: \`users\` = \`[{ name, solved, minutes }]\`: zyada solved pehle, phir kam minutes; dono barabar: same jagah, agla number chhoote: \`['1 Asha', '2 Dev', '2 Mia', '4 Om']\` (barabar alphabetically).

- \`rankList([])\` → \`[]\`` }, starter: `function rankList(users) {
  
}`, solution: `function rankList(users) {
  const l = users.toSorted(
    (a, b) =>
      b.solved - a.solved ||
      a.minutes - b.minutes ||
      a.name.localeCompare(b.name),
  );
  return l.map(
    (u) =>
      \`\${l.findIndex((x) => x.solved === u.solved && x.minutes === u.minutes) + 1} \${u.name}\`,
  );
}`, test: `return jsx({"f":"rankList","args":["[{ name: 'Om', solved: 1, minutes: 5 }, { name: 'Mia', solved: 3, minutes: 40 }, { name: 'Dev', solved: 3, minutes: 40 }, { name: 'Asha', solved: 3, minutes: 30 }]","[]"]},["[\\"1 Asha\\", \\"2 Dev\\", \\"2 Mia\\", \\"4 Om\\"]","[]"]);` } },
    { result: 4 },
    { exercise: { task: { en: `**Step 1.** \`run(code)\` starts the code in a **worker** made from a \`Blob\`: after the code it calculates each test with \`eval\` and sends back \`[{ value } or { error }]\`. It is a promise; after \`LIMIT\` ms the worker is stopped (\`terminate()\`) and the result is \`'time'\`.`, hi: `**Step 1.** \`run(code)\` code ko \`Blob\` se bane **worker** mein chalaye: code ke baad har test \`eval\` se calculate, \`[{ value } ya { error }]\` wapas bheje. Promise hai; \`LIMIT\` ms baad worker band (\`terminate()\`), result \`'time'\`.` }, html: `<style data-cs>
@layer base {
  html { background: #12151c; } body { max-width: 440px; margin: auto; padding: 18px; color: #e6e9f0; font-family: system-ui, sans-serif; } h2 { margin: 0; } code { color: #ffd479; } #code { box-sizing: border-box; width: 100%; padding: 16px; border: 1px solid #2c3342; border-radius: 14px; background: #1a1f2a; color: #d7e3ff; font: 15px/1.6 ui-monospace, Menlo, monospace; tab-size: 2; } #run { margin: 12px 0; padding: 13px 22px; border: 0; border-radius: 12px; background: #4ade80; color: #06260f; font: inherit; font-weight: 700; } #out { padding: 0; list-style: none; } #out li { padding: 11px 14px; margin-bottom: 6px; border-radius: 10px; background: #1a1f2a; border-left: 5px solid #f87171; } #out .ok { border-color: #4ade80; }
}
</style>
<h2>Double it</h2><p>Write <code>double(n)</code>.</p><textarea id="code" rows="5" spellcheck="false">function double(n) {
  return n + n;
}</textarea><button id="run">Run the tests</button><ul id="out"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const TESTS = [
  ['double(2)', 4],
  ['double(-3)', -6],
  ['double(0.5)', 1],
];
const LIMIT = 300;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TESTS = [
  ['double(2)', 4],
  ['double(-3)', -6],
  ['double(0.5)', 1],
];
const LIMIT = 300;

function run(code) {
  const source = \`\${code}
;postMessage(\${JSON.stringify(TESTS.map((t) => t[0]))}.map((t) => {
  try {
    return { value: eval(t) };
  } catch (e) {
    return { error: e.message };
  }
}));\`;
  const url = URL.createObjectURL(
    new Blob([source], { type: 'text/javascript' }),
  );
  const worker = new Worker(url);
  return new Promise((resolve) => {
    const end = (result) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(result);
    };
    const timer = setTimeout(() => end('time'), LIMIT);
    worker.onmessage = (event) => end(event.data);
    worker.onerror = (event) => {
      event.preventDefault();
      end([{ error: event.message.replace(/^Uncaught /, '') }]);
    };
  });
}`, test: `return jsx({"do":[["x","run('function double(n) { return n * 2; }')"],["x","run('let a = 1;').then((l) => l.map((x) => /double/.test(x.error)))"],["x","run('for (;;) {}')"]]},["[{ value: 4 }, { value: -6 }, { value: 1 }]","[true, true, true]","\\"time\\""]);` } },
    { exercise: { task: { en: '**Step 2.** `#run` (disabled while it works) shows the results in `#out`: `<li class="ok">double(2) = 4 ✓</li>`, wrong `<li>double(2) = 5, expected 4</li>`, an error `<li>double is not defined</li>` (each different message only once), too slow `<li>Too slow. An endless loop?</li>`.', hi: '**Step 2.** `#run` (kaam karte waqt disabled) results `#out` mein: `<li class="ok">double(2) = 4 ✓</li>`, galat `<li>double(2) = 5, expected 4</li>`, error `<li>double is not defined</li>` (har alag message ek baar), slow `<li>Too slow. An endless loop?</li>`.' }, html: `<style data-cs>
@layer base {
  html { background: #12151c; } body { max-width: 440px; margin: auto; padding: 18px; color: #e6e9f0; font-family: system-ui, sans-serif; } h2 { margin: 0; } code { color: #ffd479; } #code { box-sizing: border-box; width: 100%; padding: 16px; border: 1px solid #2c3342; border-radius: 14px; background: #1a1f2a; color: #d7e3ff; font: 15px/1.6 ui-monospace, Menlo, monospace; tab-size: 2; } #run { margin: 12px 0; padding: 13px 22px; border: 0; border-radius: 12px; background: #4ade80; color: #06260f; font: inherit; font-weight: 700; } #out { padding: 0; list-style: none; } #out li { padding: 11px 14px; margin-bottom: 6px; border-radius: 10px; background: #1a1f2a; border-left: 5px solid #f87171; } #out .ok { border-color: #4ade80; }
}
</style>
<h2>Double it</h2><p>Write <code>double(n)</code>.</p><textarea id="code" rows="5" spellcheck="false">function double(n) {
  return n + n;
}</textarea><button id="run">Run the tests</button><ul id="out"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const TESTS = [
  ['double(2)', 4],
  ['double(-3)', -6],
  ['double(0.5)', 1],
];
const LIMIT = 300;

function run(code) {
  const source = \`\${code}
;postMessage(\${JSON.stringify(TESTS.map((t) => t[0]))}.map((t) => {
  try {
    return { value: eval(t) };
  } catch (e) {
    return { error: e.message };
  }
}));\`;
  const url = URL.createObjectURL(
    new Blob([source], { type: 'text/javascript' }),
  );
  const worker = new Worker(url);
  return new Promise((resolve) => {
    const end = (result) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(result);
    };
    const timer = setTimeout(() => end('time'), LIMIT);
    worker.onmessage = (event) => end(event.data);
    worker.onerror = (event) => {
      event.preventDefault();
      end([{ error: event.message.replace(/^Uncaught /, '') }]);
    };
  });
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TESTS = [
  ['double(2)', 4],
  ['double(-3)', -6],
  ['double(0.5)', 1],
];
const LIMIT = 300;

function run(code) {
  const source = \`\${code}
;postMessage(\${JSON.stringify(TESTS.map((t) => t[0]))}.map((t) => {
  try {
    return { value: eval(t) };
  } catch (e) {
    return { error: e.message };
  }
}));\`;
  const url = URL.createObjectURL(
    new Blob([source], { type: 'text/javascript' }),
  );
  const worker = new Worker(url);
  return new Promise((resolve) => {
    const end = (result) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(result);
    };
    const timer = setTimeout(() => end('time'), LIMIT);
    worker.onmessage = (event) => end(event.data);
    worker.onerror = (event) => {
      event.preventDefault();
      end([{ error: event.message.replace(/^Uncaught /, '') }]);
    };
  });
}

$('#run').addEventListener('click', async () => {
  $('#run').disabled = true;
  const result = await run($('#code').value);
  const line = (text, ok = false) =>
    Object.assign(document.createElement('li'), {
      textContent: text,
      className: ok ? 'ok' : '',
    });
  if (result === 'time')
    $('#out').replaceChildren(line('Too slow. An endless loop?'));
  else {
    const errors = new Set(
      result.filter((r) => r.error).map((r) => r.error),
    );
    if (errors.size)
      $('#out').replaceChildren(...[...errors].map((e) => line(e)));
    else
      $('#out').replaceChildren(
        ...result.map((r, i) =>
          r.value === TESTS[i][1]
            ? line(\`\${TESTS[i][0]} = \${r.value} ✓\`, true)
            : line(\`\${TESTS[i][0]} = \${r.value}, expected \${TESTS[i][1]}\`),
        ),
      );
  }
  $('#run').disabled = false;
});`, test: `return jsx({"do":[["click","#run"],["wait","250"],["x","[see('#out li'), document.querySelectorAll('#out .ok').length]"],["input","#code","function double(n) { return n * n; }"],["click","#run"],["wait","250"],["see","#out li"],["input","#code","// nothing"],["click","#run"],["wait","250"],["x","[document.querySelectorAll('#out li').length, /double/.test(see('#out li'))]"]]},["[[\\"double(2) = 4 ✓\\", \\"double(-3) = -6 ✓\\", \\"double(0.5) = 1 ✓\\"], 3]","[\\"double(2) = 4 ✓\\", \\"double(-3) = 9, expected -6\\", \\"double(0.5) = 0.25, expected 1\\"]","[1, true]"]);` } },
    { exercise: { task: { en: '**Step 3.** Comfort in the field: `Tab` inserts two spaces at the cursor (instead of leaving the field), `Enter` keeps the indentation of the line, two spaces more after `{`. `Ctrl + Enter` runs the tests.', hi: '**Step 3.** Field mein aaram: `Tab` cursor par do spaces daale (field chhode nahi), `Enter` line ka indentation rakhe, `{` ke baad do spaces zyada. `Ctrl + Enter` tests chalaye.' }, html: `<style data-cs>
@layer base {
  html { background: #12151c; } body { max-width: 440px; margin: auto; padding: 18px; color: #e6e9f0; font-family: system-ui, sans-serif; } h2 { margin: 0; } code { color: #ffd479; } #code { box-sizing: border-box; width: 100%; padding: 16px; border: 1px solid #2c3342; border-radius: 14px; background: #1a1f2a; color: #d7e3ff; font: 15px/1.6 ui-monospace, Menlo, monospace; tab-size: 2; } #run { margin: 12px 0; padding: 13px 22px; border: 0; border-radius: 12px; background: #4ade80; color: #06260f; font: inherit; font-weight: 700; } #out { padding: 0; list-style: none; } #out li { padding: 11px 14px; margin-bottom: 6px; border-radius: 10px; background: #1a1f2a; border-left: 5px solid #f87171; } #out .ok { border-color: #4ade80; }
}
</style>
<h2>Double it</h2><p>Write <code>double(n)</code>.</p><textarea id="code" rows="5" spellcheck="false">function double(n) {
  return n + n;
}</textarea><button id="run">Run the tests</button><ul id="out"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const TESTS = [
  ['double(2)', 4],
  ['double(-3)', -6],
  ['double(0.5)', 1],
];
const LIMIT = 300;

function run(code) {
  const source = \`\${code}
;postMessage(\${JSON.stringify(TESTS.map((t) => t[0]))}.map((t) => {
  try {
    return { value: eval(t) };
  } catch (e) {
    return { error: e.message };
  }
}));\`;
  const url = URL.createObjectURL(
    new Blob([source], { type: 'text/javascript' }),
  );
  const worker = new Worker(url);
  return new Promise((resolve) => {
    const end = (result) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(result);
    };
    const timer = setTimeout(() => end('time'), LIMIT);
    worker.onmessage = (event) => end(event.data);
    worker.onerror = (event) => {
      event.preventDefault();
      end([{ error: event.message.replace(/^Uncaught /, '') }]);
    };
  });
}

$('#run').addEventListener('click', async () => {
  $('#run').disabled = true;
  const result = await run($('#code').value);
  const line = (text, ok = false) =>
    Object.assign(document.createElement('li'), {
      textContent: text,
      className: ok ? 'ok' : '',
    });
  if (result === 'time')
    $('#out').replaceChildren(line('Too slow. An endless loop?'));
  else {
    const errors = new Set(
      result.filter((r) => r.error).map((r) => r.error),
    );
    if (errors.size)
      $('#out').replaceChildren(...[...errors].map((e) => line(e)));
    else
      $('#out').replaceChildren(
        ...result.map((r, i) =>
          r.value === TESTS[i][1]
            ? line(\`\${TESTS[i][0]} = \${r.value} ✓\`, true)
            : line(\`\${TESTS[i][0]} = \${r.value}, expected \${TESTS[i][1]}\`),
        ),
      );
  }
  $('#run').disabled = false;
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TESTS = [
  ['double(2)', 4],
  ['double(-3)', -6],
  ['double(0.5)', 1],
];
const LIMIT = 300;

function run(code) {
  const source = \`\${code}
;postMessage(\${JSON.stringify(TESTS.map((t) => t[0]))}.map((t) => {
  try {
    return { value: eval(t) };
  } catch (e) {
    return { error: e.message };
  }
}));\`;
  const url = URL.createObjectURL(
    new Blob([source], { type: 'text/javascript' }),
  );
  const worker = new Worker(url);
  return new Promise((resolve) => {
    const end = (result) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(result);
    };
    const timer = setTimeout(() => end('time'), LIMIT);
    worker.onmessage = (event) => end(event.data);
    worker.onerror = (event) => {
      event.preventDefault();
      end([{ error: event.message.replace(/^Uncaught /, '') }]);
    };
  });
}

$('#run').addEventListener('click', async () => {
  $('#run').disabled = true;
  const result = await run($('#code').value);
  const line = (text, ok = false) =>
    Object.assign(document.createElement('li'), {
      textContent: text,
      className: ok ? 'ok' : '',
    });
  if (result === 'time')
    $('#out').replaceChildren(line('Too slow. An endless loop?'));
  else {
    const errors = new Set(
      result.filter((r) => r.error).map((r) => r.error),
    );
    if (errors.size)
      $('#out').replaceChildren(...[...errors].map((e) => line(e)));
    else
      $('#out').replaceChildren(
        ...result.map((r, i) =>
          r.value === TESTS[i][1]
            ? line(\`\${TESTS[i][0]} = \${r.value} ✓\`, true)
            : line(\`\${TESTS[i][0]} = \${r.value}, expected \${TESTS[i][1]}\`),
        ),
      );
  }
  $('#run').disabled = false;
});

$('#code').addEventListener('keydown', (event) => {
  const field = event.target;
  const insert = (text) => {
    event.preventDefault();
    field.setRangeText(
      text,
      field.selectionStart,
      field.selectionEnd,
      'end',
    );
  };
  if (event.key === 'Tab') insert('  ');
  if (event.key !== 'Enter') return;
  if (event.ctrlKey) {
    event.preventDefault();
    $('#run').click();
    return;
  }
  const line = field.value
    .slice(0, field.selectionStart)
    .split('\\n')
    .at(-1);
  insert(
    \`\\n\${line.match(/^ */)[0]}\${line.trimEnd().endsWith('{') ? '  ' : ''}\`,
  );
});`, test: `return jsx({"do":[["x","(() => { const f = document.querySelector('#code'); const key = (k, x = {}) => f.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...x })); f.value = 'if (a) {'; f.setSelectionRange(8, 8); key('Enter'); key('Tab'); const a = f.value; f.value = '  x();'; f.setSelectionRange(6, 6); key('Enter'); return [a, f.value, f.selectionStart]; })()"]]},["[\\"if (a) {\\\\n    \\", \\"  x();\\\\n  \\", 9]"]);` } },
  ],
};
