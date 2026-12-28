export default {
  id: 'js-ms-json',
  title: { en: 'Read JSON by hand', hi: 'JSON haath se padho' },
  blocks: [
    { en: 'A parser reads a text sign by sign and turns it into a structure. If you can read JSON, you can read any language. The pattern is called *recursive descent*: one function per kind of thing.', hi: 'Parser text sign by sign padhkar structure banata hai. JSON padh sakte ho toh koi bhi language. Pattern ka naam *recursive descent*: har cheez ka ek function.' },
    { exercise: { task: { en: `**Step 1.** Write \`value()\`: looks at the present sign and reads \`true\`, \`false\`, \`null\` or a number (\`-12.5e3\`; with a sticky regular expression \`/…/y\`), otherwise \`fail('Unexpected sign')\` (at the end of the text \`fail('Text ends')\`). \`string\`, \`array\`, \`object\` come later: call them for \`"\`, \`[\`, \`{\`.`, hi: `**Step 1.** \`value()\` likho: abhi ka sign dekhe aur \`true\`, \`false\`, \`null\` ya number padhe (\`-12.5e3\`; sticky regular expression \`/…/y\` se), warna \`fail('Unexpected sign')\` (text khatam ho toh \`fail('Text ends')\`). \`string\`, \`array\`, \`object\` baad mein: \`"\`, \`[\`, \`{\` par unhe bulao.` }, starter: `function parse(text) {
  let i = 0;
  const fail = (what) => {
    throw new SyntaxError(\`\${what} at \${i}\`);
  };
  const space = () => {
    while (' \\n\\t\\r'.includes(text[i] ?? 'x')) i++;
  };

  // Step 1: write here

  space();
  const result = value();
  space();
  if (i < text.length) fail('Something left');
  return result;
}`, solution: `function parse(text) {
  let i = 0;
  const fail = (what) => {
    throw new SyntaxError(\`\${what} at \${i}\`);
  };
  const space = () => {
    while (' \\n\\t\\r'.includes(text[i] ?? 'x')) i++;
  };

  function value() {
    if (i >= text.length) fail('Text ends');
    if (text[i] === '"') return string();
    if (text[i] === '[') return array();
    if (text[i] === '{') return object();
    for (const [word, x] of [
      ['true', true],
      ['false', false],
      ['null', null],
    ]) {
      if (text.startsWith(word, i)) {
        i += word.length;
        return x;
      }
    }
    const number = /-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?/y;
    number.lastIndex = i;
    const m = number.exec(text);
    if (!m) fail('Unexpected sign');
    i = number.lastIndex;
    return Number(m[0]);
  }

  space();
  const result = value();
  space();
  if (i < text.length) fail('Something left');
  return result;
}`, test: `return jsx({"do":[["x","[parse(' true '), parse('null'), parse('-12.5e3'), parse('0.25')]"],["x","['', 'tru', '01', '- 1', '1 2'].map((t) => { try { return parse(t); } catch (e) { return \`\${e.name}: \${e.message}\`; } })"]]},["[true, null, -12500, 0.25]","[\\"SyntaxError: Text ends at 0\\", \\"SyntaxError: Unexpected sign at 0\\", \\"SyntaxError: Something left at 1\\", \\"SyntaxError: Unexpected sign at 0\\", \\"SyntaxError: Something left at 2\\"]"]);` } },
    { exercise: { task: { en: `**Step 2.** \`string()\`: from \`"\` to \`"\` with the escapes \`\\" \\\\ \\/ \\b \\f \\n \\r \\t\` and \`\\u00e9\`; a control character (code below 32) or no end: \`fail('Bad string')\`.`, hi: `**Step 2.** \`string()\`: \`"\` se \`"\` tak, escapes \`\\" \\\\ \\/ \\b \\f \\n \\r \\t\` aur \`\\u00e9\`; control character (code 32 se kam) ya ant nahi: \`fail('Bad string')\`.` }, starter: `function parse(text) {
  let i = 0;
  const fail = (what) => {
    throw new SyntaxError(\`\${what} at \${i}\`);
  };
  const space = () => {
    while (' \\n\\t\\r'.includes(text[i] ?? 'x')) i++;
  };

  function value() {
    if (i >= text.length) fail('Text ends');
    if (text[i] === '"') return string();
    if (text[i] === '[') return array();
    if (text[i] === '{') return object();
    for (const [word, x] of [
      ['true', true],
      ['false', false],
      ['null', null],
    ]) {
      if (text.startsWith(word, i)) {
        i += word.length;
        return x;
      }
    }
    const number = /-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?/y;
    number.lastIndex = i;
    const m = number.exec(text);
    if (!m) fail('Unexpected sign');
    i = number.lastIndex;
    return Number(m[0]);
  }

  // Step 2: write here

  space();
  const result = value();
  space();
  if (i < text.length) fail('Something left');
  return result;
}`, solution: `function parse(text) {
  let i = 0;
  const fail = (what) => {
    throw new SyntaxError(\`\${what} at \${i}\`);
  };
  const space = () => {
    while (' \\n\\t\\r'.includes(text[i] ?? 'x')) i++;
  };

  function value() {
    if (i >= text.length) fail('Text ends');
    if (text[i] === '"') return string();
    if (text[i] === '[') return array();
    if (text[i] === '{') return object();
    for (const [word, x] of [
      ['true', true],
      ['false', false],
      ['null', null],
    ]) {
      if (text.startsWith(word, i)) {
        i += word.length;
        return x;
      }
    }
    const number = /-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?/y;
    number.lastIndex = i;
    const m = number.exec(text);
    if (!m) fail('Unexpected sign');
    i = number.lastIndex;
    return Number(m[0]);
  }

  function string() {
    const escapes = {
      '"': '"',
      '\\\\': '\\\\',
      '/': '/',
      b: '\\b',
      f: '\\f',
      n: '\\n',
      r: '\\r',
      t: '\\t',
    };
    let out = '';
    i++;
    while (text[i] !== '"') {
      if (i >= text.length || text.charCodeAt(i) < 32) fail('Bad string');
      if (text[i] !== '\\\\') {
        out += text[i++];
        continue;
      }
      i++;
      if (text[i] === 'u') {
        const code = text.slice(i + 1, i + 5);
        if (!/^[\\da-f]{4}$/i.test(code)) fail('Bad string');
        out += String.fromCharCode(parseInt(code, 16));
        i += 5;
      } else {
        if (!(text[i] in escapes)) fail('Bad string');
        out += escapes[text[i++]];
      }
    }
    i++;
    return out;
  }

  space();
  const result = value();
  space();
  if (i < text.length) fail('Something left');
  return result;
}`, test: `return jsx({"do":[["x","[parse('\\"tea \\\\\\\\\\"now\\\\\\\\\\"\\\\\\\\n\\"'), parse('\\"caf\\\\\\\\u00e9 \\\\\\\\ud83d\\\\\\\\ude00\\"'), parse('\\"\\"')]"],["x","['\\"abc', '\\"a\\\\\\\\x\\"', '\\"\\\\\\\\u12\\"'].map((t) => { try { return parse(t); } catch (e) { return e.message; } })"]]},["[\\"tea \\\\\\"now\\\\\\"\\\\n\\", \\"café 😀\\", \\"\\"]","[\\"Bad string at 4\\", \\"Bad string at 3\\", \\"Bad string at 2\\"]"]);` } },
    { exercise: { task: { en: `**Step 3.** \`array()\` and \`object()\`: values separated by commas, spaces allowed everywhere, no comma at the end; keys are strings followed by \`:\`. Problems: \`fail('Expected , or ]')\`, \`fail('Expected , or }')\`, \`fail('Expected a key')\`, \`fail('Expected :')\`. The key \`__proto__\` must become an ordinary own property (\`Object.defineProperty\`), otherwise somebody could attack your program with data.`, hi: `**Step 3.** \`array()\` aur \`object()\`: values commas se, spaces kahin bhi, ant mein comma nahi; keys strings, phir \`:\`. Problems: \`fail('Expected , or ]')\`, \`fail('Expected , or }')\`, \`fail('Expected a key')\`, \`fail('Expected :')\`. Key \`__proto__\` saadharan apni property bane (\`Object.defineProperty\`), warna koi data se program par hamla kar sakta hai.` }, starter: `function parse(text) {
  let i = 0;
  const fail = (what) => {
    throw new SyntaxError(\`\${what} at \${i}\`);
  };
  const space = () => {
    while (' \\n\\t\\r'.includes(text[i] ?? 'x')) i++;
  };

  function value() {
    if (i >= text.length) fail('Text ends');
    if (text[i] === '"') return string();
    if (text[i] === '[') return array();
    if (text[i] === '{') return object();
    for (const [word, x] of [
      ['true', true],
      ['false', false],
      ['null', null],
    ]) {
      if (text.startsWith(word, i)) {
        i += word.length;
        return x;
      }
    }
    const number = /-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?/y;
    number.lastIndex = i;
    const m = number.exec(text);
    if (!m) fail('Unexpected sign');
    i = number.lastIndex;
    return Number(m[0]);
  }

  function string() {
    const escapes = {
      '"': '"',
      '\\\\': '\\\\',
      '/': '/',
      b: '\\b',
      f: '\\f',
      n: '\\n',
      r: '\\r',
      t: '\\t',
    };
    let out = '';
    i++;
    while (text[i] !== '"') {
      if (i >= text.length || text.charCodeAt(i) < 32) fail('Bad string');
      if (text[i] !== '\\\\') {
        out += text[i++];
        continue;
      }
      i++;
      if (text[i] === 'u') {
        const code = text.slice(i + 1, i + 5);
        if (!/^[\\da-f]{4}$/i.test(code)) fail('Bad string');
        out += String.fromCharCode(parseInt(code, 16));
        i += 5;
      } else {
        if (!(text[i] in escapes)) fail('Bad string');
        out += escapes[text[i++]];
      }
    }
    i++;
    return out;
  }

  // Step 3: write here

  space();
  const result = value();
  space();
  if (i < text.length) fail('Something left');
  return result;
}`, solution: `function parse(text) {
  let i = 0;
  const fail = (what) => {
    throw new SyntaxError(\`\${what} at \${i}\`);
  };
  const space = () => {
    while (' \\n\\t\\r'.includes(text[i] ?? 'x')) i++;
  };

  function value() {
    if (i >= text.length) fail('Text ends');
    if (text[i] === '"') return string();
    if (text[i] === '[') return array();
    if (text[i] === '{') return object();
    for (const [word, x] of [
      ['true', true],
      ['false', false],
      ['null', null],
    ]) {
      if (text.startsWith(word, i)) {
        i += word.length;
        return x;
      }
    }
    const number = /-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?/y;
    number.lastIndex = i;
    const m = number.exec(text);
    if (!m) fail('Unexpected sign');
    i = number.lastIndex;
    return Number(m[0]);
  }

  function string() {
    const escapes = {
      '"': '"',
      '\\\\': '\\\\',
      '/': '/',
      b: '\\b',
      f: '\\f',
      n: '\\n',
      r: '\\r',
      t: '\\t',
    };
    let out = '';
    i++;
    while (text[i] !== '"') {
      if (i >= text.length || text.charCodeAt(i) < 32) fail('Bad string');
      if (text[i] !== '\\\\') {
        out += text[i++];
        continue;
      }
      i++;
      if (text[i] === 'u') {
        const code = text.slice(i + 1, i + 5);
        if (!/^[\\da-f]{4}$/i.test(code)) fail('Bad string');
        out += String.fromCharCode(parseInt(code, 16));
        i += 5;
      } else {
        if (!(text[i] in escapes)) fail('Bad string');
        out += escapes[text[i++]];
      }
    }
    i++;
    return out;
  }

  function array() {
    const out = [];
    i++;
    space();
    if (text[i] === ']') {
      i++;
      return out;
    }
    for (;;) {
      space();
      out.push(value());
      space();
      if (text[i] === ']') {
        i++;
        return out;
      }
      if (text[i] !== ',') fail('Expected , or ]');
      i++;
    }
  }
  function object() {
    const out = {};
    i++;
    space();
    if (text[i] === '}') {
      i++;
      return out;
    }
    for (;;) {
      space();
      if (text[i] !== '"') fail('Expected a key');
      const key = string();
      space();
      if (text[i] !== ':') fail('Expected :');
      i++;
      space();
      Object.defineProperty(out, key, {
        value: value(),
        enumerable: true,
        writable: true,
        configurable: true,
      });
      space();
      if (text[i] === '}') {
        i++;
        return out;
      }
      if (text[i] !== ',') fail('Expected , or }');
      i++;
    }
  }

  space();
  const result = value();
  space();
  if (i < text.length) fail('Something left');
  return result;
}`, test: `return jsx({"do":[["x","[parse('[1, [2, \\"x\\"], {\\"a\\": [], \\"b\\": {}}]'), parse('{ \\"name\\" : \\"Mia\\" , \\"tags\\":[\\"a\\",\\"b\\"] }')]"],["x","['[1,]', '[1 2]', '{\\"a\\" 1}', '{a: 1}', '{\\"a\\":1,}', '[1'].map((t) => { try { return parse(t); } catch (e) { return e.message; } })"],["x","(() => { const o = parse('{\\"__proto__\\": {\\"admin\\": true}}'); return [o.admin === undefined, Object.keys(o)]; })()"],["x","JSON.stringify(parse(JSON.stringify({ a: [1, null, true, 'x\\"y'], b: { c: -0.5 } })))"]]},["[[1, [2, \\"x\\"], { a: [], b: {} }], { name: \\"Mia\\", tags: [\\"a\\", \\"b\\"] }]","[\\"Unexpected sign at 3\\", \\"Expected , or ] at 3\\", \\"Expected : at 5\\", \\"Expected a key at 1\\", \\"Expected a key at 7\\", \\"Expected , or ] at 2\\"]","[true, [\\"__proto__\\"]]","\\"{\\\\\\"a\\\\\\":[1,null,true,\\\\\\"x\\\\\\\\\\\\\\"y\\\\\\"],\\\\\\"b\\\\\\":{\\\\\\"c\\\\\\":-0.5}}\\""]);` } },
    { exercise: { task: { en: `Write the function \`toJson\`. The way back: write \`JSON.stringify\` for plain data: \`undefined\` and functions disappear in objects and become \`null\` in lists; \`NaN\` and \`Infinity\` become \`null\`; \`toJSON()\` of an object is used (dates!); a circle throws \`TypeError('circle')\`.

- \`toJson({ a: 1, b: undefined, c: [undefined, NaN, 'x"\\n'] })\` → \`"{\\"a\\":1,\\"c\\":[null,null,\\"x\\\\\\"\\\\n\\"]}"\`
- \`toJson(new Date(0))\` → \`"\\"1970-01-01T00:00:00.000Z\\""\``, hi: `Function \`toJson\` likho. Wapas ka raasta: plain data ke liye \`JSON.stringify\` likho: \`undefined\` aur functions objects mein gayab, lists mein \`null\`; \`NaN\`, \`Infinity\` \`null\`; object ka \`toJSON()\` use (dates!); chakkar \`TypeError('circle')\` throw kare.

- \`toJson({ a: 1, b: undefined, c: [undefined, NaN, 'x"\\n'] })\` → \`"{\\"a\\":1,\\"c\\":[null,null,\\"x\\\\\\"\\\\n\\"]}"\`
- \`toJson(new Date(0))\` → \`"\\"1970-01-01T00:00:00.000Z\\""\`` }, starter: `function toJson(value, above = []) {
  
}`, solution: `function toJson(value, above = []) {
  if (typeof value?.toJSON === 'function') value = value.toJSON();
  if (
    value === null ||
    (typeof value === 'number' && !Number.isFinite(value))
  )
    return 'null';
  if (typeof value === 'number' || typeof value === 'boolean')
    return String(value);
  if (typeof value === 'string')
    return \`"\${value.replace(/["\\\\\\u0000-\\u001f]/g, (c) => ({ '"': '\\\\"', '\\\\': '\\\\\\\\', '\\n': '\\\\n', '\\t': '\\\\t', '\\r': '\\\\r' })[c] ?? \`\\\\u\${c.charCodeAt(0).toString(16).padStart(4, '0')}\`)}"\`;
  if (typeof value !== 'object') return undefined;
  if (above.includes(value)) throw new TypeError('circle');
  const path = [...above, value];
  if (Array.isArray(value))
    return \`[\${value.map((x) => toJson(x, path) ?? 'null').join(',')}]\`;
  const parts = Object.entries(value).flatMap(([k, x]) => {
    const text = toJson(x, path);
    return text === undefined ? [] : [\`\${toJson(k)}:\${text}\`];
  });
  return \`{\${parts.join(',')}}\`;
}`, test: `return jsx({"f":"toJson","args":["{ a: 1, b: undefined, c: [undefined, NaN, 'x\\"\\\\n'] }","new Date(0)","[[], {}, null, true]","(() => { const o = {}; o.me = o; return o; })()"]},["\\"{\\\\\\"a\\\\\\":1,\\\\\\"c\\\\\\":[null,null,\\\\\\"x\\\\\\\\\\\\\\"\\\\\\\\n\\\\\\"]}\\"","\\"\\\\\\"1970-01-01T00:00:00.000Z\\\\\\"\\"","\\"[[],{},null,true]\\"","throws TypeError"]);` } },
  ],
};
