export default {
  id: 'js-ms-regex',
  title: { en: 'A small regular expression engine', hi: 'Chhota regular expression engine' },
  blocks: [
    { exercise: { task: { en: `**Step 1.** \`parts(pattern)\`: \`'a.b*[0-9]+\\\\d?'\` → a list of \`{ test, min, max }\`: \`test(c)\` says whether a sign fits: a letter, \`.\` (everything), \`\\d\`, \`\\w\`, \`\\s\`, \`\\\` + sign (the sign itself), a class \`[abc]\`, \`[a-z]\`, \`[^0-9]\`; behind it \`*\` (0–∞), \`+\` (1–∞), \`?\` (0–1), otherwise exactly 1.`, hi: `**Step 1.** \`parts(pattern)\`: \`'a.b*[0-9]+\\\\d?'\` → \`{ test, min, max }\` ki list: \`test(c)\` bataye sign fit: letter, \`.\` (sab), \`\\d\`, \`\\w\`, \`\\s\`, \`\\\` + sign (wahi sign), class \`[abc]\`, \`[a-z]\`, \`[^0-9]\`; peeche \`*\` (0–∞), \`+\` (1–∞), \`?\` (0–1), warna theek 1.` }, starter: '// Step 1: write here', solution: `function parts(pattern) {
  const out = [];
  let i = 0;
  const short = {
    d: (c) => c >= '0' && c <= '9',
    w: (c) => /^\\w$/.test(c),
    s: (c) => ' \\t\\n\\r'.includes(c),
  };
  while (i < pattern.length) {
    let test;
    const sign = pattern[i++];
    if (sign === '.') test = () => true;
    else if (sign === '\\\\') {
      const next = pattern[i++];
      test = short[next] ?? ((c) => c === next);
    } else if (sign === '[') {
      const not = pattern[i] === '^';
      if (not) i++;
      const ranges = [];
      while (pattern[i] !== ']') {
        const from = pattern[i++];
        if (pattern[i] === '-' && pattern[i + 1] !== ']') {
          ranges.push([from, pattern[i + 1]]);
          i += 2;
        } else ranges.push([from, from]);
      }
      i++;
      test = (c) => ranges.some(([a, b]) => c >= a && c <= b) !== not;
    } else test = (c) => c === sign;
    const [min, max] = {
      '*': [0, Infinity],
      '+': [1, Infinity],
      '?': [0, 1],
    }[pattern[i]] ?? [1, 1];
    if ('*+?'.includes(pattern[i] ?? '-')) i++;
    out.push({ test, min, max });
  }
  return out;
}`, test: `return jsx({"do":[["x","(() => { const p = parts('a.b*[0-9]+\\\\\\\\d?[^x-z]'); return [p.map((x) => [x.min, String(x.max)]), p[3].test('5'), p[3].test('a'), p[5].test('y'), p[5].test('a'), parts('\\\\\\\\.')[0].test('.'), parts('\\\\\\\\.')[0].test('a')]; })()"]]},["[[[1, \\"1\\"], [1, \\"1\\"], [0, \\"Infinity\\"], [1, \\"Infinity\\"], [0, \\"1\\"], [1, \\"1\\"]], true, false, false, true, true, false]"]);` } },
    { exercise: { task: { en: '**Step 2.** `matchHere(list, text, at)`: does the pattern fit from place `at` on? Give the end of the match (as **long** as possible, *greedy*), or `-1`: take as many signs as the first part allows, then try the rest; if it does not fit, give back one sign (*backtracking*).', hi: '**Step 2.** `matchHere(list, text, at)`: pattern jagah `at` se fit? Match ka ant do (jitna **lamba** ho sake, *greedy*), ya `-1`: pehla part jitne signs allow kare lo, phir baaki try; fit na ho toh ek sign wapas do (*backtracking*).' }, starter: `function parts(pattern) {
  const out = [];
  let i = 0;
  const short = {
    d: (c) => c >= '0' && c <= '9',
    w: (c) => /^\\w$/.test(c),
    s: (c) => ' \\t\\n\\r'.includes(c),
  };
  while (i < pattern.length) {
    let test;
    const sign = pattern[i++];
    if (sign === '.') test = () => true;
    else if (sign === '\\\\') {
      const next = pattern[i++];
      test = short[next] ?? ((c) => c === next);
    } else if (sign === '[') {
      const not = pattern[i] === '^';
      if (not) i++;
      const ranges = [];
      while (pattern[i] !== ']') {
        const from = pattern[i++];
        if (pattern[i] === '-' && pattern[i + 1] !== ']') {
          ranges.push([from, pattern[i + 1]]);
          i += 2;
        } else ranges.push([from, from]);
      }
      i++;
      test = (c) => ranges.some(([a, b]) => c >= a && c <= b) !== not;
    } else test = (c) => c === sign;
    const [min, max] = {
      '*': [0, Infinity],
      '+': [1, Infinity],
      '?': [0, 1],
    }[pattern[i]] ?? [1, 1];
    if ('*+?'.includes(pattern[i] ?? '-')) i++;
    out.push({ test, min, max });
  }
  return out;
}

// Step 2: write here`, solution: `function parts(pattern) {
  const out = [];
  let i = 0;
  const short = {
    d: (c) => c >= '0' && c <= '9',
    w: (c) => /^\\w$/.test(c),
    s: (c) => ' \\t\\n\\r'.includes(c),
  };
  while (i < pattern.length) {
    let test;
    const sign = pattern[i++];
    if (sign === '.') test = () => true;
    else if (sign === '\\\\') {
      const next = pattern[i++];
      test = short[next] ?? ((c) => c === next);
    } else if (sign === '[') {
      const not = pattern[i] === '^';
      if (not) i++;
      const ranges = [];
      while (pattern[i] !== ']') {
        const from = pattern[i++];
        if (pattern[i] === '-' && pattern[i + 1] !== ']') {
          ranges.push([from, pattern[i + 1]]);
          i += 2;
        } else ranges.push([from, from]);
      }
      i++;
      test = (c) => ranges.some(([a, b]) => c >= a && c <= b) !== not;
    } else test = (c) => c === sign;
    const [min, max] = {
      '*': [0, Infinity],
      '+': [1, Infinity],
      '?': [0, 1],
    }[pattern[i]] ?? [1, 1];
    if ('*+?'.includes(pattern[i] ?? '-')) i++;
    out.push({ test, min, max });
  }
  return out;
}

function matchHere(list, text, at) {
  if (!list.length) return at;
  const [{ test, min, max }, ...rest] = list;
  let n = 0;
  while (n < max && at + n < text.length && test(text[at + n])) n++;
  for (; n >= min; n--) {
    const end = matchHere(rest, text, at + n);
    if (end >= 0) return end;
  }
  return -1;
}`, test: `return jsx({"do":[["x","[matchHere(parts('a*ab'), 'aaab', 0), matchHere(parts('.*x'), 'axbxc', 0), matchHere(parts('ab?c'), 'ac', 0), matchHere(parts('\\\\\\\\d+'), 'a12', 0), matchHere(parts('\\\\\\\\d+'), 'a12', 1)]"]]},["[4, 4, 2, -1, 3]"]);` } },
    { exercise: { task: { en: '**Step 3.** `search(pattern, text)`: the first match `{ at, text }` anywhere, or `null`; `^` at the beginning binds it to the start, `$` at the end to the end of the text; `a|b` tries the alternatives in order at each place.', hi: '**Step 3.** `search(pattern, text)`: kahin bhi pehla match `{ at, text }`, ya `null`; shuru ka `^` start se baandhe, ant ka `$` text ke ant se; `a|b` har jagah alternatives order mein try kare.' }, starter: `function parts(pattern) {
  const out = [];
  let i = 0;
  const short = {
    d: (c) => c >= '0' && c <= '9',
    w: (c) => /^\\w$/.test(c),
    s: (c) => ' \\t\\n\\r'.includes(c),
  };
  while (i < pattern.length) {
    let test;
    const sign = pattern[i++];
    if (sign === '.') test = () => true;
    else if (sign === '\\\\') {
      const next = pattern[i++];
      test = short[next] ?? ((c) => c === next);
    } else if (sign === '[') {
      const not = pattern[i] === '^';
      if (not) i++;
      const ranges = [];
      while (pattern[i] !== ']') {
        const from = pattern[i++];
        if (pattern[i] === '-' && pattern[i + 1] !== ']') {
          ranges.push([from, pattern[i + 1]]);
          i += 2;
        } else ranges.push([from, from]);
      }
      i++;
      test = (c) => ranges.some(([a, b]) => c >= a && c <= b) !== not;
    } else test = (c) => c === sign;
    const [min, max] = {
      '*': [0, Infinity],
      '+': [1, Infinity],
      '?': [0, 1],
    }[pattern[i]] ?? [1, 1];
    if ('*+?'.includes(pattern[i] ?? '-')) i++;
    out.push({ test, min, max });
  }
  return out;
}

function matchHere(list, text, at) {
  if (!list.length) return at;
  const [{ test, min, max }, ...rest] = list;
  let n = 0;
  while (n < max && at + n < text.length && test(text[at + n])) n++;
  for (; n >= min; n--) {
    const end = matchHere(rest, text, at + n);
    if (end >= 0) return end;
  }
  return -1;
}

// Step 3: write here`, solution: `function parts(pattern) {
  const out = [];
  let i = 0;
  const short = {
    d: (c) => c >= '0' && c <= '9',
    w: (c) => /^\\w$/.test(c),
    s: (c) => ' \\t\\n\\r'.includes(c),
  };
  while (i < pattern.length) {
    let test;
    const sign = pattern[i++];
    if (sign === '.') test = () => true;
    else if (sign === '\\\\') {
      const next = pattern[i++];
      test = short[next] ?? ((c) => c === next);
    } else if (sign === '[') {
      const not = pattern[i] === '^';
      if (not) i++;
      const ranges = [];
      while (pattern[i] !== ']') {
        const from = pattern[i++];
        if (pattern[i] === '-' && pattern[i + 1] !== ']') {
          ranges.push([from, pattern[i + 1]]);
          i += 2;
        } else ranges.push([from, from]);
      }
      i++;
      test = (c) => ranges.some(([a, b]) => c >= a && c <= b) !== not;
    } else test = (c) => c === sign;
    const [min, max] = {
      '*': [0, Infinity],
      '+': [1, Infinity],
      '?': [0, 1],
    }[pattern[i]] ?? [1, 1];
    if ('*+?'.includes(pattern[i] ?? '-')) i++;
    out.push({ test, min, max });
  }
  return out;
}

function matchHere(list, text, at) {
  if (!list.length) return at;
  const [{ test, min, max }, ...rest] = list;
  let n = 0;
  while (n < max && at + n < text.length && test(text[at + n])) n++;
  for (; n >= min; n--) {
    const end = matchHere(rest, text, at + n);
    if (end >= 0) return end;
  }
  return -1;
}

function search(pattern, text) {
  const ways = pattern.split('|').map((p) => {
    const start = p.startsWith('^');
    const end = p.endsWith('$') && !p.endsWith('\\\\$');
    const list = parts(p.slice(start ? 1 : 0, end ? -1 : undefined));
    // the end of the text is a part of its own: a test that no sign fulfils
    return { start, list: end ? [...list, 'END'] : list };
  });
  const here = (list, at) => {
    if (list.at(-1) !== 'END') return matchHere(list, text, at);
    const real = list.slice(0, -1);
    for (let stop = text.length; ;) {
      const last = matchHere(real, text, at);
      if (last === stop) return last;
      // try to force the last part to reach the end
      const back = matchHere(
        [...real, { test: () => false, min: 0, max: 0 }],
        text,
        at,
      );
      return back === stop ? back : force(real, at);
    }
  };
  const force = (list, at) => {
    if (!list.length) return at === text.length ? at : -1;
    const [{ test, min, max }, ...rest] = list;
    let n = 0;
    while (n < max && at + n < text.length && test(text[at + n])) n++;
    for (; n >= min; n--) {
      const end = force(rest, at + n);
      if (end >= 0) return end;
    }
    return -1;
  };
  for (let at = 0; at <= text.length; at++) {
    for (const { start, list } of ways) {
      if (start && at > 0) continue;
      const end = here(list, at);
      if (end >= 0) return { at, text: text.slice(at, end) };
    }
  }
  return null;
}`, test: `return jsx({"do":[["x","[search('\\\\\\\\d+', 'Room 42b'), search('^a', 'ba'), search('[a-z]+$', 'Tea time'), search('cat|dog', 'hot dog, cat'), search('b*', 'abc')]"],["x","['^\\\\\\\\d\\\\\\\\d:\\\\\\\\d\\\\\\\\d$', '^[^@]+@[a-z]+\\\\\\\\.in$'].map((p) => ['12:30', '12:300', 'mia@tea.in'].map((t) => search(p, t) !== null))"]]},["[{ at: 5, text: \\"42\\" }, null, { at: 4, text: \\"time\\" }, { at: 4, text: \\"dog\\" }, { at: 0, text: \\"\\" }]","[[true, false, false], [false, false, true]]"]);` } },
  ],
};
