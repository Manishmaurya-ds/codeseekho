// Extra SQL functions added to the in-browser SQLite so learners can practise regular expressions.
// SQLite's REGEXP operator calls a function named regexp(pattern, text); the others follow MySQL 8 / PostgreSQL names.
const cache = new Map();
function rx(pattern, flags = '') {
  const key = flags + '\u0000' + pattern;
  let r = cache.get(key);
  if (!r) {
    r = new RegExp(pattern, flags);
    if (cache.size > 500) cache.clear();
    cache.set(key, r);
  }
  r.lastIndex = 0;
  return r;
}
// MySQL-style match type: 'c' = case-sensitive (default here), 'i' = case-insensitive, 'm' = multi-line.
const flagsOf = (mt) => {
  let f = '';
  for (const ch of String(mt ?? '')) {
    if (ch === 'i') f = f.replace('i', '') + 'i';
    else if (ch === 'c') f = f.replace('i', '');
    else if (ch === 'm' && !f.includes('m')) f += 'm';
  }
  return f;
};
const isNull = (...a) => a.some((x) => x === null || x === undefined);

// sql.js registers a function with as many arguments as fn.length; -1 tells SQLite "any number" (for optional flags).
const variadic = (fn) => Object.defineProperty((...a) => fn(...a), 'length', { value: -1 });

export function addSqlFunctions(db) {
  const add = (name, fn) => db.create_function(name, variadic(fn));
  db.create_function('regexp', (pattern, text) => (isNull(pattern, text) ? null : rx(pattern).test(String(text)) ? 1 : 0));
  add('regexp_like', (text, pattern, mt) => (isNull(text, pattern) ? null : rx(pattern, flagsOf(mt)).test(String(text)) ? 1 : 0));
  add('regexp_replace', (text, pattern, repl, mt) => (isNull(text, pattern, repl) ? null : String(text).replace(rx(pattern, 'g' + flagsOf(mt)), String(repl))));
  add('regexp_substr', (text, pattern, mt) => {
    if (isNull(text, pattern)) return null;
    const m = String(text).match(rx(pattern, flagsOf(mt)));
    return m ? m[0] : null;
  });
  add('regexp_instr', (text, pattern, mt) => {
    if (isNull(text, pattern)) return null;
    const m = rx(pattern, flagsOf(mt)).exec(String(text));
    return m ? m.index + 1 : 0;
  });
  add('regexp_count', (text, pattern, mt) => {
    if (isNull(text, pattern)) return null;
    return (String(text).match(rx(pattern, 'g' + flagsOf(mt))) || []).length;
  });
  return db;
}
