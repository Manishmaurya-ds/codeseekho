export default {
  id: 'js-cr-clean',
  title: { en: 'Clean code: read it like a text', hi: 'Clean code: text ki tarah padho' },
  blocks: [
    { en: `Code is written once and read a hundred times.

- **Names** say what it is: \`daysUntilExam\`, not \`d\`. Functions are verbs, booleans begin with \`is\`, \`has\`, \`can\`.
- **Return early** instead of nesting five \`if\`.
- One function, one task. If you need "and" to describe it, divide it.
- **No magic numbers**: \`const MAX_TRIES = 3\`.
- More than three parameters → an object: \`createUser({ name, city, admin: true })\`
- Comments say **why**, not what.
- Let tools do the rest: **Prettier** (form), **ESLint** (mistakes), tests, TypeScript.

The exercises show working but ugly code. Your version must do the same, and the check also looks at the form.`, hi: `Code ek baar likha jaata hai, sau baar padha jaata hai.

- **Naam** batayein kya hai: \`daysUntilExam\`, \`d\` nahi. Functions verbs, booleans \`is\`, \`has\`, \`can\` se.
- **Jaldi return**, paanch nested \`if\` nahi.
- Ek function, ek kaam. Batane mein "aur" lage toh baanto.
- **Magic numbers nahi**: \`const MAX_TRIES = 3\`.
- Teen se zyada parameters → object: \`createUser({ name, city, admin: true })\`
- Comments **kyun** batate hain, kya nahi.
- Baaki tools: **Prettier** (form), **ESLint** (galtiyan), tests, TypeScript.

Exercises mein chalta hua par bura code hai. Tumhara version wahi kare, aur check form bhi dekhta hai.` },
    { exercise: { task: { en: 'Rewrite with early returns: no `else` at all.', hi: 'Early returns se likho: `else` bilkul nahi.' }, starter: `function canRent(user) {
  let result;
  if (user) {
    if (user.age >= 18) {
      if (user.license) {
        if (user.fines === 0) {
          result = 'yes';
        } else {
          result = 'pay your fines';
        }
      } else {
        result = 'license is missing';
      }
    } else {
      result = 'too young';
    }
  } else {
    result = 'please sign in';
  }
  return result;
}`, solution: `function canRent(user) {
  if (!user) return 'please sign in';
  if (user.age < 18) return 'too young';
  if (!user.license) return 'license is missing';
  if (user.fines > 0) return 'pay your fines';
  return 'yes';
}`, test: 'return jsx({"do":[["x","[null, { age: 15 }, { age: 20 }, { age: 20, license: true, fines: 5 }, { age: 20, license: true, fines: 0 }].map(canRent)"]],"src":[["!/\\\\belse\\\\b/","Return early, then you need no else","Jaldi return karo, else ki zaroorat nahi"]]},["[\\"please sign in\\", \\"too young\\", \\"license is missing\\", \\"pay your fines\\", \\"yes\\"]"]);' } },
    { exercise: { task: { en: `Replace the long \`if\` chain with an object as a table (no \`if\`, no \`switch\`). Unknown codes give \`'?'\`.`, hi: `Lambi \`if\` chain ki jagah object table (\`if\`, \`switch\` nahi). Anjaan code \`'?'\`.` }, starter: `function country(code) {
  if (code === 'IN') return 'India';
  if (code === 'JP') return 'Japan';
  if (code === 'BR') return 'Brazil';
  if (code === 'KE') return 'Kenya';
  return '?';
}`, solution: `const COUNTRIES = { IN: 'India', JP: 'Japan', BR: 'Brazil', KE: 'Kenya' };
const country = (code) => COUNTRIES[code] ?? '?';`, test: `return jsx({"do":[["x","['IN', 'JP', 'BR', 'KE', 'XX'].map((c) => country(c))"]],"src":[["!/\\\\b(if|switch)\\\\b/","Use a table instead of if and switch","if aur switch ki jagah table"]]},["[\\"India\\", \\"Japan\\", \\"Brazil\\", \\"Kenya\\", \\"?\\"]"]);` } },
    { exercise: { task: { en: 'The function does three things. Divide it: `parseLine`, `sumByName`, `report` (which uses both). `report` must give the same.', hi: 'Function teen kaam karta hai. Baanto: `parseLine`, `sumByName`, `report` (dono use kare). `report` wahi de.' }, starter: `function report(text) {
  const t = {};
  for (const l of text.split('\\n')) {
    const p = l.split(',');
    const n = p[0].trim();
    const v = Number(p[1]);
    if (!t[n]) t[n] = 0;
    t[n] = t[n] + v;
  }
  let s = '';
  for (const n in t) s = s + n + ': ' + t[n] + '\\n';
  return s.trim();
}`, solution: `function parseLine(line) {
  const [name, amount] = line.split(',');
  return { name: name.trim(), amount: Number(amount) };
}
function sumByName(entries) {
  const totals = {};
  for (const { name, amount } of entries)
    totals[name] = (totals[name] ?? 0) + amount;
  return totals;
}
function report(text) {
  const totals = sumByName(text.split('\\n').map(parseLine));
  return Object.entries(totals)
    .map(([name, sum]) => \`\${name}: \${sum}\`)
    .join('\\n');
}`, test: `return jsx({"do":[["x","report('Asha, 5\\\\nDev,3\\\\nAsha,2')"],["x","parseLine(' Tea , 40')"],["x","sumByName([{ name: 'a', amount: 1 }, { name: 'a', amount: 2 }])"]]},["\\"Asha: 7\\\\nDev: 3\\"",["{ name: \\"Tea\\", amount: 40 }","{ amount: 40, name: \\"Tea\\" }"],"{ a: 3 }"]);` } },
    { exercise: { task: { en: 'Repeated code: write **one** function `rowHtml(label, value)` and use it in `invoice`, so that `<tr>` stands in the code only once.', hi: 'Dohraya code: **ek** function `rowHtml(label, value)` likho aur `invoice` mein use karo, taaki `<tr>` code mein sirf ek baar.' }, starter: `function invoice(net, tax, total) {
  let html = '<table>';
  html += '<tr><td>Net</td><td>' + net.toFixed(2) + '</td></tr>';
  html += '<tr><td>Tax</td><td>' + tax.toFixed(2) + '</td></tr>';
  html += '<tr><td>Total</td><td>' + total.toFixed(2) + '</td></tr>';
  return html + '</table>';
}`, solution: `const rowHtml = (label, value) =>
  \`<tr><td>\${label}</td><td>\${value.toFixed(2)}</td></tr>\`;
function invoice(net, tax, total) {
  return \`<table>\${rowHtml('Net', net)}\${rowHtml('Tax', tax)}\${rowHtml('Total', total)}</table>\`;
}`, test: `return jsx({"do":[["x","invoice(100, 18, 118)"],["x","rowHtml('A', 1)"]],"src":[["!/<tr>[\\\\s\\\\S]*<tr>/","Write <tr> only once","<tr> sirf ek baar likho"]]},["\\"<table><tr><td>Net</td><td>100.00</td></tr><tr><td>Tax</td><td>18.00</td></tr><tr><td>Total</td><td>118.00</td></tr></table>\\"","\\"<tr><td>A</td><td>1.00</td></tr>\\""]);` } },
    { quiz: [{ q: { en: 'Which comment is useful?', hi: 'Kaunsa comment kaam ka?' }, options: ['`i++; // add one to i`', '`// The bank only accepts 35 signs, so we cut here`', '`// function`'], answer: 1, why: { en: 'It tells a reason that nobody can see in the code.', hi: 'Wajah batata hai jo code mein nahi dikhti.' } }] },
  ],
};
