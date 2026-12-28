export default {
  id: 'js-hunt-round2',
  title: { en: 'Bug hunt: rounding (2)', hi: 'Bug hunt: Rounding (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`starRating\`: \`3.5\` → \`'★★★½☆'\` (halves, rounded).

\`starRating(3.5)\` gives \`"★★★½☆☆"\`. It should give \`"★★★½☆"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`starRating\`: \`3.5\` → \`'★★★½☆'\` (aadhe, rounded).

\`starRating(3.5)\` \`"★★★½☆☆"\` deta hai. Hona chahiye \`"★★★½☆"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function starRating(n) {
  const h = Math.round(n * 2);
  return (
    '★'.repeat(h >> 1) +
    (h % 2 ? '½' : '') +
    '☆'.repeat(5 - Math.floor(h / 2))
  );
}`, solution: `function starRating(n) {
  const h = Math.round(n * 2);
  return (
    '★'.repeat(h >> 1) +
    (h % 2 ? '½' : '') +
    '☆'.repeat(5 - Math.ceil(h / 2))
  );
}`, test: 'return jsx({"f":"starRating","args":["3.5","5","0.2","2.3"]},["\\"★★★½☆\\"","\\"★★★★★\\"","\\"☆☆☆☆☆\\"","\\"★★½☆☆\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`surge\`: When many people want a car, the price rises. \`(wanted, free)\`: factor \`wanted / free\`, rounded **down** to steps of 0.1, at least 1, at most 2.5; no free car: 2.5.

\`surge(30, 20)\` gives \`1.6\`. It should give \`1.5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`surge\`: Bahut log gaadi chahein toh price badhe. \`(wanted, free)\`: factor \`wanted / free\`, 0.1 ke steps mein **neeche** round, kam se kam 1, max 2.5; koi gaadi nahi: 2.5.

\`surge(30, 20)\` \`1.6\` deta hai. Hona chahiye \`1.5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function surge(wanted, free) {
  return free
    ? Math.min(
        2.5,
        Math.max(1, Math.ceil((wanted / free) * 10 + 1e-9) / 10),
      )
    : 2.5;
}`, solution: `function surge(wanted, free) {
  return free
    ? Math.min(
        2.5,
        Math.max(1, Math.floor((wanted / free) * 10 + 1e-9) / 10),
      )
    : 2.5;
}`, test: 'return jsx({"f":"surge","args":["30, 20","5, 20","100, 10","3, 0"]},["1.5","1","2.5","2.5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`wavePlan\`: Wave \`n\` (from 1): \`5 + 2n\` enemies, every fifth wave a boss in addition, fast ones from wave 3 on a third of all (rounded down).

\`wavePlan(3)\` gives \`{ normal: 7, fast: 4, boss: 0 }\`. It should give \`{ normal: 8, fast: 3, boss: 0 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`wavePlan\`: Wave \`n\` (1 se): \`5 + 2n\` enemies, har paanchvi mein boss bhi, wave 3 se ek tihaai (neeche round) tez.

\`wavePlan(3)\` \`{ normal: 7, fast: 4, boss: 0 }\` deta hai. Hona chahiye \`{ normal: 8, fast: 3, boss: 0 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function wavePlan(n) {
  const all = 5 + 2 * n;
  const fast = n >= 3 ? Math.ceil(all / 3) : 0;
  return { normal: all - fast, fast, boss: n % 5 === 0 ? 1 : 0 };
}`, solution: `function wavePlan(n) {
  const all = 5 + 2 * n;
  const fast = n >= 3 ? Math.floor(all / 3) : 0;
  return { normal: all - fast, fast, boss: n % 5 === 0 ? 1 : 0 };
}`, test: 'return jsx({"f":"wavePlan","args":["1","3","5"]},[["{ normal: 7, fast: 0, boss: 0 }","{ boss: 0, fast: 0, normal: 7 }"],["{ normal: 8, fast: 3, boss: 0 }","{ boss: 0, fast: 3, normal: 8 }"],["{ normal: 10, fast: 5, boss: 1 }","{ boss: 1, fast: 5, normal: 10 }"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`podcastTime\`: Length in minutes at speed \`x\`, after cutting \`silence\` percent: \`'38 min'\`, from 60 on \`'1 h 5 min'\`.

\`podcastTime(90, 1.25, 10)\` gives \`"2 h 5 min"\`. It should give \`"1 h 5 min"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`podcastTime\`: \`x\` speed par length minutes, \`silence\` percent kaat kar: \`'38 min'\`, 60 se \`'1 h 5 min'\`.

\`podcastTime(90, 1.25, 10)\` \`"2 h 5 min"\` deta hai. Hona chahiye \`"1 h 5 min"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function podcastTime(min, x, silence) {
  const m = Math.round((min * (1 - silence / 100)) / x);
  return m < 60 ? \`\${m} min\` : \`\${Math.ceil(m / 60)} h \${m % 60} min\`;
}`, solution: `function podcastTime(min, x, silence) {
  const m = Math.round((min * (1 - silence / 100)) / x);
  return m < 60 ? \`\${m} min\` : \`\${Math.floor(m / 60)} h \${m % 60} min\`;
}`, test: 'return jsx({"f":"podcastTime","args":["60, 1.5, 5","90, 1.25, 10","90, 1, 0"]},["\\"38 min\\"","\\"1 h 5 min\\"","\\"1 h 30 min\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`middleCut\`: Long file names: \`'holiday-photo-goa.jpg'\` in 12 signs → \`'holid…oa.jpg'\`: \`…\` in the middle, the front gets one more if odd.

\`middleCut('holiday-photo-goa.jpg', 12)\` gives \`"holid…oa.jpg"\`. It should give \`"holida…a.jpg"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`middleCut\`: Lambe file naam: 12 signs mein \`'holid…oa.jpg'\` jaisa: beech mein \`…\`, odd ho toh aage ek zyada.

\`middleCut('holiday-photo-goa.jpg', 12)\` \`"holid…oa.jpg"\` deta hai. Hona chahiye \`"holida…a.jpg"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function middleCut(t, n) {
  if (t.length <= n) return t;
  const front = Math.floor((n - 1) / 2);
  return \`\${t.slice(0, front)}…\${t.slice(t.length - (n - 1 - front))}\`;
}`, solution: `function middleCut(t, n) {
  if (t.length <= n) return t;
  const front = Math.ceil((n - 1) / 2);
  return \`\${t.slice(0, front)}…\${t.slice(t.length - (n - 1 - front))}\`;
}`, test: `return jsx({"f":"middleCut","args":["'holiday-photo-goa.jpg', 12","'a.txt', 10"]},["\\"holida…a.jpg\\"","\\"a.txt\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`centerText\`: Centre a text in \`width\` signs with \`fill\`; an odd rest goes to the right.

\`centerText('ab', 5, '-')\` gives \`"--ab-"\`. It should give \`"-ab--"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`centerText\`: Text ko \`width\` signs mein \`fill\` se beech mein; bacha hua daayein.

\`centerText('ab', 5, '-')\` \`"--ab-"\` deta hai. Hona chahiye \`"-ab--"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function centerText(t, width, fill) {
  return t
    .padStart(
      t.length + Math.round(Math.max(0, width - t.length) / 2),
      fill,
    )
    .padEnd(width, fill);
}`, solution: `function centerText(t, width, fill) {
  return t
    .padStart(
      t.length + Math.floor(Math.max(0, width - t.length) / 2),
      fill,
    )
    .padEnd(width, fill);
}`, test: `return jsx({"f":"centerText","args":["'tea', 9, '*'","'ab', 5, '-'","'long', 2, '.'"]},["\\"***tea***\\"","\\"-ab--\\"","\\"long\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`hotScore\`: The order "hot": \`(ups, downs, hours)\`. Difference \`d = ups − downs\`; size \`log10(max(|d|, 1))\`; sign of \`d\`; minus \`hours / 12\`: \`sign × size − hours / 12\`, three digits. So a post needs ten times the votes to stand 12 hours longer.

\`hotScore(5, 25, 0)\` gives \`-1.3\`. It should give \`-1.301\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`hotScore\`: Order "hot": \`(ups, downs, hours)\`. Difference \`d = ups − downs\`; size \`log10(max(|d|, 1))\`; \`d\` ka sign; minus \`hours / 12\`: \`sign × size − hours / 12\`, teen digits. Yaani 12 ghante zyada tikne ko das guna votes.

\`hotScore(5, 25, 0)\` \`-1.3\` deta hai. Hona chahiye \`-1.301\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function hotScore(ups, downs, hours) {
  const d = ups - downs;
  return Number(
    (
      Math.sign(d) * Math.log10(Math.max(Math.abs(d), 1)) -
      hours / 12
    ).toFixed(2),
  );
}`, solution: `function hotScore(ups, downs, hours) {
  const d = ups - downs;
  return Number(
    (
      Math.sign(d) * Math.log10(Math.max(Math.abs(d), 1)) -
      hours / 12
    ).toFixed(3),
  );
}`, test: 'return jsx({"f":"hotScore","args":["100, 0, 0","1000, 0, 12","5, 25, 0","3, 3, 6"]},["2","2","-1.301","-0.5"]);' } },
    { exercise: { task: { en: `**Bug report.** \`bearing\`: Compass direction from one point to another (\`[x, y]\`, y is north): \`'N'\`, \`'NE'\`, \`'E'\` …

\`bearing([0, 0], [1, -5])\` gives \`"SE"\`. It should give \`"S"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bearing\`: Ek point se doosre ki compass disha (\`[x, y]\`, y north): \`'N'\`, \`'NE'\`, \`'E'\` …

\`bearing([0, 0], [1, -5])\` \`"SE"\` deta hai. Hona chahiye \`"S"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bearing([a, b], [c, d]) {
  return ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][
    Math.floor(
      (((Math.atan2(c - a, d - b) * 180) / Math.PI + 360) % 360) / 45,
    ) % 8
  ];
}`, solution: `function bearing([a, b], [c, d]) {
  return ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][
    Math.round(
      (((Math.atan2(c - a, d - b) * 180) / Math.PI + 360) % 360) / 45,
    ) % 8
  ];
}`, test: 'return jsx({"f":"bearing","args":["[0, 0], [0, 5]","[0, 0], [3, 3]","[0, 0], [-4, 0]","[0, 0], [1, -5]"]},["\\"N\\"","\\"NE\\"","\\"W\\"","\\"S\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`fairOffer\`: Buyer and seller meet: each round the seller goes down by 10 % of the price, the buyer up by 10 % of the own offer (both rounded). They agree as soon as the offer reaches the price: give the offer, at most 20 rounds, otherwise \`0\`.

\`fairOffer(1000, 600)\` gives \`798\`. It should give \`799\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fairOffer\`: Buyer aur seller milte hain: har round seller 10 % neeche, buyer apne offer ka 10 % upar (dono round). Offer price tak pahunche toh deal: offer do, zyada se zyada 20 rounds, warna \`0\`.

\`fairOffer(1000, 600)\` \`798\` deta hai. Hona chahiye \`799\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fairOffer(price, offer) {
  for (let i = 0; i < 20; i++) {
    if (offer >= price) return offer;
    price = Math.round(price * 0.9);
    offer = Math.floor(offer * 1.1);
  }
  return 0;
}`, solution: `function fairOffer(price, offer) {
  for (let i = 0; i < 20; i++) {
    if (offer >= price) return offer;
    price = Math.round(price * 0.9);
    offer = Math.round(offer * 1.1);
  }
  return 0;
}`, test: 'return jsx({"f":"fairOffer","args":["1000, 600","500, 500","1000, 1"]},["799","500","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`mapTile\`: Web maps: tile \`[x, y]\` for lat, lng and zoom: \`x = floor((lng + 180) / 360 · 2^z)\`, \`y = floor((1 − asinh(tan(lat)) / π) / 2 · 2^z)\`.

\`mapTile(18.52, 73.86, 10)\` gives \`[723, 458]\`. It should give \`[722, 458]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mapTile\`: Web maps: lat, lng, zoom ka tile \`[x, y]\`: \`x = floor((lng + 180) / 360 · 2^z)\`, \`y = floor((1 − asinh(tan(lat)) / π) / 2 · 2^z)\`.

\`mapTile(18.52, 73.86, 10)\` \`[723, 458]\` deta hai. Hona chahiye \`[722, 458]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mapTile(lat, lng, z) {
  return [
    Math.ceil(((lng + 180) / 360) * 2 ** z),
    Math.floor(
      ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) *
        2 ** z,
    ),
  ];
}`, solution: `function mapTile(lat, lng, z) {
  return [
    Math.floor(((lng + 180) / 360) * 2 ** z),
    Math.floor(
      ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) *
        2 ** z,
    ),
  ];
}`, test: 'return jsx({"f":"mapTile","args":["18.52, 73.86, 10","0, 0, 1"]},["[722, 458]","[1, 1]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`trackLength\`: Seconds of a song: 225 → \`'3:45'\`, from an hour on \`'1:02:05'\`.

\`trackLength(225)\` gives \`"4:45"\`. It should give \`"3:45"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`trackLength\`: Gaane ke seconds: 225 → \`'3:45'\`, ghante se upar \`'1:02:05'\`.

\`trackLength(225)\` \`"4:45"\` deta hai. Hona chahiye \`"3:45"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function trackLength(s) {
  const p = (n) => String(n).padStart(2, '0');
  const h = Math.floor(s / 3600);
  const m = Math.round(s / 60) % 60;
  return h ? \`\${h}:\${p(m)}:\${p(s % 60)}\` : \`\${m}:\${p(s % 60)}\`;
}`, solution: `function trackLength(s) {
  const p = (n) => String(n).padStart(2, '0');
  const h = Math.floor(s / 3600);
  const m = Math.floor(s / 60) % 60;
  return h ? \`\${h}:\${p(m)}:\${p(s % 60)}\` : \`\${m}:\${p(s % 60)}\`;
}`, test: 'return jsx({"f":"trackLength","args":["225","3725","9"]},["\\"3:45\\"","\\"1:02:05\\"","\\"0:09\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`countdownParts\`: Milliseconds as \`{ days, hours, minutes, seconds }\`.

\`countdownParts(90061000)\` gives \`{ days: 1, hours: 2, minutes: 1, seconds: 1 }\`. It should give \`{ days: 1, hours: 1, minutes: 1, seconds: 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countdownParts\`: Milliseconds ko \`{ days, hours, minutes, seconds }\`.

\`countdownParts(90061000)\` \`{ days: 1, hours: 2, minutes: 1, seconds: 1 }\` deta hai. Hona chahiye \`{ days: 1, hours: 1, minutes: 1, seconds: 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countdownParts(ms) {
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.ceil(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60,
  };
}`, solution: `function countdownParts(ms) {
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60,
  };
}`, test: 'return jsx({"f":"countdownParts","args":["90061000","0","59999"]},["{ days: 1, hours: 1, minutes: 1, seconds: 1 }","{ days: 0, hours: 0, minutes: 0, seconds: 0 }","{ days: 0, hours: 0, minutes: 0, seconds: 59 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`polybius\`: Letters as row and column in a 5 × 5 square (i and j share a place): a → 11, b → 12 …

\`polybius('jazz')\` gives \`"34 11 65 65"\`. It should give \`"24 11 55 55"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`polybius\`: Letters 5 × 5 square ki row aur column mein (i aur j ek jagah): a → 11, b → 12 …

\`polybius('jazz')\` \`"34 11 65 65"\` deta hai. Hona chahiye \`"24 11 55 55"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function polybius(t) {
  return [...t.replaceAll('j', 'i')]
    .map((c) => {
      const i = 'abcdefghiklmnopqrstuvwxyz'.indexOf(c);
      return \`\${Math.round(i / 5) + 1}\${(i % 5) + 1}\`;
    })
    .join(' ');
}`, solution: `function polybius(t) {
  return [...t.replaceAll('j', 'i')]
    .map((c) => {
      const i = 'abcdefghiklmnopqrstuvwxyz'.indexOf(c);
      return \`\${Math.floor(i / 5) + 1}\${(i % 5) + 1}\`;
    })
    .join(' ');
}`, test: `return jsx({"f":"polybius","args":["'abc'","'jazz'"]},["\\"11 12 13\\"","\\"24 11 55 55\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`throwFar\`: Where does a ball land? Speed \`v\` (m/s), angle in degrees, height of the hand \`h\` (m), g = 9.81: time in the air \`(v sin a + √((v sin a)² + 2 g h)) / g\`, distance \`v cos a × t\`, one digit.

\`throwFar(10, 45, 0)\` gives \`10\`. It should give \`10.2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`throwFar\`: Ball kahan giregi? Speed \`v\` (m/s), angle degrees, haath ki height \`h\` (m), g = 9.81: hawa mein time \`(v sin a + √((v sin a)² + 2 g h)) / g\`, doori \`v cos a × t\`, ek digit.

\`throwFar(10, 45, 0)\` \`10\` deta hai. Hona chahiye \`10.2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function throwFar(v, deg, h) {
  const a = (deg * Math.PI) / 180;
  const up = v * Math.sin(a);
  const t = (up + Math.sqrt(up * up + 2 * 9.81 * h)) / 9.81;
  return Number((v * Math.cos(a) * t).toFixed()) + 0;
}`, solution: `function throwFar(v, deg, h) {
  const a = (deg * Math.PI) / 180;
  const up = v * Math.sin(a);
  const t = (up + Math.sqrt(up * up + 2 * 9.81 * h)) / 9.81;
  return Number((v * Math.cos(a) * t).toFixed(1)) + 0;
}`, test: 'return jsx({"f":"throwFar","args":["10, 45, 0","10, 40, 1.8","20, 90, 0"]},["10.2","11.9","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`ringPoints\`: \`n\` points evenly on a circle with radius \`r\`, beginning at the right. A list of \`[x, y]\`, whole numbers.

\`ringPoints(4, 100)\` gives \`[[100, 0], [0, 100], [-100, 0], [-1, -100]]\`. It should give \`[[100, 0], [0, 100], [-100, 0], [0, -100]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`ringPoints\`: Radius \`r\` ke circle par \`n\` points barabar doori par, right se shuru. \`[x, y]\` ki list, poore numbers.

\`ringPoints(4, 100)\` \`[[100, 0], [0, 100], [-100, 0], [-1, -100]]\` deta hai. Hona chahiye \`[[100, 0], [0, 100], [-100, 0], [0, -100]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function ringPoints(n, r) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI;
    return [
      Math.floor(r * Math.cos(a)) + 0,
      Math.round(r * Math.sin(a)) + 0,
    ];
  });
}`, solution: `function ringPoints(n, r) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI;
    return [
      Math.round(r * Math.cos(a)) + 0,
      Math.round(r * Math.sin(a)) + 0,
    ];
  });
}`, test: 'return jsx({"f":"ringPoints","args":["4, 100","1, 5","6, 50"]},["[[100, 0], [0, 100], [-100, 0], [0, -100]]","[[5, 0]]","[[50, 0], [25, 43], [-25, 43], [-50, 0], [-25, -43], [25, -43]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`shortCode\`: People type short links by hand, so signs that look alike are left out: no \`0\`, \`O\`, \`I\`, \`l\`. A number becomes a text with the 58 signs \`123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ\` in this order: 0 → \`1\`, 57 → \`Z\`, 58 → \`21\`.

\`shortCode(57)\` gives \`"2Z"\`. It should give \`"Z"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`shortCode\`: Log short links haath se likhte hain, isliye ek jaise dikhne wale signs nahi: \`0\`, \`O\`, \`I\`, \`l\` nahi. Number ko 58 signs \`123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ\` se text banao: 0 → \`1\`, 57 → \`Z\`, 58 → \`21\`.

\`shortCode(57)\` \`"2Z"\` deta hai. Hona chahiye \`"Z"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function shortCode(n) {
  const signs =
    '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  let out = '';
  do {
    out = signs[n % 58] + out;
    n = Math.round(n / 58);
  } while (n);
  return out;
}`, solution: `function shortCode(n) {
  const signs =
    '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  let out = '';
  do {
    out = signs[n % 58] + out;
    n = Math.floor(n / 58);
  } while (n);
  return out;
}`, test: 'return jsx({"f":"shortCode","args":["0","57","58","125000"]},["\\"1\\"","\\"Z\\"","\\"21\\"","\\"Dab\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`changeText\`: \`(open, now)\` → \`▲ 2.50 (+1.25%)\`, \`▼ 3.00 (-1.50%)\`, \`0.00 (0.00%)\`.

\`changeText(200, 202.5)\` gives \`"▲ 2.5 (+1.25%)"\`. It should give \`"▲ 2.50 (+1.25%)"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`changeText\`: \`(open, now)\` → \`▲ 2.50 (+1.25%)\`, \`▼ 3.00 (-1.50%)\`, \`0.00 (0.00%)\`.

\`changeText(200, 202.5)\` \`"▲ 2.5 (+1.25%)"\` deta hai. Hona chahiye \`"▲ 2.50 (+1.25%)"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function changeText(open, now) {
  const d = now - open;
  const p = ((d / open) * 100).toFixed(2);
  if (!d) return '0.00 (0.00%)';
  return \`\${d > 0 ? '▲' : '▼'} \${Math.abs(d).toFixed(1)} (\${d > 0 ? '+' : ''}\${p}%)\`;
}`, solution: `function changeText(open, now) {
  const d = now - open;
  const p = ((d / open) * 100).toFixed(2);
  if (!d) return '0.00 (0.00%)';
  return \`\${d > 0 ? '▲' : '▼'} \${Math.abs(d).toFixed(2)} (\${d > 0 ? '+' : ''}\${p}%)\`;
}`, test: 'return jsx({"f":"changeText","args":["200, 202.5","200, 197","200, 200"]},["\\"▲ 2.50 (+1.25%)\\"","\\"▼ 3.00 (-1.50%)\\"","\\"0.00 (0.00%)\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`rotatePoint\`: Turn a point around (0, 0) by \`deg\` degrees (counterclockwise), two digits.

\`rotatePoint([2, 2], 180)\` gives \`[-2.01, -2]\`. It should give \`[-2, -2]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`rotatePoint\`: Point ko (0, 0) ke gird \`deg\` degrees (counterclockwise), do digits.

\`rotatePoint([2, 2], 180)\` \`[-2.01, -2]\` deta hai. Hona chahiye \`[-2, -2]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function rotatePoint([x, y], deg) {
  const a = (deg * Math.PI) / 180;
  const r = (v) => Math.floor(v * 100) / 100 + 0;
  return [
    r(x * Math.cos(a) - y * Math.sin(a)),
    r(x * Math.sin(a) + y * Math.cos(a)),
  ];
}`, solution: `function rotatePoint([x, y], deg) {
  const a = (deg * Math.PI) / 180;
  const r = (v) => Math.round(v * 100) / 100 + 0;
  return [
    r(x * Math.cos(a) - y * Math.sin(a)),
    r(x * Math.sin(a) + y * Math.cos(a)),
  ];
}`, test: 'return jsx({"f":"rotatePoint","args":["[1, 0], 90","[2, 2], 180","[1, 0], 45"]},["[0, 1]","[-2, -2]","[0.71, 0.71]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`fileSize\`: Bytes for people: below 1024 \`'500 B'\`, then KB, MB, GB with one digit: \`'1.5 KB'\`.

\`fileSize(1536)\` gives \`"2 KB"\`. It should give \`"1.5 KB"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fileSize\`: Logon ke liye bytes: 1024 se kam \`'500 B'\`, phir KB, MB, GB ek digit ke saath: \`'1.5 KB'\`.

\`fileSize(1536)\` \`"2 KB"\` deta hai. Hona chahiye \`"1.5 KB"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fileSize(bytes) {
  if (bytes < 1024) return \`\${bytes} B\`;
  const names = ['KB', 'MB', 'GB', 'TB'];
  let i = -1;
  do {
    bytes /= 1024;
    i++;
  } while (bytes >= 1024);
  return \`\${bytes.toFixed()} \${names[i]}\`;
}`, solution: `function fileSize(bytes) {
  if (bytes < 1024) return \`\${bytes} B\`;
  const names = ['KB', 'MB', 'GB', 'TB'];
  let i = -1;
  do {
    bytes /= 1024;
    i++;
  } while (bytes >= 1024);
  return \`\${bytes.toFixed(1)} \${names[i]}\`;
}`, test: 'return jsx({"f":"fileSize","args":["500","1536","1048576","5368709120"]},["\\"500 B\\"","\\"1.5 KB\\"","\\"1.0 MB\\"","\\"5.0 GB\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`queueWait\`: The waiting room: \`place\` in the queue, \`perMinute\` people are let in: \`You are next\`, \`about 1 minute\`, \`about 25 minutes\`, \`about 2 hours\` (from 90 minutes on, rounded). Minutes rounded up.

\`queueWait(2450, 100)\` gives \`"about 24 minutes"\`. It should give \`"about 25 minutes"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`queueWait\`: Waiting room: queue mein \`place\`, har minute \`perMinute\` log andar: \`You are next\`, \`about 1 minute\`, \`about 25 minutes\`, \`about 2 hours\` (90 minute se, round). Minutes upar round.

\`queueWait(2450, 100)\` \`"about 24 minutes"\` deta hai. Hona chahiye \`"about 25 minutes"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function queueWait(place, perMinute) {
  if (place <= 1) return 'You are next';
  const m = Math.floor(place / perMinute);
  if (m >= 90) return \`about \${Math.round(m / 60)} hours\`;
  return \`about \${m} minute\${m === 1 ? '' : 's'}\`;
}`, solution: `function queueWait(place, perMinute) {
  if (place <= 1) return 'You are next';
  const m = Math.ceil(place / perMinute);
  if (m >= 90) return \`about \${Math.round(m / 60)} hours\`;
  return \`about \${m} minute\${m === 1 ? '' : 's'}\`;
}`, test: 'return jsx({"f":"queueWait","args":["1, 100","100, 100","2450, 100","12000, 100"]},["\\"You are next\\"","\\"about 1 minute\\"","\\"about 25 minutes\\"","\\"about 2 hours\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`censusPyramid\`: Ages → groups of 10 years: \`{ '0-9': n, … }\` up to the oldest group, empty ones with 0.

\`censusPyramid([9])\` gives \`{ "0-9": 1, "10-19": 0 }\`. It should give \`{ "0-9": 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`censusPyramid\`: Ages → 10 saal ke groups: \`{ '0-9': n, … }\` sabse bade group tak, khaali 0.

\`censusPyramid([9])\` \`{ "0-9": 1, "10-19": 0 }\` deta hai. Hona chahiye \`{ "0-9": 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function censusPyramid(a) {
  return Object.fromEntries(
    Array.from({ length: Math.round(Math.max(...a) / 10) + 1 }, (_, g) => [
      \`\${g * 10}-\${g * 10 + 9}\`,
      a.filter((x) => Math.floor(x / 10) === g).length,
    ]),
  );
}`, solution: `function censusPyramid(a) {
  return Object.fromEntries(
    Array.from({ length: Math.floor(Math.max(...a) / 10) + 1 }, (_, g) => [
      \`\${g * 10}-\${g * 10 + 9}\`,
      a.filter((x) => Math.floor(x / 10) === g).length,
    ]),
  );
}`, test: 'return jsx({"f":"censusPyramid","args":["[3, 5, 27, 31]","[9]"]},["{ \\"0-9\\": 2, \\"10-19\\": 0, \\"20-29\\": 1, \\"30-39\\": 1 }","{ \\"0-9\\": 1 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`crackTime\`: Bits of strength at 10 billion tries per second (half of all on average): \`'instantly'\` under 1 s, otherwise seconds, hours, days, years as text \`'3 days'\` (whole, biggest unit that is at least 1).

\`crackTime(50)\` gives \`"16 hours"\`. It should give \`"15 hours"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`crackTime\`: Bits ki taakat, 10 arab tries per second (average aadhe): 1 s se kam \`'instantly'\`, warna seconds, hours, days, years ka text \`'3 days'\` (poora, sabse badi unit jo kam se kam 1).

\`crackTime(50)\` \`"16 hours"\` deta hai. Hona chahiye \`"15 hours"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function crackTime(bits) {
  const s = 2 ** (bits - 1) / 1e10;
  for (const [n, v] of [
    ['years', 31536000],
    ['days', 86400],
    ['hours', 3600],
    ['seconds', 1],
  ])
    if (s >= v) return \`\${Math.round(s / v)} \${n}\`;
  return 'instantly';
}`, solution: `function crackTime(bits) {
  const s = 2 ** (bits - 1) / 1e10;
  for (const [n, v] of [
    ['years', 31536000],
    ['days', 86400],
    ['hours', 3600],
    ['seconds', 1],
  ])
    if (s >= v) return \`\${Math.floor(s / v)} \${n}\`;
  return 'instantly';
}`, test: 'return jsx({"f":"crackTime","args":["20","50","70"]},["\\"instantly\\"","\\"15 hours\\"","\\"1871 years\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`scaleBar\`: The small bar below a map: \`metres\` per px; choose the longest of 1, 2, 5, 10, 20, 50 … (each × 10) metres that fits into 100 px. Give \`{ px, text }\`: \`200 m\`, \`5 km\`; px rounded.

\`scaleBar(3)\` gives \`{ px: 66, text: "200 m" }\`. It should give \`{ px: 67, text: "200 m" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`scaleBar\`: Map ke neeche chhoti bar: \`metres\` per px; 1, 2, 5, 10, 20, 50 … (× 10) metres mein sabse lambi jo 100 px mein aaye. \`{ px, text }\`: \`200 m\`, \`5 km\`; px round.

\`scaleBar(3)\` \`{ px: 66, text: "200 m" }\` deta hai. Hona chahiye \`{ px: 67, text: "200 m" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function scaleBar(metres) {
  let best = 1;
  for (let k = 1; k <= 1e7; k *= 10)
    for (const n of [1, 2, 5]) if ((n * k) / metres <= 100) best = n * k;
  return {
    px: Math.floor(best / metres),
    text: best >= 1000 ? \`\${best / 1000} km\` : \`\${best} m\`,
  };
}`, solution: `function scaleBar(metres) {
  let best = 1;
  for (let k = 1; k <= 1e7; k *= 10)
    for (const n of [1, 2, 5]) if ((n * k) / metres <= 100) best = n * k;
  return {
    px: Math.round(best / metres),
    text: best >= 1000 ? \`\${best / 1000} km\` : \`\${best} m\`,
  };
}`, test: 'return jsx({"f":"scaleBar","args":["3","100","0.5"]},["{ px: 67, text: \\"200 m\\" }","{ px: 100, text: \\"10 km\\" }","{ px: 100, text: \\"50 m\\" }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`timeAgo\`: Seconds since something happened: \`'just now'\` (below 60), \`'5 minutes ago'\`, \`'2 hours ago'\`, \`'3 days ago'\`; with 1 without s.

\`timeAgo(260000)\` gives \`"4 days ago"\`. It should give \`"3 days ago"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`timeAgo\`: Kitne seconds pehle: \`'just now'\` (60 se kam), \`'5 minutes ago'\`, \`'2 hours ago'\`, \`'3 days ago'\`; 1 par bina s.

\`timeAgo(260000)\` \`"4 days ago"\` deta hai. Hona chahiye \`"3 days ago"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function timeAgo(s) {
  if (s < 60) return 'just now';
  const [n, name] =
    s < 3600
      ? [s / 60, 'minute']
      : s < 86400
        ? [s / 3600, 'hour']
        : [s / 86400, 'day'];
  const k = Math.ceil(n);
  return \`\${k} \${name}\${k === 1 ? '' : 's'} ago\`;
}`, solution: `function timeAgo(s) {
  if (s < 60) return 'just now';
  const [n, name] =
    s < 3600
      ? [s / 60, 'minute']
      : s < 86400
        ? [s / 3600, 'hour']
        : [s / 86400, 'day'];
  const k = Math.floor(n);
  return \`\${k} \${name}\${k === 1 ? '' : 's'} ago\`;
}`, test: 'return jsx({"f":"timeAgo","args":["30","300","3600","260000"]},["\\"just now\\"","\\"5 minutes ago\\"","\\"1 hour ago\\"","\\"3 days ago\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`agoText\`: How old is an ad? \`minutes\` → \`just now\` (below 1), \`5 min ago\`, \`2 h ago\` (from 60), \`yesterday\` (from 24 h), \`3 days ago\` (from 48 h), always rounded down.

\`agoText(150)\` gives \`"3 h ago"\`. It should give \`"2 h ago"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`agoText\`: Ad kitna purana? \`minutes\` → \`just now\` (1 se kam), \`5 min ago\`, \`2 h ago\` (60 se), \`yesterday\` (24 h se), \`3 days ago\` (48 h se), hamesha neeche round.

\`agoText(150)\` \`"3 h ago"\` deta hai. Hona chahiye \`"2 h ago"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function agoText(minutes) {
  if (minutes < 1) return 'just now';
  if (minutes < 60) return \`\${Math.floor(minutes)} min ago\`;
  const h = Math.round(minutes / 60);
  if (h < 24) return \`\${h} h ago\`;
  if (h < 48) return 'yesterday';
  return \`\${Math.floor(h / 24)} days ago\`;
}`, solution: `function agoText(minutes) {
  if (minutes < 1) return 'just now';
  if (minutes < 60) return \`\${Math.floor(minutes)} min ago\`;
  const h = Math.floor(minutes / 60);
  if (h < 24) return \`\${h} h ago\`;
  if (h < 48) return 'yesterday';
  return \`\${Math.floor(h / 24)} days ago\`;
}`, test: 'return jsx({"f":"agoText","args":["0.5","59","150","1500","5000"]},["\\"just now\\"","\\"59 min ago\\"","\\"2 h ago\\"","\\"yesterday\\"","\\"3 days ago\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`lightsPress\`: A 3 × 3 field of lights as text (\`'#'\` on, \`'.'\` off, row by row). Pressing field \`i\` switches it and its neighbours above, below, left and right. Give the new text.

\`lightsPress('.........', 4)\` gives \`".#.##..#."\`. It should give \`".#.###.#."\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lightsPress\`: 3 × 3 lights text mein (\`'#'\` on, \`'.'\` off, row by row). Field \`i\` dabana use aur upar, neeche, baayein, daayein padosi ko palte. Naya text do.

\`lightsPress('.........', 4)\` \`".#.##..#."\` deta hai. Hona chahiye \`".#.###.#."\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lightsPress(field, i) {
  return [...field]
    .map((c, k) => {
      const near =
        k === i ||
        Math.abs(k - i) === 3 ||
        (Math.abs(k - i) === 1 && Math.round(k / 3) === Math.floor(i / 3));
      return near ? (c === '#' ? '.' : '#') : c;
    })
    .join('');
}`, solution: `function lightsPress(field, i) {
  return [...field]
    .map((c, k) => {
      const near =
        k === i ||
        Math.abs(k - i) === 3 ||
        (Math.abs(k - i) === 1 && Math.floor(k / 3) === Math.floor(i / 3));
      return near ? (c === '#' ? '.' : '#') : c;
    })
    .join('');
}`, test: `return jsx({"f":"lightsPress","args":["'.........', 4","'#########', 0","'.#.#.#.#.', 4"]},["\\".#.###.#.\\"","\\"..#.#####\\"","\\"....#....\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`scoreOf\`: A list of balls: numbers = runs, \`'W'\` wicket, \`'wd'\` and \`'nb'\` = 1 run and **no** counted ball. Give \`'31/2 (4.1)'\`.

\`scoreOf([1, 4, 'W', 'wd', 0, 6, 2, 1])\` gives \`"15/1 (2.1)"\`. It should give \`"15/1 (1.1)"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`scoreOf\`: Balls ki list: numbers = runs, \`'W'\` wicket, \`'wd'\` aur \`'nb'\` = 1 run aur ball **nahi** ginti. \`'31/2 (4.1)'\` do.

\`scoreOf([1, 4, 'W', 'wd', 0, 6, 2, 1])\` \`"15/1 (2.1)"\` deta hai. Hona chahiye \`"15/1 (1.1)"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function scoreOf(balls) {
  let runs = 0;
  let out = 0;
  let n = 0;
  for (const b of balls) {
    if (b === 'W') out++;
    else runs += typeof b === 'number' ? b : 1;
    if (b !== 'wd' && b !== 'nb') n++;
  }
  return \`\${runs}/\${out} (\${n % 6 ? \`\${Math.ceil(n / 6)}.\${n % 6}\` : n / 6})\`;
}`, solution: `function scoreOf(balls) {
  let runs = 0;
  let out = 0;
  let n = 0;
  for (const b of balls) {
    if (b === 'W') out++;
    else runs += typeof b === 'number' ? b : 1;
    if (b !== 'wd' && b !== 'nb') n++;
  }
  return \`\${runs}/\${out} (\${n % 6 ? \`\${Math.floor(n / 6)}.\${n % 6}\` : n / 6})\`;
}`, test: `return jsx({"f":"scoreOf","args":["[1, 4, 'W', 'wd', 0, 6, 2, 1]","['nb', 6]","[]"]},["\\"15/1 (1.1)\\"","\\"7/0 (0.1)\\"","\\"0/0 (0)\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`kmBetween\`: Distance of two places \`[lat, lon]\` in km (haversine formula, radius of the earth 6371, one digit): \`a = sin²(dLat/2) + cos lat1 · cos lat2 · sin²(dLon/2)\`, distance \`2 R asin(√a)\`. Angles in radians!

\`kmBetween([18.52, 73.86], [19.08, 72.88])\` gives \`120\`. It should give \`120.5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`kmBetween\`: Do jagah \`[lat, lon]\` ki doori km mein (haversine formula, dharti ka radius 6371, ek digit): \`a = sin²(dLat/2) + cos lat1 · cos lat2 · sin²(dLon/2)\`, doori \`2 R asin(√a)\`. Angles radians mein!

\`kmBetween([18.52, 73.86], [19.08, 72.88])\` \`120\` deta hai. Hona chahiye \`120.5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function kmBetween([lat1, lon1], [lat2, lon2]) {
  const rad = (x) => (x * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) *
      Math.cos(rad(lat2)) *
      Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return Number((2 * 6371 * Math.asin(Math.sqrt(a))).toFixed());
}`, solution: `function kmBetween([lat1, lon1], [lat2, lon2]) {
  const rad = (x) => (x * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) *
      Math.cos(rad(lat2)) *
      Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return Number((2 * 6371 * Math.asin(Math.sqrt(a))).toFixed(1));
}`, test: 'return jsx({"f":"kmBetween","args":["[18.52, 73.86], [19.08, 72.88]","[28.61, 77.21], [28.61, 77.21]","[0, 0], [0, 180]"]},["120.5","0","20015.1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`cycleTime\`: How long does work take? \`log\` = \`[{ card, to, day }]\` (moves). Average days from the first \`Doing\` to \`Done\`, one digit; unfinished cards do not count; none: 0.

\`cycleTime([{ card: 1, to: 'Doing', day: 1 }, { card: 2, to: 'Doing', day: 2 }, { card: 1, to: 'Done', day: 4 }, { card: 2, to: 'Todo', day: 3 }, { card: 2, to: 'Doing', day: 5 }, { card: 2, to: 'Done', day: 6 }, { card: 3, to: 'Doing', day: 6 }])\` gives \`4\`. It should give \`3.5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cycleTime\`: Kaam mein kitna time? \`log\` = \`[{ card, to, day }]\` (moves). Pehle \`Doing\` se \`Done\` tak average din, ek digit; adhoore nahi ginte; koi nahi: 0.

\`cycleTime([{ card: 1, to: 'Doing', day: 1 }, { card: 2, to: 'Doing', day: 2 }, { card: 1, to: 'Done', day: 4 }, { card: 2, to: 'Todo', day: 3 }, { card: 2, to: 'Doing', day: 5 }, { card: 2, to: 'Done', day: 6 }, { card: 3, to: 'Doing', day: 6 }])\` \`4\` deta hai. Hona chahiye \`3.5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cycleTime(log) {
  const start = new Map();
  const days = [];
  for (const { card, to, day } of log) {
    if (to === 'Doing' && !start.has(card)) start.set(card, day);
    if (to === 'Done' && start.has(card)) days.push(day - start.get(card));
  }
  return days.length
    ? Number((days.reduce((a, b) => a + b) / days.length).toFixed())
    : 0;
}`, solution: `function cycleTime(log) {
  const start = new Map();
  const days = [];
  for (const { card, to, day } of log) {
    if (to === 'Doing' && !start.has(card)) start.set(card, day);
    if (to === 'Done' && start.has(card)) days.push(day - start.get(card));
  }
  return days.length
    ? Number((days.reduce((a, b) => a + b) / days.length).toFixed(1))
    : 0;
}`, test: `return jsx({"f":"cycleTime","args":["[{ card: 1, to: 'Doing', day: 1 }, { card: 2, to: 'Doing', day: 2 }, { card: 1, to: 'Done', day: 4 }, { card: 2, to: 'Todo', day: 3 }, { card: 2, to: 'Doing', day: 5 }, { card: 2, to: 'Done', day: 6 }, { card: 3, to: 'Doing', day: 6 }]","[]"]},["3.5","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`numberInWords\`: It writes 0 to 99 as English words: 42 gives \`'forty-two'\`.

\`numberInWords(42)\` gives \`"fifty-two"\`. It should give \`"forty-two"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`numberInWords\`: 0 se 99 English words mein: 42 se \`'forty-two'\`.

\`numberInWords(42)\` \`"fifty-two"\` deta hai. Hona chahiye \`"forty-two"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function numberInWords(n) {
  const small =
    'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(
      ' ',
    );
  const tens =
    '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  if (n < 20) return small[n];
  return tens[Math.ceil(n / 10)] + (n % 10 ? \`-\${small[n % 10]}\` : '');
}`, solution: `function numberInWords(n) {
  const small =
    'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(
      ' ',
    );
  const tens =
    '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  if (n < 20) return small[n];
  return tens[Math.floor(n / 10)] + (n % 10 ? \`-\${small[n % 10]}\` : '');
}`, test: 'return jsx({"f":"numberInWords","args":["42","7","90","13"]},["\\"forty-two\\"","\\"seven\\"","\\"ninety\\"","\\"thirteen\\""]);' } },
  ],
};
