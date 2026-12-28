export default {
  id: 'js-ms-template',
  title: { en: 'A template engine', hi: 'Template engine' },
  blocks: [
    { exercise: { task: { en: `**Step 1.** \`split(text)\`: \`'Hi {{name}}{{#if ok}}!{{/if}}'\` → \`[['text', 'Hi '], ['value', 'name'], ['if', 'ok'], ['text', '!'], ['end', 'if']]\`; also \`{{{raw}}}\` → \`['raw', 'raw']\`, \`{{#each items}}\` → \`['each', 'items']\`, \`{{else}}\` → \`['else', '']\`. No empty texts.`, hi: `**Step 1.** \`split(text)\`: \`'Hi {{name}}{{#if ok}}!{{/if}}'\` → \`[['text', 'Hi '], ['value', 'name'], ['if', 'ok'], ['text', '!'], ['end', 'if']]\`; aur \`{{{raw}}}\` → \`['raw', 'raw']\`, \`{{#each items}}\` → \`['each', 'items']\`, \`{{else}}\` → \`['else', '']\`. Khaali texts nahi.` }, starter: '// Step 1: write here', solution: `function split(text) {
  return text
    .split(/(\\{\\{\\{.+?\\}\\}\\}|\\{\\{.+?\\}\\})/)
    .filter(Boolean)
    .map((t) => {
      if (t.startsWith('{{{')) return ['raw', t.slice(3, -3).trim()];
      if (!t.startsWith('{{')) return ['text', t];
      const inside = t.slice(2, -2).trim();
      if (inside === 'else') return ['else', ''];
      if (inside[0] === '/') return ['end', inside.slice(1)];
      const block = inside.match(/^#(\\w+)\\s+(.+)$/);
      return block ? [block[1], block[2]] : ['value', inside];
    });
}`, test: `return jsx({"do":[["x","split('Hi {{name}}{{#if ok}}!{{else}}?{{/if}} {{{ html }}}{{#each a.b}}x{{/each}}')"]]},["[[\\"text\\", \\"Hi \\"], [\\"value\\", \\"name\\"], [\\"if\\", \\"ok\\"], [\\"text\\", \\"!\\"], [\\"else\\", \\"\\"], [\\"text\\", \\"?\\"], [\\"end\\", \\"if\\"], [\\"text\\", \\" \\"], [\\"raw\\", \\"html\\"], [\\"each\\", \\"a.b\\"], [\\"text\\", \\"x\\"], [\\"end\\", \\"each\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** `render(text, data)`: `value` made safe (`& < > "`), `raw` as it is, `if`/`else`, `each` (inside `this` is the element, its own properties are found first, `@index` counts from 0); paths such as `user.address.city`; missing values become empty. Nested blocks work.', hi: '**Step 2.** `render(text, data)`: `value` safe (`& < > "`), `raw` waisa hi, `if`/`else`, `each` (andar `this` element, uski apni properties pehle, `@index` 0 se); `user.address.city` jaise paths; missing khaali. Blocks ke andar blocks chalein.' }, starter: `function split(text) {
  return text
    .split(/(\\{\\{\\{.+?\\}\\}\\}|\\{\\{.+?\\}\\})/)
    .filter(Boolean)
    .map((t) => {
      if (t.startsWith('{{{')) return ['raw', t.slice(3, -3).trim()];
      if (!t.startsWith('{{')) return ['text', t];
      const inside = t.slice(2, -2).trim();
      if (inside === 'else') return ['else', ''];
      if (inside[0] === '/') return ['end', inside.slice(1)];
      const block = inside.match(/^#(\\w+)\\s+(.+)$/);
      return block ? [block[1], block[2]] : ['value', inside];
    });
}

// Step 2: write here`, solution: `function split(text) {
  return text
    .split(/(\\{\\{\\{.+?\\}\\}\\}|\\{\\{.+?\\}\\})/)
    .filter(Boolean)
    .map((t) => {
      if (t.startsWith('{{{')) return ['raw', t.slice(3, -3).trim()];
      if (!t.startsWith('{{')) return ['text', t];
      const inside = t.slice(2, -2).trim();
      if (inside === 'else') return ['else', ''];
      if (inside[0] === '/') return ['end', inside.slice(1)];
      const block = inside.match(/^#(\\w+)\\s+(.+)$/);
      return block ? [block[1], block[2]] : ['value', inside];
    });
}

function render(text, data) {
  const list = split(text);
  let i = 0;
  // reads up to the closing block and makes a tree
  function block() {
    const main = [];
    let other = null;
    while (i < list.length) {
      const [kind, arg] = list[i++];
      if (kind === 'end') break;
      if (kind === 'else') other = [];
      else
        (other ?? main).push(
          kind === 'if' || kind === 'each'
            ? [kind, arg, block()]
            : [kind, arg],
        );
    }
    return { main, other: other ?? [] };
  }
  const safe = (x) =>
    String(x).replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );
  const find = (path, scopes) => {
    if (path === 'this') return scopes[0].this;
    const [first, ...rest] = path.split('.');
    const scope =
      first === 'this'
        ? { this: scopes[0].this }
        : scopes.find(
            (s) => s[first] !== undefined || s.this?.[first] !== undefined,
          );
    return rest.reduce(
      (v, k) => v?.[k],
      scope?.[first] ?? scope?.this?.[first],
    );
  };
  const draw = (nodes, scopes) =>
    nodes
      .map(([kind, arg, inner]) => {
        if (kind === 'text') return arg;
        const v = find(arg, scopes);
        if (kind === 'value') return safe(v ?? '');
        if (kind === 'raw') return v ?? '';
        if (kind === 'if')
          return draw(
            v && !(Array.isArray(v) && !v.length)
              ? inner.main
              : inner.other,
            scopes,
          );
        if (!v?.length) return draw(inner.other, scopes);
        return v
          .map((x, n) =>
            draw(inner.main, [{ this: x, '@index': n }, ...scopes]),
          )
          .join('');
      })
      .join('');
  return draw(block().main, [{ this: data }]);
}`, test: `return jsx({"do":[["x","render('{{user.name}} <{{x}}> {{{x}}}{{nothing}}', { user: { name: 'Mia' }, x: '<b>' })"],["x","render('{{#each items}}{{@index}}:{{name}}{{#if new}}*{{/if}} of {{shop}};{{/each}}', { shop: 'Bazaar', items: [{ name: 'Tea', new: true }, { name: 'Milk' }] })"],["x","[render('{{#each a}}{{this}},{{else}}none{{/each}}', { a: [1, 2] }), render('{{#each a}}{{this}},{{else}}none{{/each}}', { a: [] }), render('{{#if a}}y{{else}}n{{/if}}', { a: 0 })]"]]},["\\"Mia <&lt;b&gt;> <b>\\"","\\"0:Tea* of Bazaar;1:Milk of Bazaar;\\"","[\\"1,2,\\", \\"none\\", \\"n\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** Helpers: `helpers.upper = (x) => …` can be used as `{{upper name}}` or with several arguments `{{money price "₹"}}` (quoted texts and numbers are constants). Put a function `resolve(arg, get)` around the lookup: `get(path)` finds a path. Used by `render2(text, data)`, which first replaces all helper calls outside of blocks and then calls `render`.', hi: '**Step 3.** Helpers: `helpers.upper = (x) => …` ko `{{upper name}}` ya kai arguments se `{{money price "₹"}}` (quotes wale texts aur numbers constant). `render2(text, data)` pehle blocks ke bahar saare helper calls badle, phir `render` bulaye.' }, starter: `function split(text) {
  return text
    .split(/(\\{\\{\\{.+?\\}\\}\\}|\\{\\{.+?\\}\\})/)
    .filter(Boolean)
    .map((t) => {
      if (t.startsWith('{{{')) return ['raw', t.slice(3, -3).trim()];
      if (!t.startsWith('{{')) return ['text', t];
      const inside = t.slice(2, -2).trim();
      if (inside === 'else') return ['else', ''];
      if (inside[0] === '/') return ['end', inside.slice(1)];
      const block = inside.match(/^#(\\w+)\\s+(.+)$/);
      return block ? [block[1], block[2]] : ['value', inside];
    });
}

function render(text, data) {
  const list = split(text);
  let i = 0;
  // reads up to the closing block and makes a tree
  function block() {
    const main = [];
    let other = null;
    while (i < list.length) {
      const [kind, arg] = list[i++];
      if (kind === 'end') break;
      if (kind === 'else') other = [];
      else
        (other ?? main).push(
          kind === 'if' || kind === 'each'
            ? [kind, arg, block()]
            : [kind, arg],
        );
    }
    return { main, other: other ?? [] };
  }
  const safe = (x) =>
    String(x).replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );
  const find = (path, scopes) => {
    if (path === 'this') return scopes[0].this;
    const [first, ...rest] = path.split('.');
    const scope =
      first === 'this'
        ? { this: scopes[0].this }
        : scopes.find(
            (s) => s[first] !== undefined || s.this?.[first] !== undefined,
          );
    return rest.reduce(
      (v, k) => v?.[k],
      scope?.[first] ?? scope?.this?.[first],
    );
  };
  const draw = (nodes, scopes) =>
    nodes
      .map(([kind, arg, inner]) => {
        if (kind === 'text') return arg;
        const v = find(arg, scopes);
        if (kind === 'value') return safe(v ?? '');
        if (kind === 'raw') return v ?? '';
        if (kind === 'if')
          return draw(
            v && !(Array.isArray(v) && !v.length)
              ? inner.main
              : inner.other,
            scopes,
          );
        if (!v?.length) return draw(inner.other, scopes);
        return v
          .map((x, n) =>
            draw(inner.main, [{ this: x, '@index': n }, ...scopes]),
          )
          .join('');
      })
      .join('');
  return draw(block().main, [{ this: data }]);
}

// Step 3: write here`, solution: `function split(text) {
  return text
    .split(/(\\{\\{\\{.+?\\}\\}\\}|\\{\\{.+?\\}\\})/)
    .filter(Boolean)
    .map((t) => {
      if (t.startsWith('{{{')) return ['raw', t.slice(3, -3).trim()];
      if (!t.startsWith('{{')) return ['text', t];
      const inside = t.slice(2, -2).trim();
      if (inside === 'else') return ['else', ''];
      if (inside[0] === '/') return ['end', inside.slice(1)];
      const block = inside.match(/^#(\\w+)\\s+(.+)$/);
      return block ? [block[1], block[2]] : ['value', inside];
    });
}

function render(text, data) {
  const list = split(text);
  let i = 0;
  // reads up to the closing block and makes a tree
  function block() {
    const main = [];
    let other = null;
    while (i < list.length) {
      const [kind, arg] = list[i++];
      if (kind === 'end') break;
      if (kind === 'else') other = [];
      else
        (other ?? main).push(
          kind === 'if' || kind === 'each'
            ? [kind, arg, block()]
            : [kind, arg],
        );
    }
    return { main, other: other ?? [] };
  }
  const safe = (x) =>
    String(x).replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );
  const find = (path, scopes) => {
    if (path === 'this') return scopes[0].this;
    const [first, ...rest] = path.split('.');
    const scope =
      first === 'this'
        ? { this: scopes[0].this }
        : scopes.find(
            (s) => s[first] !== undefined || s.this?.[first] !== undefined,
          );
    return rest.reduce(
      (v, k) => v?.[k],
      scope?.[first] ?? scope?.this?.[first],
    );
  };
  const draw = (nodes, scopes) =>
    nodes
      .map(([kind, arg, inner]) => {
        if (kind === 'text') return arg;
        const v = find(arg, scopes);
        if (kind === 'value') return safe(v ?? '');
        if (kind === 'raw') return v ?? '';
        if (kind === 'if')
          return draw(
            v && !(Array.isArray(v) && !v.length)
              ? inner.main
              : inner.other,
            scopes,
          );
        if (!v?.length) return draw(inner.other, scopes);
        return v
          .map((x, n) =>
            draw(inner.main, [{ this: x, '@index': n }, ...scopes]),
          )
          .join('');
      })
      .join('');
  return draw(block().main, [{ this: data }]);
}

const helpers = {
  upper: (x) => String(x).toUpperCase(),
  money: (n, sign) => \`\${sign}\${Number(n).toFixed(2)}\`,
};
function render2(text, data) {
  const get = (path) => path.split('.').reduce((v, k) => v?.[k], data);
  const resolve = (word) =>
    /^".*"$/.test(word)
      ? word.slice(1, -1)
      : /^-?\\d+(\\.\\d+)?$/.test(word)
        ? Number(word)
        : get(word);
  const results = {};
  let n = 0;
  const plain = text.replace(
    /\\{\\{(\\w+)((?:\\s+(?:"[^"]*"|[\\w.-]+))+)\\s*\\}\\}/g,
    (all, name, rest) => {
      if (!Object.hasOwn(helpers, name)) return all;
      const words = rest.match(/"[^"]*"|[\\w.-]+/g);
      results[\`__\${n}\`] = helpers[name](...words.map(resolve));
      return \`{{__\${n++}}}\`;
    },
  );
  return render(plain, { ...data, ...results });
}`, test: `return jsx({"do":[["x","[render2('{{upper name}} pays {{money price \\"₹\\"}} {{name}}', { name: 'mia', price: 5 }), render2('{{upper \\"<a>\\"}} {{money 3 \\"$\\"}}', {})]"]]},["[\\"MIA pays ₹5.00 mia\\", \\"&lt;A&gt; $3.00\\"]"]);` } },
  ],
};
