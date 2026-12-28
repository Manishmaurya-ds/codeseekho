export default {
  id: 'js-big-search',
  title: { en: 'A search engine (like Google)', hi: 'Search engine (Google jaisa)' },
  blocks: [
    { en: 'Four parts: a **crawler** walks from link to link and collects pages; the **index** notes for each word on which pages it stands; the **ranking** puts the best first; the **result page** shows them within a tenth of a second. You build all four, small but complete.', hi: 'Chaar hisse: **crawler** link se link chalkar pages jama karta hai; **index** har word ke liye likhta hai kin pages par; **ranking** best pehle; **result page** dasve hisse second mein dikhata hai. Chaaron banaoge, chhote par poore.' },
    { exercise: { task: { en: `Write the function \`crawl\`. The crawler: \`web\` = \`{ url: { text, links } }\`. Begin at \`start\`, visit breadth-first each page once, follow only links that exist, at most \`max\` pages. Give the urls in the order of the visit.

- \`crawl({ a: { links: ['b', 'c'] }, b: { links: ['a', 'd'] }, c: { links: ['x'] }, d: { links: [] } }, 'a', 10)\` → \`["a", "b", "c", "d"]\`
- \`crawl({ a: { links: ['b'] }, b: { links: ['c'] }, c: { links: [] } }, 'a', 2)\` → \`["a", "b"]\``, hi: `Function \`crawl\` likho. Crawler: \`web\` = \`{ url: { text, links } }\`. \`start\` se, breadth-first, har page ek baar, sirf maujood links, max \`max\` pages. Visit ke order mein urls.

- \`crawl({ a: { links: ['b', 'c'] }, b: { links: ['a', 'd'] }, c: { links: ['x'] }, d: { links: [] } }, 'a', 10)\` → \`["a", "b", "c", "d"]\`
- \`crawl({ a: { links: ['b'] }, b: { links: ['c'] }, c: { links: [] } }, 'a', 2)\` → \`["a", "b"]\`` }, starter: `function crawl(web, start, max) {
  
}`, solution: `function crawl(web, start, max) {
  const seen = [start];
  for (let i = 0; i < seen.length && seen.length < max; i++)
    for (const l of web[seen[i]].links)
      if (web[l] && !seen.includes(l) && seen.length < max) seen.push(l);
  return seen;
}`, test: `return jsx({"f":"crawl","args":["{ a: { links: ['b', 'c'] }, b: { links: ['a', 'd'] }, c: { links: ['x'] }, d: { links: [] } }, 'a', 10","{ a: { links: ['b'] }, b: { links: ['c'] }, c: { links: [] } }, 'a', 2"]},["[\\"a\\", \\"b\\", \\"c\\", \\"d\\"]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`wordIndex\`. The index: \`pages\` = \`{ url: text }\` → \`{ word: [urls] }\`: small letters, only letters and digits, each url once per word, words in alphabetical order.

- \`wordIndex({ a: 'Tea and milk', b: 'Milk! Milk?' })\` → \`{ and: ["a"], milk: ["a", "b"], tea: ["a"] }\`
- \`wordIndex({})\` → \`{}\``, hi: `Function \`wordIndex\` likho. Index: \`pages\` = \`{ url: text }\` → \`{ word: [urls] }\`: chhote letters, sirf letters aur digits, har url ek baar, words alphabetically.

- \`wordIndex({ a: 'Tea and milk', b: 'Milk! Milk?' })\` → \`{ and: ["a"], milk: ["a", "b"], tea: ["a"] }\`
- \`wordIndex({})\` → \`{}\`` }, starter: `function wordIndex(pages) {
  
}`, solution: `function wordIndex(pages) {
  const out = {};
  for (const [url, text] of Object.entries(pages))
    for (const w of new Set(text.toLowerCase().match(/[a-z0-9]+/g)))
      (out[w] ??= []).push(url);
  return Object.fromEntries(
    Object.entries(out).sort(([a], [b]) => a.localeCompare(b)),
  );
}`, test: `return jsx({"f":"wordIndex","args":["{ a: 'Tea and milk', b: 'Milk! Milk?' }","{}"]},["{ and: [\\"a\\"], milk: [\\"a\\", \\"b\\"], tea: [\\"a\\"] }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`pageRank\`. Links are votes. All pages begin with \`1 / n\`; in each round a page gets \`0.15 / n + 0.85 × sum(rank of the linking page / its number of links)\`. 20 rounds, three digits. \`links\` = \`{ a: ['b'], … }\`; each page has at least one link.

- \`pageRank({ a: ['b'], b: ['c'], c: ['a'] })\` → \`{ a: 0.333, b: 0.333, c: 0.333 }\`
- \`pageRank({ a: ['b'], b: ['a'], c: ['a'] })\` → \`{ a: 0.481, b: 0.469, c: 0.05 }\``, hi: `Function \`pageRank\` likho. Links votes hain. Sab pages \`1 / n\` se; har round page ko \`0.15 / n + 0.85 × jod(link karne wale page ka rank / uske links)\`. 20 rounds, teen digits. \`links\` = \`{ a: ['b'], … }\`; har page ka kam se kam ek link.

- \`pageRank({ a: ['b'], b: ['c'], c: ['a'] })\` → \`{ a: 0.333, b: 0.333, c: 0.333 }\`
- \`pageRank({ a: ['b'], b: ['a'], c: ['a'] })\` → \`{ a: 0.481, b: 0.469, c: 0.05 }\`` }, starter: `function pageRank(links) {
  
}`, solution: `function pageRank(links) {
  const names = Object.keys(links);
  const n = names.length;
  let rank = Object.fromEntries(names.map((p) => [p, 1 / n]));
  for (let i = 0; i < 20; i++) {
    const next = Object.fromEntries(names.map((p) => [p, 0.15 / n]));
    for (const p of names)
      for (const to of links[p])
        next[to] += (0.85 * rank[p]) / links[p].length;
    rank = next;
  }
  return Object.fromEntries(
    names.map((p) => [p, Number(rank[p].toFixed(3))]),
  );
}`, test: `return jsx({"f":"pageRank","args":["{ a: ['b'], b: ['c'], c: ['a'] }","{ a: ['b'], b: ['a'], c: ['a'] }"]},["{ a: 0.333, b: 0.333, c: 0.333 }","{ a: 0.481, b: 0.469, c: 0.05 }"]);` } },
    { exercise: { task: { en: `Write the function \`didYouMean\`. "Did you mean …?": the known word with the smallest edit distance (insert, delete, replace), at most 2, equal: the first; the word itself or nothing near: \`''\`.

- \`didYouMean('javscript', ['java', 'javascript', 'json'])\` → \`"javascript"\`
- \`didYouMean('tea', ['tea', 'sea'])\` → \`""\``, hi: `Function \`didYouMean\` likho. "Kya matlab tha …?": sabse kam edit distance (insert, delete, replace) wala jaana hua word, max 2, barabar: pehla; wahi word ya kuch paas nahi: \`''\`.

- \`didYouMean('javscript', ['java', 'javascript', 'json'])\` → \`"javascript"\`
- \`didYouMean('tea', ['tea', 'sea'])\` → \`""\`` }, starter: `function didYouMean(word, known) {
  
}`, solution: `function didYouMean(word, known) {
  if (known.includes(word)) return '';
  const far = (a, b) => {
    let row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++)
        next[j] = Math.min(
          row[j] + 1,
          next[j - 1] + 1,
          row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
      row = next;
    }
    return row[b.length];
  };
  let best = '';
  let least = 3;
  for (const k of known) {
    const d = far(word, k);
    if (d < least) {
      best = k;
      least = d;
    }
  }
  return best;
}`, test: `return jsx({"f":"didYouMean","args":["'javscript', ['java', 'javascript', 'json']","'tea', ['tea', 'sea']","'xylophone', ['tea']"]},["\\"javascript\\"","\\"\\"","\\"\\""]);` } },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** **Ranking.** `search(text)`: all words of the text must be on the page (whole words in title or text, any case). Points: per word 5 if it stands in the title, plus how often it stands in the text, all times `1 + log10(links + 1)`. Best first; give `[{ page, points }]` with one digit.', hi: '**Step 1.** **Ranking.** `search(text)`: text ke saare words page par hon (poore words title ya text mein, koi bhi case). Points: har word title mein ho toh 5, plus text mein kitni baar, sab guna `1 + log10(links + 1)`. Best pehle; `[{ page, points }]` ek digit ke saath.' }, html: `<style data-cs>
@layer base {
  html { background: #fffdf8; } body { max-width: 460px; margin: auto; padding: 18px; color: #1f2328; font-family: system-ui, sans-serif; } .logo { display: block; margin: 20px 0 16px; font: 800 44px/1 Georgia, serif; letter-spacing: -2px; text-align: center; color: #0a6b5d; } .field { position: relative; } #q { box-sizing: border-box; width: 100%; padding: 15px 20px; border: 1.5px solid #d8d2c4; border-radius: 16px; background: white; font: inherit; } #q:focus { outline: 0; border-color: #0a6b5d; } #ideas { position: absolute; z-index: 2; left: 0; right: 0; margin: 6px 0 0; padding: 6px; border-radius: 16px; background: white; box-shadow: 0 12px 34px #0002; list-style: none; } #ideas:empty { display: none; } #ideas li { padding: 10px 14px; border-radius: 10px; } #ideas li:hover { background: #eef5f2; } #ideas b { font-weight: 800; } #stats { color: #7c776b; font-size: 14px; } #hits { padding: 0; list-style: none; } #hits li { margin-bottom: 22px; } #hits small { color: #0a6b5d; } #hits a { display: block; margin: 2px 0; color: #1a3fae; font-size: 19px; text-decoration: none; } #hits p { margin: 0; line-height: 1.5; color: #4a4f57; } mark { background: none; color: inherit; font-weight: 700; }
}
</style>
<div id="home"><b class="logo">khoj</b><div class="field"><input id="q" autocomplete="off" aria-label="Search"><ul id="ideas"></ul></div></div><p id="stats"></p><ol id="hits"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const PAGES = [
  {
    url: 'tea.example/green',
    title: 'Green tea',
    text: 'Green tea is not fermented. The water should have 80 degrees, not more. Good tea needs time.',
    links: 9,
  },
  {
    url: 'tea.example/masala',
    title: 'Masala chai',
    text: 'Boil the water with ginger, cardamom and black tea. Then add milk.',
    links: 30,
  },
  {
    url: 'code.example/js',
    title: 'Learn JavaScript',
    text: 'JavaScript runs in each browser. A page with JavaScript can react.',
    links: 50,
  },
  {
    url: 'milk.example',
    title: 'Milk',
    text: 'Milk comes from cows. Tea with milk is popular in India.',
    links: 3,
  },
];
const PAST = [
  'tea with milk',
  'tea shop near me',
  'javascript course',
  'tea without sugar',
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PAGES = [
  {
    url: 'tea.example/green',
    title: 'Green tea',
    text: 'Green tea is not fermented. The water should have 80 degrees, not more. Good tea needs time.',
    links: 9,
  },
  {
    url: 'tea.example/masala',
    title: 'Masala chai',
    text: 'Boil the water with ginger, cardamom and black tea. Then add milk.',
    links: 30,
  },
  {
    url: 'code.example/js',
    title: 'Learn JavaScript',
    text: 'JavaScript runs in each browser. A page with JavaScript can react.',
    links: 50,
  },
  {
    url: 'milk.example',
    title: 'Milk',
    text: 'Milk comes from cows. Tea with milk is popular in India.',
    links: 3,
  },
];
const PAST = [
  'tea with milk',
  'tea shop near me',
  'javascript course',
  'tea without sugar',
];

const wordsOf = (text) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
function search(text) {
  const wanted = wordsOf(text);
  const out = [];
  for (const page of PAGES) {
    const [title, body] = [wordsOf(page.title), wordsOf(page.text)];
    if (
      !wanted.length ||
      !wanted.every((w) => title.includes(w) || body.includes(w))
    )
      continue;
    const raw = wanted.reduce(
      (s, w) =>
        s +
        (title.includes(w) ? 5 : 0) +
        body.filter((x) => x === w).length,
      0,
    );
    out.push({
      page,
      points: Number((raw * (1 + Math.log10(page.links + 1))).toFixed(1)),
    });
  }
  return out.sort((a, b) => b.points - a.points);
}`, test: `return jsx({"do":[["x","['tea', 'milk tea', 'JavaScript', 'cow', ''].map((t) => search(t).map((h) => [h.page.title, h.points]))"]]},["[[[\\"Green tea\\", 14], [\\"Masala chai\\", 2.5], [\\"Milk\\", 1.6]], [[\\"Milk\\", 12.8], [\\"Masala chai\\", 5]], [[\\"Learn JavaScript\\", 19]], [], []]"]);` } },
    { exercise: { task: { en: '**Step 2.** **The result page.** `show(text)`: `#stats` `3 results`; `#hits` `<li><small>url</small><a href="https://url">title</a><p>…</p></li>`: the text is cut to the sentence with the first word that was found (split at `. `), all searched words in `<mark>`. Without hits: `Nothing found for tee`.', hi: '**Step 2.** **Result page.** `show(text)`: `#stats` `3 results`; `#hits` `<li><small>url</small><a href="https://url">title</a><p>…</p></li>`: text us sentence tak jisme pehla word mila (`. ` par split), saare searched words `<mark>` mein. Kuch na mile: `Nothing found for tee`.' }, html: `<style data-cs>
@layer base {
  html { background: #fffdf8; } body { max-width: 460px; margin: auto; padding: 18px; color: #1f2328; font-family: system-ui, sans-serif; } .logo { display: block; margin: 20px 0 16px; font: 800 44px/1 Georgia, serif; letter-spacing: -2px; text-align: center; color: #0a6b5d; } .field { position: relative; } #q { box-sizing: border-box; width: 100%; padding: 15px 20px; border: 1.5px solid #d8d2c4; border-radius: 16px; background: white; font: inherit; } #q:focus { outline: 0; border-color: #0a6b5d; } #ideas { position: absolute; z-index: 2; left: 0; right: 0; margin: 6px 0 0; padding: 6px; border-radius: 16px; background: white; box-shadow: 0 12px 34px #0002; list-style: none; } #ideas:empty { display: none; } #ideas li { padding: 10px 14px; border-radius: 10px; } #ideas li:hover { background: #eef5f2; } #ideas b { font-weight: 800; } #stats { color: #7c776b; font-size: 14px; } #hits { padding: 0; list-style: none; } #hits li { margin-bottom: 22px; } #hits small { color: #0a6b5d; } #hits a { display: block; margin: 2px 0; color: #1a3fae; font-size: 19px; text-decoration: none; } #hits p { margin: 0; line-height: 1.5; color: #4a4f57; } mark { background: none; color: inherit; font-weight: 700; }
}
</style>
<div id="home"><b class="logo">khoj</b><div class="field"><input id="q" autocomplete="off" aria-label="Search"><ul id="ideas"></ul></div></div><p id="stats"></p><ol id="hits"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const PAGES = [
  {
    url: 'tea.example/green',
    title: 'Green tea',
    text: 'Green tea is not fermented. The water should have 80 degrees, not more. Good tea needs time.',
    links: 9,
  },
  {
    url: 'tea.example/masala',
    title: 'Masala chai',
    text: 'Boil the water with ginger, cardamom and black tea. Then add milk.',
    links: 30,
  },
  {
    url: 'code.example/js',
    title: 'Learn JavaScript',
    text: 'JavaScript runs in each browser. A page with JavaScript can react.',
    links: 50,
  },
  {
    url: 'milk.example',
    title: 'Milk',
    text: 'Milk comes from cows. Tea with milk is popular in India.',
    links: 3,
  },
];
const PAST = [
  'tea with milk',
  'tea shop near me',
  'javascript course',
  'tea without sugar',
];

const wordsOf = (text) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
function search(text) {
  const wanted = wordsOf(text);
  const out = [];
  for (const page of PAGES) {
    const [title, body] = [wordsOf(page.title), wordsOf(page.text)];
    if (
      !wanted.length ||
      !wanted.every((w) => title.includes(w) || body.includes(w))
    )
      continue;
    const raw = wanted.reduce(
      (s, w) =>
        s +
        (title.includes(w) ? 5 : 0) +
        body.filter((x) => x === w).length,
      0,
    );
    out.push({
      page,
      points: Number((raw * (1 + Math.log10(page.links + 1))).toFixed(1)),
    });
  }
  return out.sort((a, b) => b.points - a.points);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PAGES = [
  {
    url: 'tea.example/green',
    title: 'Green tea',
    text: 'Green tea is not fermented. The water should have 80 degrees, not more. Good tea needs time.',
    links: 9,
  },
  {
    url: 'tea.example/masala',
    title: 'Masala chai',
    text: 'Boil the water with ginger, cardamom and black tea. Then add milk.',
    links: 30,
  },
  {
    url: 'code.example/js',
    title: 'Learn JavaScript',
    text: 'JavaScript runs in each browser. A page with JavaScript can react.',
    links: 50,
  },
  {
    url: 'milk.example',
    title: 'Milk',
    text: 'Milk comes from cows. Tea with milk is popular in India.',
    links: 3,
  },
];
const PAST = [
  'tea with milk',
  'tea shop near me',
  'javascript course',
  'tea without sugar',
];

const wordsOf = (text) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
function search(text) {
  const wanted = wordsOf(text);
  const out = [];
  for (const page of PAGES) {
    const [title, body] = [wordsOf(page.title), wordsOf(page.text)];
    if (
      !wanted.length ||
      !wanted.every((w) => title.includes(w) || body.includes(w))
    )
      continue;
    const raw = wanted.reduce(
      (s, w) =>
        s +
        (title.includes(w) ? 5 : 0) +
        body.filter((x) => x === w).length,
      0,
    );
    out.push({
      page,
      points: Number((raw * (1 + Math.log10(page.links + 1))).toFixed(1)),
    });
  }
  return out.sort((a, b) => b.points - a.points);
}

function show(text) {
  const hits = search(text);
  const wanted = wordsOf(text);
  $('#stats').textContent = hits.length
    ? \`\${hits.length} result\${hits.length === 1 ? '' : 's'}\`
    : \`Nothing found for \${text}\`;
  $('#hits').innerHTML = hits
    .map(({ page }) => {
      const sentence =
        page.text
          .split('. ')
          .find((s) => wordsOf(s).some((w) => wanted.includes(w))) ??
        page.text;
      const marked = sentence.replace(/[A-Za-z0-9]+/g, (w) =>
        wanted.includes(w.toLowerCase()) ? \`<mark>\${w}</mark>\` : w,
      );
      return \`<li><small>\${page.url}</small><a href="https://\${page.url}">\${page.title}</a><p>\${marked}</p></li>\`;
    })
    .join('');
}`, test: `return jsx({"do":[["x","(() => { show('milk'); return [see('#stats'), see('#hits a'), see('#hits p'), see('#hits mark')]; })()"],["x","(() => { show('tee'); return [see('#stats'), document.querySelectorAll('#hits li').length]; })()"]]},["[\\"2 results\\", [\\"Milk\\", \\"Masala chai\\"], [\\"Milk comes from cows\\", \\"Then add milk.\\"], [\\"Milk\\", \\"milk\\"]]","[\\"Nothing found for tee\\", 0]"]);` } },
    { exercise: { task: { en: '**Step 3.** **Ideas while typing.** With `input` `#ideas` shows at most 3 of `PAST` that begin with the text; the part that is **not** typed yet stands in `<b>`: `tea <b>shop near me</b>`. `Enter` searches the text, a click on an idea takes it and searches; both empty `#ideas`.', hi: '**Step 3.** **Likhte waqt ideas.** `input` par `#ideas` `PAST` mein se max 3 dikhaye jo text se shuru; jo **abhi nahi** likha wo `<b>` mein: `tea <b>shop near me</b>`. `Enter` text search kare, idea par click use le aur search; dono `#ideas` khaali karein.' }, html: `<style data-cs>
@layer base {
  html { background: #fffdf8; } body { max-width: 460px; margin: auto; padding: 18px; color: #1f2328; font-family: system-ui, sans-serif; } .logo { display: block; margin: 20px 0 16px; font: 800 44px/1 Georgia, serif; letter-spacing: -2px; text-align: center; color: #0a6b5d; } .field { position: relative; } #q { box-sizing: border-box; width: 100%; padding: 15px 20px; border: 1.5px solid #d8d2c4; border-radius: 16px; background: white; font: inherit; } #q:focus { outline: 0; border-color: #0a6b5d; } #ideas { position: absolute; z-index: 2; left: 0; right: 0; margin: 6px 0 0; padding: 6px; border-radius: 16px; background: white; box-shadow: 0 12px 34px #0002; list-style: none; } #ideas:empty { display: none; } #ideas li { padding: 10px 14px; border-radius: 10px; } #ideas li:hover { background: #eef5f2; } #ideas b { font-weight: 800; } #stats { color: #7c776b; font-size: 14px; } #hits { padding: 0; list-style: none; } #hits li { margin-bottom: 22px; } #hits small { color: #0a6b5d; } #hits a { display: block; margin: 2px 0; color: #1a3fae; font-size: 19px; text-decoration: none; } #hits p { margin: 0; line-height: 1.5; color: #4a4f57; } mark { background: none; color: inherit; font-weight: 700; }
}
</style>
<div id="home"><b class="logo">khoj</b><div class="field"><input id="q" autocomplete="off" aria-label="Search"><ul id="ideas"></ul></div></div><p id="stats"></p><ol id="hits"></ol>`, starter: `const $ = (selector) => document.querySelector(selector);
const PAGES = [
  {
    url: 'tea.example/green',
    title: 'Green tea',
    text: 'Green tea is not fermented. The water should have 80 degrees, not more. Good tea needs time.',
    links: 9,
  },
  {
    url: 'tea.example/masala',
    title: 'Masala chai',
    text: 'Boil the water with ginger, cardamom and black tea. Then add milk.',
    links: 30,
  },
  {
    url: 'code.example/js',
    title: 'Learn JavaScript',
    text: 'JavaScript runs in each browser. A page with JavaScript can react.',
    links: 50,
  },
  {
    url: 'milk.example',
    title: 'Milk',
    text: 'Milk comes from cows. Tea with milk is popular in India.',
    links: 3,
  },
];
const PAST = [
  'tea with milk',
  'tea shop near me',
  'javascript course',
  'tea without sugar',
];

const wordsOf = (text) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
function search(text) {
  const wanted = wordsOf(text);
  const out = [];
  for (const page of PAGES) {
    const [title, body] = [wordsOf(page.title), wordsOf(page.text)];
    if (
      !wanted.length ||
      !wanted.every((w) => title.includes(w) || body.includes(w))
    )
      continue;
    const raw = wanted.reduce(
      (s, w) =>
        s +
        (title.includes(w) ? 5 : 0) +
        body.filter((x) => x === w).length,
      0,
    );
    out.push({
      page,
      points: Number((raw * (1 + Math.log10(page.links + 1))).toFixed(1)),
    });
  }
  return out.sort((a, b) => b.points - a.points);
}

function show(text) {
  const hits = search(text);
  const wanted = wordsOf(text);
  $('#stats').textContent = hits.length
    ? \`\${hits.length} result\${hits.length === 1 ? '' : 's'}\`
    : \`Nothing found for \${text}\`;
  $('#hits').innerHTML = hits
    .map(({ page }) => {
      const sentence =
        page.text
          .split('. ')
          .find((s) => wordsOf(s).some((w) => wanted.includes(w))) ??
        page.text;
      const marked = sentence.replace(/[A-Za-z0-9]+/g, (w) =>
        wanted.includes(w.toLowerCase()) ? \`<mark>\${w}</mark>\` : w,
      );
      return \`<li><small>\${page.url}</small><a href="https://\${page.url}">\${page.title}</a><p>\${marked}</p></li>\`;
    })
    .join('');
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PAGES = [
  {
    url: 'tea.example/green',
    title: 'Green tea',
    text: 'Green tea is not fermented. The water should have 80 degrees, not more. Good tea needs time.',
    links: 9,
  },
  {
    url: 'tea.example/masala',
    title: 'Masala chai',
    text: 'Boil the water with ginger, cardamom and black tea. Then add milk.',
    links: 30,
  },
  {
    url: 'code.example/js',
    title: 'Learn JavaScript',
    text: 'JavaScript runs in each browser. A page with JavaScript can react.',
    links: 50,
  },
  {
    url: 'milk.example',
    title: 'Milk',
    text: 'Milk comes from cows. Tea with milk is popular in India.',
    links: 3,
  },
];
const PAST = [
  'tea with milk',
  'tea shop near me',
  'javascript course',
  'tea without sugar',
];

const wordsOf = (text) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
function search(text) {
  const wanted = wordsOf(text);
  const out = [];
  for (const page of PAGES) {
    const [title, body] = [wordsOf(page.title), wordsOf(page.text)];
    if (
      !wanted.length ||
      !wanted.every((w) => title.includes(w) || body.includes(w))
    )
      continue;
    const raw = wanted.reduce(
      (s, w) =>
        s +
        (title.includes(w) ? 5 : 0) +
        body.filter((x) => x === w).length,
      0,
    );
    out.push({
      page,
      points: Number((raw * (1 + Math.log10(page.links + 1))).toFixed(1)),
    });
  }
  return out.sort((a, b) => b.points - a.points);
}

function show(text) {
  const hits = search(text);
  const wanted = wordsOf(text);
  $('#stats').textContent = hits.length
    ? \`\${hits.length} result\${hits.length === 1 ? '' : 's'}\`
    : \`Nothing found for \${text}\`;
  $('#hits').innerHTML = hits
    .map(({ page }) => {
      const sentence =
        page.text
          .split('. ')
          .find((s) => wordsOf(s).some((w) => wanted.includes(w))) ??
        page.text;
      const marked = sentence.replace(/[A-Za-z0-9]+/g, (w) =>
        wanted.includes(w.toLowerCase()) ? \`<mark>\${w}</mark>\` : w,
      );
      return \`<li><small>\${page.url}</small><a href="https://\${page.url}">\${page.title}</a><p>\${marked}</p></li>\`;
    })
    .join('');
}

$('#q').addEventListener('input', () => {
  const text = $('#q').value.toLowerCase();
  $('#ideas').replaceChildren(
    ...(text
      ? PAST.filter((p) => p.startsWith(text) && p !== text).slice(0, 3)
      : []
    ).map((p) => {
      const li = document.createElement('li');
      li.append(
        text,
        Object.assign(document.createElement('b'), {
          textContent: p.slice(text.length),
        }),
      );
      return li;
    }),
  );
});
function go(text) {
  $('#q').value = text;
  $('#ideas').replaceChildren();
  show(text);
}
$('#q').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') go($('#q').value);
});
$('#ideas').addEventListener('click', (event) => {
  const li = event.target.closest('li');
  if (li) go(li.textContent);
});`, test: `return jsx({"do":[["input","#q","Tea w"],["x","[see('#ideas li'), see('#ideas b')]"],["click","#ideas li:nth-child(1)"],["x","[document.querySelector('#q').value, see('#stats'), document.querySelectorAll('#ideas li').length]"],["input","#q","tea"],["key","#q","Enter"],["see","#hits a"]]},["[[\\"tea with milk\\", \\"tea without sugar\\"], [\\"ith milk\\", \\"ithout sugar\\"]]","[\\"tea with milk\\", \\"2 results\\", 0]","[\\"Green tea\\", \\"Masala chai\\", \\"Milk\\"]"]);` } },
    { quiz: [{ q: { en: 'Why does a search engine not look through all pages when you ask?', hi: 'Search engine poochhne par saare pages kyun nahi dekhta?' }, options: [{ en: 'It looks into the index: word → pages, like the register at the end of a book', hi: 'Wo index dekhta hai: word → pages, kitaab ke peeche ki soochi jaisa' }, { en: 'It asks the owners of the websites', hi: 'Websites ke maalikon se poochhta hai' }, { en: 'It knows the answers by heart', hi: 'Jawab ratte hue hain' }], answer: 0, why: { en: 'The hard work is done **before** the question. That idea (prepare instead of search) is found in all fast systems.', hi: 'Mushkil kaam sawaal se **pehle** hota hai. Ye idea (dhoondhne ki jagah taiyaar rakhna) har tez system mein hai.' } }] },
  ],
};
