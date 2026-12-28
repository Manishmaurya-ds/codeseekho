export default {
  id: 'js-big-team',
  title: { en: 'Team chat (like Slack, Discord)', hi: 'Team chat (Slack, Discord jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`mentionsMe\`. Does a message concern me? \`(text, me, groups)\`: \`@me\`, \`@channel\`, or \`@group\` if I am in it (whole words, any case). \`mia@dev.in\` is not a mention.

- \`mentionsMe('Hi @Mia!', 'mia', {})\` → \`true\`
- \`mentionsMe('mail mia@dev.in', 'dev', {})\` → \`false\``, hi: `Function \`mentionsMe\` likho. Message mere baare mein? \`(text, me, groups)\`: \`@me\`, \`@channel\`, ya \`@group\` agar main usme (poore words, koi bhi case). \`mia@dev.in\` mention nahi.

- \`mentionsMe('Hi @Mia!', 'mia', {})\` → \`true\`
- \`mentionsMe('mail mia@dev.in', 'dev', {})\` → \`false\`` }, starter: `function mentionsMe(text, me, groups) {
  
}`, solution: `function mentionsMe(text, me, groups) {
  const names = [...text.toLowerCase().matchAll(/(?<![\\w.])@(\\w+)/g)].map(
    (m) => m[1],
  );
  return names.some(
    (n) => n === me || n === 'channel' || (groups[n] ?? []).includes(me),
  );
}`, test: `return jsx({"f":"mentionsMe","args":["'Hi @Mia!', 'mia', {}","'mail mia@dev.in', 'dev', {}","'@design please look', 'mia', { design: ['mia', 'asha'] }","'@design please look', 'dev', { design: ['mia'] }"]},["true","false","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`slashCommand\`. \`/remind mia "drink tea" in 5\` → \`{ command: 'remind', args: ['mia', 'drink tea', 'in', '5'] }\`; no slash at the start: \`null\`.

- \`slashCommand('/remind mia "drink tea" in 5')\` → \`{ command: "remind", args: ["mia", "drink tea", "in", "5"] }\`
- \`slashCommand('/away')\` → \`{ command: "away", args: [] }\``, hi: `Function \`slashCommand\` likho. \`/remind mia "drink tea" in 5\` → \`{ command: 'remind', args: ['mia', 'drink tea', 'in', '5'] }\`; shuru mein slash nahi: \`null\`.

- \`slashCommand('/remind mia "drink tea" in 5')\` → \`{ command: "remind", args: ["mia", "drink tea", "in", "5"] }\`
- \`slashCommand('/away')\` → \`{ command: "away", args: [] }\`` }, starter: `function slashCommand(text) {
  
}`, solution: `function slashCommand(text) {
  if (!text.startsWith('/')) return null;
  const parts = [...text.slice(1).matchAll(/"([^"]*)"|(\\S+)/g)].map(
    (m) => m[1] ?? m[2],
  );
  return { command: parts[0], args: parts.slice(1) };
}`, test: `return jsx({"f":"slashCommand","args":["'/remind mia \\"drink tea\\" in 5'","'/away'","'hello /away'"]},[["{ command: \\"remind\\", args: [\\"mia\\", \\"drink tea\\", \\"in\\", \\"5\\"] }","{ args: [\\"mia\\", \\"drink tea\\", \\"in\\", \\"5\\"], command: \\"remind\\" }"],["{ command: \\"away\\", args: [] }","{ args: [], command: \\"away\\" }"],"null"]);` } },
    { exercise: { task: { en: `Write the function \`richMessage\`. Small markdown: \`*bold*\` → \`<b>\`, \`_italic_\` → \`<i>\`, \`\` \`code\` \`\` → \`<code>\`; first make it safe; inside of code nothing else is changed.

- \`richMessage('a *b* _c_ \`*d*\`')\` → \`"a <b>b</b> <i>c</i> <code>*d*</code>"\`
- \`richMessage('<b>x</b> *y*')\` → \`"&lt;b&gt;x&lt;/b&gt; <b>y</b>"\``, hi: `Function \`richMessage\` likho. Chhota markdown: \`*bold*\` → \`<b>\`, \`_italic_\` → \`<i>\`, \`\` \`code\` \`\` → \`<code>\`; pehle safe karo; code ke andar aur kuch nahi badle.

- \`richMessage('a *b* _c_ \`*d*\`')\` → \`"a <b>b</b> <i>c</i> <code>*d*</code>"\`
- \`richMessage('<b>x</b> *y*')\` → \`"&lt;b&gt;x&lt;/b&gt; <b>y</b>"\`` }, starter: `function richMessage(text) {
  
}`, solution: `function richMessage(text) {
  const safe = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return safe
    .split(/(\`[^\`]+\`)/)
    .map((part) =>
      /^\`.+\`$/.test(part)
        ? \`<code>\${part.slice(1, -1)}</code>\`
        : part
            .replace(/\\*([^*]+)\\*/g, '<b>$1</b>')
            .replace(/_([^_]+)_/g, '<i>$1</i>'),
    )
    .join('');
}`, test: `return jsx({"f":"richMessage","args":["'a *b* _c_ \`*d*\`'","'<b>x</b> *y*'"]},["\\"a <b>b</b> <i>c</i> <code>*d*</code>\\"","\\"&lt;b&gt;x&lt;/b&gt; <b>y</b>\\""]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `render()`: buttons `# general` (class `on` = open, `new` = more messages than `read` says); the messages `<article><b>Dev</b><span>text</span><small><button>2 replies</button></small></article>` (`small` only from 1 on; `1 reply`), class `me` if the text contains `@mia`; the field has the placeholder `Message #general`. Opening a channel sets `read`.', hi: '**Step 1.** `render()`: buttons `# general` (class `on` = khula, `new` = `read` se zyada messages); messages `<article><b>Dev</b><span>text</span><small><button>2 replies</button></small></article>` (`small` 1 se; `1 reply`), text mein `@mia` ho toh class `me`; field ka placeholder `Message #general`. Channel kholna `read` set kare.' }, html: `<style data-cs>
@layer base {
  html { background: #faf7fc; } body { max-width: 460px; margin: auto; padding: 12px; color: #281b33; font-family: system-ui, sans-serif; } #channels { display: flex; gap: 6px; padding: 8px; border-radius: 14px; background: #3a2350; } #channels button { padding: 9px 13px; border: 0; border-radius: 9px; background: none; color: #cdb9dd; font: inherit; } #channels .new { color: white; font-weight: 700; } #channels .on { background: #8fd3b6; color: #15352a; } #log { min-height: 200px; padding: 14px 4px; } #log article { padding: 8px 10px; border-radius: 10px; } #log article.me { background: #fff1cf; } #log b { margin-right: 8px; } #log code { padding: 2px 6px; border-radius: 5px; background: #ece3f2; } #log small button { border: 0; background: none; color: #7a4b9b; font: inherit; } #t { box-sizing: border-box; width: 100%; padding: 14px; border: 1.5px solid #cdb9dd; border-radius: 12px; font: inherit; }
}
</style>
<nav id="channels"></nav><main id="log"></main><form id="f"><input id="t" autocomplete="off"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const channels = {
  general: [{ by: 'Asha', text: 'Good morning', replies: 0 }],
  design: [{ by: 'Dev', text: '@mia the logo is too small', replies: 2 }],
  random: [],
};
const read = { general: 1, design: 0, random: 0 };
let open = 'general';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const channels = {
  general: [{ by: 'Asha', text: 'Good morning', replies: 0 }],
  design: [{ by: 'Dev', text: '@mia the logo is too small', replies: 2 }],
  random: [],
};
const read = { general: 1, design: 0, random: 0 };
let open = 'general';

function render() {
  $('#channels').innerHTML = Object.keys(channels)
    .map(
      (c) =>
        \`<button class="\${c === open ? 'on' : channels[c].length > read[c] ? 'new' : ''}"># \${c}</button>\`,
    )
    .join('');
  $('#log').replaceChildren(
    ...channels[open].map((m) => {
      const e = document.createElement('article');
      if (m.text.includes('@mia')) e.className = 'me';
      e.append(
        Object.assign(document.createElement('b'), { textContent: m.by }),
        Object.assign(document.createElement('span'), {
          textContent: m.text,
        }),
      );
      if (m.replies)
        e.insertAdjacentHTML(
          'beforeend',
          \` <small><button>\${m.replies} \${m.replies === 1 ? 'reply' : 'replies'}</button></small>\`,
        );
      return e;
    }),
  );
  $('#t').placeholder = \`Message #\${open}\`;
}
function go(c) {
  open = c;
  read[c] = channels[c].length;
  render();
}
$('#channels').addEventListener('click', (event) => {
  if (event.target.matches('button')) go(event.target.textContent.slice(2));
});
render();`, test: `return jsx({"do":[["x","[see('#channels button'), see('#channels .new'), see('#log span'), document.querySelector('#t').placeholder]"],["click","#channels button:nth-child(2)"],["x","[see('#channels .on'), document.querySelectorAll('.new').length, see('.me span'), see('#log small')]"]]},["[[\\"# general\\", \\"# design\\", \\"# random\\"], \\"# design\\", \\"Good morning\\", \\"Message #general\\"]","[\\"# design\\", 0, \\"@mia the logo is too small\\", \\"2 replies\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#f`: a normal text is added as a message of `Mia`. Commands: `/shrug hello` adds `hello ¯\\_(ツ)_/¯`, `/new tea` creates and opens the channel `tea`, `/clear` empties the view of this channel, an unknown one adds nothing and leaves the text in the field.', hi: '**Step 2.** `#f`: normal text `Mia` ka message. Commands: `/shrug hello` `hello ¯\\_(ツ)_/¯` jode, `/new tea` channel `tea` banaye aur khole, `/clear` is channel ko khaali kare, anjaan kuch na jode aur text field mein rahe.' }, html: `<style data-cs>
@layer base {
  html { background: #faf7fc; } body { max-width: 460px; margin: auto; padding: 12px; color: #281b33; font-family: system-ui, sans-serif; } #channels { display: flex; gap: 6px; padding: 8px; border-radius: 14px; background: #3a2350; } #channels button { padding: 9px 13px; border: 0; border-radius: 9px; background: none; color: #cdb9dd; font: inherit; } #channels .new { color: white; font-weight: 700; } #channels .on { background: #8fd3b6; color: #15352a; } #log { min-height: 200px; padding: 14px 4px; } #log article { padding: 8px 10px; border-radius: 10px; } #log article.me { background: #fff1cf; } #log b { margin-right: 8px; } #log code { padding: 2px 6px; border-radius: 5px; background: #ece3f2; } #log small button { border: 0; background: none; color: #7a4b9b; font: inherit; } #t { box-sizing: border-box; width: 100%; padding: 14px; border: 1.5px solid #cdb9dd; border-radius: 12px; font: inherit; }
}
</style>
<nav id="channels"></nav><main id="log"></main><form id="f"><input id="t" autocomplete="off"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const channels = {
  general: [{ by: 'Asha', text: 'Good morning', replies: 0 }],
  design: [{ by: 'Dev', text: '@mia the logo is too small', replies: 2 }],
  random: [],
};
const read = { general: 1, design: 0, random: 0 };
let open = 'general';

function render() {
  $('#channels').innerHTML = Object.keys(channels)
    .map(
      (c) =>
        \`<button class="\${c === open ? 'on' : channels[c].length > read[c] ? 'new' : ''}"># \${c}</button>\`,
    )
    .join('');
  $('#log').replaceChildren(
    ...channels[open].map((m) => {
      const e = document.createElement('article');
      if (m.text.includes('@mia')) e.className = 'me';
      e.append(
        Object.assign(document.createElement('b'), { textContent: m.by }),
        Object.assign(document.createElement('span'), {
          textContent: m.text,
        }),
      );
      if (m.replies)
        e.insertAdjacentHTML(
          'beforeend',
          \` <small><button>\${m.replies} \${m.replies === 1 ? 'reply' : 'replies'}</button></small>\`,
        );
      return e;
    }),
  );
  $('#t').placeholder = \`Message #\${open}\`;
}
function go(c) {
  open = c;
  read[c] = channels[c].length;
  render();
}
$('#channels').addEventListener('click', (event) => {
  if (event.target.matches('button')) go(event.target.textContent.slice(2));
});
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const channels = {
  general: [{ by: 'Asha', text: 'Good morning', replies: 0 }],
  design: [{ by: 'Dev', text: '@mia the logo is too small', replies: 2 }],
  random: [],
};
const read = { general: 1, design: 0, random: 0 };
let open = 'general';

function render() {
  $('#channels').innerHTML = Object.keys(channels)
    .map(
      (c) =>
        \`<button class="\${c === open ? 'on' : channels[c].length > read[c] ? 'new' : ''}"># \${c}</button>\`,
    )
    .join('');
  $('#log').replaceChildren(
    ...channels[open].map((m) => {
      const e = document.createElement('article');
      if (m.text.includes('@mia')) e.className = 'me';
      e.append(
        Object.assign(document.createElement('b'), { textContent: m.by }),
        Object.assign(document.createElement('span'), {
          textContent: m.text,
        }),
      );
      if (m.replies)
        e.insertAdjacentHTML(
          'beforeend',
          \` <small><button>\${m.replies} \${m.replies === 1 ? 'reply' : 'replies'}</button></small>\`,
        );
      return e;
    }),
  );
  $('#t').placeholder = \`Message #\${open}\`;
}
function go(c) {
  open = c;
  read[c] = channels[c].length;
  render();
}
$('#channels').addEventListener('click', (event) => {
  if (event.target.matches('button')) go(event.target.textContent.slice(2));
});
render();

const say = (text) => {
  channels[open].push({ by: 'Mia', text, replies: 0 });
  read[open]++;
};
const COMMANDS = {
  shrug: (rest) => say(\`\${rest} ¯\\\\_(ツ)_/¯\`.trim()),
  new: (rest) => {
    channels[rest] ??= [];
    open = rest;
    read[rest] = channels[rest].length;
  },
  clear: () => {
    channels[open] = [];
    read[open] = 0;
  },
};
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (!text) return;
  if (text.startsWith('/')) {
    const [, command, rest] = text.match(/^\\/(\\w*)\\s*(.*)$/);
    if (!COMMANDS[command]) return;
    COMMANDS[command](rest);
  } else say(text);
  $('#t').value = '';
  render();
});`, test: `return jsx({"do":[["input","#t","Hello all"],["submit","#f"],["input","#t","/shrug no idea"],["submit","#f"],["see","#log span"],["input","#t","/new tea"],["submit","#f"],["x","[see('#channels .on'), document.querySelectorAll('#log article').length]"],["input","#t","/dance"],["submit","#f"],["x","[document.querySelector('#t').value, document.querySelectorAll('#log article').length]"]]},["[\\"Good morning\\", \\"Hello all\\", \\"no idea ¯\\\\\\\\_(ツ)_/¯\\"]","[\\"# tea\\", 0]","[\\"/dance\\", 0]"]);` } },
  ],
};
