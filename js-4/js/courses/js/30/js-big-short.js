export default {
  id: 'js-big-short',
  title: { en: 'Short messages (like X / Twitter)', hi: 'Chhote messages (X / Twitter jaisa)' },
  blocks: [
    { en: '280 signs, hashtags, trends, reposts. Small rules that look easy: a link always counts as 23 signs, an emoji as 2.', hi: '280 signs, hashtags, trends, reposts. Chhote rules jo aasaan lagte hain: link hamesha 23 signs, emoji 2.' },
    { exercise: { task: { en: `Write the function \`signsUsed\`. How many signs does a message use? Each link (\`http://…\` or \`https://…\` up to the next space) counts 23, each emoji (\`\\p{Extended_Pictographic}\`) 2, all else 1.

- \`signsUsed('Hello')\` → \`5\`
- \`signsUsed('Look https://example.com/a/very/long/address/that/goes/on')\` → \`28\``, hi: `Function \`signsUsed\` likho. Message kitne signs use karta hai? Har link (\`http://…\` ya \`https://…\` agle space tak) 23, har emoji (\`\\p{Extended_Pictographic}\`) 2, baaki 1.

- \`signsUsed('Hello')\` → \`5\`
- \`signsUsed('Look https://example.com/a/very/long/address/that/goes/on')\` → \`28\`` }, starter: `function signsUsed(text) {
  
}`, solution: `function signsUsed(text) {
  const rest = text.replace(/https?:\\/\\/\\S+/g, 'x'.repeat(23));
  return [...rest].reduce(
    (n, c) => n + (/\\p{Extended_Pictographic}/u.test(c) ? 2 : 1),
    0,
  );
}`, test: `return jsx({"f":"signsUsed","args":["'Hello'","'Look https://example.com/a/very/long/address/that/goes/on'","'Yes 🎉🎉'"]},["5","28","8"]);` } },
    { exercise: { task: { en: `Write the function \`pieces\`. Read a message into parts: \`[{ kind, text }]\` with the kinds \`text\`, \`tag\` (\`#goa\`), \`name\` (\`@dev\`), \`link\`. No empty parts.

- \`pieces('plain')\` → \`[{ kind: "text", text: "plain" }]\`
- \`pieces('#a#b')\` → \`[{ kind: "tag", text: "#a" }, { kind: "tag", text: "#b" }]\``, hi: `Function \`pieces\` likho. Message ko hisson mein: \`[{ kind, text }]\`, kinds \`text\`, \`tag\` (\`#goa\`), \`name\` (\`@dev\`), \`link\`. Khaali hisse nahi.

- \`pieces('plain')\` → \`[{ kind: "text", text: "plain" }]\`
- \`pieces('#a#b')\` → \`[{ kind: "tag", text: "#a" }, { kind: "tag", text: "#b" }]\`` }, starter: `function pieces(text) {
  
}`, solution: `function pieces(text) {
  return text
    .split(/(https?:\\/\\/\\S+|[#@]\\w+)/)
    .filter(Boolean)
    .map((t) => ({
      kind: /^https?:/.test(t)
        ? 'link'
        : /^#\\w/.test(t)
          ? 'tag'
          : /^@\\w/.test(t)
            ? 'name'
            : 'text',
      text: t,
    }));
}`, test: `return jsx({"f":"pieces","args":["'Hi @dev see https://a.io #goa'","'plain'","'#a#b'"]},["[{ kind: \\"text\\", text: \\"Hi \\" }, { kind: \\"name\\", text: \\"@dev\\" }, { kind: \\"text\\", text: \\" see \\" }, { kind: \\"link\\", text: \\"https://a.io\\" }, { kind: \\"text\\", text: \\" \\" }, { kind: \\"tag\\", text: \\"#goa\\" }]","[{ kind: \\"text\\", text: \\"plain\\" }]","[{ kind: \\"tag\\", text: \\"#a\\" }, { kind: \\"tag\\", text: \\"#b\\" }]"]);` } },
    { exercise: { task: { en: `Write the function \`trends\`. What is talked about? \`messages\` = \`[{ text, minutes }]\` (age). A hashtag (any case) counts 3 points in messages of the last hour, 1 in older ones, once per message. The three best as texts \`#goa\`, equal: alphabetically.

- \`trends([])\` → \`[]\``, hi: `Function \`trends\` likho. Kiski baat ho rahi hai? \`messages\` = \`[{ text, minutes }]\` (umar). Hashtag (koi bhi case) pichle ghante ke messages mein 3 points, purane mein 1, har message ek baar. Sabse achhe teen \`#goa\`, barabar: alphabetically.

- \`trends([])\` → \`[]\`` }, starter: `function trends(messages) {
  
}`, solution: `function trends(messages) {
  const n = new Map();
  for (const { text, minutes } of messages)
    for (const t of new Set(text.toLowerCase().match(/#\\w+/g)))
      n.set(t, (n.get(t) ?? 0) + (minutes <= 60 ? 3 : 1));
  return [...n]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([t]) => t);
}`, test: `return jsx({"f":"trends","args":["[{ text: '#Goa #goa', minutes: 5 }, { text: '#rain', minutes: 90 }, { text: '#rain #tea', minutes: 100 }, { text: '#cat', minutes: 500 }]","[]"]},["[\\"#goa\\", \\"#rain\\", \\"#cat\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`thread\`. A long text becomes a thread: pieces of at most \`max\` signs, only between words, each with \` (1/3)\` at its end (which counts, take 6 signs for it). If the text fits, leave it as it is.

- \`thread('one two three four five', 16)\` → \`["one two (1/3)", "three four (2/3)", "five (3/3)"]\`
- \`thread('short', 16)\` → \`["short"]\``, hi: `Function \`thread\` likho. Lamba text thread bane: max \`max\` signs ke tukde, sirf words ke beech, har ek ke ant mein \` (1/3)\` (ginta hai, 6 signs maano). Fit ho toh waisa hi.

- \`thread('one two three four five', 16)\` → \`["one two (1/3)", "three four (2/3)", "five (3/3)"]\`
- \`thread('short', 16)\` → \`["short"]\`` }, starter: `function thread(text, max) {
  
}`, solution: `function thread(text, max) {
  if (text.length <= max) return [text];
  const out = [''];
  for (const word of text.split(' ')) {
    const next = out.at(-1) ? \`\${out.at(-1)} \${word}\` : word;
    if (next.length <= max - 6 || !out.at(-1)) out[out.length - 1] = next;
    else out.push(word);
  }
  return out.map((t, i) => \`\${t} (\${i + 1}/\${out.length})\`);
}`, test: `return jsx({"f":"thread","args":["'one two three four five', 16","'short', 16","'aaaa bbbb cccc', 12"]},["[\\"one two (1/3)\\", \\"three four (2/3)\\", \\"five (3/3)\\"]","[\\"short\\"]","[\\"aaaa (1/3)\\", \\"bbbb (2/3)\\", \\"cccc (3/3)\\"]"]);` } },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** While typing: `#left` shows the remaining signs only if 20 or fewer are left; `#ring` gets `stroke-dasharray` `"used 100"` in percent (rounded, at most 100). The button is only enabled for 1 to 280 signs (spaces alone do not count).', hi: '**Step 1.** Likhte waqt: `#left` bache signs sirf 20 ya kam par dikhaye; `#ring` ka `stroke-dasharray` `"used 100"` percent mein (round, max 100). Button sirf 1 se 280 signs par (sirf spaces nahi ginte).' }, html: `<style data-cs>
@layer base {
  html { background: #f5f3fb; } body { margin: 0; color: #1b1730; font-family: system-ui, sans-serif; } main { max-width: 460px; margin: auto; background: white; min-height: 420px; }
  form { padding: 16px; border-bottom: 1px solid #e6e2f2; } textarea { box-sizing: border-box; width: 100%; border: 0; outline: 0; font-family: inherit; font-size: 20px; line-height: 1.4; resize: none; } form div { display: flex; gap: 10px; align-items: center; } form button { margin-left: auto; padding: 11px 24px; border: 0; border-radius: 99px; background: #5b3fd6; color: white; font: inherit; font-weight: 700; } form button:disabled { opacity: .4; }
  article { padding: 14px 16px; border-bottom: 1px solid #e6e2f2; } article small { display: block; color: #7a7396; } article b { font-size: 16px; } article p { margin: 4px 0 8px; font-size: 16px; line-height: 1.45; overflow-wrap: anywhere; } article a { color: #5b3fd6; } article button { margin-right: 18px; border: 0; background: none; color: #7a7396; font: inherit; } article .on { color: #0f9d6c; font-weight: 700; }
}
</style>
<main><form id="f"><textarea id="t" rows="3" placeholder="What is happening?"></textarea><div><svg viewBox="0 0 36 36" width="34"><circle cx="18" cy="18" r="15" fill="none" stroke="#d8d4e8" stroke-width="4"/><circle id="ring" cx="18" cy="18" r="15" fill="none" stroke="#5b3fd6" stroke-width="4" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 18 18)"/></svg><b id="left"></b><button disabled>Send</button></div></form><div id="line"></div></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const MAX = 280;
let items = [
  {
    id: 1,
    by: 'dev',
    text: 'Rain again. #pune',
    again: 4,
    mine: false,
    from: null,
  },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const MAX = 280;
let items = [
  {
    id: 1,
    by: 'dev',
    text: 'Rain again. #pune',
    again: 4,
    mine: false,
    from: null,
  },
];

function measure() {
  const text = $('#t').value;
  const left = MAX - text.length;
  $('#left').textContent = left <= 20 ? left : '';
  $('#ring').setAttribute(
    'stroke-dasharray',
    \`\${Math.min(100, Math.round((text.length / MAX) * 100))} 100\`,
  );
  $('#f button').disabled = !text.trim() || left < 0;
}
$('#t').addEventListener('input', measure);`, test: `return jsx({"do":[["input","#t","Hello"],["x","[see('#left'), document.querySelector('#ring').getAttribute('stroke-dasharray'), document.querySelector('#f button').disabled]"],["x","(() => { const t = document.querySelector('#t'); const r = []; for (const n of [270, 281]) { t.value = 'x'.repeat(n); t.dispatchEvent(new Event('input')); r.push([see('#left'), document.querySelector('#ring').getAttribute('stroke-dasharray'), document.querySelector('#f button').disabled]); } t.value = '   '; t.dispatchEvent(new Event('input')); r.push(document.querySelector('#f button').disabled); return r; })()"]]},["[\\"\\", \\"2 100\\", false]","[[\\"10\\", \\"96 100\\", false], [\\"-1\\", \\"100 100\\", true], true]"]);` } },
    { exercise: { task: { en: '**Step 2.** `render()` draws `items` into `#line`: `<article data-id="1">`, if `from` is set `<small>↻ mia</small>` in front, `<b>dev</b>`, `<p>` with the text (hashtags and names as `<a href="#">`, safe: build it from text parts), and the buttons `<button class="again">↻ 4</button>` (class `on` if `mine`) and `<button class="del">Delete</button>` (only own ones, `by` = `mia`). Call it.', hi: '**Step 2.** `render()` `items` ko `#line` mein: `<article data-id="1">`, `from` ho toh aage `<small>↻ mia</small>`, `<b>dev</b>`, `<p>` text ke saath (hashtags aur naam `<a href="#">`, safe: text parts se), buttons `<button class="again">↻ 4</button>` (`mine` ho toh class `on`) aur `<button class="del">Delete</button>` (sirf apne, `by` = `mia`). Call karo.' }, html: `<style data-cs>
@layer base {
  html { background: #f5f3fb; } body { margin: 0; color: #1b1730; font-family: system-ui, sans-serif; } main { max-width: 460px; margin: auto; background: white; min-height: 420px; }
  form { padding: 16px; border-bottom: 1px solid #e6e2f2; } textarea { box-sizing: border-box; width: 100%; border: 0; outline: 0; font-family: inherit; font-size: 20px; line-height: 1.4; resize: none; } form div { display: flex; gap: 10px; align-items: center; } form button { margin-left: auto; padding: 11px 24px; border: 0; border-radius: 99px; background: #5b3fd6; color: white; font: inherit; font-weight: 700; } form button:disabled { opacity: .4; }
  article { padding: 14px 16px; border-bottom: 1px solid #e6e2f2; } article small { display: block; color: #7a7396; } article b { font-size: 16px; } article p { margin: 4px 0 8px; font-size: 16px; line-height: 1.45; overflow-wrap: anywhere; } article a { color: #5b3fd6; } article button { margin-right: 18px; border: 0; background: none; color: #7a7396; font: inherit; } article .on { color: #0f9d6c; font-weight: 700; }
}
</style>
<main><form id="f"><textarea id="t" rows="3" placeholder="What is happening?"></textarea><div><svg viewBox="0 0 36 36" width="34"><circle cx="18" cy="18" r="15" fill="none" stroke="#d8d4e8" stroke-width="4"/><circle id="ring" cx="18" cy="18" r="15" fill="none" stroke="#5b3fd6" stroke-width="4" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 18 18)"/></svg><b id="left"></b><button disabled>Send</button></div></form><div id="line"></div></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const MAX = 280;
let items = [
  {
    id: 1,
    by: 'dev',
    text: 'Rain again. #pune',
    again: 4,
    mine: false,
    from: null,
  },
];

function measure() {
  const text = $('#t').value;
  const left = MAX - text.length;
  $('#left').textContent = left <= 20 ? left : '';
  $('#ring').setAttribute(
    'stroke-dasharray',
    \`\${Math.min(100, Math.round((text.length / MAX) * 100))} 100\`,
  );
  $('#f button').disabled = !text.trim() || left < 0;
}
$('#t').addEventListener('input', measure);

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const MAX = 280;
let items = [
  {
    id: 1,
    by: 'dev',
    text: 'Rain again. #pune',
    again: 4,
    mine: false,
    from: null,
  },
];

function measure() {
  const text = $('#t').value;
  const left = MAX - text.length;
  $('#left').textContent = left <= 20 ? left : '';
  $('#ring').setAttribute(
    'stroke-dasharray',
    \`\${Math.min(100, Math.round((text.length / MAX) * 100))} 100\`,
  );
  $('#f button').disabled = !text.trim() || left < 0;
}
$('#t').addEventListener('input', measure);

function render() {
  const make = (tag, text, className = '') =>
    Object.assign(document.createElement(tag), {
      textContent: text,
      className,
    });
  $('#line').replaceChildren(
    ...items.map((x) => {
      const e = document.createElement('article');
      e.dataset.id = x.id;
      if (x.from) e.append(make('small', \`↻ \${x.from}\`));
      const p = document.createElement('p');
      for (const part of x.text.split(/([#@]\\w+)/).filter(Boolean)) {
        p.append(
          /^[#@]\\w/.test(part)
            ? Object.assign(make('a', part), { href: '#' })
            : part,
        );
      }
      e.append(
        make('b', x.by),
        p,
        make('button', \`↻ \${x.again}\`, x.mine ? 'again on' : 'again'),
      );
      if (x.by === 'mia') e.append(make('button', 'Delete', 'del'));
      return e;
    }),
  );
}
render();`, test: `return jsx({"do":[["x","[see('#line b'), see('#line p'), see('#line a'), see('#line button')]"],["x","(() => { items.push({ id: 5, by: 'mia', text: '<b>x</b> @dev', again: 0, mine: false, from: 'asha' }); render(); return [see('#line small'), see('article:nth-child(2) p'), see('.del')]; })()"]]},["[\\"dev\\", \\"Rain again. #pune\\", \\"#pune\\", \\"↻ 4\\"]","[\\"↻ asha\\", \\"<b>x</b> @dev\\", \\"Delete\\"]"]);` } },
    { exercise: { task: { en: `**Step 3.** Send puts my message (\`by: 'mia'\`) at the top and empties the field (\`measure()\` again). \`↻\`: switches \`mine\` and changes \`again\` by 1. \`Delete\` removes the message.`, hi: `**Step 3.** Send mera message (\`by: 'mia'\`) sabse upar daale, field khaali (\`measure()\` phir). \`↻\`: \`mine\` palte aur \`again\` 1 badle. \`Delete\` message hataye.` }, html: `<style data-cs>
@layer base {
  html { background: #f5f3fb; } body { margin: 0; color: #1b1730; font-family: system-ui, sans-serif; } main { max-width: 460px; margin: auto; background: white; min-height: 420px; }
  form { padding: 16px; border-bottom: 1px solid #e6e2f2; } textarea { box-sizing: border-box; width: 100%; border: 0; outline: 0; font-family: inherit; font-size: 20px; line-height: 1.4; resize: none; } form div { display: flex; gap: 10px; align-items: center; } form button { margin-left: auto; padding: 11px 24px; border: 0; border-radius: 99px; background: #5b3fd6; color: white; font: inherit; font-weight: 700; } form button:disabled { opacity: .4; }
  article { padding: 14px 16px; border-bottom: 1px solid #e6e2f2; } article small { display: block; color: #7a7396; } article b { font-size: 16px; } article p { margin: 4px 0 8px; font-size: 16px; line-height: 1.45; overflow-wrap: anywhere; } article a { color: #5b3fd6; } article button { margin-right: 18px; border: 0; background: none; color: #7a7396; font: inherit; } article .on { color: #0f9d6c; font-weight: 700; }
}
</style>
<main><form id="f"><textarea id="t" rows="3" placeholder="What is happening?"></textarea><div><svg viewBox="0 0 36 36" width="34"><circle cx="18" cy="18" r="15" fill="none" stroke="#d8d4e8" stroke-width="4"/><circle id="ring" cx="18" cy="18" r="15" fill="none" stroke="#5b3fd6" stroke-width="4" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 18 18)"/></svg><b id="left"></b><button disabled>Send</button></div></form><div id="line"></div></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const MAX = 280;
let items = [
  {
    id: 1,
    by: 'dev',
    text: 'Rain again. #pune',
    again: 4,
    mine: false,
    from: null,
  },
];

function measure() {
  const text = $('#t').value;
  const left = MAX - text.length;
  $('#left').textContent = left <= 20 ? left : '';
  $('#ring').setAttribute(
    'stroke-dasharray',
    \`\${Math.min(100, Math.round((text.length / MAX) * 100))} 100\`,
  );
  $('#f button').disabled = !text.trim() || left < 0;
}
$('#t').addEventListener('input', measure);

function render() {
  const make = (tag, text, className = '') =>
    Object.assign(document.createElement(tag), {
      textContent: text,
      className,
    });
  $('#line').replaceChildren(
    ...items.map((x) => {
      const e = document.createElement('article');
      e.dataset.id = x.id;
      if (x.from) e.append(make('small', \`↻ \${x.from}\`));
      const p = document.createElement('p');
      for (const part of x.text.split(/([#@]\\w+)/).filter(Boolean)) {
        p.append(
          /^[#@]\\w/.test(part)
            ? Object.assign(make('a', part), { href: '#' })
            : part,
        );
      }
      e.append(
        make('b', x.by),
        p,
        make('button', \`↻ \${x.again}\`, x.mine ? 'again on' : 'again'),
      );
      if (x.by === 'mia') e.append(make('button', 'Delete', 'del'));
      return e;
    }),
  );
}
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const MAX = 280;
let items = [
  {
    id: 1,
    by: 'dev',
    text: 'Rain again. #pune',
    again: 4,
    mine: false,
    from: null,
  },
];

function measure() {
  const text = $('#t').value;
  const left = MAX - text.length;
  $('#left').textContent = left <= 20 ? left : '';
  $('#ring').setAttribute(
    'stroke-dasharray',
    \`\${Math.min(100, Math.round((text.length / MAX) * 100))} 100\`,
  );
  $('#f button').disabled = !text.trim() || left < 0;
}
$('#t').addEventListener('input', measure);

function render() {
  const make = (tag, text, className = '') =>
    Object.assign(document.createElement(tag), {
      textContent: text,
      className,
    });
  $('#line').replaceChildren(
    ...items.map((x) => {
      const e = document.createElement('article');
      e.dataset.id = x.id;
      if (x.from) e.append(make('small', \`↻ \${x.from}\`));
      const p = document.createElement('p');
      for (const part of x.text.split(/([#@]\\w+)/).filter(Boolean)) {
        p.append(
          /^[#@]\\w/.test(part)
            ? Object.assign(make('a', part), { href: '#' })
            : part,
        );
      }
      e.append(
        make('b', x.by),
        p,
        make('button', \`↻ \${x.again}\`, x.mine ? 'again on' : 'again'),
      );
      if (x.by === 'mia') e.append(make('button', 'Delete', 'del'));
      return e;
    }),
  );
}
render();

$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  items.unshift({
    id: Date.now(),
    by: 'mia',
    text: $('#t').value.trim(),
    again: 0,
    mine: false,
    from: null,
  });
  $('#t').value = '';
  measure();
  render();
});
$('#line').addEventListener('click', (event) => {
  const x = items.find(
    (i) => i.id === Number(event.target.closest('article')?.dataset.id),
  );
  if (event.target.matches('.again')) {
    x.mine = !x.mine;
    x.again += x.mine ? 1 : -1;
  } else if (event.target.matches('.del')) {
    items = items.filter((i) => i !== x);
  } else return;
  render();
});`, test: `return jsx({"do":[["input","#t","First! #hello"],["submit","#f"],["x","[see('#line b'), see('#line a'), document.querySelector('#t').value, document.querySelector('#f button').disabled]"],["click","article:nth-child(2) .again"],["x","[see('.again'), see('.on')]"],["click","article:nth-child(2) .again"],["click","article:nth-child(1) .del"],["x","[see('#line b'), see('.again')]"]]},["[[\\"mia\\", \\"dev\\"], [\\"#hello\\", \\"#pune\\"], \\"\\", true]","[[\\"↻ 0\\", \\"↻ 5\\"], \\"↻ 5\\"]","[\\"dev\\", \\"↻ 4\\"]"]);` } },
  ],
};
