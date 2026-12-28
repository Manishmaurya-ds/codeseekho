export default {
  id: 'js-dom-more',
  title: { en: 'Practice 2: change a real page', hi: 'Practice 2: asli page badlo' },
  blocks: [
    { en: 'The page of a small notes app. Each task is a real wish of a user. Always think first: which element do I need, and which is the smallest change?', hi: 'Chhote notes app ka page. Har task user ki asli ichchha. Pehle hamesha socho: kaunsa element chahiye, sabse chhota badlaav kya?' },
    { exercise: { task: { en: 'Pinned notes (class `pin`) must stand first; the order of the others stays.', hi: 'Pinned notes (class `pin`) pehle; baaki ka order wahi.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `const main = document.querySelector('main');
main.prepend(...main.querySelectorAll('.pin'));`, test: `return jsx({"do":[["x","[...document.querySelectorAll('.note')].map((n) => n.dataset.id)"]]},["[\\"2\\", \\"1\\", \\"3\\"]"]);` } },
    { exercise: { task: { en: 'Sort the notes by `data-date`, the newest first.', hi: 'Notes `data-date` se sort, naya pehle.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `const main = document.querySelector('main');
main.append(
  ...[...main.children].sort((a, b) =>
    b.dataset.date.localeCompare(a.dataset.date),
  ),
);`, test: `return jsx({"do":[["x","[...document.querySelectorAll('.note')].map((n) => n.dataset.id)"]]},["[\\"2\\", \\"1\\", \\"3\\"]"]);` } },
    { exercise: { task: { en: 'Shorten each `p` to 25 signs plus `…` if it is longer; the full text goes into the attribute `title`.', hi: 'Har `p` 25 signs plus `…` agar lamba; poora text attribute `title` mein.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `for (const p of document.querySelectorAll('.note p')) {
  const text = p.textContent;
  if (text.length <= 25) continue;
  p.title = text;
  p.textContent = \`\${text.slice(0, 25)}…\`;
}`, test: `return jsx({"do":[["x","[...document.querySelectorAll('.note p')].map((p) => [p.textContent, p.title.length])"]]},["[[\\"5 kg from the shop.\\", 0], [\\"About the trip to Goa and…\\", 65], [\\"Every second day.\\", 0]]"]);` } },
    { exercise: { task: { en: `Write a function \`only(tag)\`: shows only notes with this tag (\`hidden\`), \`only('')\` shows all, and gives how many are visible.`, hi: `Function \`only(tag)\`: sirf is tag wale notes (\`hidden\`), \`only('')\` sab, aur kitne dikhte hain de.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `function only(tag) {
  let n = 0;
  for (const note of document.querySelectorAll('.note')) {
    note.hidden =
      tag !== '' && note.querySelector('.tag').textContent !== tag;
    if (!note.hidden) n++;
  }
  return n;
}`, test: `return jsx({"do":[["x","[only('home'), document.querySelector('[data-id=\\"2\\"]').hidden, only(''), only('nothing')]"]]},["[2, true, 3, 0]"]);` } },
    { exercise: { task: { en: 'Each heading gets an `id` made from its text (`call-dev`), and `#out` a line of links to them, separated by spaces.', hi: 'Har heading ko text se bana `id` (`call-dev`), aur `#out` mein unke links, spaces se alag.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `const links = [...document.querySelectorAll('h2')].map((h) => {
  h.id = h.textContent.toLowerCase().replaceAll(' ', '-');
  const a = document.createElement('a');
  a.href = \`#\${h.id}\`;
  a.textContent = h.textContent;
  return a;
});
document.querySelector('#out').append(...links.flatMap((a) => [a, ' ']));`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('h2')].map((h) => h.id), [...document.querySelectorAll('#out a')].map((a) => a.getAttribute('href'))]"]]},["[[\\"buy-rice\\", \\"call-dev\\", \\"water-plants\\"], [\\"#buy-rice\\", \\"#call-dev\\", \\"#water-plants\\"]]"]);` } },
    { exercise: { task: { en: 'All links that lead to another website open in a new tab, get `rel="noopener"` and a `↗` behind the text.', hi: 'Doosri website wale saare links nayi tab mein, `rel="noopener"`, text ke peeche `↗`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `for (const a of document.querySelectorAll('a[href^="http"]')) {
  a.target = '_blank';
  a.rel = 'noopener';
  a.append(' ↗');
}`, test: `return jsx({"do":[["x","(() => { const a = document.querySelector('.note a'); return [a.target, a.rel, a.textContent]; })()"]]},["[\\"_blank\\", \\"noopener\\", \\"shop ↗\\"]"]);` } },
    { exercise: { task: { en: 'Breadcrumbs: from `data-path` build in `#crumbs` the links `home / notes / 2026`; each leads to its part of the path (`/home`, `/home/notes`), the last one is only text in `<b>`.', hi: 'Breadcrumbs: `data-path` se `#crumbs` mein `home / notes / 2026`; har link apne path tak (`/home`, `/home/notes`), aakhri sirf `<b>` text.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `const nav = document.querySelector('#crumbs');
const parts = nav.dataset.path.split('/').filter(Boolean);
parts.forEach((name, i) => {
  const last = i === parts.length - 1;
  const node = document.createElement(last ? 'b' : 'a');
  node.textContent = name;
  if (!last) node.href = \`/\${parts.slice(0, i + 1).join('/')}\`;
  nav.append(node, last ? '' : ' / ');
});`, test: `return jsx({"do":[["x","[see('#crumbs'), [...document.querySelectorAll('#crumbs a')].map((a) => a.getAttribute('href')), see('#crumbs b')]"]]},["[\\"home / notes / 2026\\", [\\"/home\\", \\"/home/notes\\"], \\"2026\\"]"]);` } },
    { exercise: { task: { en: 'Count the notes per tag and write `home: 2, friends: 1` into `#out`.', hi: 'Har tag ke notes gino, `home: 2, friends: 1` `#out` mein.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `const count = {};
for (const { textContent } of document.querySelectorAll('.tag'))
  count[textContent] = (count[textContent] ?? 0) + 1;
document.querySelector('#out').textContent = Object.entries(count)
  .map(([k, n]) => \`\${k}: \${n}\`)
  .join(', ');`, test: 'return jsx({"do":[["see","#out"]]},["\\"home: 2, friends: 1\\""]);' } },
    { exercise: { task: { en: '`duplicate(id)`: puts a copy of the note directly behind it, with the next free number as `data-id`, the class `new`, and `(copy)` behind the heading.', hi: '`duplicate(id)`: note ki copy theek uske peeche, agla free number `data-id`, class `new`, heading ke peeche `(copy)`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `function duplicate(id) {
  const note = document.querySelector(\`[data-id="\${id}"]\`);
  const copy = note.cloneNode(true);
  copy.dataset.id =
    Math.max(
      ...[...document.querySelectorAll('.note')].map((n) =>
        Number(n.dataset.id),
      ),
    ) + 1;
  copy.classList.add('new');
  copy.querySelector('h2').append(' (copy)');
  note.after(copy);
}`, test: `return jsx({"do":[["x","(() => { duplicate(1); return [...document.querySelectorAll('.note')].map((n) => [n.dataset.id, n.querySelector('h2').textContent, n.classList.contains('new')]); })()"]]},["[[\\"1\\", \\"Buy rice\\", false], [\\"4\\", \\"Buy rice (copy)\\", true], [\\"2\\", \\"Call Dev\\", false], [\\"3\\", \\"Water plants\\", false]]"]);` } },
    { exercise: { task: { en: '`toMarkdown()`: gives the notes as text: `## Buy rice`, then the text of the paragraph, then `#home`, an empty line between the notes.', hi: '`toMarkdown()`: notes text mein: `## Buy rice`, phir paragraph ka text, phir `#home`, notes ke beech khaali line.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `function toMarkdown() {
  return [...document.querySelectorAll('.note')]
    .map(
      (n) =>
        \`## \${n.querySelector('h2').textContent}\\n\${n.querySelector('p').textContent}\\n#\${n.querySelector('.tag').textContent}\`,
    )
    .join('\\n\\n');
}`, test: 'return jsx({"do":[["x","toMarkdown()"]]},["\\"## Buy rice\\\\n5 kg from the shop.\\\\n#home\\\\n\\\\n## Call Dev\\\\nAbout the trip to Goa and the train tickets for the whole family.\\\\n#friends\\\\n\\\\n## Water plants\\\\nEvery second day.\\\\n#home\\""]);' } },
    { exercise: { task: { en: '`mark(word)`: puts each hit in the headings into `<mark>` (big and small do not matter), without destroying other elements; it works on text nodes only.', hi: '`mark(word)`: headings mein har hit `<mark>` mein (bada-chhota same), baaki elements tode bina; sirf text nodes par.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `function mark(word) {
  for (const h of document.querySelectorAll('h2')) {
    for (const node of [...h.childNodes].filter(
      (n) => n.nodeType === Node.TEXT_NODE,
    )) {
      const at = node.data.toLowerCase().indexOf(word.toLowerCase());
      if (at < 0) continue;
      const hit = node.splitText(at);
      hit.splitText(word.length);
      const m = document.createElement('mark');
      hit.replaceWith(m);
      m.append(hit);
    }
  }
}`, test: `return jsx({"do":[["x","(() => { mark('RICE'); mark('dev'); return [...document.querySelectorAll('h2')].map((h) => h.innerHTML); })()"]]},["[\\"Buy <mark>rice</mark>\\", \\"Call <mark>Dev</mark>\\", \\"Water plants\\"]"]);` } },
    { exercise: { task: { en: 'Accessibility check: write into `#out` how many problems the page has: pictures without `alt`, links without text, headings that jump over a level (h1 → h3). First the page gets three mistakes (they are in the code).', hi: 'Accessibility check: `#out` mein likho page mein kitni problems: `alt` ke bina pictures, bina text links, level chhodne wali headings (h1 → h3). Pehle page ko teen galtiyan milti hain (code mein hain).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: `document
  .querySelector('main')
  .insertAdjacentHTML(
    'beforeend',
    '<img src="photos/cat.jpg" width="60"><a href="#"></a><h4>Deep</h4>',
  );

// your check`, solution: `document
  .querySelector('main')
  .insertAdjacentHTML(
    'beforeend',
    '<img src="photos/cat.jpg" width="60"><a href="#"></a><h4>Deep</h4>',
  );

let problems = document.querySelectorAll('img:not([alt])').length;
problems += [...document.querySelectorAll('a')].filter(
  (a) => !a.textContent.trim() && !a.getAttribute('aria-label'),
).length;
let before = null;
for (const h of document.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
  const level = Number(h.tagName[1]);
  if (before !== null && level > before + 1) problems++;
  before = level;
}
document.querySelector('#out').textContent = problems;`, test: 'return jsx({"do":[["see","#out"]]},["\\"3\\""]);' } },
    { exercise: { task: { en: '`readingOrder()`: a list of what a screen reader would read: for each note `heading level 2: Buy rice`, then `text: …`, then for links `link: shop`.', hi: '`readingOrder()`: screen reader kya padhega uski list: har note `heading level 2: Buy rice`, phir `text: …`, phir links `link: shop`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #f2f0ea; font: 16px/1.5 system-ui, sans-serif; color: #2a2a33; } main { display: grid; gap: 12px; } .note { background: white; border-radius: 14px; padding: 14px 16px; box-shadow: 0 1px 4px #0001; } .note.pin { background: #fff4c7; } h2 { margin: 0; font-size: 1.1rem; } p { margin: 6px 0; } .tag { background: #e4ebf7; border-radius: 999px; padding: 2px 10px; font-size: .85rem; } #crumbs a { color: #2456a6; } .new { outline: 3px solid #74c69d; }
}
</style>
<main>
  <article class="note" data-id="1" data-date="2026-01-05"><h2>Buy rice</h2><p>5 kg from the <a href="https://shop.example">shop</a>.</p><span class="tag">home</span></article>
  <article class="note pin" data-id="2" data-date="2026-03-01"><h2>Call Dev</h2><p>About the trip to Goa and the train tickets for the whole family.</p><span class="tag">friends</span></article>
  <article class="note" data-id="3" data-date="2025-12-20"><h2>Water plants</h2><p>Every second day.</p><span class="tag">home</span></article>
</main>
<nav id="crumbs" data-path="/home/notes/2026"></nav><p id="out"></p>`, starter: '', solution: `function readingOrder() {
  return [...document.querySelectorAll('.note')].flatMap((n) => [
    \`heading level 2: \${n.querySelector('h2').textContent}\`,
    \`text: \${n.querySelector('p').textContent}\`,
    ...[...n.querySelectorAll('a')].map((a) => \`link: \${a.textContent}\`),
  ]);
}`, test: 'return jsx({"do":[["x","readingOrder()"]]},["[\\"heading level 2: Buy rice\\", \\"text: 5 kg from the shop.\\", \\"link: shop\\", \\"heading level 2: Call Dev\\", \\"text: About the trip to Goa and the train tickets for the whole family.\\", \\"heading level 2: Water plants\\", \\"text: Every second day.\\"]"]);' } },
  ],
};
