export default {
  id: 'js-pj-text-1',
  title: { en: 'Text tools: writing', hi: 'Text tools: likhna' },
  blocks: [
    { h: { en: 'Word counter', hi: 'Word counter' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: give `{ words, signs, sentences }`: words are separated by spaces, sentences end with `.`, `!` or `?`.', hi: '**Step 1.** `run(text)` likho: `{ words, signs, sentences }` do: words spaces se alag, sentences `.`, `!` ya `?` par khatam.' }, html: `<style data-cs>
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
<div class="tool"><h2>Word counter</h2><textarea id="in" aria-label="Text">Tea is ready. Come in!</textarea><dl id="out"></dl></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return {
    words: (text.match(/\\S+/g) ?? []).length,
    signs: text.length,
    sentences: (text.match(/[.!?]+/g) ?? []).length,
  };
}`, test: `return jsx({"do":[["x","run('Tea is ready. Come in!')"],["x","run('One two')"]]},[["{ words: 5, signs: 22, sentences: 2 }","{ sentences: 2, signs: 22, words: 5 }"],["{ words: 2, signs: 7, sentences: 0 }","{ sentences: 0, signs: 7, words: 2 }"]]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, fill `#out` with one `<div><dt>name</dt><dd>value</dd></div>` for each field of the result (old ones go away).', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` mein result ke har field ka `<div><dt>name</dt><dd>value</dd></div>` (purane hatein).' }, html: `<style data-cs>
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
<div class="tool"><h2>Word counter</h2><textarea id="in" aria-label="Text">Tea is ready. Come in!</textarea><dl id="out"></dl></div>`, starter: `function run(text) {
  return {
    words: (text.match(/\\S+/g) ?? []).length,
    signs: text.length,
    sentences: (text.match(/[.!?]+/g) ?? []).length,
  };
}

// Step 2: write here`, solution: `function run(text) {
  return {
    words: (text.match(/\\S+/g) ?? []).length,
    signs: text.length,
    sentences: (text.match(/[.!?]+/g) ?? []).length,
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
show();`, test: `return jsx({"do":[["x","[see('#out dt'), see('#out dd')]"],["x","(() => { const i = document.querySelector('#in'); i.value = 'One two'; i.dispatchEvent(new Event('input', { bubbles: true })); return see('#out dd'); })()"]]},["[[\\"words\\", \\"signs\\", \\"sentences\\"], [\\"5\\", \\"22\\", \\"2\\"]]","[\\"2\\", \\"7\\", \\"0\\"]"]);` } },
    { h: { en: 'Big, small, title', hi: 'Bada, chhota, title' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: each word begins with a big letter, the rest small.', hi: '**Step 1.** `run(text)` likho: har word ka pehla letter bada, baaki chhota.' }, html: `<style data-cs>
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
<div class="tool"><h2>Big, small, title</h2><textarea id="in" aria-label="Text">good morning india</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text.toLowerCase().replace(/(^|\\s)\\S/g, (c) => c.toUpperCase());
}`, test: `return jsx({"do":[["x","run('good morning india')"],["x","run('NEW delhi')"]]},["\\"Good Morning India\\"","\\"New Delhi\\""]);` } },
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
<div class="tool"><h2>Big, small, title</h2><textarea id="in" aria-label="Text">good morning india</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text.toLowerCase().replace(/(^|\\s)\\S/g, (c) => c.toUpperCase());
}

// Step 2: write here`, solution: `function run(text) {
  return text.toLowerCase().replace(/(^|\\s)\\S/g, (c) => c.toUpperCase());
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'NEW delhi'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"Good Morning India\\"","\\"New Delhi\\""]);` } },
    { h: { en: 'Address for a page (slug)', hi: 'Page ka address (slug)' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: small letters, `&` becomes `and`, everything else that is no letter or digit becomes one hyphen, none at the edges.', hi: '**Step 1.** `run(text)` likho: chhote letters, `&` se `and`, letter ya digit ke alawa sab ek hyphen, kinare par nahi.' }, html: `<style data-cs>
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
<div class="tool"><h2>Address for a page (slug)</h2><textarea id="in" aria-label="Text">10 Best Tea &amp; Coffee Tips!</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text
    .toLowerCase()
    .replaceAll('&', 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}`, test: `return jsx({"do":[["x","run('10 Best Tea & Coffee Tips!')"],["x","run('Hello   World?')"]]},["\\"10-best-tea-and-coffee-tips\\"","\\"hello-world\\""]);` } },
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
<div class="tool"><h2>Address for a page (slug)</h2><textarea id="in" aria-label="Text">10 Best Tea &amp; Coffee Tips!</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text
    .toLowerCase()
    .replaceAll('&', 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// Step 2: write here`, solution: `function run(text) {
  return text
    .toLowerCase()
    .replaceAll('&', 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'Hello   World?'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"10-best-tea-and-coffee-tips\\"","\\"hello-world\\""]);` } },
    { h: { en: 'Line sorter', hi: 'Line sorter' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: sort the lines alphabetically, without empty and repeated ones.', hi: '**Step 1.** `run(text)` likho: lines alphabetically sort, khaali aur repeat nahi.' }, html: `<style data-cs>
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
<div class="tool"><h2>Line sorter</h2><textarea id="in" aria-label="Text">mango
apple

mango
kiwi</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return [...new Set(text.split('\\n').filter((l) => l.trim()))]
    .sort()
    .join('\\n');
}`, test: `return jsx({"do":[["x","run('mango\\\\napple\\\\n\\\\nmango\\\\nkiwi')"],["x","run('b\\\\na\\\\nb')"]]},["\\"apple\\\\nkiwi\\\\nmango\\"","\\"a\\\\nb\\""]);` } },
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
<div class="tool"><h2>Line sorter</h2><textarea id="in" aria-label="Text">mango
apple

mango
kiwi</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return [...new Set(text.split('\\n').filter((l) => l.trim()))]
    .sort()
    .join('\\n');
}

// Step 2: write here`, solution: `function run(text) {
  return [...new Set(text.split('\\n').filter((l) => l.trim()))]
    .sort()
    .join('\\n');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'b\\\\na\\\\nb'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"apple\\\\nkiwi\\\\nmango\\"","\\"a\\\\nb\\""]);` } },
    { h: { en: 'Numbered lines', hi: 'Number wali lines' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: put `1. `, `2. ` … in front of each line.', hi: '**Step 1.** `run(text)` likho: har line ke aage `1. `, `2. ` ….' }, html: `<style data-cs>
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
<div class="tool"><h2>Numbered lines</h2><textarea id="in" aria-label="Text">first
second
third</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text
    .split('\\n')
    .map((l, i) => \`\${i + 1}. \${l}\`)
    .join('\\n');
}`, test: `return jsx({"do":[["x","run('first\\\\nsecond\\\\nthird')"],["x","run('a\\\\nb')"]]},["\\"1. first\\\\n2. second\\\\n3. third\\"","\\"1. a\\\\n2. b\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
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
<div class="tool"><h2>Numbered lines</h2><textarea id="in" aria-label="Text">first
second
third</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text
    .split('\\n')
    .map((l, i) => \`\${i + 1}. \${l}\`)
    .join('\\n');
}

// Step 2: write here`, solution: `function run(text) {
  return text
    .split('\\n')
    .map((l, i) => \`\${i + 1}. \${l}\`)
    .join('\\n');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a\\\\nb'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"1. first\\\\n2. second\\\\n3. third\\"","\\"1. a\\\\n2. b\\""]);` } },
    { h: { en: 'Space cleaner', hi: 'Space cleaner' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: several spaces become one, no spaces at the edges of lines, more than one empty line becomes one.', hi: '**Step 1.** `run(text)` likho: kai spaces ek, lines ke kinare spaces nahi, ek se zyada khaali line ek.' }, html: `<style data-cs>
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
<div class="tool"><h2>Space cleaner</h2><textarea id="in" aria-label="Text">  too   many    spaces  



here  </textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text
    .split('\\n')
    .map((l) => l.trim().replace(/ +/g, ' '))
    .join('\\n')
    .replace(/\\n{3,}/g, '\\n\\n')
    .trim();
}`, test: `return jsx({"do":[["x","run('  too   many    spaces  \\\\n\\\\n\\\\n\\\\nhere  ')"],["x","run('a  b \\\\n c')"]]},["\\"too many spaces\\\\n\\\\nhere\\"","\\"a b\\\\nc\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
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
<div class="tool"><h2>Space cleaner</h2><textarea id="in" aria-label="Text">  too   many    spaces  



here  </textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text
    .split('\\n')
    .map((l) => l.trim().replace(/ +/g, ' '))
    .join('\\n')
    .replace(/\\n{3,}/g, '\\n\\n')
    .trim();
}

// Step 2: write here`, solution: `function run(text) {
  return text
    .split('\\n')
    .map((l) => l.trim().replace(/ +/g, ' '))
    .join('\\n')
    .replace(/\\n{3,}/g, '\\n\\n')
    .trim();
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a  b \\\\n c'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"too many spaces\\\\n\\\\nhere\\"","\\"a b\\\\nc\\""]);` } },
    { h: { en: 'Letter statistics', hi: 'Letter statistics' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: count the letters (small, no spaces), the most frequent first; with equal numbers alphabetically; at most 5.', hi: '**Step 1.** `run(text)` likho: letters gino (chhote, spaces nahi), zyada wala pehle; barabar ho toh alphabetically; zyada se zyada 5.' }, html: `<style data-cs>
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
<div class="tool"><h2>Letter statistics</h2><textarea id="in" aria-label="Text">banana bread</textarea><dl id="out"></dl></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const n = {};
  for (const c of text.toLowerCase().match(/[a-z]/g) ?? [])
    n[c] = (n[c] ?? 0) + 1;
  return Object.fromEntries(
    Object.entries(n)
      .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
      .slice(0, 5),
  );
}`, test: `return jsx({"do":[["x","run('banana bread')"],["x","run('mississippi')"]]},[["{ a: 4, b: 2, n: 2, d: 1, e: 1 }","{ a: 4, b: 2, d: 1, e: 1, n: 2 }"],["{ i: 4, s: 4, p: 2, m: 1 }","{ i: 4, m: 1, p: 2, s: 4 }"]]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, fill `#out` with one `<div><dt>name</dt><dd>value</dd></div>` for each field of the result (old ones go away).', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` mein result ke har field ka `<div><dt>name</dt><dd>value</dd></div>` (purane hatein).' }, html: `<style data-cs>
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
<div class="tool"><h2>Letter statistics</h2><textarea id="in" aria-label="Text">banana bread</textarea><dl id="out"></dl></div>`, starter: `function run(text) {
  const n = {};
  for (const c of text.toLowerCase().match(/[a-z]/g) ?? [])
    n[c] = (n[c] ?? 0) + 1;
  return Object.fromEntries(
    Object.entries(n)
      .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
      .slice(0, 5),
  );
}

// Step 2: write here`, solution: `function run(text) {
  const n = {};
  for (const c of text.toLowerCase().match(/[a-z]/g) ?? [])
    n[c] = (n[c] ?? 0) + 1;
  return Object.fromEntries(
    Object.entries(n)
      .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
      .slice(0, 5),
  );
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
show();`, test: `return jsx({"do":[["x","[see('#out dt'), see('#out dd')]"],["x","(() => { const i = document.querySelector('#in'); i.value = 'mississippi'; i.dispatchEvent(new Event('input', { bubbles: true })); return see('#out dd'); })()"]]},["[[\\"a\\", \\"b\\", \\"n\\", \\"d\\", \\"e\\"], [\\"4\\", \\"2\\", \\"2\\", \\"1\\", \\"1\\"]]","[\\"4\\", \\"4\\", \\"2\\", \\"1\\"]"]);` } },
    { h: { en: 'Backwards writer', hi: 'Ulta likhne wala' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: turn the letters of each word round, the words stay in place.', hi: '**Step 1.** `run(text)` likho: har word ke letters ulte, words apni jagah.' }, html: `<style data-cs>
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
<div class="tool"><h2>Backwards writer</h2><textarea id="in" aria-label="Text">stressed desserts</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text
    .split(' ')
    .map((w) => [...w].reverse().join(''))
    .join(' ');
}`, test: `return jsx({"do":[["x","run('stressed desserts')"],["x","run('abc de')"]]},["\\"desserts stressed\\"","\\"cba ed\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Now the page: at the start and with each `input` in `#in`, `#out` shows the result as plain text.', hi: '**Step 2.** Ab page: shuru mein aur `#in` ke har `input` par `#out` result plain text mein dikhaye.' }, html: `<style data-cs>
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
<div class="tool"><h2>Backwards writer</h2><textarea id="in" aria-label="Text">stressed desserts</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text
    .split(' ')
    .map((w) => [...w].reverse().join(''))
    .join(' ');
}

// Step 2: write here`, solution: `function run(text) {
  return text
    .split(' ')
    .map((w) => [...w].reverse().join(''))
    .join(' ');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'abc de'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"desserts stressed\\"","\\"cba ed\\""]);` } },
    { h: { en: 'Caesar cipher', hi: 'Caesar cipher' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: shift each letter by 3 (after z comes a), big stays big, everything else as it is.', hi: '**Step 1.** `run(text)` likho: har letter 3 aage (z ke baad a), bada bada rahe, baaki waisa.' }, html: `<style data-cs>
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
<div class="tool"><h2>Caesar cipher</h2><textarea id="in" aria-label="Text">Meet me at 5</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text.replace(/[a-z]/gi, (c) => {
    const b = c < 'a' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - b + 3) % 26) + b);
  });
}`, test: `return jsx({"do":[["x","run('Meet me at 5')"],["x","run('xyz XYZ')"]]},["\\"Phhw ph dw 5\\"","\\"abc ABC\\""]);` } },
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
<div class="tool"><h2>Caesar cipher</h2><textarea id="in" aria-label="Text">Meet me at 5</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text.replace(/[a-z]/gi, (c) => {
    const b = c < 'a' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - b + 3) % 26) + b);
  });
}

// Step 2: write here`, solution: `function run(text) {
  return text.replace(/[a-z]/gi, (c) => {
    const b = c < 'a' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - b + 3) % 26) + b);
  });
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'xyz XYZ'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"Phhw ph dw 5\\"","\\"abc ABC\\""]);` } },
  ],
};
