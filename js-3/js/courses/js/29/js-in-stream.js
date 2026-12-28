export default {
  id: 'js-in-stream',
  title: { en: 'Music and video', hi: 'Music aur video' },
  blocks: [
    { exercise: { task: { en: `Write the function \`queueNext\`. Playlist, index, mode \`'normal'\`, \`'repeat'\` (all) or \`'one'\`: next index, null at the end.

- \`queueNext(3, 2, 'normal')\` → \`null\`
- \`queueNext(3, 2, 'repeat')\` → \`0\``, hi: `Function \`queueNext\` likho. Playlist, index, mode \`'normal'\`, \`'repeat'\` (sab) ya \`'one'\`: agla index, ant par null.

- \`queueNext(3, 2, 'normal')\` → \`null\`
- \`queueNext(3, 2, 'repeat')\` → \`0\`` }, starter: `function queueNext(n, i, mode) {
  
}`, solution: `function queueNext(n, i, mode) {
  return mode === 'one'
    ? i
    : i + 1 < n
      ? i + 1
      : mode === 'repeat'
        ? 0
        : null;
}`, test: `return jsx({"f":"queueNext","args":["3, 2, 'normal'","3, 2, 'repeat'","3, 1, 'one'","3, 0, 'normal'"]},["null","0","1","1"]);` } },
    { exercise: { task: { en: `Write the function \`subtitleAt\`. Subtitles \`[from, to, text]\`: what is shown at second \`t\`? Nothing: \`''\`.

- \`subtitleAt([[0, 2, 'Hi'], [3, 5, 'Bye']], 4)\` → \`"Bye"\`
- \`subtitleAt([[0, 2, 'Hi']], 2.5)\` → \`""\``, hi: `Function \`subtitleAt\` likho. Subtitles \`[from, to, text]\`: second \`t\` par kya? Kuch nahi: \`''\`.

- \`subtitleAt([[0, 2, 'Hi'], [3, 5, 'Bye']], 4)\` → \`"Bye"\`
- \`subtitleAt([[0, 2, 'Hi']], 2.5)\` → \`""\`` }, starter: `function subtitleAt(l, t) {
  
}`, solution: `function subtitleAt(l, t) {
  return l.find(([a, b]) => t >= a && t < b)?.[2] ?? '';
}`, test: `return jsx({"f":"subtitleAt","args":["[[0, 2, 'Hi'], [3, 5, 'Bye']], 4","[[0, 2, 'Hi']], 2.5"]},["\\"Bye\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`parseSrt\`. An SRT file (number, \`00:00:01,500 --> 00:00:04,000\`, text, empty line) → \`[{ from, to, text }]\` in seconds.

- \`parseSrt('1\\n00:00:01,500 --> 00:00:04,000\\nHello\\n\\n2\\n00:01:00,000 --> 00:01:02,250\\nTwo\\nlines')\` → \`[{ from: 1.5, to: 4, text: "Hello" }, { from: 60, to: 62.25, text: "Two\\nlines" }]\`
- \`parseSrt('')\` → \`[]\``, hi: `Function \`parseSrt\` likho. SRT file (number, \`00:00:01,500 --> 00:00:04,000\`, text, khaali line) → \`[{ from, to, text }]\` seconds mein.

- \`parseSrt('1\\n00:00:01,500 --> 00:00:04,000\\nHello\\n\\n2\\n00:01:00,000 --> 00:01:02,250\\nTwo\\nlines')\` → \`[{ from: 1.5, to: 4, text: "Hello" }, { from: 60, to: 62.25, text: "Two\\nlines" }]\`
- \`parseSrt('')\` → \`[]\`` }, starter: `function parseSrt(t) {
  
}`, solution: `function parseSrt(t) {
  return t
    .split(/\\n\\n+/)
    .filter(Boolean)
    .map((b) => {
      const [, time, ...text] = b.split('\\n');
      const [from, to] = time.split(' --> ').map((x) => {
        const [h, m, s] = x.replace(',', '.').split(':').map(Number);
        return h * 3600 + m * 60 + s;
      });
      return { from, to, text: text.join('\\n') };
    });
}`, test: `return jsx({"f":"parseSrt","args":["'1\\\\n00:00:01,500 --> 00:00:04,000\\\\nHello\\\\n\\\\n2\\\\n00:01:00,000 --> 00:01:02,250\\\\nTwo\\\\nlines'","''"]},[["[{ from: 1.5, to: 4, text: \\"Hello\\" }, { from: 60, to: 62.25, text: \\"Two\\\\nlines\\" }]","[{ from: 1.5, text: \\"Hello\\", to: 4 }, { from: 60, text: \\"Two\\\\nlines\\", to: 62.25 }]"],"[]"]);` } },
    { exercise: { task: { en: `Write the function \`continueWatching\`. \`[{ title, at, length }]\`: started but not finished (between 5 % and 95 %): title and percent.

- \`continueWatching([])\` → \`[]\``, hi: `Function \`continueWatching\` likho. \`[{ title, at, length }]\`: shuru par poora nahi (5 % aur 95 % ke beech): title aur percent.

- \`continueWatching([])\` → \`[]\`` }, starter: `function continueWatching(l) {
  
}`, solution: `function continueWatching(l) {
  return l
    .map((v) => [v.title, Math.round((v.at / v.length) * 100)])
    .filter(([, p]) => p >= 5 && p <= 95);
}`, test: `return jsx({"f":"continueWatching","args":["[{ title: 'A', at: 50, length: 100 }, { title: 'B', at: 99, length: 100 }, { title: 'C', at: 1, length: 100 }]","[]"]},["[[\\"A\\", 50]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`qualityFor\`. Adaptive streaming: best quality \`[name, needed Mbit]\` that needs at most 80 % of the speed; otherwise the lowest.

- \`qualityFor(10, [['360p', 1], ['720p', 5], ['1080p', 9]])\` → \`"720p"\`
- \`qualityFor(0.5, [['360p', 1], ['720p', 5]])\` → \`"360p"\``, hi: `Function \`qualityFor\` likho. Adaptive streaming: best quality \`[name, needed Mbit]\` jo speed ke 80 % tak; warna sabse kam.

- \`qualityFor(10, [['360p', 1], ['720p', 5], ['1080p', 9]])\` → \`"720p"\`
- \`qualityFor(0.5, [['360p', 1], ['720p', 5]])\` → \`"360p"\`` }, starter: `function qualityFor(speed, list) {
  
}`, solution: `function qualityFor(speed, list) {
  return (list.filter(([, n]) => n <= speed * 0.8).at(-1) ?? list[0])[0];
}`, test: `return jsx({"f":"qualityFor","args":["10, [['360p', 1], ['720p', 5], ['1080p', 9]]","0.5, [['360p', 1], ['720p', 5]]"]},["\\"720p\\"","\\"360p\\""]);` } },
    { exercise: { task: { en: `Write the function \`topArtists\`. Plays \`{ artist, seconds }\`: only plays of at least 30 s count; \`[artist, plays]\`, most first, equal ones alphabetically.

- \`topArtists([])\` → \`[]\``, hi: `Function \`topArtists\` likho. Plays \`{ artist, seconds }\`: kam se kam 30 s ginte; \`[artist, plays]\`, zyada pehle, barabar alphabetically.

- \`topArtists([])\` → \`[]\`` }, starter: `function topArtists(l) {
  
}`, solution: `function topArtists(l) {
  const n = {};
  for (const p of l)
    if (p.seconds >= 30) n[p.artist] = (n[p.artist] ?? 0) + 1;
  return Object.entries(n).sort(
    (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1),
  );
}`, test: `return jsx({"f":"topArtists","args":["[{ artist: 'B', seconds: 200 }, { artist: 'A', seconds: 180 }, { artist: 'A', seconds: 5 }, { artist: 'A', seconds: 40 }]","[]"]},["[[\\"A\\", 2], [\\"B\\", 1]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`smartShuffle\`. No artist twice in a row if possible: always take the artist with the most songs left who was not last (equal: alphabetically). Input \`{ artist: count }\`.

- \`smartShuffle({ A: 3, B: 1, C: 1 })\` → \`["A", "B", "A", "C", "A"]\`
- \`smartShuffle({ A: 2 })\` → \`["A", "A"]\``, hi: `Function \`smartShuffle\` likho. Ho sake toh ek artist lagataar nahi: hamesha sabse zyada bache gaane wala jo pichhla nahi (barabar: alphabetically). Input \`{ artist: count }\`.

- \`smartShuffle({ A: 3, B: 1, C: 1 })\` → \`["A", "B", "A", "C", "A"]\`
- \`smartShuffle({ A: 2 })\` → \`["A", "A"]\`` }, starter: `function smartShuffle(songs) {
  
}`, solution: `function smartShuffle(songs) {
  const left = { ...songs };
  const out = [];
  for (;;) {
    const can = Object.keys(left).filter((a) => left[a] > 0);
    if (!can.length) return out;
    const other = can.filter((a) => a !== out.at(-1));
    const pick = (other.length ? other : can).sort(
      (a, b) => left[b] - left[a] || (a < b ? -1 : 1),
    )[0];
    left[pick]--;
    out.push(pick);
  }
}`, test: 'return jsx({"f":"smartShuffle","args":["{ A: 3, B: 1, C: 1 }","{ A: 2 }"]},["[\\"A\\", \\"B\\", \\"A\\", \\"C\\", \\"A\\"]","[\\"A\\", \\"A\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`crossfade\`. Volume of two songs at second \`t\` of a cross-fade of \`d\` seconds: \`[out, in]\`, equal power (\`cos\`, \`sin\` of t/d · 90°), two digits.

- \`crossfade(0, 4)\` → \`[1, 0]\`
- \`crossfade(2, 4)\` → \`[0.71, 0.71]\``, hi: `Function \`crossfade\` likho. \`d\` seconds ke cross-fade mein second \`t\` par dono gaanon ki awaaz: \`[out, in]\` (\`cos\`, \`sin\` of t/d · 90°), do digits.

- \`crossfade(0, 4)\` → \`[1, 0]\`
- \`crossfade(2, 4)\` → \`[0.71, 0.71]\`` }, starter: `function crossfade(t, d) {
  
}`, solution: `function crossfade(t, d) {
  const a = ((t / d) * Math.PI) / 2;
  const r = (x) => Math.round(x * 100) / 100;
  return [r(Math.cos(a)), r(Math.sin(a))];
}`, test: 'return jsx({"f":"crossfade","args":["0, 4","2, 4","4, 4"]},["[1, 0]","[0.71, 0.71]","[0, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`similarUsers\`. Taste: share of common songs (common / all of both). Who fits best to \`me\`? \`{ name: [songs] }\`

- \`similarUsers({ me: ['a', 'b', 'c'], x: ['a', 'b'], y: ['c', 'd', 'e'] }, 'me')\` → \`"x"\`
- \`similarUsers({ me: ['a'], z: [] }, 'me')\` → \`"z"\``, hi: `Function \`similarUsers\` likho. Taste: common gaane / dono ke saare. \`me\` se sabse milta kaun? \`{ name: [songs] }\`

- \`similarUsers({ me: ['a', 'b', 'c'], x: ['a', 'b'], y: ['c', 'd', 'e'] }, 'me')\` → \`"x"\`
- \`similarUsers({ me: ['a'], z: [] }, 'me')\` → \`"z"\`` }, starter: `function similarUsers(l, me) {
  
}`, solution: `function similarUsers(l, me) {
  const s = (n) => {
    const all = new Set([...l[me], ...l[n]]);
    return l[n].filter((x) => l[me].includes(x)).length / all.size;
  };
  return Object.keys(l)
    .filter((n) => n !== me)
    .reduce((a, b) => (s(b) > s(a) ? b : a));
}`, test: `return jsx({"f":"similarUsers","args":["{ me: ['a', 'b', 'c'], x: ['a', 'b'], y: ['c', 'd', 'e'] }, 'me'","{ me: ['a'], z: [] }, 'me'"]},["\\"x\\"","\\"z\\""]);` } },
    { exercise: { task: { en: `Write the function \`chaptersOf\`. A description with lines \`0:00 Intro\`, \`12:30 Tea\`: \`[[seconds, title]]\`; other lines are ignored.

- \`chaptersOf('My video\\n0:00 Intro\\n12:30 Tea\\n1:02:05 End')\` → \`[[0, "Intro"], [750, "Tea"], [3725, "End"]]\`
- \`chaptersOf('none')\` → \`[]\``, hi: `Function \`chaptersOf\` likho. Description mein lines \`0:00 Intro\`, \`12:30 Tea\`: \`[[seconds, title]]\`; baaki lines chhodo.

- \`chaptersOf('My video\\n0:00 Intro\\n12:30 Tea\\n1:02:05 End')\` → \`[[0, "Intro"], [750, "Tea"], [3725, "End"]]\`
- \`chaptersOf('none')\` → \`[]\`` }, starter: `function chaptersOf(t) {
  
}`, solution: `function chaptersOf(t) {
  return [...t.matchAll(/^((?:\\d+:)?\\d+:\\d\\d) (.+)$/gm)].map(
    ([, time, title]) => [
      time.split(':').reduce((s, x) => s * 60 + Number(x), 0),
      title,
    ],
  );
}`, test: `return jsx({"f":"chaptersOf","args":["'My video\\\\n0:00 Intro\\\\n12:30 Tea\\\\n1:02:05 End'","'none'"]},["[[0, \\"Intro\\"], [750, \\"Tea\\"], [3725, \\"End\\"]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`podcastTime\`. Length in minutes at speed \`x\`, after cutting \`silence\` percent: \`'38 min'\`, from 60 on \`'1 h 5 min'\`.

- \`podcastTime(60, 1.5, 5)\` → \`"38 min"\`
- \`podcastTime(90, 1.25, 10)\` → \`"1 h 5 min"\``, hi: `Function \`podcastTime\` likho. \`x\` speed par length minutes, \`silence\` percent kaat kar: \`'38 min'\`, 60 se \`'1 h 5 min'\`.

- \`podcastTime(60, 1.5, 5)\` → \`"38 min"\`
- \`podcastTime(90, 1.25, 10)\` → \`"1 h 5 min"\`` }, starter: `function podcastTime(min, x, silence) {
  
}`, solution: `function podcastTime(min, x, silence) {
  const m = Math.round((min * (1 - silence / 100)) / x);
  return m < 60 ? \`\${m} min\` : \`\${Math.floor(m / 60)} h \${m % 60} min\`;
}`, test: 'return jsx({"f":"podcastTime","args":["60, 1.5, 5","90, 1.25, 10","90, 1, 0"]},["\\"38 min\\"","\\"1 h 5 min\\"","\\"1 h 30 min\\""]);' } },
    { exercise: { task: { en: `Write the function \`royalty\`. A month's pool is divided by plays: \`{ artist: money }\` rounded down to paise (whole), and what is left.

- \`royalty(1000, { A: 2, B: 1 })\` → \`{ A: 666, B: 333, rest: 1 }\`
- \`royalty(100, { X: 5 })\` → \`{ X: 100, rest: 0 }\``, hi: `Function \`royalty\` likho. Mahine ka pool plays se baantna: \`{ artist: money }\` paise mein neeche round, aur bacha hua.

- \`royalty(1000, { A: 2, B: 1 })\` → \`{ A: 666, B: 333, rest: 1 }\`
- \`royalty(100, { X: 5 })\` → \`{ X: 100, rest: 0 }\`` }, starter: `function royalty(pool, plays) {
  
}`, solution: `function royalty(pool, plays) {
  const all = Object.values(plays).reduce((a, b) => a + b, 0);
  const out = Object.fromEntries(
    Object.entries(plays).map(([a, n]) => [
      a,
      Math.floor((pool * n) / all),
    ]),
  );
  return {
    ...out,
    rest: pool - Object.values(out).reduce((a, b) => a + b, 0),
  };
}`, test: 'return jsx({"f":"royalty","args":["1000, { A: 2, B: 1 }","100, { X: 5 }"]},["{ A: 666, B: 333, rest: 1 }","{ X: 100, rest: 0 }"]);' } },
  ],
};
