export default {
  id: 'js-hunt-border2',
  title: { en: 'Bug hunt: mistakes at the border (2)', hi: 'Bug hunt: Kinare ki galtiyan (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`rosterGaps\`: Shifts that need \`need\` people: which ones have too few? \`{ shift: [names] }\` → \`{ shift: missing }\`.

\`rosterGaps({ early: ['A', 'B'], late: ['C'] }, 2)\` gives \`{ early: 0, late: 1 }\`. It should give \`{ late: 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`rosterGaps\`: Har shift ko \`need\` log: kis mein kam? \`{ shift: [names] }\` → \`{ shift: missing }\`.

\`rosterGaps({ early: ['A', 'B'], late: ['C'] }, 2)\` \`{ early: 0, late: 1 }\` deta hai. Hona chahiye \`{ late: 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function rosterGaps(r, need) {
  return Object.fromEntries(
    Object.entries(r)
      .filter(([, n]) => n.length <= need)
      .map(([s, n]) => [s, need - n.length]),
  );
}`, solution: `function rosterGaps(r, need) {
  return Object.fromEntries(
    Object.entries(r)
      .filter(([, n]) => n.length < need)
      .map(([s, n]) => [s, need - n.length]),
  );
}`, test: `return jsx({"f":"rosterGaps","args":["{ early: ['A', 'B'], late: ['C'] }, 2","{ night: ['A', 'B', 'C'] }, 2"]},["{ late: 1 }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`lockSeat\`: \`locks\` = \`{ A1: { who, until } }\`. May \`who\` have the seat at the time \`now\`? Yes if there is no lock, it is over (\`until <= now\`), or it is their own. Give the new locks with \`until: now + 300\`, or the same object if it is not possible.

\`lockSeat({ A1: { who: 'dev', until: 100 } }, 'A1', 'mia', 100)\` gives \`{ A1: { who: "dev", until: 100 } }\`. It should give \`{ A1: { who: "mia", until: 400 } }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`lockSeat\`: \`locks\` = \`{ A1: { who, until } }\`. Kya \`who\` ko \`now\` par seat mil sakti hai? Haan agar lock nahi, khatam (\`until <= now\`), ya apna. Naye locks \`until: now + 300\` ke saath, warna wahi object.

\`lockSeat({ A1: { who: 'dev', until: 100 } }, 'A1', 'mia', 100)\` \`{ A1: { who: "dev", until: 100 } }\` deta hai. Hona chahiye \`{ A1: { who: "mia", until: 400 } }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function lockSeat(locks, seat, who, now) {
  const l = locks[seat];
  if (l && l.until >= now && l.who !== who) return locks;
  return { ...locks, [seat]: { who, until: now + 300 } };
}`, solution: `function lockSeat(locks, seat, who, now) {
  const l = locks[seat];
  if (l && l.until > now && l.who !== who) return locks;
  return { ...locks, [seat]: { who, until: now + 300 } };
}`, test: `return jsx({"f":"lockSeat","args":["{}, 'A1', 'mia', 100","{ A1: { who: 'dev', until: 200 } }, 'A1', 'mia', 100","{ A1: { who: 'dev', until: 100 } }, 'A1', 'mia', 100","{ A1: { who: 'mia', until: 200 } }, 'A1', 'mia', 150"]},[["{ A1: { who: \\"mia\\", until: 400 } }","{ A1: { until: 400, who: \\"mia\\" } }"],["{ A1: { who: \\"dev\\", until: 200 } }","{ A1: { until: 200, who: \\"dev\\" } }"],["{ A1: { who: \\"mia\\", until: 400 } }","{ A1: { until: 400, who: \\"mia\\" } }"],["{ A1: { who: \\"mia\\", until: 450 } }","{ A1: { until: 450, who: \\"mia\\" } }"]]);` } },
    { exercise: { task: { en: `**Bug report.** \`otpValid\`: An OTP \`{ code, at }\` is right for 5 minutes and at most 3 tries. Answer for a typed code at time \`now\` (ms) with \`tries\` before.

\`otpValid({ code: '1234', at: 0 }, '1234', 1000, 3)\` gives \`"ok"\`. It should give \`"blocked"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`otpValid\`: OTP \`{ code, at }\` 5 minute aur zyada se zyada 3 tries. \`now\` (ms) par typed code, pehle \`tries\`.

\`otpValid({ code: '1234', at: 0 }, '1234', 1000, 3)\` \`"ok"\` deta hai. Hona chahiye \`"blocked"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function otpValid(otp, typed, now, tries) {
  return tries > 3
    ? 'blocked'
    : now - otp.at > 300000
      ? 'expired'
      : typed === otp.code
        ? 'ok'
        : 'wrong';
}`, solution: `function otpValid(otp, typed, now, tries) {
  return tries >= 3
    ? 'blocked'
    : now - otp.at > 300000
      ? 'expired'
      : typed === otp.code
        ? 'ok'
        : 'wrong';
}`, test: `return jsx({"f":"otpValid","args":["{ code: '1234', at: 0 }, '1234', 60000, 0","{ code: '1234', at: 0 }, '1234', 400000, 0","{ code: '1234', at: 0 }, '9999', 1000, 1","{ code: '1234', at: 0 }, '1234', 1000, 3"]},["\\"ok\\"","\\"expired\\"","\\"wrong\\"","\\"blocked\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`mostMeetings\`: Greedy: the greatest number of meetings \`[from, to]\` in one room (one may begin when another ends).

\`mostMeetings([[1, 3], [2, 4], [3, 5], [0, 7]])\` gives \`1\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mostMeetings\`: Greedy: ek room mein sabse zyada meetings \`[from, to]\` (ek khatam ho tab doosri shuru).

\`mostMeetings([[1, 3], [2, 4], [3, 5], [0, 7]])\` \`1\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mostMeetings(list) {
  let end = -Infinity;
  let n = 0;
  for (const [a, b] of list.toSorted((x, y) => x[1] - y[1]))
    if (a > end) {
      n++;
      end = b;
    }
  return n;
}`, solution: `function mostMeetings(list) {
  let end = -Infinity;
  let n = 0;
  for (const [a, b] of list.toSorted((x, y) => x[1] - y[1]))
    if (a >= end) {
      n++;
      end = b;
    }
  return n;
}`, test: 'return jsx({"f":"mostMeetings","args":["[[1, 3], [2, 4], [3, 5], [0, 7]]","[]","[[1, 2], [1, 2]]"]},["2","0","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`diceWays\`: In how many ways do \`n\` dice give the sum \`s\`?

\`diceWays(2, 7)\` gives \`0\`. It should give \`6\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`diceWays\`: \`n\` dice se jod \`s\` kitne tareekon se?

\`diceWays(2, 7)\` \`0\` deta hai. Hona chahiye \`6\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function diceWays(n, s) {
  return n === 0
    ? s === 0
      ? 1
      : 0
    : [1, 2, 3, 4, 5, 6].reduce(
        (w, d) => w + (d < s ? diceWays(n - 1, s - d) : 0),
        0,
      );
}`, solution: `function diceWays(n, s) {
  return n === 0
    ? s === 0
      ? 1
      : 0
    : [1, 2, 3, 4, 5, 6].reduce(
        (w, d) => w + (d <= s ? diceWays(n - 1, s - d) : 0),
        0,
      );
}`, test: 'return jsx({"f":"diceWays","args":["2, 7","1, 9","3, 10"]},["6","0","27"]);' } },
    { exercise: { task: { en: `**Bug report.** \`riskClass\`: Points: age over 50 +2, BMI over 30 +2, dangerous sport +3, no doctor for 5 years +1: 0–1 \`'low'\`, 2–4 \`'medium'\`, more \`'high'\`.

\`riskClass({ age: 30, bmi: 22, sport: false, noDoctor: true })\` gives \`"medium"\`. It should give \`"low"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`riskClass\`: Points: age 50 se zyada +2, BMI 30 se zyada +2, khatarnak sport +3, 5 saal doctor nahi +1: 0–1 \`'low'\`, 2–4 \`'medium'\`, zyada \`'high'\`.

\`riskClass({ age: 30, bmi: 22, sport: false, noDoctor: true })\` \`"medium"\` deta hai. Hona chahiye \`"low"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function riskClass(p) {
  const s =
    (p.age > 50 ? 2 : 0) +
    (p.bmi > 30 ? 2 : 0) +
    (p.sport ? 3 : 0) +
    (p.noDoctor ? 1 : 0);
  return s < 1 ? 'low' : s <= 4 ? 'medium' : 'high';
}`, solution: `function riskClass(p) {
  const s =
    (p.age > 50 ? 2 : 0) +
    (p.bmi > 30 ? 2 : 0) +
    (p.sport ? 3 : 0) +
    (p.noDoctor ? 1 : 0);
  return s <= 1 ? 'low' : s <= 4 ? 'medium' : 'high';
}`, test: 'return jsx({"f":"riskClass","args":["{ age: 30, bmi: 22, sport: false, noDoctor: true }","{ age: 55, bmi: 31, sport: false, noDoctor: false }","{ age: 55, bmi: 20, sport: true, noDoctor: false }"]},["\\"low\\"","\\"medium\\"","\\"high\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`commonAncestor\`: Binary search tree: the deepest value above (or equal to) both numbers.

\`commonAncestor({ value: 6, left: { value: 2, right: { value: 4 } } }, 2, 4)\` gives \`4\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`commonAncestor\`: Binary search tree: dono numbers ke upar (ya barabar) sabse gehri value.

\`commonAncestor({ value: 6, left: { value: 2, right: { value: 4 } } }, 2, 4)\` \`4\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function commonAncestor(t, a, b) {
  return a < t.value && b < t.value
    ? commonAncestor(t.left, a, b)
    : a >= t.value && b > t.value
      ? commonAncestor(t.right, a, b)
      : t.value;
}`, solution: `function commonAncestor(t, a, b) {
  return a < t.value && b < t.value
    ? commonAncestor(t.left, a, b)
    : a > t.value && b > t.value
      ? commonAncestor(t.right, a, b)
      : t.value;
}`, test: 'return jsx({"f":"commonAncestor","args":["{ value: 6, left: { value: 2, left: { value: 0 }, right: { value: 4 } }, right: { value: 8 } }, 0, 4","{ value: 6, left: { value: 2 }, right: { value: 8 } }, 2, 8","{ value: 6, left: { value: 2, right: { value: 4 } } }, 2, 4"]},["2","6","2"]);' } },
    { exercise: { task: { en: `**Bug report.** \`creditScoreBand\`: 300 to 900: from 750 \`'excellent'\`, 700 \`'good'\`, 650 \`'fair'\`, below \`'poor'\`; outside \`'invalid'\`.

\`creditScoreBand(700)\` gives \`"fair"\`. It should give \`"good"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`creditScoreBand\`: 300 se 900: 750 se \`'excellent'\`, 700 \`'good'\`, 650 \`'fair'\`, neeche \`'poor'\`; bahar \`'invalid'\`.

\`creditScoreBand(700)\` \`"fair"\` deta hai. Hona chahiye \`"good"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function creditScoreBand(s) {
  return s < 300 || s > 900
    ? 'invalid'
    : s >= 750
      ? 'excellent'
      : s > 700
        ? 'good'
        : s >= 650
          ? 'fair'
          : 'poor';
}`, solution: `function creditScoreBand(s) {
  return s < 300 || s > 900
    ? 'invalid'
    : s >= 750
      ? 'excellent'
      : s >= 700
        ? 'good'
        : s >= 650
          ? 'fair'
          : 'poor';
}`, test: 'return jsx({"f":"creditScoreBand","args":["780","700","649","950"]},["\\"excellent\\"","\\"good\\"","\\"poor\\"","\\"invalid\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`busyHour\`: Visits as \`'10:15'\`: the hour with the most visits (the earliest of equals).

\`busyHour(['10:15', '11:00', '10:50', '11:20', '09:00'])\` gives \`11\`. It should give \`10\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`busyHour\`: Visits \`'10:15'\`: sabse zyada visits wala ghanta (barabar mein pehla).

\`busyHour(['10:15', '11:00', '10:50', '11:20', '09:00'])\` \`11\` deta hai. Hona chahiye \`10\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function busyHour(v) {
  const n = {};
  for (const t of v)
    n[Number(t.slice(0, 2))] = (n[Number(t.slice(0, 2))] ?? 0) + 1;
  return Number(Object.keys(n).reduce((a, b) => (n[b] >= n[a] ? b : a)));
}`, solution: `function busyHour(v) {
  const n = {};
  for (const t of v)
    n[Number(t.slice(0, 2))] = (n[Number(t.slice(0, 2))] ?? 0) + 1;
  return Number(Object.keys(n).reduce((a, b) => (n[b] > n[a] ? b : a)));
}`, test: `return jsx({"f":"busyHour","args":["['10:15', '11:00', '10:50', '11:20', '09:00']","['08:00']"]},["10","8"]);` } },
    { exercise: { task: { en: `**Bug report.** \`stayPrice\`: Nights from an ISO date on: weekdays 2000, Friday and Saturday night 3000, from 7 nights on 10 % less.

\`stayPrice('2026-01-05', 7)\` gives \`16000\`. It should give \`14400\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`stayPrice\`: ISO date se raatein: weekdays 2000, Friday-Saturday raat 3000, 7 raaton se 10 % kam.

\`stayPrice('2026-01-05', 7)\` \`16000\` deta hai. Hona chahiye \`14400\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function stayPrice(from, n) {
  let s = 0;
  for (let i = 0; i < n; i++)
    s += [5, 6].includes(new Date(Date.parse(from) + i * 864e5).getUTCDay())
      ? 3000
      : 2000;
  return n > 7 ? s * 0.9 : s;
}`, solution: `function stayPrice(from, n) {
  let s = 0;
  for (let i = 0; i < n; i++)
    s += [5, 6].includes(new Date(Date.parse(from) + i * 864e5).getUTCDay())
      ? 3000
      : 2000;
  return n >= 7 ? s * 0.9 : s;
}`, test: `return jsx({"f":"stayPrice","args":["'2026-01-01', 2","'2026-01-05', 7"]},["5000","14400"]);` } },
    { exercise: { task: { en: `**Bug report.** \`doseTimes\`: A reminder: \`n\` times a day, evenly between 8 and 20 o'clock: whole times \`'8:00'\`; once a day: only 8:00.

\`doseTimes(1)\` gives \`["NaN:NaN"]\`. It should give \`["8:00"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`doseTimes\`: Reminder: din mein \`n\` baar, 8 aur 20 baje ke beech barabar: \`'8:00'\`; ek baar: sirf 8:00.

\`doseTimes(1)\` \`["NaN:NaN"]\` deta hai. Hona chahiye \`["8:00"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function doseTimes(n) {
  return Array.from({ length: n }, (_, i) => {
    const m = 480 + (n >= 1 ? Math.round((i * 720) / (n - 1)) : 0);
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
}`, solution: `function doseTimes(n) {
  return Array.from({ length: n }, (_, i) => {
    const m = 480 + (n > 1 ? Math.round((i * 720) / (n - 1)) : 0);
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
}`, test: 'return jsx({"f":"doseTimes","args":["3","1","4"]},["[\\"8:00\\", \\"14:00\\", \\"20:00\\"]","[\\"8:00\\"]","[\\"8:00\\", \\"12:00\\", \\"16:00\\", \\"20:00\\"]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`csatScore\`: Answers 1–5: percent of 4 and 5; NPS from 0–10: percent (9, 10) − percent (0–6). \`{ csat, nps }\`

\`csatScore([5, 4, 2, 5], [10, 9, 7, 3])\` gives \`{ csat: 75, nps: 0 }\`. It should give \`{ csat: 75, nps: 25 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`csatScore\`: Answers 1–5: 4 aur 5 ka percent; 0–10 se NPS: percent (9, 10) − percent (0–6). \`{ csat, nps }\`

\`csatScore([5, 4, 2, 5], [10, 9, 7, 3])\` \`{ csat: 75, nps: 0 }\` deta hai. Hona chahiye \`{ csat: 75, nps: 25 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function csatScore(stars, tens) {
  const p = (l, f) => Math.round((l.filter(f).length / l.length) * 100);
  return {
    csat: p(stars, (x) => x >= 4),
    nps: p(tens, (x) => x > 9) - p(tens, (x) => x <= 6),
  };
}`, solution: `function csatScore(stars, tens) {
  const p = (l, f) => Math.round((l.filter(f).length / l.length) * 100);
  return {
    csat: p(stars, (x) => x >= 4),
    nps: p(tens, (x) => x >= 9) - p(tens, (x) => x <= 6),
  };
}`, test: 'return jsx({"f":"csatScore","args":["[5, 4, 2, 5], [10, 9, 7, 3]","[1], [0]"]},["{ csat: 75, nps: 25 }","{ csat: 0, nps: -100 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`mostCommon\`: The value that appears most often (the first one if equal).

\`mostCommon([1, 2])\` gives \`2\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mostCommon\`: Sabse zyada baar aane wali value (barabar ho toh pehli).

\`mostCommon([1, 2])\` \`2\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mostCommon(list) {
  let best = null;
  let count = 0;
  for (const x of list) {
    const c = list.filter((y) => y === x).length;
    if (c >= count) {
      count = c;
      best = x;
    }
  }
  return best;
}`, solution: `function mostCommon(list) {
  let best = null;
  let count = 0;
  for (const x of list) {
    const c = list.filter((y) => y === x).length;
    if (c > count) {
      count = c;
      best = x;
    }
  }
  return best;
}`, test: `return jsx({"f":"mostCommon","args":["['a', 'b', 'b']","[1, 2]","[7]"]},["\\"b\\"","1","7"]);` } },
    { exercise: { task: { en: `**Bug report.** \`quadratic\`: It solves a·x² + b·x + c = 0 and gives the solutions as a sorted list (two, one or none).

\`quadratic(1, 2, 1)\` gives \`[]\`. It should give \`[-1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`quadratic\`: a·x² + b·x + c = 0 hal kare, solutions sorted list mein (do, ek ya koi nahi).

\`quadratic(1, 2, 1)\` \`[]\` deta hai. Hona chahiye \`[-1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function quadratic(a, b, c) {
  const d = b * b - 4 * a * c;
  if (d <= 0) return [];
  if (d === 0) return [-b / (2 * a)];
  const r = Math.sqrt(d);
  return [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort((x, y) => x - y);
}`, solution: `function quadratic(a, b, c) {
  const d = b * b - 4 * a * c;
  if (d < 0) return [];
  if (d === 0) return [-b / (2 * a)];
  const r = Math.sqrt(d);
  return [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort((x, y) => x - y);
}`, test: 'return jsx({"f":"quadratic","args":["1, -3, 2","1, 2, 1","1, 0, 1"]},["[1, 2]","[-1]","[]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`stageClash\`: A festival \`{ act, stage, from, to }\`: which of my favourites overlap in time? Pairs.

\`stageClash([{ act: 'A', from: 18, to: 19 }, { act: 'B', from: 18.5, to: 20 }, { act: 'C', from: 20, to: 21 }], ['A', 'B', 'C'])\` gives \`[["A", "B"], ["B", "C"]]\`. It should give \`[["A", "B"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`stageClash\`: Festival \`{ act, stage, from, to }\`: meri pasand ke kaunse acts time mein takraate? Pairs.

\`stageClash([{ act: 'A', from: 18, to: 19 }, { act: 'B', from: 18.5, to: 20 }, { act: 'C', from: 20, to: 21 }], ['A', 'B', 'C'])\` \`[["A", "B"], ["B", "C"]]\` deta hai. Hona chahiye \`[["A", "B"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function stageClash(l, my) {
  const m = l.filter((x) => my.includes(x.act));
  return m.flatMap((a, i) =>
    m
      .slice(i + 1)
      .filter((b) => a.from < b.to && b.from <= a.to)
      .map((b) => [a.act, b.act]),
  );
}`, solution: `function stageClash(l, my) {
  const m = l.filter((x) => my.includes(x.act));
  return m.flatMap((a, i) =>
    m
      .slice(i + 1)
      .filter((b) => a.from < b.to && b.from < a.to)
      .map((b) => [a.act, b.act]),
  );
}`, test: `return jsx({"f":"stageClash","args":["[{ act: 'A', from: 18, to: 19 }, { act: 'B', from: 18.5, to: 20 }, { act: 'C', from: 20, to: 21 }], ['A', 'B', 'C']","[], []"]},["[[\\"A\\", \\"B\\"]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`matchFlats\`: Search \`{ maxRent, minRooms, areas }\`: ids of fitting flats, cheapest first.

\`matchFlats([{ id: 1, rent: 20000, rooms: 2, area: 'Baner' }, { id: 2, rent: 15000, rooms: 2, area: 'Aundh' }, { id: 3, rent: 9000, rooms: 1, area: 'Aundh' }], { maxRent: 20000, minRooms: 2, areas: ['Aundh', 'Baner'] })\` gives \`[2]\`. It should give \`[2, 1]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`matchFlats\`: Search \`{ maxRent, minRooms, areas }\`: fit flats ke ids, sasta pehle.

\`matchFlats([{ id: 1, rent: 20000, rooms: 2, area: 'Baner' }, { id: 2, rent: 15000, rooms: 2, area: 'Aundh' }, { id: 3, rent: 9000, rooms: 1, area: 'Aundh' }], { maxRent: 20000, minRooms: 2, areas: ['Aundh', 'Baner'] })\` \`[2]\` deta hai. Hona chahiye \`[2, 1]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function matchFlats(l, s) {
  return l
    .filter(
      (f) =>
        f.rent < s.maxRent &&
        f.rooms >= s.minRooms &&
        s.areas.includes(f.area),
    )
    .sort((a, b) => a.rent - b.rent)
    .map((f) => f.id);
}`, solution: `function matchFlats(l, s) {
  return l
    .filter(
      (f) =>
        f.rent <= s.maxRent &&
        f.rooms >= s.minRooms &&
        s.areas.includes(f.area),
    )
    .sort((a, b) => a.rent - b.rent)
    .map((f) => f.id);
}`, test: `return jsx({"f":"matchFlats","args":["[{ id: 1, rent: 20000, rooms: 2, area: 'Baner' }, { id: 2, rent: 15000, rooms: 2, area: 'Aundh' }, { id: 3, rent: 9000, rooms: 1, area: 'Aundh' }], { maxRent: 20000, minRooms: 2, areas: ['Aundh', 'Baner'] }","[], { maxRent: 1, minRooms: 1, areas: [] }"]},["[2, 1]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sessions\`: Clicks belong to one visit as long as less than 30 minutes lie between them. \`events\` = \`[{ who, minute }]\` (sorted by minute). How many visits per person?

\`sessions([{ who: 'a', minute: 0 }, { who: 'a', minute: 20 }, { who: 'b', minute: 25 }, { who: 'a', minute: 50 }, { who: 'a', minute: 79 }])\` gives \`{ a: 1, b: 1 }\`. It should give \`{ a: 2, b: 1 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sessions\`: Clicks ek visit hain jab tak beech mein 30 minute se kam. \`events\` = \`[{ who, minute }]\` (minute se sorted). Har insaan ki kitni visits?

\`sessions([{ who: 'a', minute: 0 }, { who: 'a', minute: 20 }, { who: 'b', minute: 25 }, { who: 'a', minute: 50 }, { who: 'a', minute: 79 }])\` \`{ a: 1, b: 1 }\` deta hai. Hona chahiye \`{ a: 2, b: 1 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sessions(events) {
  const last = {};
  const n = {};
  for (const { who, minute } of events) {
    if (last[who] === undefined || minute - last[who] > 30)
      n[who] = (n[who] ?? 0) + 1;
    last[who] = minute;
  }
  return n;
}`, solution: `function sessions(events) {
  const last = {};
  const n = {};
  for (const { who, minute } of events) {
    if (last[who] === undefined || minute - last[who] >= 30)
      n[who] = (n[who] ?? 0) + 1;
    last[who] = minute;
  }
  return n;
}`, test: `return jsx({"f":"sessions","args":["[{ who: 'a', minute: 0 }, { who: 'a', minute: 20 }, { who: 'b', minute: 25 }, { who: 'a', minute: 50 }, { who: 'a', minute: 79 }]","[]"]},["{ a: 2, b: 1 }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`kidsOnly\`: A profile has an age. \`films\` = \`[{ name, age }]\` with \`age\` as \`'U'\` (0), \`'U/A 7+'\`, \`'U/A 13+'\`, \`'A'\` (18). Give the names that fit.

\`kidsOnly([{ name: 'Hills', age: 'U' }, { name: 'Storm', age: 'U/A 13+' }, { name: 'Night', age: 'A' }], 13)\` gives \`["Hills"]\`. It should give \`["Hills", "Storm"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`kidsOnly\`: Profile ki umar. \`films\` = \`[{ name, age }]\`, \`age\` \`'U'\` (0), \`'U/A 7+'\`, \`'U/A 13+'\`, \`'A'\` (18). Fit naam do.

\`kidsOnly([{ name: 'Hills', age: 'U' }, { name: 'Storm', age: 'U/A 13+' }, { name: 'Night', age: 'A' }], 13)\` \`["Hills"]\` deta hai. Hona chahiye \`["Hills", "Storm"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function kidsOnly(films, years) {
  return films
    .filter(
      ({ age }) =>
        (age === 'U' ? 0 : age === 'A' ? 18 : Number(age.match(/\\d+/)[0])) <
        years,
    )
    .map((f) => f.name);
}`, solution: `function kidsOnly(films, years) {
  return films
    .filter(
      ({ age }) =>
        (age === 'U'
          ? 0
          : age === 'A'
            ? 18
            : Number(age.match(/\\d+/)[0])) <= years,
    )
    .map((f) => f.name);
}`, test: `return jsx({"f":"kidsOnly","args":["[{ name: 'Hills', age: 'U' }, { name: 'Storm', age: 'U/A 13+' }, { name: 'Night', age: 'A' }], 13","[{ name: 'Night', age: 'A' }], 17"]},["[\\"Hills\\", \\"Storm\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`productJson\`: Structured data for search engines: from \`{ name, price, stock }\` an object with \`'@type': 'Product'\`, \`name\` and \`offers: { '@type': 'Offer', price, priceCurrency: 'INR', availability: 'InStock' or 'OutOfStock' }\`.

\`productJson({ name: 'Lamp', price: 850, stock: 0 })\` gives \`{ "@type": "Product", name: "Lamp", offers: { "@type": "Offer", price: 850, priceCurrency: "INR", availability: "InStock" } }\`. It should give \`{ "@type": "Product", name: "Lamp", offers: { "@type": "Offer", price: 850, priceCurrency: "INR", availability: "OutOfStock" } }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`productJson\`: Search engines ke liye structured data: \`{ name, price, stock }\` se \`'@type': 'Product'\`, \`name\`, \`offers: { '@type': 'Offer', price, priceCurrency: 'INR', availability: 'InStock' ya 'OutOfStock' }\`.

\`productJson({ name: 'Lamp', price: 850, stock: 0 })\` \`{ "@type": "Product", name: "Lamp", offers: { "@type": "Offer", price: 850, priceCurrency: "INR", availability: "InStock" } }\` deta hai. Hona chahiye \`{ "@type": "Product", name: "Lamp", offers: { "@type": "Offer", price: 850, priceCurrency: "INR", availability: "OutOfStock" } }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function productJson({ name, price, stock }) {
  return {
    '@type': 'Product',
    name,
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency: 'INR',
      availability: stock >= 0 ? 'InStock' : 'OutOfStock',
    },
  };
}`, solution: `function productJson({ name, price, stock }) {
  return {
    '@type': 'Product',
    name,
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency: 'INR',
      availability: stock > 0 ? 'InStock' : 'OutOfStock',
    },
  };
}`, test: `return jsx({"f":"productJson","args":["{ name: 'Mug', price: 240, stock: 3 }","{ name: 'Lamp', price: 850, stock: 0 }"]},[["{ \\"@type\\": \\"Product\\", name: \\"Mug\\", offers: { \\"@type\\": \\"Offer\\", price: 240, priceCurrency: \\"INR\\", availability: \\"InStock\\" } }","{ \\"@type\\": \\"Product\\", name: \\"Mug\\", offers: { \\"@type\\": \\"Offer\\", availability: \\"InStock\\", price: 240, priceCurrency: \\"INR\\" } }"],["{ \\"@type\\": \\"Product\\", name: \\"Lamp\\", offers: { \\"@type\\": \\"Offer\\", price: 850, priceCurrency: \\"INR\\", availability: \\"OutOfStock\\" } }","{ \\"@type\\": \\"Product\\", name: \\"Lamp\\", offers: { \\"@type\\": \\"Offer\\", availability: \\"OutOfStock\\", price: 850, priceCurrency: \\"INR\\" } }"]]);` } },
    { exercise: { task: { en: `**Bug report.** \`bstInsert\`: Put a number into a binary search tree (equal ones are not inserted); give the new tree without changing the old one.

\`bstInsert({ value: 5, left: null, right: null }, 5)\` gives \`{ value: 5, left: null, right: { value: 5, left: null, right: null } }\`. It should give \`{ value: 5, left: null, right: null }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`bstInsert\`: Binary search tree mein number daalo (barabar nahi); purana badle bina naya tree do.

\`bstInsert({ value: 5, left: null, right: null }, 5)\` \`{ value: 5, left: null, right: { value: 5, left: null, right: null } }\` deta hai. Hona chahiye \`{ value: 5, left: null, right: null }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function bstInsert(tree, x) {
  if (!tree) return { value: x, left: null, right: null };
  if (x < tree.value) return { ...tree, left: bstInsert(tree.left, x) };
  if (x >= tree.value) return { ...tree, right: bstInsert(tree.right, x) };
  return tree;
}`, solution: `function bstInsert(tree, x) {
  if (!tree) return { value: x, left: null, right: null };
  if (x < tree.value) return { ...tree, left: bstInsert(tree.left, x) };
  if (x > tree.value) return { ...tree, right: bstInsert(tree.right, x) };
  return tree;
}`, test: 'return jsx({"f":"bstInsert","args":["null, 5","{ value: 5, left: null, right: null }, 3","{ value: 5, left: null, right: null }, 5"]},[["{ value: 5, left: null, right: null }","{ left: null, right: null, value: 5 }"],["{ value: 5, left: { value: 3, left: null, right: null }, right: null }","{ left: { left: null, right: null, value: 3 }, right: null, value: 5 }"],["{ value: 5, left: null, right: null }","{ left: null, right: null, value: 5 }"]]);' } },
    { exercise: { task: { en: `**Bug report.** \`cheapestDays\`: Prices per date \`{ iso: price }\`: the cheapest departure and a return at least \`n\` days later: \`[out, back, sum]\`.

\`cheapestDays({ '2026-01-01': 5, '2026-01-02': 6 }, 1)\` gives \`null\`. It should give \`["2026-01-01", "2026-01-02", 11]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cheapestDays\`: Har date ki price \`{ iso: price }\`: sabse sasta jaana aur kam se kam \`n\` din baad aana: \`[out, back, sum]\`.

\`cheapestDays({ '2026-01-01': 5, '2026-01-02': 6 }, 1)\` \`null\` deta hai. Hona chahiye \`["2026-01-01", "2026-01-02", 11]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cheapestDays(p, n) {
  let best = null;
  for (const a in p)
    for (const b in p)
      if (
        (Date.parse(b) - Date.parse(a)) / 864e5 > n &&
        (!best || p[a] + p[b] < best[2])
      )
        best = [a, b, p[a] + p[b]];
  return best;
}`, solution: `function cheapestDays(p, n) {
  let best = null;
  for (const a in p)
    for (const b in p)
      if (
        (Date.parse(b) - Date.parse(a)) / 864e5 >= n &&
        (!best || p[a] + p[b] < best[2])
      )
        best = [a, b, p[a] + p[b]];
  return best;
}`, test: `return jsx({"f":"cheapestDays","args":["{ '2026-01-01': 500, '2026-01-02': 300, '2026-01-04': 200, '2026-01-05': 100 }, 2","{ '2026-01-01': 5, '2026-01-02': 6 }, 1"]},["[\\"2026-01-02\\", \\"2026-01-05\\", 400]","[\\"2026-01-01\\", \\"2026-01-02\\", 11]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`countInSorted\`: How often is \`x\` in the sorted list? Use binary search twice.

\`countInSorted([1, 2, 2, 2, 5], 2)\` gives \`0\`. It should give \`3\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countInSorted\`: Sorted list mein \`x\` kitni baar? Do baar binary search.

\`countInSorted([1, 2, 2, 2, 5], 2)\` \`0\` deta hai. Hona chahiye \`3\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countInSorted(list, x) {
  const first = (v) => {
    let a = 0;
    let b = list.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (list[m] <= v) a = m + 1;
      else b = m;
    }
    return a;
  };
  return first(x + 1) - first(x);
}`, solution: `function countInSorted(list, x) {
  const first = (v) => {
    let a = 0;
    let b = list.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (list[m] < v) a = m + 1;
      else b = m;
    }
    return a;
  };
  return first(x + 1) - first(x);
}`, test: 'return jsx({"f":"countInSorted","args":["[1, 2, 2, 2, 5], 2","[1, 5], 3","[], 1"]},["3","0","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`primePairs\`: All pairs of primes with the distance 2 up to \`n\` (3–5, 5–7 …).

\`primePairs(20)\` gives \`[[3, 5], [5, 7], [7, 9], [9, 11], [11, 13], [17, 19]]\`. It should give \`[[3, 5], [5, 7], [11, 13], [17, 19]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`primePairs\`: \`n\` tak 2 ke fark wale saare prime pairs (3–5, 5–7 …).

\`primePairs(20)\` \`[[3, 5], [5, 7], [7, 9], [9, 11], [11, 13], [17, 19]]\` deta hai. Hona chahiye \`[[3, 5], [5, 7], [11, 13], [17, 19]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function primePairs(n) {
  const prime = (x) => {
    for (let d = 2; d * d < x; d++) if (x % d === 0) return false;
    return x > 1;
  };
  const out = [];
  for (let p = 3; p + 2 <= n; p += 2)
    if (prime(p) && prime(p + 2)) out.push([p, p + 2]);
  return out;
}`, solution: `function primePairs(n) {
  const prime = (x) => {
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return x > 1;
  };
  const out = [];
  for (let p = 3; p + 2 <= n; p += 2)
    if (prime(p) && prime(p + 2)) out.push([p, p + 2]);
  return out;
}`, test: 'return jsx({"f":"primePairs","args":["20","4","8"]},["[[3, 5], [5, 7], [11, 13], [17, 19]]","[]","[[3, 5], [5, 7]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`tileGrid\`: \`n\` people in a window of \`w × h\`: which number of columns gives the biggest tiles of the shape 16:9? For each number of columns \`c\` there are \`r = ceil(n / c)\` rows; the tile width is the smaller one of \`w / c\` and \`h / r × 16 / 9\`. Give \`{ columns, width }\` (width rounded down; equal: fewer columns).

\`tileGrid(1, 900, 300)\` gives \`{ columns: 1, width: 0 }\`. It should give \`{ columns: 1, width: 533 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`tileGrid\`: \`w × h\` window mein \`n\` log: kitne columns se 16:9 tiles sabse badi? Har columns \`c\` par \`r = ceil(n / c)\` rows; tile width \`w / c\` aur \`h / r × 16 / 9\` mein chhoti. \`{ columns, width }\` do (width neeche round; barabar: kam columns).

\`tileGrid(1, 900, 300)\` \`{ columns: 1, width: 0 }\` deta hai. Hona chahiye \`{ columns: 1, width: 533 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function tileGrid(n, w, h) {
  let best = { columns: 1, width: 0 };
  for (let c = 1; c < n; c++) {
    const width = Math.floor(
      Math.min(w / c, (h / Math.ceil(n / c)) * (16 / 9)),
    );
    if (width > best.width) best = { columns: c, width };
  }
  return best;
}`, solution: `function tileGrid(n, w, h) {
  let best = { columns: 1, width: 0 };
  for (let c = 1; c <= n; c++) {
    const width = Math.floor(
      Math.min(w / c, (h / Math.ceil(n / c)) * (16 / 9)),
    );
    if (width > best.width) best = { columns: c, width };
  }
  return best;
}`, test: 'return jsx({"f":"tileGrid","args":["4, 1280, 720","5, 400, 800","1, 900, 300"]},["{ columns: 2, width: 640 }","{ columns: 1, width: 284 }","{ columns: 1, width: 533 }"]);' } },
    { exercise: { task: { en: `**Bug report.** \`pickServer\`: A load balancer: send each of \`n\` requests to the server with the fewest so far (the first of equals); servers that are \`down\` get nothing. Give the counts.

\`pickServer(5, [{ name: 'a' }, { name: 'b' }])\` gives \`{ a: 2, b: 3 }\`. It should give \`{ a: 3, b: 2 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`pickServer\`: Load balancer: \`n\` requests mein har ek sabse kam wale server ko (barabar ho toh pehla); \`down\` wale ko kuch nahi. Ginti do.

\`pickServer(5, [{ name: 'a' }, { name: 'b' }])\` \`{ a: 2, b: 3 }\` deta hai. Hona chahiye \`{ a: 3, b: 2 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function pickServer(n, servers) {
  const count = Object.fromEntries(servers.map((s) => [s.name, 0]));
  const up = servers.filter((s) => !s.down).map((s) => s.name);
  for (let i = 0; i < n; i++)
    count[up.reduce((m, s) => (count[s] <= count[m] ? s : m))]++;
  return count;
}`, solution: `function pickServer(n, servers) {
  const count = Object.fromEntries(servers.map((s) => [s.name, 0]));
  const up = servers.filter((s) => !s.down).map((s) => s.name);
  for (let i = 0; i < n; i++)
    count[up.reduce((m, s) => (count[s] < count[m] ? s : m))]++;
  return count;
}`, test: `return jsx({"f":"pickServer","args":["5, [{ name: 'a' }, { name: 'b' }]","4, [{ name: 'a' }, { name: 'b', down: true }, { name: 'c' }]"]},["{ a: 3, b: 2 }","{ a: 2, b: 0, c: 2 }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`daysUntilBirthday\`: From \`today\` (text) to the next birthday (\`'05-20'\`), 0 if it is today.

\`daysUntilBirthday('2026-05-20', '05-20')\` gives \`365\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`daysUntilBirthday\`: \`today\` (text) se agle birthday (\`'05-20'\`) tak din, aaj ho toh 0.

\`daysUntilBirthday('2026-05-20', '05-20')\` \`365\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function daysUntilBirthday(today, birthday) {
  const year = Number(today.slice(0, 4));
  let next = Date.parse(\`\${year}-\${birthday}\`);
  if (next <= Date.parse(today))
    next = Date.parse(\`\${year + 1}-\${birthday}\`);
  return Math.round((next - Date.parse(today)) / 86400000);
}`, solution: `function daysUntilBirthday(today, birthday) {
  const year = Number(today.slice(0, 4));
  let next = Date.parse(\`\${year}-\${birthday}\`);
  if (next < Date.parse(today))
    next = Date.parse(\`\${year + 1}-\${birthday}\`);
  return Math.round((next - Date.parse(today)) / 86400000);
}`, test: `return jsx({"f":"daysUntilBirthday","args":["'2026-05-19', '05-20'","'2026-05-20', '05-20'","'2026-12-31', '01-01'"]},["1","0","1"]);` } },
    { exercise: { task: { en: `**Bug report.** \`kthSmallest\`: The k-th smallest number (k from 1) without sorting everything: quick select.

\`kthSmallest([7, 2, 9, 4], 2)\` gives \`2\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`kthSmallest\`: k-va sabse chhota number (k 1 se), poora sort kiye bina: quick select.

\`kthSmallest([7, 2, 9, 4], 2)\` \`2\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function kthSmallest(list, k) {
  const p = list[list.length >> 1];
  const a = list.filter((x) => x < p);
  const same = list.filter((x) => x === p).length;
  if (k <= a.length) return kthSmallest(a, k);
  if (k <= a.length + same) return p;
  return kthSmallest(
    list.filter((x) => x >= p),
    k - a.length - same,
  );
}`, solution: `function kthSmallest(list, k) {
  const p = list[list.length >> 1];
  const a = list.filter((x) => x < p);
  const same = list.filter((x) => x === p).length;
  if (k <= a.length) return kthSmallest(a, k);
  if (k <= a.length + same) return p;
  return kthSmallest(
    list.filter((x) => x > p),
    k - a.length - same,
  );
}`, test: 'return jsx({"f":"kthSmallest","args":["[7, 2, 9, 4], 2","[5], 1","[3, 3, 1], 3"]},["4","5","3"]);' } },
    { exercise: { task: { en: `**Bug report.** \`reviewCycle\`: Feedback \`{ from, to, stars }\`: average per person, but only with at least 3 votes, otherwise \`'too few'\`. Own votes don't count.

\`reviewCycle([{ from: 'A', to: 'B', stars: 4 }, { from: 'C', to: 'B', stars: 5 }, { from: 'D', to: 'B', stars: 3 }, { from: 'B', to: 'B', stars: 5 }, { from: 'A', to: 'C', stars: 5 }])\` gives \`{ B: "too few", C: "too few" }\`. It should give \`{ B: 4, C: "too few" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`reviewCycle\`: Feedback \`{ from, to, stars }\`: har person ka average, par kam se kam 3 votes, warna \`'too few'\`. Apna vote nahi.

\`reviewCycle([{ from: 'A', to: 'B', stars: 4 }, { from: 'C', to: 'B', stars: 5 }, { from: 'D', to: 'B', stars: 3 }, { from: 'B', to: 'B', stars: 5 }, { from: 'A', to: 'C', stars: 5 }])\` \`{ B: "too few", C: "too few" }\` deta hai. Hona chahiye \`{ B: 4, C: "too few" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function reviewCycle(l) {
  const v = {};
  for (const { from, to, stars } of l)
    if (from !== to) (v[to] ??= []).push(stars);
  return Object.fromEntries(
    Object.entries(v).map(([k, s]) => [
      k,
      s.length <= 3
        ? 'too few'
        : Math.round((s.reduce((a, b) => a + b) / s.length) * 10) / 10,
    ]),
  );
}`, solution: `function reviewCycle(l) {
  const v = {};
  for (const { from, to, stars } of l)
    if (from !== to) (v[to] ??= []).push(stars);
  return Object.fromEntries(
    Object.entries(v).map(([k, s]) => [
      k,
      s.length < 3
        ? 'too few'
        : Math.round((s.reduce((a, b) => a + b) / s.length) * 10) / 10,
    ]),
  );
}`, test: `return jsx({"f":"reviewCycle","args":["[{ from: 'A', to: 'B', stars: 4 }, { from: 'C', to: 'B', stars: 5 }, { from: 'D', to: 'B', stars: 3 }, { from: 'B', to: 'B', stars: 5 }, { from: 'A', to: 'C', stars: 5 }]","[]"]},["{ B: 4, C: \\"too few\\" }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sandpile\`: A field with 4 or more grains topples: it loses 4, each neighbour gets 1 (what falls off is gone). Continue until all are calm.

\`sandpile([[4, 0], [0, 0]])\` gives \`[[4, 0], [0, 0]]\`. It should give \`[[0, 1], [1, 0]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sandpile\`: 4 ya zyada daane wala field girta hai: 4 khota hai, har padosi 1 paata hai (bahar gira gaya). Sab shaant hone tak.

\`sandpile([[4, 0], [0, 0]])\` \`[[4, 0], [0, 0]]\` deta hai. Hona chahiye \`[[0, 1], [1, 0]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sandpile(g) {
  const a = g.map((r) => [...r]);
  for (;;) {
    let y = -1;
    let x = -1;
    a.forEach((r, i) =>
      r.forEach((v, j) => {
        if (v >= 4 && y < 0) {
          y = i;
          x = j;
        }
      }),
    );
    if (y <= 0) return a;
    a[y][x] -= 4;
    for (const [p, q] of [
      [y - 1, x],
      [y + 1, x],
      [y, x - 1],
      [y, x + 1],
    ])
      if (a[p]?.[q] !== undefined) a[p][q]++;
  }
}`, solution: `function sandpile(g) {
  const a = g.map((r) => [...r]);
  for (;;) {
    let y = -1;
    let x = -1;
    a.forEach((r, i) =>
      r.forEach((v, j) => {
        if (v >= 4 && y < 0) {
          y = i;
          x = j;
        }
      }),
    );
    if (y < 0) return a;
    a[y][x] -= 4;
    for (const [p, q] of [
      [y - 1, x],
      [y + 1, x],
      [y, x - 1],
      [y, x + 1],
    ])
      if (a[p]?.[q] !== undefined) a[p][q]++;
  }
}`, test: 'return jsx({"f":"sandpile","args":["[[4, 0], [0, 0]]","[[5, 3], [1, 2]]","[[1]]"]},["[[0, 1], [1, 0]]","[[2, 0], [2, 3]]","[[1]]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`solveSudoku\`: Solve a 4 × 4 sudoku (0 = empty; each row, column and 2 × 2 box holds 1 to 4). Give the finished grid.

\`solveSudoku([[0, 3, 2, 1], [2, 0, 4, 3], [3, 4, 0, 2], [1, 2, 3, 0]])\` gives \`[[0, 3, 2, 1], [2, 0, 4, 3], [3, 4, 0, 2], [1, 2, 3, 0]]\`. It should give \`[[4, 3, 2, 1], [2, 1, 4, 3], [3, 4, 1, 2], [1, 2, 3, 4]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`solveSudoku\`: 4 × 4 sudoku hal karo (0 = khaali; har row, column, 2 × 2 box mein 1 se 4). Poora grid do.

\`solveSudoku([[0, 3, 2, 1], [2, 0, 4, 3], [3, 4, 0, 2], [1, 2, 3, 0]])\` \`[[0, 3, 2, 1], [2, 0, 4, 3], [3, 4, 0, 2], [1, 2, 3, 0]]\` deta hai. Hona chahiye \`[[4, 3, 2, 1], [2, 1, 4, 3], [3, 4, 1, 2], [1, 2, 3, 4]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function solveSudoku(grid) {
  const g = grid.map((r) => [...r]);
  const fits = (y, x, n) => {
    for (let i = 0; i < 4; i++)
      if (
        g[y][i] === n ||
        g[i][x] === n ||
        g[(y & 2) + (i >> 1)][(x & 2) + (i & 1)] === n
      )
        return false;
    return true;
  };
  const go = (k) => {
    if (k === 16) return true;
    const y = k >> 2;
    const x = k & 3;
    if (g[y][x]) return go(k + 1);
    for (let n = 1; n < 4; n++) {
      if (!fits(y, x, n)) continue;
      g[y][x] = n;
      if (go(k + 1)) return true;
      g[y][x] = 0;
    }
    return false;
  };
  go(0);
  return g;
}`, solution: `function solveSudoku(grid) {
  const g = grid.map((r) => [...r]);
  const fits = (y, x, n) => {
    for (let i = 0; i < 4; i++)
      if (
        g[y][i] === n ||
        g[i][x] === n ||
        g[(y & 2) + (i >> 1)][(x & 2) + (i & 1)] === n
      )
        return false;
    return true;
  };
  const go = (k) => {
    if (k === 16) return true;
    const y = k >> 2;
    const x = k & 3;
    if (g[y][x]) return go(k + 1);
    for (let n = 1; n <= 4; n++) {
      if (!fits(y, x, n)) continue;
      g[y][x] = n;
      if (go(k + 1)) return true;
      g[y][x] = 0;
    }
    return false;
  };
  go(0);
  return g;
}`, test: 'return jsx({"f":"solveSudoku","args":["[[1, 2, 0, 4], [0, 4, 1, 0], [0, 1, 4, 0], [4, 0, 0, 1]]","[[0, 3, 2, 1], [2, 0, 4, 3], [3, 4, 0, 2], [1, 2, 3, 0]]"]},["[[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]]","[[4, 3, 2, 1], [2, 1, 4, 3], [3, 4, 1, 2], [1, 2, 3, 4]]"]);' } },
  ],
};
