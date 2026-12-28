export default {
  id: 'js-pj-text-3',
  title: { en: 'Text tools: checking', hi: 'Text tools: jaanch' },
  blocks: [
    { h: { en: 'Bad word filter', hi: 'Bad word filter' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: replace each word of the list `silly`, `stupid` (any case) by as many stars.', hi: '**Step 1.** `run(text)` likho: `silly`, `stupid` (koi bhi case) ki jagah utne hi stars.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Bad word filter</h2><textarea id="in" aria-label="Text">You silly silly goose</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text.replace(/\\b(silly|stupid)\\b/gi, (w) => '*'.repeat(w.length));
}`, test: `return jsx({"do":[["x","run('You silly silly goose')"],["x","run('STUPID idea')"]]},["\\"You ***** ***** goose\\"","\\"****** idea\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Bad word filter</h2><textarea id="in" aria-label="Text">You silly silly goose</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text.replace(/\\b(silly|stupid)\\b/gi, (w) => '*'.repeat(w.length));
}

// Step 2: write here`, solution: `function run(text) {
  return text.replace(/\\b(silly|stupid)\\b/gi, (w) => '*'.repeat(w.length));
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'STUPID idea'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"You ***** ***** goose\\"","\\"****** idea\\""]);` } },
    { h: { en: 'Palindrome tester', hi: 'Palindrome tester' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: `{ palindrome, cleaned }`: only letters, small; `palindrome` is `yes` or `no`.', hi: '**Step 1.** `run(text)` likho: `{ palindrome, cleaned }`: sirf letters, chhote; `palindrome` `yes` ya `no`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Palindrome tester</h2><textarea id="in" aria-label="Text">Never odd or even</textarea><dl id="out"></dl></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z]/g, '');
  return {
    palindrome: cleaned === [...cleaned].reverse().join('') ? 'yes' : 'no',
    cleaned,
  };
}`, test: `return jsx({"do":[["x","run('Never odd or even')"],["x","run('tea')"]]},[["{ palindrome: \\"yes\\", cleaned: \\"neveroddoreven\\" }","{ cleaned: \\"neveroddoreven\\", palindrome: \\"yes\\" }"],["{ palindrome: \\"no\\", cleaned: \\"tea\\" }","{ cleaned: \\"tea\\", palindrome: \\"no\\" }"]]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, fill `#out` with one `<div><dt>name</dt><dd>value</dd></div>` for each field of the result (old ones go away).', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` mein result ke har field ka `<div><dt>name</dt><dd>value</dd></div>` (purane hatein).' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; padding: 20px; border-radius: 20px; background: var(--card); } .tool h2 { margin: 0 0 12px; font-size: 21px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 100px; padding: 12px 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); resize: vertical; }
  #out { margin: 12px 0 0; padding: 12px 14px; min-height: 40px; border-left: 5px solid var(--accent); background: var(--bg); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; gap: 0; margin: 12px 0 0; } dl div { display: flex; justify-content: space-between; gap: 14px; padding: 9px 2px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } dt { color: var(--soft); } dd { margin: 0; font-weight: 700; color: var(--accent); }
}
</style>
<div class="tool"><h2>Palindrome tester</h2><textarea id="in" aria-label="Text">Never odd or even</textarea><dl id="out"></dl></div>`, starter: `function run(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z]/g, '');
  return {
    palindrome: cleaned === [...cleaned].reverse().join('') ? 'yes' : 'no',
    cleaned,
  };
}

// Step 2: write here`, solution: `function run(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z]/g, '');
  return {
    palindrome: cleaned === [...cleaned].reverse().join('') ? 'yes' : 'no',
    cleaned,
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
show();`, test: `return jsx({"do":[["x","[see('#out dt'), see('#out dd')]"],["x","(() => { const i = document.querySelector('#in'); i.value = 'tea'; i.dispatchEvent(new Event('input', { bubbles: true })); return see('#out dd'); })()"]]},["[[\\"palindrome\\", \\"cleaned\\"], [\\"yes\\", \\"neveroddoreven\\"]]","[\\"no\\", \\"tea\\"]"]);` } },
    { h: { en: 'Markdown to HTML', hi: 'Markdown se HTML' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: `# x` becomes `<h1>x</h1>`, other lines `<p>…</p>`, `**b**` `<b>`, `*i*` `<i>`.', hi: '**Step 1.** `run(text)` likho: `# x` se `<h1>x</h1>`, baaki lines `<p>…</p>`, `**b**` `<b>`, `*i*` `<i>`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Markdown to HTML</h2><textarea id="in" aria-label="Text"># Hello
This is **bold** and *soft*.</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text
    .split('\\n')
    .map((l) =>
      l.startsWith('# ') ? \`<h1>\${l.slice(2)}</h1>\` : \`<p>\${l}</p>\`,
    )
    .join('\\n')
    .replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')
    .replace(/\\*(.+?)\\*/g, '<i>$1</i>');
}`, test: `return jsx({"do":[["x","run('# Hello\\\\nThis is **bold** and *soft*.')"],["x","run('a *b* **c**')"]]},["\\"<h1>Hello</h1>\\\\n<p>This is <b>bold</b> and <i>soft</i>.</p>\\"","\\"<p>a <i>b</i> <b>c</b></p>\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tool { max-width: 420px; margin: auto; } .tool h2 { margin: 0 0 12px; font-size: 24px; }
  textarea { box-sizing: border-box; width: 100%; min-height: 110px; padding: 14px; border: 1px solid var(--line); border-radius: 16px 16px 0 0; background: var(--card); resize: vertical; }
  #out { margin: 0; padding: 14px; min-height: 40px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 0; padding: 14px; border-radius: 0 0 16px 16px; background: var(--accent); color: var(--on); } dl div { overflow-wrap: anywhere; } dt { font-size: 13px; opacity: .85; } dd { margin: 0; font-size: 22px; font-weight: 700; }
}
</style>
<div class="tool"><h2>Markdown to HTML</h2><textarea id="in" aria-label="Text"># Hello
This is **bold** and *soft*.</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text
    .split('\\n')
    .map((l) =>
      l.startsWith('# ') ? \`<h1>\${l.slice(2)}</h1>\` : \`<p>\${l}</p>\`,
    )
    .join('\\n')
    .replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')
    .replace(/\\*(.+?)\\*/g, '<i>$1</i>');
}

// Step 2: write here`, solution: `function run(text) {
  return text
    .split('\\n')
    .map((l) =>
      l.startsWith('# ') ? \`<h1>\${l.slice(2)}</h1>\` : \`<p>\${l}</p>\`,
    )
    .join('\\n')
    .replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')
    .replace(/\\*(.+?)\\*/g, '<i>$1</i>');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a *b* **c**'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"<h1>Hello</h1>\\\\n<p>This is <b>bold</b> and <i>soft</i>.</p>\\"","\\"<p>a <i>b</i> <b>c</b></p>\\""]);` } },
    { h: { en: 'HTML cleaner', hi: 'HTML cleaner' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: take away all tags.', hi: '**Step 1.** `run(text)` likho: saare tags hatao.' }, html: `<style data-cs>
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
<div class="tool"><h2>HTML cleaner</h2><textarea id="in" aria-label="Text">&lt;p>Hello &lt;b>India&lt;/b>&lt;/p></textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text.replace(/<[^>]*>/g, '');
}`, test: `return jsx({"do":[["x","run('<p>Hello <b>India</b></p>')"],["x","run('a<br>b')"]]},["\\"Hello India\\"","\\"ab\\""]);` } },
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
<div class="tool"><h2>HTML cleaner</h2><textarea id="in" aria-label="Text">&lt;p>Hello &lt;b>India&lt;/b>&lt;/p></textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text.replace(/<[^>]*>/g, '');
}

// Step 2: write here`, solution: `function run(text) {
  return text.replace(/<[^>]*>/g, '');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a<br>b'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"Hello India\\"","\\"ab\\""]);` } },
    { h: { en: 'HTML for safe showing', hi: 'Safe HTML' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: `&`, `<`, `>` as `&amp;`, `&lt;`, `&gt;`.', hi: '**Step 1.** `run(text)` likho: `&`, `<`, `>` ko `&amp;`, `&lt;`, `&gt;`.' }, html: `<style data-cs>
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
<div class="tool"><h2>HTML for safe showing</h2><textarea id="in" aria-label="Text">if (a &lt; b &amp;&amp; c > d)</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text.replace(
    /[&<>]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c],
  );
}`, test: `return jsx({"do":[["x","run('if (a < b && c > d)')"],["x","run('<b>')"]]},["\\"if (a &lt; b &amp;&amp; c &gt; d)\\"","\\"&lt;b&gt;\\""]);` } },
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
<div class="tool"><h2>HTML for safe showing</h2><textarea id="in" aria-label="Text">if (a &lt; b &amp;&amp; c > d)</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text.replace(
    /[&<>]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c],
  );
}

// Step 2: write here`, solution: `function run(text) {
  return text.replace(
    /[&<>]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c],
  );
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = '<b>'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"if (a &lt; b &amp;&amp; c &gt; d)\\"","\\"&lt;b&gt;\\""]);` } },
    { h: { en: 'Base64 tool', hi: 'Base64 tool' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: the text as Base64 (`btoa`).', hi: '**Step 1.** `run(text)` likho: text Base64 mein (`btoa`).' }, html: `<style data-cs>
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
<div class="tool"><h2>Base64 tool</h2><textarea id="in" aria-label="Text">Hello India</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return btoa(text);
}`, test: `return jsx({"do":[["x","run('Hello India')"],["x","run('tea')"]]},["\\"SGVsbG8gSW5kaWE=\\"","\\"dGVh\\""]);` } },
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
<div class="tool"><h2>Base64 tool</h2><textarea id="in" aria-label="Text">Hello India</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return btoa(text);
}

// Step 2: write here`, solution: `function run(text) {
  return btoa(text);
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'tea'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"SGVsbG8gSW5kaWE=\\"","\\"dGVh\\""]);` } },
    { h: { en: 'Text to variable name', hi: 'Text se variable naam' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: camelCase: `totalPriceOfOrder`.', hi: '**Step 1.** `run(text)` likho: camelCase: `totalPriceOfOrder`.' }, html: `<style data-cs>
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
<div class="tool"><h2>Text to variable name</h2><textarea id="in" aria-label="Text">total price of order</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/\\s+(\\w)/g, (_, c) => c.toUpperCase());
}`, test: `return jsx({"do":[["x","run('total price of order')"],["x","run('Hello World')"]]},["\\"totalPriceOfOrder\\"","\\"helloWorld\\""]);` } },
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
<div class="tool"><h2>Text to variable name</h2><textarea id="in" aria-label="Text">total price of order</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/\\s+(\\w)/g, (_, c) => c.toUpperCase());
}

// Step 2: write here`, solution: `function run(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/\\s+(\\w)/g, (_, c) => c.toUpperCase());
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'Hello World'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"totalPriceOfOrder\\"","\\"helloWorld\\""]);` } },
    { h: { en: 'Comma list', hi: 'Comma list' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: lines become `"tea", "milk", "sugar"`.', hi: '**Step 1.** `run(text)` likho: lines se `"tea", "milk", "sugar"`.' }, html: `<style data-cs>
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
<div class="tool"><h2>Comma list</h2><textarea id="in" aria-label="Text">tea
milk
sugar</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text
    .split('\\n')
    .filter(Boolean)
    .map((l) => \`"\${l}"\`)
    .join(', ');
}`, test: `return jsx({"do":[["x","run('tea\\\\nmilk\\\\nsugar')"],["x","run('a\\\\n\\\\nb')"]]},["\\"\\\\\\"tea\\\\\\", \\\\\\"milk\\\\\\", \\\\\\"sugar\\\\\\"\\"","\\"\\\\\\"a\\\\\\", \\\\\\"b\\\\\\"\\""]);` } },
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
<div class="tool"><h2>Comma list</h2><textarea id="in" aria-label="Text">tea
milk
sugar</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text
    .split('\\n')
    .filter(Boolean)
    .map((l) => \`"\${l}"\`)
    .join(', ');
}

// Step 2: write here`, solution: `function run(text) {
  return text
    .split('\\n')
    .filter(Boolean)
    .map((l) => \`"\${l}"\`)
    .join(', ');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a\\\\n\\\\nb'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"\\\\\\"tea\\\\\\", \\\\\\"milk\\\\\\", \\\\\\"sugar\\\\\\"\\"","\\"\\\\\\"a\\\\\\", \\\\\\"b\\\\\\"\\""]);` } },
    { h: { en: 'Add up a list', hi: 'List ka jod' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: the last number of each line: `{ lines, sum, biggest }`.', hi: '**Step 1.** `run(text)` likho: har line ka aakhri number: `{ lines, sum, biggest }`.' }, html: `<style data-cs>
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
<div class="tool"><h2>Add up a list</h2><textarea id="in" aria-label="Text">tea 20
cake 45.5
milk 30</textarea><dl id="out"></dl></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const n = text
    .split('\\n')
    .map((l) => Number(l.match(/-?\\d+(\\.\\d+)?(?=\\D*$)/)?.[0]))
    .filter((x) => !Number.isNaN(x));
  return {
    lines: n.length,
    sum: n.reduce((a, b) => a + b, 0),
    biggest: Math.max(...n),
  };
}`, test: `return jsx({"do":[["x","run('tea 20\\\\ncake 45.5\\\\nmilk 30')"],["x","run('a 1\\\\nb 2')"]]},[["{ lines: 3, sum: 95.5, biggest: 45.5 }","{ biggest: 45.5, lines: 3, sum: 95.5 }"],["{ lines: 2, sum: 3, biggest: 2 }","{ biggest: 2, lines: 2, sum: 3 }"]]);` } },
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
<div class="tool"><h2>Add up a list</h2><textarea id="in" aria-label="Text">tea 20
cake 45.5
milk 30</textarea><dl id="out"></dl></div>`, starter: `function run(text) {
  const n = text
    .split('\\n')
    .map((l) => Number(l.match(/-?\\d+(\\.\\d+)?(?=\\D*$)/)?.[0]))
    .filter((x) => !Number.isNaN(x));
  return {
    lines: n.length,
    sum: n.reduce((a, b) => a + b, 0),
    biggest: Math.max(...n),
  };
}

// Step 2: write here`, solution: `function run(text) {
  const n = text
    .split('\\n')
    .map((l) => Number(l.match(/-?\\d+(\\.\\d+)?(?=\\D*$)/)?.[0]))
    .filter((x) => !Number.isNaN(x));
  return {
    lines: n.length,
    sum: n.reduce((a, b) => a + b, 0),
    biggest: Math.max(...n),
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
show();`, test: `return jsx({"do":[["x","[see('#out dt'), see('#out dd')]"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a 1\\\\nb 2'; i.dispatchEvent(new Event('input', { bubbles: true })); return see('#out dd'); })()"]]},["[[\\"lines\\", \\"sum\\", \\"biggest\\"], [\\"3\\", \\"95.5\\", \\"45.5\\"]]","[\\"2\\", \\"3\\", \\"2\\"]"]);` } },
  ],
};
