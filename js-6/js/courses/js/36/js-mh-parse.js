export default {
  id: 'js-mh-parse',
  title: { en: 'Parsers and small languages', hi: 'Parsers aur chhoti languages' },
  blocks: [
    { exercise: { task: { en: `Write the function \`readQueryLang\`. A search such as \`tag:js "big book" -old price<500\`: give \`{ words, not, filters }\`: words (quoted ones as one), excluded words, filters \`[field, sign, value]\` for \`:\`, \`<\`, \`>\`.

- \`readQueryLang('tag:js "big book" -old price<500 tea')\` → \`{ words: ["big book", "tea"], not: ["old"], filters: [["tag", ":", "js"], ["price", "<", "500"]] }\`
- \`readQueryLang('')\` → \`{ words: [], not: [], filters: [] }\``, hi: `Function \`readQueryLang\` likho. Search jaise \`tag:js "big book" -old price<500\`: \`{ words, not, filters }\` do: words (quotes wale ek), exclude words, filters \`[field, sign, value]\` (\`:\`, \`<\`, \`>\`).

- \`readQueryLang('tag:js "big book" -old price<500 tea')\` → \`{ words: ["big book", "tea"], not: ["old"], filters: [["tag", ":", "js"], ["price", "<", "500"]] }\`
- \`readQueryLang('')\` → \`{ words: [], not: [], filters: [] }\`` }, starter: `function readQueryLang(text) {
  
}`, solution: `function readQueryLang(text) {
  const out = { words: [], not: [], filters: [] };
  for (const [, quoted, field, sign, value, minus, word] of text.matchAll(
    /"([^"]*)"|(\\w+)([:<>])(\\S+)|(-)?(\\S+)/g,
  )) {
    if (quoted !== undefined) out.words.push(quoted);
    else if (field) out.filters.push([field, sign, value]);
    else out[minus ? 'not' : 'words'].push(word);
  }
  return out;
}`, test: `return jsx({"f":"readQueryLang","args":["'tag:js \\"big book\\" -old price<500 tea'","''"]},[["{ words: [\\"big book\\", \\"tea\\"], not: [\\"old\\"], filters: [[\\"tag\\", \\":\\", \\"js\\"], [\\"price\\", \\"<\\", \\"500\\"]] }","{ filters: [[\\"tag\\", \\":\\", \\"js\\"], [\\"price\\", \\"<\\", \\"500\\"]], not: [\\"old\\"], words: [\\"big book\\", \\"tea\\"] }"],["{ words: [], not: [], filters: [] }","{ filters: [], not: [], words: [] }"]]);` } },
    { exercise: { task: { en: `Write the function \`yamlRead\`. Read simple YAML: \`key: value\` lines, two spaces of indentation make nested objects; numbers, \`true\` and \`false\` become real values.

- \`yamlRead('name: tea\\nprice: 20\\nshop:\\n  city: Pune\\n  open: true\\nend: 1')\` → \`{ name: "tea", price: 20, shop: { city: "Pune", open: true }, end: 1 }\`
- \`yamlRead('')\` → \`{}\``, hi: `Function \`yamlRead\` likho. Saada YAML padho: \`key: value\` lines, do spaces indentation nested object; numbers, \`true\`, \`false\` asli values.

- \`yamlRead('name: tea\\nprice: 20\\nshop:\\n  city: Pune\\n  open: true\\nend: 1')\` → \`{ name: "tea", price: 20, shop: { city: "Pune", open: true }, end: 1 }\`
- \`yamlRead('')\` → \`{}\`` }, starter: `function yamlRead(text) {
  
}`, solution: `function yamlRead(text) {
  const root = {};
  const stack = [root];
  for (const line of text.split('\\n').filter((l) => l.trim())) {
    const depth = line.search(/\\S/) / 2;
    const [, key, raw] = line.trim().match(/^([^:]+):\\s*(.*)$/);
    stack.length = depth + 1;
    if (raw === '') stack.push((stack[depth][key] = {}));
    else
      stack[depth][key] =
        raw === 'true' || raw === 'false'
          ? raw === 'true'
          : raw !== '' && !Number.isNaN(Number(raw))
            ? Number(raw)
            : raw;
  }
  return root;
}`, test: `return jsx({"f":"yamlRead","args":["'name: tea\\\\nprice: 20\\\\nshop:\\\\n  city: Pune\\\\n  open: true\\\\nend: 1'","''"]},[["{ name: \\"tea\\", price: 20, shop: { city: \\"Pune\\", open: true }, end: 1 }","{ end: 1, name: \\"tea\\", price: 20, shop: { city: \\"Pune\\", open: true } }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`chemCount\`. Count the atoms of a formula with brackets: \`Ca(OH)2\` → \`{ Ca: 1, O: 2, H: 2 }\`.

- \`chemCount('Ca(OH)2')\` → \`{ Ca: 1, O: 2, H: 2 }\`
- \`chemCount('H2O')\` → \`{ H: 2, O: 1 }\``, hi: `Function \`chemCount\` likho. Brackets wale formula ke atoms gino: \`Ca(OH)2\` → \`{ Ca: 1, O: 2, H: 2 }\`.

- \`chemCount('Ca(OH)2')\` → \`{ Ca: 1, O: 2, H: 2 }\`
- \`chemCount('H2O')\` → \`{ H: 2, O: 1 }\`` }, starter: `function chemCount(formula) {
  
}`, solution: `function chemCount(formula) {
  const stack = [{}];
  const put = (to, atom, n) => {
    to[atom] = (to[atom] ?? 0) + n;
  };
  for (const [, atom, n1, open, close, n2] of formula.matchAll(
    /([A-Z][a-z]?)(\\d*)|(\\()|(\\))(\\d*)/g,
  )) {
    if (atom) put(stack.at(-1), atom, Number(n1 || 1));
    else if (open) stack.push({});
    else if (close) {
      const inner = stack.pop();
      for (const [a, n] of Object.entries(inner))
        put(stack.at(-1), a, n * Number(n2 || 1));
    }
  }
  return stack[0];
}`, test: `return jsx({"f":"chemCount","args":["'Ca(OH)2'","'H2O'","'Mg3(Fe(CN)6)2'"]},[["{ Ca: 1, O: 2, H: 2 }","{ Ca: 1, H: 2, O: 2 }"],"{ H: 2, O: 1 }",["{ Mg: 3, Fe: 2, C: 12, N: 12 }","{ C: 12, Fe: 2, Mg: 3, N: 12 }"]]);` } },
    { exercise: { task: { en: `Write the function \`unpackText\`. \`'3[a2[c]]x'\` → \`'accaccaccx'\`: a number in front of brackets repeats the content, also nested.

- \`unpackText('3[a2[c]]x')\` → \`"accaccaccx"\`
- \`unpackText('10[z]')\` → \`"zzzzzzzzzz"\``, hi: `Function \`unpackText\` likho. \`'3[a2[c]]x'\` → \`'accaccaccx'\`: brackets se pehle number content repeat karta hai, andar-andar bhi.

- \`unpackText('3[a2[c]]x')\` → \`"accaccaccx"\`
- \`unpackText('10[z]')\` → \`"zzzzzzzzzz"\`` }, starter: `function unpackText(text) {
  
}`, solution: `function unpackText(text) {
  const stack = [['', 1]];
  let n = '';
  for (const c of text) {
    if (/\\d/.test(c)) n += c;
    else if (c === '[') {
      stack.push(['', Number(n)]);
      n = '';
    } else if (c === ']') {
      const [inner, times] = stack.pop();
      stack.at(-1)[0] += inner.repeat(times);
    } else stack.at(-1)[0] += c;
  }
  return stack[0][0];
}`, test: `return jsx({"f":"unpackText","args":["'3[a2[c]]x'","'10[z]'","'tea'"]},["\\"accaccaccx\\"","\\"zzzzzzzzzz\\"","\\"tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`simplifyPath\`. \`/a/./b/../../c//d/\` → \`/c/d\`: \`.\` is nothing, \`..\` goes up (above the top nothing happens).

- \`simplifyPath('/a/./b/../../c//d/')\` → \`"/c/d"\`
- \`simplifyPath('/../')\` → \`"/"\``, hi: `Function \`simplifyPath\` likho. \`/a/./b/../../c//d/\` → \`/c/d\`: \`.\` kuch nahi, \`..\` upar (sabse upar kuch nahi hota).

- \`simplifyPath('/a/./b/../../c//d/')\` → \`"/c/d"\`
- \`simplifyPath('/../')\` → \`"/"\`` }, starter: `function simplifyPath(path) {
  
}`, solution: `function simplifyPath(path) {
  const out = [];
  for (const p of path.split('/')) {
    if (p === '..') out.pop();
    else if (p && p !== '.') out.push(p);
  }
  return \`/\${out.join('/')}\`;
}`, test: `return jsx({"f":"simplifyPath","args":["'/a/./b/../../c//d/'","'/../'","'/tea'"]},["\\"/c/d\\"","\\"/\\"","\\"/tea\\""]);` } },
    { exercise: { task: { en: `Write the function \`calcVars\`. Calculate a text with \`+ - * / ( )\` and variables: \`calcVars('2 * (x + 1)', { x: 4 })\`. Unknown variable: \`null\`. No \`eval\`!

- \`calcVars('2 * (x + 1)', { x: 4 })\` → \`10\`
- \`calcVars('10 - 4 - 3', {})\` → \`3\``, hi: `Function \`calcVars\` likho. \`+ - * / ( )\` aur variables wala text calculate karo: \`calcVars('2 * (x + 1)', { x: 4 })\`. Anjaan variable: \`null\`. \`eval\` nahi!

- \`calcVars('2 * (x + 1)', { x: 4 })\` → \`10\`
- \`calcVars('10 - 4 - 3', {})\` → \`3\`` }, starter: `function calcVars(text, vars) {
  
}`, solution: `function calcVars(text, vars) {
  const t = text.match(/\\d+(?:\\.\\d+)?|[a-z]\\w*|[-+*/()]/gi) ?? [];
  let i = 0;
  let unknown = false;
  const small = () => {
    const x = t[i++];
    if (x === '-') return -small();
    if (x === '(') {
      const inner = sum();
      i++;
      return inner;
    }
    if (/^\\d/.test(x)) return Number(x);
    if (!Object.hasOwn(vars, x)) unknown = true;
    return vars[x];
  };
  const product = () => {
    let x = small();
    while (t[i] === '*' || t[i] === '/')
      x = t[i++] === '*' ? x * small() : x / small();
    return x;
  };
  function sum() {
    let x = product();
    while (t[i] === '+' || t[i] === '-')
      x = t[i++] === '+' ? x + product() : x - product();
    return x;
  }
  const result = sum();
  return unknown ? null : result;
}`, test: `return jsx({"f":"calcVars","args":["'2 * (x + 1)', { x: 4 }","'10 - 4 - 3', {}","'y + 1', {}","'-(2 + 3) * 2', {}"],"src":[["!/eval|new Function/","Without \`eval\`","Bina \`eval\`"]]},["10","3","null","-10"]);` } },
    { exercise: { task: { en: `Write the function \`derive\`. The derivative of a polynomial as text: \`'3x^2+2x-5'\` → \`'6x+2'\`; nothing left: \`'0'\`.

- \`derive('3x^2+2x-5')\` → \`"6x+2"\`
- \`derive('7')\` → \`"0"\``, hi: `Function \`derive\` likho. Polynomial ka derivative text mein: \`'3x^2+2x-5'\` → \`'6x+2'\`; kuch na bache: \`'0'\`.

- \`derive('3x^2+2x-5')\` → \`"6x+2"\`
- \`derive('7')\` → \`"0"\`` }, starter: `function derive(text) {
  
}`, solution: `function derive(text) {
  const parts = [];
  for (const [, sign, number, x, power] of text.matchAll(
    /([+-]?)(\\d*)(x?)(?:\\^(\\d+))?/g,
  )) {
    if (!x) continue;
    const p = Number(power ?? 1);
    const f = Number(\`\${sign}\${number || 1}\`) * p;
    const body = p === 1 ? '' : p === 2 ? 'x' : \`x^\${p - 1}\`;
    const shown =
      body && Math.abs(f) === 1 ? (f < 0 ? '-' : '') : String(f);
    parts.push((f > 0 && parts.length ? '+' : '') + shown + body);
  }
  return parts.join('') || '0';
}`, test: `return jsx({"f":"derive","args":["'3x^2+2x-5'","'7'","'x^3-x'","'-2x^4+x'"]},["\\"6x+2\\"","\\"0\\"","\\"3x^2-1\\"","\\"-8x^3+1\\""]);` } },
    { exercise: { task: { en: `Write the function \`cronNext\`. A plan \`'minute hour'\` with \`*\`, numbers and \`*/n\` (\`'*/15 9'\`): the next time \`'HH:MM'\` strictly after \`now\`.

- \`cronNext('*/15 9', '09:10')\` → \`"09:15"\`
- \`cronNext('30 *', '23:45')\` → \`"00:30"\``, hi: `Function \`cronNext\` likho. Plan \`'minute hour'\`, \`*\`, numbers aur \`*/n\` (\`'*/15 9'\`): \`now\` ke baad (barabar nahi) agla time \`'HH:MM'\`.

- \`cronNext('*/15 9', '09:10')\` → \`"09:15"\`
- \`cronNext('30 *', '23:45')\` → \`"00:30"\`` }, starter: `function cronNext(plan, now) {
  
}`, solution: `function cronNext(plan, now) {
  const fits = (rule, x) =>
    rule === '*' ||
    (rule.startsWith('*/')
      ? x % Number(rule.slice(2)) === 0
      : Number(rule) === x);
  const [minute, hour] = plan.split(' ');
  const [h, m] = now.split(':').map(Number);
  for (let t = h * 60 + m + 1; ; t++) {
    const [y, x] = [Math.floor(t / 60) % 24, t % 60];
    if (fits(minute, x) && fits(hour, y))
      return \`\${String(y).padStart(2, '0')}:\${String(x).padStart(2, '0')}\`;
  }
}`, test: `return jsx({"f":"cronNext","args":["'*/15 9', '09:10'","'30 *', '23:45'","'0 0', '12:00'"]},["\\"09:15\\"","\\"00:30\\"","\\"00:00\\""]);` } },
    { exercise: { task: { en: `Write the function \`svgPath\`. Read a drawing path \`'M 0 0 L 10 0 l 0 5 H 2 Z'\`: big letters are absolute, small ones relative; \`H\`/\`h\` only x, \`V\`/\`v\` only y; \`Z\` back to the start. List of points.

- \`svgPath('M 0 0 L 10 0 l 0 5 H 2 Z')\` → \`[[0, 0], [10, 0], [10, 5], [2, 5], [0, 0]]\`
- \`svgPath('M 5 5 v 10 h -5')\` → \`[[5, 5], [5, 15], [0, 15]]\``, hi: `Function \`svgPath\` likho. Drawing path \`'M 0 0 L 10 0 l 0 5 H 2 Z'\` padho: bade letters absolute, chhote relative; \`H\`/\`h\` sirf x, \`V\`/\`v\` sirf y; \`Z\` start par wapas. Points ki list.

- \`svgPath('M 0 0 L 10 0 l 0 5 H 2 Z')\` → \`[[0, 0], [10, 0], [10, 5], [2, 5], [0, 0]]\`
- \`svgPath('M 5 5 v 10 h -5')\` → \`[[5, 5], [5, 15], [0, 15]]\`` }, starter: `function svgPath(path) {
  
}`, solution: `function svgPath(path) {
  const t = path.trim().split(/\\s+/);
  const out = [];
  let [x, y] = [0, 0];
  for (let i = 0; i < t.length;) {
    const kind = t[i++];
    const [dx, dy] = kind === kind.toLowerCase() ? [x, y] : [0, 0];
    const k = kind.toLowerCase();
    if (k === 'z') [x, y] = out[0];
    else if (k === 'h') x = dx + Number(t[i++]);
    else if (k === 'v') y = dy + Number(t[i++]);
    else {
      x = dx + Number(t[i++]);
      y = dy + Number(t[i++]);
    }
    out.push([x, y]);
  }
  return out;
}`, test: `return jsx({"f":"svgPath","args":["'M 0 0 L 10 0 l 0 5 H 2 Z'","'M 5 5 v 10 h -5'"]},["[[0, 0], [10, 0], [10, 5], [2, 5], [0, 0]]","[[5, 5], [5, 15], [0, 15]]"]);` } },
    { exercise: { task: { en: `Write the function \`selectorPower\`. How strong is a CSS selector? \`[ids, classes, tags]\`: \`#x\` counts as id; \`.a\`, \`[href]\`, \`:hover\` as class; \`p\`, \`::before\` as tag.

- \`selectorPower('#menu li.active a:hover')\` → \`[1, 2, 2]\`
- \`selectorPower('p::before')\` → \`[0, 0, 2]\``, hi: `Function \`selectorPower\` likho. CSS selector kitna strong? \`[ids, classes, tags]\`: \`#x\` id; \`.a\`, \`[href]\`, \`:hover\` class; \`p\`, \`::before\` tag.

- \`selectorPower('#menu li.active a:hover')\` → \`[1, 2, 2]\`
- \`selectorPower('p::before')\` → \`[0, 0, 2]\`` }, starter: `function selectorPower(selector) {
  
}`, solution: `function selectorPower(selector) {
  let rest = selector;
  const take = (pattern) => {
    const n = (rest.match(pattern) ?? []).length;
    rest = rest.replace(pattern, ' ');
    return n;
  };
  const pseudo = take(/::[\\w-]+/g);
  const attributes = take(/\\[[^\\]]*\\]/g);
  const ids = take(/#[\\w-]+/g);
  const classes = take(/\\.[\\w-]+|:[\\w-]+/g);
  return [ids, classes + attributes, pseudo + take(/[a-z][\\w-]*/gi)];
}`, test: `return jsx({"f":"selectorPower","args":["'#menu li.active a:hover'","'p::before'","'*'"]},["[1, 2, 2]","[0, 0, 2]","[0, 0, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`assembler\`. A tiny computer: \`['set a 5', 'dec a', 'jnz a -1', 'add b a', 'set b a']\`: \`set r x\`, \`add r x\`, \`dec r\`, \`jnz r n\` (jump \`n\` lines if \`r\` is not 0); \`x\` is a number or a register; all begin with 0. The registers at the end (only used ones).

- \`assembler(['set a 5', 'add b 2', 'dec a', 'jnz a -2'])\` → \`{ a: 0, b: 10 }\`
- \`assembler([])\` → \`{}\``, hi: `Function \`assembler\` likho. Chhota computer: \`set r x\`, \`add r x\`, \`dec r\`, \`jnz r n\` (\`r\` 0 nahi toh \`n\` lines jump); \`x\` number ya register; sab 0 se. Ant ke registers (sirf use hue).

- \`assembler(['set a 5', 'add b 2', 'dec a', 'jnz a -2'])\` → \`{ a: 0, b: 10 }\`
- \`assembler([])\` → \`{}\`` }, starter: `function assembler(lines) {
  
}`, solution: `function assembler(lines) {
  const r = {};
  const value = (x) => (/^-?\\d+$/.test(x) ? Number(x) : (r[x] ?? 0));
  for (let i = 0; i < lines.length; i++) {
    const [op, a, x] = lines[i].split(' ');
    if (op === 'set') r[a] = value(x);
    else if (op === 'add') r[a] = value(a) + value(x);
    else if (op === 'dec') r[a] = value(a) - 1;
    else if (value(a) !== 0) i += Number(x) - 1;
  }
  return r;
}`, test: `return jsx({"f":"assembler","args":["['set a 5', 'add b 2', 'dec a', 'jnz a -2']","[]"]},["{ a: 0, b: 10 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`htmlCheck\`. Are all tags closed in the right order? \`'ok'\`, or the first problem: \`'</b> without <b>'\` / \`'<p> not closed'\`. \`br\`, \`img\`, \`input\` need no end.

- \`htmlCheck('<p>Hi <b>you</b><br></p>')\` → \`"ok"\`
- \`htmlCheck('<p><b></p></b>')\` → \`"<b> not closed"\``, hi: `Function \`htmlCheck\` likho. Kya saare tags sahi order mein band? \`'ok'\`, ya pehla problem: \`'</b> without <b>'\` / \`'<p> not closed'\`. \`br\`, \`img\`, \`input\` ko end nahi chahiye.

- \`htmlCheck('<p>Hi <b>you</b><br></p>')\` → \`"ok"\`
- \`htmlCheck('<p><b></p></b>')\` → \`"<b> not closed"\`` }, starter: `function htmlCheck(html) {
  
}`, solution: `function htmlCheck(html) {
  const alone = new Set(['br', 'img', 'input']);
  const open = [];
  for (const [, slash, tag] of html.matchAll(/<(\\/?)([a-z]\\w*)[^>]*>/gi)) {
    if (alone.has(tag)) continue;
    if (!slash) open.push(tag);
    else if (open.at(-1) === tag) open.pop();
    else
      return open.includes(tag)
        ? \`<\${open.at(-1)}> not closed\`
        : \`</\${tag}> without <\${tag}>\`;
  }
  return open.length ? \`<\${open.at(-1)}> not closed\` : 'ok';
}`, test: `return jsx({"f":"htmlCheck","args":["'<p>Hi <b>you</b><br></p>'","'<p><b></p></b>'","'<div><p></p>'","'</b>'"]},["\\"ok\\"","\\"<b> not closed\\"","\\"<div> not closed\\"","\\"</b> without <b>\\""]);` } },
  ],
};
