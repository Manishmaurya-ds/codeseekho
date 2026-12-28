export default {
  id: 'js-in-social',
  title: { en: 'Social media', hi: 'Social media' },
  blocks: [
    { en: 'Feeds, likes, comments, notifications, stories. The hard part is not showing one post, but deciding which of 10,000 posts comes first, and doing that in a few milliseconds.', hi: 'Feeds, likes, comments, notifications, stories. Mushkil ek post dikhana nahi, 10,000 mein se kaunsi pehle ye kuch milliseconds mein tay karna hai.' },
    { exercise: { task: { en: `Write the function \`feedScore\`. Order posts \`{ id, likes, comments, hours }\` by \`(likes + 3 * comments) / (hours + 2) ** 1.5\`, best first.

- \`feedScore([{ id: 1, likes: 100, comments: 0, hours: 48 }, { id: 2, likes: 10, comments: 2, hours: 1 }])\` → \`[2, 1]\`
- \`feedScore([])\` → \`[]\``, hi: `Function \`feedScore\` likho. Posts \`{ id, likes, comments, hours }\` ko \`(likes + 3 * comments) / (hours + 2) ** 1.5\` se, best pehle.

- \`feedScore([{ id: 1, likes: 100, comments: 0, hours: 48 }, { id: 2, likes: 10, comments: 2, hours: 1 }])\` → \`[2, 1]\`
- \`feedScore([])\` → \`[]\`` }, starter: `function feedScore(l) {
  
}`, solution: `function feedScore(l) {
  const s = (p) => (p.likes + 3 * p.comments) / (p.hours + 2) ** 1.5;
  return l.toSorted((a, b) => s(b) - s(a)).map((p) => p.id);
}`, test: 'return jsx({"f":"feedScore","args":["[{ id: 1, likes: 100, comments: 0, hours: 48 }, { id: 2, likes: 10, comments: 2, hours: 1 }]","[]"]},["[2, 1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`richText\`. Split a post into parts: \`[['text', 'Hi '], ['mention', 'asha'], ['tag', 'goa']]\` for \`@name\` and \`#tag\`.

- \`richText('Hi @asha see #goa!')\` → \`[["text", "Hi "], ["mention", "asha"], ["text", " see "], ["tag", "goa"], ["text", "!"]]\`
- \`richText('plain')\` → \`[["text", "plain"]]\``, hi: `Function \`richText\` likho. Post ko hisson mein: \`@name\` aur \`#tag\` ke liye \`[['text', 'Hi '], ['mention', 'asha'], ['tag', 'goa']]\`.

- \`richText('Hi @asha see #goa!')\` → \`[["text", "Hi "], ["mention", "asha"], ["text", " see "], ["tag", "goa"], ["text", "!"]]\`
- \`richText('plain')\` → \`[["text", "plain"]]\`` }, starter: `function richText(t) {
  
}`, solution: `function richText(t) {
  return t
    .split(/([@#]\\w+)/)
    .filter(Boolean)
    .map((p) =>
      /^@\\w/.test(p)
        ? ['mention', p.slice(1)]
        : /^#\\w/.test(p)
          ? ['tag', p.slice(1)]
          : ['text', p],
    );
}`, test: `return jsx({"f":"richText","args":["'Hi @asha see #goa!'","'plain'"]},["[[\\"text\\", \\"Hi \\"], [\\"mention\\", \\"asha\\"], [\\"text\\", \\" see \\"], [\\"tag\\", \\"goa\\"], [\\"text\\", \\"!\\"]]","[[\\"text\\", \\"plain\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`trending\`. Tags of the last hour against the hour before: growth \`now / (before + 1)\`; the best \`n\` with at least 3 uses now.

- \`trending({ goa: 10, tea: 4, x: 2 }, { goa: 9 }, 2)\` → \`["tea", "goa"]\`
- \`trending({}, {}, 3)\` → \`[]\``, hi: `Function \`trending\` likho. Aakhri ghante ke tags vs usse pehle: \`now / (before + 1)\`; best \`n\`, abhi kam se kam 3 baar.

- \`trending({ goa: 10, tea: 4, x: 2 }, { goa: 9 }, 2)\` → \`["tea", "goa"]\`
- \`trending({}, {}, 3)\` → \`[]\`` }, starter: `function trending(now, before, n) {
  
}`, solution: `function trending(now, before, n) {
  return Object.keys(now)
    .filter((t) => now[t] >= 3)
    .sort(
      (a, b) =>
        now[b] / ((before[b] ?? 0) + 1) - now[a] / ((before[a] ?? 0) + 1),
    )
    .slice(0, n);
}`, test: 'return jsx({"f":"trending","args":["{ goa: 10, tea: 4, x: 2 }, { goa: 9 }, 2","{}, {}, 3"]},["[\\"tea\\", \\"goa\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`notifyText\`. Group notifications: \`{ kind: 'like', names }\` → \`'Asha liked your post'\`, \`'Asha and Dev liked your post'\`, \`'Asha and 3 others liked your post'\`.

- \`notifyText({ kind: 'like', names: ['Asha'] })\` → \`"Asha liked your post"\`
- \`notifyText({ kind: 'comment', names: ['Asha', 'Dev'] })\` → \`"Asha and Dev commented on your post"\``, hi: `Function \`notifyText\` likho. Notifications jodo: \`{ kind: 'like', names }\` → \`'Asha liked your post'\`, \`'Asha and Dev liked your post'\`, \`'Asha and 3 others liked your post'\`.

- \`notifyText({ kind: 'like', names: ['Asha'] })\` → \`"Asha liked your post"\`
- \`notifyText({ kind: 'comment', names: ['Asha', 'Dev'] })\` → \`"Asha and Dev commented on your post"\`` }, starter: `function notifyText({ kind, names }) {
  
}`, solution: `function notifyText({ kind, names }) {
  const who =
    names.length === 1
      ? names[0]
      : names.length === 2
        ? names.join(' and ')
        : \`\${names[0]} and \${names.length - 1} others\`;
  return \`\${who} \${kind === 'like' ? 'liked' : 'commented on'} your post\`;
}`, test: `return jsx({"f":"notifyText","args":["{ kind: 'like', names: ['Asha'] }","{ kind: 'comment', names: ['Asha', 'Dev'] }","{ kind: 'like', names: ['A', 'B', 'C', 'D'] }"]},["\\"Asha liked your post\\"","\\"Asha and Dev commented on your post\\"","\\"A and 3 others liked your post\\""]);` } },
    { exercise: { task: { en: `Write the function \`canSee\`. Post \`{ by, visible: 'public' }\`; visible is \`'public'\`, \`'friends'\` or \`'me'\`. May \`viewer\` see it? \`friends\` is a list of the author. Blocked people never.

- \`canSee({ by: 'A', visible: 'friends' }, 'B', ['B'], [])\` → \`true\`
- \`canSee({ by: 'A', visible: 'public' }, 'C', [], ['C'])\` → \`false\``, hi: `Function \`canSee\` likho. Post \`{ by, visible }\`; visible \`'public'\`, \`'friends'\` ya \`'me'\`. Kya \`viewer\` dekh sakta? \`friends\` author ki list. Blocked kabhi nahi.

- \`canSee({ by: 'A', visible: 'friends' }, 'B', ['B'], [])\` → \`true\`
- \`canSee({ by: 'A', visible: 'public' }, 'C', [], ['C'])\` → \`false\`` }, starter: `function canSee(post, viewer, friends, blocked) {
  
}`, solution: `function canSee(post, viewer, friends, blocked) {
  if (post.by === viewer) return true;
  if (blocked.includes(viewer)) return false;
  return (
    post.visible === 'public' ||
    (post.visible === 'friends' && friends.includes(viewer))
  );
}`, test: `return jsx({"f":"canSee","args":["{ by: 'A', visible: 'friends' }, 'B', ['B'], []","{ by: 'A', visible: 'public' }, 'C', [], ['C']","{ by: 'A', visible: 'me' }, 'A', [], []","{ by: 'A', visible: 'me' }, 'B', ['B'], []"]},["true","false","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`storyBar\`. Stories \`{ user, at, seen }\` younger than 24 hours: unseen first, inside of both newest first. Users.

- \`storyBar([], 5)\` → \`[]\``, hi: `Function \`storyBar\` likho. 24 ghante se chhoti stories \`{ user, at, seen }\`: na dekhi pehle, dono mein nayi pehle. Users.

- \`storyBar([], 5)\` → \`[]\`` }, starter: `function storyBar(l, now) {
  
}`, solution: `function storyBar(l, now) {
  return l
    .filter((s) => now - s.at < 24)
    .sort((a, b) => a.seen - b.seen || b.at - a.at)
    .map((s) => s.user);
}`, test: `return jsx({"f":"storyBar","args":["[{ user: 'A', at: 90, seen: true }, { user: 'B', at: 80, seen: false }, { user: 'C', at: 60, seen: false }, { user: 'D', at: 95, seen: false }], 100","[], 5"]},["[\\"D\\", \\"B\\", \\"A\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`flattenThread\`. Comments \`{ id, parent }\` in the order of the times → list \`[id, depth]\`: answers directly below.

- \`flattenThread([{ id: 1, parent: null }, { id: 2, parent: null }, { id: 3, parent: 1 }, { id: 4, parent: 3 }])\` → \`[[1, 0], [3, 1], [4, 2], [2, 0]]\`
- \`flattenThread([])\` → \`[]\``, hi: `Function \`flattenThread\` likho. Comments \`{ id, parent }\` time ke order mein → \`[id, depth]\` list: jawab seedhe neeche.

- \`flattenThread([{ id: 1, parent: null }, { id: 2, parent: null }, { id: 3, parent: 1 }, { id: 4, parent: 3 }])\` → \`[[1, 0], [3, 1], [4, 2], [2, 0]]\`
- \`flattenThread([])\` → \`[]\`` }, starter: `function flattenThread(l) {
  
}`, solution: `function flattenThread(l) {
  const go = (p, d) =>
    l
      .filter((c) => c.parent === p)
      .flatMap((c) => [[c.id, d], ...go(c.id, d + 1)]);
  return go(null, 0);
}`, test: 'return jsx({"f":"flattenThread","args":["[{ id: 1, parent: null }, { id: 2, parent: null }, { id: 3, parent: 1 }, { id: 4, parent: 3 }]","[]"]},["[[1, 0], [3, 1], [4, 2], [2, 0]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`spamScore\`. Points: more than 3 links +3, more than 50 % big letters +2, a sign repeated 5 times +1, words of the list +2 each.

- \`spamScore('BUY NOW!!!!! free', ['free', 'win'])\` → \`5\`
- \`spamScore('Hello there', ['free'])\` → \`0\``, hi: `Function \`spamScore\` likho. Points: 3 se zyada links +3, 50 % se zyada bade letters +2, ek sign 5 baar +1, list ka har word +2.

- \`spamScore('BUY NOW!!!!! free', ['free', 'win'])\` → \`5\`
- \`spamScore('Hello there', ['free'])\` → \`0\`` }, starter: `function spamScore(t, words) {
  
}`, solution: `function spamScore(t, words) {
  const letters = t.replace(/[^a-z]/gi, '');
  return (
    ((t.match(/https?:/g) ?? []).length > 3 ? 3 : 0) +
    (letters && letters.replace(/[^A-Z]/g, '').length / letters.length > 0.5
      ? 2
      : 0) +
    (/(.)\\1{4}/.test(t) ? 1 : 0) +
    words.filter((w) => t.toLowerCase().includes(w)).length * 2
  );
}`, test: `return jsx({"f":"spamScore","args":["'BUY NOW!!!!! free', ['free', 'win']","'Hello there', ['free']"]},["5","0"]);` } },
    { exercise: { task: { en: `Write the function \`mutualCount\`. How many followers do two people have in common, and does each follow the other? \`follows\` = \`{ who: [whom] }\`.

- \`mutualCount({ A: ['B', 'C'], B: ['A'], C: ['A', 'B'], D: ['A', 'B'] }, 'A', 'B')\` → \`{ common: 2, mutual: true }\`
- \`mutualCount({ A: [], B: [] }, 'A', 'B')\` → \`{ common: 0, mutual: false }\``, hi: `Function \`mutualCount\` likho. Do logon ke common followers kitne, aur kya dono ek doosre ko follow? \`follows\` = \`{ who: [whom] }\`.

- \`mutualCount({ A: ['B', 'C'], B: ['A'], C: ['A', 'B'], D: ['A', 'B'] }, 'A', 'B')\` → \`{ common: 2, mutual: true }\`
- \`mutualCount({ A: [], B: [] }, 'A', 'B')\` → \`{ common: 0, mutual: false }\`` }, starter: `function mutualCount(f, a, b) {
  
}`, solution: `function mutualCount(f, a, b) {
  return {
    common: Object.keys(f).filter(
      (x) => f[x].includes(a) && f[x].includes(b),
    ).length,
    mutual: f[a].includes(b) && f[b].includes(a),
  };
}`, test: `return jsx({"f":"mutualCount","args":["{ A: ['B', 'C'], B: ['A'], C: ['A', 'B'], D: ['A', 'B'] }, 'A', 'B'","{ A: [], B: [] }, 'A', 'B'"]},["{ common: 2, mutual: true }","{ common: 0, mutual: false }"]);` } },
    { exercise: { task: { en: `Write the function \`engagement\`. Likes + comments per follower in percent, average over all posts, two digits.

- \`engagement([{ likes: 50, comments: 10 }, { likes: 20, comments: 0 }], 1000)\` → \`4\`
- \`engagement([], 10)\` → \`0\``, hi: `Function \`engagement\` likho. Har follower par likes + comments percent, saari posts ka average, do digits.

- \`engagement([{ likes: 50, comments: 10 }, { likes: 20, comments: 0 }], 1000)\` → \`4\`
- \`engagement([], 10)\` → \`0\`` }, starter: `function engagement(posts, followers) {
  
}`, solution: `function engagement(posts, followers) {
  return posts.length
    ? Math.round(
        (posts.reduce((s, p) => s + p.likes + p.comments, 0) /
          posts.length /
          followers) *
          10000,
      ) / 100
    : 0;
}`, test: 'return jsx({"f":"engagement","args":["[{ likes: 50, comments: 10 }, { likes: 20, comments: 0 }], 1000","[], 10"]},["4","0"]);' } },
    { exercise: { task: { en: `Write the function \`pollResult\`. Poll \`{ option: votes }\`: percent that together make exactly 100 (biggest remainders get the missing points).

- \`pollResult({ a: 1, b: 1, c: 1 })\` → \`{ a: 34, b: 33, c: 33 }\`
- \`pollResult({ x: 3, y: 1 })\` → \`{ x: 75, y: 25 }\``, hi: `Function \`pollResult\` likho. Poll \`{ option: votes }\`: percent jinka jod theek 100 (sabse bade remainders ko bache points).

- \`pollResult({ a: 1, b: 1, c: 1 })\` → \`{ a: 34, b: 33, c: 33 }\`
- \`pollResult({ x: 3, y: 1 })\` → \`{ x: 75, y: 25 }\`` }, starter: `function pollResult(v) {
  
}`, solution: `function pollResult(v) {
  const all = Object.values(v).reduce((a, b) => a + b, 0);
  const e = Object.entries(v).map(([k, n]) => ({
    k,
    p: Math.floor((n * 100) / all),
    r: ((n * 100) / all) % 1,
  }));
  let left = 100 - e.reduce((s, x) => s + x.p, 0);
  for (const x of e.toSorted((a, b) => b.r - a.r)) if (left-- > 0) x.p++;
  return Object.fromEntries(e.map((x) => [x.k, x.p]));
}`, test: 'return jsx({"f":"pollResult","args":["{ a: 1, b: 1, c: 1 }","{ x: 3, y: 1 }"]},["{ a: 34, b: 33, c: 33 }","{ x: 75, y: 25 }"]);' } },
    { exercise: { task: { en: `Write the function \`onlineDot\`. Last seen in seconds ago: under 60 \`'online'\`, under an hour \`'12m'\`, under a day \`'5h'\`, otherwise \`'3d'\`.

- \`onlineDot(10)\` → \`"online"\`
- \`onlineDot(725)\` → \`"12m"\``, hi: `Function \`onlineDot\` likho. Kitne seconds pehle dikha: 60 se kam \`'online'\`, ghante se kam \`'12m'\`, din se kam \`'5h'\`, warna \`'3d'\`.

- \`onlineDot(10)\` → \`"online"\`
- \`onlineDot(725)\` → \`"12m"\`` }, starter: `function onlineDot(s) {
  
}`, solution: `function onlineDot(s) {
  return s < 60
    ? 'online'
    : s < 3600
      ? \`\${Math.floor(s / 60)}m\`
      : s < 86400
        ? \`\${Math.floor(s / 3600)}h\`
        : \`\${Math.floor(s / 86400)}d\`;
}`, test: 'return jsx({"f":"onlineDot","args":["10","725","18000","300000"]},["\\"online\\"","\\"12m\\"","\\"5h\\"","\\"3d\\""]);' } },
  ],
};
