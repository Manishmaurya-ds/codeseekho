export default {
  id: 'js-br-storage',
  title: { en: 'Remember things: localStorage, sessionStorage, cookies', hi: 'Yaad rakhna: localStorage, sessionStorage, cookies' },
  blocks: [
    { en: `Variables are gone when the page is closed. These remain:

| | How long | How much | Goes to the server? |
|---|---|---|---|
| \`localStorage\` | until it is deleted | about 5 MB | no |
| \`sessionStorage\` | until the tab is closed | about 5 MB | no |
| cookies | as you say | 4 KB each | **yes, with every request** |
| IndexedDB | until it is deleted | very much | no |

\`localStorage.setItem('theme', 'dark')\`, \`getItem('theme')\` (\`null\` if it is not there), \`removeItem\`, \`clear()\`.

Only **text** can be stored. Objects: \`JSON.stringify\` when writing, \`JSON.parse\` when reading. Reading may fail (somebody changed it, private mode), so use a default value and \`try\`.

**Never** store passwords or secret tokens there: every script on the page can read it.`, hi: `Page band hote hi variables gaye. Ye rehte hain:

| | Kab tak | Kitna | Server ko jaata hai? |
|---|---|---|---|
| \`localStorage\` | delete hone tak | lagbhag 5 MB | nahi |
| \`sessionStorage\` | tab band hone tak | lagbhag 5 MB | nahi |
| cookies | jaisa tum kaho | 4 KB har ek | **haan, har request ke saath** |
| IndexedDB | delete hone tak | bahut zyada | nahi |

\`localStorage.setItem('theme', 'dark')\`, \`getItem('theme')\` (na ho toh \`null\`), \`removeItem\`, \`clear()\`.

Sirf **text** store hota hai. Objects: likhte waqt \`JSON.stringify\`, padhte waqt \`JSON.parse\`. Padhna fail ho sakta hai (kisi ne badla, private mode), isliye default value aur \`try\`.

Passwords ya secret tokens **kabhi** wahan mat rakho: page ka har script padh sakta hai.` },
    { title: { en: 'Text and objects', hi: 'Text aur objects' }, code: `localStorage.setItem('visits', 1);
console.log(localStorage.getItem('visits'), typeof localStorage.getItem('visits'));
console.log(localStorage.getItem('nothing'));

const settings = { theme: 'dark', size: 18 };
localStorage.setItem('settings', JSON.stringify(settings));
console.log(JSON.parse(localStorage.getItem('settings')).size);
console.log(localStorage.length, localStorage.key(0));
localStorage.removeItem('visits');` },
    { warn: { en: `\`localStorage.setItem('user', { name: 'Asha' })\` stores the text \`[object Object]\`. The data is lost.`, hi: `\`localStorage.setItem('user', { name: 'Asha' })\` text \`[object Object]\` store karta hai. Data gaya.` } },
    { exercise: { task: { en: 'Write `save(key, value)` and `load(key, fallback)`: any value, stored as JSON. If nothing is there or the text is broken, `load` gives `fallback`.', hi: '`save(key, value)` aur `load(key, fallback)` likho: koi bhi value, JSON mein. Kuch na ho ya text toota ho toh `load` `fallback` de.' }, html: `<style data-cs>
@layer base {
  body.dark { background: #0f172a; color: #e2e8f0; } textarea { display: block; margin-top: 12px; width: 260px; height: 80px; }
}
</style>
<h2 id="hello"></h2><button id="dark">Dark mode</button><textarea id="note" placeholder="Note"></textarea>`, starter: '', solution: `function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}`, test: `return jsx({"do":[["x","(() => { save('a', { b: [1, 2] }); return load('a', 0); })()"],["x","load('missing', 'none')"],["x","(() => { localStorage.setItem('x', '{broken'); return load('x', []); })()"]]},["{ b: [1, 2] }","\\"none\\"","[]"]);` } },
    { exercise: { task: { en: 'Count the visits in `localStorage` (key `visits`) and show `Visit number 1` in `#hello`.', hi: '`localStorage` (key `visits`) mein visits gino, `#hello` mein `Visit number 1`.' }, html: `<style data-cs>
@layer base {
  body.dark { background: #0f172a; color: #e2e8f0; } textarea { display: block; margin-top: 12px; width: 260px; height: 80px; }
}
</style>
<h2 id="hello"></h2><button id="dark">Dark mode</button><textarea id="note" placeholder="Note"></textarea>`, starter: '', solution: `const visits = Number(localStorage.getItem('visits') ?? 0) + 1;
localStorage.setItem('visits', visits);
document.querySelector('#hello').textContent = \`Visit number \${visits}\`;`, test: `return jsx({"do":[["see","#hello"],["x","localStorage.getItem('visits')"]]},["\\"Visit number 1\\"","\\"1\\""]);` } },
    { exercise: { task: { en: '`#dark` switches the class `dark` on `body` and remembers it under `theme` (`dark` or `light`). At the start, a stored `dark` must be used: write a function `start()` that does this, and call it.', hi: '`#dark` `body` par class `dark` switch kare aur `theme` (`dark` ya `light`) mein yaad rakhe. Shuru mein stored `dark` lage: function `start()` likho aur bulao.' }, html: `<style data-cs>
@layer base {
  body.dark { background: #0f172a; color: #e2e8f0; } textarea { display: block; margin-top: 12px; width: 260px; height: 80px; }
}
</style>
<h2 id="hello"></h2><button id="dark">Dark mode</button><textarea id="note" placeholder="Note"></textarea>`, starter: '', solution: `function start() {
  document.body.classList.toggle(
    'dark',
    localStorage.getItem('theme') === 'dark',
  );
}
document.querySelector('#dark').addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});
start();`, test: `return jsx({"do":[["click","#dark"],["x","[document.body.className, localStorage.getItem('theme')]"],["click","#dark"],["x","[document.body.classList.contains('dark'), localStorage.getItem('theme')]"],["x","(() => { localStorage.setItem('theme', 'dark'); start(); return document.body.classList.contains('dark'); })()"]]},["[\\"dark\\", \\"dark\\"]","[false, \\"light\\"]","true"]);` } },
    { exercise: { task: { en: 'The text in `#note` is stored under `note` with each `input`. A function `restore()` puts it back.', hi: '`#note` ka text har `input` par `note` mein store ho. Function `restore()` use wapas laaye.' }, html: `<style data-cs>
@layer base {
  body.dark { background: #0f172a; color: #e2e8f0; } textarea { display: block; margin-top: 12px; width: 260px; height: 80px; }
}
</style>
<h2 id="hello"></h2><button id="dark">Dark mode</button><textarea id="note" placeholder="Note"></textarea>`, starter: '', solution: `const note = document.querySelector('#note');
note.addEventListener('input', () =>
  localStorage.setItem('note', note.value),
);
function restore() {
  note.value = localStorage.getItem('note') ?? '';
}
restore();`, test: `return jsx({"do":[["type","#note","Milk"],["x","localStorage.getItem('note')"],["x","(() => { document.querySelector('#note').value = ''; restore(); return document.querySelector('#note').value; })()"]]},["\\"Milk\\"","\\"Milk\\""]);` } },
    { exercise: { task: { en: 'Write `saveFor(key, value, ms)` and `loadFresh(key)`: the value is only valid for `ms` milliseconds; afterwards `loadFresh` gives `null` and deletes it.', hi: '`saveFor(key, value, ms)` aur `loadFresh(key)`: value sirf `ms` milliseconds valid; baad mein `loadFresh` `null` de aur delete kare.' }, html: `<style data-cs>
@layer base {
  body.dark { background: #0f172a; color: #e2e8f0; } textarea { display: block; margin-top: 12px; width: 260px; height: 80px; }
}
</style>
<h2 id="hello"></h2><button id="dark">Dark mode</button><textarea id="note" placeholder="Note"></textarea>`, starter: '', solution: `function saveFor(key, value, ms) {
  localStorage.setItem(
    key,
    JSON.stringify({ value, until: Date.now() + ms }),
  );
}
function loadFresh(key) {
  const item = JSON.parse(localStorage.getItem(key));
  if (!item) return null;
  if (Date.now() >= item.until) {
    localStorage.removeItem(key);
    return null;
  }
  return item.value;
}`, test: `return jsx({"do":[["x","(() => { saveFor('a', 5, 60000); return loadFresh('a'); })()"],["x","(() => { saveFor('b', 5, -1); return [loadFresh(\\"b\\"), localStorage.getItem(\\"b\\")].every((x) => x === null); })()"],["x","loadFresh('zzz') === null"]]},["5","true","true"]);` } },
    { exercise: { task: { en: `Write the function \`getCookie\`. Take one value out of a cookie text such as \`'lang=hi; theme=dark'\` (that is how \`document.cookie\` looks). Decode it with \`decodeURIComponent\`; not there: \`null\`.

- \`getCookie('lang=hi; theme=dark', 'theme')\` → \`"dark"\`
- \`getCookie('name=Asha%20Rao', 'name')\` → \`"Asha Rao"\``, hi: `Function \`getCookie\` likho. Cookie text \`'lang=hi; theme=dark'\` (\`document.cookie\` aisa hota hai) se ek value. \`decodeURIComponent\` se decode; na ho: \`null\`.

- \`getCookie('lang=hi; theme=dark', 'theme')\` → \`"dark"\`
- \`getCookie('name=Asha%20Rao', 'name')\` → \`"Asha Rao"\`` }, html: `<style data-cs>
@layer base {
  body.dark { background: #0f172a; color: #e2e8f0; } textarea { display: block; margin-top: 12px; width: 260px; height: 80px; }
}
</style>
<h2 id="hello"></h2><button id="dark">Dark mode</button><textarea id="note" placeholder="Note"></textarea>`, starter: `function getCookie(text, name) {
  
}`, solution: `function getCookie(text, name) {
  for (const part of text.split('; ')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i) === name)
      return decodeURIComponent(part.slice(i + 1));
  }
  return null;
}`, test: `return jsx({"f":"getCookie","args":["'lang=hi; theme=dark', 'theme'","'name=Asha%20Rao', 'name'","'', 'x'","'theme=a=b', 'theme'"]},["\\"dark\\"","\\"Asha Rao\\"","null","\\"a=b\\""]);` } },
    { exercise: { task: { en: `Write the function \`makeCookie\`. Build the text for a cookie: name, value (\`encodeURIComponent\`), \`Path=/\`, \`Max-Age\` from days, \`SameSite=Lax\`.

- \`makeCookie('lang', 'hi', 30)\` → \`"lang=hi; Path=/; Max-Age=2592000; SameSite=Lax"\`
- \`makeCookie('name', 'Asha Rao', 1)\` → \`"name=Asha%20Rao; Path=/; Max-Age=86400; SameSite=Lax"\``, hi: `Function \`makeCookie\` likho. Cookie ka text: naam, value (\`encodeURIComponent\`), \`Path=/\`, days se \`Max-Age\`, \`SameSite=Lax\`.

- \`makeCookie('lang', 'hi', 30)\` → \`"lang=hi; Path=/; Max-Age=2592000; SameSite=Lax"\`
- \`makeCookie('name', 'Asha Rao', 1)\` → \`"name=Asha%20Rao; Path=/; Max-Age=86400; SameSite=Lax"\`` }, html: `<style data-cs>
@layer base {
  body.dark { background: #0f172a; color: #e2e8f0; } textarea { display: block; margin-top: 12px; width: 260px; height: 80px; }
}
</style>
<h2 id="hello"></h2><button id="dark">Dark mode</button><textarea id="note" placeholder="Note"></textarea>`, starter: `function makeCookie(name, value, days) {
  
}`, solution: `function makeCookie(name, value, days) {
  return \`\${name}=\${encodeURIComponent(value)}; Path=/; Max-Age=\${days * 86400}; SameSite=Lax\`;
}`, test: `return jsx({"f":"makeCookie","args":["'lang', 'hi', 30","'name', 'Asha Rao', 1"]},["\\"lang=hi; Path=/; Max-Age=2592000; SameSite=Lax\\"","\\"name=Asha%20Rao; Path=/; Max-Age=86400; SameSite=Lax\\""]);` } },
    { quiz: [{ q: { en: 'Where do you keep the login token of a bank safest?', hi: 'Bank ka login token sabse safe kahan?' }, options: ['`localStorage`', '`sessionStorage`', { en: 'In an `HttpOnly` cookie set by the server', hi: 'Server ke `HttpOnly` cookie mein' }], answer: 2, why: { en: `Such a cookie cannot be read by any script, also not by an attacker's.`, hi: 'Aisa cookie koi script nahi padh sakta, hamlawar ka bhi nahi.' } }] },
  ],
};
