export default {
  id: 'js-date-practice',
  title: { en: 'Practice: dates', hi: 'Practice: dates' },
  blocks: [
    { en: `Dates come in every program. All tasks work with texts in the form \`'2026-01-15'\`, so that the time zone cannot disturb.`, hi: `Dates har program mein. Saare tasks \`'2026-01-15'\` texts se, taaki time zone na bigaade.` },
    { exercise: { task: { en: `Write the function \`isPast\`. Is the date before \`today\`?

- \`isPast('2026-01-01', '2026-01-02')\` → \`true\`
- \`isPast('2026-01-02', '2026-01-02')\` → \`false\``, hi: `Function \`isPast\` likho. Kya date \`today\` se pehle hai?

- \`isPast('2026-01-01', '2026-01-02')\` → \`true\`
- \`isPast('2026-01-02', '2026-01-02')\` → \`false\`` }, starter: `function isPast(date, today) {
  
}`, solution: `function isPast(date, today) {
  return date < today;
}`, test: `return jsx({"f":"isPast","args":["'2026-01-01', '2026-01-02'","'2026-01-02', '2026-01-02'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`nextWeekday\`. The next date (after \`from\`) with this weekday, 0 = Sunday.

- \`nextWeekday('2026-01-15', 1)\` → \`"2026-01-19"\`
- \`nextWeekday('2026-01-12', 1)\` → \`"2026-01-19"\``, hi: `Function \`nextWeekday\` likho. \`from\` ke baad is weekday ki agli date, 0 = Sunday.

- \`nextWeekday('2026-01-15', 1)\` → \`"2026-01-19"\`
- \`nextWeekday('2026-01-12', 1)\` → \`"2026-01-19"\`` }, starter: `function nextWeekday(from, weekday) {
  
}`, solution: `function nextWeekday(from, weekday) {
  let t = Date.parse(from) + 86400000;
  while (new Date(t).getUTCDay() !== weekday) t += 86400000;
  return new Date(t).toISOString().slice(0, 10);
}`, test: `return jsx({"f":"nextWeekday","args":["'2026-01-15', 1","'2026-01-12', 1","'2026-01-15', 5"]},["\\"2026-01-19\\"","\\"2026-01-19\\"","\\"2026-01-16\\""]);` } },
    { exercise: { task: { en: 'Write the function `payDays`. The last working day (Mon–Fri) of every month of a year.', hi: 'Function `payDays` likho. Saal ke har month ka aakhri working day (Mon–Fri).' }, starter: `function payDays(year) {
  
}`, solution: `function payDays(year) {
  return Array.from({ length: 12 }, (_, m) => {
    let t = Date.UTC(year, m + 1, 0);
    while ([0, 6].includes(new Date(t).getUTCDay())) t -= 86400000;
    return new Date(t).toISOString().slice(0, 10);
  });
}`, test: 'return jsx({"f":"payDays","args":["2026","2027"]},["[\\"2026-01-30\\", \\"2026-02-27\\", \\"2026-03-31\\", \\"2026-04-30\\", \\"2026-05-29\\", \\"2026-06-30\\", \\"2026-07-31\\", \\"2026-08-31\\", \\"2026-09-30\\", \\"2026-10-30\\", \\"2026-11-30\\", \\"2026-12-31\\"]","[\\"2027-01-29\\", \\"2027-02-26\\", \\"2027-03-31\\", \\"2027-04-30\\", \\"2027-05-31\\", \\"2027-06-30\\", \\"2027-07-30\\", \\"2027-08-31\\", \\"2027-09-30\\", \\"2027-10-29\\", \\"2027-11-30\\", \\"2027-12-31\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`fridays13\`. All Fridays the 13th of a year.

- \`fridays13(2026)\` → \`["2026-02-13", "2026-03-13", "2026-11-13"]\`
- \`fridays13(2025)\` → \`["2025-06-13"]\``, hi: `Function \`fridays13\` likho. Saal ke saare Friday 13 tareekh.

- \`fridays13(2026)\` → \`["2026-02-13", "2026-03-13", "2026-11-13"]\`
- \`fridays13(2025)\` → \`["2025-06-13"]\`` }, starter: `function fridays13(year) {
  
}`, solution: `function fridays13(year) {
  return Array.from(
    { length: 12 },
    (_, m) => new Date(Date.UTC(year, m, 13)),
  )
    .filter((d) => d.getUTCDay() === 5)
    .map((d) => d.toISOString().slice(0, 10));
}`, test: 'return jsx({"f":"fridays13","args":["2026","2025"]},["[\\"2026-02-13\\", \\"2026-03-13\\", \\"2026-11-13\\"]","[\\"2025-06-13\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`nightsAndPrice\`. Hotel: nights from \`arrive\` to \`leave\`; nights before Saturday and Sunday (Fri, Sat) cost 1.5 times \`price\`. \`{ nights, total }\`

- \`nightsAndPrice('2026-01-15', '2026-01-18', 1000)\` → \`{ nights: 3, total: 4000 }\`
- \`nightsAndPrice('2026-01-12', '2026-01-13', 500)\` → \`{ nights: 1, total: 500 }\``, hi: `Function \`nightsAndPrice\` likho. Hotel: \`arrive\` se \`leave\` tak raatein; Friday aur Saturday ki raat 1.5 guna \`price\`. \`{ nights, total }\`

- \`nightsAndPrice('2026-01-15', '2026-01-18', 1000)\` → \`{ nights: 3, total: 4000 }\`
- \`nightsAndPrice('2026-01-12', '2026-01-13', 500)\` → \`{ nights: 1, total: 500 }\`` }, starter: `function nightsAndPrice(arrive, leave, price) {
  
}`, solution: `function nightsAndPrice(arrive, leave, price) {
  let nights = 0;
  let total = 0;
  for (let t = Date.parse(arrive); t < Date.parse(leave); t += 86400000) {
    nights++;
    total += price * ([5, 6].includes(new Date(t).getUTCDay()) ? 1.5 : 1);
  }
  return { nights, total };
}`, test: `return jsx({"f":"nightsAndPrice","args":["'2026-01-15', '2026-01-18', 1000","'2026-01-12', '2026-01-13', 500"]},["{ nights: 3, total: 4000 }","{ nights: 1, total: 500 }"]);` } },
    { exercise: { task: { en: `Write the function \`overlapDays\`. How many days do two holidays \`[from, to]\` (both included) have in common?

- \`overlapDays(['2026-01-01', '2026-01-10'], ['2026-01-08', '2026-01-20'])\` → \`3\`
- \`overlapDays(['2026-01-01', '2026-01-02'], ['2026-02-01', '2026-02-02'])\` → \`0\``, hi: `Function \`overlapDays\` likho. Do chhuttiyon \`[from, to]\` (dono shaamil) mein kitne din common?

- \`overlapDays(['2026-01-01', '2026-01-10'], ['2026-01-08', '2026-01-20'])\` → \`3\`
- \`overlapDays(['2026-01-01', '2026-01-02'], ['2026-02-01', '2026-02-02'])\` → \`0\`` }, starter: `function overlapDays(a, b) {
  
}`, solution: `function overlapDays(a, b) {
  const from = a[0] > b[0] ? a[0] : b[0];
  const to = a[1] < b[1] ? a[1] : b[1];
  return Math.max(
    0,
    Math.round((Date.parse(to) - Date.parse(from)) / 86400000) + 1,
  );
}`, test: `return jsx({"f":"overlapDays","args":["['2026-01-01', '2026-01-10'], ['2026-01-08', '2026-01-20']","['2026-01-01', '2026-01-02'], ['2026-02-01', '2026-02-02']"]},["3","0"]);` } },
    { exercise: { task: { en: `Write the function \`streak\`. A learner's days (any order, doubles possible): how many days in a row up to \`today\`?

- \`streak(['2026-01-13', '2026-01-15', '2026-01-14', '2026-01-10'], '2026-01-15')\` → \`3\`
- \`streak(['2026-01-01'], '2026-01-15')\` → \`0\``, hi: `Function \`streak\` likho. Learner ke din (koi bhi order, doubles ho sakte hain): \`today\` tak lagataar kitne din?

- \`streak(['2026-01-13', '2026-01-15', '2026-01-14', '2026-01-10'], '2026-01-15')\` → \`3\`
- \`streak(['2026-01-01'], '2026-01-15')\` → \`0\`` }, starter: `function streak(days, today) {
  
}`, solution: `function streak(days, today) {
  const set = new Set(days);
  let n = 0;
  let t = Date.parse(today);
  while (set.has(new Date(t).toISOString().slice(0, 10))) {
    n++;
    t -= 86400000;
  }
  return n;
}`, test: `return jsx({"f":"streak","args":["['2026-01-13', '2026-01-15', '2026-01-14', '2026-01-10'], '2026-01-15'","['2026-01-01'], '2026-01-15'","[], '2026-01-15'"]},["3","0","0"]);` } },
    { exercise: { task: { en: `Write the function \`openNow\`. Opening hours \`{ 1: ['09:00', '17:00'] … }\` (1 = Monday). Is it open on \`weekday\` at \`time\`?

- \`openNow({ 1: ['09:00', '17:00'] }, 1, '09:00')\` → \`true\`
- \`openNow({ 1: ['09:00', '17:00'] }, 1, '17:00')\` → \`false\``, hi: `Function \`openNow\` likho. Khulne ka samay \`{ 1: ['09:00', '17:00'] … }\` (1 = Monday). \`weekday\` ko \`time\` par khula hai?

- \`openNow({ 1: ['09:00', '17:00'] }, 1, '09:00')\` → \`true\`
- \`openNow({ 1: ['09:00', '17:00'] }, 1, '17:00')\` → \`false\`` }, starter: `function openNow(hours, weekday, time) {
  
}`, solution: `function openNow(hours, weekday, time) {
  const h = hours[weekday];
  return !!h && time >= h[0] && time < h[1];
}`, test: `return jsx({"f":"openNow","args":["{ 1: ['09:00', '17:00'] }, 1, '09:00'","{ 1: ['09:00', '17:00'] }, 1, '17:00'","{}, 0, '10:00'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`subscriptionEnd\`. Start date and months; with 29–31 it ends at the last day if the month is shorter.

- \`subscriptionEnd('2026-01-31', 1)\` → \`"2026-02-28"\`
- \`subscriptionEnd('2026-01-15', 12)\` → \`"2027-01-15"\``, hi: `Function \`subscriptionEnd\` likho. Start date aur months; month chhota ho toh aakhri din.

- \`subscriptionEnd('2026-01-31', 1)\` → \`"2026-02-28"\`
- \`subscriptionEnd('2026-01-15', 12)\` → \`"2027-01-15"\`` }, starter: `function subscriptionEnd(start, months) {
  
}`, solution: `function subscriptionEnd(start, months) {
  const [y, m, d] = start.split('-').map(Number);
  const last = new Date(Date.UTC(y, m - 1 + months + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + months, Math.min(d, last)))
    .toISOString()
    .slice(0, 10);
}`, test: `return jsx({"f":"subscriptionEnd","args":["'2026-01-31', 1","'2026-01-15', 12","'2025-12-31', 2"]},["\\"2026-02-28\\"","\\"2027-01-15\\"","\\"2026-02-28\\""]);` } },
    { exercise: { task: { en: `Write the function \`calendarText\`. A month as text lines: the head \`'Mo Tu We Th Fr Sa Su'\`, then the weeks, each number 2 signs wide.`, hi: `Function \`calendarText\` likho. Month text lines mein: head \`'Mo Tu We Th Fr Sa Su'\`, phir hafte, har number 2 signs chauda.` }, starter: `function calendarText(year, month) {
  
}`, solution: `function calendarText(year, month) {
  const first =
    (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const n = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = [
    ...new Array(first).fill('  '),
    ...Array.from({ length: n }, (_, i) => String(i + 1).padStart(2)),
  ];
  const lines = ['Mo Tu We Th Fr Sa Su'];
  for (let i = 0; i < cells.length; i += 7)
    lines.push(cells.slice(i, i + 7).join(' '));
  return lines;
}`, test: 'return jsx({"f":"calendarText","args":["2026, 2","2026, 1"]},["[\\"Mo Tu We Th Fr Sa Su\\", \\"                   1\\", \\" 2  3  4  5  6  7  8\\", \\" 9 10 11 12 13 14 15\\", \\"16 17 18 19 20 21 22\\", \\"23 24 25 26 27 28\\"]","[\\"Mo Tu We Th Fr Sa Su\\", \\"          1  2  3  4\\", \\" 5  6  7  8  9 10 11\\", \\"12 13 14 15 16 17 18\\", \\"19 20 21 22 23 24 25\\", \\"26 27 28 29 30 31\\"]"]);' } },
  ],
};
