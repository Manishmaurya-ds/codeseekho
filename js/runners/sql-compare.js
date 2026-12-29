// Compares the learner's answer with the one of the solution, for SQLite (sql.js) and PostgreSQL (pg-worker.js),
// and says in both languages what is different.
const say = (en, hi) => ({ en, hi });
const rowsWord = (n) => `${n} row${n === 1 ? '' : 's'}`;
const colsWord = (n) => `${n} column${n === 1 ? '' : 's'}`;

/** One value as text: 2.50, '2.5' and 2.5 are the same, and so are 2025 and '2025'. */
export function plain(v) {
  if (v === null || v === undefined) return null;
  const x = typeof v === 'object' && 'n' in v ? v.n : v;
  if (typeof x === 'number' || /^-?\d+\.\d+$/.test(x) || (typeof v === 'object' && !Number.isNaN(Number(x)))) return Number.isFinite(Number(x)) ? String(Math.round(Number(x) * 1e6) / 1e6) : String(x);
  return typeof x === 'object' ? JSON.stringify([...x]) : String(x);
}

/** Is the order of the rows part of the question? Only an ORDER BY outside of all brackets counts. */
export function ordered(sql) {
  let s = sql.replace(/--[^\n]*/g, ' ').replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/\$(\w*)\$[\s\S]*?\$\1\$/g, ' x ').replace(/'(?:[^']|'')*'/g, ' x ');
  for (let old = ''; old !== s;) { old = s; s = s.replace(/\([^()]*\)/g, ' x '); }
  const asks = s.split(';').filter((q) => /^\s*(select|with|values|table)\b/i.test(q) || /\breturning\b/i.test(q));
  return /\border\s+by\b/i.test(asks.at(-1) || '');
}

const shown = (v) => (v === null ? 'NULL' : v.length > 40 ? `${v.slice(0, 40)}…` : v);

/** null when the two results are the same, else what is different. */
export function resultDiff(a, b, inOrder) {
  if (!b) return null;
  if (!a) return say('Your commands give no table. End with a SELECT that shows what the task asks for.', 'Tumhare commands koi table nahi dete. Aakhir mein SELECT likho jo task ka jawab dikhaye.');
  const x = a.values.map((r) => r.map(plain));
  const y = b.values.map((r) => r.map(plain));
  const na = a.columns.length;
  const nb = b.columns.length;
  if (na !== nb) return say(`Your table has ${colsWord(na)}, the task asks for ${nb}.`, `Tumhari table mein ${colsWord(na)} hain, task ${nb} maangta hai.`);
  if (x.length !== y.length) return say(`Your table has ${rowsWord(x.length)}. ${y.length} would be right.`, `Tumhari table mein ${rowsWord(x.length)} hain. Sahi hoti ${y.length}.`);
  const kx = x.map((r) => JSON.stringify(r));
  const ky = y.map((r) => JSON.stringify(r));
  const sx = [...kx].sort();
  const sy = [...ky].sort();
  if (sx.every((r, i) => r === sy[i])) {
    if (!inOrder || kx.every((r, i) => r === ky[i])) return null;
    const i = kx.findIndex((r, k) => r !== ky[k]);
    return say(`The right rows, but in another order: look at row ${i + 1}.`, `Rows sahi hain, par order alag hai: row ${i + 1} dekho.`);
  }
  // The right columns in another order?
  const column = (rows, k) => JSON.stringify(rows.map((r) => r[k]).sort());
  const ca = Array.from({ length: na }, (_, k) => column(x, k));
  const cb = Array.from({ length: nb }, (_, k) => column(y, k));
  if (ca.some((c, k) => c !== cb[k]) && [...ca].sort().join() === [...cb].sort().join()) return say('The right columns, but in another order.', 'Columns sahi hain, par unka order alag hai.');
  const bad = ca.findIndex((c, k) => c !== cb[k]);
  if (bad < 0) return say('The values are right, but some rows put them together wrongly.', 'Values sahi hain, par kuch rows mein galat jodi hui hain.');
  const left = new Map();
  y.forEach((r) => left.set(r[bad], (left.get(r[bad]) || 0) + 1));
  const odd = x.find((r) => { const n = left.get(r[bad]) || 0; left.set(r[bad], n - 1); return n < 1; });
  const name = a.columns[bad];
  return say(`Look at the column “${name}” (number ${bad + 1})${odd ? `: ${shown(odd[bad])} is not right there` : ''}.`, `Column “${name}” (number ${bad + 1}) dekho${odd ? `: ${shown(odd[bad])} wahan sahi nahi hai` : ''}.`);
}

/** The commands gave no table: compare what is in the database now. state: { name: { columns, values } }. */
export function stateDiff(a, b) {
  for (const n of Object.keys(b)) {
    if (!a[n]) return say(`“${n}” is missing in the database.`, `Database mein “${n}” nahi hai.`);
    const [x, y] = [a[n], b[n]];
    if (JSON.stringify(x.columns) !== JSON.stringify(y.columns)) return say(`“${n}” has the columns ${x.columns.join(', ') || '(none)'}. It should have ${y.columns.join(', ')}.`, `“${n}” mein columns ${x.columns.join(', ') || '(none)'} hain. Hone chahiye ${y.columns.join(', ')}.`);
    const d = resultDiff(x, y, false);
    if (d) return say(`Look at “${n}” after your commands. ${d.en}`, `Apne commands ke baad “${n}” dekho. ${d.hi}`);
  }
  const more = Object.keys(a).find((n) => !b[n]);
  return more ? say(`“${more}” should not be there.`, `“${more}” nahi hona chahiye.`) : null;
}

/** Commands of the page that try the learner's work: a table, a trigger, a function … */
export function probeDiff(a, b, probes) {
  for (let i = 0; i < b.length; i += 1) {
    const cmd = probes[i].replace(/\s+/g, ' ').trim();
    if (!!a[i].error !== !!b[i].error) {
      return a[i].error
        ? say(`After your commands this must work, but it does not:\n${cmd}\n${a[i].error}`, `Tumhare commands ke baad yeh chalna chahiye, par nahi chalta:\n${cmd}\n${a[i].error}`)
        : say(`After your commands this must be refused, but it is accepted:\n${cmd}`, `Tumhare commands ke baad yeh mana hona chahiye, par chal jaata hai:\n${cmd}`);
    }
    if (b[i].error) continue;
    const d = resultDiff(a[i].result, b[i].result, ordered(probes[i]));
    if (d) return say(`After your commands this gives something else than it should:\n${cmd}\n${d.en}`, `Tumhare commands ke baad iska jawab alag aata hai:\n${cmd}\n${d.hi}`);
  }
  return null;
}
