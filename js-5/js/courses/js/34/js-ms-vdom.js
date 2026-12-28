export default {
  id: 'js-ms-vdom',
  title: { en: 'A small React: virtual DOM', hi: 'Chhota React: virtual DOM' },
  blocks: [
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** \`h(tag, props, ...children)\` makes a plain description \`{ tag, props, children }\` (props never \`null\`; texts and numbers become \`{ text: '5' }\`; \`null\`, \`true\`, \`false\` disappear; lists of children are flattened). \`create(v)\` makes a real DOM node from it: attributes, \`className\`, and functions such as \`onClick\` as listeners.`, hi: `**Step 1.** \`h(tag, props, ...children)\` seedha description \`{ tag, props, children }\` banaye (props kabhi \`null\` nahi; texts aur numbers \`{ text: '5' }\`; \`null\`, \`true\`, \`false\` gayab; children ki lists flat). \`create(v)\` usse asli DOM node: attributes, \`className\`, aur \`onClick\` jaise functions listeners.` }, html: `<style data-cs>
@layer base {
  body { padding: 18px; font-family: system-ui, sans-serif; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #4f46e5; color: white; font: inherit; } li { padding: 5px; }
}
</style>
<div id="app"></div>`, starter: '// Step 1: write here', solution: `function h(tag, props, ...children) {
  const list = children
    .flat(Infinity)
    .filter((c) => c !== null && c !== undefined && typeof c !== 'boolean');
  return {
    tag,
    props: props ?? {},
    children: list.map((c) =>
      typeof c === 'object' ? c : { text: String(c) },
    ),
  };
}
function setProp(node, name, value, old) {
  if (name.startsWith('on')) {
    const type = name.slice(2).toLowerCase();
    if (old) node.removeEventListener(type, old);
    if (value) node.addEventListener(type, value);
  } else if (name === 'className' || name === 'value')
    node[name] = value ?? '';
  else if (value === undefined || value === null || value === false)
    node.removeAttribute(name);
  else node.setAttribute(name, value === true ? '' : value);
}
function create(v) {
  if (v.text !== undefined) return document.createTextNode(v.text);
  const node = document.createElement(v.tag);
  for (const [name, value] of Object.entries(v.props))
    setProp(node, name, value);
  node.append(...v.children.map(create));
  return node;
}`, test: `return jsx({"do":[["x","h('p', null, 'a', 5, null, [h('b', { id: 'x' }), false])"],["x","(() => { let n = 0; const e = create(h('div', { className: 'box', hidden: true, title: 'T' }, h('button', { onClick: () => n++ }, 'Go'), '!')); e.querySelector('button').click(); return [e.outerHTML, n]; })()"]]},[["{ tag: \\"p\\", props: {}, children: [{ text: \\"a\\" }, { text: \\"5\\" }, { tag: \\"b\\", props: { id: \\"x\\" }, children: [] }] }","{ children: [{ text: \\"a\\" }, { text: \\"5\\" }, { children: [], props: { id: \\"x\\" }, tag: \\"b\\" }], props: {}, tag: \\"p\\" }"],"[\\"<div class=\\\\\\"box\\\\\\" hidden=\\\\\\"\\\\\\" title=\\\\\\"T\\\\\\"><button>Go</button>!</div>\\", 1]"]);` } },
    { exercise: { task: { en: '**Step 2.** `patch(node, old, now)` changes the real node as little as possible and gives the node that stands there now: text changed: only the text; other tag: a new node; same tag: props that changed or disappeared, then child by child; too many are removed, missing ones appended.', hi: '**Step 2.** `patch(node, old, now)` asli node ko kam se kam badle aur ab wala node de: text badla: sirf text; doosra tag: naya node; same tag: badle ya gayab props, phir child by child; zyada hataye, kam jode.' }, html: `<style data-cs>
@layer base {
  body { padding: 18px; font-family: system-ui, sans-serif; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #4f46e5; color: white; font: inherit; } li { padding: 5px; }
}
</style>
<div id="app"></div>`, starter: `function h(tag, props, ...children) {
  const list = children
    .flat(Infinity)
    .filter((c) => c !== null && c !== undefined && typeof c !== 'boolean');
  return {
    tag,
    props: props ?? {},
    children: list.map((c) =>
      typeof c === 'object' ? c : { text: String(c) },
    ),
  };
}
function setProp(node, name, value, old) {
  if (name.startsWith('on')) {
    const type = name.slice(2).toLowerCase();
    if (old) node.removeEventListener(type, old);
    if (value) node.addEventListener(type, value);
  } else if (name === 'className' || name === 'value')
    node[name] = value ?? '';
  else if (value === undefined || value === null || value === false)
    node.removeAttribute(name);
  else node.setAttribute(name, value === true ? '' : value);
}
function create(v) {
  if (v.text !== undefined) return document.createTextNode(v.text);
  const node = document.createElement(v.tag);
  for (const [name, value] of Object.entries(v.props))
    setProp(node, name, value);
  node.append(...v.children.map(create));
  return node;
}

// Step 2: write here`, solution: `function h(tag, props, ...children) {
  const list = children
    .flat(Infinity)
    .filter((c) => c !== null && c !== undefined && typeof c !== 'boolean');
  return {
    tag,
    props: props ?? {},
    children: list.map((c) =>
      typeof c === 'object' ? c : { text: String(c) },
    ),
  };
}
function setProp(node, name, value, old) {
  if (name.startsWith('on')) {
    const type = name.slice(2).toLowerCase();
    if (old) node.removeEventListener(type, old);
    if (value) node.addEventListener(type, value);
  } else if (name === 'className' || name === 'value')
    node[name] = value ?? '';
  else if (value === undefined || value === null || value === false)
    node.removeAttribute(name);
  else node.setAttribute(name, value === true ? '' : value);
}
function create(v) {
  if (v.text !== undefined) return document.createTextNode(v.text);
  const node = document.createElement(v.tag);
  for (const [name, value] of Object.entries(v.props))
    setProp(node, name, value);
  node.append(...v.children.map(create));
  return node;
}

function patch(node, old, now) {
  if (now.text !== undefined && old.text !== undefined) {
    if (now.text !== old.text) node.data = now.text;
    return node;
  }
  if (
    now.tag !== old.tag ||
    now.text !== undefined ||
    old.text !== undefined
  ) {
    const fresh = create(now);
    node.replaceWith(fresh);
    return fresh;
  }
  for (const name of new Set([
    ...Object.keys(old.props),
    ...Object.keys(now.props),
  ])) {
    if (old.props[name] !== now.props[name])
      setProp(node, name, now.props[name], old.props[name]);
  }
  const nodes = [...node.childNodes];
  now.children.forEach((child, i) => {
    if (old.children[i]) patch(nodes[i], old.children[i], child);
    else node.append(create(child));
  });
  for (const extra of nodes.slice(now.children.length)) extra.remove();
  return node;
}`, test: `return jsx({"do":[["x","(() => { const a = h('ul', { class: 'x', id: 'i' }, h('li', null, 'one'), h('li', null, 'two'), h('li', null, 'three')); const box = document.createElement('div'); const node = create(a); box.append(node); const first = node.firstChild; const b = h('ul', { class: 'y' }, h('li', null, 'ONE'), h('p', null, 'two')); const same = patch(node, a, b) === node; return [box.innerHTML, same, node.firstChild === first]; })()"],["x","(() => { let log = ''; const a = h('button', { onClick: () => (log += 'a') }, 'x'); const b = h('button', { onClick: () => (log += 'b') }, 'x'); const n = create(a); n.click(); patch(n, a, b); n.click(); return log; })()"]]},["[\\"<ul class=\\\\\\"y\\\\\\"><li>ONE</li><p>two</p></ul>\\", true, true]","\\"ab\\""]);` } },
    { exercise: { task: { en: `**Step 3.** \`mount(view, root)\`: \`view()\` gives the description; put it into \`root\`; give a function \`update()\` that calls \`view\` again and patches. Try it with a counter: \`let count = 0\`, \`view = () => h('div', null, h('p', null, 'Count: ', count), h('button', { onClick }, '+'))\` in \`#app\`.`, hi: `**Step 3.** \`mount(view, root)\`: \`view()\` description de; \`root\` mein daalo; \`update()\` function do jo \`view\` phir bulaye aur patch kare. Counter se try: \`let count = 0\`, \`view = () => h('div', null, h('p', null, 'Count: ', count), h('button', { onClick }, '+'))\` \`#app\` mein.` }, html: `<style data-cs>
@layer base {
  body { padding: 18px; font-family: system-ui, sans-serif; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #4f46e5; color: white; font: inherit; } li { padding: 5px; }
}
</style>
<div id="app"></div>`, starter: `function h(tag, props, ...children) {
  const list = children
    .flat(Infinity)
    .filter((c) => c !== null && c !== undefined && typeof c !== 'boolean');
  return {
    tag,
    props: props ?? {},
    children: list.map((c) =>
      typeof c === 'object' ? c : { text: String(c) },
    ),
  };
}
function setProp(node, name, value, old) {
  if (name.startsWith('on')) {
    const type = name.slice(2).toLowerCase();
    if (old) node.removeEventListener(type, old);
    if (value) node.addEventListener(type, value);
  } else if (name === 'className' || name === 'value')
    node[name] = value ?? '';
  else if (value === undefined || value === null || value === false)
    node.removeAttribute(name);
  else node.setAttribute(name, value === true ? '' : value);
}
function create(v) {
  if (v.text !== undefined) return document.createTextNode(v.text);
  const node = document.createElement(v.tag);
  for (const [name, value] of Object.entries(v.props))
    setProp(node, name, value);
  node.append(...v.children.map(create));
  return node;
}

function patch(node, old, now) {
  if (now.text !== undefined && old.text !== undefined) {
    if (now.text !== old.text) node.data = now.text;
    return node;
  }
  if (
    now.tag !== old.tag ||
    now.text !== undefined ||
    old.text !== undefined
  ) {
    const fresh = create(now);
    node.replaceWith(fresh);
    return fresh;
  }
  for (const name of new Set([
    ...Object.keys(old.props),
    ...Object.keys(now.props),
  ])) {
    if (old.props[name] !== now.props[name])
      setProp(node, name, now.props[name], old.props[name]);
  }
  const nodes = [...node.childNodes];
  now.children.forEach((child, i) => {
    if (old.children[i]) patch(nodes[i], old.children[i], child);
    else node.append(create(child));
  });
  for (const extra of nodes.slice(now.children.length)) extra.remove();
  return node;
}

// Step 3: write here`, solution: `function h(tag, props, ...children) {
  const list = children
    .flat(Infinity)
    .filter((c) => c !== null && c !== undefined && typeof c !== 'boolean');
  return {
    tag,
    props: props ?? {},
    children: list.map((c) =>
      typeof c === 'object' ? c : { text: String(c) },
    ),
  };
}
function setProp(node, name, value, old) {
  if (name.startsWith('on')) {
    const type = name.slice(2).toLowerCase();
    if (old) node.removeEventListener(type, old);
    if (value) node.addEventListener(type, value);
  } else if (name === 'className' || name === 'value')
    node[name] = value ?? '';
  else if (value === undefined || value === null || value === false)
    node.removeAttribute(name);
  else node.setAttribute(name, value === true ? '' : value);
}
function create(v) {
  if (v.text !== undefined) return document.createTextNode(v.text);
  const node = document.createElement(v.tag);
  for (const [name, value] of Object.entries(v.props))
    setProp(node, name, value);
  node.append(...v.children.map(create));
  return node;
}

function patch(node, old, now) {
  if (now.text !== undefined && old.text !== undefined) {
    if (now.text !== old.text) node.data = now.text;
    return node;
  }
  if (
    now.tag !== old.tag ||
    now.text !== undefined ||
    old.text !== undefined
  ) {
    const fresh = create(now);
    node.replaceWith(fresh);
    return fresh;
  }
  for (const name of new Set([
    ...Object.keys(old.props),
    ...Object.keys(now.props),
  ])) {
    if (old.props[name] !== now.props[name])
      setProp(node, name, now.props[name], old.props[name]);
  }
  const nodes = [...node.childNodes];
  now.children.forEach((child, i) => {
    if (old.children[i]) patch(nodes[i], old.children[i], child);
    else node.append(create(child));
  });
  for (const extra of nodes.slice(now.children.length)) extra.remove();
  return node;
}

function mount(view, root) {
  let old = view();
  let node = create(old);
  root.replaceChildren(node);
  return () => {
    const now = view();
    node = patch(node, old, now);
    old = now;
  };
}
let count = 0;
const update = mount(
  () =>
    h(
      'div',
      null,
      h('p', null, 'Count: ', count),
      h(
        'button',
        {
          onClick: () => {
            count++;
            update();
          },
        },
        '+',
      ),
    ),
  document.querySelector('#app'),
);`, test: `return jsx({"do":[["x","see('#app p')"],["click","#app button"],["click","#app button"],["x","[see('#app p'), document.querySelector('#app p').childNodes.length]"]]},["\\"Count: 0\\"","[\\"Count: 2\\", 2]"]);` } },
    { exercise: { task: { en: '**Step 4.** **Keys.** Without keys a list is patched by position: the input next to "Mia" suddenly belongs to "Dev". Write `keyed(parent, olds, nows)`: children with `props.key` keep their own node, are moved, created or removed; the order at the end is that of `nows`.', hi: '**Step 4.** **Keys.** Bina keys list position se patch hoti hai: "Mia" ke bagal ka input achanak "Dev" ka. `keyed(parent, olds, nows)` likho: `props.key` wale children apna node rakhein, hilein, banein ya hatein; ant mein order `nows` ka.' }, html: `<style data-cs>
@layer base {
  body { padding: 18px; font-family: system-ui, sans-serif; } button { padding: 9px 16px; border: 0; border-radius: 10px; background: #4f46e5; color: white; font: inherit; } li { padding: 5px; }
}
</style>
<div id="app"></div>`, starter: `function h(tag, props, ...children) {
  const list = children
    .flat(Infinity)
    .filter((c) => c !== null && c !== undefined && typeof c !== 'boolean');
  return {
    tag,
    props: props ?? {},
    children: list.map((c) =>
      typeof c === 'object' ? c : { text: String(c) },
    ),
  };
}
function setProp(node, name, value, old) {
  if (name.startsWith('on')) {
    const type = name.slice(2).toLowerCase();
    if (old) node.removeEventListener(type, old);
    if (value) node.addEventListener(type, value);
  } else if (name === 'className' || name === 'value')
    node[name] = value ?? '';
  else if (value === undefined || value === null || value === false)
    node.removeAttribute(name);
  else node.setAttribute(name, value === true ? '' : value);
}
function create(v) {
  if (v.text !== undefined) return document.createTextNode(v.text);
  const node = document.createElement(v.tag);
  for (const [name, value] of Object.entries(v.props))
    setProp(node, name, value);
  node.append(...v.children.map(create));
  return node;
}

function patch(node, old, now) {
  if (now.text !== undefined && old.text !== undefined) {
    if (now.text !== old.text) node.data = now.text;
    return node;
  }
  if (
    now.tag !== old.tag ||
    now.text !== undefined ||
    old.text !== undefined
  ) {
    const fresh = create(now);
    node.replaceWith(fresh);
    return fresh;
  }
  for (const name of new Set([
    ...Object.keys(old.props),
    ...Object.keys(now.props),
  ])) {
    if (old.props[name] !== now.props[name])
      setProp(node, name, now.props[name], old.props[name]);
  }
  const nodes = [...node.childNodes];
  now.children.forEach((child, i) => {
    if (old.children[i]) patch(nodes[i], old.children[i], child);
    else node.append(create(child));
  });
  for (const extra of nodes.slice(now.children.length)) extra.remove();
  return node;
}

function mount(view, root) {
  let old = view();
  let node = create(old);
  root.replaceChildren(node);
  return () => {
    const now = view();
    node = patch(node, old, now);
    old = now;
  };
}
let count = 0;
const update = mount(
  () =>
    h(
      'div',
      null,
      h('p', null, 'Count: ', count),
      h(
        'button',
        {
          onClick: () => {
            count++;
            update();
          },
        },
        '+',
      ),
    ),
  document.querySelector('#app'),
);

// Step 4: write here`, solution: `function h(tag, props, ...children) {
  const list = children
    .flat(Infinity)
    .filter((c) => c !== null && c !== undefined && typeof c !== 'boolean');
  return {
    tag,
    props: props ?? {},
    children: list.map((c) =>
      typeof c === 'object' ? c : { text: String(c) },
    ),
  };
}
function setProp(node, name, value, old) {
  if (name.startsWith('on')) {
    const type = name.slice(2).toLowerCase();
    if (old) node.removeEventListener(type, old);
    if (value) node.addEventListener(type, value);
  } else if (name === 'className' || name === 'value')
    node[name] = value ?? '';
  else if (value === undefined || value === null || value === false)
    node.removeAttribute(name);
  else node.setAttribute(name, value === true ? '' : value);
}
function create(v) {
  if (v.text !== undefined) return document.createTextNode(v.text);
  const node = document.createElement(v.tag);
  for (const [name, value] of Object.entries(v.props))
    setProp(node, name, value);
  node.append(...v.children.map(create));
  return node;
}

function patch(node, old, now) {
  if (now.text !== undefined && old.text !== undefined) {
    if (now.text !== old.text) node.data = now.text;
    return node;
  }
  if (
    now.tag !== old.tag ||
    now.text !== undefined ||
    old.text !== undefined
  ) {
    const fresh = create(now);
    node.replaceWith(fresh);
    return fresh;
  }
  for (const name of new Set([
    ...Object.keys(old.props),
    ...Object.keys(now.props),
  ])) {
    if (old.props[name] !== now.props[name])
      setProp(node, name, now.props[name], old.props[name]);
  }
  const nodes = [...node.childNodes];
  now.children.forEach((child, i) => {
    if (old.children[i]) patch(nodes[i], old.children[i], child);
    else node.append(create(child));
  });
  for (const extra of nodes.slice(now.children.length)) extra.remove();
  return node;
}

function mount(view, root) {
  let old = view();
  let node = create(old);
  root.replaceChildren(node);
  return () => {
    const now = view();
    node = patch(node, old, now);
    old = now;
  };
}
let count = 0;
const update = mount(
  () =>
    h(
      'div',
      null,
      h('p', null, 'Count: ', count),
      h(
        'button',
        {
          onClick: () => {
            count++;
            update();
          },
        },
        '+',
      ),
    ),
  document.querySelector('#app'),
);

function keyed(parent, olds, nows) {
  const nodes = new Map(
    olds.map((v, i) => [v.props.key, [v, parent.childNodes[i]]]),
  );
  const wanted = nows.map((v) => {
    const found = nodes.get(v.props.key);
    nodes.delete(v.props.key);
    return found ? patch(found[1], found[0], v) : create(v);
  });
  for (const [, node] of nodes.values()) node.remove();
  wanted.forEach((node, i) => {
    if (parent.childNodes[i] !== node)
      parent.insertBefore(node, parent.childNodes[i] ?? null);
  });
}`, test: `return jsx({"do":[["x","(() => { const li = (k, t = k) => h('li', { key: k }, t); const a = [li('a'), li('b'), li('c')]; const ul = document.createElement('ul'); ul.append(...a.map(create)); const [na, nb, nc] = ul.childNodes; const b = [li('c'), li('x'), li('a', 'A!')]; keyed(ul, a, b); return [ul.textContent, ul.childNodes[0] === nc, ul.childNodes[2] === na, nb.isConnected]; })()"]]},["[\\"cxA!\\", true, true, false]"]);` } },
  ],
};
