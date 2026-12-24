// Endless loops are a normal beginner mistake. In JavaScript they would freeze the whole page, so every
// `while`, `do … while` and `for (;;)` gets a tiny check that stops the loop after a few seconds.
const WORD = /[\w$]/;
const BEFORE_REGEX = /(?:^|[(,=:[!&|?{};+\-*%~^<>]|\b(?:return|typeof|case|in|of|delete|void|throw|new|else|do|await|yield))$/;

/** Position just after the string, template, comment or regex that starts at i (or i when none starts there). */
function skip(s, i, before) {
  const two = s.slice(i, i + 2);
  if (two === '//') { const e = s.indexOf('\n', i); return e < 0 ? s.length : e; }
  if (two === '/*') { const e = s.indexOf('*/', i + 2); return e < 0 ? s.length : e + 2; }
  const q = s[i];
  if (q === "'" || q === '"' || q === '`') {
    let j = i + 1;
    while (j < s.length && s[j] !== q) {
      if (s[j] === '\\') j += 2;
      else if (q === '`' && s.startsWith('${', j)) j = closing(s, j + 1) + 1;
      else j += 1;
    }
    return j + 1;
  }
  if (q === '/' && BEFORE_REGEX.test(before.trimEnd().slice(-12))) {
    let set = false;
    for (let j = i + 1; j < s.length && s[j] !== '\n'; j++) {
      if (s[j] === '\\') j += 1;
      else if (s[j] === '[') set = true;
      else if (s[j] === ']') set = false;
      else if (s[j] === '/' && !set) return j + 1;
    }
  }
  return i;
}

/** Position of the bracket that closes the one at i. */
function closing(s, i) {
  let depth = 0;
  for (let j = i; j < s.length;) {
    const k = skip(s, j, s.slice(Math.max(0, j - 12), j));
    if (k > j) { j = k; continue; }
    if ('([{'.includes(s[j])) depth += 1;
    else if (')]}'.includes(s[j])) { depth -= 1; if (!depth) return j; }
    j += 1;
  }
  return s.length;
}

/** The first `;` directly inside the brackets that open at i, or -1. */
function firstSemicolon(s, i, end) {
  for (let j = i + 1; j < end;) {
    const k = skip(s, j, s.slice(Math.max(0, j - 12), j));
    if (k > j) { j = k; continue; }
    if ('([{'.includes(s[j])) { j = closing(s, j) + 1; continue; }
    if (s[j] === ';') return j;
    j += 1;
  }
  return -1;
}

const parses = (s) => { try { new Function(s); return true; } catch { return false; } };

/** The code with the checks. `above` = lines of the page before this code (for the line in the message). */
export function guardLoops(code, above = 0) {
  const cuts = []; // positions at which the check goes in
  for (let i = 0; i < code.length;) {
    const k = skip(code, i, code.slice(Math.max(0, i - 12), i));
    if (k > i) { i = k; continue; }
    if (!WORD.test(code[i])) { i += 1; continue; }
    const word = code.slice(i).match(/^[\w$]+/)[0];
    const end = i + word.length;
    if ((word === 'while' || word === 'for') && !/\.\s*$/.test(code.slice(Math.max(0, i - 6), i))) {
      const open = code.slice(end).match(/^\s*\(/);
      if (open) {
        const at = end + open[0].length - 1;
        const to = closing(code, at);
        const call = `window.__csLoop(${code.slice(0, i).split('\n').length + above}),`; // with the line of the loop
        if (word === 'while') cuts.push([at + 1, call]);
        else {
          const semi = firstSemicolon(code, at, to);
          if (semi > 0) cuts.push([semi + 1, /^\s*;/.test(code.slice(semi + 1)) ? `${call}true` : call]);
        }
      }
    }
    i = end;
  }
  let out = code;
  for (const [at, text] of cuts.sort((a, b) => b[0] - a[0])) out = out.slice(0, at) + text + out.slice(at);
  return parses(code) && !parses(out) ? code : out;
}
