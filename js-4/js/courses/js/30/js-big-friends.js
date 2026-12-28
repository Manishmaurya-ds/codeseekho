export default {
  id: 'js-big-friends',
  title: { en: 'A social network (like Facebook)', hi: 'Social network (Facebook jaisa)' },
  blocks: [
    { en: 'The heart of a social network is a **graph**: people are points, friendships are lines. Nearly everything follows from it: suggestions, the feed, "3 friends in common", who may see what.', hi: 'Social network ka dil ek **graph** hai: log points, dosti lines. Lagbhag sab isi se: suggestions, feed, "3 friends in common", kaun kya dekhe.' },
    { exercise: { task: { en: `Write the function \`inCommon\`. \`friends\` is \`{ asha: ['dev', 'mia'], … }\`. The common friends of \`a\` and \`b\`, alphabetically.

- \`inCommon({ a: ['x', 'y', 'z'], b: ['z', 'x'] }, 'a', 'b')\` → \`["x", "z"]\`
- \`inCommon({ a: ['x'] }, 'a', 'q')\` → \`[]\``, hi: `Function \`inCommon\` likho. \`friends\` \`{ asha: ['dev', 'mia'], … }\`. \`a\` aur \`b\` ke common friends, alphabetically.

- \`inCommon({ a: ['x', 'y', 'z'], b: ['z', 'x'] }, 'a', 'b')\` → \`["x", "z"]\`
- \`inCommon({ a: ['x'] }, 'a', 'q')\` → \`[]\`` }, starter: `function inCommon(friends, a, b) {
  
}`, solution: `function inCommon(friends, a, b) {
  const other = new Set(friends[b] ?? []);
  return (friends[a] ?? []).filter((f) => other.has(f)).sort();
}`, test: `return jsx({"f":"inCommon","args":["{ a: ['x', 'y', 'z'], b: ['z', 'x'] }, 'a', 'b'","{ a: ['x'] }, 'a', 'q'"]},["[\\"x\\", \\"z\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`mayKnow\`. "People you may know": friends of friends of \`me\` who are not friends yet, with the number of common friends: \`[['ravi', 2], …]\`, most first, equal: alphabetically, at most 3.

- \`mayKnow({ me: ['a', 'b'], a: ['me', 'ravi', 'b'], b: ['me', 'ravi', 'zoya', 'a'] }, 'me')\` → \`[["ravi", 2], ["zoya", 1]]\`
- \`mayKnow({ me: [] }, 'me')\` → \`[]\``, hi: `Function \`mayKnow\` likho. "People you may know": \`me\` ke doston ke dost jo abhi dost nahi, common friends ki ginti ke saath: \`[['ravi', 2], …]\`, zyada pehle, barabar: alphabetically, max 3.

- \`mayKnow({ me: ['a', 'b'], a: ['me', 'ravi', 'b'], b: ['me', 'ravi', 'zoya', 'a'] }, 'me')\` → \`[["ravi", 2], ["zoya", 1]]\`
- \`mayKnow({ me: [] }, 'me')\` → \`[]\`` }, starter: `function mayKnow(friends, me) {
  
}`, solution: `function mayKnow(friends, me) {
  const mine = new Set(friends[me]);
  const n = new Map();
  for (const f of mine)
    for (const x of friends[f] ?? [])
      if (x !== me && !mine.has(x)) n.set(x, (n.get(x) ?? 0) + 1);
  return [...n]
    .sort((p, q) => q[1] - p[1] || p[0].localeCompare(q[0]))
    .slice(0, 3);
}`, test: `return jsx({"f":"mayKnow","args":["{ me: ['a', 'b'], a: ['me', 'ravi', 'b'], b: ['me', 'ravi', 'zoya', 'a'] }, 'me'","{ me: [] }, 'me'"]},["[[\\"ravi\\", 2], [\\"zoya\\", 1]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`maySee\`. May \`viewer\` see a post? \`post\` = \`{ by, to }\`; \`to\` is \`'everyone'\`, \`'friends'\`, \`'friends of friends'\` or \`'only me'\`; \`friends\` as before. The author always may.

- \`maySee({ by: 'a', to: 'friends of friends' }, 'c', { a: ['b'], b: ['a', 'c'] })\` → \`true\`
- \`maySee({ by: 'a', to: 'friends' }, 'c', { a: ['b'], b: ['a', 'c'] })\` → \`false\``, hi: `Function \`maySee\` likho. Kya \`viewer\` post dekh sakta hai? \`post\` = \`{ by, to }\`; \`to\`: \`'everyone'\`, \`'friends'\`, \`'friends of friends'\`, \`'only me'\`; \`friends\` pehle jaisa. Author hamesha.

- \`maySee({ by: 'a', to: 'friends of friends' }, 'c', { a: ['b'], b: ['a', 'c'] })\` → \`true\`
- \`maySee({ by: 'a', to: 'friends' }, 'c', { a: ['b'], b: ['a', 'c'] })\` → \`false\`` }, starter: `function maySee(post, viewer, friends) {
  
}`, solution: `function maySee(post, viewer, friends) {
  if (viewer === post.by || post.to === 'everyone') return true;
  if (post.to === 'only me') return false;
  const direct = friends[post.by] ?? [];
  if (direct.includes(viewer)) return true;
  return (
    post.to === 'friends of friends' &&
    direct.some((f) => (friends[f] ?? []).includes(viewer))
  );
}`, test: `return jsx({"f":"maySee","args":["{ by: 'a', to: 'friends of friends' }, 'c', { a: ['b'], b: ['a', 'c'] }","{ by: 'a', to: 'friends' }, 'c', { a: ['b'], b: ['a', 'c'] }","{ by: 'a', to: 'only me' }, 'a', {}","{ by: 'a', to: 'everyone' }, 'z', {}"]},["true","false","true","true"]);` } },
    { exercise: { task: { en: `Write the function \`newsLine\`. Many notices become one: \`['Asha', 'Dev', 'Mia', 'Ravi']\`, \`'liked your photo'\` → \`Asha, Dev and 2 others liked your photo\`; one: \`Asha liked …\`; two: \`Asha and Dev …\`; three: \`Asha, Dev and 1 other …\`.

- \`newsLine(['Asha', 'Dev', 'Mia', 'Ravi'], 'liked your photo')\` → \`"Asha, Dev and 2 others liked your photo"\`
- \`newsLine(['Asha'], 'shared it')\` → \`"Asha shared it"\``, hi: `Function \`newsLine\` likho. Kai notices ek mein: \`['Asha', 'Dev', 'Mia', 'Ravi']\`, \`'liked your photo'\` → \`Asha, Dev and 2 others liked your photo\`; ek: \`Asha liked …\`; do: \`Asha and Dev …\`; teen: \`Asha, Dev and 1 other …\`.

- \`newsLine(['Asha', 'Dev', 'Mia', 'Ravi'], 'liked your photo')\` → \`"Asha, Dev and 2 others liked your photo"\`
- \`newsLine(['Asha'], 'shared it')\` → \`"Asha shared it"\`` }, starter: `function newsLine(names, what) {
  
}`, solution: `function newsLine(names, what) {
  const [a, b, ...rest] = names;
  const who = !b
    ? a
    : !rest.length
      ? \`\${a} and \${b}\`
      : \`\${a}, \${b} and \${rest.length} other\${rest.length > 1 ? 's' : ''}\`;
  return \`\${who} \${what}\`;
}`, test: `return jsx({"f":"newsLine","args":["['Asha', 'Dev', 'Mia', 'Ravi'], 'liked your photo'","['Asha'], 'shared it'","['Asha', 'Dev'], 'shared it'","['A', 'B', 'C'], 'wrote'"]},["\\"Asha, Dev and 2 others liked your photo\\"","\\"Asha shared it\\"","\\"Asha and Dev shared it\\"","\\"A, B and 1 other wrote\\""]);` } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** `summary(p)`: the signs that are used, most used first (at most three), and the sum: `👍❤️😮 18`; my own reaction `p.mine` counts as well. Nothing at all: `Be the first`.', hi: '**Step 1.** `summary(p)`: use hue signs, sabse zyada pehle (max teen), aur jod: `👍❤️😮 18`; meri reaction `p.mine` bhi ginti hai. Kuch nahi: `Be the first`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9edf2; }
  body { max-width: 460px; margin: auto; padding: 12px; color: #18222f; font-family: system-ui, sans-serif; }
  #write, .post { margin-bottom: 14px; padding: 14px 16px; border-radius: 16px; background: white; } #write { display: grid; grid-template-columns: 1fr auto; gap: 9px; } textarea { grid-column: 1 / 3; padding: 11px; border: 0; border-radius: 12px; background: #f0f3f7; font: inherit; resize: none; } #to { border: 0; background: none; color: #5a6b80; font: inherit; } #write button { padding: 10px 22px; border: 0; border-radius: 11px; background: #0f5b8f; color: white; font: inherit; font-weight: 600; }
  .post h3 { margin: 0; font-size: 16px; } .post small { color: #6b7b8f; } .post > p { font-size: 17px; line-height: 1.45; } .bar { position: relative; display: flex; justify-content: space-between; padding-top: 8px; border-top: 1px solid #e3e8ee; } .bar button { border: 0; background: none; font: inherit; color: #44566c; } .bar .mine { color: #0f5b8f; font-weight: 700; } .pick { position: absolute; bottom: 38px; left: 0; display: flex; gap: 4px; padding: 6px 10px; border-radius: 99px; background: white; box-shadow: 0 6px 24px #0003; } .pick[hidden] { display: none; } .pick button { font-size: 25px; padding: 3px; }
  .tree { margin: 6px 0 0; padding: 0 0 0 14px; border-left: 2px solid #e3e8ee; list-style: none; } .tree li { padding: 6px 0; } .tree b { font-size: 14px; } .tree button { border: 0; background: none; color: #0f5b8f; font-size: 13px; }
}
</style>
<form id="write"><textarea id="text" rows="2" placeholder="What is new, Mia?"></textarea><select id="to"><option>friends</option><option>everyone</option><option>only me</option></select><button>Post</button></form>
<main id="feed"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const SIGNS = { like: '👍', love: '❤️', haha: '😂', wow: '😮' };
const posts = [
  {
    id: 1,
    by: 'Asha',
    at: '2 h',
    to: 'friends',
    text: 'We found the best tea in town!',
    got: { like: 12, love: 5, haha: 0, wow: 1 },
    mine: null,
    comments: [
      {
        by: 'Dev',
        text: 'Where??',
        replies: [
          {
            by: 'Asha',
            text: 'Near the station.',
            replies: [{ by: 'Dev', text: 'On my way.', replies: [] }],
          },
        ],
      },
      { by: 'Ravi', text: 'Without me?', replies: [] },
    ],
  },
  {
    id: 2,
    by: 'Dev',
    at: '5 h',
    to: 'everyone',
    text: 'New bike, old legs.',
    got: { like: 3, love: 0, haha: 9, wow: 0 },
    mine: null,
    comments: [],
  },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SIGNS = { like: '👍', love: '❤️', haha: '😂', wow: '😮' };
const posts = [
  {
    id: 1,
    by: 'Asha',
    at: '2 h',
    to: 'friends',
    text: 'We found the best tea in town!',
    got: { like: 12, love: 5, haha: 0, wow: 1 },
    mine: null,
    comments: [
      {
        by: 'Dev',
        text: 'Where??',
        replies: [
          {
            by: 'Asha',
            text: 'Near the station.',
            replies: [{ by: 'Dev', text: 'On my way.', replies: [] }],
          },
        ],
      },
      { by: 'Ravi', text: 'Without me?', replies: [] },
    ],
  },
  {
    id: 2,
    by: 'Dev',
    at: '5 h',
    to: 'everyone',
    text: 'New bike, old legs.',
    got: { like: 3, love: 0, haha: 9, wow: 0 },
    mine: null,
    comments: [],
  },
];

function summary(p) {
  const got = { ...p.got };
  if (p.mine) got[p.mine]++;
  const used = Object.entries(got)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);
  if (!used.length) return 'Be the first';
  return \`\${used
    .slice(0, 3)
    .map(([k]) => SIGNS[k])
    .join('')} \${used.reduce((s, [, n]) => s + n, 0)}\`;
}`, test: `return jsx({"do":[["x","[summary(posts[0]), summary(posts[1]), summary({ got: { like: 0, love: 0, haha: 0, wow: 0 }, mine: 'wow' }), summary({ got: { like: 0 }, mine: null })]"]]},["[\\"👍❤️😮 18\\", \\"😂👍 12\\", \\"😮 1\\", \\"Be the first\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** **Comments in comments.** `tree(list)` returns `<ul class="tree">` with one `<li>` per comment: `<b>Dev</b> <span>text</span>` and, if there are replies, a tree again (recursion). `count(list)` counts all of them, on every level.', hi: '**Step 2.** **Comments ke andar comments.** `tree(list)` `<ul class="tree">` de, har comment ka `<li>`: `<b>Dev</b> <span>text</span>` aur replies hon toh phir tree (recursion). `count(list)` har level ke sab gine.' }, html: `<style data-cs>
@layer base {
  html { background: #e9edf2; }
  body { max-width: 460px; margin: auto; padding: 12px; color: #18222f; font-family: system-ui, sans-serif; }
  #write, .post { margin-bottom: 14px; padding: 14px 16px; border-radius: 16px; background: white; } #write { display: grid; grid-template-columns: 1fr auto; gap: 9px; } textarea { grid-column: 1 / 3; padding: 11px; border: 0; border-radius: 12px; background: #f0f3f7; font: inherit; resize: none; } #to { border: 0; background: none; color: #5a6b80; font: inherit; } #write button { padding: 10px 22px; border: 0; border-radius: 11px; background: #0f5b8f; color: white; font: inherit; font-weight: 600; }
  .post h3 { margin: 0; font-size: 16px; } .post small { color: #6b7b8f; } .post > p { font-size: 17px; line-height: 1.45; } .bar { position: relative; display: flex; justify-content: space-between; padding-top: 8px; border-top: 1px solid #e3e8ee; } .bar button { border: 0; background: none; font: inherit; color: #44566c; } .bar .mine { color: #0f5b8f; font-weight: 700; } .pick { position: absolute; bottom: 38px; left: 0; display: flex; gap: 4px; padding: 6px 10px; border-radius: 99px; background: white; box-shadow: 0 6px 24px #0003; } .pick[hidden] { display: none; } .pick button { font-size: 25px; padding: 3px; }
  .tree { margin: 6px 0 0; padding: 0 0 0 14px; border-left: 2px solid #e3e8ee; list-style: none; } .tree li { padding: 6px 0; } .tree b { font-size: 14px; } .tree button { border: 0; background: none; color: #0f5b8f; font-size: 13px; }
}
</style>
<form id="write"><textarea id="text" rows="2" placeholder="What is new, Mia?"></textarea><select id="to"><option>friends</option><option>everyone</option><option>only me</option></select><button>Post</button></form>
<main id="feed"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const SIGNS = { like: '👍', love: '❤️', haha: '😂', wow: '😮' };
const posts = [
  {
    id: 1,
    by: 'Asha',
    at: '2 h',
    to: 'friends',
    text: 'We found the best tea in town!',
    got: { like: 12, love: 5, haha: 0, wow: 1 },
    mine: null,
    comments: [
      {
        by: 'Dev',
        text: 'Where??',
        replies: [
          {
            by: 'Asha',
            text: 'Near the station.',
            replies: [{ by: 'Dev', text: 'On my way.', replies: [] }],
          },
        ],
      },
      { by: 'Ravi', text: 'Without me?', replies: [] },
    ],
  },
  {
    id: 2,
    by: 'Dev',
    at: '5 h',
    to: 'everyone',
    text: 'New bike, old legs.',
    got: { like: 3, love: 0, haha: 9, wow: 0 },
    mine: null,
    comments: [],
  },
];

function summary(p) {
  const got = { ...p.got };
  if (p.mine) got[p.mine]++;
  const used = Object.entries(got)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);
  if (!used.length) return 'Be the first';
  return \`\${used
    .slice(0, 3)
    .map(([k]) => SIGNS[k])
    .join('')} \${used.reduce((s, [, n]) => s + n, 0)}\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SIGNS = { like: '👍', love: '❤️', haha: '😂', wow: '😮' };
const posts = [
  {
    id: 1,
    by: 'Asha',
    at: '2 h',
    to: 'friends',
    text: 'We found the best tea in town!',
    got: { like: 12, love: 5, haha: 0, wow: 1 },
    mine: null,
    comments: [
      {
        by: 'Dev',
        text: 'Where??',
        replies: [
          {
            by: 'Asha',
            text: 'Near the station.',
            replies: [{ by: 'Dev', text: 'On my way.', replies: [] }],
          },
        ],
      },
      { by: 'Ravi', text: 'Without me?', replies: [] },
    ],
  },
  {
    id: 2,
    by: 'Dev',
    at: '5 h',
    to: 'everyone',
    text: 'New bike, old legs.',
    got: { like: 3, love: 0, haha: 9, wow: 0 },
    mine: null,
    comments: [],
  },
];

function summary(p) {
  const got = { ...p.got };
  if (p.mine) got[p.mine]++;
  const used = Object.entries(got)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);
  if (!used.length) return 'Be the first';
  return \`\${used
    .slice(0, 3)
    .map(([k]) => SIGNS[k])
    .join('')} \${used.reduce((s, [, n]) => s + n, 0)}\`;
}

function tree(list) {
  const ul = document.createElement('ul');
  ul.className = 'tree';
  for (const c of list) {
    const li = document.createElement('li');
    li.append(
      Object.assign(document.createElement('b'), { textContent: c.by }),
      ' ',
      Object.assign(document.createElement('span'), {
        textContent: c.text,
      }),
    );
    if (c.replies.length) li.append(tree(c.replies));
    ul.append(li);
  }
  return ul;
}
const count = (list) => list.reduce((n, c) => n + 1 + count(c.replies), 0);`, test: `return jsx({"do":[["x","(() => { const t = tree(posts[0].comments); return [count(posts[0].comments), t.querySelectorAll('ul').length, [...t.querySelectorAll('span')].map((s) => s.textContent), t.children.length]; })()"]]},["[4, 2, [\\"Where??\\", \\"Near the station.\\", \\"On my way.\\", \\"Without me?\\"], 2]"]);` } },
    { exercise: { task: { en: '**Step 3.** **The feed.** `render()` draws all posts: `<article class="post" data-id="1"><h3>Asha</h3><small>2 h · friends</small><p>text</p><div class="bar"><button class="react">👍❤️😮 18</button><button class="talk">4 comments</button></div></article>`. `.react` has the class `mine` if I reacted. `.talk` shows the tree below the bar and hides it again.', hi: '**Step 3.** **Feed.** `render()` saare posts draw kare: `<article class="post" data-id="1"><h3>Asha</h3><small>2 h · friends</small><p>text</p><div class="bar"><button class="react">👍❤️😮 18</button><button class="talk">4 comments</button></div></article>`. Meri reaction ho toh `.react` par class `mine`. `.talk` bar ke neeche tree dikhaye, phir chhupaye.' }, html: `<style data-cs>
@layer base {
  html { background: #e9edf2; }
  body { max-width: 460px; margin: auto; padding: 12px; color: #18222f; font-family: system-ui, sans-serif; }
  #write, .post { margin-bottom: 14px; padding: 14px 16px; border-radius: 16px; background: white; } #write { display: grid; grid-template-columns: 1fr auto; gap: 9px; } textarea { grid-column: 1 / 3; padding: 11px; border: 0; border-radius: 12px; background: #f0f3f7; font: inherit; resize: none; } #to { border: 0; background: none; color: #5a6b80; font: inherit; } #write button { padding: 10px 22px; border: 0; border-radius: 11px; background: #0f5b8f; color: white; font: inherit; font-weight: 600; }
  .post h3 { margin: 0; font-size: 16px; } .post small { color: #6b7b8f; } .post > p { font-size: 17px; line-height: 1.45; } .bar { position: relative; display: flex; justify-content: space-between; padding-top: 8px; border-top: 1px solid #e3e8ee; } .bar button { border: 0; background: none; font: inherit; color: #44566c; } .bar .mine { color: #0f5b8f; font-weight: 700; } .pick { position: absolute; bottom: 38px; left: 0; display: flex; gap: 4px; padding: 6px 10px; border-radius: 99px; background: white; box-shadow: 0 6px 24px #0003; } .pick[hidden] { display: none; } .pick button { font-size: 25px; padding: 3px; }
  .tree { margin: 6px 0 0; padding: 0 0 0 14px; border-left: 2px solid #e3e8ee; list-style: none; } .tree li { padding: 6px 0; } .tree b { font-size: 14px; } .tree button { border: 0; background: none; color: #0f5b8f; font-size: 13px; }
}
</style>
<form id="write"><textarea id="text" rows="2" placeholder="What is new, Mia?"></textarea><select id="to"><option>friends</option><option>everyone</option><option>only me</option></select><button>Post</button></form>
<main id="feed"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const SIGNS = { like: '👍', love: '❤️', haha: '😂', wow: '😮' };
const posts = [
  {
    id: 1,
    by: 'Asha',
    at: '2 h',
    to: 'friends',
    text: 'We found the best tea in town!',
    got: { like: 12, love: 5, haha: 0, wow: 1 },
    mine: null,
    comments: [
      {
        by: 'Dev',
        text: 'Where??',
        replies: [
          {
            by: 'Asha',
            text: 'Near the station.',
            replies: [{ by: 'Dev', text: 'On my way.', replies: [] }],
          },
        ],
      },
      { by: 'Ravi', text: 'Without me?', replies: [] },
    ],
  },
  {
    id: 2,
    by: 'Dev',
    at: '5 h',
    to: 'everyone',
    text: 'New bike, old legs.',
    got: { like: 3, love: 0, haha: 9, wow: 0 },
    mine: null,
    comments: [],
  },
];

function summary(p) {
  const got = { ...p.got };
  if (p.mine) got[p.mine]++;
  const used = Object.entries(got)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);
  if (!used.length) return 'Be the first';
  return \`\${used
    .slice(0, 3)
    .map(([k]) => SIGNS[k])
    .join('')} \${used.reduce((s, [, n]) => s + n, 0)}\`;
}

function tree(list) {
  const ul = document.createElement('ul');
  ul.className = 'tree';
  for (const c of list) {
    const li = document.createElement('li');
    li.append(
      Object.assign(document.createElement('b'), { textContent: c.by }),
      ' ',
      Object.assign(document.createElement('span'), {
        textContent: c.text,
      }),
    );
    if (c.replies.length) li.append(tree(c.replies));
    ul.append(li);
  }
  return ul;
}
const count = (list) => list.reduce((n, c) => n + 1 + count(c.replies), 0);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SIGNS = { like: '👍', love: '❤️', haha: '😂', wow: '😮' };
const posts = [
  {
    id: 1,
    by: 'Asha',
    at: '2 h',
    to: 'friends',
    text: 'We found the best tea in town!',
    got: { like: 12, love: 5, haha: 0, wow: 1 },
    mine: null,
    comments: [
      {
        by: 'Dev',
        text: 'Where??',
        replies: [
          {
            by: 'Asha',
            text: 'Near the station.',
            replies: [{ by: 'Dev', text: 'On my way.', replies: [] }],
          },
        ],
      },
      { by: 'Ravi', text: 'Without me?', replies: [] },
    ],
  },
  {
    id: 2,
    by: 'Dev',
    at: '5 h',
    to: 'everyone',
    text: 'New bike, old legs.',
    got: { like: 3, love: 0, haha: 9, wow: 0 },
    mine: null,
    comments: [],
  },
];

function summary(p) {
  const got = { ...p.got };
  if (p.mine) got[p.mine]++;
  const used = Object.entries(got)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);
  if (!used.length) return 'Be the first';
  return \`\${used
    .slice(0, 3)
    .map(([k]) => SIGNS[k])
    .join('')} \${used.reduce((s, [, n]) => s + n, 0)}\`;
}

function tree(list) {
  const ul = document.createElement('ul');
  ul.className = 'tree';
  for (const c of list) {
    const li = document.createElement('li');
    li.append(
      Object.assign(document.createElement('b'), { textContent: c.by }),
      ' ',
      Object.assign(document.createElement('span'), {
        textContent: c.text,
      }),
    );
    if (c.replies.length) li.append(tree(c.replies));
    ul.append(li);
  }
  return ul;
}
const count = (list) => list.reduce((n, c) => n + 1 + count(c.replies), 0);

function render() {
  $('#feed').replaceChildren(
    ...posts.map((p) => {
      const e = Object.assign(document.createElement('article'), {
        className: 'post',
      });
      e.dataset.id = p.id;
      e.innerHTML = \`<h3>\${p.by}</h3><small>\${p.at} · \${p.to}</small><p></p><div class="bar"><button class="react \${p.mine ? 'mine' : ''}">\${summary(p)}</button><button class="talk">\${count(p.comments)} comments</button></div>\`;
      e.querySelector('p').textContent = p.text;
      e.querySelector('.talk').addEventListener('click', () => {
        const open = e.querySelector(':scope > .tree');
        if (open) open.remove();
        else e.append(tree(p.comments));
      });
      return e;
    }),
  );
}
render();`, test: `return jsx({"do":[["x","[see('.post h3'), see('.react'), see('.talk')]"],["click",".post:nth-child(1) .talk"],["x","see('.post:nth-child(1) .tree span')"],["click",".post:nth-child(1) .talk"],["x","document.querySelectorAll('.tree').length"]]},["[[\\"Asha\\", \\"Dev\\"], [\\"👍❤️😮 18\\", \\"😂👍 12\\"], [\\"4 comments\\", \\"0 comments\\"]]","[\\"Where??\\", \\"Near the station.\\", \\"On my way.\\", \\"Without me?\\"]","0"]);` } },
    { exercise: { task: { en: `**Step 4.** **React and write.** A click on \`.react\` opens \`<div class="pick">\` with a button per sign in the bar (another click closes it); choosing one sets \`mine\` (the same again: \`null\`) and draws anew. \`#write\` puts a new post of \`Mia\` (\`at: 'now'\`, \`to\` from the list, no reactions) at the top; empty texts are ignored, the field is empty afterwards.`, hi: `**Step 4.** **React aur likhna.** \`.react\` par click bar mein \`<div class="pick">\` har sign ke button ke saath khole (phir click band kare); chunna \`mine\` set kare (wahi phir: \`null\`) aur dobara draw. \`#write\` \`Mia\` ka naya post (\`at: 'now'\`, \`to\` list se, reactions nahi) sabse upar; khaali text nahi, field phir khaali.` }, html: `<style data-cs>
@layer base {
  html { background: #e9edf2; }
  body { max-width: 460px; margin: auto; padding: 12px; color: #18222f; font-family: system-ui, sans-serif; }
  #write, .post { margin-bottom: 14px; padding: 14px 16px; border-radius: 16px; background: white; } #write { display: grid; grid-template-columns: 1fr auto; gap: 9px; } textarea { grid-column: 1 / 3; padding: 11px; border: 0; border-radius: 12px; background: #f0f3f7; font: inherit; resize: none; } #to { border: 0; background: none; color: #5a6b80; font: inherit; } #write button { padding: 10px 22px; border: 0; border-radius: 11px; background: #0f5b8f; color: white; font: inherit; font-weight: 600; }
  .post h3 { margin: 0; font-size: 16px; } .post small { color: #6b7b8f; } .post > p { font-size: 17px; line-height: 1.45; } .bar { position: relative; display: flex; justify-content: space-between; padding-top: 8px; border-top: 1px solid #e3e8ee; } .bar button { border: 0; background: none; font: inherit; color: #44566c; } .bar .mine { color: #0f5b8f; font-weight: 700; } .pick { position: absolute; bottom: 38px; left: 0; display: flex; gap: 4px; padding: 6px 10px; border-radius: 99px; background: white; box-shadow: 0 6px 24px #0003; } .pick[hidden] { display: none; } .pick button { font-size: 25px; padding: 3px; }
  .tree { margin: 6px 0 0; padding: 0 0 0 14px; border-left: 2px solid #e3e8ee; list-style: none; } .tree li { padding: 6px 0; } .tree b { font-size: 14px; } .tree button { border: 0; background: none; color: #0f5b8f; font-size: 13px; }
}
</style>
<form id="write"><textarea id="text" rows="2" placeholder="What is new, Mia?"></textarea><select id="to"><option>friends</option><option>everyone</option><option>only me</option></select><button>Post</button></form>
<main id="feed"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const SIGNS = { like: '👍', love: '❤️', haha: '😂', wow: '😮' };
const posts = [
  {
    id: 1,
    by: 'Asha',
    at: '2 h',
    to: 'friends',
    text: 'We found the best tea in town!',
    got: { like: 12, love: 5, haha: 0, wow: 1 },
    mine: null,
    comments: [
      {
        by: 'Dev',
        text: 'Where??',
        replies: [
          {
            by: 'Asha',
            text: 'Near the station.',
            replies: [{ by: 'Dev', text: 'On my way.', replies: [] }],
          },
        ],
      },
      { by: 'Ravi', text: 'Without me?', replies: [] },
    ],
  },
  {
    id: 2,
    by: 'Dev',
    at: '5 h',
    to: 'everyone',
    text: 'New bike, old legs.',
    got: { like: 3, love: 0, haha: 9, wow: 0 },
    mine: null,
    comments: [],
  },
];

function summary(p) {
  const got = { ...p.got };
  if (p.mine) got[p.mine]++;
  const used = Object.entries(got)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);
  if (!used.length) return 'Be the first';
  return \`\${used
    .slice(0, 3)
    .map(([k]) => SIGNS[k])
    .join('')} \${used.reduce((s, [, n]) => s + n, 0)}\`;
}

function tree(list) {
  const ul = document.createElement('ul');
  ul.className = 'tree';
  for (const c of list) {
    const li = document.createElement('li');
    li.append(
      Object.assign(document.createElement('b'), { textContent: c.by }),
      ' ',
      Object.assign(document.createElement('span'), {
        textContent: c.text,
      }),
    );
    if (c.replies.length) li.append(tree(c.replies));
    ul.append(li);
  }
  return ul;
}
const count = (list) => list.reduce((n, c) => n + 1 + count(c.replies), 0);

function render() {
  $('#feed').replaceChildren(
    ...posts.map((p) => {
      const e = Object.assign(document.createElement('article'), {
        className: 'post',
      });
      e.dataset.id = p.id;
      e.innerHTML = \`<h3>\${p.by}</h3><small>\${p.at} · \${p.to}</small><p></p><div class="bar"><button class="react \${p.mine ? 'mine' : ''}">\${summary(p)}</button><button class="talk">\${count(p.comments)} comments</button></div>\`;
      e.querySelector('p').textContent = p.text;
      e.querySelector('.talk').addEventListener('click', () => {
        const open = e.querySelector(':scope > .tree');
        if (open) open.remove();
        else e.append(tree(p.comments));
      });
      return e;
    }),
  );
}
render();

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SIGNS = { like: '👍', love: '❤️', haha: '😂', wow: '😮' };
const posts = [
  {
    id: 1,
    by: 'Asha',
    at: '2 h',
    to: 'friends',
    text: 'We found the best tea in town!',
    got: { like: 12, love: 5, haha: 0, wow: 1 },
    mine: null,
    comments: [
      {
        by: 'Dev',
        text: 'Where??',
        replies: [
          {
            by: 'Asha',
            text: 'Near the station.',
            replies: [{ by: 'Dev', text: 'On my way.', replies: [] }],
          },
        ],
      },
      { by: 'Ravi', text: 'Without me?', replies: [] },
    ],
  },
  {
    id: 2,
    by: 'Dev',
    at: '5 h',
    to: 'everyone',
    text: 'New bike, old legs.',
    got: { like: 3, love: 0, haha: 9, wow: 0 },
    mine: null,
    comments: [],
  },
];

function summary(p) {
  const got = { ...p.got };
  if (p.mine) got[p.mine]++;
  const used = Object.entries(got)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);
  if (!used.length) return 'Be the first';
  return \`\${used
    .slice(0, 3)
    .map(([k]) => SIGNS[k])
    .join('')} \${used.reduce((s, [, n]) => s + n, 0)}\`;
}

function tree(list) {
  const ul = document.createElement('ul');
  ul.className = 'tree';
  for (const c of list) {
    const li = document.createElement('li');
    li.append(
      Object.assign(document.createElement('b'), { textContent: c.by }),
      ' ',
      Object.assign(document.createElement('span'), {
        textContent: c.text,
      }),
    );
    if (c.replies.length) li.append(tree(c.replies));
    ul.append(li);
  }
  return ul;
}
const count = (list) => list.reduce((n, c) => n + 1 + count(c.replies), 0);

function render() {
  $('#feed').replaceChildren(
    ...posts.map((p) => {
      const e = Object.assign(document.createElement('article'), {
        className: 'post',
      });
      e.dataset.id = p.id;
      e.innerHTML = \`<h3>\${p.by}</h3><small>\${p.at} · \${p.to}</small><p></p><div class="bar"><button class="react \${p.mine ? 'mine' : ''}">\${summary(p)}</button><button class="talk">\${count(p.comments)} comments</button></div>\`;
      e.querySelector('p').textContent = p.text;
      e.querySelector('.talk').addEventListener('click', () => {
        const open = e.querySelector(':scope > .tree');
        if (open) open.remove();
        else e.append(tree(p.comments));
      });
      return e;
    }),
  );
}
render();

$('#feed').addEventListener('click', (event) => {
  const e = event.target.closest('.post');
  const p = e && posts.find((x) => x.id === Number(e.dataset.id));
  if (event.target.matches('.react')) {
    const open = e.querySelector('.pick');
    if (open) return open.remove();
    const pick = Object.assign(document.createElement('div'), {
      className: 'pick',
    });
    pick.innerHTML = Object.entries(SIGNS)
      .map(([k, s]) => \`<button data-k="\${k}">\${s}</button>\`)
      .join('');
    e.querySelector('.bar').append(pick);
  } else if (event.target.dataset.k) {
    p.mine =
      p.mine === event.target.dataset.k ? null : event.target.dataset.k;
    render();
  }
});
$('#write').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#text').value.trim();
  if (!text) return;
  posts.unshift({
    id: Date.now(),
    by: 'Mia',
    at: 'now',
    to: $('#to').value,
    text,
    got: { like: 0, love: 0, haha: 0, wow: 0 },
    mine: null,
    comments: [],
  });
  $('#text').value = '';
  render();
});`, test: `return jsx({"do":[["click",".post:nth-child(2) .react"],["see",".pick button"],["click",".pick [data-k=\\"love\\"]"],["x","[see('.post:nth-child(2) .react'), document.querySelectorAll('.mine').length, document.querySelectorAll('.pick').length]"],["click",".post:nth-child(2) .react"],["click",".pick [data-k=\\"love\\"]"],["see",".post:nth-child(2) .react"],["input","#text","<i>Hello</i>"],["pick","#to","only me"],["submit","#write"],["submit","#write"],["x","[see('.post h3'), see('.post:nth-child(1) p'), see('.post:nth-child(1) small'), see('.post:nth-child(1) .react')]"]]},["[\\"👍\\", \\"❤️\\", \\"😂\\", \\"😮\\"]","[\\"😂👍❤️ 13\\", 1, 0]","\\"😂👍 12\\"","[[\\"Mia\\", \\"Asha\\", \\"Dev\\"], \\"<i>Hello</i>\\", \\"now · only me\\", \\"Be the first\\"]"]);` } },
    { title: { en: 'Friends in a database', hi: 'Dost database mein' }, code: `CREATE TABLE friends (a TEXT, b TEXT, since TEXT, PRIMARY KEY (a, b), CHECK (a < b));
INSERT INTO friends VALUES ('asha', 'dev', '2024'), ('asha', 'mia', '2025'), ('dev', 'ravi', '2023'), ('mia', 'ravi', '2026');

WITH both(me, friend) AS (SELECT a, b FROM friends UNION ALL SELECT b, a FROM friends)
SELECT two.friend AS maybe, COUNT(*) AS in_common
FROM both one JOIN both two ON two.me = one.friend
WHERE one.me = 'asha' AND two.friend <> 'asha'
  AND two.friend NOT IN (SELECT friend FROM both WHERE me = 'asha')
GROUP BY two.friend;`, lang: 'sql' },
    { how: { en: '`CHECK (a < b)`: each friendship stands there only once, in alphabetical order. Otherwise "asha–dev" and "dev–asha" could contradict each other.', hi: '`CHECK (a < b)`: har dosti sirf ek baar, alphabetical order mein. Warna "asha–dev" aur "dev–asha" alag bol sakte hain.' } },
    { quiz: [{ q: { en: 'A post is for "friends". Where must this be checked?', hi: 'Post "friends" ke liye hai. Kahan check hona chahiye?' }, options: [{ en: 'In the page, with `hidden`', hi: 'Page mein, `hidden` se' }, { en: 'On the server, before the data is sent', hi: 'Server par, data bhejne se pehle' }, { en: 'Nowhere, people are honest', hi: 'Kahin nahi, log honest hain' }], answer: 1, why: { en: 'What arrives in the browser can be read by everybody, whether it is visible or not.', hi: 'Browser mein jo aaya use koi bhi padh sakta hai, dikhe ya na dikhe.' } }] },
  ],
};
