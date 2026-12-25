export default {
  id: 'app-notes',
  title: { en: 'App: a text editor that prints', hi: 'App: likhne wala editor jo print bhi kare' },
  blocks: [
    { en: '`contenteditable` turns any element into a small word processor. Add buttons for bold and headings, save by itself, count the words, print as PDF: that is a real app in sixty lines.', hi: '`contenteditable` kisi bhi element ko chhota word processor bana deta hai. Bold aur heading ke button, khud save, shabdon ki ginti, PDF print: saath line mein asli app.' },
    { title: { en: 'Notes with a tool bar', hi: 'Tool bar wale notes' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Notes</title>
  <style>
    @page { size: A4; margin: 20mm; }
    body { margin: 0; background: #eceae5; font: 17px/1.7 Georgia, serif; }
    .tools { position: sticky; top: 0; display: flex; flex-wrap: wrap; gap: 6px; padding: 10px; background: #2f2b26; }
    .tools button { font: 600 15px system-ui, sans-serif; padding: 10px 14px; border: 0; border-radius: 8px; }
    #sheet { max-width: 700px; min-height: 420px; margin: 20px auto; padding: 32px; background: white; outline: none; box-shadow: 0 10px 30px rgb(0 0 0 / 12%); }
    #info { text-align: center; color: #6b645b; font-family: system-ui, sans-serif; }
    @media print { .tools, #info { display: none; } body { background: white; } #sheet { box-shadow: none; margin: 0; padding: 0; } }
  </style>
</head>
<body>
  <div class="tools">
    <button data-do="bold"><b>B</b></button> <button data-do="italic"><i>I</i></button>
    <button data-do="formatBlock" data-with="h2">Heading</button> <button data-do="formatBlock" data-with="p">Text</button>
    <button data-do="insertUnorderedList">List</button> <button data-do="undo">Undo</button> <button onclick="print()">PDF</button>
  </div>
  <article id="sheet" contenteditable="true" aria-label="Note"><h2>My first note</h2><p>Mark some words and press a button above.</p></article>
  <p id="info"></p>
  <script>
    document.querySelector('.tools').onpointerdown = (e) => {
      const b = e.target.closest('[data-do]');
      if (!b) return;
      e.preventDefault();
      document.execCommand(b.dataset.do, false, b.dataset.with);
    };
    const count = () => {
      const words = sheet.textContent.trim().split(/\\s+/).filter(Boolean).length;
      info.textContent = \`\${words} words, about \${Math.max(1, Math.round(words / 200))} min to read\`;
    };
    sheet.oninput = () => { count(); try { localStorage.setItem('note', sheet.innerHTML); } catch (e) { /* private window */ } };
    try { sheet.innerHTML = localStorage.getItem('note') || sheet.innerHTML; } catch (e) { /* private window */ }
    count();
  </script>
</body>
</html>` },
    { how: { en: `1. Every tool button carries its order in \`data-do\`. One listener on the bar serves all of them.
2. \`preventDefault()\` on \`pointerdown\` keeps the marked words marked. Otherwise the click would take the focus away.
3. \`execCommand\` is old, but every browser still has it and it is the shortest way. Big editors use libraries.
4. Every input counts the words and saves the HTML.
5. The print styles hide the bar and leave only the sheet.`, hi: `1. Har button apna kaam \`data-do\` mein rakhta hai. Bar par ek hi listener sabke liye.
2. \`pointerdown\` par \`preventDefault()\` select kiye shabd select rakhta hai. Warna click focus le jaata.
3. \`execCommand\` purana hai, par har browser mein abhi bhi hai aur sabse chhota raasta hai. Bade editors libraries lete hain.
4. Har input shabd ginta hai aur HTML save karta hai.
5. Print styles bar chhupa ke sirf sheet chhodte hain.` } },
    { exercise: { task: { en: '`words(text)` counts the words. Several spaces and line breaks count as one gap, an empty text has 0 words.', hi: '`words(text)` shabd gine. Kai space aur line break ek gap, khaali text 0.' }, starter: `<p>Count</p>
<script>
  function words(text) {

  }
</script>`, test: `return ck([["js:words('one  two\\\\n three') === 3 && words('') === 0 && words('  ') === 0 && words('hi') === 1","'one  two\\\\n three' has 3 words, an empty text 0.","'one  two\\\\n three' mein 3 shabd, khaali text mein 0."]]);`, solution: `<p>Count</p>
<script>
  function words(text) {
    return text.trim().split(/\\s+/).filter(Boolean).length;
  }
</script>` } },
    { exercise: { task: { en: `Find and mark: \`mark(text, word)\` puts every place of the word into \`<mark>\`, big and small letters alike: \`mark('Tea and tea', 'tea')\` gives \`<mark>Tea</mark> and <mark>tea</mark>\`.`, hi: `Dhoondho aur highlight karo: \`mark(text, word)\` shabd ki har jagah ko \`<mark>\` mein rakhe, chhote-bade akshar barabar: \`mark('Tea and tea', 'tea')\` de \`<mark>Tea</mark> and <mark>tea</mark>\`.` }, starter: `<p>Search</p>
<script>
  function mark(text, word) {

  }
</script>`, test: `return ck([["js:mark('Tea and tea', 'tea') === '\\u003cmark>Tea\\u003c/mark> and \\u003cmark>tea\\u003c/mark>'","Keep the letters as they are: \\u003cmark>Tea\\u003c/mark> and \\u003cmark>tea\\u003c/mark>","Akshar jaise hain waise rakho: \\u003cmark>Tea\\u003c/mark> and \\u003cmark>tea\\u003c/mark>"],["js:mark('No match', 'xyz') === 'No match'","Without a match the text stays the same.","Na mile to text waisa hi."]]);`, solution: `<p>Search</p>
<script>
  function mark(text, word) {
    return text.replace(new RegExp(word, 'gi'), (hit) => \`<mark>\${hit}</mark>\`);
  }
</script>` } },
    { exercise: { task: { en: 'Simple Markdown: `md(line)` turns `# Title` into `<h1>Title</h1>`, `- item` into `<li>item</li>`, all others into `<p>…</p>`.', hi: 'Saada Markdown: `md(line)` `# Title` ko `<h1>Title</h1>`, `- item` ko `<li>item</li>`, baaki ko `<p>…</p>` banaye.' }, starter: `<p>Markdown</p>
<script>
  function md(line) {

  }
</script>`, test: `return ck([["js:md('# Tea') === '\\u003ch1>Tea\\u003c/h1>' && md('- milk') === '\\u003cli>milk\\u003c/li>' && md('Hello') === '\\u003cp>Hello\\u003c/p>'","# gives h1, - gives li, everything else p.","# se h1, - se li, baaki p."]]);`, solution: `<p>Markdown</p>
<script>
  function md(line) {
    if (line.startsWith('# ')) return \`<h1>\${line.slice(2)}</h1>\`;
    if (line.startsWith('- ')) return \`<li>\${line.slice(2)}</li>\`;
    return \`<p>\${line}</p>\`;
  }
</script>` } },
  ],
};
