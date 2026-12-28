export default {
  id: 'js-pj-text-4',
  title: { en: 'Text tools: cutting and finding', hi: 'Text tools: kaatna aur dhoondhna' },
  blocks: [
    { h: { en: 'Tweet splitter', hi: 'Lambe message ke tukde' } },
    { result: 1 },
    { exercise: { task: { en: `**Step 1.** Write \`run(text)\`: parts of at most 25 signs without cutting words, one per line, each beginning with \`1/ \`, \`2/ \` … (these signs don't count).`, hi: '**Step 1.** `run(text)` likho: zyada se zyada 25 signs ke hisse, word kaate bina, har line mein ek, `1/ `, `2/ ` … se shuru (ye nahi ginte).' }, html: `<style data-cs>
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
<div class="tool"><h2>Tweet splitter</h2><textarea id="in" aria-label="Text">This is a rather long message that has to be cut into parts</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const parts = [''];
  for (const w of text.split(' ')) {
    const last = parts.at(-1);
    if (last && last.length + 1 + w.length > 25) parts.push(w);
    else parts[parts.length - 1] = last ? \`\${last} \${w}\` : w;
  }
  return parts.map((p, i) => \`\${i + 1}/ \${p}\`).join('\\n');
}`, test: `return jsx({"do":[["x","run('This is a rather long message that has to be cut into parts')"],["x","run('short one')"]]},["\\"1/ This is a rather long\\\\n2/ message that has to be\\\\n3/ cut into parts\\"","\\"1/ short one\\""]);` } },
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
<div class="tool"><h2>Tweet splitter</h2><textarea id="in" aria-label="Text">This is a rather long message that has to be cut into parts</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  const parts = [''];
  for (const w of text.split(' ')) {
    const last = parts.at(-1);
    if (last && last.length + 1 + w.length > 25) parts.push(w);
    else parts[parts.length - 1] = last ? \`\${last} \${w}\` : w;
  }
  return parts.map((p, i) => \`\${i + 1}/ \${p}\`).join('\\n');
}

// Step 2: write here`, solution: `function run(text) {
  const parts = [''];
  for (const w of text.split(' ')) {
    const last = parts.at(-1);
    if (last && last.length + 1 + w.length > 25) parts.push(w);
    else parts[parts.length - 1] = last ? \`\${last} \${w}\` : w;
  }
  return parts.map((p, i) => \`\${i + 1}/ \${p}\`).join('\\n');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'short one'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"1/ This is a rather long\\\\n2/ message that has to be\\\\n3/ cut into parts\\"","\\"1/ short one\\""]);` } },
    { h: { en: 'Acronym maker', hi: 'Short form maker' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: the first letters of all words that begin big, with points: `I.I.T.`.', hi: '**Step 1.** `run(text)` likho: bade letter se shuru words ke pehle letters, points ke saath: `I.I.T.`.' }, html: `<style data-cs>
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
<div class="tool"><h2>Acronym maker</h2><textarea id="in" aria-label="Text">Indian Institute of Technology</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return (text.match(/\\b[A-Z]/g) ?? []).map((c) => \`\${c}.\`).join('');
}`, test: `return jsx({"do":[["x","run('Indian Institute of Technology')"],["x","run('World Health Organization')"]]},["\\"I.I.T.\\"","\\"W.H.O.\\""]);` } },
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
<div class="tool"><h2>Acronym maker</h2><textarea id="in" aria-label="Text">Indian Institute of Technology</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return (text.match(/\\b[A-Z]/g) ?? []).map((c) => \`\${c}.\`).join('');
}

// Step 2: write here`, solution: `function run(text) {
  return (text.match(/\\b[A-Z]/g) ?? []).map((c) => \`\${c}.\`).join('');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'World Health Organization'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"I.I.T.\\"","\\"W.H.O.\\""]);` } },
    { h: { en: 'Telephone keypad', hi: 'Phone keypad' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: letters as keypad digits: abc 2, def 3, ghi 4, jkl 5, mno 6, pqrs 7, tuv 8, wxyz 9; spaces as 0.', hi: '**Step 1.** `run(text)` likho: letters keypad digits mein: abc 2, def 3, ghi 4, jkl 5, mno 6, pqrs 7, tuv 8, wxyz 9; space 0.' }, html: `<style data-cs>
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
<div class="tool"><h2>Telephone keypad</h2><textarea id="in" aria-label="Text">call me</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const keys = ['abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];
  return [...text.toLowerCase()]
    .map((c) =>
      c === ' ' ? '0' : keys.findIndex((k) => k.includes(c)) + 2,
    )
    .join('');
}`, test: `return jsx({"do":[["x","run('call me')"],["x","run('tea')"]]},["\\"2255063\\"","\\"832\\""]);` } },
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
<div class="tool"><h2>Telephone keypad</h2><textarea id="in" aria-label="Text">call me</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  const keys = ['abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];
  return [...text.toLowerCase()]
    .map((c) =>
      c === ' ' ? '0' : keys.findIndex((k) => k.includes(c)) + 2,
    )
    .join('');
}

// Step 2: write here`, solution: `function run(text) {
  const keys = ['abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz'];
  return [...text.toLowerCase()]
    .map((c) =>
      c === ' ' ? '0' : keys.findIndex((k) => k.includes(c)) + 2,
    )
    .join('');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'tea'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"2255063\\"","\\"832\\""]);` } },
    { h: { en: 'Diff in two halves', hi: 'Do hisson ka fark' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: above and below `---` stand two lists: missing lines with `- `, new ones with `+ `.', hi: '**Step 1.** `run(text)` likho: `---` ke upar aur neeche do lists: gayab lines `- `, nayi `+ `.' }, html: `<style data-cs>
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
<div class="tool"><h2>Diff in two halves</h2><textarea id="in" aria-label="Text">tea
milk
---
tea
rice</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const [a, b] = text.split('\\n---\\n').map((t) => t.split('\\n'));
  return [
    ...a.filter((l) => !b.includes(l)).map((l) => \`- \${l}\`),
    ...b.filter((l) => !a.includes(l)).map((l) => \`+ \${l}\`),
  ].join('\\n');
}`, test: `return jsx({"do":[["x","run('tea\\\\nmilk\\\\n---\\\\ntea\\\\nrice')"],["x","run('a\\\\n---\\\\na\\\\nb')"]]},["\\"- milk\\\\n+ rice\\"","\\"+ b\\""]);` } },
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
<div class="tool"><h2>Diff in two halves</h2><textarea id="in" aria-label="Text">tea
milk
---
tea
rice</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  const [a, b] = text.split('\\n---\\n').map((t) => t.split('\\n'));
  return [
    ...a.filter((l) => !b.includes(l)).map((l) => \`- \${l}\`),
    ...b.filter((l) => !a.includes(l)).map((l) => \`+ \${l}\`),
  ].join('\\n');
}

// Step 2: write here`, solution: `function run(text) {
  const [a, b] = text.split('\\n---\\n').map((t) => t.split('\\n'));
  return [
    ...a.filter((l) => !b.includes(l)).map((l) => \`- \${l}\`),
    ...b.filter((l) => !a.includes(l)).map((l) => \`+ \${l}\`),
  ].join('\\n');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'a\\\\n---\\\\na\\\\nb'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"- milk\\\\n+ rice\\"","\\"+ b\\""]);` } },
    { h: { en: 'Rhyme finder', hi: 'Rhyme finder' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: groups of words with the same last two letters, one group per line in the form `day, play`, only groups with at least two.', hi: '**Step 1.** `run(text)` likho: same aakhri do letters wale words ke groups, har line mein `day, play`, kam se kam do wale.' }, html: `<style data-cs>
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
<div class="tool"><h2>Rhyme finder</h2><textarea id="in" aria-label="Text">day play tea way sea</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const g = {};
  for (const w of text.split(' ')) (g[w.slice(-2)] ??= []).push(w);
  return Object.values(g)
    .filter((l) => l.length > 1)
    .map((l) => l.join(', '))
    .join('\\n');
}`, test: `return jsx({"do":[["x","run('day play tea way sea')"],["x","run('cat hat dog')"]]},["\\"day, play, way\\\\ntea, sea\\"","\\"cat, hat\\""]);` } },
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
<div class="tool"><h2>Rhyme finder</h2><textarea id="in" aria-label="Text">day play tea way sea</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  const g = {};
  for (const w of text.split(' ')) (g[w.slice(-2)] ??= []).push(w);
  return Object.values(g)
    .filter((l) => l.length > 1)
    .map((l) => l.join(', '))
    .join('\\n');
}

// Step 2: write here`, solution: `function run(text) {
  const g = {};
  for (const w of text.split(' ')) (g[w.slice(-2)] ??= []).push(w);
  return Object.values(g)
    .filter((l) => l.length > 1)
    .map((l) => l.join(', '))
    .join('\\n');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'cat hat dog'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"day, play, way\\\\ntea, sea\\"","\\"cat, hat\\""]);` } },
    { h: { en: 'Number words', hi: 'Numbers se words' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: the digits 0 to 9 standing alone as words.', hi: '**Step 1.** `run(text)` likho: akele 0 se 9 digits words mein.' }, html: `<style data-cs>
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
<div class="tool"><h2>Number words</h2><textarea id="in" aria-label="Text">I have 3 cats and 7 dogs</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const w = 'zero one two three four five six seven eight nine'.split(' ');
  return text.replace(/\\b\\d\\b/g, (d) => w[d]);
}`, test: `return jsx({"do":[["x","run('I have 3 cats and 7 dogs')"],["x","run('1 and 10')"]]},["\\"I have three cats and seven dogs\\"","\\"one and 10\\""]);` } },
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
<div class="tool"><h2>Number words</h2><textarea id="in" aria-label="Text">I have 3 cats and 7 dogs</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  const w = 'zero one two three four five six seven eight nine'.split(' ');
  return text.replace(/\\b\\d\\b/g, (d) => w[d]);
}

// Step 2: write here`, solution: `function run(text) {
  const w = 'zero one two three four five six seven eight nine'.split(' ');
  return text.replace(/\\b\\d\\b/g, (d) => w[d]);
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = '1 and 10'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"I have three cats and seven dogs\\"","\\"one and 10\\""]);` } },
    { h: { en: 'Hashtag maker', hi: 'Hashtag maker' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: words with more than 3 letters as hashtags: `#sunset #beach`.', hi: '**Step 1.** `run(text)` likho: 3 se zyada letters wale words hashtags mein: `#sunset #beach`.' }, html: `<style data-cs>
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
<div class="tool"><h2>Hashtag maker</h2><textarea id="in" aria-label="Text">sunset at the goa beach</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return text
    .toLowerCase()
    .split(/\\W+/)
    .filter((w) => w.length > 3)
    .map((w) => \`#\${w}\`)
    .join(' ');
}`, test: `return jsx({"do":[["x","run('sunset at the goa beach')"],["x","run('Tea time now')"]]},["\\"#sunset #beach\\"","\\"#time\\""]);` } },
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
<div class="tool"><h2>Hashtag maker</h2><textarea id="in" aria-label="Text">sunset at the goa beach</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return text
    .toLowerCase()
    .split(/\\W+/)
    .filter((w) => w.length > 3)
    .map((w) => \`#\${w}\`)
    .join(' ');
}

// Step 2: write here`, solution: `function run(text) {
  return text
    .toLowerCase()
    .split(/\\W+/)
    .filter((w) => w.length > 3)
    .map((w) => \`#\${w}\`)
    .join(' ');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'Tea time now'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"#sunset #beach\\"","\\"#time\\""]);` } },
    { h: { en: 'Date finder', hi: 'Date finder' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: all dates `DD-MM-YYYY` or with `/` as `YYYY-MM-DD`, one per line.', hi: '**Step 1.** `run(text)` likho: saari dates `DD-MM-YYYY` ya `/` wali `YYYY-MM-DD` mein, har line ek.' }, html: `<style data-cs>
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
<div class="tool"><h2>Date finder</h2><textarea id="in" aria-label="Text">from 01-02-2026 to 15/03/2026</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  return [...text.matchAll(/(\\d\\d)[-/](\\d\\d)[-/](\\d{4})/g)]
    .map(([, d, m, y]) => \`\${y}-\${m}-\${d}\`)
    .join('\\n');
}`, test: `return jsx({"do":[["x","run('from 01-02-2026 to 15/03/2026')"],["x","run('none')"]]},["\\"2026-02-01\\\\n2026-03-15\\"","\\"\\""]);` } },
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
<div class="tool"><h2>Date finder</h2><textarea id="in" aria-label="Text">from 01-02-2026 to 15/03/2026</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  return [...text.matchAll(/(\\d\\d)[-/](\\d\\d)[-/](\\d{4})/g)]
    .map(([, d, m, y]) => \`\${y}-\${m}-\${d}\`)
    .join('\\n');
}

// Step 2: write here`, solution: `function run(text) {
  return [...text.matchAll(/(\\d\\d)[-/](\\d\\d)[-/](\\d{4})/g)]
    .map(([, d, m, y]) => \`\${y}-\${m}-\${d}\`)
    .join('\\n');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'none'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"2026-02-01\\\\n2026-03-15\\"","\\"\\""]);` } },
    { h: { en: 'Emoji translator', hi: 'Emoji translator' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `run(text)`: `love` ❤️, `tea` 🍵, `rain` 🌧️, `sun` ☀️; other words stay.', hi: '**Step 1.** `run(text)` likho: `love` ❤️, `tea` 🍵, `rain` 🌧️, `sun` ☀️; baaki words waise.' }, html: `<style data-cs>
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
<div class="tool"><h2>Emoji translator</h2><textarea id="in" aria-label="Text">I love tea and rain</textarea><pre id="out"></pre></div>`, starter: '// Step 1: write here', solution: `function run(text) {
  const e = { love: '❤️', tea: '🍵', rain: '🌧️', sun: '☀️' };
  return text
    .split(' ')
    .map((w) => e[w.toLowerCase()] ?? w)
    .join(' ');
}`, test: `return jsx({"do":[["x","run('I love tea and rain')"],["x","run('sun sun moon')"]]},["\\"I ❤️ 🍵 and 🌧️\\"","\\"☀️ ☀️ moon\\""]);` } },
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
<div class="tool"><h2>Emoji translator</h2><textarea id="in" aria-label="Text">I love tea and rain</textarea><pre id="out"></pre></div>`, starter: `function run(text) {
  const e = { love: '❤️', tea: '🍵', rain: '🌧️', sun: '☀️' };
  return text
    .split(' ')
    .map((w) => e[w.toLowerCase()] ?? w)
    .join(' ');
}

// Step 2: write here`, solution: `function run(text) {
  const e = { love: '❤️', tea: '🍵', rain: '🌧️', sun: '☀️' };
  return text
    .split(' ')
    .map((w) => e[w.toLowerCase()] ?? w)
    .join(' ');
}

const input = document.querySelector('#in');
function show() {
  document.querySelector('#out').textContent = run(input.value);
}
input.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","document.querySelector('#out').textContent"],["x","(() => { const i = document.querySelector('#in'); i.value = 'sun sun moon'; i.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#out').textContent; })()"]]},["\\"I ❤️ 🍵 and 🌧️\\"","\\"☀️ ☀️ moon\\""]);` } },
  ],
};
