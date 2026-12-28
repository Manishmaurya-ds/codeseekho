export default {
  id: 'js-al-trees',
  title: { en: 'Trees', hi: 'Trees' },
  blocks: [
    { en: `A **tree**: \`{ value, left, right }\` or with \`children\`. Folders, menus, comments, the DOM: everything is a tree.

- Depth first: \`go(left)\`, itself, \`go(right)\`. In a **binary search tree** (left smaller, right bigger) this gives the values sorted.
- Breadth first (level by level): with a queue.
- **Trie**: a tree of letters, for suggestions while typing.`, hi: `**Tree**: \`{ value, left, right }\` ya \`children\` ke saath. Folders, menus, comments, DOM: sab tree.

- Depth first: \`go(left)\`, khud, \`go(right)\`. **Binary search tree** (baayein chhote, daayein bade) mein values sorted.
- Breadth first (level by level): queue se.
- **Trie**: aksharon ka tree, likhte waqt suggestions ke liye.` },
    { title: { en: 'Two ways through a tree', hi: 'Tree ke do raaste' }, code: `const tree = { value: 5, left: { value: 2, left: { value: 1 }, right: { value: 3 } }, right: { value: 8, right: { value: 9 } } };
const inOrder = (n) => (n ? [...inOrder(n.left), n.value, ...inOrder(n.right)] : []);
console.log(inOrder(tree));

const levels = [];
let row = [tree];
while (row.length) {
  levels.push(row.map((n) => n.value));
  row = row.flatMap((n) => [n.left, n.right]).filter(Boolean);
}
console.log(levels);` },
    { exercise: { task: { en: `Write the function \`treeDepth\`. The depth of a tree \`{ value, left, right }\`: 0 for nothing.

- \`treeDepth({ value: 1, left: { value: 2 }, right: { value: 3, left: { value: 4 } } })\` → \`3\`
- \`treeDepth(null)\` → \`0\``, hi: `Function \`treeDepth\` likho. Tree \`{ value, left, right }\` ki depth: kuch nahi toh 0.

- \`treeDepth({ value: 1, left: { value: 2 }, right: { value: 3, left: { value: 4 } } })\` → \`3\`
- \`treeDepth(null)\` → \`0\`` }, starter: `function treeDepth(t) {
  
}`, solution: `function treeDepth(t) {
  return t ? 1 + Math.max(treeDepth(t.left), treeDepth(t.right)) : 0;
}`, test: 'return jsx({"f":"treeDepth","args":["{ value: 1, left: { value: 2 }, right: { value: 3, left: { value: 4 } } }","null","{ value: 1 }"]},["3","0","1"]);' } },
    { exercise: { task: { en: `Write the function \`bstInsert\`. Put a number into a binary search tree (equal ones are not inserted); give the new tree without changing the old one.

- \`bstInsert(null, 5)\` → \`{ value: 5, left: null, right: null }\`
- \`bstInsert({ value: 5, left: null, right: null }, 3)\` → \`{ value: 5, left: { value: 3, left: null, right: null }, right: null }\``, hi: `Function \`bstInsert\` likho. Binary search tree mein number daalo (barabar nahi); purana badle bina naya tree do.

- \`bstInsert(null, 5)\` → \`{ value: 5, left: null, right: null }\`
- \`bstInsert({ value: 5, left: null, right: null }, 3)\` → \`{ value: 5, left: { value: 3, left: null, right: null }, right: null }\`` }, starter: `function bstInsert(tree, x) {
  
}`, solution: `function bstInsert(tree, x) {
  if (!tree) return { value: x, left: null, right: null };
  if (x < tree.value) return { ...tree, left: bstInsert(tree.left, x) };
  if (x > tree.value) return { ...tree, right: bstInsert(tree.right, x) };
  return tree;
}`, test: 'return jsx({"f":"bstInsert","args":["null, 5","{ value: 5, left: null, right: null }, 3","{ value: 5, left: null, right: null }, 5"]},[["{ value: 5, left: null, right: null }","{ left: null, right: null, value: 5 }"],["{ value: 5, left: { value: 3, left: null, right: null }, right: null }","{ left: { left: null, right: null, value: 3 }, right: null, value: 5 }"],["{ value: 5, left: null, right: null }","{ left: null, right: null, value: 5 }"]]);' } },
    { exercise: { task: { en: `Write the function \`isSearchTree\`. Is it a correct binary search tree? (Everything on the left is smaller, everything on the right bigger, also deep down.)

- \`isSearchTree({ value: 5, left: { value: 3 }, right: { value: 8 } })\` → \`true\`
- \`isSearchTree({ value: 5, left: { value: 3, right: { value: 6 } } })\` → \`false\``, hi: `Function \`isSearchTree\` likho. Kya sahi binary search tree? (Baayein sab chhote, daayein sab bade, gehrai tak.)

- \`isSearchTree({ value: 5, left: { value: 3 }, right: { value: 8 } })\` → \`true\`
- \`isSearchTree({ value: 5, left: { value: 3, right: { value: 6 } } })\` → \`false\`` }, starter: `function isSearchTree(t, min = -Infinity, max = Infinity) {
  
}`, solution: `function isSearchTree(t, min = -Infinity, max = Infinity) {
  return (
    !t ||
    (t.value > min &&
      t.value < max &&
      isSearchTree(t.left, min, t.value) &&
      isSearchTree(t.right, t.value, max))
  );
}`, test: 'return jsx({"f":"isSearchTree","args":["{ value: 5, left: { value: 3 }, right: { value: 8 } }","{ value: 5, left: { value: 3, right: { value: 6 } } }","null"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`rightView\`. What do you see of the tree from the right: the last value of each level.

- \`rightView({ value: 1, left: { value: 2, right: { value: 5 } }, right: { value: 3 } })\` → \`[1, 3, 5]\`
- \`rightView(null)\` → \`[]\``, hi: `Function \`rightView\` likho. Tree ko daayein se: har level ki aakhri value.

- \`rightView({ value: 1, left: { value: 2, right: { value: 5 } }, right: { value: 3 } })\` → \`[1, 3, 5]\`
- \`rightView(null)\` → \`[]\`` }, starter: `function rightView(t) {
  
}`, solution: `function rightView(t) {
  const out = [];
  let row = t ? [t] : [];
  while (row.length) {
    out.push(row.at(-1).value);
    row = row.flatMap((n) => [n.left, n.right]).filter(Boolean);
  }
  return out;
}`, test: 'return jsx({"f":"rightView","args":["{ value: 1, left: { value: 2, right: { value: 5 } }, right: { value: 3 } }","null"]},["[1, 3, 5]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`mirrorTree\`. Mirror the tree (new tree).

- \`mirrorTree({ value: 1, left: { value: 2, left: null, right: null }, right: null })\` → \`{ value: 1, left: null, right: { value: 2, left: null, right: null } }\`
- \`mirrorTree(null)\` → \`null\``, hi: `Function \`mirrorTree\` likho. Tree ko mirror karo (naya tree).

- \`mirrorTree({ value: 1, left: { value: 2, left: null, right: null }, right: null })\` → \`{ value: 1, left: null, right: { value: 2, left: null, right: null } }\`
- \`mirrorTree(null)\` → \`null\`` }, starter: `function mirrorTree(t) {
  
}`, solution: `function mirrorTree(t) {
  return t
    ? {
        value: t.value,
        left: mirrorTree(t.right),
        right: mirrorTree(t.left),
      }
    : null;
}`, test: 'return jsx({"f":"mirrorTree","args":["{ value: 1, left: { value: 2, left: null, right: null }, right: null }","null"]},[["{ value: 1, left: null, right: { value: 2, left: null, right: null } }","{ left: null, right: { left: null, right: null, value: 2 }, value: 1 }"],"null"]);' } },
    { exercise: { task: { en: `Write the function \`commonAncestor\`. Binary search tree: the deepest value above (or equal to) both numbers.

- \`commonAncestor({ value: 6, left: { value: 2, left: { value: 0 }, right: { value: 4 } }, right: { value: 8 } }, 0, 4)\` → \`2\`
- \`commonAncestor({ value: 6, left: { value: 2 }, right: { value: 8 } }, 2, 8)\` → \`6\``, hi: `Function \`commonAncestor\` likho. Binary search tree: dono numbers ke upar (ya barabar) sabse gehri value.

- \`commonAncestor({ value: 6, left: { value: 2, left: { value: 0 }, right: { value: 4 } }, right: { value: 8 } }, 0, 4)\` → \`2\`
- \`commonAncestor({ value: 6, left: { value: 2 }, right: { value: 8 } }, 2, 8)\` → \`6\`` }, starter: `function commonAncestor(t, a, b) {
  
}`, solution: `function commonAncestor(t, a, b) {
  return a < t.value && b < t.value
    ? commonAncestor(t.left, a, b)
    : a > t.value && b > t.value
      ? commonAncestor(t.right, a, b)
      : t.value;
}`, test: 'return jsx({"f":"commonAncestor","args":["{ value: 6, left: { value: 2, left: { value: 0 }, right: { value: 4 } }, right: { value: 8 } }, 0, 4","{ value: 6, left: { value: 2 }, right: { value: 8 } }, 2, 8","{ value: 6, left: { value: 2, right: { value: 4 } } }, 2, 4"]},["2","6","2"]);' } },
    { exercise: { task: { en: `Write the function \`pathTo\`. The way from the top to a value in a tree with \`children\`: list of the names; not found: null.

- \`pathTo({ name: 'home', children: [{ name: 'docs', children: [{ name: 'cv' }] }, { name: 'pics' }] }, 'cv')\` → \`["home", "docs", "cv"]\`
- \`pathTo({ name: 'a' }, 'z')\` → \`null\``, hi: `Function \`pathTo\` likho. \`children\` wale tree mein upar se value tak ka raasta: naamon ki list; na mile: null.

- \`pathTo({ name: 'home', children: [{ name: 'docs', children: [{ name: 'cv' }] }, { name: 'pics' }] }, 'cv')\` → \`["home", "docs", "cv"]\`
- \`pathTo({ name: 'a' }, 'z')\` → \`null\`` }, starter: `function pathTo(node, name) {
  
}`, solution: `function pathTo(node, name) {
  if (node.name === name) return [name];
  for (const c of node.children ?? []) {
    const p = pathTo(c, name);
    if (p) return [node.name, ...p];
  }
  return null;
}`, test: `return jsx({"f":"pathTo","args":["{ name: 'home', children: [{ name: 'docs', children: [{ name: 'cv' }] }, { name: 'pics' }] }, 'cv'","{ name: 'a' }, 'z'"]},["[\\"home\\", \\"docs\\", \\"cv\\"]","null"]);` } },
    { exercise: { task: { en: `Write the function \`treeToRows\`. The opposite of building: nested \`{ name, children }\` becomes a flat list \`{ name, depth }\`, from top to bottom.

- \`treeToRows({ name: 'A', children: [{ name: 'B', children: [{ name: 'C' }] }, { name: 'D' }] })\` → \`[{ name: "A", depth: 0 }, { name: "B", depth: 1 }, { name: "C", depth: 2 }, { name: "D", depth: 1 }]\`
- \`treeToRows({ name: 'x' })\` → \`[{ name: "x", depth: 0 }]\``, hi: `Function \`treeToRows\` likho. Banane ka ulta: nested \`{ name, children }\` se flat list \`{ name, depth }\`, upar se neeche.

- \`treeToRows({ name: 'A', children: [{ name: 'B', children: [{ name: 'C' }] }, { name: 'D' }] })\` → \`[{ name: "A", depth: 0 }, { name: "B", depth: 1 }, { name: "C", depth: 2 }, { name: "D", depth: 1 }]\`
- \`treeToRows({ name: 'x' })\` → \`[{ name: "x", depth: 0 }]\`` }, starter: `function treeToRows(node, depth = 0) {
  
}`, solution: `function treeToRows(node, depth = 0) {
  return [
    { name: node.name, depth },
    ...(node.children ?? []).flatMap((c) => treeToRows(c, depth + 1)),
  ];
}`, test: `return jsx({"f":"treeToRows","args":["{ name: 'A', children: [{ name: 'B', children: [{ name: 'C' }] }, { name: 'D' }] }","{ name: 'x' }"]},[["[{ name: \\"A\\", depth: 0 }, { name: \\"B\\", depth: 1 }, { name: \\"C\\", depth: 2 }, { name: \\"D\\", depth: 1 }]","[{ depth: 0, name: \\"A\\" }, { depth: 1, name: \\"B\\" }, { depth: 2, name: \\"C\\" }, { depth: 1, name: \\"D\\" }]"],["[{ name: \\"x\\", depth: 0 }]","[{ depth: 0, name: \\"x\\" }]"]]);` } },
    { exercise: { task: { en: `Write the function \`drawTree\`. Draw a tree as text: each level with two more spaces and \`- \`.

- \`drawTree({ name: 'src', children: [{ name: 'app.js' }, { name: 'ui', children: [{ name: 'menu.js' }] }] })\` → \`"- src\\n  - app.js\\n  - ui\\n    - menu.js"\`
- \`drawTree({ name: 'x' })\` → \`"- x"\``, hi: `Function \`drawTree\` likho. Tree ko text mein banao: har level do spaces aur \`- \`.

- \`drawTree({ name: 'src', children: [{ name: 'app.js' }, { name: 'ui', children: [{ name: 'menu.js' }] }] })\` → \`"- src\\n  - app.js\\n  - ui\\n    - menu.js"\`
- \`drawTree({ name: 'x' })\` → \`"- x"\`` }, starter: `function drawTree(node, depth = 0) {
  
}`, solution: `function drawTree(node, depth = 0) {
  return [
    \`\${'  '.repeat(depth)}- \${node.name}\`,
    ...(node.children ?? []).map((c) => drawTree(c, depth + 1)),
  ].join('\\n');
}`, test: `return jsx({"f":"drawTree","args":["{ name: 'src', children: [{ name: 'app.js' }, { name: 'ui', children: [{ name: 'menu.js' }] }] }","{ name: 'x' }"]},["\\"- src\\\\n  - app.js\\\\n  - ui\\\\n    - menu.js\\"","\\"- x\\""]);` } },
    { exercise: { task: { en: `Write the function \`diameter\`. The longest way between two leaves, counted in edges.

- \`diameter({ value: 1, left: { value: 2, left: { value: 4 }, right: { value: 5 } }, right: { value: 3 } })\` → \`3\`
- \`diameter({ value: 1 })\` → \`0\``, hi: `Function \`diameter\` likho. Do patton ke beech sabse lamba raasta, edges mein.

- \`diameter({ value: 1, left: { value: 2, left: { value: 4 }, right: { value: 5 } }, right: { value: 3 } })\` → \`3\`
- \`diameter({ value: 1 })\` → \`0\`` }, starter: `function diameter(t) {
  
}`, solution: `function diameter(t) {
  let best = 0;
  const go = (n) => {
    if (!n) return 0;
    const a = go(n.left);
    const b = go(n.right);
    best = Math.max(best, a + b);
    return 1 + Math.max(a, b);
  };
  go(t);
  return best;
}`, test: 'return jsx({"f":"diameter","args":["{ value: 1, left: { value: 2, left: { value: 4 }, right: { value: 5 } }, right: { value: 3 } }","{ value: 1 }"]},["3","0"]);' } },
    { exercise: { task: { en: 'Write a class `Trie` with `add(word)`, `has(word)` and `startsWith(prefix)`: all words with this beginning, alphabetically.', hi: 'Class `Trie` likho: `add(word)`, `has(word)`, `startsWith(prefix)`: is shuruaat ke saare words, alphabetically.' }, starter: '', solution: `class Trie {
  #root = {};
  #walk(text) {
    let node = this.#root;
    for (const c of text) {
      node = node[c];
      if (!node) return null;
    }
    return node;
  }
  add(word) {
    let node = this.#root;
    for (const c of word) node = node[c] ??= {};
    node.end = true;
  }
  has(word) {
    return Boolean(this.#walk(word)?.end);
  }
  startsWith(prefix) {
    const out = [];
    const go = (node, word) => {
      if (node.end) out.push(word);
      for (const c of Object.keys(node).sort())
        if (c !== 'end') go(node[c], word + c);
    };
    const start = this.#walk(prefix);
    if (start) go(start, prefix);
    return out;
  }
}`, test: `return jsx({"do":[["x","(() => { const t = new Trie(); ['tea', 'team', 'ten', 'tan'].forEach((w) => t.add(w)); return [t.has('tea'), t.has('te'), t.startsWith('te'), t.startsWith('x')]; })()"]]},["[true, false, [\\"tea\\", \\"team\\", \\"ten\\"], []]"]);` } },
  ],
};
