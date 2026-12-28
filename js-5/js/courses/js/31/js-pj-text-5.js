export default {
  id: 'js-pj-text-5',
  title: { en: 'Text tools: for developers', hi: 'Text tools: developers ke liye' },
  blocks: [
    { h: { en: 'CSS shrinker', hi: 'CSS chhota karo' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: without comments and without spaces around `{ } : ; ,`, and no `;` before `}`.', hi: '**Step 1.** `run(text)` likho: comments nahi, `{ } : ; ,` ke aas paas space nahi, `}` se pehle `;` nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>CSS shrinker</h2><textarea id="in" aria-label="Text">a {
  color: red; /* hi */
  margin: 0;
}</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .replace(/\\s*([{}:;,])\\s*/g, '$1')
    .replaceAll(';}', '}')
    .trim();
}`, test: `return jsx({"do":[["x","run('a {\\\\n  color: red; /* hi */\\\\n  margin: 0;\\\\n}')"],["x","run('b { top: 1px }')"]]},["\\"a{color:red;margin:0}\\"","\\"b{top:1px}\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>CSS shrinker</h2><textarea id="in" aria-label="Text">a {
  color: red; /* hi */
  margin: 0;
}</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .replace(/\\s*([{}:;,])\\s*/g, '$1')
    .replaceAll(';}', '}')
    .trim();
}

// Step 2: write here`, solution: `function run(text) {
  return text
    .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
    .replace(/\\s*([{}:;,])\\s*/g, '$1')
    .replaceAll(';}', '}')
    .trim();
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'b { top: 1px }'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"a{color:red;margin:0}\\"","\\"b{top:1px}\\""]);` } },
    { h: { en: 'Query viewer', hi: 'Query viewer' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: each parameter in its own line: `q = red shoes`.', hi: '**Step 1.** `run(text)` likho: har parameter apni line mein: `q = red shoes`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Query viewer</h2><textarea id="in" aria-label="Text">?q=red+shoes&amp;page=2</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return [...new URLSearchParams(text)]
    .map(([k, v]) => \`\${k} = \${v}\`)
    .join('\\n');
}`, test: `return jsx({"do":[["x","run('?q=red+shoes&page=2')"],["x","run('?a=1')"]]},["\\"q = red shoes\\\\npage = 2\\"","\\"a = 1\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Query viewer</h2><textarea id="in" aria-label="Text">?q=red+shoes&amp;page=2</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return [...new URLSearchParams(text)]
    .map(([k, v]) => \`\${k} = \${v}\`)
    .join('\\n');
}

// Step 2: write here`, solution: `function run(text) {
  return [...new URLSearchParams(text)]
    .map(([k, v]) => \`\${k} = \${v}\`)
    .join('\\n');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = '?a=1'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"q = red shoes\\\\npage = 2\\"","\\"a = 1\\""]);` } },
    { h: { en: 'Colour names', hi: 'Rangon ke codes' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: `{ red, green, blue }` as numbers.', hi: '**Step 1.** `run(text)` likho: `{ red, green, blue }` numbers mein.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Colour names</h2><textarea id="in" aria-label="Text">#ff8000</textarea><dl id="out"></dl></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const n = parseInt(text.trim().slice(1), 16);
  return { red: n >> 16, green: (n >> 8) & 255, blue: n & 255 };
}`, test: `return jsx({"do":[["x","run('#ff8000')"],["x","run('#0a141e')"]]},[["{ red: 255, green: 128, blue: 0 }","{ blue: 0, green: 128, red: 255 }"],["{ red: 10, green: 20, blue: 30 }","{ blue: 30, green: 20, red: 10 }"]]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, fill `#out` with one `<div><dt>name</dt><dd>value</dd></div>` for each field of the result (old ones go away).', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` mein result ke har field ka `<div><dt>name</dt><dd>value</dd></div>` (purane hatein).' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Colour names</h2><textarea id="in" aria-label="Text">#ff8000</textarea><dl id="out"></dl></div>`, starter: `function run(text) {
  const n = parseInt(text.trim().slice(1), 16);
  return { red: n >> 16, green: (n >> 8) & 255, blue: n & 255 };
}

// Step 2: write here`, solution: `function run(text) {
  const n = parseInt(text.trim().slice(1), 16);
  return { red: n >> 16, green: (n >> 8) & 255, blue: n & 255 };
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').replaceChildren(
    ...Object.entries(run(input.value)).map(([name, value]) => {
      const div = document.createElement('div');
      for (const [tag, text] of [
        ['dt', name],
        ['dd', value],
      ]) {
        const e = document.createElement(tag);
        e.textContent = text;
        div.append(e);
      }
      return div;
    }),
  );
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","[see('#out dt'), see('#out dd')]"],["x","(() => { const i = document.querySelector('#in'); i.value = '#0a141e'; i.dispatchEvent(new Event('input', { bubbles: true })); return see('#out dd'); })()"]]},["[[\\"red\\", \\"green\\", \\"blue\\"], [\\"255\\", \\"128\\", \\"0\\"]]","[\\"10\\", \\"20\\", \\"30\\"]"]);` } },
    { h: { en: 'Invoice reader', hi: 'Invoice reader' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: lines `name count x price`: `{ positions, pieces, total }`.', hi: '**Step 1.** `run(text)` likho: lines `name count x price`: `{ positions, pieces, total }`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Invoice reader</h2><textarea id="in" aria-label="Text">Pen 3 x 10
Book 2 x 150</textarea><dl id="out"></dl></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const l = [...text.matchAll(/(\\d+) x (\\d+)/g)].map(([, n, p]) => [
    Number(n),
    Number(p),
  ]);
  return {
    positions: l.length,
    pieces: l.reduce((s, [n]) => s + n, 0),
    total: l.reduce((s, [n, p]) => s + n * p, 0),
  };
}`, test: `return jsx({"do":[["x","run('Pen 3 x 10\\\\nBook 2 x 150')"],["x","run('A 1 x 5')"]]},[["{ positions: 2, pieces: 5, total: 330 }","{ pieces: 5, positions: 2, total: 330 }"],["{ positions: 1, pieces: 1, total: 5 }","{ pieces: 1, positions: 1, total: 5 }"]]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, fill `#out` with one `<div><dt>name</dt><dd>value</dd></div>` for each field of the result (old ones go away).', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` mein result ke har field ka `<div><dt>name</dt><dd>value</dd></div>` (purane hatein).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Invoice reader</h2><textarea id="in" aria-label="Text">Pen 3 x 10
Book 2 x 150</textarea><dl id="out"></dl></div>`, starter: `function run(text) {
  const l = [...text.matchAll(/(\\d+) x (\\d+)/g)].map(([, n, p]) => [
    Number(n),
    Number(p),
  ]);
  return {
    positions: l.length,
    pieces: l.reduce((s, [n]) => s + n, 0),
    total: l.reduce((s, [n, p]) => s + n * p, 0),
  };
}

// Step 2: write here`, solution: `function run(text) {
  const l = [...text.matchAll(/(\\d+) x (\\d+)/g)].map(([, n, p]) => [
    Number(n),
    Number(p),
  ]);
  return {
    positions: l.length,
    pieces: l.reduce((s, [n]) => s + n, 0),
    total: l.reduce((s, [n, p]) => s + n * p, 0),
  };
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').replaceChildren(
    ...Object.entries(run(input.value)).map(([name, value]) => {
      const div = document.createElement('div');
      for (const [tag, text] of [
        ['dt', name],
        ['dd', value],
      ]) {
        const e = document.createElement(tag);
        e.textContent = text;
        div.append(e);
      }
      return div;
    }),
  );
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","[see('#out dt'), see('#out dd')]"],["x","(() => { const i = document.querySelector('#in'); i.value = 'A 1 x 5'; i.dispatchEvent(new Event('input', { bubbles: true })); return see('#out dd'); })()"]]},["[[\\"positions\\", \\"pieces\\", \\"total\\"], [\\"2\\", \\"5\\", \\"330\\"]]","[\\"1\\", \\"1\\", \\"5\\"]"]);` } },
  ],
};
