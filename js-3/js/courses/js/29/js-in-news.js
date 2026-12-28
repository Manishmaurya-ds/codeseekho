export default {
  id: 'js-in-news',
  title: { en: 'News and publishing', hi: 'News aur publishing' },
  blocks: [
    { exercise: { task: { en: `Write the function \`teaser\`. The first \`n\` signs without cutting a word, with \` …\` if something is missing.

- \`teaser('Heavy rain in the west of the country', 15)\` → \`"Heavy rain in …"\`
- \`teaser('Short', 20)\` → \`"Short"\``, hi: `Function \`teaser\` likho. Pehle \`n\` signs, word kaate bina, kuch bacha ho toh \` …\`.

- \`teaser('Heavy rain in the west of the country', 15)\` → \`"Heavy rain in …"\`
- \`teaser('Short', 20)\` → \`"Short"\`` }, starter: `function teaser(t, n) {
  
}`, solution: `function teaser(t, n) {
  if (t.length <= n) return t;
  const cut = t.slice(0, n + 1);
  return \`\${cut.slice(0, cut.lastIndexOf(' '))} …\`;
}`, test: `return jsx({"f":"teaser","args":["'Heavy rain in the west of the country', 15","'Short', 20"]},["\\"Heavy rain in …\\"","\\"Short\\""]);` } },
    { exercise: { task: { en: `Write the function \`publishNow\`. Articles \`{ title, status, at }\` (ISO): \`'planned'\` ones whose time has come: titles.

- \`publishNow([], '2026-01-01T00:00')\` → \`[]\``, hi: `Function \`publishNow\` likho. Articles \`{ title, status, at }\` (ISO): \`'planned'\` jinka time aa gaya: titles.

- \`publishNow([], '2026-01-01T00:00')\` → \`[]\`` }, starter: `function publishNow(l, now) {
  
}`, solution: `function publishNow(l, now) {
  return l
    .filter((a) => a.status === 'planned' && a.at <= now)
    .map((a) => a.title);
}`, test: `return jsx({"f":"publishNow","args":["[{ title: 'A', status: 'planned', at: '2026-01-01T08:00' }, { title: 'B', status: 'planned', at: '2026-01-01T12:00' }, { title: 'C', status: 'draft', at: '2026-01-01T07:00' }], '2026-01-01T09:00'","[], '2026-01-01T00:00'"]},["[\\"A\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`readability\`. Flesch score: \`206.835 - 1.015 * words/sentences - 84.6 * syllables/words\`, rounded.

- \`readability(100, 10, 130)\` → \`87\`
- \`readability(50, 1, 120)\` → \`-47\``, hi: `Function \`readability\` likho. Flesch score: \`206.835 - 1.015 * words/sentences - 84.6 * syllables/words\`, rounded.

- \`readability(100, 10, 130)\` → \`87\`
- \`readability(50, 1, 120)\` → \`-47\`` }, starter: `function readability(words, sentences, syllables) {
  
}`, solution: `function readability(words, sentences, syllables) {
  return Math.round(
    206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words),
  );
}`, test: 'return jsx({"f":"readability","args":["100, 10, 130","50, 1, 120"]},["87","-47"]);' } },
    { exercise: { task: { en: `Write the function \`paywall\`. How many free articles are left of \`max\` in this month? \`read\` = ISO dates of what was read.

- \`paywall(['2026-01-03', '2026-01-20', '2025-12-30'], '2026-01-25', 3)\` → \`1\`
- \`paywall([], '2026-01-01', 5)\` → \`5\``, hi: `Function \`paywall\` likho. Is mahine \`max\` mein se kitne free articles bache? \`read\` = padhe hue ki ISO dates.

- \`paywall(['2026-01-03', '2026-01-20', '2025-12-30'], '2026-01-25', 3)\` → \`1\`
- \`paywall([], '2026-01-01', 5)\` → \`5\`` }, starter: `function paywall(read, today, max) {
  
}`, solution: `function paywall(read, today, max) {
  return Math.max(
    0,
    max - read.filter((d) => d.slice(0, 7) === today.slice(0, 7)).length,
  );
}`, test: `return jsx({"f":"paywall","args":["['2026-01-03', '2026-01-20', '2025-12-30'], '2026-01-25', 3","[], '2026-01-01', 5","['2026-01-01', '2026-01-01'], '2026-01-02', 1"]},["1","5","0"]);` } },
    { exercise: { task: { en: `Write the function \`relatedArticles\`. The \`n\` articles with the most common tags with the first one (0 common: none), titles.

- \`relatedArticles([{ title: 'A', tags: [] }], 1)\` → \`[]\``, hi: `Function \`relatedArticles\` likho. Pehle article ke saath sabse zyada common tags wale \`n\` articles (0 common: nahi), titles.

- \`relatedArticles([{ title: 'A', tags: [] }], 1)\` → \`[]\`` }, starter: `function relatedArticles([first, ...rest], n) {
  
}`, solution: `function relatedArticles([first, ...rest], n) {
  return rest
    .map((a) => [
      a.title,
      a.tags.filter((t) => first.tags.includes(t)).length,
    ])
    .filter(([, k]) => k)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([t]) => t);
}`, test: `return jsx({"f":"relatedArticles","args":["[{ title: 'A', tags: ['rain', 'goa'] }, { title: 'B', tags: ['goa'] }, { title: 'C', tags: ['goa', 'rain'] }, { title: 'D', tags: ['art'] }], 2","[{ title: 'A', tags: [] }], 1"]},["[\\"C\\", \\"B\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`rssItem\`. An RSS entry: \`<item><title>…</title><link>…</link></item>\`, \`&\` and \`<\` made harmless.

- \`rssItem('Tea & Cake', 'https://a.in/1')\` → \`"<item><title>Tea &amp; Cake</title><link>https://a.in/1</link></item>"\`
- \`rssItem('A < B', 'https://a.in/2')\` → \`"<item><title>A &lt; B</title><link>https://a.in/2</link></item>"\``, hi: `Function \`rssItem\` likho. RSS entry: \`<item><title>…</title><link>…</link></item>\`, \`&\` aur \`<\` harmless.

- \`rssItem('Tea & Cake', 'https://a.in/1')\` → \`"<item><title>Tea &amp; Cake</title><link>https://a.in/1</link></item>"\`
- \`rssItem('A < B', 'https://a.in/2')\` → \`"<item><title>A &lt; B</title><link>https://a.in/2</link></item>"\`` }, starter: `function rssItem(title, link) {
  
}`, solution: `function rssItem(title, link) {
  const e = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return \`<item><title>\${e(title)}</title><link>\${e(link)}</link></item>\`;
}`, test: `return jsx({"f":"rssItem","args":["'Tea & Cake', 'https://a.in/1'","'A < B', 'https://a.in/2'"]},["\\"<item><title>Tea &amp; Cake</title><link>https://a.in/1</link></item>\\"","\\"<item><title>A &lt; B</title><link>https://a.in/2</link></item>\\""]);` } },
    { exercise: { task: { en: `Write the function \`headlineCheck\`. Hints for a headline: longer than 60 signs \`'too long'\`, no big letter at the start \`'capital'\`, ends with a point \`'no point'\`, more than one \`!\` \`'calm down'\`.

- \`headlineCheck('rain in Goa.')\` → \`["capital", "no point"]\`
- \`headlineCheck('Good morning')\` → \`[]\``, hi: `Function \`headlineCheck\` likho. Headline ke hints: 60 signs se lambi \`'too long'\`, shuru bada nahi \`'capital'\`, ant mein point \`'no point'\`, ek se zyada \`!\` \`'calm down'\`.

- \`headlineCheck('rain in Goa.')\` → \`["capital", "no point"]\`
- \`headlineCheck('Good morning')\` → \`[]\`` }, starter: `function headlineCheck(t) {
  
}`, solution: `function headlineCheck(t) {
  return [
    ...(t.length > 60 ? ['too long'] : []),
    ...(/^[A-Z]/.test(t) ? [] : ['capital']),
    ...(t.endsWith('.') ? ['no point'] : []),
    ...((t.match(/!/g) ?? []).length > 1 ? ['calm down'] : []),
  ];
}`, test: `return jsx({"f":"headlineCheck","args":["'rain in Goa.'","'Good morning'","'Wow!! Look'"]},["[\\"capital\\", \\"no point\\"]","[]","[\\"calm down\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`correctionLog\`. Compare two versions of a text by sentences (end \`.\`): \`{ removed, added }\`.

- \`correctionLog('It rained. Two came.', 'It rained. Three came.')\` → \`{ removed: ["Two came"], added: ["Three came"] }\`
- \`correctionLog('A.', 'A.')\` → \`{ removed: [], added: [] }\``, hi: `Function \`correctionLog\` likho. Text ke do versions sentences (\`.\` par) se milao: \`{ removed, added }\`.

- \`correctionLog('It rained. Two came.', 'It rained. Three came.')\` → \`{ removed: ["Two came"], added: ["Three came"] }\`
- \`correctionLog('A.', 'A.')\` → \`{ removed: [], added: [] }\`` }, starter: `function correctionLog(a, b) {
  
}`, solution: `function correctionLog(a, b) {
  const s = (t) =>
    t
      .split('.')
      .map((x) => x.trim())
      .filter(Boolean);
  const [x, y] = [s(a), s(b)];
  return {
    removed: x.filter((l) => !y.includes(l)),
    added: y.filter((l) => !x.includes(l)),
  };
}`, test: `return jsx({"f":"correctionLog","args":["'It rained. Two came.', 'It rained. Three came.'","'A.', 'A.'"]},[["{ removed: [\\"Two came\\"], added: [\\"Three came\\"] }","{ added: [\\"Three came\\"], removed: [\\"Two came\\"] }"],["{ removed: [], added: [] }","{ added: [], removed: [] }"]]);` } },
    { exercise: { task: { en: `Write the function \`adSlots\`. An ad after every \`k\` paragraphs, never after the last one: list of \`'p1'\`, \`'ad'\` … for \`n\` paragraphs.

- \`adSlots(5, 2)\` → \`["p1", "p2", "ad", "p3", "p4", "ad", "p5"]\`
- \`adSlots(2, 2)\` → \`["p1", "p2"]\``, hi: `Function \`adSlots\` likho. Har \`k\` paragraphs ke baad ad, aakhri ke baad kabhi nahi: \`n\` paragraphs ke liye \`'p1'\`, \`'ad'\` …

- \`adSlots(5, 2)\` → \`["p1", "p2", "ad", "p3", "p4", "ad", "p5"]\`
- \`adSlots(2, 2)\` → \`["p1", "p2"]\`` }, starter: `function adSlots(n, k) {
  
}`, solution: `function adSlots(n, k) {
  return Array.from({ length: n }, (_, i) => [
    \`p\${i + 1}\`,
    ...((i + 1) % k === 0 && i + 1 < n ? ['ad'] : []),
  ]).flat();
}`, test: 'return jsx({"f":"adSlots","args":["5, 2","2, 2","3, 1"]},["[\\"p1\\", \\"p2\\", \\"ad\\", \\"p3\\", \\"p4\\", \\"ad\\", \\"p5\\"]","[\\"p1\\", \\"p2\\"]","[\\"p1\\", \\"ad\\", \\"p2\\", \\"ad\\", \\"p3\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`urlPath\`. \`'/2026/01/heavy-rain-in-goa'\` from ISO date and title (small, only letters and digits, at most 5 words).

- \`urlPath('2026-01-07', 'Heavy rain in Goa!')\` → \`"/2026/01/heavy-rain-in-goa"\`
- \`urlPath('2025-11-30', 'One two three four five six')\` → \`"/2025/11/one-two-three-four-five"\``, hi: `Function \`urlPath\` likho. ISO date aur title se \`'/2026/01/heavy-rain-in-goa'\` (chhote, sirf letters aur digits, zyada se zyada 5 words).

- \`urlPath('2026-01-07', 'Heavy rain in Goa!')\` → \`"/2026/01/heavy-rain-in-goa"\`
- \`urlPath('2025-11-30', 'One two three four five six')\` → \`"/2025/11/one-two-three-four-five"\`` }, starter: `function urlPath(d, t) {
  
}`, solution: `function urlPath(d, t) {
  return \`/\${d.slice(0, 4)}/\${d.slice(5, 7)}/\${(t.toLowerCase().match(/[a-z0-9]+/g) ?? []).slice(0, 5).join('-')}\`;
}`, test: `return jsx({"f":"urlPath","args":["'2026-01-07', 'Heavy rain in Goa!'","'2025-11-30', 'One two three four five six'"]},["\\"/2026/01/heavy-rain-in-goa\\"","\\"/2025/11/one-two-three-four-five\\""]);` } },
  ],
};
