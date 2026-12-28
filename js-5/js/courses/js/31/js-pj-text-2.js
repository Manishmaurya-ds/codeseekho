export default {
  id: 'js-pj-text-2',
  title: { en: 'Text tools: codes', hi: 'Text tools: codes' },
  blocks: [
    { h: { en: 'Morse writer', hi: 'Morse writer' } },
    { result: 1 },
    { exercise: { task: { en: `**Step 1.** Write \`run(text)\`: letters to Morse with \`MORSE\` (\`{ s: '...' }\`), a space between letters, \` / \` between words; unknown signs are left out.`, hi: '**Step 1.** `run(text)` likho: letters `MORSE` se, letters ke beech space, words ke beech ` / `; anjaan signs chhodo.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Morse writer</h2><textarea id="in" aria-label="Text">sos tea</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const MORSE = Object.fromEntries(
    'a.- b-... c-.-. d-.. e. f..-. g--. h.... i.. j.--- k-.- l.-.. m-- n-. o--- p.--. q--.- r.-. s... t- u..- v...- w.-- x-..- y-.-- z--..'
      .split(' ')
      .map((x) => [x[0], x.slice(1)]),
  );
  return text
    .toLowerCase()
    .split(' ')
    .map((w) =>
      [...w]
        .filter((c) => MORSE[c])
        .map((c) => MORSE[c])
        .join(' '),
    )
    .join(' / ');
}`, test: `return jsx({"do":[["x","run('sos tea')"],["x","run('hi 5')"]]},["\\"... --- ... / - . .-\\"","\\".... .. / \\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Morse writer</h2><textarea id="in" aria-label="Text">sos tea</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  const MORSE = Object.fromEntries(
    'a.- b-... c-.-. d-.. e. f..-. g--. h.... i.. j.--- k-.- l.-.. m-- n-. o--- p.--. q--.- r.-. s... t- u..- v...- w.-- x-..- y-.-- z--..'
      .split(' ')
      .map((x) => [x[0], x.slice(1)]),
  );
  return text
    .toLowerCase()
    .split(' ')
    .map((w) =>
      [...w]
        .filter((c) => MORSE[c])
        .map((c) => MORSE[c])
        .join(' '),
    )
    .join(' / ');
}

// Step 2: write here`, solution: `function run(text) {
  const MORSE = Object.fromEntries(
    'a.- b-... c-.-. d-.. e. f..-. g--. h.... i.. j.--- k-.- l.-.. m-- n-. o--- p.--. q--.- r.-. s... t- u..- v...- w.-- x-..- y-.-- z--..'
      .split(' ')
      .map((x) => [x[0], x.slice(1)]),
  );
  return text
    .toLowerCase()
    .split(' ')
    .map((w) =>
      [...w]
        .filter((c) => MORSE[c])
        .map((c) => MORSE[c])
        .join(' '),
    )
    .join(' / ');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'hi 5'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"... --- ... / - . .-\\"","\\".... .. / \\""]);` } },
    { h: { en: 'Binary writer', hi: 'Binary writer' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: each sign as 8 binary digits, separated by spaces.', hi: '**Step 1.** `run(text)` likho: har sign 8 binary digits, beech mein space.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Binary writer</h2><textarea id="in" aria-label="Text">Hi!</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return [...text]
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join(' ');
}`, test: `return jsx({"do":[["x","run('Hi!')"],["x","run('A')"]]},["\\"01001000 01101001 00100001\\"","\\"01000001\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Binary writer</h2><textarea id="in" aria-label="Text">Hi!</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return [...text]
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join(' ');
}

// Step 2: write here`, solution: `function run(text) {
  return [...text]
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join(' ');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'A'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"01001000 01101001 00100001\\"","\\"01000001\\""]);` } },
    { h: { en: 'JSON formatter', hi: 'JSON formatter' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: valid JSON nicely with 2 spaces; for broken JSON the text `Broken JSON`.', hi: '**Step 1.** `run(text)` likho: sahi JSON 2 spaces ke saath sundar; toota ho toh `Broken JSON`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>JSON formatter</h2><textarea id="in" aria-label="Text">{&quot;name&quot;:&quot;Asha&quot;,&quot;marks&quot;:[88,95]}</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return 'Broken JSON';
  }
}`, test: `return jsx({"do":[["x","run('{\\"name\\":\\"Asha\\",\\"marks\\":[88,95]}')"],["x","run('{oops')"]]},["\\"{\\\\n  \\\\\\"name\\\\\\": \\\\\\"Asha\\\\\\",\\\\n  \\\\\\"marks\\\\\\": [\\\\n    88,\\\\n    95\\\\n  ]\\\\n}\\"","\\"Broken JSON\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>JSON formatter</h2><textarea id="in" aria-label="Text">{&quot;name&quot;:&quot;Asha&quot;,&quot;marks&quot;:[88,95]}</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return 'Broken JSON';
  }
}

// Step 2: write here`, solution: `function run(text) {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return 'Broken JSON';
  }
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = '{oops'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"{\\\\n  \\\\\\"name\\\\\\": \\\\\\"Asha\\\\\\",\\\\n  \\\\\\"marks\\\\\\": [\\\\n    88,\\\\n    95\\\\n  ]\\\\n}\\"","\\"Broken JSON\\""]);` } },
    { h: { en: 'CSV to JSON', hi: 'CSV se JSON' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: the first line has the names; give the list of objects as JSON (all values as texts).', hi: '**Step 1.** `run(text)` likho: pehli line mein naam; objects ki list JSON mein (saari values text).' }, html: `<style data-cs>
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
<div class="tool"><h2>CSV to JSON</h2><textarea id="in" aria-label="Text">name,age
Asha,21
Dev,30</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const [head, ...rows] = text
    .trim()
    .split('\\n')
    .map((l) => l.split(','));
  return JSON.stringify(
    rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]]))),
  );
}`, test: `return jsx({"do":[["x","run('name,age\\\\nAsha,21\\\\nDev,30')"],["x","run('a,b\\\\n1,2')"]]},["\\"[{\\\\\\"name\\\\\\":\\\\\\"Asha\\\\\\",\\\\\\"age\\\\\\":\\\\\\"21\\\\\\"},{\\\\\\"name\\\\\\":\\\\\\"Dev\\\\\\",\\\\\\"age\\\\\\":\\\\\\"30\\\\\\"}]\\"","\\"[{\\\\\\"a\\\\\\":\\\\\\"1\\\\\\",\\\\\\"b\\\\\\":\\\\\\"2\\\\\\"}]\\""]);` } },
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
<div class="tool"><h2>CSV to JSON</h2><textarea id="in" aria-label="Text">name,age
Asha,21
Dev,30</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  const [head, ...rows] = text
    .trim()
    .split('\\n')
    .map((l) => l.split(','));
  return JSON.stringify(
    rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]]))),
  );
}

// Step 2: write here`, solution: `function run(text) {
  const [head, ...rows] = text
    .trim()
    .split('\\n')
    .map((l) => l.split(','));
  return JSON.stringify(
    rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]]))),
  );
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a,b\\\\n1,2'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"[{\\\\\\"name\\\\\\":\\\\\\"Asha\\\\\\",\\\\\\"age\\\\\\":\\\\\\"21\\\\\\"},{\\\\\\"name\\\\\\":\\\\\\"Dev\\\\\\",\\\\\\"age\\\\\\":\\\\\\"30\\\\\\"}]\\"","\\"[{\\\\\\"a\\\\\\":\\\\\\"1\\\\\\",\\\\\\"b\\\\\\":\\\\\\"2\\\\\\"}]\\""]);` } },
    { h: { en: 'Link finder', hi: 'Link finder' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: all links, one per line, without a comma or point at the end.', hi: '**Step 1.** `run(text)` likho: saare links, har line mein ek, ant ka comma ya point nahi.' }, html: `<style data-cs>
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
<div class="tool"><h2>Link finder</h2><textarea id="in" aria-label="Text">See https://a.in/x and http://b.org, thanks</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return (text.match(/https?:\\/\\/\\S*[^\\s.,]/g) ?? []).join('\\n');
}`, test: `return jsx({"do":[["x","run('See https://a.in/x and http://b.org, thanks')"],["x","run('none here')"]]},["\\"https://a.in/x\\\\nhttp://b.org\\"","\\"\\""]);` } },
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
<div class="tool"><h2>Link finder</h2><textarea id="in" aria-label="Text">See https://a.in/x and http://b.org, thanks</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return (text.match(/https?:\\/\\/\\S*[^\\s.,]/g) ?? []).join('\\n');
}

// Step 2: write here`, solution: `function run(text) {
  return (text.match(/https?:\\/\\/\\S*[^\\s.,]/g) ?? []).join('\\n');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'none here'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"https://a.in/x\\\\nhttp://b.org\\"","\\"\\""]);` } },
    { h: { en: 'E-mail finder', hi: 'E-mail finder' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: all e-mail addresses, each once, one per line.', hi: '**Step 1.** `run(text)` likho: saare e-mail addresses, har ek ek baar, har line mein ek.' }, html: `<style data-cs>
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
<div class="tool"><h2>E-mail finder</h2><textarea id="in" aria-label="Text">write to asha@mail.in or dev.k@site.co.in!</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return [
    ...new Set(text.match(/[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+/g) ?? []),
  ].join('\\n');
}`, test: `return jsx({"do":[["x","run('write to asha@mail.in or dev.k@site.co.in!')"],["x","run('a@b.in a@b.in')"]]},["\\"asha@mail.in\\\\ndev.k@site.co.in\\"","\\"a@b.in\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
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
<div class="tool"><h2>E-mail finder</h2><textarea id="in" aria-label="Text">write to asha@mail.in or dev.k@site.co.in!</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return [
    ...new Set(text.match(/[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+/g) ?? []),
  ].join('\\n');
}

// Step 2: write here`, solution: `function run(text) {
  return [
    ...new Set(text.match(/[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+/g) ?? []),
  ].join('\\n');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a@b.in a@b.in'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"asha@mail.in\\\\ndev.k@site.co.in\\"","\\"a@b.in\\""]);` } },
    { h: { en: 'Placeholder text', hi: 'Placeholder text' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: replace `{name}` by `Asha` and `{no}` by `7`; unknown ones stay.', hi: '**Step 1.** `run(text)` likho: `{name}` ki jagah `Asha`, `{no}` ki jagah `7`; anjaan waise rahein.' }, html: `<style data-cs>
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
<div class="tool"><h2>Placeholder text</h2><textarea id="in" aria-label="Text">Dear {name}, you are number {no}.</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const data = { name: 'Asha', no: 7 };
  return text.replace(/\\{(\\w+)\\}/g, (all, key) => data[key] ?? all);
}`, test: `return jsx({"do":[["x","run('Dear {name}, you are number {no}.')"],["x","run('{x} {no}')"]]},["\\"Dear Asha, you are number 7.\\"","\\"{x} 7\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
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
<div class="tool"><h2>Placeholder text</h2><textarea id="in" aria-label="Text">Dear {name}, you are number {no}.</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  const data = { name: 'Asha', no: 7 };
  return text.replace(/\\{(\\w+)\\}/g, (all, key) => data[key] ?? all);
}

// Step 2: write here`, solution: `function run(text) {
  const data = { name: 'Asha', no: 7 };
  return text.replace(/\\{(\\w+)\\}/g, (all, key) => data[key] ?? all);
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = '{x} {no}'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"Dear Asha, you are number 7.\\"","\\"{x} 7\\""]);` } },
    { h: { en: 'Reading time', hi: 'Padhne ka time' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: `{ words, seconds }` with 200 words per minute, rounded up.', hi: '**Step 1.** `run(text)` likho: `{ words, seconds }`, 200 words per minute, upar round.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Reading time</h2><textarea id="in" aria-label="Text">one two three four five six seven eight nine ten</textarea><dl id="out"></dl></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const words = (text.match(/\\S+/g) ?? []).length;
  return { words, seconds: Math.ceil((words / 200) * 60) };
}`, test: `return jsx({"do":[["x","run('one two three four five six seven eight nine ten')"],["x","run('a b c')"]]},[["{ words: 10, seconds: 3 }","{ seconds: 3, words: 10 }"],["{ words: 3, seconds: 1 }","{ seconds: 1, words: 3 }"]]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, fill `#out` with one `<div><dt>name</dt><dd>value</dd></div>` for each field of the result (old ones go away).', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` mein result ke har field ka `<div><dt>name</dt><dd>value</dd></div>` (purane hatein).' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Reading time</h2><textarea id="in" aria-label="Text">one two three four five six seven eight nine ten</textarea><dl id="out"></dl></div>`, starter: `function run(text) {
  const words = (text.match(/\\S+/g) ?? []).length;
  return { words, seconds: Math.ceil((words / 200) * 60) };
}

// Step 2: write here`, solution: `function run(text) {
  const words = (text.match(/\\S+/g) ?? []).length;
  return { words, seconds: Math.ceil((words / 200) * 60) };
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
show();`, test: `return jsx({"do":[["x","[see('#out dt'), see('#out dd')]"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a b c'; i.dispatchEvent(new Event('input', { bubbles: true })); return see('#out dd'); })()"]]},["[[\\"words\\", \\"seconds\\"], [\\"10\\", \\"3\\"]]","[\\"3\\", \\"1\\"]"]);` } },
    { h: { en: 'Password check', hi: 'Password check' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: `{ points, tip }`: a point each for at least 10 signs, a small and a big letter, a digit, another sign; `tip` is `too weak` (0–1), `better` (2–3) or `strong` (4).', hi: '**Step 1.** `run(text)` likho: `{ points, tip }`: 10 signs, chhota+bada letter, digit, koi aur sign ka ek-ek point; `tip` `too weak` (0–1), `better` (2–3), `strong` (4).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Password check</h2><textarea id="in" aria-label="Text">tea123</textarea><dl id="out"></dl></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const points = [
    text.length >= 10,
    /[a-z]/.test(text) && /[A-Z]/.test(text),
    /\\d/.test(text),
    /[^a-z\\d]/i.test(text),
  ].filter(Boolean).length;
  return {
    points,
    tip: points < 2 ? 'too weak' : points < 4 ? 'better' : 'strong',
  };
}`, test: `return jsx({"do":[["x","run('tea123')"],["x","run('Tea&Cake2026')"]]},["{ points: 1, tip: \\"too weak\\" }","{ points: 4, tip: \\"strong\\" }"]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, fill `#out` with one `<div><dt>name</dt><dd>value</dd></div>` for each field of the result (old ones go away).', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` mein result ke har field ka `<div><dt>name</dt><dd>value</dd></div>` (purane hatein).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Password check</h2><textarea id="in" aria-label="Text">tea123</textarea><dl id="out"></dl></div>`, starter: `function run(text) {
  const points = [
    text.length >= 10,
    /[a-z]/.test(text) && /[A-Z]/.test(text),
    /\\d/.test(text),
    /[^a-z\\d]/i.test(text),
  ].filter(Boolean).length;
  return {
    points,
    tip: points < 2 ? 'too weak' : points < 4 ? 'better' : 'strong',
  };
}

// Step 2: write here`, solution: `function run(text) {
  const points = [
    text.length >= 10,
    /[a-z]/.test(text) && /[A-Z]/.test(text),
    /\\d/.test(text),
    /[^a-z\\d]/i.test(text),
  ].filter(Boolean).length;
  return {
    points,
    tip: points < 2 ? 'too weak' : points < 4 ? 'better' : 'strong',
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
show();`, test: `return jsx({"do":[["x","[see('#out dt'), see('#out dd')]"],["x","(() => { const i = document.querySelector('#in'); i.value = 'Tea&Cake2026'; i.dispatchEvent(new Event('input', { bubbles: true })); return see('#out dd'); })()"]]},["[[\\"points\\", \\"tip\\"], [\\"1\\", \\"too weak\\"]]","[\\"4\\", \\"strong\\"]"]);` } },
  ],
};
