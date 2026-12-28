export default {
  id: 'js-in-learn',
  title: { en: 'Learning platforms', hi: 'Learning platforms' },
  blocks: [
    { en: 'A website like this one: which question comes next, how streaks are counted, how answers are compared, when something should be repeated.', hi: 'Isi jaisi website: agla sawaal kaunsa, streak kaise ginte hain, answers kaise milate hain, kab dohrana chahiye.' },
    { exercise: { task: { en: `Write the function \`nextReview\`. Spaced repetition: right → interval × 2.5 (rounded up), wrong → 1 day. New interval.

- \`nextReview(1, true)\` → \`3\`
- \`nextReview(7, true)\` → \`18\``, hi: `Function \`nextReview\` likho. Spaced repetition: sahi → interval × 2.5 (upar round), galat → 1 din. Naya interval.

- \`nextReview(1, true)\` → \`3\`
- \`nextReview(7, true)\` → \`18\`` }, starter: `function nextReview(days, right) {
  
}`, solution: `function nextReview(days, right) {
  return right ? Math.ceil(days * 2.5) : 1;
}`, test: 'return jsx({"f":"nextReview","args":["1, true","7, true","30, false"]},["3","18","1"]);' } },
    { exercise: { task: { en: `Write the function \`dueCards\`. Cards \`{ id, last, days }\` (ISO, interval): what must be repeated by \`today\`, most overdue first.

- \`dueCards([], '2026-01-01')\` → \`[]\``, hi: `Function \`dueCards\` likho. Cards \`{ id, last, days }\` (ISO, interval): \`today\` tak kya dohrana, sabse late pehle.

- \`dueCards([], '2026-01-01')\` → \`[]\`` }, starter: `function dueCards(l, today) {
  
}`, solution: `function dueCards(l, today) {
  return l
    .map((c) => [
      c.id,
      (Date.parse(today) - Date.parse(c.last)) / 864e5 - c.days,
    ])
    .filter(([, d]) => d >= 0)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);
}`, test: `return jsx({"f":"dueCards","args":["[{ id: 1, last: '2026-01-01', days: 3 }, { id: 2, last: '2026-01-01', days: 30 }, { id: 3, last: '2025-12-01', days: 5 }], '2026-01-05'","[], '2026-01-01'"]},["[3, 1]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`dayStreak\`. Days in a row with activity up to \`today\` (yesterday still counts if today is missing).

- \`dayStreak(['2026-01-03', '2026-01-04', '2026-01-05'], '2026-01-05')\` → \`3\`
- \`dayStreak(['2026-01-03', '2026-01-04'], '2026-01-05')\` → \`2\``, hi: `Function \`dayStreak\` likho. \`today\` tak lagataar activity ke din (aaj na ho toh kal se bhi ginta).

- \`dayStreak(['2026-01-03', '2026-01-04', '2026-01-05'], '2026-01-05')\` → \`3\`
- \`dayStreak(['2026-01-03', '2026-01-04'], '2026-01-05')\` → \`2\`` }, starter: `function dayStreak(days, today) {
  
}`, solution: `function dayStreak(days, today) {
  const set = new Set(days);
  let t = Date.parse(today);
  const iso = () => new Date(t).toISOString().slice(0, 10);
  if (!set.has(iso())) t -= 864e5;
  let n = 0;
  while (set.has(iso())) {
    n++;
    t -= 864e5;
  }
  return n;
}`, test: `return jsx({"f":"dayStreak","args":["['2026-01-03', '2026-01-04', '2026-01-05'], '2026-01-05'","['2026-01-03', '2026-01-04'], '2026-01-05'","['2026-01-01'], '2026-01-05'"]},["3","2","0"]);` } },
    { exercise: { task: { en: `Write the function \`answerSame\`. Compare typed answers kindly: spaces at the edges, double spaces, case and a point at the end don't matter; a number may be written \`5\`, \`5.0\`.

- \`answerSame(' New  Delhi. ', 'new delhi')\` → \`true\`
- \`answerSame('5.0', '5')\` → \`true\``, hi: `Function \`answerSame\` likho. Typed answers narmi se: kinare ke spaces, double spaces, case, ant ka point nahi ginta; number \`5\`, \`5.0\` same.

- \`answerSame(' New  Delhi. ', 'new delhi')\` → \`true\`
- \`answerSame('5.0', '5')\` → \`true\`` }, starter: `function answerSame(a, b) {
  
}`, solution: `function answerSame(a, b) {
  const n = (t) => {
    const s = t
      .trim()
      .toLowerCase()
      .replace(/\\s+/g, ' ')
      .replace(/\\.$/, '');
    return s !== '' && !Number.isNaN(Number(s)) ? String(Number(s)) : s;
  };
  return n(a) === n(b);
}`, test: `return jsx({"f":"answerSame","args":["' New  Delhi. ', 'new delhi'","'5.0', '5'","'tea', 'coffee'"]},["true","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`adaptiveLevel\`. Next level (1–10): two right ones in a row up, a wrong one down. Start 5; level after the answers.

- \`adaptiveLevel([true, true, true, true])\` → \`7\`
- \`adaptiveLevel([false, true, false])\` → \`3\``, hi: `Function \`adaptiveLevel\` likho. Agla level (1–10): lagataar do sahi upar, galat neeche. Shuru 5; answers ke baad level.

- \`adaptiveLevel([true, true, true, true])\` → \`7\`
- \`adaptiveLevel([false, true, false])\` → \`3\`` }, starter: `function adaptiveLevel(l) {
  
}`, solution: `function adaptiveLevel(l) {
  let level = 5;
  let run = 0;
  for (const ok of l) {
    if (ok) {
      if (++run === 2) {
        level = Math.min(10, level + 1);
        run = 0;
      }
    } else {
      level = Math.max(1, level - 1);
      run = 0;
    }
  }
  return level;
}`, test: 'return jsx({"f":"adaptiveLevel","args":["[true, true, true, true]","[false, true, false]","[]"]},["7","3","5"]);' } },
    { exercise: { task: { en: `Write the function \`courseProgress\`. Course \`{ section: [lesson ids] }\`, done ids: percent per section and \`all\`.

- \`courseProgress({ A: [1, 2], B: [3, 4, 5, 6] }, [1, 2, 3])\` → \`{ A: 100, B: 25, all: 50 }\`
- \`courseProgress({ X: [1] }, [])\` → \`{ X: 0, all: 0 }\``, hi: `Function \`courseProgress\` likho. Course \`{ section: [lesson ids] }\`, ho chuke ids: har section ka percent aur \`all\`.

- \`courseProgress({ A: [1, 2], B: [3, 4, 5, 6] }, [1, 2, 3])\` → \`{ A: 100, B: 25, all: 50 }\`
- \`courseProgress({ X: [1] }, [])\` → \`{ X: 0, all: 0 }\`` }, starter: `function courseProgress(c, done) {
  
}`, solution: `function courseProgress(c, done) {
  const p = (l) =>
    Math.round((l.filter((x) => done.includes(x)).length / l.length) * 100);
  return {
    ...Object.fromEntries(Object.entries(c).map(([k, l]) => [k, p(l)])),
    all: p(Object.values(c).flat()),
  };
}`, test: 'return jsx({"f":"courseProgress","args":["{ A: [1, 2], B: [3, 4, 5, 6] }, [1, 2, 3]","{ X: [1] }, []"]},["{ A: 100, B: 25, all: 50 }","{ X: 0, all: 0 }"]);' } },
    { exercise: { task: { en: `Write the function \`nextLesson\`. The first lesson that is not done after the last done one; if none is left there, the first missing one; everything done: null.

- \`nextLesson([1, 2, 3, 4], [1, 3])\` → \`4\`
- \`nextLesson([1, 2, 3], [3])\` → \`1\``, hi: `Function \`nextLesson\` likho. Aakhri kiye ke baad ka pehla adhoora lesson; wahan na ho toh pehla missing; sab done: null.

- \`nextLesson([1, 2, 3, 4], [1, 3])\` → \`4\`
- \`nextLesson([1, 2, 3], [3])\` → \`1\`` }, starter: `function nextLesson(all, done) {
  
}`, solution: `function nextLesson(all, done) {
  const last = Math.max(-1, ...done.map((d) => all.indexOf(d)));
  return (
    [...all.slice(last + 1), ...all.slice(0, last + 1)].find(
      (x) => !done.includes(x),
    ) ?? null
  );
}`, test: 'return jsx({"f":"nextLesson","args":["[1, 2, 3, 4], [1, 3]","[1, 2, 3], [3]","[1], [1]"]},["4","1","null"]);' } },
    { exercise: { task: { en: `Write the function \`certificateNo\`. \`'CS-2026-JS-0042-K'\`: year, course, number and a check letter (sum of the char codes of everything before, % 26).

- \`certificateNo(2026, 'JS', 42)\` → \`"CS-2026-JS-0042-K"\`
- \`certificateNo(2025, 'SQL', 1)\` → \`"CS-2025-SQL-0001-J"\``, hi: `Function \`certificateNo\` likho. \`'CS-2026-JS-0042-K'\`: year, course, number aur check letter (pehle ke saare char codes ka jod % 26).

- \`certificateNo(2026, 'JS', 42)\` → \`"CS-2026-JS-0042-K"\`
- \`certificateNo(2025, 'SQL', 1)\` → \`"CS-2025-SQL-0001-J"\`` }, starter: `function certificateNo(year, course, n) {
  
}`, solution: `function certificateNo(year, course, n) {
  const t = \`CS-\${year}-\${course}-\${String(n).padStart(4, '0')}\`;
  return \`\${t}-\${String.fromCharCode(65 + ([...t].reduce((s, c) => s + c.charCodeAt(0), 0) % 26))}\`;
}`, test: `return jsx({"f":"certificateNo","args":["2026, 'JS', 42","2025, 'SQL', 1"]},["\\"CS-2026-JS-0042-K\\"","\\"CS-2025-SQL-0001-J\\""]);` } },
    { exercise: { task: { en: `Write the function \`similarCode\`. How similar are two programs (for finding copies)? Take all words and signs, compare the sets of three neighbours: common / all in percent.

- \`similarCode('let a = 1; let b = 2;', 'let a = 1; let b = 3;')\` → \`60\`
- \`similarCode('a b c', 'x y z')\` → \`0\``, hi: `Function \`similarCode\` likho. Do programs kitne similar (copy dhoondhne ko)? Saare words aur signs, teen padosiyon ke sets: common / kul percent.

- \`similarCode('let a = 1; let b = 2;', 'let a = 1; let b = 3;')\` → \`60\`
- \`similarCode('a b c', 'x y z')\` → \`0\`` }, starter: `function similarCode(a, b) {
  
}`, solution: `function similarCode(a, b) {
  const g = (t) => {
    const w = t.match(/\\w+|[^\\s\\w]/g);
    return new Set(w.slice(2).map((_, i) => w.slice(i, i + 3).join(' ')));
  };
  const [x, y] = [g(a), g(b)];
  return Math.round(
    ([...x].filter((k) => y.has(k)).length / new Set([...x, ...y]).size) *
      100,
  );
}`, test: `return jsx({"f":"similarCode","args":["'let a = 1; let b = 2;', 'let a = 1; let b = 3;'","'a b c', 'x y z'"]},["60","0"]);` } },
    { exercise: { task: { en: `Write the function \`classReport\`. Marks per student \`{ name: marks }\`: \`{ average, best: [names], below: [names under the average] }\`, average one digit.

- \`classReport({ Asha: 90, Dev: 60, Mia: 90 })\` → \`{ average: 80, best: ["Asha", "Mia"], below: ["Dev"] }\`
- \`classReport({ X: 5 })\` → \`{ average: 5, best: ["X"], below: [] }\``, hi: `Function \`classReport\` likho. Har student ke marks \`{ name: marks }\`: \`{ average, best: [names], below: [average se neeche] }\`, average ek digit.

- \`classReport({ Asha: 90, Dev: 60, Mia: 90 })\` → \`{ average: 80, best: ["Asha", "Mia"], below: ["Dev"] }\`
- \`classReport({ X: 5 })\` → \`{ average: 5, best: ["X"], below: [] }\`` }, starter: `function classReport(m) {
  
}`, solution: `function classReport(m) {
  const v = Object.values(m);
  const average =
    Math.round((v.reduce((a, b) => a + b) / v.length) * 10) / 10;
  const names = (f) => Object.keys(m).filter((k) => f(m[k]));
  return {
    average,
    best: names((x) => x === Math.max(...v)),
    below: names((x) => x < average),
  };
}`, test: 'return jsx({"f":"classReport","args":["{ Asha: 90, Dev: 60, Mia: 90 }","{ X: 5 }"]},[["{ average: 80, best: [\\"Asha\\", \\"Mia\\"], below: [\\"Dev\\"] }","{ average: 80, below: [\\"Dev\\"], best: [\\"Asha\\", \\"Mia\\"] }"],["{ average: 5, best: [\\"X\\"], below: [] }","{ average: 5, below: [], best: [\\"X\\"] }"]]);' } },
  ],
};
