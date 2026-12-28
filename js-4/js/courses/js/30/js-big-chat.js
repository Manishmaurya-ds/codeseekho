export default {
  id: 'js-big-chat',
  title: { en: 'A messenger (like WhatsApp)', hi: 'Messenger (WhatsApp jaisa)' },
  blocks: [
    { en: 'A chat looks easy: a list and a field. The hard questions: What if there is no network? In which order do messages stand? When do two blue ticks appear? You solve all three.', hi: 'Chat aasaan dikhta hai: list aur field. Mushkil sawaal: network na ho toh? Messages kis order mein? Do neele ticks kab? Teeno hal karoge.' },
    { exercise: { task: { en: `Write the function \`ticks\`. \`message\` = \`{ sent, delivered, read, group }\` (true/false; \`delivered\` and \`read\` are numbers in a group of \`group\` people). Not sent \`🕓\`, sent \`✓\`, delivered to all \`✓✓\`, read by all \`✓✓ read\`.

- \`ticks({ sent: false, delivered: 0, read: 0, group: 1 })\` → \`"🕓"\`
- \`ticks({ sent: true, delivered: 1, read: 0, group: 1 })\` → \`"✓✓"\``, hi: `Function \`ticks\` likho. \`message\` = \`{ sent, delivered, read, group }\` (true/false; \`delivered\`, \`read\` group mein \`group\` logon ki ginti). Nahi bheja \`🕓\`, bheja \`✓\`, sabko mila \`✓✓\`, sabne padha \`✓✓ read\`.

- \`ticks({ sent: false, delivered: 0, read: 0, group: 1 })\` → \`"🕓"\`
- \`ticks({ sent: true, delivered: 1, read: 0, group: 1 })\` → \`"✓✓"\`` }, starter: `function ticks(m) {
  
}`, solution: `function ticks(m) {
  if (!m.sent) return '🕓';
  if (m.read === m.group) return '✓✓ read';
  return m.delivered === m.group ? '✓✓' : '✓';
}`, test: 'return jsx({"f":"ticks","args":["{ sent: false, delivered: 0, read: 0, group: 1 }","{ sent: true, delivered: 1, read: 0, group: 1 }","{ sent: true, delivered: 4, read: 3, group: 5 }","{ sent: true, delivered: 5, read: 5, group: 5 }"]},["\\"🕓\\"","\\"✓✓\\"","\\"✓\\"","\\"✓✓ read\\""]);' } },
    { exercise: { task: { en: `Write the function \`dayLines\`. Messages \`[{ at: '2026-03-02T10:00', text }]\` (sorted) get lines between the days: \`['— 2 Mar —', 'a', 'b', '— 3 Mar —', 'c']\`; \`today\` is a date \`'2026-03-03'\`: for it \`Today\`, for the day before \`Yesterday\`.

- \`dayLines([], '2026-03-03')\` → \`[]\``, hi: `Function \`dayLines\` likho. Messages \`[{ at: '2026-03-02T10:00', text }]\` (sorted) ke beech dino ki lines: \`['— 2 Mar —', 'a', 'b', '— 3 Mar —', 'c']\`; \`today\` date \`'2026-03-03'\`: uske liye \`Today\`, pichle din \`Yesterday\`.

- \`dayLines([], '2026-03-03')\` → \`[]\`` }, starter: `function dayLines(messages, today) {
  
}`, solution: `function dayLines(messages, today) {
  const names = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const before = new Date(Date.parse(today) - 86400000)
    .toISOString()
    .slice(0, 10);
  const out = [];
  let day = '';
  for (const { at, text } of messages) {
    const d = at.slice(0, 10);
    if (d !== day) {
      day = d;
      out.push(
        \`— \${d === today ? 'Today' : d === before ? 'Yesterday' : \`\${Number(d.slice(8))} \${names[Number(d.slice(5, 7)) - 1]}\`} —\`,
      );
    }
    out.push(text);
  }
  return out;
}`, test: `return jsx({"f":"dayLines","args":["[{ at: '2026-03-01T10:00', text: 'a' }, { at: '2026-03-02T09:00', text: 'b' }, { at: '2026-03-02T11:00', text: 'c' }, { at: '2026-03-03T08:00', text: 'd' }], '2026-03-03'","[], '2026-03-03'"]},["[\\"— 1 Mar —\\", \\"a\\", \\"— Yesterday —\\", \\"b\\", \\"c\\", \\"— Today —\\", \\"d\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`mergeChats\`. Phone and computer were both offline. Join two lists of \`{ id, at, text }\`: each \`id\` only once, sorted by \`at\`, equal: by \`id\`. Give the texts.

- \`mergeChats([], [{ id: 'b', at: 1, text: '2' }, { id: 'a', at: 1, text: '1' }])\` → \`["1", "2"]\``, hi: `Function \`mergeChats\` likho. Phone aur computer dono offline the. \`{ id, at, text }\` ki do lists jodo: har \`id\` ek baar, \`at\` se sorted, barabar: \`id\` se. Texts do.

- \`mergeChats([], [{ id: 'b', at: 1, text: '2' }, { id: 'a', at: 1, text: '1' }])\` → \`["1", "2"]\`` }, starter: `function mergeChats(a, b) {
  
}`, solution: `function mergeChats(a, b) {
  return [...new Map([...a, ...b].map((m) => [m.id, m])).values()]
    .sort((x, y) => x.at - y.at || x.id.localeCompare(y.id))
    .map((m) => m.text);
}`, test: `return jsx({"f":"mergeChats","args":["[{ id: 'p1', at: 5, text: 'hi' }, { id: 'p2', at: 9, text: 'bye' }], [{ id: 'c1', at: 7, text: 'tea?' }, { id: 'p1', at: 5, text: 'hi' }]","[], [{ id: 'b', at: 1, text: '2' }, { id: 'a', at: 1, text: '1' }]"]},["[\\"hi\\", \\"tea?\\", \\"bye\\"]","[\\"1\\", \\"2\\"]"]);` } },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** `render()`: `#chats` one button per chat (`Dev<i>2</i>`, no `<i>` for 0; the open one with class `on`), `#who` the name, `#log` the messages: `<p>text</p>` or `<p class="me">text<small>✓</small></p>` (texts with `textContent`!), scrolled to the end. A click on a chat opens it and sets its `unread` to 0.', hi: '**Step 1.** `render()`: `#chats` mein har chat ka button (`Dev<i>2</i>`, 0 par `<i>` nahi; khula `on`), `#who` naam, `#log` messages: `<p>text</p>` ya `<p class="me">text<small>✓</small></p>` (text `textContent` se!), ant tak scroll. Chat par click khole aur `unread` 0 kare.' }, html: `<style data-cs>
@layer base {
  html { background: #dfe7e4; } body { max-width: 460px; margin: auto; color: #14261f; font-family: system-ui, sans-serif; } #chats { display: flex; gap: 8px; padding: 12px; overflow-x: auto; background: #113b34; } #chats button { position: relative; flex: none; padding: 10px 16px; border: 0; border-radius: 14px; background: #1d4f46; color: white; font: inherit; } #chats .on { background: #f2c14e; color: #3b2c02; font-weight: 700; } #chats i { margin-left: 6px; padding: 1px 7px; border-radius: 99px; background: #ff6b57; color: white; font-style: normal; font-size: 13px; }
  header { padding: 12px 16px; background: white; } header small { margin-left: 8px; color: #5b7a70; } #log { display: flex; flex-direction: column; gap: 6px; height: 280px; padding: 14px; overflow-y: auto; } #log p { max-width: 74%; width: fit-content; margin: 0; padding: 9px 13px; border-radius: 4px 16px 16px; background: white; overflow-wrap: anywhere; } #log .me { align-self: end; border-radius: 16px 4px 16px 16px; background: #cdeee1; } #log small { margin-left: 8px; color: #5b7a70; font-size: 12px; } #f { display: flex; gap: 8px; padding: 10px 12px; background: white; } #t { flex: 1; min-width: 0; padding: 12px 16px; border: 0; border-radius: 99px; background: #eef3f1; font: inherit; } #f button { width: 46px; border: 0; border-radius: 50%; background: #113b34; color: white; }
}
</style>
<aside id="chats"></aside>
<section id="room"><header><b id="who"></b><small id="state"></small></header><div id="log"></div><form id="f"><input id="t" placeholder="Message" autocomplete="off"><button aria-label="Send">➤</button></form></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const chats = {
  Asha: {
    unread: 0,
    messages: [{ id: 1, me: false, text: 'Tea at five?', state: '' }],
  },
  Dev: {
    unread: 2,
    messages: [
      { id: 2, me: false, text: 'Did you see it?', state: '' },
      { id: 3, me: false, text: 'Call me', state: '' },
    ],
  },
};
let open = 'Asha';
let next = 100;
let online = true;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const chats = {
  Asha: {
    unread: 0,
    messages: [{ id: 1, me: false, text: 'Tea at five?', state: '' }],
  },
  Dev: {
    unread: 2,
    messages: [
      { id: 2, me: false, text: 'Did you see it?', state: '' },
      { id: 3, me: false, text: 'Call me', state: '' },
    ],
  },
};
let open = 'Asha';
let next = 100;
let online = true;

function render() {
  $('#chats').innerHTML = Object.entries(chats)
    .map(
      ([name, c]) =>
        \`<button class="\${name === open ? 'on' : ''}">\${name}\${c.unread ? \`<i>\${c.unread}</i>\` : ''}</button>\`,
    )
    .join('');
  $('#who').textContent = open;
  $('#log').replaceChildren(
    ...chats[open].messages.map((m) => {
      const p = document.createElement('p');
      p.textContent = m.text;
      if (m.me) {
        p.className = 'me';
        p.append(
          Object.assign(document.createElement('small'), {
            textContent: m.state,
          }),
        );
      }
      return p;
    }),
  );
  $('#log').scrollTop = $('#log').scrollHeight;
}
$('#chats').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = b.firstChild.textContent;
  chats[open].unread = 0;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#chats button'), see('#who'), see('#log p')]"],["click","#chats button:nth-child(2)"],["x","[see('#who'), document.querySelectorAll('#chats i').length, see('#log p')]"]]},["[[\\"Asha\\", \\"Dev2\\"], \\"Asha\\", \\"Tea at five?\\"]","[\\"Dev\\", 0, [\\"Did you see it?\\", \\"Call me\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** **Sending with a queue.** `send(text)` adds my message at once with the state `🕓`. `flush()` goes through all waiting messages **in order**: only if `online`, each becomes `✓` and after 60 ms `✓✓`. Sending calls `flush()`. The form sends the trimmed text to `open` (nothing if empty).', hi: '**Step 2.** **Queue ke saath bhejna.** `send(text)` mera message turant state `🕓` ke saath jode. `flush()` saare waiting messages **order mein**: sirf `online` ho toh har ek `✓`, 60 ms baad `✓✓`. Bhejna `flush()` call kare. Form trimmed text `open` ko bheje (khaali nahi).' }, html: `<style data-cs>
@layer base {
  html { background: #dfe7e4; } body { max-width: 460px; margin: auto; color: #14261f; font-family: system-ui, sans-serif; } #chats { display: flex; gap: 8px; padding: 12px; overflow-x: auto; background: #113b34; } #chats button { position: relative; flex: none; padding: 10px 16px; border: 0; border-radius: 14px; background: #1d4f46; color: white; font: inherit; } #chats .on { background: #f2c14e; color: #3b2c02; font-weight: 700; } #chats i { margin-left: 6px; padding: 1px 7px; border-radius: 99px; background: #ff6b57; color: white; font-style: normal; font-size: 13px; }
  header { padding: 12px 16px; background: white; } header small { margin-left: 8px; color: #5b7a70; } #log { display: flex; flex-direction: column; gap: 6px; height: 280px; padding: 14px; overflow-y: auto; } #log p { max-width: 74%; width: fit-content; margin: 0; padding: 9px 13px; border-radius: 4px 16px 16px; background: white; overflow-wrap: anywhere; } #log .me { align-self: end; border-radius: 16px 4px 16px 16px; background: #cdeee1; } #log small { margin-left: 8px; color: #5b7a70; font-size: 12px; } #f { display: flex; gap: 8px; padding: 10px 12px; background: white; } #t { flex: 1; min-width: 0; padding: 12px 16px; border: 0; border-radius: 99px; background: #eef3f1; font: inherit; } #f button { width: 46px; border: 0; border-radius: 50%; background: #113b34; color: white; }
}
</style>
<aside id="chats"></aside>
<section id="room"><header><b id="who"></b><small id="state"></small></header><div id="log"></div><form id="f"><input id="t" placeholder="Message" autocomplete="off"><button aria-label="Send">➤</button></form></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const chats = {
  Asha: {
    unread: 0,
    messages: [{ id: 1, me: false, text: 'Tea at five?', state: '' }],
  },
  Dev: {
    unread: 2,
    messages: [
      { id: 2, me: false, text: 'Did you see it?', state: '' },
      { id: 3, me: false, text: 'Call me', state: '' },
    ],
  },
};
let open = 'Asha';
let next = 100;
let online = true;

function render() {
  $('#chats').innerHTML = Object.entries(chats)
    .map(
      ([name, c]) =>
        \`<button class="\${name === open ? 'on' : ''}">\${name}\${c.unread ? \`<i>\${c.unread}</i>\` : ''}</button>\`,
    )
    .join('');
  $('#who').textContent = open;
  $('#log').replaceChildren(
    ...chats[open].messages.map((m) => {
      const p = document.createElement('p');
      p.textContent = m.text;
      if (m.me) {
        p.className = 'me';
        p.append(
          Object.assign(document.createElement('small'), {
            textContent: m.state,
          }),
        );
      }
      return p;
    }),
  );
  $('#log').scrollTop = $('#log').scrollHeight;
}
$('#chats').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = b.firstChild.textContent;
  chats[open].unread = 0;
  render();
});
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const chats = {
  Asha: {
    unread: 0,
    messages: [{ id: 1, me: false, text: 'Tea at five?', state: '' }],
  },
  Dev: {
    unread: 2,
    messages: [
      { id: 2, me: false, text: 'Did you see it?', state: '' },
      { id: 3, me: false, text: 'Call me', state: '' },
    ],
  },
};
let open = 'Asha';
let next = 100;
let online = true;

function render() {
  $('#chats').innerHTML = Object.entries(chats)
    .map(
      ([name, c]) =>
        \`<button class="\${name === open ? 'on' : ''}">\${name}\${c.unread ? \`<i>\${c.unread}</i>\` : ''}</button>\`,
    )
    .join('');
  $('#who').textContent = open;
  $('#log').replaceChildren(
    ...chats[open].messages.map((m) => {
      const p = document.createElement('p');
      p.textContent = m.text;
      if (m.me) {
        p.className = 'me';
        p.append(
          Object.assign(document.createElement('small'), {
            textContent: m.state,
          }),
        );
      }
      return p;
    }),
  );
  $('#log').scrollTop = $('#log').scrollHeight;
}
$('#chats').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = b.firstChild.textContent;
  chats[open].unread = 0;
  render();
});
render();

function flush() {
  if (!online) return;
  for (const c of Object.values(chats)) {
    for (const m of c.messages) {
      if (m.state !== '🕓') continue;
      m.state = '✓';
      setTimeout(() => {
        m.state = '✓✓';
        render();
      }, 60);
    }
  }
  render();
}
function send(text) {
  chats[open].messages.push({ id: next++, me: true, text, state: '🕓' });
  render();
  flush();
}
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (text) send(text);
  $('#t').value = '';
});`, test: `return jsx({"do":[["input","#t","Yes <b>!</b>"],["submit","#f"],["submit","#f"],["see",".me"],["wait","150"],["see",".me"],["x","(() => { online = false; send('Are you there?'); return see('.me small'); })()"],["x","(async () => { online = true; flush(); await new Promise((r) => setTimeout(r, 120)); return see('.me small'); })()"]]},["\\"Yes <b>!</b>✓\\"","\\"Yes <b>!</b>✓✓\\"","[\\"✓✓\\", \\"🕓\\"]","[\\"✓✓\\", \\"✓✓\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** **Receiving.** `receive(from, text)`: in the open chat it appears; in another one `unread` goes up. That chat moves to the front of `#chats` (build the object anew: the key order counts), and `document.title` shows all unread ones as `(3) Chat`, for 0 only `Chat`.', hi: '**Step 3.** **Paana.** `receive(from, text)`: khule chat mein dikhe; doosre mein `unread` badhe. Wo chat `#chats` mein sabse aage (object naya banao: key order ginta hai), `document.title` saare unread `(3) Chat`, 0 par sirf `Chat`.' }, html: `<style data-cs>
@layer base {
  html { background: #dfe7e4; } body { max-width: 460px; margin: auto; color: #14261f; font-family: system-ui, sans-serif; } #chats { display: flex; gap: 8px; padding: 12px; overflow-x: auto; background: #113b34; } #chats button { position: relative; flex: none; padding: 10px 16px; border: 0; border-radius: 14px; background: #1d4f46; color: white; font: inherit; } #chats .on { background: #f2c14e; color: #3b2c02; font-weight: 700; } #chats i { margin-left: 6px; padding: 1px 7px; border-radius: 99px; background: #ff6b57; color: white; font-style: normal; font-size: 13px; }
  header { padding: 12px 16px; background: white; } header small { margin-left: 8px; color: #5b7a70; } #log { display: flex; flex-direction: column; gap: 6px; height: 280px; padding: 14px; overflow-y: auto; } #log p { max-width: 74%; width: fit-content; margin: 0; padding: 9px 13px; border-radius: 4px 16px 16px; background: white; overflow-wrap: anywhere; } #log .me { align-self: end; border-radius: 16px 4px 16px 16px; background: #cdeee1; } #log small { margin-left: 8px; color: #5b7a70; font-size: 12px; } #f { display: flex; gap: 8px; padding: 10px 12px; background: white; } #t { flex: 1; min-width: 0; padding: 12px 16px; border: 0; border-radius: 99px; background: #eef3f1; font: inherit; } #f button { width: 46px; border: 0; border-radius: 50%; background: #113b34; color: white; }
}
</style>
<aside id="chats"></aside>
<section id="room"><header><b id="who"></b><small id="state"></small></header><div id="log"></div><form id="f"><input id="t" placeholder="Message" autocomplete="off"><button aria-label="Send">➤</button></form></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const chats = {
  Asha: {
    unread: 0,
    messages: [{ id: 1, me: false, text: 'Tea at five?', state: '' }],
  },
  Dev: {
    unread: 2,
    messages: [
      { id: 2, me: false, text: 'Did you see it?', state: '' },
      { id: 3, me: false, text: 'Call me', state: '' },
    ],
  },
};
let open = 'Asha';
let next = 100;
let online = true;

function render() {
  $('#chats').innerHTML = Object.entries(chats)
    .map(
      ([name, c]) =>
        \`<button class="\${name === open ? 'on' : ''}">\${name}\${c.unread ? \`<i>\${c.unread}</i>\` : ''}</button>\`,
    )
    .join('');
  $('#who').textContent = open;
  $('#log').replaceChildren(
    ...chats[open].messages.map((m) => {
      const p = document.createElement('p');
      p.textContent = m.text;
      if (m.me) {
        p.className = 'me';
        p.append(
          Object.assign(document.createElement('small'), {
            textContent: m.state,
          }),
        );
      }
      return p;
    }),
  );
  $('#log').scrollTop = $('#log').scrollHeight;
}
$('#chats').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = b.firstChild.textContent;
  chats[open].unread = 0;
  render();
});
render();

function flush() {
  if (!online) return;
  for (const c of Object.values(chats)) {
    for (const m of c.messages) {
      if (m.state !== '🕓') continue;
      m.state = '✓';
      setTimeout(() => {
        m.state = '✓✓';
        render();
      }, 60);
    }
  }
  render();
}
function send(text) {
  chats[open].messages.push({ id: next++, me: true, text, state: '🕓' });
  render();
  flush();
}
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (text) send(text);
  $('#t').value = '';
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const chats = {
  Asha: {
    unread: 0,
    messages: [{ id: 1, me: false, text: 'Tea at five?', state: '' }],
  },
  Dev: {
    unread: 2,
    messages: [
      { id: 2, me: false, text: 'Did you see it?', state: '' },
      { id: 3, me: false, text: 'Call me', state: '' },
    ],
  },
};
let open = 'Asha';
let next = 100;
let online = true;

function render() {
  $('#chats').innerHTML = Object.entries(chats)
    .map(
      ([name, c]) =>
        \`<button class="\${name === open ? 'on' : ''}">\${name}\${c.unread ? \`<i>\${c.unread}</i>\` : ''}</button>\`,
    )
    .join('');
  $('#who').textContent = open;
  $('#log').replaceChildren(
    ...chats[open].messages.map((m) => {
      const p = document.createElement('p');
      p.textContent = m.text;
      if (m.me) {
        p.className = 'me';
        p.append(
          Object.assign(document.createElement('small'), {
            textContent: m.state,
          }),
        );
      }
      return p;
    }),
  );
  $('#log').scrollTop = $('#log').scrollHeight;
}
$('#chats').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = b.firstChild.textContent;
  chats[open].unread = 0;
  render();
});
render();

function flush() {
  if (!online) return;
  for (const c of Object.values(chats)) {
    for (const m of c.messages) {
      if (m.state !== '🕓') continue;
      m.state = '✓';
      setTimeout(() => {
        m.state = '✓✓';
        render();
      }, 60);
    }
  }
  render();
}
function send(text) {
  chats[open].messages.push({ id: next++, me: true, text, state: '🕓' });
  render();
  flush();
}
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (text) send(text);
  $('#t').value = '';
});

function receive(from, text) {
  const c = chats[from] ?? { unread: 0, messages: [] };
  c.messages.push({ id: next++, me: false, text, state: '' });
  if (from !== open) c.unread++;
  const others = Object.entries(chats).filter(([name]) => name !== from);
  for (const [name] of others) delete chats[name];
  chats[from] = c;
  Object.assign(chats, Object.fromEntries(others));
  const n = Object.values(chats).reduce((s, x) => s + x.unread, 0);
  document.title = n ? \`(\${n}) Chat\` : 'Chat';
  render();
}`, test: `return jsx({"do":[["x","(() => { receive('Dev', 'Hello??'); return [see('#chats button'), document.title, see('#log p').length ?? 1]; })()"],["x","(() => { receive('Zoya', 'New here'); return [see('#chats button'), document.title]; })()"],["x","(() => { receive('Asha', 'Come!'); return [see('#log p'), Object.keys(chats)[0]]; })()"]]},["[[\\"Dev3\\", \\"Asha\\"], \\"(3) Chat\\", 12]","[[\\"Zoya1\\", \\"Dev3\\", \\"Asha\\"], \\"(4) Chat\\"]","[[\\"Tea at five?\\", \\"Come!\\"], \\"Asha\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** **"typing …"**. While I type, a WebSocket (`wss://practice/chat`) gets `{ "type": "typing" }`, but at most once per 300 ms (*throttle*). `showTyping()` writes `typing …` into `#state` and removes it 150 ms after the last call.', hi: '**Step 4.** **"typing …"**. Mere likhte waqt WebSocket (`wss://practice/chat`) ko `{ "type": "typing" }`, par 300 ms mein max ek baar (*throttle*). `showTyping()` `#state` mein `typing …` likhe, aakhri call ke 150 ms baad hataye.' }, html: `<style data-cs>
@layer base {
  html { background: #dfe7e4; } body { max-width: 460px; margin: auto; color: #14261f; font-family: system-ui, sans-serif; } #chats { display: flex; gap: 8px; padding: 12px; overflow-x: auto; background: #113b34; } #chats button { position: relative; flex: none; padding: 10px 16px; border: 0; border-radius: 14px; background: #1d4f46; color: white; font: inherit; } #chats .on { background: #f2c14e; color: #3b2c02; font-weight: 700; } #chats i { margin-left: 6px; padding: 1px 7px; border-radius: 99px; background: #ff6b57; color: white; font-style: normal; font-size: 13px; }
  header { padding: 12px 16px; background: white; } header small { margin-left: 8px; color: #5b7a70; } #log { display: flex; flex-direction: column; gap: 6px; height: 280px; padding: 14px; overflow-y: auto; } #log p { max-width: 74%; width: fit-content; margin: 0; padding: 9px 13px; border-radius: 4px 16px 16px; background: white; overflow-wrap: anywhere; } #log .me { align-self: end; border-radius: 16px 4px 16px 16px; background: #cdeee1; } #log small { margin-left: 8px; color: #5b7a70; font-size: 12px; } #f { display: flex; gap: 8px; padding: 10px 12px; background: white; } #t { flex: 1; min-width: 0; padding: 12px 16px; border: 0; border-radius: 99px; background: #eef3f1; font: inherit; } #f button { width: 46px; border: 0; border-radius: 50%; background: #113b34; color: white; }
}
</style>
<aside id="chats"></aside>
<section id="room"><header><b id="who"></b><small id="state"></small></header><div id="log"></div><form id="f"><input id="t" placeholder="Message" autocomplete="off"><button aria-label="Send">➤</button></form></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const chats = {
  Asha: {
    unread: 0,
    messages: [{ id: 1, me: false, text: 'Tea at five?', state: '' }],
  },
  Dev: {
    unread: 2,
    messages: [
      { id: 2, me: false, text: 'Did you see it?', state: '' },
      { id: 3, me: false, text: 'Call me', state: '' },
    ],
  },
};
let open = 'Asha';
let next = 100;
let online = true;

function render() {
  $('#chats').innerHTML = Object.entries(chats)
    .map(
      ([name, c]) =>
        \`<button class="\${name === open ? 'on' : ''}">\${name}\${c.unread ? \`<i>\${c.unread}</i>\` : ''}</button>\`,
    )
    .join('');
  $('#who').textContent = open;
  $('#log').replaceChildren(
    ...chats[open].messages.map((m) => {
      const p = document.createElement('p');
      p.textContent = m.text;
      if (m.me) {
        p.className = 'me';
        p.append(
          Object.assign(document.createElement('small'), {
            textContent: m.state,
          }),
        );
      }
      return p;
    }),
  );
  $('#log').scrollTop = $('#log').scrollHeight;
}
$('#chats').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = b.firstChild.textContent;
  chats[open].unread = 0;
  render();
});
render();

function flush() {
  if (!online) return;
  for (const c of Object.values(chats)) {
    for (const m of c.messages) {
      if (m.state !== '🕓') continue;
      m.state = '✓';
      setTimeout(() => {
        m.state = '✓✓';
        render();
      }, 60);
    }
  }
  render();
}
function send(text) {
  chats[open].messages.push({ id: next++, me: true, text, state: '🕓' });
  render();
  flush();
}
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (text) send(text);
  $('#t').value = '';
});

function receive(from, text) {
  const c = chats[from] ?? { unread: 0, messages: [] };
  c.messages.push({ id: next++, me: false, text, state: '' });
  if (from !== open) c.unread++;
  const others = Object.entries(chats).filter(([name]) => name !== from);
  for (const [name] of others) delete chats[name];
  chats[from] = c;
  Object.assign(chats, Object.fromEntries(others));
  const n = Object.values(chats).reduce((s, x) => s + x.unread, 0);
  document.title = n ? \`(\${n}) Chat\` : 'Chat';
  render();
}

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const chats = {
  Asha: {
    unread: 0,
    messages: [{ id: 1, me: false, text: 'Tea at five?', state: '' }],
  },
  Dev: {
    unread: 2,
    messages: [
      { id: 2, me: false, text: 'Did you see it?', state: '' },
      { id: 3, me: false, text: 'Call me', state: '' },
    ],
  },
};
let open = 'Asha';
let next = 100;
let online = true;

function render() {
  $('#chats').innerHTML = Object.entries(chats)
    .map(
      ([name, c]) =>
        \`<button class="\${name === open ? 'on' : ''}">\${name}\${c.unread ? \`<i>\${c.unread}</i>\` : ''}</button>\`,
    )
    .join('');
  $('#who').textContent = open;
  $('#log').replaceChildren(
    ...chats[open].messages.map((m) => {
      const p = document.createElement('p');
      p.textContent = m.text;
      if (m.me) {
        p.className = 'me';
        p.append(
          Object.assign(document.createElement('small'), {
            textContent: m.state,
          }),
        );
      }
      return p;
    }),
  );
  $('#log').scrollTop = $('#log').scrollHeight;
}
$('#chats').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = b.firstChild.textContent;
  chats[open].unread = 0;
  render();
});
render();

function flush() {
  if (!online) return;
  for (const c of Object.values(chats)) {
    for (const m of c.messages) {
      if (m.state !== '🕓') continue;
      m.state = '✓';
      setTimeout(() => {
        m.state = '✓✓';
        render();
      }, 60);
    }
  }
  render();
}
function send(text) {
  chats[open].messages.push({ id: next++, me: true, text, state: '🕓' });
  render();
  flush();
}
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#t').value.trim();
  if (text) send(text);
  $('#t').value = '';
});

function receive(from, text) {
  const c = chats[from] ?? { unread: 0, messages: [] };
  c.messages.push({ id: next++, me: false, text, state: '' });
  if (from !== open) c.unread++;
  const others = Object.entries(chats).filter(([name]) => name !== from);
  for (const [name] of others) delete chats[name];
  chats[from] = c;
  Object.assign(chats, Object.fromEntries(others));
  const n = Object.values(chats).reduce((s, x) => s + x.unread, 0);
  document.title = n ? \`(\${n}) Chat\` : 'Chat';
  render();
}

const socket = new WebSocket('wss://practice/chat');
let lastSent = -Infinity;
$('#t').addEventListener('input', () => {
  if (
    socket.readyState !== WebSocket.OPEN ||
    performance.now() - lastSent < 300
  )
    return;
  lastSent = performance.now();
  socket.send(JSON.stringify({ type: 'typing' }));
});
let quiet;
function showTyping() {
  $('#state').textContent = 'typing …';
  clearTimeout(quiet);
  quiet = setTimeout(() => {
    $('#state').textContent = '';
  }, 150);
}`, test: `return jsx({"do":[["wait","80"],["x","(async () => { const sent = []; const old = socket.send.bind(socket); socket.send = (d) => { sent.push(d); old(d); }; const t = document.querySelector('#t'); const type = () => t.dispatchEvent(new Event('input')); type(); type(); type(); await new Promise((r) => setTimeout(r, 380)); type(); return sent; })()"],["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); showTyping(); await wait(90); showTyping(); await wait(90); const a = see('#state'); await wait(130); return [a, see('#state')]; })()"]]},["[\\"{\\\\\\"type\\\\\\":\\\\\\"typing\\\\\\"}\\", \\"{\\\\\\"type\\\\\\":\\\\\\"typing\\\\\\"}\\"]","[\\"typing …\\", \\"\\"]"]);` } },
    { en: '**End-to-end encryption**: the message is locked on my phone and unlocked only on yours; the server passes on something that it cannot read. In the browser `crypto.subtle` can do that:', hi: '**End-to-end encryption**: message mere phone par lock, sirf tumhare par khulta hai; server aisi cheez aage bhejta hai jo padh nahi sakta. Browser mein `crypto.subtle` se:' },
    { title: { en: 'Two people, one secret, nobody else can read it', hi: 'Do log, ek raaz, koi aur nahi padh sakta' }, code: `const make = () => crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']);
const mia = await make();
const dev = await make();

// each one takes the own private key and the PUBLIC key of the other: the same result
const secret = (mine, theirs) => crypto.subtle.deriveKey({ name: 'ECDH', public: theirs }, mine, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
const keyMia = await secret(mia.privateKey, dev.publicKey);
const keyDev = await secret(dev.privateKey, mia.publicKey);

const iv = crypto.getRandomValues(new Uint8Array(12));
const locked = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, keyMia, new TextEncoder().encode('Tea at five'));
console.log('the server sees', locked.byteLength, 'bytes');
const text = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, keyDev, locked);
console.log('Dev reads:', new TextDecoder().decode(text));` },
    { how: { en: 'Only the **public** keys travel over the network. From them nobody can calculate the secret.', hi: 'Network par sirf **public** keys jaati hain. Unse koi raaz calculate nahi kar sakta.' } },
  ],
};
