export default {
  id: 'js-pj-doc-2',
  title: { en: 'Documents and PDFs: school and shop', hi: 'Documents aur PDFs: school aur dukaan' },
  blocks: [
    { h: { en: 'Exam paper', hi: 'Exam paper' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `paper(bank, marks, set)`: the questions in the order for a set (`A` = as they are, `B` = turned by 1 place to the left, `C` by 2 …), taken as long as the sum does not go beyond `marks` (too big ones are skipped).', hi: '**Step 1.** `paper(bank, marks, set)`: set ke order mein sawaal (`A` = jaise hain, `B` = 1 jagah baayein ghume, `C` 2 …), jab tak jod `marks` se zyada na ho (bade chhod do).' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  li { margin-bottom: 10px; } hr { height: 24px; margin: 0; border: 0; border-bottom: 1px solid #aab4c0; } .key { break-before: page; margin-top: 30px; padding-top: 14px; border-top: 3px solid; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const BANK = [
  { text: 'What is 7 × 8?', marks: 1, answer: '56' },
  { text: 'Name the capital of India.', marks: 1, answer: 'New Delhi' },
  { text: 'Explain a loop.', marks: 3, answer: 'It repeats code.' },
  {
    text: 'What does SQL stand for?',
    marks: 2,
    answer: 'Structured Query Language',
  },
  {
    text: 'Draw the box model.',
    marks: 5,
    answer: 'content, padding, border, margin',
  },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const BANK = [
  { text: 'What is 7 × 8?', marks: 1, answer: '56' },
  { text: 'Name the capital of India.', marks: 1, answer: 'New Delhi' },
  { text: 'Explain a loop.', marks: 3, answer: 'It repeats code.' },
  {
    text: 'What does SQL stand for?',
    marks: 2,
    answer: 'Structured Query Language',
  },
  {
    text: 'Draw the box model.',
    marks: 5,
    answer: 'content, padding, border, margin',
  },
];

function paper(bank, marks, set) {
  const by = set.charCodeAt(0) - 65;
  const turned = [...bank.slice(by), ...bank.slice(0, by)];
  let left = marks;
  return turned.filter((q) => {
    if (q.marks > left) return false;
    left -= q.marks;
    return true;
  });
}`, test: `return jsx({"do":[["x","['A', 'B', 'C'].map((s) => paper(BANK, 7, s).map((q) => q.marks))"]]},["[[1, 1, 3, 2], [1, 3, 2, 1], [3, 2, 1, 1]]"]);` } },
    { exercise: { task: { en: '**Step 2.** The paper for set `B` and 7 marks: `<h1>Test, set B</h1><p>7 marks, 14 minutes</p>` (2 minutes per mark of the **chosen** questions), an `<ol>` with `<li>text <i>(2)</i></li>` and, for each mark, one empty `<hr>` to write on; on a new page `<section class="key"><h2>Answers</h2><ol>…`.', hi: '**Step 2.** Set `B` aur 7 marks ka paper: `<h1>Test, set B</h1><p>7 marks, 14 minutes</p>` (**chune** sawaalon ke har mark par 2 minute), `<ol>` mein `<li>text <i>(2)</i></li>` aur har mark ka ek khaali `<hr>` likhne ko; naye page par `<section class="key"><h2>Answers</h2><ol>…`.' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  li { margin-bottom: 10px; } hr { height: 24px; margin: 0; border: 0; border-bottom: 1px solid #aab4c0; } .key { break-before: page; margin-top: 30px; padding-top: 14px; border-top: 3px solid; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const BANK = [
  { text: 'What is 7 × 8?', marks: 1, answer: '56' },
  { text: 'Name the capital of India.', marks: 1, answer: 'New Delhi' },
  { text: 'Explain a loop.', marks: 3, answer: 'It repeats code.' },
  {
    text: 'What does SQL stand for?',
    marks: 2,
    answer: 'Structured Query Language',
  },
  {
    text: 'Draw the box model.',
    marks: 5,
    answer: 'content, padding, border, margin',
  },
];

function paper(bank, marks, set) {
  const by = set.charCodeAt(0) - 65;
  const turned = [...bank.slice(by), ...bank.slice(0, by)];
  let left = marks;
  return turned.filter((q) => {
    if (q.marks > left) return false;
    left -= q.marks;
    return true;
  });
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const BANK = [
  { text: 'What is 7 × 8?', marks: 1, answer: '56' },
  { text: 'Name the capital of India.', marks: 1, answer: 'New Delhi' },
  { text: 'Explain a loop.', marks: 3, answer: 'It repeats code.' },
  {
    text: 'What does SQL stand for?',
    marks: 2,
    answer: 'Structured Query Language',
  },
  {
    text: 'Draw the box model.',
    marks: 5,
    answer: 'content, padding, border, margin',
  },
];

function paper(bank, marks, set) {
  const by = set.charCodeAt(0) - 65;
  const turned = [...bank.slice(by), ...bank.slice(0, by)];
  let left = marks;
  return turned.filter((q) => {
    if (q.marks > left) return false;
    left -= q.marks;
    return true;
  });
}

const list = paper(BANK, 7, 'B');
const sum = list.reduce((s, q) => s + q.marks, 0);
$('#doc').innerHTML =
  \`<h1>Test, set B</h1><p>\${sum} marks, \${sum * 2} minutes</p>
  <ol>\${list.map((q) => \`<li>\${q.text} <i>(\${q.marks})</i>\${'<hr>'.repeat(q.marks)}</li>\`).join('')}</ol>
  <section class="key"><h2>Answers</h2><ol>\${list.map((q) => \`<li>\${q.answer}</li>\`).join('')}</ol></section>\`;`, test: `return jsx({"do":[["x","[see('h1'), see('#doc > p'), see('#doc > ol i'), see('.key li'), document.querySelectorAll('hr').length]"]]},["[\\"Test, set B\\", \\"7 marks, 14 minutes\\", [\\"(1)\\", \\"(3)\\", \\"(2)\\", \\"(1)\\"], [\\"New Delhi\\", \\"It repeats code.\\", \\"Structured Query Language\\", \\"56\\"], 7]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#save`: it saves the finished sheet as a file `exam-paper.html`: a complete page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Exam paper</title>`, the content of `#doc`) in a `Blob`, a link with `download`, a click, and the address is given back.', hi: '**Step 3.** Button `#save`: taiyaar sheet file `exam-paper.html` mein: poora page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Exam paper</title>`, `#doc` ka content) `Blob` mein, `download` wala link, click, aur address wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  li { margin-bottom: 10px; } hr { height: 24px; margin: 0; border: 0; border-bottom: 1px solid #aab4c0; } .key { break-before: page; margin-top: 30px; padding-top: 14px; border-top: 3px solid; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const BANK = [
  { text: 'What is 7 × 8?', marks: 1, answer: '56' },
  { text: 'Name the capital of India.', marks: 1, answer: 'New Delhi' },
  { text: 'Explain a loop.', marks: 3, answer: 'It repeats code.' },
  {
    text: 'What does SQL stand for?',
    marks: 2,
    answer: 'Structured Query Language',
  },
  {
    text: 'Draw the box model.',
    marks: 5,
    answer: 'content, padding, border, margin',
  },
];

function paper(bank, marks, set) {
  const by = set.charCodeAt(0) - 65;
  const turned = [...bank.slice(by), ...bank.slice(0, by)];
  let left = marks;
  return turned.filter((q) => {
    if (q.marks > left) return false;
    left -= q.marks;
    return true;
  });
}

const list = paper(BANK, 7, 'B');
const sum = list.reduce((s, q) => s + q.marks, 0);
$('#doc').innerHTML =
  \`<h1>Test, set B</h1><p>\${sum} marks, \${sum * 2} minutes</p>
  <ol>\${list.map((q) => \`<li>\${q.text} <i>(\${q.marks})</i>\${'<hr>'.repeat(q.marks)}</li>\`).join('')}</ol>
  <section class="key"><h2>Answers</h2><ol>\${list.map((q) => \`<li>\${q.answer}</li>\`).join('')}</ol></section>\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const BANK = [
  { text: 'What is 7 × 8?', marks: 1, answer: '56' },
  { text: 'Name the capital of India.', marks: 1, answer: 'New Delhi' },
  { text: 'Explain a loop.', marks: 3, answer: 'It repeats code.' },
  {
    text: 'What does SQL stand for?',
    marks: 2,
    answer: 'Structured Query Language',
  },
  {
    text: 'Draw the box model.',
    marks: 5,
    answer: 'content, padding, border, margin',
  },
];

function paper(bank, marks, set) {
  const by = set.charCodeAt(0) - 65;
  const turned = [...bank.slice(by), ...bank.slice(0, by)];
  let left = marks;
  return turned.filter((q) => {
    if (q.marks > left) return false;
    left -= q.marks;
    return true;
  });
}

const list = paper(BANK, 7, 'B');
const sum = list.reduce((s, q) => s + q.marks, 0);
$('#doc').innerHTML =
  \`<h1>Test, set B</h1><p>\${sum} marks, \${sum * 2} minutes</p>
  <ol>\${list.map((q) => \`<li>\${q.text} <i>(\${q.marks})</i>\${'<hr>'.repeat(q.marks)}</li>\`).join('')}</ol>
  <section class="key"><h2>Answers</h2><ol>\${list.map((q) => \`<li>\${q.answer}</li>\`).join('')}</ol></section>\`;

function page() {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Exam paper</title></head><body>\${$('#doc').innerHTML}</body></html>\`;
}
$('#save').addEventListener('click', () => {
  const url = URL.createObjectURL(
    new Blob([page()], { type: 'text/html' }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: 'exam-paper.html',
  });
  link.click();
  URL.revokeObjectURL(url);
});`, test: `return jsx({"do":[["x","[page().startsWith('<!DOCTYPE html>'), page().includes('charset=\\"utf-8\\"'), new DOMParser().parseFromString(page(), 'text/html').title]"],["x","(() => { const names = []; const old = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { names.push(this.download, this.href.slice(0, 5)); }; document.querySelector('#save').click(); HTMLAnchorElement.prototype.click = old; return names; })()"]]},["[true, true, \\"Exam paper\\"]","[\\"exam-paper.html\\", \\"blob:\\"]"]);` } },
    { h: { en: 'Recipe card', hi: 'Recipe card' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `amount(n, unit)`: kitchen numbers: `ml`/`g` rounded to 5, from 1000 on `1.2 l`/`1.2 kg`; other units in quarters with the signs `¼ ½ ¾` (`1½ tsp`, `¾`, `2`). `scale(recipe, people)`: a new list `[name, text]`.', hi: '**Step 1.** `amount(n, unit)`: kitchen numbers: `ml`/`g` 5 tak round, 1000 se `1.2 l`/`1.2 kg`; baaki units quarters mein, signs `¼ ½ ¾` (`1½ tsp`, `¾`, `2`). `scale(recipe, people)`: nayi list `[naam, text]`.' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  #doc input { width: 54px; padding: 4px; font: inherit; } ul { columns: 2; padding-left: 18px; } ol li { margin: 6px 0; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A5; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #print { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="print">Print</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const RECIPE = {
  name: 'Masala chai',
  serves: 2,
  items: [
    ['Water', 300, 'ml'],
    ['Milk', 200, 'ml'],
    ['Tea', 2, 'tsp'],
    ['Cardamom', 3, ''],
  ],
  steps: [
    'Boil water with the spices.',
    'Add tea, wait 2 minutes.',
    'Add milk, boil once.',
  ],
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const RECIPE = {
  name: 'Masala chai',
  serves: 2,
  items: [
    ['Water', 300, 'ml'],
    ['Milk', 200, 'ml'],
    ['Tea', 2, 'tsp'],
    ['Cardamom', 3, ''],
  ],
  steps: [
    'Boil water with the spices.',
    'Add tea, wait 2 minutes.',
    'Add milk, boil once.',
  ],
};

function amount(n, unit) {
  if (unit === 'ml' || unit === 'g') {
    const r = Math.round(n / 5) * 5;
    return r >= 1000
      ? \`\${Number((r / 1000).toFixed(1))} \${unit === 'ml' ? 'l' : 'kg'}\`
      : \`\${r} \${unit}\`;
  }
  const q = Math.round(n * 4);
  const whole = Math.floor(q / 4);
  const text = \`\${whole || (q % 4 ? '' : 0)}\${['', '¼', '½', '¾'][q % 4]}\`;
  return \`\${text} \${unit}\`.trim();
}
const scale = (recipe, people) =>
  recipe.items.map(([name, n, unit]) => [
    name,
    amount((n * people) / recipe.serves, unit),
  ]);`, test: `return jsx({"do":[["x","[amount(1.5, 'tsp'), amount(0.75, ''), amount(1240, 'ml'), amount(133, 'g'), amount(4, 'cups')]"],["x","[scale(RECIPE, 1), scale(RECIPE, 9)]"]]},["[\\"1½ tsp\\", \\"¾\\", \\"1.2 l\\", \\"135 g\\", \\"4 cups\\"]","[[[\\"Water\\", \\"150 ml\\"], [\\"Milk\\", \\"100 ml\\"], [\\"Tea\\", \\"1 tsp\\"], [\\"Cardamom\\", \\"1½\\"]], [[\\"Water\\", \\"1.4 l\\"], [\\"Milk\\", \\"900 ml\\"], [\\"Tea\\", \\"9 tsp\\"], [\\"Cardamom\\", \\"13½\\"]]]"]);` } },
    { exercise: { task: { en: '**Step 2.** `draw(people)`: `<h1>Masala chai</h1><p>For <input type="number" min="1" value="2"> people</p>`, a `<ul>` with `<li><b>300 ml</b> Water</li>`, an `<ol>` with the steps. A change of the number draws anew (start 2).', hi: '**Step 2.** `draw(people)`: `<h1>Masala chai</h1><p>For <input type="number" min="1" value="2"> people</p>`, `<ul>` mein `<li><b>300 ml</b> Water</li>`, `<ol>` mein steps. Number badle toh dobara draw (shuru 2).' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  #doc input { width: 54px; padding: 4px; font: inherit; } ul { columns: 2; padding-left: 18px; } ol li { margin: 6px 0; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A5; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #print { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="print">Print</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const RECIPE = {
  name: 'Masala chai',
  serves: 2,
  items: [
    ['Water', 300, 'ml'],
    ['Milk', 200, 'ml'],
    ['Tea', 2, 'tsp'],
    ['Cardamom', 3, ''],
  ],
  steps: [
    'Boil water with the spices.',
    'Add tea, wait 2 minutes.',
    'Add milk, boil once.',
  ],
};

function amount(n, unit) {
  if (unit === 'ml' || unit === 'g') {
    const r = Math.round(n / 5) * 5;
    return r >= 1000
      ? \`\${Number((r / 1000).toFixed(1))} \${unit === 'ml' ? 'l' : 'kg'}\`
      : \`\${r} \${unit}\`;
  }
  const q = Math.round(n * 4);
  const whole = Math.floor(q / 4);
  const text = \`\${whole || (q % 4 ? '' : 0)}\${['', '¼', '½', '¾'][q % 4]}\`;
  return \`\${text} \${unit}\`.trim();
}
const scale = (recipe, people) =>
  recipe.items.map(([name, n, unit]) => [
    name,
    amount((n * people) / recipe.serves, unit),
  ]);

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const RECIPE = {
  name: 'Masala chai',
  serves: 2,
  items: [
    ['Water', 300, 'ml'],
    ['Milk', 200, 'ml'],
    ['Tea', 2, 'tsp'],
    ['Cardamom', 3, ''],
  ],
  steps: [
    'Boil water with the spices.',
    'Add tea, wait 2 minutes.',
    'Add milk, boil once.',
  ],
};

function amount(n, unit) {
  if (unit === 'ml' || unit === 'g') {
    const r = Math.round(n / 5) * 5;
    return r >= 1000
      ? \`\${Number((r / 1000).toFixed(1))} \${unit === 'ml' ? 'l' : 'kg'}\`
      : \`\${r} \${unit}\`;
  }
  const q = Math.round(n * 4);
  const whole = Math.floor(q / 4);
  const text = \`\${whole || (q % 4 ? '' : 0)}\${['', '¼', '½', '¾'][q % 4]}\`;
  return \`\${text} \${unit}\`.trim();
}
const scale = (recipe, people) =>
  recipe.items.map(([name, n, unit]) => [
    name,
    amount((n * people) / recipe.serves, unit),
  ]);

function draw(people) {
  $('#doc').innerHTML =
    \`<h1>\${RECIPE.name}</h1><p>For <input type="number" min="1" value="\${people}"> people</p>
    <ul>\${scale(RECIPE, people)
      .map(([name, text]) => \`<li><b>\${text}</b> \${name}</li>\`)
      .join('')}</ul>
    <ol>\${RECIPE.steps.map((s) => \`<li>\${s}</li>\`).join('')}</ol>\`;
}
$('#doc').addEventListener('change', (event) =>
  draw(Math.max(1, Number(event.target.value))),
);
draw(2);`, test: `return jsx({"do":[["x","see('#doc ul li')"],["input","#doc input","5"],["fire","#doc input","change"],["x","[see('#doc ul b'), document.querySelector('#doc input').value]"]]},["[\\"300 ml Water\\", \\"200 ml Milk\\", \\"2 tsp Tea\\", \\"3 Cardamom\\"]","[[\\"750 ml\\", \\"500 ml\\", \\"5 tsp\\", \\"7½\\"], \\"5\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `recipe-card` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `recipe-card` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  #doc input { width: 54px; padding: 4px; font: inherit; } ul { columns: 2; padding-left: 18px; } ol li { margin: 6px 0; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A5; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #print { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="print">Print</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const RECIPE = {
  name: 'Masala chai',
  serves: 2,
  items: [
    ['Water', 300, 'ml'],
    ['Milk', 200, 'ml'],
    ['Tea', 2, 'tsp'],
    ['Cardamom', 3, ''],
  ],
  steps: [
    'Boil water with the spices.',
    'Add tea, wait 2 minutes.',
    'Add milk, boil once.',
  ],
};

function amount(n, unit) {
  if (unit === 'ml' || unit === 'g') {
    const r = Math.round(n / 5) * 5;
    return r >= 1000
      ? \`\${Number((r / 1000).toFixed(1))} \${unit === 'ml' ? 'l' : 'kg'}\`
      : \`\${r} \${unit}\`;
  }
  const q = Math.round(n * 4);
  const whole = Math.floor(q / 4);
  const text = \`\${whole || (q % 4 ? '' : 0)}\${['', '¼', '½', '¾'][q % 4]}\`;
  return \`\${text} \${unit}\`.trim();
}
const scale = (recipe, people) =>
  recipe.items.map(([name, n, unit]) => [
    name,
    amount((n * people) / recipe.serves, unit),
  ]);

function draw(people) {
  $('#doc').innerHTML =
    \`<h1>\${RECIPE.name}</h1><p>For <input type="number" min="1" value="\${people}"> people</p>
    <ul>\${scale(RECIPE, people)
      .map(([name, text]) => \`<li><b>\${text}</b> \${name}</li>\`)
      .join('')}</ul>
    <ol>\${RECIPE.steps.map((s) => \`<li>\${s}</li>\`).join('')}</ol>\`;
}
$('#doc').addEventListener('change', (event) =>
  draw(Math.max(1, Number(event.target.value))),
);
draw(2);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const RECIPE = {
  name: 'Masala chai',
  serves: 2,
  items: [
    ['Water', 300, 'ml'],
    ['Milk', 200, 'ml'],
    ['Tea', 2, 'tsp'],
    ['Cardamom', 3, ''],
  ],
  steps: [
    'Boil water with the spices.',
    'Add tea, wait 2 minutes.',
    'Add milk, boil once.',
  ],
};

function amount(n, unit) {
  if (unit === 'ml' || unit === 'g') {
    const r = Math.round(n / 5) * 5;
    return r >= 1000
      ? \`\${Number((r / 1000).toFixed(1))} \${unit === 'ml' ? 'l' : 'kg'}\`
      : \`\${r} \${unit}\`;
  }
  const q = Math.round(n * 4);
  const whole = Math.floor(q / 4);
  const text = \`\${whole || (q % 4 ? '' : 0)}\${['', '¼', '½', '¾'][q % 4]}\`;
  return \`\${text} \${unit}\`.trim();
}
const scale = (recipe, people) =>
  recipe.items.map(([name, n, unit]) => [
    name,
    amount((n * people) / recipe.serves, unit),
  ]);

function draw(people) {
  $('#doc').innerHTML =
    \`<h1>\${RECIPE.name}</h1><p>For <input type="number" min="1" value="\${people}"> people</p>
    <ul>\${scale(RECIPE, people)
      .map(([name, text]) => \`<li><b>\${text}</b> \${name}</li>\`)
      .join('')}</ul>
    <ol>\${RECIPE.steps.map((s) => \`<li>\${s}</li>\`).join('')}</ol>\`;
}
$('#doc').addEventListener('change', (event) =>
  draw(Math.max(1, Number(event.target.value))),
);
draw(2);

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'recipe-card';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"recipe-card\\", true]"]);` } },
    { h: { en: 'Maths worksheet', hi: 'Maths worksheet' } },
    { result: 8 },
    { exercise: { task: { en: `**Step 1.** \`tasks(seed, n)\`: always the same "random" tasks for the same seed: \`s = (s × 16807) % 2147483647\`, each number is \`2 + s % 11\` (first \`a\`, then \`b\`); the kind goes round \`×\`, \`+\`, \`−\` (at \`−\` the greater one first). Give \`[{ text: '5 × 7', answer: 35 }]\`.`, hi: `**Step 1.** \`tasks(seed, n)\`: same seed par hamesha same "random" tasks: \`s = (s × 16807) % 2147483647\`, har number \`2 + s % 11\` (pehle \`a\`, phir \`b\`); kind baari baari \`×\`, \`+\`, \`−\` (\`−\` par bada pehle). \`[{ text: '5 × 7', answer: 35 }]\` do.` }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .tasks { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; font-size: 17px; } .tasks label { white-space: nowrap; } .tasks input { width: 44px; border: 0; border-bottom: 1.5px solid #8793a1; font: inherit; } .ok { color: #15803d; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const SEED = 7;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SEED = 7;

function tasks(seed, n) {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return 2 + (s % 11);
  };
  return Array.from({ length: n }, (_, i) => {
    let [a, b] = [next(), next()];
    const kind = '×+−'[i % 3];
    if (kind === '−' && b > a) [a, b] = [b, a];
    return {
      text: \`\${a} \${kind} \${b}\`,
      answer: kind === '×' ? a * b : kind === '+' ? a + b : a - b,
    };
  });
}`, test: 'return jsx({"do":[["x","tasks(7, 4)"],["x","[tasks(3, 30).every((t) => t.answer >= 0), tasks(3, 2)[0].text === tasks(3, 2)[0].text]"]]},[["[{ text: \\"6 × 9\\", answer: 54 }, { text: \\"8 + 8\\", answer: 16 }, { text: \\"11 − 11\\", answer: 0 }, { text: \\"5 × 9\\", answer: 45 }]","[{ answer: 54, text: \\"6 × 9\\" }, { answer: 16, text: \\"8 + 8\\" }, { answer: 0, text: \\"11 − 11\\" }, { answer: 45, text: \\"5 × 9\\" }]"],"[true, true]"]);' } },
    { exercise: { task: { en: '**Step 2.** `#doc`: `<h1>Worksheet 7</h1>`, a `<div class="tasks">` with 12 `<label>5 × 7 = <input inputmode="numeric"></label>`, and `<p id="note">`. While typing, right answers give the `label` the class `ok`; `#note` says `3 of 12 right`. On paper the fields are only lines.', hi: '**Step 2.** `#doc`: `<h1>Worksheet 7</h1>`, `<div class="tasks">` mein 12 `<label>5 × 7 = <input inputmode="numeric"></label>`, aur `<p id="note">`. Likhte waqt sahi jawab `label` ko class `ok` de; `#note` `3 of 12 right`. Kaagaz par fields sirf lines.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .tasks { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; font-size: 17px; } .tasks label { white-space: nowrap; } .tasks input { width: 44px; border: 0; border-bottom: 1.5px solid #8793a1; font: inherit; } .ok { color: #15803d; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const SEED = 7;

function tasks(seed, n) {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return 2 + (s % 11);
  };
  return Array.from({ length: n }, (_, i) => {
    let [a, b] = [next(), next()];
    const kind = '×+−'[i % 3];
    if (kind === '−' && b > a) [a, b] = [b, a];
    return {
      text: \`\${a} \${kind} \${b}\`,
      answer: kind === '×' ? a * b : kind === '+' ? a + b : a - b,
    };
  });
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SEED = 7;

function tasks(seed, n) {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return 2 + (s % 11);
  };
  return Array.from({ length: n }, (_, i) => {
    let [a, b] = [next(), next()];
    const kind = '×+−'[i % 3];
    if (kind === '−' && b > a) [a, b] = [b, a];
    return {
      text: \`\${a} \${kind} \${b}\`,
      answer: kind === '×' ? a * b : kind === '+' ? a + b : a - b,
    };
  });
}

const list = tasks(SEED, 12);
$('#doc').innerHTML =
  \`<h1>Worksheet \${SEED}</h1><div class="tasks">\${list.map((t) => \`<label>\${t.text} = <input inputmode="numeric"></label>\`).join('')}</div><p id="note"></p>\`;
function check() {
  const labels = [...document.querySelectorAll('.tasks label')];
  labels.forEach((l, i) =>
    l.classList.toggle(
      'ok',
      l.lastElementChild.value.trim() === String(list[i].answer),
    ),
  );
  $('#note').textContent =
    \`\${labels.filter((l) => l.className === 'ok').length} of \${labels.length} right\`;
}
$('.tasks').addEventListener('input', check);
check();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.tasks label').length, see('#note')]"],["x","(() => { const f = [...document.querySelectorAll('.tasks input')]; f[0].value = String(tasks(7, 1)[0].answer); f[1].value = '999'; f[0].dispatchEvent(new Event('input', { bubbles: true })); return [see('#note'), document.querySelectorAll('.ok').length]; })()"]]},["[12, \\"0 of 12 right\\"]","[\\"1 of 12 right\\", 1]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#save`: it saves the finished sheet as a file `maths-worksheet.html`: a complete page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Maths worksheet</title>`, the content of `#doc`) in a `Blob`, a link with `download`, a click, and the address is given back.', hi: '**Step 3.** Button `#save`: taiyaar sheet file `maths-worksheet.html` mein: poora page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Maths worksheet</title>`, `#doc` ka content) `Blob` mein, `download` wala link, click, aur address wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .tasks { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; font-size: 17px; } .tasks label { white-space: nowrap; } .tasks input { width: 44px; border: 0; border-bottom: 1.5px solid #8793a1; font: inherit; } .ok { color: #15803d; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const SEED = 7;

function tasks(seed, n) {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return 2 + (s % 11);
  };
  return Array.from({ length: n }, (_, i) => {
    let [a, b] = [next(), next()];
    const kind = '×+−'[i % 3];
    if (kind === '−' && b > a) [a, b] = [b, a];
    return {
      text: \`\${a} \${kind} \${b}\`,
      answer: kind === '×' ? a * b : kind === '+' ? a + b : a - b,
    };
  });
}

const list = tasks(SEED, 12);
$('#doc').innerHTML =
  \`<h1>Worksheet \${SEED}</h1><div class="tasks">\${list.map((t) => \`<label>\${t.text} = <input inputmode="numeric"></label>\`).join('')}</div><p id="note"></p>\`;
function check() {
  const labels = [...document.querySelectorAll('.tasks label')];
  labels.forEach((l, i) =>
    l.classList.toggle(
      'ok',
      l.lastElementChild.value.trim() === String(list[i].answer),
    ),
  );
  $('#note').textContent =
    \`\${labels.filter((l) => l.className === 'ok').length} of \${labels.length} right\`;
}
$('.tasks').addEventListener('input', check);
check();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SEED = 7;

function tasks(seed, n) {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return 2 + (s % 11);
  };
  return Array.from({ length: n }, (_, i) => {
    let [a, b] = [next(), next()];
    const kind = '×+−'[i % 3];
    if (kind === '−' && b > a) [a, b] = [b, a];
    return {
      text: \`\${a} \${kind} \${b}\`,
      answer: kind === '×' ? a * b : kind === '+' ? a + b : a - b,
    };
  });
}

const list = tasks(SEED, 12);
$('#doc').innerHTML =
  \`<h1>Worksheet \${SEED}</h1><div class="tasks">\${list.map((t) => \`<label>\${t.text} = <input inputmode="numeric"></label>\`).join('')}</div><p id="note"></p>\`;
function check() {
  const labels = [...document.querySelectorAll('.tasks label')];
  labels.forEach((l, i) =>
    l.classList.toggle(
      'ok',
      l.lastElementChild.value.trim() === String(list[i].answer),
    ),
  );
  $('#note').textContent =
    \`\${labels.filter((l) => l.className === 'ok').length} of \${labels.length} right\`;
}
$('.tasks').addEventListener('input', check);
check();

function page() {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Maths worksheet</title></head><body>\${$('#doc').innerHTML}</body></html>\`;
}
$('#save').addEventListener('click', () => {
  const url = URL.createObjectURL(
    new Blob([page()], { type: 'text/html' }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: 'maths-worksheet.html',
  });
  link.click();
  URL.revokeObjectURL(url);
});`, test: `return jsx({"do":[["x","[page().startsWith('<!DOCTYPE html>'), page().includes('charset=\\"utf-8\\"'), new DOMParser().parseFromString(page(), 'text/html').title]"],["x","(() => { const names = []; const old = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { names.push(this.download, this.href.slice(0, 5)); }; document.querySelector('#save').click(); HTMLAnchorElement.prototype.click = old; return names; })()"]]},["[true, true, \\"Maths worksheet\\"]","[\\"maths-worksheet.html\\", \\"blob:\\"]"]);` } },
    { h: { en: 'Name badges', hi: 'Name badges' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** \`read(text)\`: one guest per line, \`name, firm\` → \`{ first, last, firm }\`; titles (\`Dr\`, \`Prof\`) belong to the first name; empty lines away, missing parts \`''\`. \`size(name)\`: letter size in px: 40 up to 6 signs, otherwise \`240 / length\` rounded, never below 18.`, hi: `**Step 1.** \`read(text)\`: har line ek guest, \`naam, firm\` → \`{ first, last, firm }\`; titles (\`Dr\`, \`Prof\`) pehle naam ke saath; khaali lines nahi, missing \`''\`. \`size(name)\`: letter size px: 6 signs tak 40, warna \`240 / length\` round, 18 se kam nahi.` }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  #doc { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .badge b { line-height: 1.05; text-align: center; } .badge { display: grid; align-content: center; justify-items: center; height: 130px; border-top: 16px solid #6b21a8; border-radius: 10px; background: #f5effb; break-inside: avoid; } textarea { box-sizing: border-box; width: 100%; margin-bottom: 12px; padding: 10px; font: inherit; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #print { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="print">Print</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const GUESTS =
  'Mia Sharma, Pixel & Co\\nDev, Tea Labs\\nDr Asha Rao, City Hospital\\n\\nOm Prakash Das,';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const GUESTS =
  'Mia Sharma, Pixel & Co\\nDev, Tea Labs\\nDr Asha Rao, City Hospital\\n\\nOm Prakash Das,';

function read(text) {
  return text
    .split('\\n')
    .filter((l) => l.trim())
    .map((l) => {
      const [name, firm = ''] = l.split(',').map((x) => x.trim());
      const words = name.split(/\\s+/);
      const n = /^(Dr|Prof)$/.test(words[0]) ? 2 : 1;
      return {
        first: words.slice(0, n).join(' '),
        last: words.slice(n).join(' '),
        firm,
      };
    });
}
const size = (name) =>
  name.length <= 6 ? 40 : Math.max(18, Math.round(240 / name.length));`, test: `return jsx({"do":[["x","read(GUESTS)"],["x","['Mia', 'Dr Asha', 'Maximilian der Grosse'].map(size)"]]},[["[{ first: \\"Mia\\", last: \\"Sharma\\", firm: \\"Pixel & Co\\" }, { first: \\"Dev\\", last: \\"\\", firm: \\"Tea Labs\\" }, { first: \\"Dr Asha\\", last: \\"Rao\\", firm: \\"City Hospital\\" }, { first: \\"Om\\", last: \\"Prakash Das\\", firm: \\"\\" }]","[{ firm: \\"Pixel & Co\\", first: \\"Mia\\", last: \\"Sharma\\" }, { firm: \\"Tea Labs\\", first: \\"Dev\\", last: \\"\\" }, { firm: \\"City Hospital\\", first: \\"Dr Asha\\", last: \\"Rao\\" }, { firm: \\"\\", first: \\"Om\\", last: \\"Prakash Das\\" }]"],"[40, 34, 18]"]);` } },
    { exercise: { task: { en: '**Step 2.** A `<textarea>` stands above the sheet (already there). `draw()`: one `<div class="badge"><b style="font-size: 40px">Mia</b><span>Sharma</span><small>Pixel & Co</small></div>` per guest in `#doc`; safe texts (`&`, `<`). Draw at the start and with each `input` of the text field.', hi: '**Step 2.** Sheet ke upar `<textarea>` hai (pehle se). `draw()`: `#doc` mein har guest ka `<div class="badge"><b style="font-size: 40px">Mia</b><span>Sharma</span><small>Pixel & Co</small></div>`; safe texts (`&`, `<`). Shuru mein aur text field ke har `input` par draw.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  #doc { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .badge b { line-height: 1.05; text-align: center; } .badge { display: grid; align-content: center; justify-items: center; height: 130px; border-top: 16px solid #6b21a8; border-radius: 10px; background: #f5effb; break-inside: avoid; } textarea { box-sizing: border-box; width: 100%; margin-bottom: 12px; padding: 10px; font: inherit; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #print { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="print">Print</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const GUESTS =
  'Mia Sharma, Pixel & Co\\nDev, Tea Labs\\nDr Asha Rao, City Hospital\\n\\nOm Prakash Das,';

function read(text) {
  return text
    .split('\\n')
    .filter((l) => l.trim())
    .map((l) => {
      const [name, firm = ''] = l.split(',').map((x) => x.trim());
      const words = name.split(/\\s+/);
      const n = /^(Dr|Prof)$/.test(words[0]) ? 2 : 1;
      return {
        first: words.slice(0, n).join(' '),
        last: words.slice(n).join(' '),
        firm,
      };
    });
}
const size = (name) =>
  name.length <= 6 ? 40 : Math.max(18, Math.round(240 / name.length));

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const GUESTS =
  'Mia Sharma, Pixel & Co\\nDev, Tea Labs\\nDr Asha Rao, City Hospital\\n\\nOm Prakash Das,';

function read(text) {
  return text
    .split('\\n')
    .filter((l) => l.trim())
    .map((l) => {
      const [name, firm = ''] = l.split(',').map((x) => x.trim());
      const words = name.split(/\\s+/);
      const n = /^(Dr|Prof)$/.test(words[0]) ? 2 : 1;
      return {
        first: words.slice(0, n).join(' '),
        last: words.slice(n).join(' '),
        firm,
      };
    });
}
const size = (name) =>
  name.length <= 6 ? 40 : Math.max(18, Math.round(240 / name.length));

const field = Object.assign(document.createElement('textarea'), {
  value: GUESTS,
  rows: 5,
});
$('#doc').before(field);
function draw() {
  const safe = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  $('#doc').innerHTML = read(field.value)
    .map(
      (g) =>
        \`<div class="badge"><b style="font-size: \${size(g.first)}px">\${safe(g.first)}</b><span>\${safe(g.last)}</span><small>\${safe(g.firm)}</small></div>\`,
    )
    .join('');
}
field.addEventListener('input', draw);
draw();`, test: `return jsx({"do":[["x","[see('.badge b'), see('.badge span'), see('.badge small'), document.querySelector('.badge b').style.fontSize]"],["input","textarea","<Zoya> Khan, A"],["x","[see('.badge b'), document.querySelectorAll('.badge').length]"]]},["[[\\"Mia\\", \\"Dev\\", \\"Dr Asha\\", \\"Om\\"], [\\"Sharma\\", \\"\\", \\"Rao\\", \\"Prakash Das\\"], [\\"Pixel & Co\\", \\"Tea Labs\\", \\"City Hospital\\", \\"\\"], \\"40px\\"]","[\\"<Zoya>\\", 1]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `name-badges` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `name-badges` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  #doc { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .badge b { line-height: 1.05; text-align: center; } .badge { display: grid; align-content: center; justify-items: center; height: 130px; border-top: 16px solid #6b21a8; border-radius: 10px; background: #f5effb; break-inside: avoid; } textarea { box-sizing: border-box; width: 100%; margin-bottom: 12px; padding: 10px; font: inherit; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #print { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="print">Print</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const GUESTS =
  'Mia Sharma, Pixel & Co\\nDev, Tea Labs\\nDr Asha Rao, City Hospital\\n\\nOm Prakash Das,';

function read(text) {
  return text
    .split('\\n')
    .filter((l) => l.trim())
    .map((l) => {
      const [name, firm = ''] = l.split(',').map((x) => x.trim());
      const words = name.split(/\\s+/);
      const n = /^(Dr|Prof)$/.test(words[0]) ? 2 : 1;
      return {
        first: words.slice(0, n).join(' '),
        last: words.slice(n).join(' '),
        firm,
      };
    });
}
const size = (name) =>
  name.length <= 6 ? 40 : Math.max(18, Math.round(240 / name.length));

const field = Object.assign(document.createElement('textarea'), {
  value: GUESTS,
  rows: 5,
});
$('#doc').before(field);
function draw() {
  const safe = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  $('#doc').innerHTML = read(field.value)
    .map(
      (g) =>
        \`<div class="badge"><b style="font-size: \${size(g.first)}px">\${safe(g.first)}</b><span>\${safe(g.last)}</span><small>\${safe(g.firm)}</small></div>\`,
    )
    .join('');
}
field.addEventListener('input', draw);
draw();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const GUESTS =
  'Mia Sharma, Pixel & Co\\nDev, Tea Labs\\nDr Asha Rao, City Hospital\\n\\nOm Prakash Das,';

function read(text) {
  return text
    .split('\\n')
    .filter((l) => l.trim())
    .map((l) => {
      const [name, firm = ''] = l.split(',').map((x) => x.trim());
      const words = name.split(/\\s+/);
      const n = /^(Dr|Prof)$/.test(words[0]) ? 2 : 1;
      return {
        first: words.slice(0, n).join(' '),
        last: words.slice(n).join(' '),
        firm,
      };
    });
}
const size = (name) =>
  name.length <= 6 ? 40 : Math.max(18, Math.round(240 / name.length));

const field = Object.assign(document.createElement('textarea'), {
  value: GUESTS,
  rows: 5,
});
$('#doc').before(field);
function draw() {
  const safe = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  $('#doc').innerHTML = read(field.value)
    .map(
      (g) =>
        \`<div class="badge"><b style="font-size: \${size(g.first)}px">\${safe(g.first)}</b><span>\${safe(g.last)}</span><small>\${safe(g.firm)}</small></div>\`,
    )
    .join('');
}
field.addEventListener('input', draw);
draw();

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'name-badges';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"name-badges\\", true]"]);` } },
    { h: { en: 'CV from data', hi: 'Data se CV' } },
    { result: 14 },
    { exercise: { task: { en: `**Step 1.** \`span({ from, to }, today)\`: \`Jun 2024 – Nov 2024 (6 months)\`; \`to: null\` = \`today\` (\`'2026-03'\`): \`Jan 2025 – now (1 year 3 months)\`; both months count; singular \`1 month\`, \`1 year\`; 0 parts are left out.`, hi: `**Step 1.** \`span({ from, to }, today)\`: \`Jun 2024 – Nov 2024 (6 months)\`; \`to: null\` = \`today\` (\`'2026-03'\`): \`Jan 2025 – now (1 year 3 months)\`; dono mahine ginte hain; singular \`1 month\`, \`1 year\`; 0 wale hisse nahi.` }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  h1 { margin: 0; font-weight: 300; font-size: 34px; } h2 { margin: 22px 0 8px; padding-bottom: 4px; border-bottom: 2px solid #0f766e; color: #0f766e; font-size: 17px; } article { margin-bottom: 10px; } #doc div { display: flex; justify-content: space-between; } #doc div span { color: #0f766e; letter-spacing: 3px; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const CV = {
  name: 'Mia Sharma',
  job: 'Web developer',
  mail: 'mia@example.com',
  jobs: [
    { title: 'Intern', firm: 'Tea Labs', from: '2024-06', to: '2024-11' },
    { title: 'Developer', firm: 'Pixel & Co', from: '2025-01', to: null },
  ],
  skills: { JavaScript: 5, CSS: 4, SQL: 2 },
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CV = {
  name: 'Mia Sharma',
  job: 'Web developer',
  mail: 'mia@example.com',
  jobs: [
    { title: 'Intern', firm: 'Tea Labs', from: '2024-06', to: '2024-11' },
    { title: 'Developer', firm: 'Pixel & Co', from: '2025-01', to: null },
  ],
  skills: { JavaScript: 5, CSS: 4, SQL: 2 },
};

function span({ from, to }, today) {
  const NAMES = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(
    ' ',
  );
  const parts = (t) => t.split('-').map(Number);
  const text = (t) => \`\${NAMES[parts(t)[1] - 1]} \${parts(t)[0]}\`;
  const [[y1, m1], [y2, m2]] = [parts(from), parts(to ?? today)];
  const n = (y2 - y1) * 12 + m2 - m1 + 1;
  const word = (k, name) => (k ? \`\${k} \${name}\${k > 1 ? 's' : ''}\` : '');
  const long = [word(Math.floor(n / 12), 'year'), word(n % 12, 'month')]
    .filter(Boolean)
    .join(' ');
  return \`\${text(from)} – \${to ? text(to) : 'now'} (\${long})\`;
}`, test: `return jsx({"do":[["x","[span(CV.jobs[0], '2026-03'), span(CV.jobs[1], '2026-03'), span({ from: '2025-04', to: null }, '2026-03')]"]]},["[\\"Jun 2024 – Nov 2024 (6 months)\\", \\"Jan 2025 – now (1 year 3 months)\\", \\"Apr 2025 – now (1 year)\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#doc`: `<h1>name</h1><p>job, mail</p>`, `<h2>Work</h2>` with `<article><b>Developer</b>, Pixel &amp; Co<br><small>…</small></article>` (the newest first), `<h2>Skills</h2>` with `<div>CSS <span>●●●●○</span></div>` (best first).', hi: '**Step 2.** `#doc`: `<h1>naam</h1><p>job, mail</p>`, `<h2>Work</h2>` mein `<article><b>Developer</b>, Pixel &amp; Co<br><small>…</small></article>` (naya pehle), `<h2>Skills</h2>` mein `<div>CSS <span>●●●●○</span></div>` (best pehle).' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  h1 { margin: 0; font-weight: 300; font-size: 34px; } h2 { margin: 22px 0 8px; padding-bottom: 4px; border-bottom: 2px solid #0f766e; color: #0f766e; font-size: 17px; } article { margin-bottom: 10px; } #doc div { display: flex; justify-content: space-between; } #doc div span { color: #0f766e; letter-spacing: 3px; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const CV = {
  name: 'Mia Sharma',
  job: 'Web developer',
  mail: 'mia@example.com',
  jobs: [
    { title: 'Intern', firm: 'Tea Labs', from: '2024-06', to: '2024-11' },
    { title: 'Developer', firm: 'Pixel & Co', from: '2025-01', to: null },
  ],
  skills: { JavaScript: 5, CSS: 4, SQL: 2 },
};

function span({ from, to }, today) {
  const NAMES = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(
    ' ',
  );
  const parts = (t) => t.split('-').map(Number);
  const text = (t) => \`\${NAMES[parts(t)[1] - 1]} \${parts(t)[0]}\`;
  const [[y1, m1], [y2, m2]] = [parts(from), parts(to ?? today)];
  const n = (y2 - y1) * 12 + m2 - m1 + 1;
  const word = (k, name) => (k ? \`\${k} \${name}\${k > 1 ? 's' : ''}\` : '');
  const long = [word(Math.floor(n / 12), 'year'), word(n % 12, 'month')]
    .filter(Boolean)
    .join(' ');
  return \`\${text(from)} – \${to ? text(to) : 'now'} (\${long})\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CV = {
  name: 'Mia Sharma',
  job: 'Web developer',
  mail: 'mia@example.com',
  jobs: [
    { title: 'Intern', firm: 'Tea Labs', from: '2024-06', to: '2024-11' },
    { title: 'Developer', firm: 'Pixel & Co', from: '2025-01', to: null },
  ],
  skills: { JavaScript: 5, CSS: 4, SQL: 2 },
};

function span({ from, to }, today) {
  const NAMES = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(
    ' ',
  );
  const parts = (t) => t.split('-').map(Number);
  const text = (t) => \`\${NAMES[parts(t)[1] - 1]} \${parts(t)[0]}\`;
  const [[y1, m1], [y2, m2]] = [parts(from), parts(to ?? today)];
  const n = (y2 - y1) * 12 + m2 - m1 + 1;
  const word = (k, name) => (k ? \`\${k} \${name}\${k > 1 ? 's' : ''}\` : '');
  const long = [word(Math.floor(n / 12), 'year'), word(n % 12, 'month')]
    .filter(Boolean)
    .join(' ');
  return \`\${text(from)} – \${to ? text(to) : 'now'} (\${long})\`;
}

const jobs = CV.jobs.toSorted((a, b) => b.from.localeCompare(a.from));
const skills = Object.entries(CV.skills).sort((a, b) => b[1] - a[1]);
$('#doc').innerHTML = \`<h1>\${CV.name}</h1><p>\${CV.job}, \${CV.mail}</p>
  <h2>Work</h2>\${jobs.map((j) => \`<article><b>\${j.title}</b>, \${j.firm.replace('&', '&amp;')}<br><small>\${span(j, '2026-03')}</small></article>\`).join('')}
  <h2>Skills</h2>\${skills.map(([name, n]) => \`<div>\${name} <span>\${'●'.repeat(n)}\${'○'.repeat(5 - n)}</span></div>\`).join('')}\`;`, test: `return jsx({"do":[["x","[see('h1'), see('article b'), see('article small'), see('#doc div span')]"]]},["[\\"Mia Sharma\\", [\\"Developer\\", \\"Intern\\"], [\\"Jan 2025 – now (1 year 3 months)\\", \\"Jun 2024 – Nov 2024 (6 months)\\"], [\\"●●●●●\\", \\"●●●●○\\", \\"●●○○○\\"]]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#save`: it saves the finished sheet as a file `cv-from-data.html`: a complete page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>CV from data</title>`, the content of `#doc`) in a `Blob`, a link with `download`, a click, and the address is given back.', hi: '**Step 3.** Button `#save`: taiyaar sheet file `cv-from-data.html` mein: poora page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>CV from data</title>`, `#doc` ka content) `Blob` mein, `download` wala link, click, aur address wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  h1 { margin: 0; font-weight: 300; font-size: 34px; } h2 { margin: 22px 0 8px; padding-bottom: 4px; border-bottom: 2px solid #0f766e; color: #0f766e; font-size: 17px; } article { margin-bottom: 10px; } #doc div { display: flex; justify-content: space-between; } #doc div span { color: #0f766e; letter-spacing: 3px; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const CV = {
  name: 'Mia Sharma',
  job: 'Web developer',
  mail: 'mia@example.com',
  jobs: [
    { title: 'Intern', firm: 'Tea Labs', from: '2024-06', to: '2024-11' },
    { title: 'Developer', firm: 'Pixel & Co', from: '2025-01', to: null },
  ],
  skills: { JavaScript: 5, CSS: 4, SQL: 2 },
};

function span({ from, to }, today) {
  const NAMES = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(
    ' ',
  );
  const parts = (t) => t.split('-').map(Number);
  const text = (t) => \`\${NAMES[parts(t)[1] - 1]} \${parts(t)[0]}\`;
  const [[y1, m1], [y2, m2]] = [parts(from), parts(to ?? today)];
  const n = (y2 - y1) * 12 + m2 - m1 + 1;
  const word = (k, name) => (k ? \`\${k} \${name}\${k > 1 ? 's' : ''}\` : '');
  const long = [word(Math.floor(n / 12), 'year'), word(n % 12, 'month')]
    .filter(Boolean)
    .join(' ');
  return \`\${text(from)} – \${to ? text(to) : 'now'} (\${long})\`;
}

const jobs = CV.jobs.toSorted((a, b) => b.from.localeCompare(a.from));
const skills = Object.entries(CV.skills).sort((a, b) => b[1] - a[1]);
$('#doc').innerHTML = \`<h1>\${CV.name}</h1><p>\${CV.job}, \${CV.mail}</p>
  <h2>Work</h2>\${jobs.map((j) => \`<article><b>\${j.title}</b>, \${j.firm.replace('&', '&amp;')}<br><small>\${span(j, '2026-03')}</small></article>\`).join('')}
  <h2>Skills</h2>\${skills.map(([name, n]) => \`<div>\${name} <span>\${'●'.repeat(n)}\${'○'.repeat(5 - n)}</span></div>\`).join('')}\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CV = {
  name: 'Mia Sharma',
  job: 'Web developer',
  mail: 'mia@example.com',
  jobs: [
    { title: 'Intern', firm: 'Tea Labs', from: '2024-06', to: '2024-11' },
    { title: 'Developer', firm: 'Pixel & Co', from: '2025-01', to: null },
  ],
  skills: { JavaScript: 5, CSS: 4, SQL: 2 },
};

function span({ from, to }, today) {
  const NAMES = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(
    ' ',
  );
  const parts = (t) => t.split('-').map(Number);
  const text = (t) => \`\${NAMES[parts(t)[1] - 1]} \${parts(t)[0]}\`;
  const [[y1, m1], [y2, m2]] = [parts(from), parts(to ?? today)];
  const n = (y2 - y1) * 12 + m2 - m1 + 1;
  const word = (k, name) => (k ? \`\${k} \${name}\${k > 1 ? 's' : ''}\` : '');
  const long = [word(Math.floor(n / 12), 'year'), word(n % 12, 'month')]
    .filter(Boolean)
    .join(' ');
  return \`\${text(from)} – \${to ? text(to) : 'now'} (\${long})\`;
}

const jobs = CV.jobs.toSorted((a, b) => b.from.localeCompare(a.from));
const skills = Object.entries(CV.skills).sort((a, b) => b[1] - a[1]);
$('#doc').innerHTML = \`<h1>\${CV.name}</h1><p>\${CV.job}, \${CV.mail}</p>
  <h2>Work</h2>\${jobs.map((j) => \`<article><b>\${j.title}</b>, \${j.firm.replace('&', '&amp;')}<br><small>\${span(j, '2026-03')}</small></article>\`).join('')}
  <h2>Skills</h2>\${skills.map(([name, n]) => \`<div>\${name} <span>\${'●'.repeat(n)}\${'○'.repeat(5 - n)}</span></div>\`).join('')}\`;

function page() {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8"><title>CV from data</title></head><body>\${$('#doc').innerHTML}</body></html>\`;
}
$('#save').addEventListener('click', () => {
  const url = URL.createObjectURL(
    new Blob([page()], { type: 'text/html' }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: 'cv-from-data.html',
  });
  link.click();
  URL.revokeObjectURL(url);
});`, test: `return jsx({"do":[["x","[page().startsWith('<!DOCTYPE html>'), page().includes('charset=\\"utf-8\\"'), new DOMParser().parseFromString(page(), 'text/html').title]"],["x","(() => { const names = []; const old = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { names.push(this.download, this.href.slice(0, 5)); }; document.querySelector('#save').click(); HTMLAnchorElement.prototype.click = old; return names; })()"]]},["[true, true, \\"CV from data\\"]","[\\"cv-from-data.html\\", \\"blob:\\"]"]);` } },
    { h: { en: 'Flash cards for both sides', hi: 'Dono taraf wale flash cards' } },
    { result: 17 },
    { exercise: { task: { en: `**Step 1.** \`pages(words, columns, rows)\`: double cards away; fill up with empty ones (\`['', '']\`) to whole pages; give a list of \`{ front, back }\`: lists of texts. When the sheet is turned over, left and right change places: so in \`back\` each **row** is mirrored.`, hi: `**Step 1.** \`pages(words, columns, rows)\`: double cards hatao; poore pages tak khaali (\`['', '']\`) se bharo; list \`{ front, back }\` do: texts ki lists. Kaagaz palatne par baayan-daayan badalta hai: isliye \`back\` mein har **row** ulti.` }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .side { display: grid; grid-template-columns: 1fr 1fr; margin-bottom: 16px; break-after: page; } .side div { display: grid; place-items: center; height: 92px; border: 1px dashed #9aa5b1; font-size: 21px; font-weight: 600; } .side:nth-child(even) div { background: #fff7df; font-weight: 400; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #print { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="print">Print</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const WORDS = [
  ['array', 'list'],
  ['string', 'text'],
  ['loop', 'repeats'],
  ['bug', 'mistake'],
  ['array', 'list'],
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const WORDS = [
  ['array', 'list'],
  ['string', 'text'],
  ['loop', 'repeats'],
  ['bug', 'mistake'],
  ['array', 'list'],
];

function pages(words, columns, rows) {
  const list = [...new Map(words.map((w) => [w[0], w])).values()];
  const n = columns * rows;
  while (list.length % n) list.push(['', '']);
  const out = [];
  for (let i = 0; i < list.length; i += n) {
    const cards = list.slice(i, i + n);
    const back = [];
    for (let r = 0; r < rows; r++)
      back.push(
        ...cards
          .slice(r * columns, (r + 1) * columns)
          .reverse()
          .map((c) => c[1]),
      );
    out.push({ front: cards.map((c) => c[0]), back });
  }
  return out;
}`, test: `return jsx({"do":[["x","pages(WORDS, 2, 2)"],["x","pages([['a', '1'], ['b', '2'], ['c', '3']], 3, 1)"],["x","pages([['a', '1'], ['b', '2'], ['c', '3']], 2, 1)"]]},[["[{ front: [\\"array\\", \\"string\\", \\"loop\\", \\"bug\\"], back: [\\"text\\", \\"list\\", \\"mistake\\", \\"repeats\\"] }]","[{ back: [\\"text\\", \\"list\\", \\"mistake\\", \\"repeats\\"], front: [\\"array\\", \\"string\\", \\"loop\\", \\"bug\\"] }]"],["[{ front: [\\"a\\", \\"b\\", \\"c\\"], back: [\\"3\\", \\"2\\", \\"1\\"] }]","[{ back: [\\"3\\", \\"2\\", \\"1\\"], front: [\\"a\\", \\"b\\", \\"c\\"] }]"],["[{ front: [\\"a\\", \\"b\\"], back: [\\"2\\", \\"1\\"] }, { front: [\\"c\\", \\"\\"], back: [\\"\\", \\"3\\"] }]","[{ back: [\\"2\\", \\"1\\"], front: [\\"a\\", \\"b\\"] }, { back: [\\"\\", \\"3\\"], front: [\\"c\\", \\"\\"] }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** `#doc`: for each page two `<section class="side">` (front, back) with a `<div>` per card (2 columns, 2 rows). A click on a card of the front shows the other text for a moment (and back again).', hi: '**Step 2.** `#doc`: har page ke do `<section class="side">` (front, back), har card ka `<div>` (2 columns, 2 rows). Front ke card par click doosra text dikhaye (phir click wapas).' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .side { display: grid; grid-template-columns: 1fr 1fr; margin-bottom: 16px; break-after: page; } .side div { display: grid; place-items: center; height: 92px; border: 1px dashed #9aa5b1; font-size: 21px; font-weight: 600; } .side:nth-child(even) div { background: #fff7df; font-weight: 400; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #print { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="print">Print</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const WORDS = [
  ['array', 'list'],
  ['string', 'text'],
  ['loop', 'repeats'],
  ['bug', 'mistake'],
  ['array', 'list'],
];

function pages(words, columns, rows) {
  const list = [...new Map(words.map((w) => [w[0], w])).values()];
  const n = columns * rows;
  while (list.length % n) list.push(['', '']);
  const out = [];
  for (let i = 0; i < list.length; i += n) {
    const cards = list.slice(i, i + n);
    const back = [];
    for (let r = 0; r < rows; r++)
      back.push(
        ...cards
          .slice(r * columns, (r + 1) * columns)
          .reverse()
          .map((c) => c[1]),
      );
    out.push({ front: cards.map((c) => c[0]), back });
  }
  return out;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const WORDS = [
  ['array', 'list'],
  ['string', 'text'],
  ['loop', 'repeats'],
  ['bug', 'mistake'],
  ['array', 'list'],
];

function pages(words, columns, rows) {
  const list = [...new Map(words.map((w) => [w[0], w])).values()];
  const n = columns * rows;
  while (list.length % n) list.push(['', '']);
  const out = [];
  for (let i = 0; i < list.length; i += n) {
    const cards = list.slice(i, i + n);
    const back = [];
    for (let r = 0; r < rows; r++)
      back.push(
        ...cards
          .slice(r * columns, (r + 1) * columns)
          .reverse()
          .map((c) => c[1]),
      );
    out.push({ front: cards.map((c) => c[0]), back });
  }
  return out;
}

const meaning = new Map(WORDS);
$('#doc').innerHTML = pages(WORDS, 2, 2)
  .flatMap((p) => [p.front, p.back])
  .map(
    (side) =>
      \`<section class="side">\${side.map((t) => \`<div>\${t}</div>\`).join('')}</section>\`,
  )
  .join('');
$('.side').addEventListener('click', (event) => {
  const card = event.target;
  if (card.tagName !== 'DIV' || !card.textContent) return;
  card.dataset.word ??= card.textContent;
  card.textContent =
    card.textContent === card.dataset.word
      ? meaning.get(card.dataset.word)
      : card.dataset.word;
});`, test: `return jsx({"do":[["x","[see('.side:nth-child(1) div'), see('.side:nth-child(2) div')]"],["click",".side:nth-child(1) div:nth-child(2)"],["x","see('.side:nth-child(1) div')"],["click",".side:nth-child(1) div:nth-child(2)"],["x","see('.side:nth-child(1) div')"]]},["[[\\"array\\", \\"string\\", \\"loop\\", \\"bug\\"], [\\"text\\", \\"list\\", \\"mistake\\", \\"repeats\\"]]","[\\"array\\", \\"text\\", \\"loop\\", \\"bug\\"]","[\\"array\\", \\"string\\", \\"loop\\", \\"bug\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `flash-cards-for-both-sides` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `flash-cards-for-both-sides` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .side { display: grid; grid-template-columns: 1fr 1fr; margin-bottom: 16px; break-after: page; } .side div { display: grid; place-items: center; height: 92px; border: 1px dashed #9aa5b1; font-size: 21px; font-weight: 600; } .side:nth-child(even) div { background: #fff7df; font-weight: 400; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #print { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="print">Print</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const WORDS = [
  ['array', 'list'],
  ['string', 'text'],
  ['loop', 'repeats'],
  ['bug', 'mistake'],
  ['array', 'list'],
];

function pages(words, columns, rows) {
  const list = [...new Map(words.map((w) => [w[0], w])).values()];
  const n = columns * rows;
  while (list.length % n) list.push(['', '']);
  const out = [];
  for (let i = 0; i < list.length; i += n) {
    const cards = list.slice(i, i + n);
    const back = [];
    for (let r = 0; r < rows; r++)
      back.push(
        ...cards
          .slice(r * columns, (r + 1) * columns)
          .reverse()
          .map((c) => c[1]),
      );
    out.push({ front: cards.map((c) => c[0]), back });
  }
  return out;
}

const meaning = new Map(WORDS);
$('#doc').innerHTML = pages(WORDS, 2, 2)
  .flatMap((p) => [p.front, p.back])
  .map(
    (side) =>
      \`<section class="side">\${side.map((t) => \`<div>\${t}</div>\`).join('')}</section>\`,
  )
  .join('');
$('.side').addEventListener('click', (event) => {
  const card = event.target;
  if (card.tagName !== 'DIV' || !card.textContent) return;
  card.dataset.word ??= card.textContent;
  card.textContent =
    card.textContent === card.dataset.word
      ? meaning.get(card.dataset.word)
      : card.dataset.word;
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const WORDS = [
  ['array', 'list'],
  ['string', 'text'],
  ['loop', 'repeats'],
  ['bug', 'mistake'],
  ['array', 'list'],
];

function pages(words, columns, rows) {
  const list = [...new Map(words.map((w) => [w[0], w])).values()];
  const n = columns * rows;
  while (list.length % n) list.push(['', '']);
  const out = [];
  for (let i = 0; i < list.length; i += n) {
    const cards = list.slice(i, i + n);
    const back = [];
    for (let r = 0; r < rows; r++)
      back.push(
        ...cards
          .slice(r * columns, (r + 1) * columns)
          .reverse()
          .map((c) => c[1]),
      );
    out.push({ front: cards.map((c) => c[0]), back });
  }
  return out;
}

const meaning = new Map(WORDS);
$('#doc').innerHTML = pages(WORDS, 2, 2)
  .flatMap((p) => [p.front, p.back])
  .map(
    (side) =>
      \`<section class="side">\${side.map((t) => \`<div>\${t}</div>\`).join('')}</section>\`,
  )
  .join('');
$('.side').addEventListener('click', (event) => {
  const card = event.target;
  if (card.tagName !== 'DIV' || !card.textContent) return;
  card.dataset.word ??= card.textContent;
  card.textContent =
    card.textContent === card.dataset.word
      ? meaning.get(card.dataset.word)
      : card.dataset.word;
});

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'flash-cards-for-both-sides';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"flash-cards-for-both-sides\\", true]"]);` } },
    { h: { en: 'Seating plan for an exam', hi: 'Exam ki seating' } },
    { result: 20 },
    { exercise: { task: { en: `**Step 1.** \`seats(classes, columns)\`: nobody sits next to somebody of the same class: take the pupils from the classes in turn (\`10A\`, \`10B\`, \`10A\` …; an empty class is skipped) and put them into rows of \`columns\`: \`[['Asha 10A', 'Om 10B', …], …]\`. \`clash(rows)\`: the number of neighbours left–right with the same class.`, hi: `**Step 1.** \`seats(classes, columns)\`: same class wale saath na baithein: classes se baari baari lo (\`10A\`, \`10B\`, \`10A\` …; khaali class chhodo), \`columns\` ki rows: \`[['Asha 10A', 'Om 10B', …], …]\`. \`clash(rows)\`: baayein-daayein same class wale padosiyon ki ginti.` }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  table { border-spacing: 10px; border-collapse: separate; } td { border: 0 !important; border-radius: 12px; text-align: center !important; background: #e2ecfb; } td small { display: block; color: #51617a; } .c10B { background: #fde9d3; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const CLASSES = {
  '10A': ['Asha', 'Dev', 'Mia'],
  '10B': ['Om', 'Ravi', 'Tara', 'Zoya'],
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CLASSES = {
  '10A': ['Asha', 'Dev', 'Mia'],
  '10B': ['Om', 'Ravi', 'Tara', 'Zoya'],
};

function seats(classes, columns) {
  const lists = Object.entries(classes).map(([c, names]) =>
    names.map((n) => \`\${n} \${c}\`),
  );
  const all = [];
  for (let i = 0; lists.some((l) => l[i]); i++)
    for (const l of lists) if (l[i]) all.push(l[i]);
  const rows = [];
  for (let i = 0; i < all.length; i += columns)
    rows.push(all.slice(i, i + columns));
  return rows;
}
const group = (t) => t.split(' ').at(-1);
const clash = (rows) =>
  rows.reduce(
    (n, r) =>
      n + r.filter((x, i) => i && group(x) === group(r[i - 1])).length,
    0,
  );`, test: `return jsx({"do":[["x","[seats(CLASSES, 3), clash(seats(CLASSES, 3))]"],["x","clash([['a X', 'b X', 'c Y'], ['d Y', 'e Y']])"]]},["[[[\\"Asha 10A\\", \\"Om 10B\\", \\"Dev 10A\\"], [\\"Ravi 10B\\", \\"Mia 10A\\", \\"Tara 10B\\"], [\\"Zoya 10B\\"]], 0]","2"]);` } },
    { exercise: { task: { en: '**Step 2.** `#doc`: `<h1>Room 4</h1>`, `<table>` with a row per row (`<td class="c10A">Asha<small>10A</small></td>`), and `<p>10A: 3, 10B: 4</p>`.', hi: '**Step 2.** `#doc`: `<h1>Room 4</h1>`, `<table>` mein har row (`<td class="c10A">Asha<small>10A</small></td>`), aur `<p>10A: 3, 10B: 4</p>`.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  table { border-spacing: 10px; border-collapse: separate; } td { border: 0 !important; border-radius: 12px; text-align: center !important; background: #e2ecfb; } td small { display: block; color: #51617a; } .c10B { background: #fde9d3; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const CLASSES = {
  '10A': ['Asha', 'Dev', 'Mia'],
  '10B': ['Om', 'Ravi', 'Tara', 'Zoya'],
};

function seats(classes, columns) {
  const lists = Object.entries(classes).map(([c, names]) =>
    names.map((n) => \`\${n} \${c}\`),
  );
  const all = [];
  for (let i = 0; lists.some((l) => l[i]); i++)
    for (const l of lists) if (l[i]) all.push(l[i]);
  const rows = [];
  for (let i = 0; i < all.length; i += columns)
    rows.push(all.slice(i, i + columns));
  return rows;
}
const group = (t) => t.split(' ').at(-1);
const clash = (rows) =>
  rows.reduce(
    (n, r) =>
      n + r.filter((x, i) => i && group(x) === group(r[i - 1])).length,
    0,
  );

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CLASSES = {
  '10A': ['Asha', 'Dev', 'Mia'],
  '10B': ['Om', 'Ravi', 'Tara', 'Zoya'],
};

function seats(classes, columns) {
  const lists = Object.entries(classes).map(([c, names]) =>
    names.map((n) => \`\${n} \${c}\`),
  );
  const all = [];
  for (let i = 0; lists.some((l) => l[i]); i++)
    for (const l of lists) if (l[i]) all.push(l[i]);
  const rows = [];
  for (let i = 0; i < all.length; i += columns)
    rows.push(all.slice(i, i + columns));
  return rows;
}
const group = (t) => t.split(' ').at(-1);
const clash = (rows) =>
  rows.reduce(
    (n, r) =>
      n + r.filter((x, i) => i && group(x) === group(r[i - 1])).length,
    0,
  );

const rows = seats(CLASSES, 3);
$('#doc').innerHTML =
  \`<h1>Room 4</h1><table>\${rows.map((r) => \`<tr>\${r.map((s) => \`<td class="c\${group(s)}">\${s.replace(\` \${group(s)}\`, '')}<small>\${group(s)}</small></td>\`).join('')}</tr>\`).join('')}</table><p>\${Object.entries(
    CLASSES,
  )
    .map(([c, l]) => \`\${c}: \${l.length}\`)
    .join(', ')}</p>\`;`, test: `return jsx({"do":[["x","[document.querySelector('table').rows.length, see('td small'), see('#doc p'), document.querySelectorAll('.c10B').length]"]]},["[3, [\\"10A\\", \\"10B\\", \\"10A\\", \\"10B\\", \\"10A\\", \\"10B\\", \\"10B\\"], \\"10A: 3, 10B: 4\\", 4]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#save`: it saves the finished sheet as a file `seating-plan-for-an-exam.html`: a complete page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Seating plan for an exam</title>`, the content of `#doc`) in a `Blob`, a link with `download`, a click, and the address is given back.', hi: '**Step 3.** Button `#save`: taiyaar sheet file `seating-plan-for-an-exam.html` mein: poora page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Seating plan for an exam</title>`, `#doc` ka content) `Blob` mein, `download` wala link, click, aur address wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  table { border-spacing: 10px; border-collapse: separate; } td { border: 0 !important; border-radius: 12px; text-align: center !important; background: #e2ecfb; } td small { display: block; color: #51617a; } .c10B { background: #fde9d3; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4; margin: 14mm; }
  @media print {
    html { background: none; }
    body { padding: 0; }
    #doc { max-width: none; padding: 0; box-shadow: none; }
    #save { display: none; }
  }
}
</style>
<div id="doc"></div>
<button id="save">Save</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const CLASSES = {
  '10A': ['Asha', 'Dev', 'Mia'],
  '10B': ['Om', 'Ravi', 'Tara', 'Zoya'],
};

function seats(classes, columns) {
  const lists = Object.entries(classes).map(([c, names]) =>
    names.map((n) => \`\${n} \${c}\`),
  );
  const all = [];
  for (let i = 0; lists.some((l) => l[i]); i++)
    for (const l of lists) if (l[i]) all.push(l[i]);
  const rows = [];
  for (let i = 0; i < all.length; i += columns)
    rows.push(all.slice(i, i + columns));
  return rows;
}
const group = (t) => t.split(' ').at(-1);
const clash = (rows) =>
  rows.reduce(
    (n, r) =>
      n + r.filter((x, i) => i && group(x) === group(r[i - 1])).length,
    0,
  );

const rows = seats(CLASSES, 3);
$('#doc').innerHTML =
  \`<h1>Room 4</h1><table>\${rows.map((r) => \`<tr>\${r.map((s) => \`<td class="c\${group(s)}">\${s.replace(\` \${group(s)}\`, '')}<small>\${group(s)}</small></td>\`).join('')}</tr>\`).join('')}</table><p>\${Object.entries(
    CLASSES,
  )
    .map(([c, l]) => \`\${c}: \${l.length}\`)
    .join(', ')}</p>\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CLASSES = {
  '10A': ['Asha', 'Dev', 'Mia'],
  '10B': ['Om', 'Ravi', 'Tara', 'Zoya'],
};

function seats(classes, columns) {
  const lists = Object.entries(classes).map(([c, names]) =>
    names.map((n) => \`\${n} \${c}\`),
  );
  const all = [];
  for (let i = 0; lists.some((l) => l[i]); i++)
    for (const l of lists) if (l[i]) all.push(l[i]);
  const rows = [];
  for (let i = 0; i < all.length; i += columns)
    rows.push(all.slice(i, i + columns));
  return rows;
}
const group = (t) => t.split(' ').at(-1);
const clash = (rows) =>
  rows.reduce(
    (n, r) =>
      n + r.filter((x, i) => i && group(x) === group(r[i - 1])).length,
    0,
  );

const rows = seats(CLASSES, 3);
$('#doc').innerHTML =
  \`<h1>Room 4</h1><table>\${rows.map((r) => \`<tr>\${r.map((s) => \`<td class="c\${group(s)}">\${s.replace(\` \${group(s)}\`, '')}<small>\${group(s)}</small></td>\`).join('')}</tr>\`).join('')}</table><p>\${Object.entries(
    CLASSES,
  )
    .map(([c, l]) => \`\${c}: \${l.length}\`)
    .join(', ')}</p>\`;

function page() {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Seating plan for an exam</title></head><body>\${$('#doc').innerHTML}</body></html>\`;
}
$('#save').addEventListener('click', () => {
  const url = URL.createObjectURL(
    new Blob([page()], { type: 'text/html' }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: 'seating-plan-for-an-exam.html',
  });
  link.click();
  URL.revokeObjectURL(url);
});`, test: `return jsx({"do":[["x","[page().startsWith('<!DOCTYPE html>'), page().includes('charset=\\"utf-8\\"'), new DOMParser().parseFromString(page(), 'text/html').title]"],["x","(() => { const names = []; const old = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { names.push(this.download, this.href.slice(0, 5)); }; document.querySelector('#save').click(); HTMLAnchorElement.prototype.click = old; return names; })()"]]},["[true, true, \\"Seating plan for an exam\\"]","[\\"seating-plan-for-an-exam.html\\", \\"blob:\\"]"]);` } },
  ],
};
