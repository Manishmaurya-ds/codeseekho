export default {
  id: 'js-ms-lang',
  title: { en: 'Your own programming language', hi: 'Apni programming language' },
  blocks: [
    { en: 'Three stations, the same in every language of the world: **tokens** (words) → **tree** (meaning) → **run**. At the end your language can calculate, decide, repeat and has functions with closures.', hi: 'Teen station, duniya ki har language mein same: **tokens** (words) → **tree** (matlab) → **chalana**. Ant mein tumhari language calculate, decide, repeat karegi aur closures wale functions honge.' },
    { exercise: { task: { en: `**Step 1.** \`tokens(code)\`: a list of texts: numbers (\`3.5\`), names (\`count\`), strings with their quotes (\`"hi"\`), operators (\`== != <= >= && ||\` as one, otherwise single signs \`+ - * / % < > = ! ( ) { } , ;\`). Spaces and comments (\`# …\` up to the end of the line) disappear. A foreign sign: \`throw Error('What is @?')\`.`, hi: `**Step 1.** \`tokens(code)\`: texts ki list: numbers (\`3.5\`), naam (\`count\`), strings quotes samet (\`"hi"\`), operators (\`== != <= >= && ||\` ek saath, warna akele \`+ - * / % < > = ! ( ) { } , ;\`). Spaces aur comments (\`# …\` line ke ant tak) gayab. Anjaan sign: \`throw Error('What is @?')\`.` }, starter: '// Step 1: write here', solution: `function tokens(code) {
  const pattern =
    /\\s+|#.*|(\\d+(?:\\.\\d+)?|[A-Za-z_]\\w*|"[^"]*"|==|!=|<=|>=|&&|\\|\\||[-+*/%<>=!(){},;])|(.)/g;
  const out = [];
  for (const [, token, odd] of code.matchAll(pattern)) {
    if (odd) throw Error(\`What is \${odd}?\`);
    if (token) out.push(token);
  }
  return out;
}`, test: `return jsx({"do":[["x","[tokens('let x=3.5; # tea\\\\nif (x >= 2 && !y) { say(\\"hi there\\"); }'), (() => { try { return tokens('a @ b'); } catch (e) { return e.message; } })()]"]]},["[[\\"let\\", \\"x\\", \\"=\\", \\"3.5\\", \\";\\", \\"if\\", \\"(\\", \\"x\\", \\">=\\", \\"2\\", \\"&&\\", \\"!\\", \\"y\\", \\")\\", \\"{\\", \\"say\\", \\"(\\", \\"\\\\\\"hi there\\\\\\"\\", \\")\\", \\";\\", \\"}\\"], \\"What is @?\\"]"]);` } },
    { exercise: { task: { en: `**Step 2.** \`tree(list)\`: a parser for **expressions** with the usual order: \`||\`, \`&&\`, \`== !=\`, \`< > <= >=\`, \`+ -\`, \`* / %\`, then \`!x\`, \`-x\`, then calls \`f(a, b)\`, numbers, strings, names, \`true\`, \`false\`, brackets. Nodes: \`['num', 3]\`, \`['str', 'hi']\`, \`['name', 'x']\`, \`['op', '+', left, right]\`, \`['not', x]\`, \`['call', f, [args]]\`, \`-x\` as \`['op', '-', ['num', 0], x]\`. Give an object \`{ expr, peek, take }\`, so that the next step can use it.`, hi: `**Step 2.** \`tree(list)\`: **expressions** ka parser, normal order: \`||\`, \`&&\`, \`== !=\`, \`< > <= >=\`, \`+ -\`, \`* / %\`, phir \`!x\`, \`-x\`, phir calls \`f(a, b)\`, numbers, strings, naam, \`true\`, \`false\`, brackets. Nodes: \`['num', 3]\`, \`['str', 'hi']\`, \`['name', 'x']\`, \`['op', '+', left, right]\`, \`['not', x]\`, \`['call', f, [args]]\`, \`-x\` = \`['op', '-', ['num', 0], x]\`. Object \`{ expr, peek, take }\` do, agle step ke liye.` }, starter: `function tokens(code) {
  const pattern =
    /\\s+|#.*|(\\d+(?:\\.\\d+)?|[A-Za-z_]\\w*|"[^"]*"|==|!=|<=|>=|&&|\\|\\||[-+*/%<>=!(){},;])|(.)/g;
  const out = [];
  for (const [, token, odd] of code.matchAll(pattern)) {
    if (odd) throw Error(\`What is \${odd}?\`);
    if (token) out.push(token);
  }
  return out;
}

// Step 2: write here`, solution: `function tokens(code) {
  const pattern =
    /\\s+|#.*|(\\d+(?:\\.\\d+)?|[A-Za-z_]\\w*|"[^"]*"|==|!=|<=|>=|&&|\\|\\||[-+*/%<>=!(){},;])|(.)/g;
  const out = [];
  for (const [, token, odd] of code.matchAll(pattern)) {
    if (odd) throw Error(\`What is \${odd}?\`);
    if (token) out.push(token);
  }
  return out;
}

const LEVELS = [
  ['||'],
  ['&&'],
  ['==', '!='],
  ['<', '>', '<=', '>='],
  ['+', '-'],
  ['*', '/', '%'],
];
function tree(list) {
  let i = 0;
  const peek = () => list[i];
  const take = (want) => {
    if (i >= list.length || (want && list[i] !== want))
      throw Error(
        \`Expected \${want ?? 'more'}, found \${list[i] ?? 'the end'}\`,
      );
    return list[i++];
  };
  function expr(level = 0) {
    if (level === LEVELS.length) return small();
    let left = expr(level + 1);
    while (LEVELS[level].includes(peek()))
      left = ['op', take(), left, expr(level + 1)];
    return left;
  }
  function small() {
    if (peek() === '!') {
      take();
      return ['not', small()];
    }
    if (peek() === '-') {
      take();
      return ['op', '-', ['num', 0], small()];
    }
    let node = atom();
    while (peek() === '(') {
      take();
      const args = [];
      while (peek() !== ')') {
        args.push(expr());
        if (peek() !== ')') take(',');
      }
      take(')');
      node = ['call', node, args];
    }
    return node;
  }
  function atom() {
    const t = take();
    if (t === '(') {
      const inside = expr();
      take(')');
      return inside;
    }
    if (/^\\d/.test(t)) return ['num', Number(t)];
    if (t[0] === '"') return ['str', t.slice(1, -1)];
    if (t === 'true' || t === 'false') return ['bool', t === 'true'];
    if (/^[A-Za-z_]/.test(t)) return ['name', t];
    throw Error(\`Unexpected \${t}\`);
  }
  return { expr, peek, take };
}`, test: `return jsx({"do":[["x","[tree(tokens('1 + 2 * 3')).expr(), tree(tokens('(1 + 2) * -x')).expr(), tree(tokens('!done && f(1, \\"a\\")')).expr(), tree(tokens('8 - 3 - 2')).expr()]"],["x","['1 +', '(1', '* 2'].map((t) => { try { return tree(tokens(t)).expr(); } catch (e) { return e.message; } })"]]},["[[\\"op\\", \\"+\\", [\\"num\\", 1], [\\"op\\", \\"*\\", [\\"num\\", 2], [\\"num\\", 3]]], [\\"op\\", \\"*\\", [\\"op\\", \\"+\\", [\\"num\\", 1], [\\"num\\", 2]], [\\"op\\", \\"-\\", [\\"num\\", 0], [\\"name\\", \\"x\\"]]], [\\"op\\", \\"&&\\", [\\"not\\", [\\"name\\", \\"done\\"]], [\\"call\\", [\\"name\\", \\"f\\"], [[\\"num\\", 1], [\\"str\\", \\"a\\"]]]], [\\"op\\", \\"-\\", [\\"op\\", \\"-\\", [\\"num\\", 8], [\\"num\\", 3]], [\\"num\\", 2]]]","[\\"Expected more, found the end\\", \\"Expected ), found the end\\", \\"Unexpected *\\"]"]);` } },
    { exercise: { task: { en: `**Step 3.** \`program(code)\`: a list of statements: \`let x = 5;\` → \`['let', 'x', expr]\`, \`x = 5;\` → \`['set', 'x', expr]\`, \`if (c) { … } else { … }\` → \`['if', c, [then], [else]]\` (no \`else\`: \`[]\`), \`while (c) { … }\` → \`['while', c, [body]]\`, \`fn add(a, b) { … }\` → \`['fn', 'add', ['a', 'b'], [body]]\`, \`return expr;\` → \`['return', expr]\`, otherwise \`['do', expr]\`.`, hi: `**Step 3.** \`program(code)\`: statements ki list: \`let x = 5;\` → \`['let', 'x', expr]\`, \`x = 5;\` → \`['set', 'x', expr]\`, \`if (c) { … } else { … }\` → \`['if', c, [then], [else]]\` (\`else\` nahi: \`[]\`), \`while (c) { … }\` → \`['while', c, [body]]\`, \`fn add(a, b) { … }\` → \`['fn', 'add', ['a', 'b'], [body]]\`, \`return expr;\` → \`['return', expr]\`, warna \`['do', expr]\`.` }, starter: `function tokens(code) {
  const pattern =
    /\\s+|#.*|(\\d+(?:\\.\\d+)?|[A-Za-z_]\\w*|"[^"]*"|==|!=|<=|>=|&&|\\|\\||[-+*/%<>=!(){},;])|(.)/g;
  const out = [];
  for (const [, token, odd] of code.matchAll(pattern)) {
    if (odd) throw Error(\`What is \${odd}?\`);
    if (token) out.push(token);
  }
  return out;
}

const LEVELS = [
  ['||'],
  ['&&'],
  ['==', '!='],
  ['<', '>', '<=', '>='],
  ['+', '-'],
  ['*', '/', '%'],
];
function tree(list) {
  let i = 0;
  const peek = () => list[i];
  const take = (want) => {
    if (i >= list.length || (want && list[i] !== want))
      throw Error(
        \`Expected \${want ?? 'more'}, found \${list[i] ?? 'the end'}\`,
      );
    return list[i++];
  };
  function expr(level = 0) {
    if (level === LEVELS.length) return small();
    let left = expr(level + 1);
    while (LEVELS[level].includes(peek()))
      left = ['op', take(), left, expr(level + 1)];
    return left;
  }
  function small() {
    if (peek() === '!') {
      take();
      return ['not', small()];
    }
    if (peek() === '-') {
      take();
      return ['op', '-', ['num', 0], small()];
    }
    let node = atom();
    while (peek() === '(') {
      take();
      const args = [];
      while (peek() !== ')') {
        args.push(expr());
        if (peek() !== ')') take(',');
      }
      take(')');
      node = ['call', node, args];
    }
    return node;
  }
  function atom() {
    const t = take();
    if (t === '(') {
      const inside = expr();
      take(')');
      return inside;
    }
    if (/^\\d/.test(t)) return ['num', Number(t)];
    if (t[0] === '"') return ['str', t.slice(1, -1)];
    if (t === 'true' || t === 'false') return ['bool', t === 'true'];
    if (/^[A-Za-z_]/.test(t)) return ['name', t];
    throw Error(\`Unexpected \${t}\`);
  }
  return { expr, peek, take };
}

// Step 3: write here`, solution: `function tokens(code) {
  const pattern =
    /\\s+|#.*|(\\d+(?:\\.\\d+)?|[A-Za-z_]\\w*|"[^"]*"|==|!=|<=|>=|&&|\\|\\||[-+*/%<>=!(){},;])|(.)/g;
  const out = [];
  for (const [, token, odd] of code.matchAll(pattern)) {
    if (odd) throw Error(\`What is \${odd}?\`);
    if (token) out.push(token);
  }
  return out;
}

const LEVELS = [
  ['||'],
  ['&&'],
  ['==', '!='],
  ['<', '>', '<=', '>='],
  ['+', '-'],
  ['*', '/', '%'],
];
function tree(list) {
  let i = 0;
  const peek = () => list[i];
  const take = (want) => {
    if (i >= list.length || (want && list[i] !== want))
      throw Error(
        \`Expected \${want ?? 'more'}, found \${list[i] ?? 'the end'}\`,
      );
    return list[i++];
  };
  function expr(level = 0) {
    if (level === LEVELS.length) return small();
    let left = expr(level + 1);
    while (LEVELS[level].includes(peek()))
      left = ['op', take(), left, expr(level + 1)];
    return left;
  }
  function small() {
    if (peek() === '!') {
      take();
      return ['not', small()];
    }
    if (peek() === '-') {
      take();
      return ['op', '-', ['num', 0], small()];
    }
    let node = atom();
    while (peek() === '(') {
      take();
      const args = [];
      while (peek() !== ')') {
        args.push(expr());
        if (peek() !== ')') take(',');
      }
      take(')');
      node = ['call', node, args];
    }
    return node;
  }
  function atom() {
    const t = take();
    if (t === '(') {
      const inside = expr();
      take(')');
      return inside;
    }
    if (/^\\d/.test(t)) return ['num', Number(t)];
    if (t[0] === '"') return ['str', t.slice(1, -1)];
    if (t === 'true' || t === 'false') return ['bool', t === 'true'];
    if (/^[A-Za-z_]/.test(t)) return ['name', t];
    throw Error(\`Unexpected \${t}\`);
  }
  return { expr, peek, take };
}

function program(code) {
  const list = tokens(code);
  const { expr, peek, take } = tree(list);
  const end = (node) => {
    take(';');
    return node;
  };
  function block() {
    take('{');
    const out = [];
    while (peek() !== '}') out.push(statement());
    take('}');
    return out;
  }
  function condition() {
    take('(');
    const c = expr();
    take(')');
    return c;
  }
  function statement() {
    switch (peek()) {
      case 'let': {
        take();
        const name = take();
        take('=');
        return end(['let', name, expr()]);
      }
      case 'if': {
        take();
        const c = condition();
        const then = block();
        if (peek() !== 'else') return ['if', c, then, []];
        take();
        return ['if', c, then, peek() === 'if' ? [statement()] : block()];
      }
      case 'while':
        take();
        return ['while', condition(), block()];
      case 'fn': {
        take();
        const name = take();
        const params = [];
        take('(');
        while (peek() !== ')') {
          params.push(take());
          if (peek() !== ')') take(',');
        }
        take(')');
        return ['fn', name, params, block()];
      }
      case 'return':
        take();
        return end(['return', expr()]);
      default: {
        const left = expr();
        if (peek() !== '=') return end(['do', left]);
        if (left[0] !== 'name') throw Error('Only names can be set');
        take();
        return end(['set', left[1], expr()]);
      }
    }
  }
  const out = [];
  while (peek() !== undefined) out.push(statement());
  return out;
}`, test: `return jsx({"do":[["x","program('let x = 1; while (x < 9) { x = x * 2; } fn f(a, b) { return a; } if (x) { say(x); } else { }')"],["x","(() => { try { return program('let x = 1'); } catch (e) { return e.message; } })()"]]},["[[\\"let\\", \\"x\\", [\\"num\\", 1]], [\\"while\\", [\\"op\\", \\"<\\", [\\"name\\", \\"x\\"], [\\"num\\", 9]], [[\\"set\\", \\"x\\", [\\"op\\", \\"*\\", [\\"name\\", \\"x\\"], [\\"num\\", 2]]]]], [\\"fn\\", \\"f\\", [\\"a\\", \\"b\\"], [[\\"return\\", [\\"name\\", \\"a\\"]]]], [\\"if\\", [\\"name\\", \\"x\\"], [[\\"do\\", [\\"call\\", [\\"name\\", \\"say\\"], [[\\"name\\", \\"x\\"]]]]], []]]","\\"Expected ;, found the end\\""]);` } },
    { exercise: { task: { en: `**Step 4.** \`run(code)\`: runs the program and gives the list of everything that \`say(…)\` printed. Variables live in scopes (\`Object.create(outer)\` or a chain of maps): a block and a function call make a new one; functions see the scope in which they were **written** (closure); \`set\` changes the variable where it was made. Unknown name: \`Error('x is unknown')\`. \`&&\` and \`||\` stop early.`, hi: `**Step 4.** \`run(code)\`: program chalaye aur \`say(…)\` ne jo bhi print kiya uski list de. Variables scopes mein (\`Object.create(outer)\` ya maps ki chain): block aur function call naya scope; functions us scope ko dekhein jahan **likhe** gaye (closure); \`set\` wahin badle jahan bana. Anjaan naam: \`Error('x is unknown')\`. \`&&\`, \`||\` jaldi rukein.` }, starter: `function tokens(code) {
  const pattern =
    /\\s+|#.*|(\\d+(?:\\.\\d+)?|[A-Za-z_]\\w*|"[^"]*"|==|!=|<=|>=|&&|\\|\\||[-+*/%<>=!(){},;])|(.)/g;
  const out = [];
  for (const [, token, odd] of code.matchAll(pattern)) {
    if (odd) throw Error(\`What is \${odd}?\`);
    if (token) out.push(token);
  }
  return out;
}

const LEVELS = [
  ['||'],
  ['&&'],
  ['==', '!='],
  ['<', '>', '<=', '>='],
  ['+', '-'],
  ['*', '/', '%'],
];
function tree(list) {
  let i = 0;
  const peek = () => list[i];
  const take = (want) => {
    if (i >= list.length || (want && list[i] !== want))
      throw Error(
        \`Expected \${want ?? 'more'}, found \${list[i] ?? 'the end'}\`,
      );
    return list[i++];
  };
  function expr(level = 0) {
    if (level === LEVELS.length) return small();
    let left = expr(level + 1);
    while (LEVELS[level].includes(peek()))
      left = ['op', take(), left, expr(level + 1)];
    return left;
  }
  function small() {
    if (peek() === '!') {
      take();
      return ['not', small()];
    }
    if (peek() === '-') {
      take();
      return ['op', '-', ['num', 0], small()];
    }
    let node = atom();
    while (peek() === '(') {
      take();
      const args = [];
      while (peek() !== ')') {
        args.push(expr());
        if (peek() !== ')') take(',');
      }
      take(')');
      node = ['call', node, args];
    }
    return node;
  }
  function atom() {
    const t = take();
    if (t === '(') {
      const inside = expr();
      take(')');
      return inside;
    }
    if (/^\\d/.test(t)) return ['num', Number(t)];
    if (t[0] === '"') return ['str', t.slice(1, -1)];
    if (t === 'true' || t === 'false') return ['bool', t === 'true'];
    if (/^[A-Za-z_]/.test(t)) return ['name', t];
    throw Error(\`Unexpected \${t}\`);
  }
  return { expr, peek, take };
}

function program(code) {
  const list = tokens(code);
  const { expr, peek, take } = tree(list);
  const end = (node) => {
    take(';');
    return node;
  };
  function block() {
    take('{');
    const out = [];
    while (peek() !== '}') out.push(statement());
    take('}');
    return out;
  }
  function condition() {
    take('(');
    const c = expr();
    take(')');
    return c;
  }
  function statement() {
    switch (peek()) {
      case 'let': {
        take();
        const name = take();
        take('=');
        return end(['let', name, expr()]);
      }
      case 'if': {
        take();
        const c = condition();
        const then = block();
        if (peek() !== 'else') return ['if', c, then, []];
        take();
        return ['if', c, then, peek() === 'if' ? [statement()] : block()];
      }
      case 'while':
        take();
        return ['while', condition(), block()];
      case 'fn': {
        take();
        const name = take();
        const params = [];
        take('(');
        while (peek() !== ')') {
          params.push(take());
          if (peek() !== ')') take(',');
        }
        take(')');
        return ['fn', name, params, block()];
      }
      case 'return':
        take();
        return end(['return', expr()]);
      default: {
        const left = expr();
        if (peek() !== '=') return end(['do', left]);
        if (left[0] !== 'name') throw Error('Only names can be set');
        take();
        return end(['set', left[1], expr()]);
      }
    }
  }
  const out = [];
  while (peek() !== undefined) out.push(statement());
  return out;
}

// Step 4: write here`, solution: `function tokens(code) {
  const pattern =
    /\\s+|#.*|(\\d+(?:\\.\\d+)?|[A-Za-z_]\\w*|"[^"]*"|==|!=|<=|>=|&&|\\|\\||[-+*/%<>=!(){},;])|(.)/g;
  const out = [];
  for (const [, token, odd] of code.matchAll(pattern)) {
    if (odd) throw Error(\`What is \${odd}?\`);
    if (token) out.push(token);
  }
  return out;
}

const LEVELS = [
  ['||'],
  ['&&'],
  ['==', '!='],
  ['<', '>', '<=', '>='],
  ['+', '-'],
  ['*', '/', '%'],
];
function tree(list) {
  let i = 0;
  const peek = () => list[i];
  const take = (want) => {
    if (i >= list.length || (want && list[i] !== want))
      throw Error(
        \`Expected \${want ?? 'more'}, found \${list[i] ?? 'the end'}\`,
      );
    return list[i++];
  };
  function expr(level = 0) {
    if (level === LEVELS.length) return small();
    let left = expr(level + 1);
    while (LEVELS[level].includes(peek()))
      left = ['op', take(), left, expr(level + 1)];
    return left;
  }
  function small() {
    if (peek() === '!') {
      take();
      return ['not', small()];
    }
    if (peek() === '-') {
      take();
      return ['op', '-', ['num', 0], small()];
    }
    let node = atom();
    while (peek() === '(') {
      take();
      const args = [];
      while (peek() !== ')') {
        args.push(expr());
        if (peek() !== ')') take(',');
      }
      take(')');
      node = ['call', node, args];
    }
    return node;
  }
  function atom() {
    const t = take();
    if (t === '(') {
      const inside = expr();
      take(')');
      return inside;
    }
    if (/^\\d/.test(t)) return ['num', Number(t)];
    if (t[0] === '"') return ['str', t.slice(1, -1)];
    if (t === 'true' || t === 'false') return ['bool', t === 'true'];
    if (/^[A-Za-z_]/.test(t)) return ['name', t];
    throw Error(\`Unexpected \${t}\`);
  }
  return { expr, peek, take };
}

function program(code) {
  const list = tokens(code);
  const { expr, peek, take } = tree(list);
  const end = (node) => {
    take(';');
    return node;
  };
  function block() {
    take('{');
    const out = [];
    while (peek() !== '}') out.push(statement());
    take('}');
    return out;
  }
  function condition() {
    take('(');
    const c = expr();
    take(')');
    return c;
  }
  function statement() {
    switch (peek()) {
      case 'let': {
        take();
        const name = take();
        take('=');
        return end(['let', name, expr()]);
      }
      case 'if': {
        take();
        const c = condition();
        const then = block();
        if (peek() !== 'else') return ['if', c, then, []];
        take();
        return ['if', c, then, peek() === 'if' ? [statement()] : block()];
      }
      case 'while':
        take();
        return ['while', condition(), block()];
      case 'fn': {
        take();
        const name = take();
        const params = [];
        take('(');
        while (peek() !== ')') {
          params.push(take());
          if (peek() !== ')') take(',');
        }
        take(')');
        return ['fn', name, params, block()];
      }
      case 'return':
        take();
        return end(['return', expr()]);
      default: {
        const left = expr();
        if (peek() !== '=') return end(['do', left]);
        if (left[0] !== 'name') throw Error('Only names can be set');
        take();
        return end(['set', left[1], expr()]);
      }
    }
  }
  const out = [];
  while (peek() !== undefined) out.push(statement());
  return out;
}

function run(code) {
  const printed = [];
  const OPS = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => a / b,
    '%': (a, b) => a % b,
    '==': (a, b) => a === b,
    '!=': (a, b) => a !== b,
    '<': (a, b) => a < b,
    '>': (a, b) => a > b,
    '<=': (a, b) => a <= b,
    '>=': (a, b) => a >= b,
  };
  const home = (scope, name) => {
    for (let s = scope; s; s = s.outer) if (s.vars.has(name)) return s.vars;
    throw Error(\`\${name} is unknown\`);
  };
  const inside = (outer) => ({ vars: new Map(), outer });
  function value(node, scope) {
    const [kind, a, b, c] = node;
    if (kind === 'num' || kind === 'str' || kind === 'bool') return a;
    if (kind === 'name') return home(scope, a).get(a);
    if (kind === 'not') return !value(a, scope);
    if (kind === 'call')
      return value(a, scope)(...b.map((x) => value(x, scope)));
    if (a === '&&') return value(b, scope) && value(c, scope);
    if (a === '||') return value(b, scope) || value(c, scope);
    return OPS[a](value(b, scope), value(c, scope));
  }
  // gives { result } as soon as a \`return\` was met
  function all(list, scope) {
    for (const node of list) {
      const done = one(node, scope);
      if (done) return done;
    }
  }
  function one([kind, a, b, c], scope) {
    if (kind === 'let') scope.vars.set(a, value(b, scope));
    else if (kind === 'set') home(scope, a).set(a, value(b, scope));
    else if (kind === 'do') value(a, scope);
    else if (kind === 'return') return { result: value(a, scope) };
    else if (kind === 'if')
      return all(value(a, scope) ? b : c, inside(scope));
    else if (kind === 'while') {
      while (value(a, scope)) {
        const done = all(b, inside(scope));
        if (done) return done;
      }
    } else {
      scope.vars.set(a, (...args) => {
        const own = inside(scope);
        b.forEach((p, i) => own.vars.set(p, args[i]));
        return all(c, own)?.result;
      });
    }
  }
  const global = inside(null);
  global.vars.set('say', (x) => printed.push(x));
  all(program(code), global);
  return printed;
}`, test: `return jsx({"do":[["x","run('let i = 1; let s = 0; while (i <= 10) { s = s + i; i = i + 1; } say(s); say(\\"tea\\" + 5);')"],["x","run('fn fib(n) { if (n < 2) { return n; } return fib(n - 1) + fib(n - 2); } say(fib(15));')"],["x","run('fn counter() { let n = 0; fn next() { n = n + 1; return n; } return next; } let a = counter(); let b = counter(); a(); a(); say(a()); say(b());')"],["x","[run('let x = 1; if (true) { let x = 2; say(x); } say(x); say(false && nothing);'), (() => { try { return run('say(tea);'); } catch (e) { return e.message; } })()]"]]},["[55, \\"tea5\\"]","[610]","[3, 1]","[[2, 1, false], \\"tea is unknown\\"]"]);` } },
  ],
};
