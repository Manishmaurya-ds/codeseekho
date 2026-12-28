export default {
  id: 'js-pr-hard',
  title: { en: 'Hard ones for the end', hi: 'Ant ke liye mushkil wale' },
  blocks: [
    { exercise: { task: { en: `Write the function \`minifyJson\`. Remove all spaces outside of texts from a JSON text (without \`JSON.parse\`).

- \`minifyJson('{ "a b" : [ 1, 2 ] }')\` → \`"{\\"a b\\":[1,2]}"\`
- \`minifyJson('" x "')\` → \`"\\" x \\""\``, hi: `Function \`minifyJson\` likho. JSON text se texts ke bahar ke saare spaces hatao (bina \`JSON.parse\`).

- \`minifyJson('{ "a b" : [ 1, 2 ] }')\` → \`"{\\"a b\\":[1,2]}"\`
- \`minifyJson('" x "')\` → \`"\\" x \\""\`` }, starter: `function minifyJson(t) {
  
}`, solution: `function minifyJson(t) {
  return t.replace(/("(?:\\\\.|[^"\\\\])*")|\\s+/g, '$1');
}`, test: `return jsx({"f":"minifyJson","args":["'{ \\"a b\\" : [ 1, 2 ] }'","'\\" x \\"'"],"src":[["!/JSON/","Do it without JSON","JSON ke bina karo"]]},["\\"{\\\\\\"a b\\\\\\":[1,2]}\\"","\\"\\\\\\" x \\\\\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`parseJson\`. Your own small JSON parser: objects, lists, texts (without escapes), numbers, \`true\`, \`false\`, \`null\`.

- \`parseJson('{"a":[1,-2.5,"x"],"b":{"c":true}}')\` → \`{ a: [1, -2.5, "x"], b: { c: true } }\`
- \`parseJson('[]')\` → \`[]\``, hi: `Function \`parseJson\` likho. Apna chhota JSON parser: objects, lists, texts (bina escapes), numbers, \`true\`, \`false\`, \`null\`.

- \`parseJson('{"a":[1,-2.5,"x"],"b":{"c":true}}')\` → \`{ a: [1, -2.5, "x"], b: { c: true } }\`
- \`parseJson('[]')\` → \`[]\`` }, starter: `function parseJson(t) {
  
}`, solution: `function parseJson(t) {
  let i = 0;
  const ws = () => {
    while (/\\s/.test(t[i] ?? '')) i++;
  };
  const value = () => {
    ws();
    let out;
    if (t[i] === '{') {
      out = {};
      i++;
      ws();
      while (t[i] !== '}') {
        const k = value();
        ws();
        i++;
        out[k] = value();
        ws();
        if (t[i] === ',') i++;
        ws();
      }
      i++;
    } else if (t[i] === '[') {
      out = [];
      i++;
      ws();
      while (t[i] !== ']') {
        out.push(value());
        ws();
        if (t[i] === ',') i++;
        ws();
      }
      i++;
    } else if (t[i] === '"') {
      const e = t.indexOf('"', i + 1);
      out = t.slice(i + 1, e);
      i = e + 1;
    } else {
      const m = t
        .slice(i)
        .match(/^(true|false|null|-?\\d+(\\.\\d+)?([eE][+-]?\\d+)?)/)[0];
      i += m.length;
      out = { true: true, false: false, null: null }[m];
      if (out === undefined) out = Number(m);
    }
    return out;
  };
  return value();
}`, test: `return jsx({"f":"parseJson","args":["'{\\"a\\":[1,-2.5,\\"x\\"],\\"b\\":{\\"c\\":true}}'","'[]'","' \\"tea\\" '"],"src":[["!/JSON\\\\.parse|eval/","Build it yourself","Khud banao"]]},["{ a: [1, -2.5, \\"x\\"], b: { c: true } }","[]","\\"tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`textDiff\`. The shortest way from old to new, sign by sign: list of \`[' ', '-', '+']\` + sign (longest common part stays; deletions before insertions).

- \`textDiff('tea', 'team')\` → \`[" t", " e", " a", "+m"]\`
- \`textDiff('abc', 'axc')\` → \`[" a", "-b", "+x", " c"]\``, hi: `Function \`textDiff\` likho. Purane se naye tak sabse chhota raasta, sign by sign: \`' '\`, \`'-'\`, \`'+'\` + sign ki list (sabse lamba common rahe; hatana pehle, jodna baad).

- \`textDiff('tea', 'team')\` → \`[" t", " e", " a", "+m"]\`
- \`textDiff('abc', 'axc')\` → \`[" a", "-b", "+x", " c"]\`` }, starter: `function textDiff(a, b) {
  
}`, solution: `function textDiff(a, b) {
  const n = a.length;
  const m = b.length;
  const L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] =
        a[i] === b[j]
          ? L[i + 1][j + 1] + 1
          : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      out.push(\` \${a[i]}\`);
      i++;
      j++;
    } else if (i < n && (j === m || L[i + 1][j] >= L[i][j + 1]))
      out.push(\`-\${a[i++]}\`);
    else out.push(\`+\${b[j++]}\`);
  }
  return out;
}`, test: `return jsx({"f":"textDiff","args":["'tea', 'team'","'abc', 'axc'"]},["[\\" t\\", \\" e\\", \\" a\\", \\"+m\\"]","[\\" a\\", \\"-b\\", \\"+x\\", \\" c\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`regexLite\`. A small pattern language: letters, \`.\` (any sign), \`*\` after a sign (any number of it). Does the whole text fit?

- \`regexLite('aab', 'a*b')\` → \`true\`
- \`regexLite('ab', '.*c')\` → \`false\``, hi: `Function \`regexLite\` likho. Chhoti pattern language: letters, \`.\` (koi bhi sign), sign ke baad \`*\` (kitni bhi baar). Poora text fit?

- \`regexLite('aab', 'a*b')\` → \`true\`
- \`regexLite('ab', '.*c')\` → \`false\`` }, starter: `function regexLite(t, p) {
  
}`, solution: `function regexLite(t, p) {
  if (!p) return !t;
  const hit = t && (p[0] === '.' || p[0] === t[0]);
  if (p[1] === '*')
    return (
      regexLite(t, p.slice(2)) || Boolean(hit && regexLite(t.slice(1), p))
    );
  return Boolean(hit && regexLite(t.slice(1), p.slice(1)));
}`, test: `return jsx({"f":"regexLite","args":["'aab', 'a*b'","'ab', '.*c'","'', 'a*'","'mississippi', 'mis*is*p*.'"],"src":[["!/RegExp|\\\\.match|\\\\.test/","Build it yourself","Khud banao"]]},["true","false","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`huffman\`. Huffman code: how many bits does the text need? (Join the two rarest ones again and again; the sum of all joined counts. One kind of sign: 1 bit each.)

- \`huffman('aabbbcccc')\` → \`14\`
- \`huffman('aaaa')\` → \`4\``, hi: `Function \`huffman\` likho. Huffman code: text ko kitne bits? (Do sabse kam wale baar baar jodo; saare jode counts ka jod. Ek hi sign: 1 bit har ek.)

- \`huffman('aabbbcccc')\` → \`14\`
- \`huffman('aaaa')\` → \`4\`` }, starter: `function huffman(t) {
  
}`, solution: `function huffman(t) {
  const m = {};
  for (const c of t) m[c] = (m[c] ?? 0) + 1;
  const q = Object.values(m);
  if (q.length === 1) return q[0];
  let bits = 0;
  while (q.length > 1) {
    q.sort((a, b) => a - b);
    const s = q.shift() + q.shift();
    bits += s;
    q.push(s);
  }
  return bits;
}`, test: `return jsx({"f":"huffman","args":["'aabbbcccc'","'aaaa'","''"]},["14","4","0"]);` } },
    { exercise: { task: { en: `Write the function \`lzwPack\`. Compress like LZW: start with single signs (code = char code), new entries from 256 on.

- \`lzwPack('ababab')\` → \`[97, 98, 256, 256]\`
- \`lzwPack('aaaa')\` → \`[97, 256, 97]\``, hi: `Function \`lzwPack\` likho. LZW jaisa compress: single signs se shuru (code = char code), nayi entries 256 se.

- \`lzwPack('ababab')\` → \`[97, 98, 256, 256]\`
- \`lzwPack('aaaa')\` → \`[97, 256, 97]\`` }, starter: `function lzwPack(t) {
  
}`, solution: `function lzwPack(t) {
  const d = new Map();
  for (let i = 0; i < 256; i++) d.set(String.fromCharCode(i), i);
  const out = [];
  let w = '';
  for (const c of t) {
    if (d.has(w + c)) w += c;
    else {
      out.push(d.get(w));
      d.set(w + c, d.size);
      w = c;
    }
  }
  if (w) out.push(d.get(w));
  return out;
}`, test: `return jsx({"f":"lzwPack","args":["'ababab'","'aaaa'","''"]},["[97, 98, 256, 256]","[97, 256, 97]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`vmRun\`. A tiny processor: commands \`['push', 5]\`, \`['add']\`, \`['mul']\`, \`['dup']\`, \`['jnz', to]\` (take the top; if it is not 0 go on at \`to\`), \`['dec']\` (top − 1). Stack at the end.

- \`vmRun([['push', 2], ['push', 3], ['add'], ['dup'], ['mul']])\` → \`[25]\`
- \`vmRun([['push', 3], ['dec'], ['dup'], ['jnz', 1]])\` → \`[0]\``, hi: `Function \`vmRun\` likho. Chhota processor: \`['push', 5]\`, \`['add']\`, \`['mul']\`, \`['dup']\`, \`['jnz', to]\` (upar wala lo; 0 nahi toh \`to\` par), \`['dec']\` (upar − 1). Ant ka stack.

- \`vmRun([['push', 2], ['push', 3], ['add'], ['dup'], ['mul']])\` → \`[25]\`
- \`vmRun([['push', 3], ['dec'], ['dup'], ['jnz', 1]])\` → \`[0]\`` }, starter: `function vmRun(prog) {
  
}`, solution: `function vmRun(prog) {
  const s = [];
  let i = 0;
  while (i < prog.length) {
    const [op, x] = prog[i++];
    if (op === 'push') s.push(x);
    else if (op === 'dup') s.push(s.at(-1));
    else if (op === 'dec') s.push(s.pop() - 1);
    else if (op === 'add') s.push(s.pop() + s.pop());
    else if (op === 'mul') s.push(s.pop() * s.pop());
    else if (op === 'jnz' && s.pop() !== 0) i = x;
  }
  return s;
}`, test: `return jsx({"f":"vmRun","args":["[['push', 2], ['push', 3], ['add'], ['dup'], ['mul']]","[['push', 3], ['dec'], ['dup'], ['jnz', 1]]"]},["[25]","[0]"]);` } },
    { exercise: { task: { en: `Write the function \`nonogramRow\`. All ways to fill a row of \`n\` fields with these blocks (at least one gap between them), as texts of \`#\` and \`.\`.

- \`nonogramRow(5, [2, 1])\` → \`["##.#.", "##..#", ".##.#"]\`
- \`nonogramRow(3, [3])\` → \`["###"]\``, hi: `Function \`nonogramRow\` likho. \`n\` fields ki row in blocks se bharne ke saare tareeke (beech mein kam se kam ek gap), \`#\` aur \`.\` ke texts.

- \`nonogramRow(5, [2, 1])\` → \`["##.#.", "##..#", ".##.#"]\`
- \`nonogramRow(3, [3])\` → \`["###"]\`` }, starter: `function nonogramRow(n, blocks) {
  
}`, solution: `function nonogramRow(n, blocks) {
  if (!blocks.length) return ['.'.repeat(n)];
  const [b, ...rest] = blocks;
  const out = [];
  for (let i = 0; i + b <= n; i++) {
    const head = '.'.repeat(i) + '#'.repeat(b);
    if (!rest.length) out.push(head + '.'.repeat(n - i - b));
    else if (i + b < n)
      for (const r of nonogramRow(n - i - b - 1, rest))
        if (r.includes('#')) out.push(\`\${head}.\${r}\`);
  }
  return out;
}`, test: 'return jsx({"f":"nonogramRow","args":["5, [2, 1]","3, [3]","2, []"]},["[\\"##.#.\\", \\"##..#\\", \\".##.#\\"]","[\\"###\\"]","[\\"..\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`cryptarithm\`. Solve \`A + B = C\` with letters for digits (different letters, different digits, no 0 in front): \`['TO', 'GO', 'OUT']\` gives the object with the smallest solution found in the order of digits, or null.

- \`cryptarithm(['TO', 'GO', 'OUT'])\` → \`{ T: 2, O: 1, G: 8, U: 0 }\`
- \`cryptarithm(['A', 'A', 'A'])\` → \`null\``, hi: `Function \`cryptarithm\` likho. Letters wala \`A + B = C\` hal karo (alag letters, alag digits, aage 0 nahi): \`['TO', 'GO', 'OUT']\` object de, ya null.

- \`cryptarithm(['TO', 'GO', 'OUT'])\` → \`{ T: 2, O: 1, G: 8, U: 0 }\`
- \`cryptarithm(['A', 'A', 'A'])\` → \`null\`` }, starter: `function cryptarithm([a, b, c]) {
  
}`, solution: `function cryptarithm([a, b, c]) {
  const letters = [...new Set(a + b + c)];
  const val = (w, m) => [...w].reduce((n, l) => n * 10 + m[l], 0);
  const go = (i, m, used) => {
    if (i === letters.length)
      return val(a, m) + val(b, m) === val(c, m) ? m : null;
    for (let d = 0; d < 10; d++) {
      if (
        used.has(d) ||
        (d === 0 && [a, b, c].some((w) => w[0] === letters[i]))
      )
        continue;
      const r = go(i + 1, { ...m, [letters[i]]: d }, new Set(used).add(d));
      if (r) return r;
    }
    return null;
  };
  return go(0, {}, new Set());
}`, test: `return jsx({"f":"cryptarithm","args":["['TO', 'GO', 'OUT']","['A', 'A', 'A']"]},[["{ T: 2, O: 1, G: 8, U: 0 }","{ G: 8, O: 1, T: 2, U: 0 }"],"null"]);` } },
    { exercise: { task: { en: `Write the function \`editorState\`. A tiny text editor: commands \`['type', 'ab']\`, \`['left']\`, \`['right']\`, \`['back']\`, \`['undo']\` (takes the last type/back away). Give the text with \`|\` at the cursor.

- \`editorState([['type', 'tea'], ['left'], ['type', 'x'], ['back'], ['back']])\` → \`"t|a"\`
- \`editorState([['type', 'a'], ['type', 'b'], ['undo'], ['left']])\` → \`"|a"\``, hi: `Function \`editorState\` likho. Chhota text editor: \`['type', 'ab']\`, \`['left']\`, \`['right']\`, \`['back']\`, \`['undo']\` (aakhri type/back hataye). Text do, cursor par \`|\`.

- \`editorState([['type', 'tea'], ['left'], ['type', 'x'], ['back'], ['back']])\` → \`"t|a"\`
- \`editorState([['type', 'a'], ['type', 'b'], ['undo'], ['left']])\` → \`"|a"\`` }, starter: `function editorState(cmds) {
  
}`, solution: `function editorState(cmds) {
  let t = '';
  let c = 0;
  const old = [];
  for (const [k, s] of cmds) {
    if (k === 'type') {
      old.push([t, c]);
      t = t.slice(0, c) + s + t.slice(c);
      c += s.length;
    } else if (k === 'back') {
      old.push([t, c]);
      if (c) {
        t = t.slice(0, c - 1) + t.slice(c);
        c--;
      }
    } else if (k === 'left') c = Math.max(0, c - 1);
    else if (k === 'right') c = Math.min(t.length, c + 1);
    else if (k === 'undo' && old.length) [t, c] = old.pop();
  }
  return \`\${t.slice(0, c)}|\${t.slice(c)}\`;
}`, test: `return jsx({"f":"editorState","args":["[['type', 'tea'], ['left'], ['type', 'x'], ['back'], ['back']]","[['type', 'a'], ['type', 'b'], ['undo'], ['left']]"]},["\\"t|a\\"","\\"|a\\""]);` } },
    { exercise: { task: { en: `Write the function \`sheetCells\`. A small spreadsheet: cells as numbers or \`'=A1+B1*2'\` (only \`+\` and \`*\`, \`*\` first). Give all values.

- \`sheetCells({ A1: 2, B1: 3, C1: '=A1+B1*2', D1: '=C1*C1' })\` → \`{ A1: 2, B1: 3, C1: 8, D1: 64 }\`
- \`sheetCells({ A1: 1 })\` → \`{ A1: 1 }\``, hi: `Function \`sheetCells\` likho. Chhota spreadsheet: cells numbers ya \`'=A1+B1*2'\` (sirf \`+\` aur \`*\`, \`*\` pehle). Saari values do.

- \`sheetCells({ A1: 2, B1: 3, C1: '=A1+B1*2', D1: '=C1*C1' })\` → \`{ A1: 2, B1: 3, C1: 8, D1: 64 }\`
- \`sheetCells({ A1: 1 })\` → \`{ A1: 1 }\`` }, starter: `function sheetCells(cells) {
  
}`, solution: `function sheetCells(cells) {
  const get = (k) => {
    const v = cells[k];
    if (typeof v !== 'string') return v;
    return v
      .slice(1)
      .split('+')
      .reduce(
        (s, p) =>
          s +
          p
            .split('*')
            .reduce((m, x) => m * (/^\\d/.test(x) ? Number(x) : get(x)), 1),
        0,
      );
  };
  return Object.fromEntries(Object.keys(cells).map((k) => [k, get(k)]));
}`, test: `return jsx({"f":"sheetCells","args":["{ A1: 2, B1: 3, C1: '=A1+B1*2', D1: '=C1*C1' }","{ A1: 1 }"]},["{ A1: 2, B1: 3, C1: 8, D1: 64 }","{ A1: 1 }"]);` } },
    { exercise: { task: { en: `Write the function \`markdownTable\`. A Markdown table as a list of objects (\`---\` line is skipped, everything trimmed).

- \`markdownTable('|name| age|\\n|---|---|\\n| Asha|21 |\\n|Dev |30|')\` → \`[{ name: "Asha", age: "21" }, { name: "Dev", age: "30" }]\`
- \`markdownTable('|a|\\n|---|')\` → \`[]\``, hi: `Function \`markdownTable\` likho. Markdown table se objects ki list (\`---\` line chhodo, sab trim).

- \`markdownTable('|name| age|\\n|---|---|\\n| Asha|21 |\\n|Dev |30|')\` → \`[{ name: "Asha", age: "21" }, { name: "Dev", age: "30" }]\`
- \`markdownTable('|a|\\n|---|')\` → \`[]\`` }, starter: `function markdownTable(t) {
  
}`, solution: `function markdownTable(t) {
  const [head, , ...rows] = t.split('\\n').map((l) =>
    l
      .replace(/^\\||\\|$/g, '')
      .split('|')
      .map((c) => c.trim()),
  );
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}`, test: `return jsx({"f":"markdownTable","args":["'|name| age|\\\\n|---|---|\\\\n| Asha|21 |\\\\n|Dev |30|'","'|a|\\\\n|---|'"]},[["[{ name: \\"Asha\\", age: \\"21\\" }, { name: \\"Dev\\", age: \\"30\\" }]","[{ age: \\"21\\", name: \\"Asha\\" }, { age: \\"30\\", name: \\"Dev\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`cssParse\`. Simple CSS → \`{ selector: { property: value } }\`.

- \`cssParse('a { color: red; margin: 0 }\\n.b{top:1px}')\` → \`{ a: { color: "red", margin: "0" }, ".b": { top: "1px" } }\`
- \`cssParse('')\` → \`{}\``, hi: `Function \`cssParse\` likho. Simple CSS → \`{ selector: { property: value } }\`.

- \`cssParse('a { color: red; margin: 0 }\\n.b{top:1px}')\` → \`{ a: { color: "red", margin: "0" }, ".b": { top: "1px" } }\`
- \`cssParse('')\` → \`{}\`` }, starter: `function cssParse(css) {
  
}`, solution: `function cssParse(css) {
  return Object.fromEntries(
    [...css.matchAll(/([^{}]+)\\{([^}]*)\\}/g)].map(([, s, body]) => [
      s.trim(),
      Object.fromEntries(
        body
          .split(';')
          .filter((d) => d.trim())
          .map((d) => {
            const i = d.indexOf(':');
            return [d.slice(0, i).trim(), d.slice(i + 1).trim()];
          }),
      ),
    ]),
  );
}`, test: `return jsx({"f":"cssParse","args":["'a { color: red; margin: 0 }\\\\n.b{top:1px}'","''"]},[["{ a: { color: \\"red\\", margin: \\"0\\" }, \\".b\\": { top: \\"1px\\" } }","{ \\".b\\": { top: \\"1px\\" }, a: { color: \\"red\\", margin: \\"0\\" } }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`htmlTree\`. A simple HTML text without attributes → \`{ tag, children }\`, texts as strings.

- \`htmlTree('<p></p>')\` → \`{ tag: "p", children: [] }\``, hi: `Function \`htmlTree\` likho. Bina attributes ka simple HTML → \`{ tag, children }\`, texts strings.

- \`htmlTree('<p></p>')\` → \`{ tag: "p", children: [] }\`` }, starter: `function htmlTree(html) {
  
}`, solution: `function htmlTree(html) {
  const root = { children: [] };
  const stack = [root];
  for (const [t] of html.matchAll(/<\\/?\\w+>|[^<]+/g)) {
    if (t.startsWith('</')) stack.pop();
    else if (t[0] === '<') {
      const n = { tag: t.slice(1, -1), children: [] };
      stack.at(-1).children.push(n);
      stack.push(n);
    } else stack.at(-1).children.push(t);
  }
  return root.children[0];
}`, test: `return jsx({"f":"htmlTree","args":["'<ul><li>A</li><li>B<b>!</b></li></ul>'","'<p></p>'"]},[["{ tag: \\"ul\\", children: [{ tag: \\"li\\", children: [\\"A\\"] }, { tag: \\"li\\", children: [\\"B\\", { tag: \\"b\\", children: [\\"!\\"] }] }] }","{ children: [{ children: [\\"A\\"], tag: \\"li\\" }, { children: [\\"B\\", { children: [\\"!\\"], tag: \\"b\\" }], tag: \\"li\\" }], tag: \\"ul\\" }"],["{ tag: \\"p\\", children: [] }","{ children: [], tag: \\"p\\" }"]]);` } },
    { exercise: { task: { en: `Write the function \`nextState\`. A cellular automaton with colours: each field becomes the next colour (mod \`n\`) if one of its four neighbours already has it. One step.

- \`nextState([[0, 1], [2, 0]], 3)\` → \`[[1, 1], [0, 1]]\`
- \`nextState([[0, 0]], 2)\` → \`[[0, 0]]\``, hi: `Function \`nextState\` likho. Rangon wala automaton: field agla rang (mod \`n\`) banta hai agar chaar padosi mein se ek ke paas wo ho. Ek step.

- \`nextState([[0, 1], [2, 0]], 3)\` → \`[[1, 1], [0, 1]]\`
- \`nextState([[0, 0]], 2)\` → \`[[0, 0]]\`` }, starter: `function nextState(g, n) {
  
}`, solution: `function nextState(g, n) {
  return g.map((r, y) =>
    r.map((c, x) => {
      const want = (c + 1) % n;
      return [g[y - 1]?.[x], g[y + 1]?.[x], r[x - 1], r[x + 1]].includes(
        want,
      )
        ? want
        : c;
    }),
  );
}`, test: 'return jsx({"f":"nextState","args":["[[0, 1], [2, 0]], 3","[[0, 0]], 2"]},["[[1, 1], [0, 1]]","[[0, 0]]"]);' } },
    { exercise: { task: { en: `Write the function \`schedule\`. Tasks \`{ id, time, needs: [...] }\`, any number at the same time: when is everything finished at the earliest?

- \`schedule([{ id: 'a', time: 3, needs: [] }, { id: 'b', time: 2, needs: ['a'] }, { id: 'c', time: 4, needs: [] }])\` → \`5\`
- \`schedule([])\` → \`0\``, hi: `Function \`schedule\` likho. Tasks \`{ id, time, needs: [...] }\`, kitne bhi saath: sab jaldi se jaldi kab poora?

- \`schedule([{ id: 'a', time: 3, needs: [] }, { id: 'b', time: 2, needs: ['a'] }, { id: 'c', time: 4, needs: [] }])\` → \`5\`
- \`schedule([])\` → \`0\`` }, starter: `function schedule(tasks) {
  
}`, solution: `function schedule(tasks) {
  const by = Object.fromEntries(tasks.map((t) => [t.id, t]));
  const done = {};
  const end = (id) =>
    (done[id] ??= by[id].time + Math.max(0, ...by[id].needs.map(end)));
  return Math.max(0, ...tasks.map((t) => end(t.id)));
}`, test: `return jsx({"f":"schedule","args":["[{ id: 'a', time: 3, needs: [] }, { id: 'b', time: 2, needs: ['a'] }, { id: 'c', time: 4, needs: [] }]","[]"]},["5","0"]);` } },
  ],
};
