export default {
  id: 'js-big-drive',
  title: { en: 'Files in the cloud (like Google Drive, Dropbox)', hi: 'Cloud mein files (Google Drive, Dropbox jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`freeName\`. A name that exists already gets a number: \`photo.jpg\` → \`photo (1).jpg\`, then \`photo (2).jpg\`; files without an ending as well.

- \`freeName('photo.jpg', ['photo.jpg', 'photo (1).jpg'])\` → \`"photo (2).jpg"\`
- \`freeName('notes', ['notes'])\` → \`"notes (1)"\``, hi: `Function \`freeName\` likho. Naam pehle se ho toh number: \`photo.jpg\` → \`photo (1).jpg\`, phir \`photo (2).jpg\`; bina ending wali files bhi.

- \`freeName('photo.jpg', ['photo.jpg', 'photo (1).jpg'])\` → \`"photo (2).jpg"\`
- \`freeName('notes', ['notes'])\` → \`"notes (1)"\`` }, starter: `function freeName(name, taken) {
  
}`, solution: `function freeName(name, taken) {
  if (!taken.includes(name)) return name;
  const dot = name.lastIndexOf('.');
  const [base, end] =
    dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ''];
  for (let i = 1; ; i++)
    if (!taken.includes(\`\${base} (\${i})\${end}\`))
      return \`\${base} (\${i})\${end}\`;
}`, test: `return jsx({"f":"freeName","args":["'photo.jpg', ['photo.jpg', 'photo (1).jpg']","'notes', ['notes']","'a.txt', []"]},["\\"photo (2).jpg\\"","\\"notes (1)\\"","\\"a.txt\\""]);` } },
    { exercise: { task: { en: `Write the function \`mayOpen\`. Rights go down the tree. \`items\` = \`{ id: { parent, share: { mia: 'edit' } } }\`. What may \`who\` do with \`id\`? The nearest entry on the way up counts: \`'edit'\`, \`'view'\` or \`'no'\`.

- \`mayOpen({ root: { parent: null, share: {} }, c: { parent: 'root', share: { mia: 'edit' } } }, 'c', 'mia')\` → \`"edit"\`
- \`mayOpen({ root: { parent: null, share: {} } }, 'root', 'dev')\` → \`"no"\``, hi: `Function \`mayOpen\` likho. Rights tree mein neeche jaate hain. \`items\` = \`{ id: { parent, share: { mia: 'edit' } } }\`. \`who\` \`id\` ke saath kya kar sakta hai? Upar ke raaste ki sabse paas wali entry: \`'edit'\`, \`'view'\` ya \`'no'\`.

- \`mayOpen({ root: { parent: null, share: {} }, c: { parent: 'root', share: { mia: 'edit' } } }, 'c', 'mia')\` → \`"edit"\`
- \`mayOpen({ root: { parent: null, share: {} } }, 'root', 'dev')\` → \`"no"\`` }, starter: `function mayOpen(items, id, who) {
  
}`, solution: `function mayOpen(items, id, who) {
  for (let x = id; x !== null; x = items[x].parent)
    if (items[x].share[who]) return items[x].share[who];
  return 'no';
}`, test: `return jsx({"f":"mayOpen","args":["{ root: { parent: null, share: {} }, a: { parent: 'root', share: { mia: 'view' } }, b: { parent: 'a', share: { dev: 'edit' } }, c: { parent: 'b', share: { mia: 'edit' } } }, 'b', 'mia'","{ root: { parent: null, share: {} }, c: { parent: 'root', share: { mia: 'edit' } } }, 'c', 'mia'","{ root: { parent: null, share: {} } }, 'root', 'dev'"]},["\\"view\\"","\\"edit\\"","\\"no\\""]);` } },
    { exercise: { task: { en: `Write the function \`missingChunks\`. Big files go up in pieces of \`size\` bytes. \`got\` holds the numbers of the pieces that arrived (from 0) before the network broke. Give the ranges that are still missing: \`[[from, to], …]\` in bytes (\`to\` not included), neighbours joined.

- \`missingChunks(1000, 300, [0, 2])\` → \`[[300, 600], [900, 1000]]\`
- \`missingChunks(900, 300, [])\` → \`[[0, 900]]\``, hi: `Function \`missingChunks\` likho. Badi files \`size\` bytes ke tukdon mein jaati hain. \`got\` mein pahunche tukdon ke numbers (0 se), phir network toota. Baaki ranges do: \`[[from, to], …]\` bytes mein (\`to\` shaamil nahi), padosi jude.

- \`missingChunks(1000, 300, [0, 2])\` → \`[[300, 600], [900, 1000]]\`
- \`missingChunks(900, 300, [])\` → \`[[0, 900]]\`` }, starter: `function missingChunks(length, size, got) {
  
}`, solution: `function missingChunks(length, size, got) {
  const out = [];
  for (let i = 0; i * size < length; i++) {
    if (got.includes(i)) continue;
    const [a, b] = [i * size, Math.min(length, (i + 1) * size)];
    if (out.length && out.at(-1)[1] === a) out.at(-1)[1] = b;
    else out.push([a, b]);
  }
  return out;
}`, test: 'return jsx({"f":"missingChunks","args":["1000, 300, [0, 2]","900, 300, []","600, 300, [0, 1]"]},["[[300, 600], [900, 1000]]","[[0, 900]]","[]"]);' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `sizeOf(item)`: the size of a file, or of everything in a folder (recursion). `human(bytes)`: `180 KB`, `2.4 MB` (one digit from 1,000,000 on; steps of 1000). `space()` sets the bar `.disk i` in percent of `SPACE` (rounded, class `much` from 90 on) and writes `7.7 MB of 10.0 MB used` into `#space`.', hi: '**Step 1.** `sizeOf(item)`: file ka size, ya folder ke sab ka (recursion). `human(bytes)`: `180 KB`, `2.4 MB` (1,000,000 se ek digit; 1000 ke steps). `space()` bar `.disk i` `SPACE` ke percent mein (round, 90 se class `much`), `#space` mein `7.7 MB of 10.0 MB used`.' }, html: `<style data-cs>
@layer base {
  html { background: #f6f8fc; } body { max-width: 440px; margin: auto; padding: 16px; color: #1b2434; font-family: system-ui, sans-serif; } #path button { padding: 6px 4px; border: 0; background: none; color: #2456c7; font: inherit; font-weight: 600; } #path button:last-child { color: inherit; } #drop { margin: 12px 0; padding: 14px; border: 2px dashed #c4d0e6; border-radius: 18px; } #drop.over { border-color: #2456c7; background: #e6edfc; } #drop p { margin: 14px 0 0; color: #7b88a3; text-align: center; } #files { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 10px; } #files button { display: grid; gap: 5px; padding: 14px 10px; border: 0; border-radius: 14px; background: white; font: inherit; overflow: hidden; text-overflow: ellipsis; } #files button::before { content: attr(data-sign); font-size: 30px; } #files small { color: #7b88a3; } #ups { padding: 0; list-style: none; } #ups li { display: grid; grid-template-columns: 1fr auto; gap: 4px; padding: 6px 0; } #ups i { grid-column: 1 / 3; height: 6px; border-radius: 6px; background: linear-gradient(90deg, #2456c7 var(--p, 0%), #dbe3f2 0); } .disk { height: 9px; border-radius: 9px; background: #dbe3f2; overflow: hidden; } .disk i { display: block; height: 100%; width: 0; background: #2456c7; } .disk i.much { background: #c1121f; }
}
</style>
<nav id="path"></nav><div id="drop"><div id="files"></div><p>Drop files here</p></div><ul id="ups"></ul><div class="disk"><i></i></div><small id="space"></small>`, starter: `const $ = (selector) => document.querySelector(selector);
const root = {
  name: 'My files',
  items: [
    {
      name: 'Photos',
      items: [
        { name: 'goa.jpg', size: 2_400_000 },
        { name: '2025', items: [] },
      ],
    },
    { name: 'cv.pdf', size: 180_000 },
    { name: 'song.mp3', size: 5_100_000 },
  ],
};
const SPACE = 10_000_000;
let path = [root];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const root = {
  name: 'My files',
  items: [
    {
      name: 'Photos',
      items: [
        { name: 'goa.jpg', size: 2_400_000 },
        { name: '2025', items: [] },
      ],
    },
    { name: 'cv.pdf', size: 180_000 },
    { name: 'song.mp3', size: 5_100_000 },
  ],
};
const SPACE = 10_000_000;
let path = [root];

const sizeOf = (item) =>
  item.items ? item.items.reduce((s, x) => s + sizeOf(x), 0) : item.size;
const human = (b) =>
  b >= 1e6 ? \`\${(b / 1e6).toFixed(1)} MB\` : \`\${Math.round(b / 1000)} KB\`;
function space() {
  const used = sizeOf(root);
  const percent = Math.round((used / SPACE) * 100);
  $('.disk i').style.width = \`\${Math.min(100, percent)}%\`;
  $('.disk i').classList.toggle('much', percent >= 90);
  $('#space').textContent = \`\${human(used)} of \${human(SPACE)} used\`;
}
space();`, test: `return jsx({"do":[["x","[sizeOf(root), sizeOf(root.items[0]), human(180000), human(2449999), see('#space'), document.querySelector('.disk i').style.width]"]]},["[7680000, 2400000, \\"180 KB\\", \\"2.4 MB\\", \\"7.7 MB of 10.0 MB used\\", \\"77%\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `render()`: `#path` a button per folder of the way (`My files`, `Photos`), `#files` a button per entry with `data-sign` (`📁`, `🖼` for jpg/png, `🎵` for mp3, otherwise `📄`), the name and `<small>` (folder: `2 items`/`1 item`, file: size); folders first, each group alphabetically. A click on a folder goes in, a click in `#path` goes back.', hi: '**Step 2.** `render()`: `#path` raaste ke har folder ka button (`My files`, `Photos`), `#files` har entry ka button `data-sign` ke saath (`📁`, jpg/png `🖼`, mp3 `🎵`, warna `📄`), naam aur `<small>` (folder: `2 items`/`1 item`, file: size); folders pehle, dono alphabetically. Folder par click andar, `#path` mein click wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #f6f8fc; } body { max-width: 440px; margin: auto; padding: 16px; color: #1b2434; font-family: system-ui, sans-serif; } #path button { padding: 6px 4px; border: 0; background: none; color: #2456c7; font: inherit; font-weight: 600; } #path button:last-child { color: inherit; } #drop { margin: 12px 0; padding: 14px; border: 2px dashed #c4d0e6; border-radius: 18px; } #drop.over { border-color: #2456c7; background: #e6edfc; } #drop p { margin: 14px 0 0; color: #7b88a3; text-align: center; } #files { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 10px; } #files button { display: grid; gap: 5px; padding: 14px 10px; border: 0; border-radius: 14px; background: white; font: inherit; overflow: hidden; text-overflow: ellipsis; } #files button::before { content: attr(data-sign); font-size: 30px; } #files small { color: #7b88a3; } #ups { padding: 0; list-style: none; } #ups li { display: grid; grid-template-columns: 1fr auto; gap: 4px; padding: 6px 0; } #ups i { grid-column: 1 / 3; height: 6px; border-radius: 6px; background: linear-gradient(90deg, #2456c7 var(--p, 0%), #dbe3f2 0); } .disk { height: 9px; border-radius: 9px; background: #dbe3f2; overflow: hidden; } .disk i { display: block; height: 100%; width: 0; background: #2456c7; } .disk i.much { background: #c1121f; }
}
</style>
<nav id="path"></nav><div id="drop"><div id="files"></div><p>Drop files here</p></div><ul id="ups"></ul><div class="disk"><i></i></div><small id="space"></small>`, starter: `const $ = (selector) => document.querySelector(selector);
const root = {
  name: 'My files',
  items: [
    {
      name: 'Photos',
      items: [
        { name: 'goa.jpg', size: 2_400_000 },
        { name: '2025', items: [] },
      ],
    },
    { name: 'cv.pdf', size: 180_000 },
    { name: 'song.mp3', size: 5_100_000 },
  ],
};
const SPACE = 10_000_000;
let path = [root];

const sizeOf = (item) =>
  item.items ? item.items.reduce((s, x) => s + sizeOf(x), 0) : item.size;
const human = (b) =>
  b >= 1e6 ? \`\${(b / 1e6).toFixed(1)} MB\` : \`\${Math.round(b / 1000)} KB\`;
function space() {
  const used = sizeOf(root);
  const percent = Math.round((used / SPACE) * 100);
  $('.disk i').style.width = \`\${Math.min(100, percent)}%\`;
  $('.disk i').classList.toggle('much', percent >= 90);
  $('#space').textContent = \`\${human(used)} of \${human(SPACE)} used\`;
}
space();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const root = {
  name: 'My files',
  items: [
    {
      name: 'Photos',
      items: [
        { name: 'goa.jpg', size: 2_400_000 },
        { name: '2025', items: [] },
      ],
    },
    { name: 'cv.pdf', size: 180_000 },
    { name: 'song.mp3', size: 5_100_000 },
  ],
};
const SPACE = 10_000_000;
let path = [root];

const sizeOf = (item) =>
  item.items ? item.items.reduce((s, x) => s + sizeOf(x), 0) : item.size;
const human = (b) =>
  b >= 1e6 ? \`\${(b / 1e6).toFixed(1)} MB\` : \`\${Math.round(b / 1000)} KB\`;
function space() {
  const used = sizeOf(root);
  const percent = Math.round((used / SPACE) * 100);
  $('.disk i').style.width = \`\${Math.min(100, percent)}%\`;
  $('.disk i').classList.toggle('much', percent >= 90);
  $('#space').textContent = \`\${human(used)} of \${human(SPACE)} used\`;
}
space();

function render() {
  $('#path').replaceChildren(
    ...path.map((f, i) => {
      const b = Object.assign(document.createElement('button'), {
        textContent: f.name,
      });
      b.addEventListener('click', () => {
        path = path.slice(0, i + 1);
        render();
      });
      return b;
    }),
  );
  const sign = (x) =>
    x.items
      ? '📁'
      : /\\.(jpg|png)$/.test(x.name)
        ? '🖼'
        : x.name.endsWith('.mp3')
          ? '🎵'
          : '📄';
  const list = path
    .at(-1)
    .items.toSorted(
      (a, b) =>
        Boolean(b.items) - Boolean(a.items) || a.name.localeCompare(b.name),
    );
  $('#files').replaceChildren(
    ...list.map((x) => {
      const b = Object.assign(document.createElement('button'), {
        textContent: x.name,
      });
      b.dataset.sign = sign(x);
      b.append(
        Object.assign(document.createElement('small'), {
          textContent: x.items
            ? \`\${x.items.length} item\${x.items.length === 1 ? '' : 's'}\`
            : human(x.size),
        }),
      );
      if (x.items) {
        b.addEventListener('click', () => {
          path.push(x);
          render();
        });
      }
      return b;
    }),
  );
}
render();`, test: `return jsx({"do":[["x","[see('#path button'), see('#files button'), document.querySelector('#files button').dataset.sign]"],["click","#files button:nth-child(1)"],["x","[see('#path button'), see('#files button')]"],["click","#path button:nth-child(1)"],["x","document.querySelectorAll('#files button').length"]]},["[\\"My files\\", [\\"Photos 2 items\\", \\"cv.pdf 180 KB\\", \\"song.mp3 5.1 MB\\"], \\"📁\\"]","[[\\"My files\\", \\"Photos\\"], [\\"2025 0 items\\", \\"goa.jpg 2.4 MB\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 3.** **Upload by dragging.** `dragover` gives `#drop` the class `over`, `dragleave` and `drop` take it away. For each dropped file a line in `#ups`: `<li><span>name</span><b>0%</b><i></i></li>`; it grows by 25 % every 20 ms (`--p` of `<i>`, too); at 100 % the file stands in the open folder, the line goes away, everything is drawn anew.', hi: '**Step 3.** **Drag se upload.** `dragover` `#drop` ko class `over` de, `dragleave` aur `drop` hatayein. Har file ki `#ups` mein line: `<li><span>naam</span><b>0%</b><i></i></li>`; har 20 ms 25 % badhe (`<i>` ka `--p` bhi); 100 % par file khule folder mein, line hate, sab dobara draw.' }, html: `<style data-cs>
@layer base {
  html { background: #f6f8fc; } body { max-width: 440px; margin: auto; padding: 16px; color: #1b2434; font-family: system-ui, sans-serif; } #path button { padding: 6px 4px; border: 0; background: none; color: #2456c7; font: inherit; font-weight: 600; } #path button:last-child { color: inherit; } #drop { margin: 12px 0; padding: 14px; border: 2px dashed #c4d0e6; border-radius: 18px; } #drop.over { border-color: #2456c7; background: #e6edfc; } #drop p { margin: 14px 0 0; color: #7b88a3; text-align: center; } #files { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 10px; } #files button { display: grid; gap: 5px; padding: 14px 10px; border: 0; border-radius: 14px; background: white; font: inherit; overflow: hidden; text-overflow: ellipsis; } #files button::before { content: attr(data-sign); font-size: 30px; } #files small { color: #7b88a3; } #ups { padding: 0; list-style: none; } #ups li { display: grid; grid-template-columns: 1fr auto; gap: 4px; padding: 6px 0; } #ups i { grid-column: 1 / 3; height: 6px; border-radius: 6px; background: linear-gradient(90deg, #2456c7 var(--p, 0%), #dbe3f2 0); } .disk { height: 9px; border-radius: 9px; background: #dbe3f2; overflow: hidden; } .disk i { display: block; height: 100%; width: 0; background: #2456c7; } .disk i.much { background: #c1121f; }
}
</style>
<nav id="path"></nav><div id="drop"><div id="files"></div><p>Drop files here</p></div><ul id="ups"></ul><div class="disk"><i></i></div><small id="space"></small>`, starter: `const $ = (selector) => document.querySelector(selector);
const root = {
  name: 'My files',
  items: [
    {
      name: 'Photos',
      items: [
        { name: 'goa.jpg', size: 2_400_000 },
        { name: '2025', items: [] },
      ],
    },
    { name: 'cv.pdf', size: 180_000 },
    { name: 'song.mp3', size: 5_100_000 },
  ],
};
const SPACE = 10_000_000;
let path = [root];

const sizeOf = (item) =>
  item.items ? item.items.reduce((s, x) => s + sizeOf(x), 0) : item.size;
const human = (b) =>
  b >= 1e6 ? \`\${(b / 1e6).toFixed(1)} MB\` : \`\${Math.round(b / 1000)} KB\`;
function space() {
  const used = sizeOf(root);
  const percent = Math.round((used / SPACE) * 100);
  $('.disk i').style.width = \`\${Math.min(100, percent)}%\`;
  $('.disk i').classList.toggle('much', percent >= 90);
  $('#space').textContent = \`\${human(used)} of \${human(SPACE)} used\`;
}
space();

function render() {
  $('#path').replaceChildren(
    ...path.map((f, i) => {
      const b = Object.assign(document.createElement('button'), {
        textContent: f.name,
      });
      b.addEventListener('click', () => {
        path = path.slice(0, i + 1);
        render();
      });
      return b;
    }),
  );
  const sign = (x) =>
    x.items
      ? '📁'
      : /\\.(jpg|png)$/.test(x.name)
        ? '🖼'
        : x.name.endsWith('.mp3')
          ? '🎵'
          : '📄';
  const list = path
    .at(-1)
    .items.toSorted(
      (a, b) =>
        Boolean(b.items) - Boolean(a.items) || a.name.localeCompare(b.name),
    );
  $('#files').replaceChildren(
    ...list.map((x) => {
      const b = Object.assign(document.createElement('button'), {
        textContent: x.name,
      });
      b.dataset.sign = sign(x);
      b.append(
        Object.assign(document.createElement('small'), {
          textContent: x.items
            ? \`\${x.items.length} item\${x.items.length === 1 ? '' : 's'}\`
            : human(x.size),
        }),
      );
      if (x.items) {
        b.addEventListener('click', () => {
          path.push(x);
          render();
        });
      }
      return b;
    }),
  );
}
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const root = {
  name: 'My files',
  items: [
    {
      name: 'Photos',
      items: [
        { name: 'goa.jpg', size: 2_400_000 },
        { name: '2025', items: [] },
      ],
    },
    { name: 'cv.pdf', size: 180_000 },
    { name: 'song.mp3', size: 5_100_000 },
  ],
};
const SPACE = 10_000_000;
let path = [root];

const sizeOf = (item) =>
  item.items ? item.items.reduce((s, x) => s + sizeOf(x), 0) : item.size;
const human = (b) =>
  b >= 1e6 ? \`\${(b / 1e6).toFixed(1)} MB\` : \`\${Math.round(b / 1000)} KB\`;
function space() {
  const used = sizeOf(root);
  const percent = Math.round((used / SPACE) * 100);
  $('.disk i').style.width = \`\${Math.min(100, percent)}%\`;
  $('.disk i').classList.toggle('much', percent >= 90);
  $('#space').textContent = \`\${human(used)} of \${human(SPACE)} used\`;
}
space();

function render() {
  $('#path').replaceChildren(
    ...path.map((f, i) => {
      const b = Object.assign(document.createElement('button'), {
        textContent: f.name,
      });
      b.addEventListener('click', () => {
        path = path.slice(0, i + 1);
        render();
      });
      return b;
    }),
  );
  const sign = (x) =>
    x.items
      ? '📁'
      : /\\.(jpg|png)$/.test(x.name)
        ? '🖼'
        : x.name.endsWith('.mp3')
          ? '🎵'
          : '📄';
  const list = path
    .at(-1)
    .items.toSorted(
      (a, b) =>
        Boolean(b.items) - Boolean(a.items) || a.name.localeCompare(b.name),
    );
  $('#files').replaceChildren(
    ...list.map((x) => {
      const b = Object.assign(document.createElement('button'), {
        textContent: x.name,
      });
      b.dataset.sign = sign(x);
      b.append(
        Object.assign(document.createElement('small'), {
          textContent: x.items
            ? \`\${x.items.length} item\${x.items.length === 1 ? '' : 's'}\`
            : human(x.size),
        }),
      );
      if (x.items) {
        b.addEventListener('click', () => {
          path.push(x);
          render();
        });
      }
      return b;
    }),
  );
}
render();

const drop = $('#drop');
drop.addEventListener('dragover', (event) => {
  event.preventDefault();
  drop.classList.add('over');
});
drop.addEventListener('dragleave', () => drop.classList.remove('over'));
drop.addEventListener('drop', (event) => {
  event.preventDefault();
  drop.classList.remove('over');
  for (const file of event.dataTransfer.files) upload(file, path.at(-1));
});
function upload(file, folder) {
  const li = document.createElement('li');
  li.innerHTML = '<span></span><b>0%</b><i></i>';
  li.firstChild.textContent = file.name;
  $('#ups').append(li);
  let p = 0;
  const run = setInterval(() => {
    p += 25;
    li.querySelector('b').textContent = \`\${p}%\`;
    li.querySelector('i').style.setProperty('--p', \`\${p}%\`);
    if (p < 100) return;
    clearInterval(run);
    folder.items.push({ name: file.name, size: file.size });
    li.remove();
    render();
    space();
  }, 20);
}`, test: `return jsx({"do":[["x","(() => { const d = new DataTransfer(); d.items.add(new File(['x'.repeat(2_000_000)], 'big.zip')); d.items.add(new File(['hello'], 'a.txt')); const go = (t) => document.querySelector('#drop').dispatchEvent(new DragEvent(t, { dataTransfer: d, bubbles: true, cancelable: true })); go('dragover'); const a = document.querySelector('#drop').className; go('drop'); return [a, document.querySelector('#drop').className, see('#ups span')]; })()"],["wait","250"],["x","[see('#files button'), document.querySelectorAll('#ups li').length, see('#space'), document.querySelector('.disk i').className]"]]},["[\\"over\\", \\"\\", [\\"big.zip\\", \\"a.txt\\"]]","[[\\"Photos 2 items\\", \\"a.txt 0 KB\\", \\"big.zip 2.0 MB\\", \\"cv.pdf 180 KB\\", \\"song.mp3 5.1 MB\\"], 0, \\"9.7 MB of 10.0 MB used\\", \\"much\\"]"]);` } },
  ],
};
