export default {
  id: 'js-dom-practice',
  title: { en: 'Practice: small page programs', hi: 'Practice: chhote page programs' },
  blocks: [
    { en: 'Now functions that work on a real page. No clicks yet, they come in the next section.', hi: 'Ab asli page par kaam karne wale functions. Clicks agle section mein.' },
    { exercise: { task: { en: `\`tableData()\`: the table as a list of objects \`{ City: 'Pune', Sales: '120' }\` (the keys come from the head).`, hi: `\`tableData()\`: table objects ki list \`{ City: 'Pune', Sales: '120' }\` (keys head se).` }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; } td, th { padding: 6px 14px; border-bottom: 1px solid #ccd; text-align: left; }
  .best { background: #dff5e3; font-weight: 700; } mark { background: #ffe58a; }
}
</style>
<header><h1 id="title">Report</h1></header>
<table id="t"><tr><th>City</th><th>Sales</th></tr><tr><td>Pune</td><td>120</td></tr><tr><td>Goa</td><td>80</td></tr><tr><td>Agra</td><td>200</td></tr></table>
<p class="text">JavaScript changes pages. Pages become apps.</p>
<ul id="nav"><li><a href="#a">A</a></li><li><a href="#b">B</a></li></ul>
<div id="out"></div>`, starter: '', solution: `function tableData() {
  const [head, ...rows] = [...document.querySelectorAll('#t tr')].map(
    (tr) => [...tr.children].map((c) => c.textContent),
  );
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}`, test: 'return jsx({"do":[["x","tableData()"]]},["[{ City: \\"Pune\\", Sales: \\"120\\" }, { City: \\"Goa\\", Sales: \\"80\\" }, { City: \\"Agra\\", Sales: \\"200\\" }]"]);' } },
    { exercise: { task: { en: '`markBest()`: the row with the highest sales gets the class `best`.', hi: '`markBest()`: sabse zyada sales wali row ko class `best`.' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; } td, th { padding: 6px 14px; border-bottom: 1px solid #ccd; text-align: left; }
  .best { background: #dff5e3; font-weight: 700; } mark { background: #ffe58a; }
}
</style>
<header><h1 id="title">Report</h1></header>
<table id="t"><tr><th>City</th><th>Sales</th></tr><tr><td>Pune</td><td>120</td></tr><tr><td>Goa</td><td>80</td></tr><tr><td>Agra</td><td>200</td></tr></table>
<p class="text">JavaScript changes pages. Pages become apps.</p>
<ul id="nav"><li><a href="#a">A</a></li><li><a href="#b">B</a></li></ul>
<div id="out"></div>`, starter: '', solution: `function markBest() {
  const rows = [...document.querySelectorAll('#t tr')].slice(1);
  const sales = (row) => Number(row.children[1].textContent);
  rows.toSorted((a, b) => sales(b) - sales(a))[0].classList.add('best');
}`, test: `return jsx({"do":[["x","(() => { markBest(); return [...document.querySelectorAll('.best')].map((r) => r.textContent); })()"]]},["[\\"Agra200\\"]"]);` } },
    { exercise: { task: { en: '`addSumRow()`: a last row `Total` with the sum of the sales.', hi: '`addSumRow()`: aakhri row `Total`, sales ke jod ke saath.' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; } td, th { padding: 6px 14px; border-bottom: 1px solid #ccd; text-align: left; }
  .best { background: #dff5e3; font-weight: 700; } mark { background: #ffe58a; }
}
</style>
<header><h1 id="title">Report</h1></header>
<table id="t"><tr><th>City</th><th>Sales</th></tr><tr><td>Pune</td><td>120</td></tr><tr><td>Goa</td><td>80</td></tr><tr><td>Agra</td><td>200</td></tr></table>
<p class="text">JavaScript changes pages. Pages become apps.</p>
<ul id="nav"><li><a href="#a">A</a></li><li><a href="#b">B</a></li></ul>
<div id="out"></div>`, starter: '', solution: `function addSumRow() {
  const cells = [...document.querySelectorAll('#t td:last-child')];
  const row = document.querySelector('#t').insertRow();
  row.insertCell().textContent = 'Total';
  row.insertCell().textContent = cells.reduce(
    (s, c) => s + Number(c.textContent),
    0,
  );
}`, test: `return jsx({"do":[["x","(() => { addSumRow(); return document.querySelector('#t tr:last-child').textContent.replace(/\\\\s+/g, ' ').trim(); })()"]]},["\\"Total400\\""]);` } },
    { exercise: { task: { en: '`sortTable(column)`: sorts the rows (not the head) by the text of this column.', hi: '`sortTable(column)`: rows (head nahi) is column ke text se sort.' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; } td, th { padding: 6px 14px; border-bottom: 1px solid #ccd; text-align: left; }
  .best { background: #dff5e3; font-weight: 700; } mark { background: #ffe58a; }
}
</style>
<header><h1 id="title">Report</h1></header>
<table id="t"><tr><th>City</th><th>Sales</th></tr><tr><td>Pune</td><td>120</td></tr><tr><td>Goa</td><td>80</td></tr><tr><td>Agra</td><td>200</td></tr></table>
<p class="text">JavaScript changes pages. Pages become apps.</p>
<ul id="nav"><li><a href="#a">A</a></li><li><a href="#b">B</a></li></ul>
<div id="out"></div>`, starter: '', solution: `function sortTable(column) {
  const rows = [...document.querySelectorAll('#t tr')].slice(1);
  rows.sort((a, b) =>
    a.children[column].textContent.localeCompare(
      b.children[column].textContent,
      undefined,
      { numeric: true },
    ),
  );
  rows[0].parentElement.append(...rows);
}`, test: `return jsx({"do":[["x","(() => { sortTable(0); const a = see('#t td:first-child'); sortTable(1); return [a, see('#t td:first-child')]; })()"]]},["[[\\"Agra\\", \\"Goa\\", \\"Pune\\"], [\\"Goa\\", \\"Pune\\", \\"Agra\\"]]"]);` } },
    { exercise: { task: { en: '`highlight(word)`: every hit of the word in `.text` gets `<mark>`; a second call removes the old marks first.', hi: '`highlight(word)`: `.text` mein word ke har hit par `<mark>`; doosra call pehle purane marks hataye.' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; } td, th { padding: 6px 14px; border-bottom: 1px solid #ccd; text-align: left; }
  .best { background: #dff5e3; font-weight: 700; } mark { background: #ffe58a; }
}
</style>
<header><h1 id="title">Report</h1></header>
<table id="t"><tr><th>City</th><th>Sales</th></tr><tr><td>Pune</td><td>120</td></tr><tr><td>Goa</td><td>80</td></tr><tr><td>Agra</td><td>200</td></tr></table>
<p class="text">JavaScript changes pages. Pages become apps.</p>
<ul id="nav"><li><a href="#a">A</a></li><li><a href="#b">B</a></li></ul>
<div id="out"></div>`, starter: '', solution: `function highlight(word) {
  const p = document.querySelector('.text');
  const text = p.textContent;
  p.replaceChildren();
  for (const part of text.split(new RegExp(\`(\${word})\`, 'gi'))) {
    if (part.toLowerCase() === word.toLowerCase()) {
      const mark = document.createElement('mark');
      mark.textContent = part;
      p.append(mark);
    } else p.append(part);
  }
}`, test: `return jsx({"do":[["x","(() => { highlight('pages'); return see('mark'); })()"],["x","(() => { highlight('apps'); return [...document.querySelectorAll('mark')].map((m) => m.textContent); })()"]]},["[\\"pages\\", \\"Pages\\"]","[\\"apps\\"]"]);` } },
    { exercise: { task: { en: '`activate(hash)`: the link with this address gets `aria-current="page"`, all others lose it.', hi: '`activate(hash)`: is address wale link ko `aria-current="page"`, baaki se hatao.' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; } td, th { padding: 6px 14px; border-bottom: 1px solid #ccd; text-align: left; }
  .best { background: #dff5e3; font-weight: 700; } mark { background: #ffe58a; }
}
</style>
<header><h1 id="title">Report</h1></header>
<table id="t"><tr><th>City</th><th>Sales</th></tr><tr><td>Pune</td><td>120</td></tr><tr><td>Goa</td><td>80</td></tr><tr><td>Agra</td><td>200</td></tr></table>
<p class="text">JavaScript changes pages. Pages become apps.</p>
<ul id="nav"><li><a href="#a">A</a></li><li><a href="#b">B</a></li></ul>
<div id="out"></div>`, starter: '', solution: `function activate(hash) {
  for (const a of document.querySelectorAll('#nav a')) {
    if (a.getAttribute('href') === hash)
      a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}`, test: `return jsx({"do":[["x","(() => { activate('#a'); activate('#b'); return [...document.querySelectorAll('[aria-current]')].map((a) => a.textContent); })()"]]},["[\\"B\\"]"]);` } },
    { exercise: { task: { en: '`buildToc()`: builds in `#out` a list of links for all headings (`h1` to `h3`) of the page and gives missing ids (`s1`, `s2` …).', hi: '`buildToc()`: `#out` mein page ki saari headings (`h1` se `h3`) ke links ki list, jinki id na ho unhe `s1`, `s2` … do.' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; } td, th { padding: 6px 14px; border-bottom: 1px solid #ccd; text-align: left; }
  .best { background: #dff5e3; font-weight: 700; } mark { background: #ffe58a; }
}
</style>
<header><h1 id="title">Report</h1></header>
<table id="t"><tr><th>City</th><th>Sales</th></tr><tr><td>Pune</td><td>120</td></tr><tr><td>Goa</td><td>80</td></tr><tr><td>Agra</td><td>200</td></tr></table>
<p class="text">JavaScript changes pages. Pages become apps.</p>
<ul id="nav"><li><a href="#a">A</a></li><li><a href="#b">B</a></li></ul>
<div id="out"></div>`, starter: '', solution: `function buildToc() {
  const ul = document.createElement('ul');
  let n = 0;
  for (const h of document.querySelectorAll('h1, h2, h3')) {
    h.id ||= \`s\${++n}\`;
    const a = document.createElement('a');
    a.href = \`#\${h.id}\`;
    a.textContent = h.textContent;
    const li = document.createElement('li');
    li.append(a);
    ul.append(li);
  }
  document.querySelector('#out').replaceChildren(ul);
}`, test: `return jsx({"do":[["x","(() => { document.body.append(Object.assign(document.createElement('h2'), { textContent: 'More' })); buildToc(); return [...document.querySelectorAll('#out a')].map((a) => a.textContent + a.getAttribute('href')); })()"]]},["[\\"Report#title\\", \\"More#s1\\"]"]);` } },
    { exercise: { task: { en: '`countTags()`: an object with the number of each tag in the `body` (small names, without `script` and `style`).', hi: '`countTags()`: `body` mein har tag ki ginti ka object (chhote naam, `script` aur `style` nahi).' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; } td, th { padding: 6px 14px; border-bottom: 1px solid #ccd; text-align: left; }
  .best { background: #dff5e3; font-weight: 700; } mark { background: #ffe58a; }
}
</style>
<header><h1 id="title">Report</h1></header>
<table id="t"><tr><th>City</th><th>Sales</th></tr><tr><td>Pune</td><td>120</td></tr><tr><td>Goa</td><td>80</td></tr><tr><td>Agra</td><td>200</td></tr></table>
<p class="text">JavaScript changes pages. Pages become apps.</p>
<ul id="nav"><li><a href="#a">A</a></li><li><a href="#b">B</a></li></ul>
<div id="out"></div>`, starter: '', solution: `function countTags() {
  const count = {};
  for (const e of document.body.querySelectorAll('*:not(script, style)')) {
    const n = e.tagName.toLowerCase();
    count[n] = (count[n] ?? 0) + 1;
  }
  return count;
}`, test: 'return jsx({"do":[["x","countTags().td"],["x","countTags().li"]]},["6","2"]);' } },
    { exercise: { task: { en: '`barChart(data)`: for `{ Pune: 120, Goa: 60 }` builds in `#out` one `<div class="bar">` per entry; its width in percent is relative to the biggest value, its text is the name.', hi: '`barChart(data)`: `{ Pune: 120, Goa: 60 }` ke liye `#out` mein har entry ka `<div class="bar">`; width percent mein sabse badi value ke hisaab se, text naam.' }, html: `<style data-cs>
@layer base {
  table { border-collapse: collapse; } td, th { padding: 6px 14px; border-bottom: 1px solid #ccd; text-align: left; }
  .best { background: #dff5e3; font-weight: 700; } mark { background: #ffe58a; }
}
</style>
<header><h1 id="title">Report</h1></header>
<table id="t"><tr><th>City</th><th>Sales</th></tr><tr><td>Pune</td><td>120</td></tr><tr><td>Goa</td><td>80</td></tr><tr><td>Agra</td><td>200</td></tr></table>
<p class="text">JavaScript changes pages. Pages become apps.</p>
<ul id="nav"><li><a href="#a">A</a></li><li><a href="#b">B</a></li></ul>
<div id="out"></div>`, starter: '', solution: `function barChart(data) {
  const max = Math.max(...Object.values(data));
  document.querySelector('#out').replaceChildren(
    ...Object.entries(data).map(([name, value]) => {
      const div = document.createElement('div');
      div.className = 'bar';
      div.textContent = name;
      div.style.width = \`\${(value / max) * 100}%\`;
      return div;
    }),
  );
}`, test: `return jsx({"do":[["x","(() => { barChart({ Pune: 120, Goa: 60 }); return [...document.querySelectorAll('#out .bar')].map((b) => [b.textContent, b.style.width]); })()"]]},["[[\\"Pune\\", \\"100%\\"], [\\"Goa\\", \\"50%\\"]]"]);` } },
  ],
};
