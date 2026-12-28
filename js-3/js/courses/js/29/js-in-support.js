export default {
  id: 'js-in-support',
  title: { en: 'Support, marketing, events', hi: 'Support, marketing, events' },
  blocks: [
    { exercise: { task: { en: `Write the function \`ticketOrder\`. Tickets \`{ id, priority, hours }\`: first \`'urgent'\`, then \`'high'\`, then \`'low'\`; inside of each the oldest first. Ids.

- \`ticketOrder([])\` → \`[]\``, hi: `Function \`ticketOrder\` likho. Tickets \`{ id, priority, hours }\`: pehle \`'urgent'\`, phir \`'high'\`, phir \`'low'\`; har ek mein purana pehle. Ids.

- \`ticketOrder([])\` → \`[]\`` }, starter: `function ticketOrder(l) {
  
}`, solution: `function ticketOrder(l) {
  const p = { urgent: 0, high: 1, low: 2 };
  return l
    .toSorted((a, b) => p[a.priority] - p[b.priority] || b.hours - a.hours)
    .map((t) => t.id);
}`, test: `return jsx({"f":"ticketOrder","args":["[{ id: 1, priority: 'low', hours: 50 }, { id: 2, priority: 'urgent', hours: 1 }, { id: 3, priority: 'high', hours: 2 }, { id: 4, priority: 'urgent', hours: 5 }]","[]"]},["[4, 2, 3, 1]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`slaState\`. Answer within \`max\` hours: \`'met'\` (answered in time), \`'missed'\`, or for open ones \`'2 h left'\`.

- \`slaState(1, 3, 4, 9)\` → \`"met"\`
- \`slaState(1, 8, 4, 9)\` → \`"missed"\``, hi: `Function \`slaState\` likho. \`max\` ghante mein jawab: \`'met'\`, \`'missed'\`, ya khule ke liye \`'2 h left'\`.

- \`slaState(1, 3, 4, 9)\` → \`"met"\`
- \`slaState(1, 8, 4, 9)\` → \`"missed"\`` }, starter: `function slaState(opened, answered, max, now) {
  
}`, solution: `function slaState(opened, answered, max, now) {
  if (answered !== null) return answered - opened <= max ? 'met' : 'missed';
  const left = opened + max - now;
  return left < 0 ? 'missed' : \`\${left} h left\`;
}`, test: 'return jsx({"f":"slaState","args":["1, 3, 4, 9","1, 8, 4, 9","1, null, 4, 3","1, null, 4, 9"]},["\\"met\\"","\\"missed\\"","\\"2 h left\\"","\\"missed\\""]);' } },
    { exercise: { task: { en: `Write the function \`autoReply\`. Rules \`[[words], answer]\`: the first rule of which a word appears in the message; otherwise null.

- \`autoReply('Where is my PARCEL?', [[['refund', 'money'], 'See refunds'], [['parcel', 'delivery'], 'See tracking']])\` → \`"See tracking"\`
- \`autoReply('Hi', [])\` → \`null\``, hi: `Function \`autoReply\` likho. Rules \`[[words], answer]\`: pehla rule jiska koi word message mein; warna null.

- \`autoReply('Where is my PARCEL?', [[['refund', 'money'], 'See refunds'], [['parcel', 'delivery'], 'See tracking']])\` → \`"See tracking"\`
- \`autoReply('Hi', [])\` → \`null\`` }, starter: `function autoReply(t, rules) {
  
}`, solution: `function autoReply(t, rules) {
  return (
    rules.find(([w]) => w.some((x) => t.toLowerCase().includes(x)))?.[1] ??
    null
  );
}`, test: `return jsx({"f":"autoReply","args":["'Where is my PARCEL?', [[['refund', 'money'], 'See refunds'], [['parcel', 'delivery'], 'See tracking']]","'Hi', []"]},["\\"See tracking\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`csatScore\`. Answers 1–5: percent of 4 and 5; NPS from 0–10: percent (9, 10) − percent (0–6). \`{ csat, nps }\`

- \`csatScore([5, 4, 2, 5], [10, 9, 7, 3])\` → \`{ csat: 75, nps: 25 }\`
- \`csatScore([1], [0])\` → \`{ csat: 0, nps: -100 }\``, hi: `Function \`csatScore\` likho. Answers 1–5: 4 aur 5 ka percent; 0–10 se NPS: percent (9, 10) − percent (0–6). \`{ csat, nps }\`

- \`csatScore([5, 4, 2, 5], [10, 9, 7, 3])\` → \`{ csat: 75, nps: 25 }\`
- \`csatScore([1], [0])\` → \`{ csat: 0, nps: -100 }\`` }, starter: `function csatScore(stars, tens) {
  
}`, solution: `function csatScore(stars, tens) {
  const p = (l, f) => Math.round((l.filter(f).length / l.length) * 100);
  return {
    csat: p(stars, (x) => x >= 4),
    nps: p(tens, (x) => x >= 9) - p(tens, (x) => x <= 6),
  };
}`, test: 'return jsx({"f":"csatScore","args":["[5, 4, 2, 5], [10, 9, 7, 3]","[1], [0]"]},["{ csat: 75, nps: 25 }","{ csat: 0, nps: -100 }"]);' } },
    { exercise: { task: { en: `Write the function \`assignAgent\`. Agents \`{ name, langs, open }\`: the one with the fewest open tickets who speaks the language; nobody: null.

- \`assignAgent([{ name: 'A', langs: ['en'], open: 2 }, { name: 'B', langs: ['en', 'hi'], open: 1 }], 'en')\` → \`"B"\`
- \`assignAgent([], 'hi')\` → \`null\``, hi: `Function \`assignAgent\` likho. Agents \`{ name, langs, open }\`: language bolne wala jiske sabse kam khule tickets; koi nahi: null.

- \`assignAgent([{ name: 'A', langs: ['en'], open: 2 }, { name: 'B', langs: ['en', 'hi'], open: 1 }], 'en')\` → \`"B"\`
- \`assignAgent([], 'hi')\` → \`null\`` }, starter: `function assignAgent(l, lang) {
  
}`, solution: `function assignAgent(l, lang) {
  return (
    l
      .filter((a) => a.langs.includes(lang))
      .sort((a, b) => a.open - b.open)[0]?.name ?? null
  );
}`, test: `return jsx({"f":"assignAgent","args":["[{ name: 'A', langs: ['en'], open: 2 }, { name: 'B', langs: ['en', 'hi'], open: 1 }], 'en'","[], 'hi'"]},["\\"B\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`abWinner\`. A/B test \`[visitors, buyers]\` twice: \`{ a, b, z }\` rates in percent (two digits) and z-value (two digits) with the common rate.

- \`abWinner([1000, 50], [1000, 80])\` → \`{ a: 5, b: 8, z: 2.72 }\`
- \`abWinner([100, 10], [100, 10])\` → \`{ a: 10, b: 10, z: 0 }\``, hi: `Function \`abWinner\` likho. A/B test \`[visitors, buyers]\` do baar: \`{ a, b, z }\` rates percent (do digits) aur common rate se z-value (do digits).

- \`abWinner([1000, 50], [1000, 80])\` → \`{ a: 5, b: 8, z: 2.72 }\`
- \`abWinner([100, 10], [100, 10])\` → \`{ a: 10, b: 10, z: 0 }\`` }, starter: `function abWinner([n, x], [m, y]) {
  
}`, solution: `function abWinner([n, x], [m, y]) {
  const p = (x + y) / (n + m);
  const r = (v) => Math.round(v * 100) / 100;
  return {
    a: r((x / n) * 100),
    b: r((y / m) * 100),
    z: r((y / m - x / n) / Math.sqrt(p * (1 - p) * (1 / n + 1 / m))),
  };
}`, test: 'return jsx({"f":"abWinner","args":["[1000, 50], [1000, 80]","[100, 10], [100, 10]"]},["{ a: 5, b: 8, z: 2.72 }","{ a: 10, b: 10, z: 0 }"]);' } },
    { exercise: { task: { en: `Write the function \`segmentUsers\`. Customers \`{ name, orders, daysAgo }\`: \`'new'\` (1 order), \`'loyal'\` (5 or more and at most 60 days ago), \`'sleeping'\` (more than 180 days), otherwise \`'regular'\`.

- \`segmentUsers([])\` → \`{}\``, hi: `Function \`segmentUsers\` likho. Customers \`{ name, orders, daysAgo }\`: \`'new'\` (1 order), \`'loyal'\` (5+ aur 60 din tak), \`'sleeping'\` (180 din se zyada), warna \`'regular'\`.

- \`segmentUsers([])\` → \`{}\`` }, starter: `function segmentUsers(l) {
  
}`, solution: `function segmentUsers(l) {
  return Object.fromEntries(
    l.map((c) => [
      c.name,
      c.daysAgo > 180
        ? 'sleeping'
        : c.orders === 1
          ? 'new'
          : c.orders >= 5 && c.daysAgo <= 60
            ? 'loyal'
            : 'regular',
    ]),
  );
}`, test: `return jsx({"f":"segmentUsers","args":["[{ name: 'A', orders: 1, daysAgo: 3 }, { name: 'B', orders: 8, daysAgo: 10 }, { name: 'C', orders: 9, daysAgo: 300 }, { name: 'D', orders: 3, daysAgo: 90 }]","[]"]},["{ A: \\"new\\", B: \\"loyal\\", C: \\"sleeping\\", D: \\"regular\\" }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`campaignRoi\`. Campaigns \`{ name, cost, sales }\`: profit per rupee \`(sales - cost) / cost\`, two digits, best first.

- \`campaignRoi([{ name: 'mail', cost: 100, sales: 500 }, { name: 'ads', cost: 1000, sales: 1500 }])\` → \`[["mail", 4], ["ads", 0.5]]\`
- \`campaignRoi([])\` → \`[]\``, hi: `Function \`campaignRoi\` likho. Campaigns \`{ name, cost, sales }\`: har rupee profit \`(sales - cost) / cost\`, do digits, best pehle.

- \`campaignRoi([{ name: 'mail', cost: 100, sales: 500 }, { name: 'ads', cost: 1000, sales: 1500 }])\` → \`[["mail", 4], ["ads", 0.5]]\`
- \`campaignRoi([])\` → \`[]\`` }, starter: `function campaignRoi(l) {
  
}`, solution: `function campaignRoi(l) {
  return l
    .map((c) => [
      c.name,
      Math.round(((c.sales - c.cost) / c.cost) * 100) / 100,
    ])
    .sort((a, b) => b[1] - a[1]);
}`, test: `return jsx({"f":"campaignRoi","args":["[{ name: 'mail', cost: 100, sales: 500 }, { name: 'ads', cost: 1000, sales: 1500 }]","[]"]},["[[\\"mail\\", 4], [\\"ads\\", 0.5]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`utmLink\`. A link with \`utm_source\`, \`utm_medium\`, \`utm_campaign\` (spaces become \`-\`, small letters).

- \`utmLink('https://a.in/x?y=1', 'News Letter', 'email', 'Diwali Sale')\` → \`"https://a.in/x?y=1&utm_source=news-letter&utm_medium=email&utm_campaign=diwali-sale"\`
- \`utmLink('https://a.in/', 'a', 'b', 'c')\` → \`"https://a.in/?utm_source=a&utm_medium=b&utm_campaign=c"\``, hi: `Function \`utmLink\` likho. Link mein \`utm_source\`, \`utm_medium\`, \`utm_campaign\` (spaces \`-\`, chhote letters).

- \`utmLink('https://a.in/x?y=1', 'News Letter', 'email', 'Diwali Sale')\` → \`"https://a.in/x?y=1&utm_source=news-letter&utm_medium=email&utm_campaign=diwali-sale"\`
- \`utmLink('https://a.in/', 'a', 'b', 'c')\` → \`"https://a.in/?utm_source=a&utm_medium=b&utm_campaign=c"\`` }, starter: `function utmLink(link, source, medium, campaign) {
  
}`, solution: `function utmLink(link, source, medium, campaign) {
  const u = new URL(link);
  const s = (t) => t.toLowerCase().replaceAll(' ', '-');
  u.searchParams.set('utm_source', s(source));
  u.searchParams.set('utm_medium', s(medium));
  u.searchParams.set('utm_campaign', s(campaign));
  return u.href;
}`, test: `return jsx({"f":"utmLink","args":["'https://a.in/x?y=1', 'News Letter', 'email', 'Diwali Sale'","'https://a.in/', 'a', 'b', 'c'"]},["\\"https://a.in/x?y=1&utm_source=news-letter&utm_medium=email&utm_campaign=diwali-sale\\"","\\"https://a.in/?utm_source=a&utm_medium=b&utm_campaign=c\\""]);` } },
    { exercise: { task: { en: `Write the function \`ticketTiers\`. Event tickets: \`{ early: [100 pieces, 500], normal: [300, 800] }\` in this order: price of the next \`n\` tickets if \`sold\` are gone; not enough left: null.

- \`ticketTiers({ early: [100, 500], normal: [300, 800] }, 98, 4)\` → \`2600\`
- \`ticketTiers({ early: [2, 5] }, 2, 1)\` → \`null\``, hi: `Function \`ticketTiers\` likho. Event tickets: \`{ early: [100 pieces, 500], normal: [300, 800] }\` isi order mein: \`sold\` bik chuke toh agle \`n\` ki price; kam bache: null.

- \`ticketTiers({ early: [100, 500], normal: [300, 800] }, 98, 4)\` → \`2600\`
- \`ticketTiers({ early: [2, 5] }, 2, 1)\` → \`null\`` }, starter: `function ticketTiers(tiers, sold, n) {
  
}`, solution: `function ticketTiers(tiers, sold, n) {
  let sum = 0;
  for (const [count, price] of Object.values(tiers)) {
    const free = Math.max(0, count - sold);
    sold = Math.max(0, sold - count);
    const x = Math.min(free, n);
    sum += x * price;
    n -= x;
  }
  return n ? null : sum;
}`, test: 'return jsx({"f":"ticketTiers","args":["{ early: [100, 500], normal: [300, 800] }, 98, 4","{ early: [2, 5] }, 2, 1","{ a: [5, 10] }, 0, 2"]},["2600","null","20"]);' } },
    { exercise: { task: { en: `Write the function \`stageClash\`. A festival \`{ act, stage, from, to }\`: which of my favourites overlap in time? Pairs.

- \`stageClash([], [])\` → \`[]\``, hi: `Function \`stageClash\` likho. Festival \`{ act, stage, from, to }\`: meri pasand ke kaunse acts time mein takraate? Pairs.

- \`stageClash([], [])\` → \`[]\`` }, starter: `function stageClash(l, my) {
  
}`, solution: `function stageClash(l, my) {
  const m = l.filter((x) => my.includes(x.act));
  return m.flatMap((a, i) =>
    m
      .slice(i + 1)
      .filter((b) => a.from < b.to && b.from < a.to)
      .map((b) => [a.act, b.act]),
  );
}`, test: `return jsx({"f":"stageClash","args":["[{ act: 'A', from: 18, to: 19 }, { act: 'B', from: 18.5, to: 20 }, { act: 'C', from: 20, to: 21 }], ['A', 'B', 'C']","[], []"]},["[[\\"A\\", \\"B\\"]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`badgeText\`. Conference badges: \`'Dr. ASHA RAO'\` → first name big, last name in the second line, titles away: \`'ASHA\\nRao'\`.

- \`badgeText('Dr. ASHA RAO')\` → \`"ASHA\\nRao"\`
- \`badgeText('mr. dev kumar singh')\` → \`"DEV\\nKumar Singh"\``, hi: `Function \`badgeText\` likho. Conference badges: \`'Dr. ASHA RAO'\` → pehla naam bada, last name doosri line, titles nahi: \`'ASHA\\nRao'\`.

- \`badgeText('Dr. ASHA RAO')\` → \`"ASHA\\nRao"\`
- \`badgeText('mr. dev kumar singh')\` → \`"DEV\\nKumar Singh"\`` }, starter: `function badgeText(t) {
  
}`, solution: `function badgeText(t) {
  const w = t
    .replace(/\\b(dr|mr|mrs|ms|prof)\\.\\s*/gi, '')
    .trim()
    .split(/\\s+/);
  return \`\${w[0].toUpperCase()}\\n\${w
    .slice(1)
    .map((x) => x[0].toUpperCase() + x.slice(1).toLowerCase())
    .join(' ')}\`;
}`, test: `return jsx({"f":"badgeText","args":["'Dr. ASHA RAO'","'mr. dev kumar singh'"]},["\\"ASHA\\\\nRao\\"","\\"DEV\\\\nKumar Singh\\""]);` } },
  ],
};
