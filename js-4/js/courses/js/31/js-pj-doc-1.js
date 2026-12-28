export default {
  id: 'js-pj-doc-1',
  title: { en: 'Documents and PDFs: office', hi: 'Documents aur PDFs: office' },
  blocks: [
    { en: 'Invoices, certificates, tickets: thousands of them come out of programs every minute. The way: data → function → HTML sheet → `@media print` and `@page` → "Save as PDF". No library is needed.', hi: 'Invoices, certificates, tickets: har minute hazaaron programs se nikalte hain. Raasta: data → function → HTML sheet → `@media print` aur `@page` → "Save as PDF". Library ki zaroorat nahi.' },
    { h: { en: 'Tax invoice', hi: 'Tax invoice' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `tax(invoice)`: `net` = sum of pieces × price; 18 % GST. Within the same state it is split into `cgst` and `sgst` (9 % each), otherwise it is one `igst`. Give `{ net, cgst, sgst, igst, total }`, rounded to two digits.', hi: '**Step 1.** `tax(invoice)`: `net` = pieces × price ka jod; 18 % GST. Same state mein `cgst` aur `sgst` (9 % har ek), warna ek `igst`. `{ net, cgst, sgst, igst, total }` do, do digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  td { padding: 7px 4px !important; font-size: 14px; } tfoot tr:last-child { font-size: 1.25em; font-weight: 700; } tfoot td:first-child { text-transform: uppercase; }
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
const INVOICE = {
  no: 17,
  date: '2026-03-09',
  from: { name: 'Pixel Studio', state: 'Maharashtra' },
  to: { name: 'Tea Labs', state: 'Goa' },
  lines: [
    { text: 'Website design', pieces: 1, price: 18000 },
    { text: 'Icons', pieces: 12, price: 250 },
  ],
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const INVOICE = {
  no: 17,
  date: '2026-03-09',
  from: { name: 'Pixel Studio', state: 'Maharashtra' },
  to: { name: 'Tea Labs', state: 'Goa' },
  lines: [
    { text: 'Website design', pieces: 1, price: 18000 },
    { text: 'Icons', pieces: 12, price: 250 },
  ],
};

function tax({ from, to, lines }) {
  const two = (n) => Number(n.toFixed(2));
  const net = lines.reduce((s, l) => s + l.pieces * l.price, 0);
  const same = from.state === to.state;
  const half = same ? two(net * 0.09) : 0;
  const igst = same ? 0 : two(net * 0.18);
  return {
    net,
    cgst: half,
    sgst: half,
    igst,
    total: two(net + 2 * half + igst),
  };
}`, test: `return jsx({"do":[["x","tax(INVOICE)"],["x","tax({ ...INVOICE, to: { state: 'Maharashtra' }, lines: [{ pieces: 3, price: 99.99 }] })"]]},[["{ net: 21000, cgst: 0, sgst: 0, igst: 3780, total: 24780 }","{ cgst: 0, igst: 3780, net: 21000, sgst: 0, total: 24780 }"],["{ net: 299.97, cgst: 27, sgst: 27, igst: 0, total: 353.97 }","{ cgst: 27, igst: 0, net: 299.97, sgst: 27, total: 353.97 }"]]);` } },
    { exercise: { task: { en: '**Step 2.** Fill `#doc`: `<h1>Invoice INV-2026-0017</h1>` (year of the date, number with 4 digits), `<p>Pixel Studio → Tea Labs</p>`, a `<table>` with a row per line (text, pieces, price, amount) and a `<tfoot>` with a row for each value that is not 0 (`net`, `cgst`, `sgst`, `igst`, `total`; amounts as `₹21,000.00`).', hi: '**Step 2.** `#doc` bharo: `<h1>Invoice INV-2026-0017</h1>` (date ka saal, number 4 digits), `<p>Pixel Studio → Tea Labs</p>`, `<table>` mein har line ki row (text, pieces, price, amount) aur `<tfoot>` mein 0 na ho aisi har value ki row (`net`, `cgst`, `sgst`, `igst`, `total`; rakam `₹21,000.00`).' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  td { padding: 7px 4px !important; font-size: 14px; } tfoot tr:last-child { font-size: 1.25em; font-weight: 700; } tfoot td:first-child { text-transform: uppercase; }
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
const INVOICE = {
  no: 17,
  date: '2026-03-09',
  from: { name: 'Pixel Studio', state: 'Maharashtra' },
  to: { name: 'Tea Labs', state: 'Goa' },
  lines: [
    { text: 'Website design', pieces: 1, price: 18000 },
    { text: 'Icons', pieces: 12, price: 250 },
  ],
};

function tax({ from, to, lines }) {
  const two = (n) => Number(n.toFixed(2));
  const net = lines.reduce((s, l) => s + l.pieces * l.price, 0);
  const same = from.state === to.state;
  const half = same ? two(net * 0.09) : 0;
  const igst = same ? 0 : two(net * 0.18);
  return {
    net,
    cgst: half,
    sgst: half,
    igst,
    total: two(net + 2 * half + igst),
  };
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const INVOICE = {
  no: 17,
  date: '2026-03-09',
  from: { name: 'Pixel Studio', state: 'Maharashtra' },
  to: { name: 'Tea Labs', state: 'Goa' },
  lines: [
    { text: 'Website design', pieces: 1, price: 18000 },
    { text: 'Icons', pieces: 12, price: 250 },
  ],
};

function tax({ from, to, lines }) {
  const two = (n) => Number(n.toFixed(2));
  const net = lines.reduce((s, l) => s + l.pieces * l.price, 0);
  const same = from.state === to.state;
  const half = same ? two(net * 0.09) : 0;
  const igst = same ? 0 : two(net * 0.18);
  return {
    net,
    cgst: half,
    sgst: half,
    igst,
    total: two(net + 2 * half + igst),
  };
}

const money = (n) =>
  \`₹\${n.toLocaleString('en-IN', { minimumFractionDigits: 2 })}\`;
$('#doc').innerHTML =
  \`<h1>Invoice INV-\${INVOICE.date.slice(0, 4)}-\${String(INVOICE.no).padStart(4, '0')}</h1>
  <p>\${INVOICE.from.name} → \${INVOICE.to.name}</p>
  <table><tbody>\${INVOICE.lines.map((l) => \`<tr><td>\${l.text}</td><td>\${l.pieces}</td><td>\${money(l.price)}</td><td>\${money(l.pieces * l.price)}</td></tr>\`).join('')}</tbody>
  <tfoot>\${Object.entries(tax(INVOICE))
    .filter(([, v]) => v)
    .map(
      ([k, v]) => \`<tr><td colspan="3">\${k}</td><td>\${money(v)}</td></tr>\`,
    )
    .join('')}</tfoot></table>\`;`, test: `return jsx({"do":[["x","[see('h1'), see('#doc p'), see('tbody td'), see('tfoot td')]"]]},["[\\"Invoice INV-2026-0017\\", \\"Pixel Studio → Tea Labs\\", [\\"Website design\\", \\"1\\", \\"₹18,000.00\\", \\"₹18,000.00\\", \\"Icons\\", \\"12\\", \\"₹250.00\\", \\"₹3,000.00\\"], [\\"NET\\", \\"₹21,000.00\\", \\"IGST\\", \\"₹3,780.00\\", \\"TOTAL\\", \\"₹24,780.00\\"]]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `tax-invoice` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `tax-invoice` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  td { padding: 7px 4px !important; font-size: 14px; } tfoot tr:last-child { font-size: 1.25em; font-weight: 700; } tfoot td:first-child { text-transform: uppercase; }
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
const INVOICE = {
  no: 17,
  date: '2026-03-09',
  from: { name: 'Pixel Studio', state: 'Maharashtra' },
  to: { name: 'Tea Labs', state: 'Goa' },
  lines: [
    { text: 'Website design', pieces: 1, price: 18000 },
    { text: 'Icons', pieces: 12, price: 250 },
  ],
};

function tax({ from, to, lines }) {
  const two = (n) => Number(n.toFixed(2));
  const net = lines.reduce((s, l) => s + l.pieces * l.price, 0);
  const same = from.state === to.state;
  const half = same ? two(net * 0.09) : 0;
  const igst = same ? 0 : two(net * 0.18);
  return {
    net,
    cgst: half,
    sgst: half,
    igst,
    total: two(net + 2 * half + igst),
  };
}

const money = (n) =>
  \`₹\${n.toLocaleString('en-IN', { minimumFractionDigits: 2 })}\`;
$('#doc').innerHTML =
  \`<h1>Invoice INV-\${INVOICE.date.slice(0, 4)}-\${String(INVOICE.no).padStart(4, '0')}</h1>
  <p>\${INVOICE.from.name} → \${INVOICE.to.name}</p>
  <table><tbody>\${INVOICE.lines.map((l) => \`<tr><td>\${l.text}</td><td>\${l.pieces}</td><td>\${money(l.price)}</td><td>\${money(l.pieces * l.price)}</td></tr>\`).join('')}</tbody>
  <tfoot>\${Object.entries(tax(INVOICE))
    .filter(([, v]) => v)
    .map(
      ([k, v]) => \`<tr><td colspan="3">\${k}</td><td>\${money(v)}</td></tr>\`,
    )
    .join('')}</tfoot></table>\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const INVOICE = {
  no: 17,
  date: '2026-03-09',
  from: { name: 'Pixel Studio', state: 'Maharashtra' },
  to: { name: 'Tea Labs', state: 'Goa' },
  lines: [
    { text: 'Website design', pieces: 1, price: 18000 },
    { text: 'Icons', pieces: 12, price: 250 },
  ],
};

function tax({ from, to, lines }) {
  const two = (n) => Number(n.toFixed(2));
  const net = lines.reduce((s, l) => s + l.pieces * l.price, 0);
  const same = from.state === to.state;
  const half = same ? two(net * 0.09) : 0;
  const igst = same ? 0 : two(net * 0.18);
  return {
    net,
    cgst: half,
    sgst: half,
    igst,
    total: two(net + 2 * half + igst),
  };
}

const money = (n) =>
  \`₹\${n.toLocaleString('en-IN', { minimumFractionDigits: 2 })}\`;
$('#doc').innerHTML =
  \`<h1>Invoice INV-\${INVOICE.date.slice(0, 4)}-\${String(INVOICE.no).padStart(4, '0')}</h1>
  <p>\${INVOICE.from.name} → \${INVOICE.to.name}</p>
  <table><tbody>\${INVOICE.lines.map((l) => \`<tr><td>\${l.text}</td><td>\${l.pieces}</td><td>\${money(l.price)}</td><td>\${money(l.pieces * l.price)}</td></tr>\`).join('')}</tbody>
  <tfoot>\${Object.entries(tax(INVOICE))
    .filter(([, v]) => v)
    .map(
      ([k, v]) => \`<tr><td colspan="3">\${k}</td><td>\${money(v)}</td></tr>\`,
    )
    .join('')}</tfoot></table>\`;

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'tax-invoice';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"tax-invoice\\", true]"]);` } },
    { h: { en: 'Payslip', hi: 'Payslip' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `pay(slip)`: all three earnings are cut by the unpaid days (`× (days − unpaid) / days`, each rounded). Deductions: `pf` 12 % of the cut basic, at most 1800; `ptax` 200 if the earnings are above 15000. Give `{ basic, hra, other, pf, ptax, net }`.', hi: '**Step 1.** `pay(slip)`: teeno earnings unpaid days se ghatein (`× (days − unpaid) / days`, har ek round). Deductions: `pf` ghate basic ka 12 %, max 1800; `ptax` 200 agar earnings 15000 se zyada. `{ basic, hra, other, pf, ptax, net }` do.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start; } strong { display: block; margin-top: 18px; padding: 12px; background: #eef2e6; font-size: 18px; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A5; margin: 14mm; }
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
const SLIP = {
  name: 'Asha Rao',
  month: 'March 2026',
  basic: 30000,
  hra: 12000,
  other: 3000,
  days: 31,
  unpaid: 2,
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SLIP = {
  name: 'Asha Rao',
  month: 'March 2026',
  basic: 30000,
  hra: 12000,
  other: 3000,
  days: 31,
  unpaid: 2,
};

function pay({ basic, hra, other, days, unpaid }) {
  const cut = (n) => Math.round((n * (days - unpaid)) / days);
  const [b, h, o] = [basic, hra, other].map(cut);
  const pf = Math.min(1800, Math.round(b * 0.12));
  const ptax = b + h + o > 15000 ? 200 : 0;
  return {
    basic: b,
    hra: h,
    other: o,
    pf,
    ptax,
    net: b + h + o - pf - ptax,
  };
}`, test: 'return jsx({"do":[["x","pay(SLIP)"],["x","pay({ basic: 9000, hra: 2000, other: 0, days: 30, unpaid: 0 })"]]},[["{ basic: 28065, hra: 11226, other: 2806, pf: 1800, ptax: 200, net: 40097 }","{ basic: 28065, hra: 11226, net: 40097, other: 2806, pf: 1800, ptax: 200 }"],["{ basic: 9000, hra: 2000, other: 0, pf: 1080, ptax: 0, net: 9920 }","{ basic: 9000, hra: 2000, net: 9920, other: 0, pf: 1080, ptax: 0 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** `#doc`: `<h1>Payslip March 2026</h1>`, `<p>Asha Rao</p>`, two `<table>`s side by side in `<div class="two">` (`Basic`, `HRA`, `Other` and `PF`, `Tax`: rows with name and amount like `28,065`), and `<strong>Net pay: ₹40,097</strong>`.', hi: '**Step 2.** `#doc`: `<h1>Payslip March 2026</h1>`, `<p>Asha Rao</p>`, `<div class="two">` mein do `<table>` saath (`Basic`, `HRA`, `Other` aur `PF`, `Tax`: naam aur rakam `28,065` wali rows), aur `<strong>Net pay: ₹40,097</strong>`.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start; } strong { display: block; margin-top: 18px; padding: 12px; background: #eef2e6; font-size: 18px; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A5; margin: 14mm; }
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
const SLIP = {
  name: 'Asha Rao',
  month: 'March 2026',
  basic: 30000,
  hra: 12000,
  other: 3000,
  days: 31,
  unpaid: 2,
};

function pay({ basic, hra, other, days, unpaid }) {
  const cut = (n) => Math.round((n * (days - unpaid)) / days);
  const [b, h, o] = [basic, hra, other].map(cut);
  const pf = Math.min(1800, Math.round(b * 0.12));
  const ptax = b + h + o > 15000 ? 200 : 0;
  return {
    basic: b,
    hra: h,
    other: o,
    pf,
    ptax,
    net: b + h + o - pf - ptax,
  };
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SLIP = {
  name: 'Asha Rao',
  month: 'March 2026',
  basic: 30000,
  hra: 12000,
  other: 3000,
  days: 31,
  unpaid: 2,
};

function pay({ basic, hra, other, days, unpaid }) {
  const cut = (n) => Math.round((n * (days - unpaid)) / days);
  const [b, h, o] = [basic, hra, other].map(cut);
  const pf = Math.min(1800, Math.round(b * 0.12));
  const ptax = b + h + o > 15000 ? 200 : 0;
  return {
    basic: b,
    hra: h,
    other: o,
    pf,
    ptax,
    net: b + h + o - pf - ptax,
  };
}

const p = pay(SLIP);
const rows = (list) =>
  \`<table>\${list.map(([k, v]) => \`<tr><td>\${k}</td><td>\${v.toLocaleString('en-IN')}</td></tr>\`).join('')}</table>\`;
$('#doc').innerHTML = \`<h1>Payslip \${SLIP.month}</h1><p>\${SLIP.name}</p>
  <div class="two">\${rows([
    ['Basic', p.basic],
    ['HRA', p.hra],
    ['Other', p.other],
  ])}\${rows([
    ['PF', p.pf],
    ['Tax', p.ptax],
  ])}</div>
  <strong>Net pay: ₹\${p.net.toLocaleString('en-IN')}</strong>\`;`, test: `return jsx({"do":[["x","[see('h1'), see('td'), see('strong'), document.querySelectorAll('table').length]"]]},["[\\"Payslip March 2026\\", [\\"Basic\\", \\"28,065\\", \\"HRA\\", \\"11,226\\", \\"Other\\", \\"2,806\\", \\"PF\\", \\"1,800\\", \\"Tax\\", \\"200\\"], \\"Net pay: ₹40,097\\", 2]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#save`: it saves the finished sheet as a file `payslip.html`: a complete page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Payslip</title>`, the content of `#doc`) in a `Blob`, a link with `download`, a click, and the address is given back.', hi: '**Step 3.** Button `#save`: taiyaar sheet file `payslip.html` mein: poora page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Payslip</title>`, `#doc` ka content) `Blob` mein, `download` wala link, click, aur address wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start; } strong { display: block; margin-top: 18px; padding: 12px; background: #eef2e6; font-size: 18px; }
  #save { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A5; margin: 14mm; }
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
const SLIP = {
  name: 'Asha Rao',
  month: 'March 2026',
  basic: 30000,
  hra: 12000,
  other: 3000,
  days: 31,
  unpaid: 2,
};

function pay({ basic, hra, other, days, unpaid }) {
  const cut = (n) => Math.round((n * (days - unpaid)) / days);
  const [b, h, o] = [basic, hra, other].map(cut);
  const pf = Math.min(1800, Math.round(b * 0.12));
  const ptax = b + h + o > 15000 ? 200 : 0;
  return {
    basic: b,
    hra: h,
    other: o,
    pf,
    ptax,
    net: b + h + o - pf - ptax,
  };
}

const p = pay(SLIP);
const rows = (list) =>
  \`<table>\${list.map(([k, v]) => \`<tr><td>\${k}</td><td>\${v.toLocaleString('en-IN')}</td></tr>\`).join('')}</table>\`;
$('#doc').innerHTML = \`<h1>Payslip \${SLIP.month}</h1><p>\${SLIP.name}</p>
  <div class="two">\${rows([
    ['Basic', p.basic],
    ['HRA', p.hra],
    ['Other', p.other],
  ])}\${rows([
    ['PF', p.pf],
    ['Tax', p.ptax],
  ])}</div>
  <strong>Net pay: ₹\${p.net.toLocaleString('en-IN')}</strong>\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SLIP = {
  name: 'Asha Rao',
  month: 'March 2026',
  basic: 30000,
  hra: 12000,
  other: 3000,
  days: 31,
  unpaid: 2,
};

function pay({ basic, hra, other, days, unpaid }) {
  const cut = (n) => Math.round((n * (days - unpaid)) / days);
  const [b, h, o] = [basic, hra, other].map(cut);
  const pf = Math.min(1800, Math.round(b * 0.12));
  const ptax = b + h + o > 15000 ? 200 : 0;
  return {
    basic: b,
    hra: h,
    other: o,
    pf,
    ptax,
    net: b + h + o - pf - ptax,
  };
}

const p = pay(SLIP);
const rows = (list) =>
  \`<table>\${list.map(([k, v]) => \`<tr><td>\${k}</td><td>\${v.toLocaleString('en-IN')}</td></tr>\`).join('')}</table>\`;
$('#doc').innerHTML = \`<h1>Payslip \${SLIP.month}</h1><p>\${SLIP.name}</p>
  <div class="two">\${rows([
    ['Basic', p.basic],
    ['HRA', p.hra],
    ['Other', p.other],
  ])}\${rows([
    ['PF', p.pf],
    ['Tax', p.ptax],
  ])}</div>
  <strong>Net pay: ₹\${p.net.toLocaleString('en-IN')}</strong>\`;

function page() {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Payslip</title></head><body>\${$('#doc').innerHTML}</body></html>\`;
}
$('#save').addEventListener('click', () => {
  const url = URL.createObjectURL(
    new Blob([page()], { type: 'text/html' }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: 'payslip.html',
  });
  link.click();
  URL.revokeObjectURL(url);
});`, test: `return jsx({"do":[["x","[page().startsWith('<!DOCTYPE html>'), page().includes('charset=\\"utf-8\\"'), new DOMParser().parseFromString(page(), 'text/html').title]"],["x","(() => { const names = []; const old = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { names.push(this.download, this.href.slice(0, 5)); }; document.querySelector('#save').click(); HTMLAnchorElement.prototype.click = old; return names; })()"]]},["[true, true, \\"Payslip\\"]","[\\"payslip.html\\", \\"blob:\\"]"]);` } },
    { h: { en: 'Certificate', hi: 'Certificate' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `grade(percent)`: from 85 `with distinction`, from 60 `with success`, from 40 an empty text, below: `null` (no certificate). `code(person)`: the first three letters of the course in big letters, `-`, and the sum of the character codes of name + course × 7, as base 36 in big letters.', hi: '**Step 1.** `grade(percent)`: 85 se `with distinction`, 60 se `with success`, 40 se khaali text, neeche: `null` (certificate nahi). `code(person)`: course ke pehle teen letters bade, `-`, aur naam + course ke character codes ka jod × 7, base 36 bade letters.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .sheet { padding: 26px 14px; border: 9px double #b08d3e; text-align: center; font-family: Georgia, serif; break-after: page; margin-bottom: 14px; } .sheet h1 { font-size: 30px; font-weight: 400; letter-spacing: 4px; } .sheet h2 { font-size: 27px; font-style: italic; font-weight: 400; margin: 10px 0; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4 landscape; margin: 14mm; }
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
const PEOPLE = [
  { name: 'Mia Sharma', course: 'JavaScript', percent: 91 },
  { name: 'Dev Patil', course: 'CSS', percent: 74 },
  { name: 'Om Das', course: 'SQL', percent: 38 },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PEOPLE = [
  { name: 'Mia Sharma', course: 'JavaScript', percent: 91 },
  { name: 'Dev Patil', course: 'CSS', percent: 74 },
  { name: 'Om Das', course: 'SQL', percent: 38 },
];

function grade(percent) {
  if (percent < 40) return null;
  return percent >= 85
    ? 'with distinction'
    : percent >= 60
      ? 'with success'
      : '';
}
function code({ name, course }) {
  const sum = [...(name + course)].reduce((s, c) => s + c.charCodeAt(0), 0);
  return \`\${course.slice(0, 3).toUpperCase()}-\${(sum * 7).toString(36).toUpperCase()}\`;
}`, test: 'return jsx({"do":[["x","[91, 74, 45, 38].map(grade)"],["x","PEOPLE.map(code)"]]},["[\\"with distinction\\", \\"with success\\", \\"\\", null]","[\\"JAV-AFA\\", \\"CSS-5PQ\\", \\"SQL-3ZW\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** One `<section class="sheet">` per person who gets one: `<h1>Certificate</h1><p>This is to certify that</p><h2>Mia Sharma</h2><p>has completed JavaScript with distinction</p><small>JAV-…</small>` (without a grade text no space at the end). Each sheet is one printed page (CSS is given).', hi: '**Step 2.** Jise milta hai uska ek `<section class="sheet">`: `<h1>Certificate</h1><p>This is to certify that</p><h2>Mia Sharma</h2><p>has completed JavaScript with distinction</p><small>JAV-…</small>` (grade text na ho toh ant mein space nahi). Har sheet ek print page (CSS diya hai).' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .sheet { padding: 26px 14px; border: 9px double #b08d3e; text-align: center; font-family: Georgia, serif; break-after: page; margin-bottom: 14px; } .sheet h1 { font-size: 30px; font-weight: 400; letter-spacing: 4px; } .sheet h2 { font-size: 27px; font-style: italic; font-weight: 400; margin: 10px 0; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4 landscape; margin: 14mm; }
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
const PEOPLE = [
  { name: 'Mia Sharma', course: 'JavaScript', percent: 91 },
  { name: 'Dev Patil', course: 'CSS', percent: 74 },
  { name: 'Om Das', course: 'SQL', percent: 38 },
];

function grade(percent) {
  if (percent < 40) return null;
  return percent >= 85
    ? 'with distinction'
    : percent >= 60
      ? 'with success'
      : '';
}
function code({ name, course }) {
  const sum = [...(name + course)].reduce((s, c) => s + c.charCodeAt(0), 0);
  return \`\${course.slice(0, 3).toUpperCase()}-\${(sum * 7).toString(36).toUpperCase()}\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PEOPLE = [
  { name: 'Mia Sharma', course: 'JavaScript', percent: 91 },
  { name: 'Dev Patil', course: 'CSS', percent: 74 },
  { name: 'Om Das', course: 'SQL', percent: 38 },
];

function grade(percent) {
  if (percent < 40) return null;
  return percent >= 85
    ? 'with distinction'
    : percent >= 60
      ? 'with success'
      : '';
}
function code({ name, course }) {
  const sum = [...(name + course)].reduce((s, c) => s + c.charCodeAt(0), 0);
  return \`\${course.slice(0, 3).toUpperCase()}-\${(sum * 7).toString(36).toUpperCase()}\`;
}

$('#doc').innerHTML = PEOPLE.filter((p) => grade(p.percent) !== null)
  .map(
    (p) =>
      \`<section class="sheet"><h1>Certificate</h1><p>This is to certify that</p><h2>\${p.name}</h2><p>\${\`has completed \${p.course} \${grade(p.percent)}\`.trim()}</p><small>\${code(p)}</small></section>\`,
  )
  .join('');`, test: `return jsx({"do":[["x","[see('h2'), see('.sheet p:nth-of-type(2)'), see('small')]"]]},["[[\\"Mia Sharma\\", \\"Dev Patil\\"], [\\"has completed JavaScript with distinction\\", \\"has completed CSS with success\\"], [\\"JAV-AFA\\", \\"CSS-5PQ\\"]]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `certificate` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `certificate` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .sheet { padding: 26px 14px; border: 9px double #b08d3e; text-align: center; font-family: Georgia, serif; break-after: page; margin-bottom: 14px; } .sheet h1 { font-size: 30px; font-weight: 400; letter-spacing: 4px; } .sheet h2 { font-size: 27px; font-style: italic; font-weight: 400; margin: 10px 0; }
  #print { display: block; margin: 16px auto 0; padding: 12px 28px; border: 0; border-radius: 99px; background: #1b2430; color: white; font: inherit; }
  @page { size: A4 landscape; margin: 14mm; }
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
const PEOPLE = [
  { name: 'Mia Sharma', course: 'JavaScript', percent: 91 },
  { name: 'Dev Patil', course: 'CSS', percent: 74 },
  { name: 'Om Das', course: 'SQL', percent: 38 },
];

function grade(percent) {
  if (percent < 40) return null;
  return percent >= 85
    ? 'with distinction'
    : percent >= 60
      ? 'with success'
      : '';
}
function code({ name, course }) {
  const sum = [...(name + course)].reduce((s, c) => s + c.charCodeAt(0), 0);
  return \`\${course.slice(0, 3).toUpperCase()}-\${(sum * 7).toString(36).toUpperCase()}\`;
}

$('#doc').innerHTML = PEOPLE.filter((p) => grade(p.percent) !== null)
  .map(
    (p) =>
      \`<section class="sheet"><h1>Certificate</h1><p>This is to certify that</p><h2>\${p.name}</h2><p>\${\`has completed \${p.course} \${grade(p.percent)}\`.trim()}</p><small>\${code(p)}</small></section>\`,
  )
  .join('');

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PEOPLE = [
  { name: 'Mia Sharma', course: 'JavaScript', percent: 91 },
  { name: 'Dev Patil', course: 'CSS', percent: 74 },
  { name: 'Om Das', course: 'SQL', percent: 38 },
];

function grade(percent) {
  if (percent < 40) return null;
  return percent >= 85
    ? 'with distinction'
    : percent >= 60
      ? 'with success'
      : '';
}
function code({ name, course }) {
  const sum = [...(name + course)].reduce((s, c) => s + c.charCodeAt(0), 0);
  return \`\${course.slice(0, 3).toUpperCase()}-\${(sum * 7).toString(36).toUpperCase()}\`;
}

$('#doc').innerHTML = PEOPLE.filter((p) => grade(p.percent) !== null)
  .map(
    (p) =>
      \`<section class="sheet"><h1>Certificate</h1><p>This is to certify that</p><h2>\${p.name}</h2><p>\${\`has completed \${p.course} \${grade(p.percent)}\`.trim()}</p><small>\${code(p)}</small></section>\`,
  )
  .join('');

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'certificate';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"certificate\\", true]"]);` } },
    { h: { en: 'School timetable', hi: 'School ka timetable' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** \`table(lessons)\`: texts such as \`Mon 2 English\` become an object \`{ 1: { Mon: 'Maths', … }, 2: … }\` (first key: the hour). \`free(plan, day)\`: the hours of this day without a lesson **before** the last one.`, hi: `**Step 1.** \`table(lessons)\`: \`Mon 2 English\` jaise texts se object \`{ 1: { Mon: 'Maths', … }, 2: … }\` (pehli key: ghanta). \`free(plan, day)\`: us din aakhri lesson se **pehle** ke khaali ghante.` }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  table { table-layout: fixed; font-size: 12.5px; } td, th { padding: 7px 2px !important; border: 1px solid #b9c2cf; text-align: center !important; } th:first-child { width: 26px; } td[rowspan] { background: #e7effb; }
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
const LESSONS = [
  'Mon 1 Maths',
  'Mon 2 English',
  'Tue 1 Physics',
  'Tue 2 Physics',
  'Wed 1 Maths',
  'Wed 3 Sport',
  'Thu 2 English',
  'Fri 1 Art',
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const LESSONS = [
  'Mon 1 Maths',
  'Mon 2 English',
  'Tue 1 Physics',
  'Tue 2 Physics',
  'Wed 1 Maths',
  'Wed 3 Sport',
  'Thu 2 English',
  'Fri 1 Art',
];

function table(lessons) {
  const plan = {};
  for (const l of lessons) {
    const [day, hour, ...name] = l.split(' ');
    (plan[hour] ??= {})[day] = name.join(' ');
  }
  return plan;
}
function free(plan, day) {
  const hours = Object.keys(plan).map(Number);
  const last = Math.max(0, ...hours.filter((h) => plan[h][day]));
  return hours.filter((h) => h < last && !plan[h][day]);
}`, test: `return jsx({"do":[["x","table(LESSONS)"],["x","['Mon', 'Wed', 'Thu', 'Sat'].map((d) => free(table(LESSONS), d))"]]},[["{ 1: { Mon: \\"Maths\\", Tue: \\"Physics\\", Wed: \\"Maths\\", Fri: \\"Art\\" }, 2: { Mon: \\"English\\", Tue: \\"Physics\\", Thu: \\"English\\" }, 3: { Wed: \\"Sport\\" } }","{ 1: { Fri: \\"Art\\", Mon: \\"Maths\\", Tue: \\"Physics\\", Wed: \\"Maths\\" }, 2: { Mon: \\"English\\", Thu: \\"English\\", Tue: \\"Physics\\" }, 3: { Wed: \\"Sport\\" } }"],"[[], [2], [1], []]"]);` } },
    { exercise: { task: { en: '**Step 2.** A `<table>`: head row (empty, `Mon` … `Fri`), a row per hour (`<th>1</th>` and five `<td>`); equal lessons one below the other are joined with `rowspan` (Physics on Tuesday), free hours show `–`.', hi: '**Step 2.** `<table>`: head row (khaali, `Mon` … `Fri`), har ghante ki row (`<th>1</th>` aur paanch `<td>`); upar-neeche same lessons `rowspan` se jude (Tuesday ka Physics), khaali ghante `–`.' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  table { table-layout: fixed; font-size: 12.5px; } td, th { padding: 7px 2px !important; border: 1px solid #b9c2cf; text-align: center !important; } th:first-child { width: 26px; } td[rowspan] { background: #e7effb; }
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
const LESSONS = [
  'Mon 1 Maths',
  'Mon 2 English',
  'Tue 1 Physics',
  'Tue 2 Physics',
  'Wed 1 Maths',
  'Wed 3 Sport',
  'Thu 2 English',
  'Fri 1 Art',
];

function table(lessons) {
  const plan = {};
  for (const l of lessons) {
    const [day, hour, ...name] = l.split(' ');
    (plan[hour] ??= {})[day] = name.join(' ');
  }
  return plan;
}
function free(plan, day) {
  const hours = Object.keys(plan).map(Number);
  const last = Math.max(0, ...hours.filter((h) => plan[h][day]));
  return hours.filter((h) => h < last && !plan[h][day]);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const LESSONS = [
  'Mon 1 Maths',
  'Mon 2 English',
  'Tue 1 Physics',
  'Tue 2 Physics',
  'Wed 1 Maths',
  'Wed 3 Sport',
  'Thu 2 English',
  'Fri 1 Art',
];

function table(lessons) {
  const plan = {};
  for (const l of lessons) {
    const [day, hour, ...name] = l.split(' ');
    (plan[hour] ??= {})[day] = name.join(' ');
  }
  return plan;
}
function free(plan, day) {
  const hours = Object.keys(plan).map(Number);
  const last = Math.max(0, ...hours.filter((h) => plan[h][day]));
  return hours.filter((h) => h < last && !plan[h][day]);
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const plan = table(LESSONS);
const cell = (h, day) => {
  const name = plan[h][day];
  if (!name) return '<td>–</td>';
  if (plan[h - 1]?.[day] === name) return '';
  let n = 1;
  while (plan[h + n]?.[day] === name) n++;
  return \`<td\${n > 1 ? \` rowspan="\${n}"\` : ''}>\${name}</td>\`;
};
$('#doc').innerHTML =
  \`<h1>Timetable</h1><table><tr><th></th>\${DAYS.map((d) => \`<th>\${d}</th>\`).join('')}</tr>\${Object.keys(
    plan,
  )
    .map(
      (h) =>
        \`<tr><th>\${h}</th>\${DAYS.map((d) => cell(Number(h), d)).join('')}</tr>\`,
    )
    .join('')}</table>\`;`, test: `return jsx({"do":[["x","[see('tr:nth-child(2) td'), document.querySelector('[rowspan]').textContent, document.querySelectorAll('td').length]"]]},["[[\\"Maths\\", \\"Physics\\", \\"Maths\\", \\"–\\", \\"Art\\"], \\"Physics\\", 14]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#save`: it saves the finished sheet as a file `school-timetable.html`: a complete page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>School timetable</title>`, the content of `#doc`) in a `Blob`, a link with `download`, a click, and the address is given back.', hi: '**Step 3.** Button `#save`: taiyaar sheet file `school-timetable.html` mein: poora page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>School timetable</title>`, `#doc` ka content) `Blob` mein, `download` wala link, click, aur address wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #6d7f91; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  table { table-layout: fixed; font-size: 12.5px; } td, th { padding: 7px 2px !important; border: 1px solid #b9c2cf; text-align: center !important; } th:first-child { width: 26px; } td[rowspan] { background: #e7effb; }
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
const LESSONS = [
  'Mon 1 Maths',
  'Mon 2 English',
  'Tue 1 Physics',
  'Tue 2 Physics',
  'Wed 1 Maths',
  'Wed 3 Sport',
  'Thu 2 English',
  'Fri 1 Art',
];

function table(lessons) {
  const plan = {};
  for (const l of lessons) {
    const [day, hour, ...name] = l.split(' ');
    (plan[hour] ??= {})[day] = name.join(' ');
  }
  return plan;
}
function free(plan, day) {
  const hours = Object.keys(plan).map(Number);
  const last = Math.max(0, ...hours.filter((h) => plan[h][day]));
  return hours.filter((h) => h < last && !plan[h][day]);
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const plan = table(LESSONS);
const cell = (h, day) => {
  const name = plan[h][day];
  if (!name) return '<td>–</td>';
  if (plan[h - 1]?.[day] === name) return '';
  let n = 1;
  while (plan[h + n]?.[day] === name) n++;
  return \`<td\${n > 1 ? \` rowspan="\${n}"\` : ''}>\${name}</td>\`;
};
$('#doc').innerHTML =
  \`<h1>Timetable</h1><table><tr><th></th>\${DAYS.map((d) => \`<th>\${d}</th>\`).join('')}</tr>\${Object.keys(
    plan,
  )
    .map(
      (h) =>
        \`<tr><th>\${h}</th>\${DAYS.map((d) => cell(Number(h), d)).join('')}</tr>\`,
    )
    .join('')}</table>\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const LESSONS = [
  'Mon 1 Maths',
  'Mon 2 English',
  'Tue 1 Physics',
  'Tue 2 Physics',
  'Wed 1 Maths',
  'Wed 3 Sport',
  'Thu 2 English',
  'Fri 1 Art',
];

function table(lessons) {
  const plan = {};
  for (const l of lessons) {
    const [day, hour, ...name] = l.split(' ');
    (plan[hour] ??= {})[day] = name.join(' ');
  }
  return plan;
}
function free(plan, day) {
  const hours = Object.keys(plan).map(Number);
  const last = Math.max(0, ...hours.filter((h) => plan[h][day]));
  return hours.filter((h) => h < last && !plan[h][day]);
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const plan = table(LESSONS);
const cell = (h, day) => {
  const name = plan[h][day];
  if (!name) return '<td>–</td>';
  if (plan[h - 1]?.[day] === name) return '';
  let n = 1;
  while (plan[h + n]?.[day] === name) n++;
  return \`<td\${n > 1 ? \` rowspan="\${n}"\` : ''}>\${name}</td>\`;
};
$('#doc').innerHTML =
  \`<h1>Timetable</h1><table><tr><th></th>\${DAYS.map((d) => \`<th>\${d}</th>\`).join('')}</tr>\${Object.keys(
    plan,
  )
    .map(
      (h) =>
        \`<tr><th>\${h}</th>\${DAYS.map((d) => cell(Number(h), d)).join('')}</tr>\`,
    )
    .join('')}</table>\`;

function page() {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8"><title>School timetable</title></head><body>\${$('#doc').innerHTML}</body></html>\`;
}
$('#save').addEventListener('click', () => {
  const url = URL.createObjectURL(
    new Blob([page()], { type: 'text/html' }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: 'school-timetable.html',
  });
  link.click();
  URL.revokeObjectURL(url);
});`, test: `return jsx({"do":[["x","[page().startsWith('<!DOCTYPE html>'), page().includes('charset=\\"utf-8\\"'), new DOMParser().parseFromString(page(), 'text/html').title]"],["x","(() => { const names = []; const old = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { names.push(this.download, this.href.slice(0, 5)); }; document.querySelector('#save').click(); HTMLAnchorElement.prototype.click = old; return names; })()"]]},["[true, true, \\"School timetable\\"]","[\\"school-timetable.html\\", \\"blob:\\"]"]);` } },
    { h: { en: 'Boarding pass', hi: 'Boarding pass' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** `bars(text)`: a small bar code: the binary form (8 digits) of each character code, all in a row; give the list of `[x, width]` of the black bars (each `1` is 2 px wide, neighbouring ones joined). `gate(time)`: boarding begins 45 minutes earlier: `05:30`.', hi: '**Step 1.** `bars(text)`: chhota bar code: har character code binary (8 digits), sab line mein; kaali bars ki list `[x, width]` (har `1` 2 px chauda, padosi jude). `gate(time)`: boarding 45 minute pehle: `05:30`.' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .pass { padding: 20px; border-radius: 18px; background: #eaf2ff; } .pass h1 { margin: 0; font-size: 34px; letter-spacing: 2px; } dl { display: flex; justify-content: space-between; } dt { color: #5b6d8c; font-size: 13px; } dd { margin: 0; font-size: 21px; font-weight: 700; } svg { width: 100%; height: 56px; }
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
const PASS = {
  name: 'Mia Sharma',
  from: 'PNQ',
  to: 'DEL',
  flight: '6E 512',
  seat: '14C',
  time: '06:15',
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PASS = {
  name: 'Mia Sharma',
  from: 'PNQ',
  to: 'DEL',
  flight: '6E 512',
  seat: '14C',
  time: '06:15',
};

function bars(text) {
  const bits = [...text]
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join('');
  return [...bits.matchAll(/1+/g)].map((m) => [
    m.index * 2,
    m[0].length * 2,
  ]);
}
function gate(time) {
  const m =
    (Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) + 1440 - 45) %
    1440;
  return \`\${String(Math.floor(m / 60)).padStart(2, '0')}:\${String(m % 60).padStart(2, '0')}\`;
}`, test: `return jsx({"do":[["x","[bars('A'), gate('06:15'), gate('00:10')]"]]},["[[[2, 2], [14, 2]], \\"05:30\\", \\"23:25\\"]"]);` } },
    { exercise: { task: { en: `**Step 2.** \`#doc\`: \`<div class="pass"><h1>PNQ ✈ DEL</h1><p>Mia Sharma</p><dl>\` with \`Flight\`, \`Seat\`, \`Boarding\` (\`<dt>\`/\`<dd>\`), and an \`<svg viewBox="0 0 W 40">\` with a \`<rect>\` (height 40) per bar of \`bars('14C' + '512')\`; W = 16 × number of letters.`, hi: `**Step 2.** \`#doc\`: \`<div class="pass"><h1>PNQ ✈ DEL</h1><p>Mia Sharma</p><dl>\` mein \`Flight\`, \`Seat\`, \`Boarding\` (\`<dt>\`/\`<dd>\`), aur \`<svg viewBox="0 0 W 40">\` mein \`bars('14C' + '512')\` ki har bar ka \`<rect>\` (height 40); W = 16 × letters ki ginti.` }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .pass { padding: 20px; border-radius: 18px; background: #eaf2ff; } .pass h1 { margin: 0; font-size: 34px; letter-spacing: 2px; } dl { display: flex; justify-content: space-between; } dt { color: #5b6d8c; font-size: 13px; } dd { margin: 0; font-size: 21px; font-weight: 700; } svg { width: 100%; height: 56px; }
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
const PASS = {
  name: 'Mia Sharma',
  from: 'PNQ',
  to: 'DEL',
  flight: '6E 512',
  seat: '14C',
  time: '06:15',
};

function bars(text) {
  const bits = [...text]
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join('');
  return [...bits.matchAll(/1+/g)].map((m) => [
    m.index * 2,
    m[0].length * 2,
  ]);
}
function gate(time) {
  const m =
    (Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) + 1440 - 45) %
    1440;
  return \`\${String(Math.floor(m / 60)).padStart(2, '0')}:\${String(m % 60).padStart(2, '0')}\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PASS = {
  name: 'Mia Sharma',
  from: 'PNQ',
  to: 'DEL',
  flight: '6E 512',
  seat: '14C',
  time: '06:15',
};

function bars(text) {
  const bits = [...text]
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join('');
  return [...bits.matchAll(/1+/g)].map((m) => [
    m.index * 2,
    m[0].length * 2,
  ]);
}
function gate(time) {
  const m =
    (Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) + 1440 - 45) %
    1440;
  return \`\${String(Math.floor(m / 60)).padStart(2, '0')}:\${String(m % 60).padStart(2, '0')}\`;
}

const key = PASS.seat + PASS.flight.split(' ')[1];
const facts = {
  Flight: PASS.flight,
  Seat: PASS.seat,
  Boarding: gate(PASS.time),
};
$('#doc').innerHTML =
  \`<div class="pass"><h1>\${PASS.from} ✈ \${PASS.to}</h1><p>\${PASS.name}</p><dl>\${Object.entries(
    facts,
  )
    .map(([k, v]) => \`<div><dt>\${k}</dt><dd>\${v}</dd></div>\`)
    .join(
      '',
    )}</dl><svg viewBox="0 0 \${16 * key.length} 40" preserveAspectRatio="none">\${bars(
    key,
  )
    .map(([x, w]) => \`<rect x="\${x}" width="\${w}" height="40"/>\`)
    .join('')}</svg></div>\`;`, test: `return jsx({"do":[["x","[see('h1'), see('dd'), document.querySelector('svg').getAttribute('viewBox'), document.querySelectorAll('rect').length]"]]},["[\\"PNQ ✈ DEL\\", [\\"6E 512\\", \\"14C\\", \\"05:30\\"], \\"0 0 96 40\\", 13]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `boarding-pass` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `boarding-pass` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #8f9aa8; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .pass { padding: 20px; border-radius: 18px; background: #eaf2ff; } .pass h1 { margin: 0; font-size: 34px; letter-spacing: 2px; } dl { display: flex; justify-content: space-between; } dt { color: #5b6d8c; font-size: 13px; } dd { margin: 0; font-size: 21px; font-weight: 700; } svg { width: 100%; height: 56px; }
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
const PASS = {
  name: 'Mia Sharma',
  from: 'PNQ',
  to: 'DEL',
  flight: '6E 512',
  seat: '14C',
  time: '06:15',
};

function bars(text) {
  const bits = [...text]
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join('');
  return [...bits.matchAll(/1+/g)].map((m) => [
    m.index * 2,
    m[0].length * 2,
  ]);
}
function gate(time) {
  const m =
    (Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) + 1440 - 45) %
    1440;
  return \`\${String(Math.floor(m / 60)).padStart(2, '0')}:\${String(m % 60).padStart(2, '0')}\`;
}

const key = PASS.seat + PASS.flight.split(' ')[1];
const facts = {
  Flight: PASS.flight,
  Seat: PASS.seat,
  Boarding: gate(PASS.time),
};
$('#doc').innerHTML =
  \`<div class="pass"><h1>\${PASS.from} ✈ \${PASS.to}</h1><p>\${PASS.name}</p><dl>\${Object.entries(
    facts,
  )
    .map(([k, v]) => \`<div><dt>\${k}</dt><dd>\${v}</dd></div>\`)
    .join(
      '',
    )}</dl><svg viewBox="0 0 \${16 * key.length} 40" preserveAspectRatio="none">\${bars(
    key,
  )
    .map(([x, w]) => \`<rect x="\${x}" width="\${w}" height="40"/>\`)
    .join('')}</svg></div>\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PASS = {
  name: 'Mia Sharma',
  from: 'PNQ',
  to: 'DEL',
  flight: '6E 512',
  seat: '14C',
  time: '06:15',
};

function bars(text) {
  const bits = [...text]
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join('');
  return [...bits.matchAll(/1+/g)].map((m) => [
    m.index * 2,
    m[0].length * 2,
  ]);
}
function gate(time) {
  const m =
    (Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) + 1440 - 45) %
    1440;
  return \`\${String(Math.floor(m / 60)).padStart(2, '0')}:\${String(m % 60).padStart(2, '0')}\`;
}

const key = PASS.seat + PASS.flight.split(' ')[1];
const facts = {
  Flight: PASS.flight,
  Seat: PASS.seat,
  Boarding: gate(PASS.time),
};
$('#doc').innerHTML =
  \`<div class="pass"><h1>\${PASS.from} ✈ \${PASS.to}</h1><p>\${PASS.name}</p><dl>\${Object.entries(
    facts,
  )
    .map(([k, v]) => \`<div><dt>\${k}</dt><dd>\${v}</dd></div>\`)
    .join(
      '',
    )}</dl><svg viewBox="0 0 \${16 * key.length} 40" preserveAspectRatio="none">\${bars(
    key,
  )
    .map(([x, w]) => \`<rect x="\${x}" width="\${w}" height="40"/>\`)
    .join('')}</svg></div>\`;

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'boarding-pass';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"boarding-pass\\", true]"]);` } },
    { h: { en: 'Price labels', hi: 'Price labels' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** `base([name, price, size, unit])`: the price per kg or litre as shops must show it: `₹200.00 / kg` (`g` → kg, `ml` → l). `sheets(list, n)`: cut a list into pages of `n`.', hi: '**Step 1.** `base([name, price, size, unit])`: per kg ya litre price jaisi dukaan ko dikhani hoti hai: `₹200.00 / kg` (`g` → kg, `ml` → l). `sheets(list, n)`: list ko `n` ke pages mein kaato.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .page { display: grid; grid-template-columns: 1fr 1fr; gap: 0; margin-bottom: 18px; break-after: page; } .label { display: grid; padding: 12px; border: 1px dashed #9aa5b1; } .label strong { font-size: 30px; color: #b42318; }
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
const GOODS = [
  ['Tea', 20, 100, 'g'],
  ['Rice', 65, 1, 'kg'],
  ['Juice', 45, 250, 'ml'],
  ['Oil', 180, 1, 'l'],
];
const COPIES = 3;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const GOODS = [
  ['Tea', 20, 100, 'g'],
  ['Rice', 65, 1, 'kg'],
  ['Juice', 45, 250, 'ml'],
  ['Oil', 180, 1, 'l'],
];
const COPIES = 3;

function base([, price, size, unit]) {
  const small = unit === 'g' || unit === 'ml';
  const each = small ? (price / size) * 1000 : price / size;
  return \`₹\${each.toFixed(2)} / \${unit === 'g' ? 'kg' : unit === 'ml' ? 'l' : unit}\`;
}
function sheets(list, n) {
  const out = [];
  for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
  return out;
}`, test: 'return jsx({"do":[["x","[GOODS.map(base), sheets([1, 2, 3, 4, 5], 2)]"]]},["[[\\"₹200.00 / kg\\", \\"₹65.00 / kg\\", \\"₹180.00 / l\\", \\"₹180.00 / l\\"], [[1, 2], [3, 4], [5]]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Each product `COPIES` times, 8 labels per page: `<section class="page">` with `<div class="label"><b>Tea</b><strong>₹20</strong><small>100 g, ₹200.00 / kg</small></div>`.', hi: '**Step 2.** Har product `COPIES` baar, page par 8 labels: `<section class="page">` mein `<div class="label"><b>Tea</b><strong>₹20</strong><small>100 g, ₹200.00 / kg</small></div>`.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .page { display: grid; grid-template-columns: 1fr 1fr; gap: 0; margin-bottom: 18px; break-after: page; } .label { display: grid; padding: 12px; border: 1px dashed #9aa5b1; } .label strong { font-size: 30px; color: #b42318; }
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
const GOODS = [
  ['Tea', 20, 100, 'g'],
  ['Rice', 65, 1, 'kg'],
  ['Juice', 45, 250, 'ml'],
  ['Oil', 180, 1, 'l'],
];
const COPIES = 3;

function base([, price, size, unit]) {
  const small = unit === 'g' || unit === 'ml';
  const each = small ? (price / size) * 1000 : price / size;
  return \`₹\${each.toFixed(2)} / \${unit === 'g' ? 'kg' : unit === 'ml' ? 'l' : unit}\`;
}
function sheets(list, n) {
  const out = [];
  for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
  return out;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const GOODS = [
  ['Tea', 20, 100, 'g'],
  ['Rice', 65, 1, 'kg'],
  ['Juice', 45, 250, 'ml'],
  ['Oil', 180, 1, 'l'],
];
const COPIES = 3;

function base([, price, size, unit]) {
  const small = unit === 'g' || unit === 'ml';
  const each = small ? (price / size) * 1000 : price / size;
  return \`₹\${each.toFixed(2)} / \${unit === 'g' ? 'kg' : unit === 'ml' ? 'l' : unit}\`;
}
function sheets(list, n) {
  const out = [];
  for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
  return out;
}

const all = GOODS.flatMap((g) => Array(COPIES).fill(g));
$('#doc').innerHTML = sheets(all, 8)
  .map(
    (page) =>
      \`<section class="page">\${page.map((g) => \`<div class="label"><b>\${g[0]}</b><strong>₹\${g[1]}</strong><small>\${g[2]} \${g[3]}, \${base(g)}</small></div>\`).join('')}</section>\`,
  )
  .join('');`, test: `return jsx({"do":[["x","[document.querySelectorAll('.page').length, document.querySelectorAll('.page:first-child .label').length, see('.label:nth-child(4)').length ?? 0, see('.page:nth-child(2) small')]"]]},["[2, 8, 2, [\\"250 ml, ₹180.00 / l\\", \\"1 l, ₹180.00 / l\\", \\"1 l, ₹180.00 / l\\", \\"1 l, ₹180.00 / l\\"]]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#save`: it saves the finished sheet as a file `price-labels.html`: a complete page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Price labels</title>`, the content of `#doc`) in a `Blob`, a link with `download`, a click, and the address is given back.', hi: '**Step 3.** Button `#save`: taiyaar sheet file `price-labels.html` mein: poora page (`<!DOCTYPE html>`, `<meta charset="utf-8">`, `<title>Price labels</title>`, `#doc` ka content) `Blob` mein, `download` wala link, click, aur address wapas.' }, html: `<style data-cs>
@layer base {
  html { background: #7f8c7a; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .page { display: grid; grid-template-columns: 1fr 1fr; gap: 0; margin-bottom: 18px; break-after: page; } .label { display: grid; padding: 12px; border: 1px dashed #9aa5b1; } .label strong { font-size: 30px; color: #b42318; }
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
const GOODS = [
  ['Tea', 20, 100, 'g'],
  ['Rice', 65, 1, 'kg'],
  ['Juice', 45, 250, 'ml'],
  ['Oil', 180, 1, 'l'],
];
const COPIES = 3;

function base([, price, size, unit]) {
  const small = unit === 'g' || unit === 'ml';
  const each = small ? (price / size) * 1000 : price / size;
  return \`₹\${each.toFixed(2)} / \${unit === 'g' ? 'kg' : unit === 'ml' ? 'l' : unit}\`;
}
function sheets(list, n) {
  const out = [];
  for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
  return out;
}

const all = GOODS.flatMap((g) => Array(COPIES).fill(g));
$('#doc').innerHTML = sheets(all, 8)
  .map(
    (page) =>
      \`<section class="page">\${page.map((g) => \`<div class="label"><b>\${g[0]}</b><strong>₹\${g[1]}</strong><small>\${g[2]} \${g[3]}, \${base(g)}</small></div>\`).join('')}</section>\`,
  )
  .join('');

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const GOODS = [
  ['Tea', 20, 100, 'g'],
  ['Rice', 65, 1, 'kg'],
  ['Juice', 45, 250, 'ml'],
  ['Oil', 180, 1, 'l'],
];
const COPIES = 3;

function base([, price, size, unit]) {
  const small = unit === 'g' || unit === 'ml';
  const each = small ? (price / size) * 1000 : price / size;
  return \`₹\${each.toFixed(2)} / \${unit === 'g' ? 'kg' : unit === 'ml' ? 'l' : unit}\`;
}
function sheets(list, n) {
  const out = [];
  for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
  return out;
}

const all = GOODS.flatMap((g) => Array(COPIES).fill(g));
$('#doc').innerHTML = sheets(all, 8)
  .map(
    (page) =>
      \`<section class="page">\${page.map((g) => \`<div class="label"><b>\${g[0]}</b><strong>₹\${g[1]}</strong><small>\${g[2]} \${g[3]}, \${base(g)}</small></div>\`).join('')}</section>\`,
  )
  .join('');

function page() {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Price labels</title></head><body>\${$('#doc').innerHTML}</body></html>\`;
}
$('#save').addEventListener('click', () => {
  const url = URL.createObjectURL(
    new Blob([page()], { type: 'text/html' }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: 'price-labels.html',
  });
  link.click();
  URL.revokeObjectURL(url);
});`, test: `return jsx({"do":[["x","[page().startsWith('<!DOCTYPE html>'), page().includes('charset=\\"utf-8\\"'), new DOMParser().parseFromString(page(), 'text/html').title]"],["x","(() => { const names = []; const old = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { names.push(this.download, this.href.slice(0, 5)); }; document.querySelector('#save').click(); HTMLAnchorElement.prototype.click = old; return names; })()"]]},["[true, true, \\"Price labels\\"]","[\\"price-labels.html\\", \\"blob:\\"]"]);` } },
    { h: { en: 'Year calendar', hi: 'Saal ka calendar' } },
    { result: 20 },
    { exercise: { task: { en: '**Step 1.** `month(year, m)` (m from 1): the weeks as lists of 7 (Monday first), `0` for empty places. `week(date)`: the ISO week number of a date text: the week that contains its Thursday.', hi: '**Step 1.** `month(year, m)` (m 1 se): hafte 7 ki lists (Monday pehle), khaali jagah `0`. `week(date)`: date text ka ISO week number: wo hafta jisme uska Thursday hai.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .year { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 14px; align-items: start; } .year td { padding: 2px !important; border: 0 !important; text-align: center; font-size: 12px; } caption { font-weight: 700; } .sun { color: #b42318; } .free { background: #b42318; color: white; border-radius: 50%; }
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
const YEAR = 2027;
const HOLIDAYS = {
  '01-26': 'Republic Day',
  '08-15': 'Independence Day',
  '10-02': 'Gandhi Jayanti',
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const YEAR = 2027;
const HOLIDAYS = {
  '01-26': 'Republic Day',
  '08-15': 'Independence Day',
  '10-02': 'Gandhi Jayanti',
};

function month(year, m) {
  const lead = (new Date(Date.UTC(year, m - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, m, 0)).getUTCDate();
  const all = [
    ...Array(lead).fill(0),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (all.length % 7) all.push(0);
  return Array.from({ length: all.length / 7 }, (_, i) =>
    all.slice(i * 7, i * 7 + 7),
  );
}
function week(date) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const first = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - first) / 86400000 + 1) / 7);
}`, test: `return jsx({"do":[["x","[month(2027, 2), month(2026, 3)[0], month(2026, 3).length]"],["x","['2027-01-01', '2027-01-04', '2026-12-31', '2024-12-30'].map(week)"]]},["[[[1, 2, 3, 4, 5, 6, 7], [8, 9, 10, 11, 12, 13, 14], [15, 16, 17, 18, 19, 20, 21], [22, 23, 24, 25, 26, 27, 28]], [0, 0, 0, 0, 0, 0, 1], 6]","[53, 1, 53, 1]"]);` } },
    { exercise: { task: { en: '**Step 2.** All 12 months in `<div class="year">`: `<table><caption>January</caption>` + a row per week; holidays are `<td class="free" title="Republic Day">26</td>`, Sundays have the class `sun`; empty places are empty cells.', hi: '**Step 2.** Saare 12 mahine `<div class="year">` mein: `<table><caption>January</caption>` + har hafte ki row; holidays `<td class="free" title="Republic Day">26</td>`, Sundays class `sun`; khaali jagah khaali cells.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .year { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 14px; align-items: start; } .year td { padding: 2px !important; border: 0 !important; text-align: center; font-size: 12px; } caption { font-weight: 700; } .sun { color: #b42318; } .free { background: #b42318; color: white; border-radius: 50%; }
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
const YEAR = 2027;
const HOLIDAYS = {
  '01-26': 'Republic Day',
  '08-15': 'Independence Day',
  '10-02': 'Gandhi Jayanti',
};

function month(year, m) {
  const lead = (new Date(Date.UTC(year, m - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, m, 0)).getUTCDate();
  const all = [
    ...Array(lead).fill(0),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (all.length % 7) all.push(0);
  return Array.from({ length: all.length / 7 }, (_, i) =>
    all.slice(i * 7, i * 7 + 7),
  );
}
function week(date) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const first = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - first) / 86400000 + 1) / 7);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const YEAR = 2027;
const HOLIDAYS = {
  '01-26': 'Republic Day',
  '08-15': 'Independence Day',
  '10-02': 'Gandhi Jayanti',
};

function month(year, m) {
  const lead = (new Date(Date.UTC(year, m - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, m, 0)).getUTCDate();
  const all = [
    ...Array(lead).fill(0),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (all.length % 7) all.push(0);
  return Array.from({ length: all.length / 7 }, (_, i) =>
    all.slice(i * 7, i * 7 + 7),
  );
}
function week(date) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const first = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - first) / 86400000 + 1) / 7);
}

const two = (n) => String(n).padStart(2, '0');
const names = Array.from({ length: 12 }, (_, i) =>
  new Date(2000, i, 1).toLocaleString('en', { month: 'long' }),
);
const day = (m) => (d, i) => {
  const free = HOLIDAYS[\`\${two(m)}-\${two(d)}\`];
  return \`<td\${free ? \` class="free" title="\${free}"\` : i === 6 ? ' class="sun"' : ''}>\${d || ''}</td>\`;
};
$('#doc').innerHTML = \`<h1>\${YEAR}</h1><div class="year">\${names
  .map(
    (n, i) =>
      \`<table><caption>\${n}</caption>\${month(YEAR, i + 1)
        .map((w) => \`<tr>\${w.map(day(i + 1)).join('')}</tr>\`)
        .join('')}</table>\`,
  )
  .join('')}</div>\`;`, test: `return jsx({"do":[["x","[document.querySelectorAll('table').length, see('.free'), see('caption').at(-1), document.querySelector('table').rows.length]"]]},["[12, [\\"26\\", \\"15\\", \\"2\\"], \\"December\\", 5]"]);` } },
    { exercise: { task: { en: '**Step 3.** The button `#print`: it calls `print()`; so that the PDF gets a good file name, `document.title` is `year-calendar` during printing (event `beforeprint`) and the old title afterwards (`afterprint`). In the dialog of the browser "Save as PDF" makes the file.', hi: '**Step 3.** Button `#print`: `print()` bulaye; PDF ka achha naam ho isliye print ke waqt `document.title` `year-calendar` (event `beforeprint`), baad mein purana title (`afterprint`). Browser ke dialog mein "Save as PDF" file banata hai.' }, html: `<style data-cs>
@layer base {
  html { background: #9a8f84; }
  body { margin: 0; padding: 16px; font: 15px/1.45 system-ui, sans-serif; color: #1b2430; }
  #doc { max-width: 560px; min-height: 200px; margin: auto; padding: 24px; background: white; box-shadow: 0 6px 26px #0004; }
  #doc h1 { margin: 0 0 8px; font-size: 25px; }
  table { width: 100%; border-collapse: collapse; }
  td, th { padding: 7px 6px; border-bottom: 1px solid #dbe1e8; text-align: left; }
  td:last-child:not(:first-child) { text-align: right; }
  .year { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 14px; align-items: start; } .year td { padding: 2px !important; border: 0 !important; text-align: center; font-size: 12px; } caption { font-weight: 700; } .sun { color: #b42318; } .free { background: #b42318; color: white; border-radius: 50%; }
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
const YEAR = 2027;
const HOLIDAYS = {
  '01-26': 'Republic Day',
  '08-15': 'Independence Day',
  '10-02': 'Gandhi Jayanti',
};

function month(year, m) {
  const lead = (new Date(Date.UTC(year, m - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, m, 0)).getUTCDate();
  const all = [
    ...Array(lead).fill(0),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (all.length % 7) all.push(0);
  return Array.from({ length: all.length / 7 }, (_, i) =>
    all.slice(i * 7, i * 7 + 7),
  );
}
function week(date) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const first = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - first) / 86400000 + 1) / 7);
}

const two = (n) => String(n).padStart(2, '0');
const names = Array.from({ length: 12 }, (_, i) =>
  new Date(2000, i, 1).toLocaleString('en', { month: 'long' }),
);
const day = (m) => (d, i) => {
  const free = HOLIDAYS[\`\${two(m)}-\${two(d)}\`];
  return \`<td\${free ? \` class="free" title="\${free}"\` : i === 6 ? ' class="sun"' : ''}>\${d || ''}</td>\`;
};
$('#doc').innerHTML = \`<h1>\${YEAR}</h1><div class="year">\${names
  .map(
    (n, i) =>
      \`<table><caption>\${n}</caption>\${month(YEAR, i + 1)
        .map((w) => \`<tr>\${w.map(day(i + 1)).join('')}</tr>\`)
        .join('')}</table>\`,
  )
  .join('')}</div>\`;

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const YEAR = 2027;
const HOLIDAYS = {
  '01-26': 'Republic Day',
  '08-15': 'Independence Day',
  '10-02': 'Gandhi Jayanti',
};

function month(year, m) {
  const lead = (new Date(Date.UTC(year, m - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, m, 0)).getUTCDate();
  const all = [
    ...Array(lead).fill(0),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (all.length % 7) all.push(0);
  return Array.from({ length: all.length / 7 }, (_, i) =>
    all.slice(i * 7, i * 7 + 7),
  );
}
function week(date) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const first = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - first) / 86400000 + 1) / 7);
}

const two = (n) => String(n).padStart(2, '0');
const names = Array.from({ length: 12 }, (_, i) =>
  new Date(2000, i, 1).toLocaleString('en', { month: 'long' }),
);
const day = (m) => (d, i) => {
  const free = HOLIDAYS[\`\${two(m)}-\${two(d)}\`];
  return \`<td\${free ? \` class="free" title="\${free}"\` : i === 6 ? ' class="sun"' : ''}>\${d || ''}</td>\`;
};
$('#doc').innerHTML = \`<h1>\${YEAR}</h1><div class="year">\${names
  .map(
    (n, i) =>
      \`<table><caption>\${n}</caption>\${month(YEAR, i + 1)
        .map((w) => \`<tr>\${w.map(day(i + 1)).join('')}</tr>\`)
        .join('')}</table>\`,
  )
  .join('')}</div>\`;

const title = document.title;
addEventListener('beforeprint', () => {
  document.title = 'year-calendar';
});
addEventListener('afterprint', () => {
  document.title = title;
});
$('#print').addEventListener('click', () => print());`, test: `return jsx({"do":[["x","(() => { let n = 0; window.print = () => { n++; dispatchEvent(new Event('beforeprint')); window.during = document.title; dispatchEvent(new Event('afterprint')); }; const before = document.title; document.querySelector('#print').click(); return [n, window.during, document.title === before]; })()"]]},["[1, \\"year-calendar\\", true]"]);` } },
  ],
};
