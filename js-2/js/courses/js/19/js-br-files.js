export default {
  id: 'js-br-files',
  title: { en: 'Files: read, make, download, drop', hi: 'Files: padhna, banana, download, drop' },
  blocks: [
    { en: `- The user chooses: \`<input type="file" multiple accept="image/*">\` → \`input.files\`
- or drops them: event \`drop\` → \`event.dataTransfer.files\` (call \`preventDefault()\` in \`dragover\` and \`drop\`)
- A **File** has \`name\`, \`size\`, \`type\`, and gives \`await file.text()\`, \`file.arrayBuffer()\`, \`file.stream()\`
- Show a picture at once: \`img.src = URL.createObjectURL(file)\`; later \`URL.revokeObjectURL(…)\`
- **Blob**: a file in memory: \`new Blob(['a;b'], { type: 'text/csv' })\`
- **Download**: make a link with \`download\`, click it, done

Everything stays on the user's device. That is a selling point: "your pictures never leave your phone".`, hi: `- User chunta hai: \`<input type="file" multiple accept="image/*">\` → \`input.files\`
- ya drop karta hai: event \`drop\` → \`event.dataTransfer.files\` (\`dragover\` aur \`drop\` mein \`preventDefault()\`)
- **File** ke paas \`name\`, \`size\`, \`type\`, aur \`await file.text()\`, \`file.arrayBuffer()\`, \`file.stream()\`
- Picture turant dikhao: \`img.src = URL.createObjectURL(file)\`; baad mein \`URL.revokeObjectURL(…)\`
- **Blob**: memory mein file: \`new Blob(['a;b'], { type: 'text/csv' })\`
- **Download**: \`download\` wala link banao, click karo, bas

Sab user ke device par rehta hai. Ye bechne layak baat hai: "tumhari pictures phone se bahar nahi jaati".` },
    { title: { en: 'Make, read and download a file', hi: 'File banao, padho, download karo' }, code: `const file = new File(['name;marks\\nAsha;88\\nDev;74'], 'marks.csv', { type: 'text/csv' });
console.log(file.name, file.size, file.type);
const text = await file.text();
console.log(text.split('\\n').slice(1).map((line) => line.split(';')));

function download(name, content, type = 'text/plain') {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([content], { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
document.querySelector('#save').addEventListener('click', () => download('marks.csv', text, 'text/csv'));`, html: `<style data-cs>
@layer base {
  #zone { margin: 12px 0; padding: 26px; border: 2px dashed #8aa; border-radius: 14px; text-align: center; color: #466; } #zone.over { background: #e0f7f4; }
}
</style>
<input type="file" id="file" multiple><div id="zone">Drop files here</div><ul id="list"></ul><button id="save">Download CSV</button>` },
    { exercise: { task: { en: `Write the function \`sizeLabel\`. Bytes for people: below 1024 \`'500 B'\`, then \`'1.5 KB'\`, \`'2.0 MB'\`, \`'1.0 GB'\` with one digit after the point.

- \`sizeLabel(500)\` → \`"500 B"\`
- \`sizeLabel(1536)\` → \`"1.5 KB"\``, hi: `Function \`sizeLabel\` likho. Bytes logon ke liye: 1024 se kam \`'500 B'\`, phir \`'1.5 KB'\`, \`'2.0 MB'\`, \`'1.0 GB'\`, point ke baad ek digit.

- \`sizeLabel(500)\` → \`"500 B"\`
- \`sizeLabel(1536)\` → \`"1.5 KB"\`` }, html: `<style data-cs>
@layer base {
  #zone { margin: 12px 0; padding: 26px; border: 2px dashed #8aa; border-radius: 14px; text-align: center; color: #466; } #zone.over { background: #e0f7f4; }
}
</style>
<input type="file" id="file" multiple><div id="zone">Drop files here</div><ul id="list"></ul><button id="save">Download CSV</button>`, starter: `function sizeLabel(bytes) {
  
}`, solution: `function sizeLabel(bytes) {
  if (bytes < 1024) return \`\${bytes} B\`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let i = -1;
  do {
    bytes /= 1024;
    i++;
  } while (bytes >= 1024 && i < 3);
  return \`\${bytes.toFixed(1)} \${units[i]}\`;
}`, test: 'return jsx({"f":"sizeLabel","args":["500","1536","2097152","1073741824"]},["\\"500 B\\"","\\"1.5 KB\\"","\\"2.0 MB\\"","\\"1.0 GB\\""]);' } },
    { exercise: { task: { en: `Write the function \`fileKind\`. From the name: \`'image'\` (jpg, jpeg, png, webp, gif, svg), \`'video'\` (mp4, webm, mov), \`'document'\` (pdf, docx, txt), otherwise \`'other'\`. Big letters count, too.

- \`fileKind('photo.JPG')\` → \`"image"\`
- \`fileKind('film.mp4')\` → \`"video"\``, hi: `Function \`fileKind\` likho. Naam se: \`'image'\` (jpg, jpeg, png, webp, gif, svg), \`'video'\` (mp4, webm, mov), \`'document'\` (pdf, docx, txt), warna \`'other'\`. Bade akshar bhi.

- \`fileKind('photo.JPG')\` → \`"image"\`
- \`fileKind('film.mp4')\` → \`"video"\`` }, html: `<style data-cs>
@layer base {
  #zone { margin: 12px 0; padding: 26px; border: 2px dashed #8aa; border-radius: 14px; text-align: center; color: #466; } #zone.over { background: #e0f7f4; }
}
</style>
<input type="file" id="file" multiple><div id="zone">Drop files here</div><ul id="list"></ul><button id="save">Download CSV</button>`, starter: `function fileKind(name) {
  
}`, solution: `function fileKind(name) {
  const end = name.split('.').pop().toLowerCase();
  const kinds = {
    image: ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg'],
    video: ['mp4', 'webm', 'mov'],
    document: ['pdf', 'docx', 'txt'],
  };
  return Object.keys(kinds).find((k) => kinds[k].includes(end)) ?? 'other';
}`, test: `return jsx({"f":"fileKind","args":["'photo.JPG'","'film.mp4'","'cv.pdf'","'noend'","'a.b.webp'"]},["\\"image\\"","\\"video\\"","\\"document\\"","\\"other\\"","\\"image\\""]);` } },
    { exercise: { task: { en: `Write the function \`toCsv\`. A list of objects as CSV: head line, \`,\` between; values with \`,\`, \`"\` or a line break go in quotes, quotes inside are doubled.

- \`toCsv([{ a: 1, b: 'x' }, { a: 2, b: 'y,z' }])\` → \`"a,b\\n1,x\\n2,\\"y,z\\""\`
- \`toCsv([{ q: 'say "hi"' }])\` → \`"q\\n\\"say \\"\\"hi\\"\\"\\""\``, hi: `Function \`toCsv\` likho. Objects ki list CSV mein: head line, beech mein \`,\`; \`,\`, \`"\` ya line break wali values quotes mein, andar ke quotes double.

- \`toCsv([{ a: 1, b: 'x' }, { a: 2, b: 'y,z' }])\` → \`"a,b\\n1,x\\n2,\\"y,z\\""\`
- \`toCsv([{ q: 'say "hi"' }])\` → \`"q\\n\\"say \\"\\"hi\\"\\"\\""\`` }, html: `<style data-cs>
@layer base {
  #zone { margin: 12px 0; padding: 26px; border: 2px dashed #8aa; border-radius: 14px; text-align: center; color: #466; } #zone.over { background: #e0f7f4; }
}
</style>
<input type="file" id="file" multiple><div id="zone">Drop files here</div><ul id="list"></ul><button id="save">Download CSV</button>`, starter: `function toCsv(rows) {
  
}`, solution: `function toCsv(rows) {
  const cell = (v) =>
    /[",\\n]/.test(String(v))
      ? \`"\${String(v).replaceAll('"', '""')}"\`
      : String(v);
  const keys = Object.keys(rows[0]);
  return [
    keys.map(cell).join(','),
    ...rows.map((r) => keys.map((k) => cell(r[k])).join(',')),
  ].join('\\n');
}`, test: `return jsx({"f":"toCsv","args":["[{ a: 1, b: 'x' }, { a: 2, b: 'y,z' }]","[{ q: 'say \\"hi\\"' }]"]},["\\"a,b\\\\n1,x\\\\n2,\\\\\\"y,z\\\\\\"\\"","\\"q\\\\n\\\\\\"say \\\\\\"\\\\\\"hi\\\\\\"\\\\\\"\\\\\\"\\""]);` } },
    { exercise: { task: { en: 'When files are chosen in `#file`, `#list` shows for each `name (size B)`.', hi: '`#file` mein files chunne par `#list` mein har ek ka `name (size B)`.' }, html: `<style data-cs>
@layer base {
  #zone { margin: 12px 0; padding: 26px; border: 2px dashed #8aa; border-radius: 14px; text-align: center; color: #466; } #zone.over { background: #e0f7f4; }
}
</style>
<input type="file" id="file" multiple><div id="zone">Drop files here</div><ul id="list"></ul><button id="save">Download CSV</button>`, starter: '', solution: `document.querySelector('#file').addEventListener('change', (e) => {
  document
    .querySelector('#list')
    .replaceChildren(
      ...[...e.target.files].map((f) =>
        Object.assign(document.createElement('li'), {
          textContent: \`\${f.name} (\${f.size} B)\`,
        }),
      ),
    );
});`, test: `return jsx({"do":[["x","(() => { const d = new DataTransfer(); d.items.add(new File(['hello'], 'a.txt')); d.items.add(new File(['12'], 'b.txt')); const i = document.querySelector('#file'); i.files = d.files; i.dispatchEvent(new Event('change', { bubbles: true })); return see('#list li'); })()"]]},["[\\"a.txt (5 B)\\", \\"b.txt (2 B)\\"]"]);` } },
    { exercise: { task: { en: 'A drop zone: over `#zone` the class `over` is on (`dragover`), after leaving or dropping it is off; the names of the dropped files appear in `#list`.', hi: 'Drop zone: `#zone` ke upar class `over` on (`dragover`), jaane ya drop par off; files ke naam `#list` mein.' }, html: `<style data-cs>
@layer base {
  #zone { margin: 12px 0; padding: 26px; border: 2px dashed #8aa; border-radius: 14px; text-align: center; color: #466; } #zone.over { background: #e0f7f4; }
}
</style>
<input type="file" id="file" multiple><div id="zone">Drop files here</div><ul id="list"></ul><button id="save">Download CSV</button>`, starter: '', solution: `const zone = document.querySelector('#zone');
zone.addEventListener('dragover', (e) => {
  e.preventDefault();
  zone.classList.add('over');
});
zone.addEventListener('dragleave', () => zone.classList.remove('over'));
zone.addEventListener('drop', (e) => {
  e.preventDefault();
  zone.classList.remove('over');
  document
    .querySelector('#list')
    .replaceChildren(
      ...[...e.dataTransfer.files].map((f) =>
        Object.assign(document.createElement('li'), {
          textContent: f.name,
        }),
      ),
    );
});`, test: `return jsx({"do":[["x","(() => { const z = document.querySelector('#zone'); const go = (t) => { const d = new DataTransfer(); d.items.add(new File(['x'], 'pic.png')); const e = new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: d }); z.dispatchEvent(e); return e.defaultPrevented; }; const a = go('dragover'); const on = z.className; go('drop'); return [a, on, z.className, see('#list li')]; })()"]]},["[true, \\"over\\", \\"\\", \\"pic.png\\"]"]);` } },
    { exercise: { task: { en: 'Write `countWords(file)`: the number of words in a text file (a promise).', hi: '`countWords(file)` likho: text file mein shabdon ki ginti (promise).' }, html: `<style data-cs>
@layer base {
  #zone { margin: 12px 0; padding: 26px; border: 2px dashed #8aa; border-radius: 14px; text-align: center; color: #466; } #zone.over { background: #e0f7f4; }
}
</style>
<input type="file" id="file" multiple><div id="zone">Drop files here</div><ul id="list"></ul><button id="save">Download CSV</button>`, starter: '', solution: `async function countWords(file) {
  const text = await file.text();
  return text.match(/\\S+/g)?.length ?? 0;
}`, test: `return jsx({"do":[["x","countWords(new File(['one two\\\\nthree'], 'a.txt'))"],["x","countWords(new File([''], 'b.txt'))"]]},["3","0"]);` } },
    { quiz: [{ q: { en: 'Where does the file go when `input.files[0].text()` runs?', hi: '`input.files[0].text()` chalne par file kahan jaati hai?' }, options: [{ en: 'To the server', hi: 'Server par' }, { en: `Nowhere: it is read on the user's device`, hi: 'Kahin nahi: user ke device par padhi jaati hai' }, { en: 'To the author of the page', hi: 'Page ke author ko' }], answer: 1, why: { en: 'It is only sent if you send it with `fetch`.', hi: 'Tabhi jaati hai jab tum `fetch` se bhejo.' } }] },
  ],
};
