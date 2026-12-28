export default {
  id: 'js-big-ai',
  title: { en: 'An AI chat (like ChatGPT, Claude)', hi: 'AI chat (ChatGPT, Claude jaisa)' },
  blocks: [
    { en: 'The page is a chat; the special thing is the **stream**: the answer comes word by word. The server keeps the secret key and passes the stream on. Never put the key into the page: anybody could read it and use it at your cost.', hi: 'Page ek chat hai; khaas cheez **stream**: jawab word by word aata hai. Server secret key rakhta hai aur stream aage bhejta hai. Key page mein kabhi nahi: koi bhi padhkar tumhare kharche par use karega.' },
    { title: { en: 'Read a stream piece by piece', hi: 'Stream tukda tukda padho' }, code: `// a stand-in for \`const response = await fetch('/api/chat', …)\`
const encoder = new TextEncoder();
const response = new Response(
  new ReadableStream({
    async start(out) {
      for (const piece of ['Tea ', 'is ', 'a ', 'drink.']) {
        out.enqueue(encoder.encode(piece));
        await new Promise((r) => setTimeout(r, 20));
      }
      out.close();
    },
  }),
);

let text = '';
for await (const piece of response.body.pipeThrough(new TextDecoderStream())) {
  text += piece;
  console.log(text);
}` },
    { how: { en: '`TextDecoderStream` also puts letters together again that were cut into two pieces (emoji, Hindi letters).', hi: '`TextDecoderStream` do tukdon mein kate letters bhi jodta hai (emoji, Hindi letters).' } },
    { exercise: { task: { en: `Write the function \`fitContext\`. A model can only read \`max\` tokens. Keep the system message (the first one) and as many of the **last** messages as fit. \`messages\` = \`[{ role, text }]\`; tokens = \`ceil(text.length / 4)\`. Give the texts.

- \`fitContext([{ role: 'system', text: 'Hi' }], 1)\` → \`["Hi"]\``, hi: `Function \`fitContext\` likho. Model sirf \`max\` tokens padh sakta hai. System message (pehla) aur jitne **aakhri** messages fit hon rakho. \`messages\` = \`[{ role, text }]\`; tokens = \`ceil(text.length / 4)\`. Texts do.

- \`fitContext([{ role: 'system', text: 'Hi' }], 1)\` → \`["Hi"]\`` }, starter: `function fitContext(messages, max) {
  
}`, solution: `function fitContext(messages, max) {
  const size = (m) => Math.ceil(m.text.length / 4);
  let left = max - size(messages[0]);
  const keep = [];
  for (const m of messages.slice(1).reverse()) {
    if (size(m) > left) break;
    left -= size(m);
    keep.unshift(m);
  }
  return [messages[0], ...keep].map((m) => m.text);
}`, test: `return jsx({"f":"fitContext","args":["[{ role: 'system', text: 'Be nice.' }, { role: 'user', text: 'a'.repeat(40) }, { role: 'assistant', text: 'ok ok' }, { role: 'user', text: 'Tea?' }], 6","[{ role: 'system', text: 'Hi' }], 1"]},["[\\"Be nice.\\", \\"ok ok\\", \\"Tea?\\"]","[\\"Hi\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`promptFill\`. A template: \`'Write a {tone} mail to {name}'\` and values; missing ones: throw \`Error('missing: name')\`. Values are cut to 200 signs, and \`{\` and \`}\` in them are removed (so nobody can add instructions as a template).

- \`promptFill('Write a {tone} mail to {name}', { tone: 'short', name: '{Dev}' })\` → \`"Write a short mail to Dev"\`
- \`promptFill('Hi {name}', {})\` → \`throws Error\``, hi: `Function \`promptFill\` likho. Template: \`'Write a {tone} mail to {name}'\` aur values; kuch na ho: \`Error('missing: name')\` throw. Values 200 signs tak, unke \`{\` aur \`}\` hatao (taaki koi template na ghusaye).

- \`promptFill('Write a {tone} mail to {name}', { tone: 'short', name: '{Dev}' })\` → \`"Write a short mail to Dev"\`
- \`promptFill('Hi {name}', {})\` → \`throws Error\`` }, starter: `function promptFill(template, values) {
  
}`, solution: `function promptFill(template, values) {
  return template.replace(/\\{(\\w+)\\}/g, (_, k) => {
    if (values[k] === undefined) throw Error(\`missing: \${k}\`);
    return String(values[k]).replace(/[{}]/g, '').slice(0, 200);
  });
}`, test: `return jsx({"f":"promptFill","args":["'Write a {tone} mail to {name}', { tone: 'short', name: '{Dev}' }","'Hi {name}', {}"]},["\\"Write a short mail to Dev\\"","throws Error"]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `html(text)`: safe first; code between ```` ``` ```` lines becomes `<pre>` (also if the end has not come yet: a stream!), `**bold**` → `<b>`, other lines `<p>`; empty lines away.', hi: '**Step 1.** `html(text)`: pehle safe; ```` ``` ```` lines ke beech ka code `<pre>` (ant abhi na aaya ho tab bhi: stream!), `**bold**` → `<b>`, baaki lines `<p>`; khaali lines nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #f6f4f0; } body { max-width: 460px; margin: auto; padding: 14px; color: #26231f; font-family: system-ui, sans-serif; } #log { display: grid; gap: 14px; min-height: 260px; align-content: start; } #log .me { justify-self: end; max-width: 80%; padding: 11px 16px; border-radius: 20px 20px 4px; background: #e0dbf5; white-space: pre-wrap; } #log .ai { line-height: 1.6; } #log .ai.run::after { content: ""; display: inline-block; width: 9px; height: 16px; margin-left: 3px; vertical-align: -2px; border-radius: 2px; background: #6a4fcf; animation: b .8s steps(2) infinite; } @keyframes b { 50% { opacity: 0; } } #log pre { padding: 13px; border-radius: 12px; background: #26231f; color: #f2ede4; font: 14px/1.5 ui-monospace, Menlo, monospace; overflow-x: auto; } #log p { margin: 0 0 8px; } #f { display: flex; gap: 8px; align-items: end; margin-top: 16px; padding: 8px; border-radius: 24px; background: white; box-shadow: 0 4px 20px #0000001a; } #t { flex: 1; padding: 11px 14px; border: 0; outline: 0; background: none; font: inherit; resize: none; } #go { width: 44px; height: 44px; border: 0; border-radius: 50%; background: #6a4fcf; color: white; }
}
</style>
<main id="log"></main><form id="f"><textarea id="t" rows="1" placeholder="Ask anything"></textarea><button id="go">➤</button></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const chat = [];
// the stand-in for the server: answers in small pieces, stops if \`signal\` is aborted
async function* ask(messages, signal) {
  const last = messages.at(-1).text.toLowerCase();
  const answer = last.includes('code')
    ? 'Here:\\n\`\`\`\\nlet tea = 1;\\n\`\`\`\\nDone.'
    : \`You said **\${messages.at(-1).text}**. That is message \${messages.length}.\`;
  for (const piece of answer.match(/[\\s\\S]{1,4}/g)) {
    await new Promise((r) => setTimeout(r, 10));
    if (signal.aborted) return;
    yield piece;
  }
}

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const chat = [];
// the stand-in for the server: answers in small pieces, stops if \`signal\` is aborted
async function* ask(messages, signal) {
  const last = messages.at(-1).text.toLowerCase();
  const answer = last.includes('code')
    ? 'Here:\\n\`\`\`\\nlet tea = 1;\\n\`\`\`\\nDone.'
    : \`You said **\${messages.at(-1).text}**. That is message \${messages.length}.\`;
  for (const piece of answer.match(/[\\s\\S]{1,4}/g)) {
    await new Promise((r) => setTimeout(r, 10));
    if (signal.aborted) return;
    yield piece;
  }
}

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe
    .split(/^\`\`\`\\w*$/m)
    .map((part, i) => {
      const inside = part.replace(/^\\n|\\n$/g, '');
      if (i % 2) return \`<pre>\${inside}</pre>\`;
      return inside
        .split('\\n')
        .filter((l) => l.trim())
        .map((l) => \`<p>\${l.replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')}</p>\`)
        .join('');
    })
    .join('');
}`, test: `return jsx({"do":[["x","[html('Hi **you**\\\\n\\\\n<b>'), html('A\\\\n\`\`\`js\\\\nlet a = 1 < 2;\\\\n\`\`\`\\\\nB'), html('A\\\\n\`\`\`\\\\nlet a')]"]]},["[\\"<p>Hi <b>you</b></p><p>&lt;b></p>\\", \\"<p>A</p><pre>let a = 1 &lt; 2;</pre><p>B</p>\\", \\"<p>A</p><pre>let a</pre>\\"]"]);` } },
    { exercise: { task: { en: `**Step 2.** \`send(text)\`: adds \`{ role: 'user', text }\` to \`chat\` and \`<div class="me">\` to \`#log\`, then an empty \`<div class="ai run">\`; with \`for await\` over \`ask(chat, signal)\` the text grows and is drawn with \`html\` after each piece; at the end \`run\` goes away and \`{ role: 'assistant', text }\` is added to \`chat\`.`, hi: `**Step 2.** \`send(text)\`: \`{ role: 'user', text }\` \`chat\` mein aur \`<div class="me">\` \`#log\` mein, phir khaali \`<div class="ai run">\`; \`ask(chat, signal)\` par \`for await\` se text badhe, har tukde ke baad \`html\` se draw; ant mein \`run\` hate aur \`{ role: 'assistant', text }\` \`chat\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #f6f4f0; } body { max-width: 460px; margin: auto; padding: 14px; color: #26231f; font-family: system-ui, sans-serif; } #log { display: grid; gap: 14px; min-height: 260px; align-content: start; } #log .me { justify-self: end; max-width: 80%; padding: 11px 16px; border-radius: 20px 20px 4px; background: #e0dbf5; white-space: pre-wrap; } #log .ai { line-height: 1.6; } #log .ai.run::after { content: ""; display: inline-block; width: 9px; height: 16px; margin-left: 3px; vertical-align: -2px; border-radius: 2px; background: #6a4fcf; animation: b .8s steps(2) infinite; } @keyframes b { 50% { opacity: 0; } } #log pre { padding: 13px; border-radius: 12px; background: #26231f; color: #f2ede4; font: 14px/1.5 ui-monospace, Menlo, monospace; overflow-x: auto; } #log p { margin: 0 0 8px; } #f { display: flex; gap: 8px; align-items: end; margin-top: 16px; padding: 8px; border-radius: 24px; background: white; box-shadow: 0 4px 20px #0000001a; } #t { flex: 1; padding: 11px 14px; border: 0; outline: 0; background: none; font: inherit; resize: none; } #go { width: 44px; height: 44px; border: 0; border-radius: 50%; background: #6a4fcf; color: white; }
}
</style>
<main id="log"></main><form id="f"><textarea id="t" rows="1" placeholder="Ask anything"></textarea><button id="go">➤</button></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const chat = [];
// the stand-in for the server: answers in small pieces, stops if \`signal\` is aborted
async function* ask(messages, signal) {
  const last = messages.at(-1).text.toLowerCase();
  const answer = last.includes('code')
    ? 'Here:\\n\`\`\`\\nlet tea = 1;\\n\`\`\`\\nDone.'
    : \`You said **\${messages.at(-1).text}**. That is message \${messages.length}.\`;
  for (const piece of answer.match(/[\\s\\S]{1,4}/g)) {
    await new Promise((r) => setTimeout(r, 10));
    if (signal.aborted) return;
    yield piece;
  }
}

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe
    .split(/^\`\`\`\\w*$/m)
    .map((part, i) => {
      const inside = part.replace(/^\\n|\\n$/g, '');
      if (i % 2) return \`<pre>\${inside}</pre>\`;
      return inside
        .split('\\n')
        .filter((l) => l.trim())
        .map((l) => \`<p>\${l.replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')}</p>\`)
        .join('');
    })
    .join('');
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const chat = [];
// the stand-in for the server: answers in small pieces, stops if \`signal\` is aborted
async function* ask(messages, signal) {
  const last = messages.at(-1).text.toLowerCase();
  const answer = last.includes('code')
    ? 'Here:\\n\`\`\`\\nlet tea = 1;\\n\`\`\`\\nDone.'
    : \`You said **\${messages.at(-1).text}**. That is message \${messages.length}.\`;
  for (const piece of answer.match(/[\\s\\S]{1,4}/g)) {
    await new Promise((r) => setTimeout(r, 10));
    if (signal.aborted) return;
    yield piece;
  }
}

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe
    .split(/^\`\`\`\\w*$/m)
    .map((part, i) => {
      const inside = part.replace(/^\\n|\\n$/g, '');
      if (i % 2) return \`<pre>\${inside}</pre>\`;
      return inside
        .split('\\n')
        .filter((l) => l.trim())
        .map((l) => \`<p>\${l.replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')}</p>\`)
        .join('');
    })
    .join('');
}

let stop = null;
async function send(text) {
  chat.push({ role: 'user', text });
  $('#log').append(
    Object.assign(document.createElement('div'), {
      className: 'me',
      textContent: text,
    }),
  );
  const box = Object.assign(document.createElement('div'), {
    className: 'ai run',
  });
  $('#log').append(box);
  stop = new AbortController();
  let answer = '';
  for await (const piece of ask(chat, stop.signal)) {
    answer += piece;
    box.innerHTML = html(answer);
  }
  box.classList.remove('run');
  chat.push({ role: 'assistant', text: answer });
  stop = null;
}`, test: `return jsx({"do":[["x","(async () => { const p = send('Hello'); await new Promise((r) => setTimeout(r, 60)); const half = document.querySelector('.ai').textContent; const run = document.querySelectorAll('.run').length; await p; return [half.length > 0 && half.length < 30, run, see('.ai'), see('.ai b'), document.querySelectorAll('.run').length, chat.map((m) => m.role)]; })()"]]},["[true, 1, \\"You said Hello. That is message 1.\\", \\"Hello\\", 0, [\\"user\\", \\"assistant\\"]]"]);` } },
    { exercise: { task: { en: '**Step 3.** The form: `Enter` sends (`Shift + Enter` makes a new line), empty texts do nothing, the field is empty afterwards. While an answer runs, `#go` shows `■` and **stops** it (`abort()`); what is there stays. Afterwards `➤` again.', hi: '**Step 3.** Form: `Enter` bheje (`Shift + Enter` nayi line), khaali text kuch nahi, field phir khaali. Jawab chalte waqt `#go` `■` dikhaye aur use **roke** (`abort()`); jo aa gaya wo rahe. Phir `➤`.' }, html: `<style data-cs>
@layer base {
  html { background: #f6f4f0; } body { max-width: 460px; margin: auto; padding: 14px; color: #26231f; font-family: system-ui, sans-serif; } #log { display: grid; gap: 14px; min-height: 260px; align-content: start; } #log .me { justify-self: end; max-width: 80%; padding: 11px 16px; border-radius: 20px 20px 4px; background: #e0dbf5; white-space: pre-wrap; } #log .ai { line-height: 1.6; } #log .ai.run::after { content: ""; display: inline-block; width: 9px; height: 16px; margin-left: 3px; vertical-align: -2px; border-radius: 2px; background: #6a4fcf; animation: b .8s steps(2) infinite; } @keyframes b { 50% { opacity: 0; } } #log pre { padding: 13px; border-radius: 12px; background: #26231f; color: #f2ede4; font: 14px/1.5 ui-monospace, Menlo, monospace; overflow-x: auto; } #log p { margin: 0 0 8px; } #f { display: flex; gap: 8px; align-items: end; margin-top: 16px; padding: 8px; border-radius: 24px; background: white; box-shadow: 0 4px 20px #0000001a; } #t { flex: 1; padding: 11px 14px; border: 0; outline: 0; background: none; font: inherit; resize: none; } #go { width: 44px; height: 44px; border: 0; border-radius: 50%; background: #6a4fcf; color: white; }
}
</style>
<main id="log"></main><form id="f"><textarea id="t" rows="1" placeholder="Ask anything"></textarea><button id="go">➤</button></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const chat = [];
// the stand-in for the server: answers in small pieces, stops if \`signal\` is aborted
async function* ask(messages, signal) {
  const last = messages.at(-1).text.toLowerCase();
  const answer = last.includes('code')
    ? 'Here:\\n\`\`\`\\nlet tea = 1;\\n\`\`\`\\nDone.'
    : \`You said **\${messages.at(-1).text}**. That is message \${messages.length}.\`;
  for (const piece of answer.match(/[\\s\\S]{1,4}/g)) {
    await new Promise((r) => setTimeout(r, 10));
    if (signal.aborted) return;
    yield piece;
  }
}

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe
    .split(/^\`\`\`\\w*$/m)
    .map((part, i) => {
      const inside = part.replace(/^\\n|\\n$/g, '');
      if (i % 2) return \`<pre>\${inside}</pre>\`;
      return inside
        .split('\\n')
        .filter((l) => l.trim())
        .map((l) => \`<p>\${l.replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')}</p>\`)
        .join('');
    })
    .join('');
}

let stop = null;
async function send(text) {
  chat.push({ role: 'user', text });
  $('#log').append(
    Object.assign(document.createElement('div'), {
      className: 'me',
      textContent: text,
    }),
  );
  const box = Object.assign(document.createElement('div'), {
    className: 'ai run',
  });
  $('#log').append(box);
  stop = new AbortController();
  let answer = '';
  for await (const piece of ask(chat, stop.signal)) {
    answer += piece;
    box.innerHTML = html(answer);
  }
  box.classList.remove('run');
  chat.push({ role: 'assistant', text: answer });
  stop = null;
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const chat = [];
// the stand-in for the server: answers in small pieces, stops if \`signal\` is aborted
async function* ask(messages, signal) {
  const last = messages.at(-1).text.toLowerCase();
  const answer = last.includes('code')
    ? 'Here:\\n\`\`\`\\nlet tea = 1;\\n\`\`\`\\nDone.'
    : \`You said **\${messages.at(-1).text}**. That is message \${messages.length}.\`;
  for (const piece of answer.match(/[\\s\\S]{1,4}/g)) {
    await new Promise((r) => setTimeout(r, 10));
    if (signal.aborted) return;
    yield piece;
  }
}

function html(text) {
  const safe = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return safe
    .split(/^\`\`\`\\w*$/m)
    .map((part, i) => {
      const inside = part.replace(/^\\n|\\n$/g, '');
      if (i % 2) return \`<pre>\${inside}</pre>\`;
      return inside
        .split('\\n')
        .filter((l) => l.trim())
        .map((l) => \`<p>\${l.replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')}</p>\`)
        .join('');
    })
    .join('');
}

let stop = null;
async function send(text) {
  chat.push({ role: 'user', text });
  $('#log').append(
    Object.assign(document.createElement('div'), {
      className: 'me',
      textContent: text,
    }),
  );
  const box = Object.assign(document.createElement('div'), {
    className: 'ai run',
  });
  $('#log').append(box);
  stop = new AbortController();
  let answer = '';
  for await (const piece of ask(chat, stop.signal)) {
    answer += piece;
    box.innerHTML = html(answer);
  }
  box.classList.remove('run');
  chat.push({ role: 'assistant', text: answer });
  stop = null;
}

async function submit() {
  if (stop) {
    stop.abort();
    return;
  }
  const text = $('#t').value.trim();
  if (!text) return;
  $('#t').value = '';
  $('#go').textContent = '■';
  await send(text);
  $('#go').textContent = '➤';
}
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  submit();
});
$('#t').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.shiftKey) return;
  event.preventDefault();
  submit();
});`, test: `return jsx({"do":[["key","#t","Enter"],["x","document.querySelectorAll('.me').length"],["input","#t","Show me code"],["key","#t","Shift+Enter"],["x","chat.length"],["key","#t","Enter"],["x","[see('#go'), document.querySelector('#t').value]"],["wait","400"],["x","[see('.ai pre'), see('#go')]"],["input","#t","And a very long question about tea and milk"],["key","#t","Enter"],["wait","60"],["click","#go"],["wait","60"],["x","[see('#go'), chat.length, chat.at(-1).text.length < 40, document.querySelectorAll('.run').length]"]]},["0","0","[\\"■\\", \\"\\"]","[\\"let tea = 1;\\", \\"➤\\"]","[\\"➤\\", 4, true, 0]"]);` } },
    { tip: { en: `The real server part is short: \`const r = await fetch(API_ADDRESS, { method: 'POST', headers: { … key from process.env … }, body })\`, then pass \`r.body\` on. Set a limit per user, otherwise one person can spend all your money in a night.`, hi: `Asli server part chhota: \`const r = await fetch(API_ADDRESS, { method: 'POST', headers: { … key process.env se … }, body })\`, phir \`r.body\` aage bhejo. Har user ki limit rakho, warna ek insaan raat bhar mein saara paisa kharch kar de.` } },
  ],
};
