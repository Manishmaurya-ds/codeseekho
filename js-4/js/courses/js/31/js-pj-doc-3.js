export default {
  id: 'js-pj-doc-3',
  title: { en: 'Documents and PDFs: cards, tickets, reports', hi: 'Documents aur PDFs: cards, tickets, reports' },
  blocks: [
    { h: { en: 'Event tickets', hi: 'Event tickets' } },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`check(n)\`: a check digit against wrong numbers: multiply the digits from the right by 2, 1, 2, 1 …; two-digit results count as their digit sum; add up; the digit is what is missing to the next ten (\`101\` → 6). \`valid(text)\`: does the last digit of \`'1016'\` fit the rest?`, hi: `**Step 1.** \`check(n)\`: galat numbers ke khilaaf check digit: daayein se digits × 2, 1, 2, 1 …; do digit wale results ka digit sum; jodo; digit = agle das tak jo kam hai (\`101\` → 6). \`valid(text)\`: \`'1016'\` ki aakhri digit baaki se fit?` }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .ticket { display: flex; align-items: center; margin-bottom: 10px; border-radius: 14px; background: linear-gradient(120deg, #7c2d12, #c2410c); color: white; break-inside: avoid; } .ticket > div { flex: 1; padding: 14px 18px; } .ticket b { font-size: 20px; } .ticket p { margin: 4px 0 0; } .ticket span { padding: 24px 18px; border-left: 3px dashed #fff8; font: 700 19px ui-monospace, Menlo, monospace; }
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
const EVENT = {
  name: 'Summer concert',
  date: '2026-06-20',
  from: 101,
  to: 104,
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const EVENT = {
  name: 'Summer concert',
  date: '2026-06-20',
  from: 101,
  to: 104,
};

function check(n) {
  const sum = [...String(n)].reverse().reduce((s, d, i) => {
    const x = Number(d) * (i % 2 ? 1 : 2);
    return s + (x > 9 ? x - 9 : x);
  }, 0);
  return (10 - (sum % 10)) % 10;
}
const valid = (text) => check(text.slice(0, -1)) === Number(text.at(-1));`, test: `return jsx({"do":[["x","[check(101), check(7992739871), check(0), valid('1016'), valid('1017'), valid('79927398713')]"]]},["[6, 3, 0, true, false, true]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#doc`: per number a `<div class="ticket"><div><b>Summer concert</b><p>Sat, 20 Jun 2026</p></div><span>1016</span></div>` (number + check digit).', hi: '**Step 2.** `#doc`: har number ka `<div class="ticket"><div><b>Summer concert</b><p>Sat, 20 Jun 2026</p></div><span>1016</span></div>` (number + check digit).' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .ticket { display: flex; align-items: center; margin-bottom: 10px; border-radius: 14px; background: linear-gradient(120deg, #7c2d12, #c2410c); color: white; break-inside: avoid; } .ticket > div { flex: 1; padding: 14px 18px; } .ticket b { font-size: 20px; } .ticket p { margin: 4px 0 0; } .ticket span { padding: 24px 18px; border-left: 3px dashed #fff8; font: 700 19px ui-monospace, Menlo, monospace; }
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
const EVENT = {
  name: 'Summer concert',
  date: '2026-06-20',
  from: 101,
  to: 104,
};

function check(n) {
  const sum = [...String(n)].reverse().reduce((s, d, i) => {
    const x = Number(d) * (i % 2 ? 1 : 2);
    return s + (x > 9 ? x - 9 : x);
  }, 0);
  return (10 - (sum % 10)) % 10;
}
const valid = (text) => check(text.slice(0, -1)) === Number(text.at(-1));

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const EVENT = {
  name: 'Summer concert',
  date: '2026-06-20',
  from: 101,
  to: 104,
};

function check(n) {
  const sum = [...String(n)].reverse().reduce((s, d, i) => {
    const x = Number(d) * (i % 2 ? 1 : 2);
    return s + (x > 9 ? x - 9 : x);
  }, 0);
  return (10 - (sum % 10)) % 10;
}
const valid = (text) => check(text.slice(0, -1)) === Number(text.at(-1));

const [y, m, d] = EVENT.date.split('-').map(Number);
const day = new Date(y, m - 1, d);
const text = \`\${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day.getDay()]}, \${d} \${day.toLocaleString('en', { month: 'short' })} \${y}\`;
let out = '';
for (let n = EVENT.from; n <= EVENT.to; n++)
  out += \`<div class="ticket"><div><b>\${EVENT.name}</b><p>\${text}</p></div><span>\${n}\${check(n)}</span></div>\`;
$('#doc').innerHTML = out;`, test: `return jsx({"do":[["x","[see('.ticket span'), see('.ticket p').at(0), document.querySelectorAll('.ticket').length]"]]},["[[\\"1016\\", \\"1024\\", \\"1032\\", \\"1040\\"], \\"Sat, 20 Jun 2026\\", 4]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `event-tickets` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `event-tickets` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .ticket { display: flex; align-items: center; margin-bottom: 10px; border-radius: 14px; background: linear-gradient(120deg, #7c2d12, #c2410c); color: white; break-inside: avoid; } .ticket > div { flex: 1; padding: 14px 18px; } .ticket b { font-size: 20px; } .ticket p { margin: 4px 0 0; } .ticket span { padding: 24px 18px; border-left: 3px dashed #fff8; font: 700 19px ui-monospace, Menlo, monospace; }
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
const EVENT = {
  name: 'Summer concert',
  date: '2026-06-20',
  from: 101,
  to: 104,
};

function check(n) {
  const sum = [...String(n)].reverse().reduce((s, d, i) => {
    const x = Number(d) * (i % 2 ? 1 : 2);
    return s + (x > 9 ? x - 9 : x);
  }, 0);
  return (10 - (sum % 10)) % 10;
}
const valid = (text) => check(text.slice(0, -1)) === Number(text.at(-1));

const [y, m, d] = EVENT.date.split('-').map(Number);
const day = new Date(y, m - 1, d);
const text = \`\${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day.getDay()]}, \${d} \${day.toLocaleString('en', { month: 'short' })} \${y}\`;
let out = '';
for (let n = EVENT.from; n <= EVENT.to; n++)
  out += \`<div class="ticket"><div><b>\${EVENT.name}</b><p>\${text}</p></div><span>\${n}\${check(n)}</span></div>\`;
$('#doc').innerHTML = out;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const EVENT = {
  name: 'Summer concert',
  date: '2026-06-20',
  from: 101,
  to: 104,
};

function check(n) {
  const sum = [...String(n)].reverse().reduce((s, d, i) => {
    const x = Number(d) * (i % 2 ? 1 : 2);
    return s + (x > 9 ? x - 9 : x);
  }, 0);
  return (10 - (sum % 10)) % 10;
}
const valid = (text) => check(text.slice(0, -1)) === Number(text.at(-1));

const [y, m, d] = EVENT.date.split('-').map(Number);
const day = new Date(y, m - 1, d);
const text = \`\${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][day.getDay()]}, \${d} \${day.toLocaleString('en', { month: 'short' })} \${y}\`;
let out = '';
for (let n = EVENT.from; n <= EVENT.to; n++)
  out += \`<div class="ticket"><div><b>\${EVENT.name}</b><p>\${text}</p></div><span>\${n}\${check(n)}</span></div>\`;
$('#doc').innerHTML = out;

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'event-tickets';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"event-tickets\\", true]"]);` } },
    { h: { en: 'Letter with an address window', hi: 'Address window wala letter' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `fill(text, data)`: `{{name}}` becomes the value (missing: `???`), and a part `{{#late}}…{{/late}}` stays only if this value is true.', hi: '**Step 1.** `fill(text, data)`: `{{name}}` value bane (na ho: `???`), aur hissa `{{#late}}…{{/late}}` sirf tab rahe jab value true ho.' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  #doc { font-family: Georgia, serif; line-height: 1.6; } address { width: 62%; margin: 8px 0 40px; padding: 12px; border: 1px dotted #9aa5b1; font-style: normal; }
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
const TEXT =
  'Dear {{name}},\\n\\nyour order of {{date}} is on its way.\\n{{#late}}We are sorry for the delay.\\n{{/late}}\\nBest wishes\\nTea Labs';
const PERSON = {
  name: 'Mia Sharma',
  street: '12 Hill Road',
  city: '411001 Pune',
  date: '9 March',
  late: true,
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TEXT =
  'Dear {{name}},\\n\\nyour order of {{date}} is on its way.\\n{{#late}}We are sorry for the delay.\\n{{/late}}\\nBest wishes\\nTea Labs';
const PERSON = {
  name: 'Mia Sharma',
  street: '12 Hill Road',
  city: '411001 Pune',
  date: '9 March',
  late: true,
};

function fill(text, data) {
  return text
    .replace(/\\{\\{#(\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/\\1\\}\\}/g, (_, key, part) =>
      data[key] ? part : '',
    )
    .replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => data[key] ?? '???');
}`, test: `return jsx({"do":[["x","fill(TEXT, PERSON)"],["x","[fill('{{a}}{{#b}} b{{/b}}!', { a: 1 }), fill('{{x}}', {})]"]]},["\\"Dear Mia Sharma,\\\\n\\\\nyour order of 9 March is on its way.\\\\nWe are sorry for the delay.\\\\n\\\\nBest wishes\\\\nTea Labs\\"","[\\"1!\\", \\"???\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#doc`: `<address>` with name, street, city (one line each, `<br>`), then a `<p>` per block of the filled letter (blocks are separated by an empty line, single breaks become `<br>`).', hi: '**Step 2.** `#doc`: `<address>` mein naam, street, city (alag lines, `<br>`), phir bhare letter ke har block ka `<p>` (blocks khaali line se alag, single break `<br>`).' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  #doc { font-family: Georgia, serif; line-height: 1.6; } address { width: 62%; margin: 8px 0 40px; padding: 12px; border: 1px dotted #9aa5b1; font-style: normal; }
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
const TEXT =
  'Dear {{name}},\\n\\nyour order of {{date}} is on its way.\\n{{#late}}We are sorry for the delay.\\n{{/late}}\\nBest wishes\\nTea Labs';
const PERSON = {
  name: 'Mia Sharma',
  street: '12 Hill Road',
  city: '411001 Pune',
  date: '9 March',
  late: true,
};

function fill(text, data) {
  return text
    .replace(/\\{\\{#(\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/\\1\\}\\}/g, (_, key, part) =>
      data[key] ? part : '',
    )
    .replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => data[key] ?? '???');
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TEXT =
  'Dear {{name}},\\n\\nyour order of {{date}} is on its way.\\n{{#late}}We are sorry for the delay.\\n{{/late}}\\nBest wishes\\nTea Labs';
const PERSON = {
  name: 'Mia Sharma',
  street: '12 Hill Road',
  city: '411001 Pune',
  date: '9 March',
  late: true,
};

function fill(text, data) {
  return text
    .replace(/\\{\\{#(\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/\\1\\}\\}/g, (_, key, part) =>
      data[key] ? part : '',
    )
    .replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => data[key] ?? '???');
}

const blocks = fill(TEXT, PERSON).split(/\\n\\s*\\n/);
$('#doc').innerHTML =
  \`<address>\${[PERSON.name, PERSON.street, PERSON.city].join('<br>')}</address>\${blocks.map((b) => \`<p>\${b.trim().replaceAll('\\n', '<br>')}</p>\`).join('')}\`;`, test: `return jsx({"do":[["x","[document.querySelectorAll('#doc p').length, document.querySelectorAll('#doc p br').length, see('#doc p').at(0), see('address').includes('12 Hill Road')]"]]},["[3, 2, \\"Dear Mia Sharma,\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#save`: it saves the finished sheet as a file `letter-with-an-address-window.html`: a complete page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Letter with an address window</title>`, the content of `#doc`) in a `Blob`, a link with `download`, a click, and the address is given back.', hi: '**Step 3.** Button `#save`: taiyaar sheet file `letter-with-an-address-window.html` mein: poora page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Letter with an address window</title>`, `#doc` ka content) `Blob` mein, `download` wala link, click, aur address wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  #doc { font-family: Georgia, serif; line-height: 1.6; } address { width: 62%; margin: 8px 0 40px; padding: 12px; border: 1px dotted #9aa5b1; font-style: normal; }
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
const TEXT =
  'Dear {{name}},\\n\\nyour order of {{date}} is on its way.\\n{{#late}}We are sorry for the delay.\\n{{/late}}\\nBest wishes\\nTea Labs';
const PERSON = {
  name: 'Mia Sharma',
  street: '12 Hill Road',
  city: '411001 Pune',
  date: '9 March',
  late: true,
};

function fill(text, data) {
  return text
    .replace(/\\{\\{#(\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/\\1\\}\\}/g, (_, key, part) =>
      data[key] ? part : '',
    )
    .replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => data[key] ?? '???');
}

const blocks = fill(TEXT, PERSON).split(/\\n\\s*\\n/);
$('#doc').innerHTML =
  \`<address>\${[PERSON.name, PERSON.street, PERSON.city].join('<br>')}</address>\${blocks.map((b) => \`<p>\${b.trim().replaceAll('\\n', '<br>')}</p>\`).join('')}\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const TEXT =
  'Dear {{name}},\\n\\nyour order of {{date}} is on its way.\\n{{#late}}We are sorry for the delay.\\n{{/late}}\\nBest wishes\\nTea Labs';
const PERSON = {
  name: 'Mia Sharma',
  street: '12 Hill Road',
  city: '411001 Pune',
  date: '9 March',
  late: true,
};

function fill(text, data) {
  return text
    .replace(/\\{\\{#(\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/\\1\\}\\}/g, (_, key, part) =>
      data[key] ? part : '',
    )
    .replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => data[key] ?? '???');
}

const blocks = fill(TEXT, PERSON).split(/\\n\\s*\\n/);
$('#doc').innerHTML =
  \`<address>\${[PERSON.name, PERSON.street, PERSON.city].join('<br>')}</address>\${blocks.map((b) => \`<p>\${b.trim().replaceAll('\\n', '<br>')}</p>\`).join('')}\`;

function page() {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Letter with an address window</title></head><body>\${$('#doc').innerHTML}</body></html>\`;
}
$('#save').addEventListener('click', () => {
  const url = URL.createObjectURL(
    new Blob([page()], { type: 'text/html' }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: 'letter-with-an-address-window.html',
  });
  link.click();
  URL.revokeObjectURL(url);
});`, test: `return jsx({"do":[["x","[page().startsWith('<!DOCTYPE html>'), page().includes('charset=\\"utf-8\\"'), new DOMParser().parseFromString(page(), 'text/html').title]"],["x","(() => { const names = []; const old = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { names.push(this.download, this.href.slice(0, 5)); }; document.querySelector('#save').click(); HTMLAnchorElement.prototype.click = old; return names; })()"]]},["[true, true, \\"Letter with an address window\\"]","[\\"letter-with-an-address-window.html\\", \\"blob:\\"]"]);` } },
    { h: { en: 'Bar chart report', hi: 'Bar chart report' } },
    { result: 8 },
    { exercise: { task: { en: `**Step 1.** \`read(csv)\`: \`[{ city: 'Pune', 2024: 120, 2025: 150 }, …]\` (numbers as numbers). \`change(row)\`: from the last but one to the last column in percent as text: \`+25%\`, \`−25%\` (sign U+2212), rounded.`, hi: `**Step 1.** \`read(csv)\`: \`[{ city: 'Pune', 2024: 120, 2025: 150 }, …]\` (numbers number ki tarah). \`change(row)\`: doosre-aakhri se aakhri column percent text: \`+25%\`, \`−25%\` (sign U+2212), round.` }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  svg { width: 100%; margin-top: 16px; }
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
const CSV = 'city,2024,2025\\nPune,120,150\\nGoa,80,60\\nAgra,45,90';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CSV = 'city,2024,2025\\nPune,120,150\\nGoa,80,60\\nAgra,45,90';

function read(csv) {
  const [head, ...lines] = csv
    .trim()
    .split('\\n')
    .map((l) => l.split(','));
  return lines.map((l) =>
    Object.fromEntries(
      l.map((x, i) => [
        head[i],
        x !== '' && !Number.isNaN(Number(x)) ? Number(x) : x,
      ]),
    ),
  );
}
function change(row) {
  const [a, b] = Object.values(row)
    .filter((x) => typeof x === 'number')
    .slice(-2);
  const p = Math.round((b / a - 1) * 100);
  return \`\${p < 0 ? '−' : '+'}\${Math.abs(p)}%\`;
}`, test: 'return jsx({"do":[["x","[read(CSV), read(CSV).map(change)]"]]},["[[{ 2024: 120, 2025: 150, city: \\"Pune\\" }, { 2024: 80, 2025: 60, city: \\"Goa\\" }, { 2024: 45, 2025: 90, city: \\"Agra\\" }], [\\"+25%\\", \\"−25%\\", \\"+100%\\"]]"]);' } },
    { exercise: { task: { en: '**Step 2.** `#doc`: `<h1>Report</h1>`, a sentence `<p>Agra grew most: +100%.</p>` (largest change), the table (city, both years, change) and an SVG (`viewBox="0 0 300 120"`) with two bars per city: width 24, height = value × 100 / largest value (rounded), standing on y 110; first bar at x `20 + 95 × i`, the second 28 further.', hi: '**Step 2.** `#doc`: `<h1>Report</h1>`, vaakya `<p>Agra grew most: +100%.</p>` (sabse bada badlaav), table (city, dono saal, change) aur SVG (`viewBox="0 0 300 120"`) mein har city ki do bars: width 24, height = value × 100 / sabse badi value (round), y 110 par khadi; pehli x `20 + 95 × i`, doosri 28 aage.' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  svg { width: 100%; margin-top: 16px; }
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
const CSV = 'city,2024,2025\\nPune,120,150\\nGoa,80,60\\nAgra,45,90';

function read(csv) {
  const [head, ...lines] = csv
    .trim()
    .split('\\n')
    .map((l) => l.split(','));
  return lines.map((l) =>
    Object.fromEntries(
      l.map((x, i) => [
        head[i],
        x !== '' && !Number.isNaN(Number(x)) ? Number(x) : x,
      ]),
    ),
  );
}
function change(row) {
  const [a, b] = Object.values(row)
    .filter((x) => typeof x === 'number')
    .slice(-2);
  const p = Math.round((b / a - 1) * 100);
  return \`\${p < 0 ? '−' : '+'}\${Math.abs(p)}%\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CSV = 'city,2024,2025\\nPune,120,150\\nGoa,80,60\\nAgra,45,90';

function read(csv) {
  const [head, ...lines] = csv
    .trim()
    .split('\\n')
    .map((l) => l.split(','));
  return lines.map((l) =>
    Object.fromEntries(
      l.map((x, i) => [
        head[i],
        x !== '' && !Number.isNaN(Number(x)) ? Number(x) : x,
      ]),
    ),
  );
}
function change(row) {
  const [a, b] = Object.values(row)
    .filter((x) => typeof x === 'number')
    .slice(-2);
  const p = Math.round((b / a - 1) * 100);
  return \`\${p < 0 ? '−' : '+'}\${Math.abs(p)}%\`;
}

const rows = read(CSV);
const years = Object.keys(rows[0]).filter((k) => k !== 'city');
const most = rows.toSorted(
  (a, b) => b[years[1]] / b[years[0]] - a[years[1]] / a[years[0]],
)[0];
const largest = Math.max(...rows.flatMap((r) => years.map((y) => r[y])));
const bars = rows.flatMap((r, i) =>
  years.map((y, k) => {
    const h = Math.round((r[y] * 100) / largest);
    return \`<rect x="\${20 + 95 * i + 28 * k}" y="\${110 - h}" width="24" height="\${h}" fill="\${k ? '#2563eb' : '#a9c1f0'}"/>\`;
  }),
);
$('#doc').innerHTML =
  \`<h1>Report</h1><p>\${most.city} grew most: \${change(most)}.</p>
  <table>\${rows.map((r) => \`<tr><td>\${r.city}</td>\${years.map((y) => \`<td>\${r[y]}</td>\`).join('')}<td>\${change(r)}</td></tr>\`).join('')}</table>
  <svg viewBox="0 0 300 120">\${bars.join('')}</svg>\`;`, test: `return jsx({"do":[["x","[see('#doc p'), see('td'), [...document.querySelectorAll('rect')].map((r) => Number(r.getAttribute('height')))]"]]},["[\\"Agra grew most: +100%.\\", [\\"Pune\\", \\"120\\", \\"150\\", \\"+25%\\", \\"Goa\\", \\"80\\", \\"60\\", \\"−25%\\", \\"Agra\\", \\"45\\", \\"90\\", \\"+100%\\"], [80, 100, 53, 40, 30, 60]]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `bar-chart-report` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `bar-chart-report` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  svg { width: 100%; margin-top: 16px; }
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
const CSV = 'city,2024,2025\\nPune,120,150\\nGoa,80,60\\nAgra,45,90';

function read(csv) {
  const [head, ...lines] = csv
    .trim()
    .split('\\n')
    .map((l) => l.split(','));
  return lines.map((l) =>
    Object.fromEntries(
      l.map((x, i) => [
        head[i],
        x !== '' && !Number.isNaN(Number(x)) ? Number(x) : x,
      ]),
    ),
  );
}
function change(row) {
  const [a, b] = Object.values(row)
    .filter((x) => typeof x === 'number')
    .slice(-2);
  const p = Math.round((b / a - 1) * 100);
  return \`\${p < 0 ? '−' : '+'}\${Math.abs(p)}%\`;
}

const rows = read(CSV);
const years = Object.keys(rows[0]).filter((k) => k !== 'city');
const most = rows.toSorted(
  (a, b) => b[years[1]] / b[years[0]] - a[years[1]] / a[years[0]],
)[0];
const largest = Math.max(...rows.flatMap((r) => years.map((y) => r[y])));
const bars = rows.flatMap((r, i) =>
  years.map((y, k) => {
    const h = Math.round((r[y] * 100) / largest);
    return \`<rect x="\${20 + 95 * i + 28 * k}" y="\${110 - h}" width="24" height="\${h}" fill="\${k ? '#2563eb' : '#a9c1f0'}"/>\`;
  }),
);
$('#doc').innerHTML =
  \`<h1>Report</h1><p>\${most.city} grew most: \${change(most)}.</p>
  <table>\${rows.map((r) => \`<tr><td>\${r.city}</td>\${years.map((y) => \`<td>\${r[y]}</td>\`).join('')}<td>\${change(r)}</td></tr>\`).join('')}</table>
  <svg viewBox="0 0 300 120">\${bars.join('')}</svg>\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CSV = 'city,2024,2025\\nPune,120,150\\nGoa,80,60\\nAgra,45,90';

function read(csv) {
  const [head, ...lines] = csv
    .trim()
    .split('\\n')
    .map((l) => l.split(','));
  return lines.map((l) =>
    Object.fromEntries(
      l.map((x, i) => [
        head[i],
        x !== '' && !Number.isNaN(Number(x)) ? Number(x) : x,
      ]),
    ),
  );
}
function change(row) {
  const [a, b] = Object.values(row)
    .filter((x) => typeof x === 'number')
    .slice(-2);
  const p = Math.round((b / a - 1) * 100);
  return \`\${p < 0 ? '−' : '+'}\${Math.abs(p)}%\`;
}

const rows = read(CSV);
const years = Object.keys(rows[0]).filter((k) => k !== 'city');
const most = rows.toSorted(
  (a, b) => b[years[1]] / b[years[0]] - a[years[1]] / a[years[0]],
)[0];
const largest = Math.max(...rows.flatMap((r) => years.map((y) => r[y])));
const bars = rows.flatMap((r, i) =>
  years.map((y, k) => {
    const h = Math.round((r[y] * 100) / largest);
    return \`<rect x="\${20 + 95 * i + 28 * k}" y="\${110 - h}" width="24" height="\${h}" fill="\${k ? '#2563eb' : '#a9c1f0'}"/>\`;
  }),
);
$('#doc').innerHTML =
  \`<h1>Report</h1><p>\${most.city} grew most: \${change(most)}.</p>
  <table>\${rows.map((r) => \`<tr><td>\${r.city}</td>\${years.map((y) => \`<td>\${r[y]}</td>\`).join('')}<td>\${change(r)}</td></tr>\`).join('')}</table>
  <svg viewBox="0 0 300 120">\${bars.join('')}</svg>\`;

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'bar-chart-report';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"bar-chart-report\\", true]"]);` } },
    { h: { en: 'Family tree', hi: 'Family tree' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `PEOPLE` = person → parent. `tree(name)`: `{ name, children: […] }`. `relation(a, b)`: `parent`, `child`, `sibling`, `cousin` (parents are siblings), `grandparent`, `grandchild`, otherwise `related` (what `b` is for `a`).', hi: '**Step 1.** `PEOPLE` = insaan → parent. `tree(name)`: `{ name, children: […] }`. `relation(a, b)`: `parent`, `child`, `sibling`, `cousin` (parents siblings), `grandparent`, `grandchild`, warna `related` (`b` `a` ka kya).' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .tree, .tree ul { display: flex; justify-content: center; margin: 0; padding: 0; list-style: none; } .tree li { position: relative; padding: 16px 5px 0; text-align: center; } .tree ul { padding-top: 14px; position: relative; } .tree ul::before { content: ""; position: absolute; top: 0; left: 50%; height: 14px; border-left: 2px solid #7a8798; } .tree ul > li::before { content: ""; position: absolute; top: 0; left: 0; right: 0; border-top: 2px solid #7a8798; } .tree ul > li:first-child::before { left: 50%; } .tree ul > li:last-child::before { right: 50%; } .tree button { padding: 8px 12px; border: 2px solid #0f766e; border-radius: 99px; background: white; font: inherit; } .tree .on { background: #0f766e; color: white; } #note { text-align: center; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4 landscape; margin: 14mm; }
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
const PEOPLE = {
  Kamla: null,
  Raj: 'Kamla',
  Sunita: 'Kamla',
  Mia: 'Raj',
  Dev: 'Raj',
  Om: 'Sunita',
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PEOPLE = {
  Kamla: null,
  Raj: 'Kamla',
  Sunita: 'Kamla',
  Mia: 'Raj',
  Dev: 'Raj',
  Om: 'Sunita',
};

function tree(name) {
  return {
    name,
    children: Object.keys(PEOPLE)
      .filter((p) => PEOPLE[p] === name)
      .map(tree),
  };
}
function relation(a, b) {
  const [pa, pb] = [PEOPLE[a], PEOPLE[b]];
  if (pa === b) return 'parent';
  if (pb === a) return 'child';
  if (pa && pa === pb) return 'sibling';
  if (pa && PEOPLE[pa] === b) return 'grandparent';
  if (pb && PEOPLE[pb] === a) return 'grandchild';
  if (pa && pb && PEOPLE[pa] && PEOPLE[pa] === PEOPLE[pb]) return 'cousin';
  return 'related';
}`, test: `return jsx({"do":[["x","[tree('Raj'), tree('Kamla').children.map((c) => c.children.length)]"],["x","[['Mia', 'Raj'], ['Raj', 'Mia'], ['Mia', 'Dev'], ['Mia', 'Om'], ['Mia', 'Kamla'], ['Kamla', 'Om'], ['Mia', 'Sunita']].map(([a, b]) => relation(a, b))"]]},[["[{ name: \\"Raj\\", children: [{ name: \\"Mia\\", children: [] }, { name: \\"Dev\\", children: [] }] }, [2, 1]]","[{ children: [{ children: [], name: \\"Mia\\" }, { children: [], name: \\"Dev\\" }], name: \\"Raj\\" }, [2, 1]]"],"[\\"parent\\", \\"child\\", \\"sibling\\", \\"cousin\\", \\"grandparent\\", \\"grandchild\\", \\"related\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#doc`: the tree as nested lists: `<ul><li><button>Kamla</button><ul>…</ul></li></ul>` (CSS draws the lines). The first click chooses a person (class `on`), the second click another one: `<p id="note">Om is a cousin of Mia</p>`, then it begins anew.', hi: '**Step 2.** `#doc`: tree nested lists mein: `<ul><li><button>Kamla</button><ul>…</ul></li></ul>` (lines CSS se). Pehla click insaan chune (class `on`), doosra click doosra: `<p id="note">Om is a cousin of Mia</p>`, phir naya shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .tree, .tree ul { display: flex; justify-content: center; margin: 0; padding: 0; list-style: none; } .tree li { position: relative; padding: 16px 5px 0; text-align: center; } .tree ul { padding-top: 14px; position: relative; } .tree ul::before { content: ""; position: absolute; top: 0; left: 50%; height: 14px; border-left: 2px solid #7a8798; } .tree ul > li::before { content: ""; position: absolute; top: 0; left: 0; right: 0; border-top: 2px solid #7a8798; } .tree ul > li:first-child::before { left: 50%; } .tree ul > li:last-child::before { right: 50%; } .tree button { padding: 8px 12px; border: 2px solid #0f766e; border-radius: 99px; background: white; font: inherit; } .tree .on { background: #0f766e; color: white; } #note { text-align: center; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4 landscape; margin: 14mm; }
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
const PEOPLE = {
  Kamla: null,
  Raj: 'Kamla',
  Sunita: 'Kamla',
  Mia: 'Raj',
  Dev: 'Raj',
  Om: 'Sunita',
};

function tree(name) {
  return {
    name,
    children: Object.keys(PEOPLE)
      .filter((p) => PEOPLE[p] === name)
      .map(tree),
  };
}
function relation(a, b) {
  const [pa, pb] = [PEOPLE[a], PEOPLE[b]];
  if (pa === b) return 'parent';
  if (pb === a) return 'child';
  if (pa && pa === pb) return 'sibling';
  if (pa && PEOPLE[pa] === b) return 'grandparent';
  if (pb && PEOPLE[pb] === a) return 'grandchild';
  if (pa && pb && PEOPLE[pa] && PEOPLE[pa] === PEOPLE[pb]) return 'cousin';
  return 'related';
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PEOPLE = {
  Kamla: null,
  Raj: 'Kamla',
  Sunita: 'Kamla',
  Mia: 'Raj',
  Dev: 'Raj',
  Om: 'Sunita',
};

function tree(name) {
  return {
    name,
    children: Object.keys(PEOPLE)
      .filter((p) => PEOPLE[p] === name)
      .map(tree),
  };
}
function relation(a, b) {
  const [pa, pb] = [PEOPLE[a], PEOPLE[b]];
  if (pa === b) return 'parent';
  if (pb === a) return 'child';
  if (pa && pa === pb) return 'sibling';
  if (pa && PEOPLE[pa] === b) return 'grandparent';
  if (pb && PEOPLE[pb] === a) return 'grandchild';
  if (pa && pb && PEOPLE[pa] && PEOPLE[pa] === PEOPLE[pb]) return 'cousin';
  return 'related';
}

const html = (t) =>
  \`<li><button>\${t.name}</button>\${t.children.length ? \`<ul>\${t.children.map(html).join('')}</ul>\` : ''}</li>\`;
$('#doc').innerHTML =
  \`<ul class="tree">\${html(tree('Kamla'))}</ul><p id="note">Choose two people</p>\`;
let first = null;
$('.tree').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const name = event.target.textContent;
  if (!first) {
    first = event.target;
    first.className = 'on';
    return;
  }
  $('#note').textContent =
    \`\${name} is a \${relation(first.textContent, name)} of \${first.textContent}\`;
  first.className = '';
  first = null;
});`, test: `return jsx({"do":[["x","[see('.tree button'), document.querySelectorAll('.tree ul').length]"],["x","(() => { const b = (n) => [...document.querySelectorAll('.tree button')].find((x) => x.textContent === n); b('Mia').click(); const on = see('.on'); b('Om').click(); return [on, see('#note'), document.querySelectorAll('.on').length]; })()"]]},["[[\\"Kamla\\", \\"Raj\\", \\"Mia\\", \\"Dev\\", \\"Sunita\\", \\"Om\\"], 3]","[\\"Mia\\", \\"Om is a cousin of Mia\\", 0]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#save`: it saves the finished sheet as a file `family-tree.html`: a complete page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Family tree</title>`, the content of `#doc`) in a `Blob`, a link with `download`, a click, and the address is given back.', hi: '**Step 3.** Button `#save`: taiyaar sheet file `family-tree.html` mein: poora page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Family tree</title>`, `#doc` ka content) `Blob` mein, `download` wala link, click, aur address wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .tree, .tree ul { display: flex; justify-content: center; margin: 0; padding: 0; list-style: none; } .tree li { position: relative; padding: 16px 5px 0; text-align: center; } .tree ul { padding-top: 14px; position: relative; } .tree ul::before { content: ""; position: absolute; top: 0; left: 50%; height: 14px; border-left: 2px solid #7a8798; } .tree ul > li::before { content: ""; position: absolute; top: 0; left: 0; right: 0; border-top: 2px solid #7a8798; } .tree ul > li:first-child::before { left: 50%; } .tree ul > li:last-child::before { right: 50%; } .tree button { padding: 8px 12px; border: 2px solid #0f766e; border-radius: 99px; background: white; font: inherit; } .tree .on { background: #0f766e; color: white; } #note { text-align: center; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4 landscape; margin: 14mm; }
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
const PEOPLE = {
  Kamla: null,
  Raj: 'Kamla',
  Sunita: 'Kamla',
  Mia: 'Raj',
  Dev: 'Raj',
  Om: 'Sunita',
};

function tree(name) {
  return {
    name,
    children: Object.keys(PEOPLE)
      .filter((p) => PEOPLE[p] === name)
      .map(tree),
  };
}
function relation(a, b) {
  const [pa, pb] = [PEOPLE[a], PEOPLE[b]];
  if (pa === b) return 'parent';
  if (pb === a) return 'child';
  if (pa && pa === pb) return 'sibling';
  if (pa && PEOPLE[pa] === b) return 'grandparent';
  if (pb && PEOPLE[pb] === a) return 'grandchild';
  if (pa && pb && PEOPLE[pa] && PEOPLE[pa] === PEOPLE[pb]) return 'cousin';
  return 'related';
}

const html = (t) =>
  \`<li><button>\${t.name}</button>\${t.children.length ? \`<ul>\${t.children.map(html).join('')}</ul>\` : ''}</li>\`;
$('#doc').innerHTML =
  \`<ul class="tree">\${html(tree('Kamla'))}</ul><p id="note">Choose two people</p>\`;
let first = null;
$('.tree').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const name = event.target.textContent;
  if (!first) {
    first = event.target;
    first.className = 'on';
    return;
  }
  $('#note').textContent =
    \`\${name} is a \${relation(first.textContent, name)} of \${first.textContent}\`;
  first.className = '';
  first = null;
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PEOPLE = {
  Kamla: null,
  Raj: 'Kamla',
  Sunita: 'Kamla',
  Mia: 'Raj',
  Dev: 'Raj',
  Om: 'Sunita',
};

function tree(name) {
  return {
    name,
    children: Object.keys(PEOPLE)
      .filter((p) => PEOPLE[p] === name)
      .map(tree),
  };
}
function relation(a, b) {
  const [pa, pb] = [PEOPLE[a], PEOPLE[b]];
  if (pa === b) return 'parent';
  if (pb === a) return 'child';
  if (pa && pa === pb) return 'sibling';
  if (pa && PEOPLE[pa] === b) return 'grandparent';
  if (pb && PEOPLE[pb] === a) return 'grandchild';
  if (pa && pb && PEOPLE[pa] && PEOPLE[pa] === PEOPLE[pb]) return 'cousin';
  return 'related';
}

const html = (t) =>
  \`<li><button>\${t.name}</button>\${t.children.length ? \`<ul>\${t.children.map(html).join('')}</ul>\` : ''}</li>\`;
$('#doc').innerHTML =
  \`<ul class="tree">\${html(tree('Kamla'))}</ul><p id="note">Choose two people</p>\`;
let first = null;
$('.tree').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const name = event.target.textContent;
  if (!first) {
    first = event.target;
    first.className = 'on';
    return;
  }
  $('#note').textContent =
    \`\${name} is a \${relation(first.textContent, name)} of \${first.textContent}\`;
  first.className = '';
  first = null;
});

function page() {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Family tree</title></head><body>\${$('#doc').innerHTML}</body></html>\`;
}
$('#save').addEventListener('click', () => {
  const url = URL.createObjectURL(
    new Blob([page()], { type: 'text/html' }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: 'family-tree.html',
  });
  link.click();
  URL.revokeObjectURL(url);
});`, test: `return jsx({"do":[["x","[page().startsWith('<!DOCTYPE html>'), page().includes('charset=\\"utf-8\\"'), new DOMParser().parseFromString(page(), 'text/html').title]"],["x","(() => { const names = []; const old = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { names.push(this.download, this.href.slice(0, 5)); }; document.querySelector('#save').click(); HTMLAnchorElement.prototype.click = old; return names; })()"]]},["[true, true, \\"Family tree\\"]","[\\"family-tree.html\\", \\"blob:\\"]"]);` } },
    { h: { en: 'Word search puzzle', hi: 'Shabd khoj puzzle' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** `puzzle(words, n)`: an n × n grid. Word i stands in row `2 × i`: even i from left to right beginning at column `i`, odd i from the right edge backwards (last letter first). All other fields get letters by the rule `s = (s × 9301 + 49297) % 233280`, start 11, letter `65 + s % 26`, row by row. Give the rows as texts.', hi: '**Step 1.** `puzzle(words, n)`: n × n grid. Word i row `2 × i` mein: even i baayein se daayein, column `i` se; odd i daayein kinare se ulta. Baaki khaane letters: `s = (s × 9301 + 49297) % 233280`, shuru 11, letter `65 + s % 26`, row by row. Rows texts do.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .grid { display: grid; grid-template-columns: repeat(8, 1fr); max-width: 330px; margin: auto; } .grid button { aspect-ratio: 1; padding: 0; border: 1px solid #c5ceda; background: white; font: 600 17px ui-monospace, Menlo, monospace; } .grid .found { background: #ffe08a; } #doc span { margin-right: 10px; } .done { text-decoration: line-through; opacity: .5; }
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
const WORDS = ['ARRAY', 'LOOP', 'CLASS', 'DOM'];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const WORDS = ['ARRAY', 'LOOP', 'CLASS', 'DOM'];

function puzzle(words, n) {
  const grid = Array.from({ length: n }, () => Array(n).fill(''));
  words.forEach((w, i) =>
    [...w].forEach((c, k) => (grid[2 * i][i % 2 ? n - 1 - k : i + k] = c)),
  );
  let s = 11;
  return grid.map((row) =>
    row
      .map((c) => {
        if (c) return c;
        s = (s * 9301 + 49297) % 233280;
        return String.fromCharCode(65 + (s % 26));
      })
      .join(''),
  );
}`, test: `return jsx({"do":[["x","puzzle(WORDS, 8)"],["x","puzzle(['AB'], 2)[0]"]]},["[\\"ARRAYCVC\\", \\"VOJCZKBG\\", \\"RENIPOOL\\", \\"HGDEXYHI\\", \\"NMCLASSP\\", \\"ANOPOJST\\", \\"CVWHKMOD\\", \\"TSHENYHE\\"]","\\"AB\\""]);` } },
    { exercise: { task: { en: '**Step 2.** `#doc`: `<div class="grid">` with a `<button>` per letter (8 × 8) and `<p>` with the words as `<span>`. A click on the first and on the last letter of a word (same row, forwards or backwards): all its letters get the class `found`, the span `done`; otherwise nothing.', hi: '**Step 2.** `#doc`: `<div class="grid">` har letter ka `<button>` (8 × 8) aur `<p>` mein words `<span>`. Word ke pehle aur aakhri letter par click (same row, seedha ya ulta): uske saare letters class `found`, span `done`; warna kuch nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .grid { display: grid; grid-template-columns: repeat(8, 1fr); max-width: 330px; margin: auto; } .grid button { aspect-ratio: 1; padding: 0; border: 1px solid #c5ceda; background: white; font: 600 17px ui-monospace, Menlo, monospace; } .grid .found { background: #ffe08a; } #doc span { margin-right: 10px; } .done { text-decoration: line-through; opacity: .5; }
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
const WORDS = ['ARRAY', 'LOOP', 'CLASS', 'DOM'];

function puzzle(words, n) {
  const grid = Array.from({ length: n }, () => Array(n).fill(''));
  words.forEach((w, i) =>
    [...w].forEach((c, k) => (grid[2 * i][i % 2 ? n - 1 - k : i + k] = c)),
  );
  let s = 11;
  return grid.map((row) =>
    row
      .map((c) => {
        if (c) return c;
        s = (s * 9301 + 49297) % 233280;
        return String.fromCharCode(65 + (s % 26));
      })
      .join(''),
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const WORDS = ['ARRAY', 'LOOP', 'CLASS', 'DOM'];

function puzzle(words, n) {
  const grid = Array.from({ length: n }, () => Array(n).fill(''));
  words.forEach((w, i) =>
    [...w].forEach((c, k) => (grid[2 * i][i % 2 ? n - 1 - k : i + k] = c)),
  );
  let s = 11;
  return grid.map((row) =>
    row
      .map((c) => {
        if (c) return c;
        s = (s * 9301 + 49297) % 233280;
        return String.fromCharCode(65 + (s % 26));
      })
      .join(''),
  );
}

const rows = puzzle(WORDS, 8);
$('#doc').innerHTML =
  \`<div class="grid">\${[...rows.join('')].map((c) => \`<button>\${c}</button>\`).join('')}</div><p>\${WORDS.map((w) => \`<span>\${w}</span>\`).join(' ')}</p>\`;
let start = -1;
$('.grid').addEventListener('click', (event) => {
  const all = [...$('.grid').children];
  const at = all.indexOf(event.target);
  if (at < 0) return;
  if (start < 0) {
    start = at;
    return;
  }
  const [a, b] = [Math.min(start, at), Math.max(start, at)];
  start = -1;
  if (Math.floor(a / 8) !== Math.floor(b / 8)) return;
  const cells = all.slice(a, b + 1);
  const text = cells.map((c) => c.textContent).join('');
  const word = WORDS.find(
    (w) => w === text || w === [...text].reverse().join(''),
  );
  if (!word) return;
  for (const c of cells) c.className = 'found';
  [...document.querySelectorAll('#doc span')].find(
    (s) => s.textContent === word,
  ).className = 'done';
});`, test: `return jsx({"do":[["x","[document.querySelectorAll('.grid button').length, see('#doc span')]"],["click",".grid button:nth-child(1)"],["click",".grid button:nth-child(5)"],["x","[see('.done'), document.querySelectorAll('.found').length]"],["click",".grid button:nth-child(24)"],["click",".grid button:nth-child(21)"],["x","see('.done')"],["click",".grid button:nth-child(2)"],["click",".grid button:nth-child(9)"],["x","document.querySelectorAll('.found').length"]]},["[64, [\\"ARRAY\\", \\"LOOP\\", \\"CLASS\\", \\"DOM\\"]]","[\\"ARRAY\\", 5]","[\\"ARRAY\\", \\"LOOP\\"]","9"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `word-search-puzzle` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `word-search-puzzle` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .grid { display: grid; grid-template-columns: repeat(8, 1fr); max-width: 330px; margin: auto; } .grid button { aspect-ratio: 1; padding: 0; border: 1px solid #c5ceda; background: white; font: 600 17px ui-monospace, Menlo, monospace; } .grid .found { background: #ffe08a; } #doc span { margin-right: 10px; } .done { text-decoration: line-through; opacity: .5; }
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
const WORDS = ['ARRAY', 'LOOP', 'CLASS', 'DOM'];

function puzzle(words, n) {
  const grid = Array.from({ length: n }, () => Array(n).fill(''));
  words.forEach((w, i) =>
    [...w].forEach((c, k) => (grid[2 * i][i % 2 ? n - 1 - k : i + k] = c)),
  );
  let s = 11;
  return grid.map((row) =>
    row
      .map((c) => {
        if (c) return c;
        s = (s * 9301 + 49297) % 233280;
        return String.fromCharCode(65 + (s % 26));
      })
      .join(''),
  );
}

const rows = puzzle(WORDS, 8);
$('#doc').innerHTML =
  \`<div class="grid">\${[...rows.join('')].map((c) => \`<button>\${c}</button>\`).join('')}</div><p>\${WORDS.map((w) => \`<span>\${w}</span>\`).join(' ')}</p>\`;
let start = -1;
$('.grid').addEventListener('click', (event) => {
  const all = [...$('.grid').children];
  const at = all.indexOf(event.target);
  if (at < 0) return;
  if (start < 0) {
    start = at;
    return;
  }
  const [a, b] = [Math.min(start, at), Math.max(start, at)];
  start = -1;
  if (Math.floor(a / 8) !== Math.floor(b / 8)) return;
  const cells = all.slice(a, b + 1);
  const text = cells.map((c) => c.textContent).join('');
  const word = WORDS.find(
    (w) => w === text || w === [...text].reverse().join(''),
  );
  if (!word) return;
  for (const c of cells) c.className = 'found';
  [...document.querySelectorAll('#doc span')].find(
    (s) => s.textContent === word,
  ).className = 'done';
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const WORDS = ['ARRAY', 'LOOP', 'CLASS', 'DOM'];

function puzzle(words, n) {
  const grid = Array.from({ length: n }, () => Array(n).fill(''));
  words.forEach((w, i) =>
    [...w].forEach((c, k) => (grid[2 * i][i % 2 ? n - 1 - k : i + k] = c)),
  );
  let s = 11;
  return grid.map((row) =>
    row
      .map((c) => {
        if (c) return c;
        s = (s * 9301 + 49297) % 233280;
        return String.fromCharCode(65 + (s % 26));
      })
      .join(''),
  );
}

const rows = puzzle(WORDS, 8);
$('#doc').innerHTML =
  \`<div class="grid">\${[...rows.join('')].map((c) => \`<button>\${c}</button>\`).join('')}</div><p>\${WORDS.map((w) => \`<span>\${w}</span>\`).join(' ')}</p>\`;
let start = -1;
$('.grid').addEventListener('click', (event) => {
  const all = [...$('.grid').children];
  const at = all.indexOf(event.target);
  if (at < 0) return;
  if (start < 0) {
    start = at;
    return;
  }
  const [a, b] = [Math.min(start, at), Math.max(start, at)];
  start = -1;
  if (Math.floor(a / 8) !== Math.floor(b / 8)) return;
  const cells = all.slice(a, b + 1);
  const text = cells.map((c) => c.textContent).join('');
  const word = WORDS.find(
    (w) => w === text || w === [...text].reverse().join(''),
  );
  if (!word) return;
  for (const c of cells) c.className = 'found';
  [...document.querySelectorAll('#doc span')].find(
    (s) => s.textContent === word,
  ).className = 'done';
});

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'word-search-puzzle';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"word-search-puzzle\\", true]"]);` } },
  ],
};
