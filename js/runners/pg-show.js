// The answers of PostgreSQL in the form that the page shows, and the comparison of two answers.
const MAX_ROWS = 20000;
const NUMBER = new Set([20, 21, 23, 26, 700, 701, 1700]);

/** Text from PostgreSQL -> what the table of results shows. Numbers keep their digits: { n: '12.50' }. */
function cell(v, oid) {
  if (v === null) return null;
  if (oid === 16) return v === 't' ? 'true' : 'false';
  return NUMBER.has(oid) && /^-?\d+(\.\d+)?(e[+-]?\d+)?$/i.test(v) ? { n: v } : v;
}

/** An error the way psql prints it, with the place in the text. */
export function pgWords(e, sql) {
  let at = '';
  if (e.position) {
    const upTo = [...sql].slice(0, Number(e.position) - 1).join('');
    const line = upTo.split('\n').length;
    at = `\nLINE ${line}: ${sql.split('\n')[line - 1] ?? ''}\n${' '.repeat(`LINE ${line}: `.length + upTo.length - upTo.lastIndexOf('\n') - 1)}^`;
  }
  return `${e.severity}:  ${e.message}${at}${e.detail ? `\nDETAIL:  ${e.detail}` : ''}${e.hint ? `\nHINT:  ${e.hint}` : ''}`;
}

export function pgAnswer(r, sql) {
  const results = r.results.filter((x) => x.columns).map((x) => ({ columns: x.columns, values: x.rows.slice(0, MAX_ROWS).map((row) => row.map((v, i) => cell(v, x.oids[i]))) }));
  return { results, tags: r.results.map((x) => x.tag), notices: r.notices.map((n) => `${n.severity}:  ${n.message}`), error: r.error ? pgWords(r.error, sql) : null };
}
