export default {
  id: 'js-pr-time',
  title: { en: 'Time and calendar', hi: 'Time aur calendar' },
  blocks: [
    { exercise: { task: { en: `Write the function \`toMinutes12\`. \`'2:05 PM'\` → minutes since midnight.

- \`toMinutes12('2:05 PM')\` → \`845\`
- \`toMinutes12('12:00 AM')\` → \`0\``, hi: `Function \`toMinutes12\` likho. \`'2:05 PM'\` → midnight se minutes.

- \`toMinutes12('2:05 PM')\` → \`845\`
- \`toMinutes12('12:00 AM')\` → \`0\`` }, starter: `function toMinutes12(text) {
  
}`, solution: `function toMinutes12(text) {
  const [, h, m, half] = text.match(/(\\d+):(\\d+) (AM|PM)/);
  return ((Number(h) % 12) + (half === 'PM' ? 12 : 0)) * 60 + Number(m);
}`, test: `return jsx({"f":"toMinutes12","args":["'2:05 PM'","'12:00 AM'","'12:30 PM'"]},["845","0","750"]);` } },
    { exercise: { task: { en: `Write the function \`to12Hour\`. \`'14:05'\` → \`'2:05 PM'\`.

- \`to12Hour('14:05')\` → \`"2:05 PM"\`
- \`to12Hour('00:30')\` → \`"12:30 AM"\``, hi: `Function \`to12Hour\` likho. \`'14:05'\` → \`'2:05 PM'\`.

- \`to12Hour('14:05')\` → \`"2:05 PM"\`
- \`to12Hour('00:30')\` → \`"12:30 AM"\`` }, starter: `function to12Hour(text) {
  
}`, solution: `function to12Hour(text) {
  const [h, m] = text.split(':');
  return \`\${Number(h) % 12 || 12}:\${m} \${Number(h) < 12 ? 'AM' : 'PM'}\`;
}`, test: `return jsx({"f":"to12Hour","args":["'14:05'","'00:30'","'12:00'"]},["\\"2:05 PM\\"","\\"12:30 AM\\"","\\"12:00 PM\\""]);` } },
    { exercise: { task: { en: `Write the function \`addMinutes\`. Time \`'23:50'\` plus minutes (also negative), round the clock.

- \`addMinutes('23:50', 20)\` → \`"00:10"\`
- \`addMinutes('00:10', -20)\` → \`"23:50"\``, hi: `Function \`addMinutes\` likho. Time \`'23:50'\` plus minutes (negative bhi), ghadi ke gol.

- \`addMinutes('23:50', 20)\` → \`"00:10"\`
- \`addMinutes('00:10', -20)\` → \`"23:50"\`` }, starter: `function addMinutes(time, n) {
  
}`, solution: `function addMinutes(time, n) {
  const [h, m] = time.split(':').map(Number);
  const t = (((h * 60 + m + n) % 1440) + 1440) % 1440;
  return \`\${String(Math.floor(t / 60)).padStart(2, '0')}:\${String(t % 60).padStart(2, '0')}\`;
}`, test: `return jsx({"f":"addMinutes","args":["'23:50', 20","'00:10', -20","'10:00', 0"]},["\\"00:10\\"","\\"23:50\\"","\\"10:00\\""]);` } },
    { exercise: { task: { en: `Write the function \`shiftLength\`. Hours of a shift \`'22:00'\` to \`'06:30'\` (over midnight if the end is smaller).

- \`shiftLength('22:00', '06:30')\` → \`8.5\`
- \`shiftLength('09:00', '17:45')\` → \`8.75\``, hi: `Function \`shiftLength\` likho. Shift ke ghante \`'22:00'\` se \`'06:30'\` (ant chhota ho toh midnight paar).

- \`shiftLength('22:00', '06:30')\` → \`8.5\`
- \`shiftLength('09:00', '17:45')\` → \`8.75\`` }, starter: `function shiftLength(a, b) {
  
}`, solution: `function shiftLength(a, b) {
  const min = (t) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  return ((min(b) - min(a) + 1440) % 1440) / 60;
}`, test: `return jsx({"f":"shiftLength","args":["'22:00', '06:30'","'09:00', '17:45'","'08:00', '08:00'"]},["8.5","8.75","0"]);` } },
    { exercise: { task: { en: `Write the function \`sumDurations\`. Add texts such as \`'1:45'\` (hours:minutes): the total in the same form.

- \`sumDurations(['1:45', '0:30', '10:00'])\` → \`"12:15"\`
- \`sumDurations([])\` → \`"0:00"\``, hi: `Function \`sumDurations\` likho. \`'1:45'\` (ghante:minutes) jaise texts jodo: total usi form mein.

- \`sumDurations(['1:45', '0:30', '10:00'])\` → \`"12:15"\`
- \`sumDurations([])\` → \`"0:00"\`` }, starter: `function sumDurations(list) {
  
}`, solution: `function sumDurations(list) {
  const all = list.reduce((s, t) => {
    const [h, m] = t.split(':').map(Number);
    return s + h * 60 + m;
  }, 0);
  return \`\${Math.floor(all / 60)}:\${String(all % 60).padStart(2, '0')}\`;
}`, test: `return jsx({"f":"sumDurations","args":["['1:45', '0:30', '10:00']","[]","['0:05']"]},["\\"12:15\\"","\\"0:00\\"","\\"0:05\\""]);` } },
    { exercise: { task: { en: `Write the function \`trackLength\`. Seconds of a song: 225 → \`'3:45'\`, from an hour on \`'1:02:05'\`.

- \`trackLength(225)\` → \`"3:45"\`
- \`trackLength(3725)\` → \`"1:02:05"\``, hi: `Function \`trackLength\` likho. Gaane ke seconds: 225 → \`'3:45'\`, ghante se upar \`'1:02:05'\`.

- \`trackLength(225)\` → \`"3:45"\`
- \`trackLength(3725)\` → \`"1:02:05"\`` }, starter: `function trackLength(s) {
  
}`, solution: `function trackLength(s) {
  const p = (n) => String(n).padStart(2, '0');
  const h = Math.floor(s / 3600);
  const m = Math.floor(s / 60) % 60;
  return h ? \`\${h}:\${p(m)}:\${p(s % 60)}\` : \`\${m}:\${p(s % 60)}\`;
}`, test: 'return jsx({"f":"trackLength","args":["225","3725","9"]},["\\"3:45\\"","\\"1:02:05\\"","\\"0:09\\""]);' } },
    { exercise: { task: { en: `Write the function \`nextBus\`. Buses leave at the sorted times; the next one from \`now\` on, otherwise the first of the next day with \`' tomorrow'\`.

- \`nextBus(['08:10', '09:10', '18:00'], '08:30')\` → \`"09:10"\`
- \`nextBus(['08:10'], '08:10')\` → \`"08:10"\``, hi: `Function \`nextBus\` likho. Buses sorted times par; \`now\` se agli, warna agle din ki pehli \`' tomorrow'\` ke saath.

- \`nextBus(['08:10', '09:10', '18:00'], '08:30')\` → \`"09:10"\`
- \`nextBus(['08:10'], '08:10')\` → \`"08:10"\`` }, starter: `function nextBus(times, now) {
  
}`, solution: `function nextBus(times, now) {
  return times.find((t) => t >= now) ?? \`\${times[0]} tomorrow\`;
}`, test: `return jsx({"f":"nextBus","args":["['08:10', '09:10', '18:00'], '08:30'","['08:10'], '08:10'","['08:10', '09:00'], '21:00'"]},["\\"09:10\\"","\\"08:10\\"","\\"08:10 tomorrow\\""]);` } },
    { exercise: { task: { en: `Write the function \`freeSlots\`. Day from \`start\` to \`end\` (hours), sorted meetings \`[a, b]\`: the free sections.

- \`freeSlots(9, 17, [[10, 11], [13, 14]])\` → \`[[9, 10], [11, 13], [14, 17]]\`
- \`freeSlots(9, 12, [])\` → \`[[9, 12]]\``, hi: `Function \`freeSlots\` likho. Din \`start\` se \`end\` (ghante), sorted meetings \`[a, b]\`: khaali hisse.

- \`freeSlots(9, 17, [[10, 11], [13, 14]])\` → \`[[9, 10], [11, 13], [14, 17]]\`
- \`freeSlots(9, 12, [])\` → \`[[9, 12]]\`` }, starter: `function freeSlots(start, end, meetings) {
  
}`, solution: `function freeSlots(start, end, meetings) {
  const out = [];
  let at = start;
  for (const [a, b] of meetings) {
    if (a > at) out.push([at, a]);
    at = Math.max(at, b);
  }
  if (at < end) out.push([at, end]);
  return out;
}`, test: 'return jsx({"f":"freeSlots","args":["9, 17, [[10, 11], [13, 14]]","9, 12, []","9, 12, [[9, 12]]"]},["[[9, 10], [11, 13], [14, 17]]","[[9, 12]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`clash\`. Do two appointments \`['10:00', '11:00']\` overlap? Touching is allowed.

- \`clash(['10:00', '11:00'], ['10:30', '12:00'])\` → \`true\`
- \`clash(['10:00', '11:00'], ['11:00', '12:00'])\` → \`false\``, hi: `Function \`clash\` likho. Kya do appointments \`['10:00', '11:00']\` takraate hain? Chhoona theek.

- \`clash(['10:00', '11:00'], ['10:30', '12:00'])\` → \`true\`
- \`clash(['10:00', '11:00'], ['11:00', '12:00'])\` → \`false\`` }, starter: `function clash([a, b], [c, d]) {
  
}`, solution: `function clash([a, b], [c, d]) {
  return a < d && c < b;
}`, test: `return jsx({"f":"clash","args":["['10:00', '11:00'], ['10:30', '12:00']","['10:00', '11:00'], ['11:00', '12:00']","['09:00', '18:00'], ['10:00', '11:00']"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`weekDates\`. All seven dates (ISO) of the week of this day, from Monday.

- \`weekDates('2026-01-01')\` → \`["2025-12-29", "2025-12-30", "2025-12-31", "2026-01-01", "2026-01-02", "2026-01-03", "2026-01-04"]\`
- \`weekDates('2026-03-02')\` → \`["2026-03-02", "2026-03-03", "2026-03-04", "2026-03-05", "2026-03-06", "2026-03-07", "2026-03-08"]\``, hi: `Function \`weekDates\` likho. Is din ke hafte ki saaton dates (ISO), Monday se.

- \`weekDates('2026-01-01')\` → \`["2025-12-29", "2025-12-30", "2025-12-31", "2026-01-01", "2026-01-02", "2026-01-03", "2026-01-04"]\`
- \`weekDates('2026-03-02')\` → \`["2026-03-02", "2026-03-03", "2026-03-04", "2026-03-05", "2026-03-06", "2026-03-07", "2026-03-08"]\`` }, starter: `function weekDates(iso) {
  
}`, solution: `function weekDates(iso) {
  const d = new Date(\`\${iso}T00:00Z\`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) =>
    new Date(+d + i * 864e5).toISOString().slice(0, 10),
  );
}`, test: `return jsx({"f":"weekDates","args":["'2026-01-01'","'2026-03-02'","'2026-03-01'"]},["[\\"2025-12-29\\", \\"2025-12-30\\", \\"2025-12-31\\", \\"2026-01-01\\", \\"2026-01-02\\", \\"2026-01-03\\", \\"2026-01-04\\"]","[\\"2026-03-02\\", \\"2026-03-03\\", \\"2026-03-04\\", \\"2026-03-05\\", \\"2026-03-06\\", \\"2026-03-07\\", \\"2026-03-08\\"]","[\\"2026-02-23\\", \\"2026-02-24\\", \\"2026-02-25\\", \\"2026-02-26\\", \\"2026-02-27\\", \\"2026-02-28\\", \\"2026-03-01\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`quarterOf\`. Quarter \`'Q1 2026'\` of an ISO date.

- \`quarterOf('2026-02-10')\` → \`"Q1 2026"\`
- \`quarterOf('2025-12-31')\` → \`"Q4 2025"\``, hi: `Function \`quarterOf\` likho. ISO date ka quarter \`'Q1 2026'\`.

- \`quarterOf('2026-02-10')\` → \`"Q1 2026"\`
- \`quarterOf('2025-12-31')\` → \`"Q4 2025"\`` }, starter: `function quarterOf(iso) {
  
}`, solution: `function quarterOf(iso) {
  return \`Q\${Math.ceil(Number(iso.slice(5, 7)) / 3)} \${iso.slice(0, 4)}\`;
}`, test: `return jsx({"f":"quarterOf","args":["'2026-02-10'","'2025-12-31'","'2026-07-01'"]},["\\"Q1 2026\\"","\\"Q4 2025\\"","\\"Q3 2026\\""]);` } },
    { exercise: { task: { en: `Write the function \`financialYear\`. The Indian financial year begins in April: \`'2026-02-10'\` → \`'2025-26'\`.

- \`financialYear('2026-02-10')\` → \`"2025-26"\`
- \`financialYear('2026-04-01')\` → \`"2026-27"\``, hi: `Function \`financialYear\` likho. Indian financial year April se: \`'2026-02-10'\` → \`'2025-26'\`.

- \`financialYear('2026-02-10')\` → \`"2025-26"\`
- \`financialYear('2026-04-01')\` → \`"2026-27"\`` }, starter: `function financialYear(iso) {
  
}`, solution: `function financialYear(iso) {
  const y = Number(iso.slice(0, 4)) - (iso.slice(5, 7) < '04' ? 1 : 0);
  return \`\${y}-\${String((y + 1) % 100).padStart(2, '0')}\`;
}`, test: `return jsx({"f":"financialYear","args":["'2026-02-10'","'2026-04-01'","'1999-12-01'"]},["\\"2025-26\\"","\\"2026-27\\"","\\"1999-00\\""]);` } },
    { exercise: { task: { en: `Write the function \`addMonths\`. Add months to an ISO date; if the day does not exist, take the last day of the month.

- \`addMonths('2026-01-31', 1)\` → \`"2026-02-28"\`
- \`addMonths('2026-01-15', 12)\` → \`"2027-01-15"\``, hi: `Function \`addMonths\` likho. ISO date mein mahine jodo; din na ho toh mahine ka aakhri din.

- \`addMonths('2026-01-31', 1)\` → \`"2026-02-28"\`
- \`addMonths('2026-01-15', 12)\` → \`"2027-01-15"\`` }, starter: `function addMonths(iso, n) {
  
}`, solution: `function addMonths(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  const last = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(d, last)))
    .toISOString()
    .slice(0, 10);
}`, test: `return jsx({"f":"addMonths","args":["'2026-01-31', 1","'2026-01-15', 12","'2024-01-31', 1"]},["\\"2026-02-28\\"","\\"2027-01-15\\"","\\"2024-02-29\\""]);` } },
    { exercise: { task: { en: `Write the function \`sundaysIn\`. How many Sundays has a month (1 to 12)?

- \`sundaysIn(2026, 3)\` → \`5\`
- \`sundaysIn(2026, 2)\` → \`4\``, hi: `Function \`sundaysIn\` likho. Mahine (1 se 12) mein kitne Sunday?

- \`sundaysIn(2026, 3)\` → \`5\`
- \`sundaysIn(2026, 2)\` → \`4\`` }, starter: `function sundaysIn(year, month) {
  
}`, solution: `function sundaysIn(year, month) {
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  let n = 0;
  for (let d = 1; d <= days; d++)
    if (new Date(Date.UTC(year, month - 1, d)).getUTCDay() === 0) n++;
  return n;
}`, test: 'return jsx({"f":"sundaysIn","args":["2026, 3","2026, 2","2024, 9"]},["5","4","5"]);' } },
    { exercise: { task: { en: `Write the function \`secondSaturday\`. The ISO date of the second Saturday of a month (banks are closed).

- \`secondSaturday(2026, 1)\` → \`"2026-01-10"\`
- \`secondSaturday(2026, 8)\` → \`"2026-08-08"\``, hi: `Function \`secondSaturday\` likho. Mahine ke doosre Saturday ki ISO date (banks band).

- \`secondSaturday(2026, 1)\` → \`"2026-01-10"\`
- \`secondSaturday(2026, 8)\` → \`"2026-08-08"\`` }, starter: `function secondSaturday(year, month) {
  
}`, solution: `function secondSaturday(year, month) {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const d = 1 + ((6 - first + 7) % 7) + 7;
  return \`\${year}-\${String(month).padStart(2, '0')}-\${String(d).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"secondSaturday","args":["2026, 1","2026, 8","2025, 2"]},["\\"2026-01-10\\"","\\"2026-08-08\\"","\\"2025-02-08\\""]);' } },
    { exercise: { task: { en: `Write the function \`dueDates\`. \`n\` dates, each \`days\` after the one before; a Sunday moves to Monday (the next one counts from the original date).

- \`dueDates('2026-03-01', 7, 2)\` → \`["2026-03-09", "2026-03-16"]\`
- \`dueDates('2026-03-02', 30, 3)\` → \`["2026-04-01", "2026-05-01", "2026-06-01"]\``, hi: `Function \`dueDates\` likho. \`n\` dates, har ek pichhli ke \`days\` baad; Sunday ho toh Monday (agli asli date se ginti hai).

- \`dueDates('2026-03-01', 7, 2)\` → \`["2026-03-09", "2026-03-16"]\`
- \`dueDates('2026-03-02', 30, 3)\` → \`["2026-04-01", "2026-05-01", "2026-06-01"]\`` }, starter: `function dueDates(start, days, n) {
  
}`, solution: `function dueDates(start, days, n) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.parse(start) + (i + 1) * days * 864e5);
    if (d.getUTCDay() === 0) d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10);
  });
}`, test: `return jsx({"f":"dueDates","args":["'2026-03-01', 7, 2","'2026-03-02', 30, 3"]},["[\\"2026-03-09\\", \\"2026-03-16\\"]","[\\"2026-04-01\\", \\"2026-05-01\\", \\"2026-06-01\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`calendarRows\`. The rows of a month sheet from Monday: numbers, empty places \`''\`.`, hi: `Function \`calendarRows\` likho. Month sheet ki rows Monday se: numbers, khaali jagah \`''\`.` }, starter: `function calendarRows(year, month) {
  
}`, solution: `function calendarRows(year, month) {
  const lead = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = [
    ...Array(lead).fill(''),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push('');
  return Array.from({ length: cells.length / 7 }, (_, i) =>
    cells.slice(i * 7, i * 7 + 7),
  );
}`, test: 'return jsx({"f":"calendarRows","args":["2026, 2","2021, 2"]},["[[\\"\\", \\"\\", \\"\\", \\"\\", \\"\\", \\"\\", 1], [2, 3, 4, 5, 6, 7, 8], [9, 10, 11, 12, 13, 14, 15], [16, 17, 18, 19, 20, 21, 22], [23, 24, 25, 26, 27, 28, \\"\\"]]","[[1, 2, 3, 4, 5, 6, 7], [8, 9, 10, 11, 12, 13, 14], [15, 16, 17, 18, 19, 20, 21], [22, 23, 24, 25, 26, 27, 28]]"]);' } },
    { exercise: { task: { en: `Write the function \`niceRange\`. A date range for people: same month \`'3–7 Mar 2026'\`, same year \`'28 Feb – 3 Mar 2026'\`, otherwise both complete.

- \`niceRange('2026-03-03', '2026-03-07')\` → \`"3–7 Mar 2026"\`
- \`niceRange('2026-02-28', '2026-03-03')\` → \`"28 Feb – 3 Mar 2026"\``, hi: `Function \`niceRange\` likho. Logon ke liye date range: same month \`'3–7 Mar 2026'\`, same year \`'28 Feb – 3 Mar 2026'\`, warna dono poore.

- \`niceRange('2026-03-03', '2026-03-07')\` → \`"3–7 Mar 2026"\`
- \`niceRange('2026-02-28', '2026-03-03')\` → \`"28 Feb – 3 Mar 2026"\`` }, starter: `function niceRange(a, b) {
  
}`, solution: `function niceRange(a, b) {
  const M = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const p = (x) => {
    const [y, m, d] = x.split('-').map(Number);
    return { y, m: M[m - 1], d };
  };
  const [x, z] = [p(a), p(b)];
  const end = \`\${z.d} \${z.m} \${z.y}\`;
  if (x.y !== z.y) return \`\${x.d} \${x.m} \${x.y} – \${end}\`;
  return x.m === z.m ? \`\${x.d}–\${end}\` : \`\${x.d} \${x.m} – \${end}\`;
}`, test: `return jsx({"f":"niceRange","args":["'2026-03-03', '2026-03-07'","'2026-02-28', '2026-03-03'","'2025-12-30', '2026-01-02'"]},["\\"3–7 Mar 2026\\"","\\"28 Feb – 3 Mar 2026\\"","\\"30 Dec 2025 – 2 Jan 2026\\""]);` } },
    { exercise: { task: { en: `Write the function \`habitGrid\`. From dates on which a habit was done: the last \`n\` days until \`today\` as \`'x'\` and \`'.'\`.

- \`habitGrid(['2026-03-01', '2026-03-03'], '2026-03-04', 5)\` → \`".x.x."\`
- \`habitGrid([], '2026-01-01', 3)\` → \`"..."\``, hi: `Function \`habitGrid\` likho. Aadat poori hone ki dates se: \`today\` tak aakhri \`n\` din \`'x'\` aur \`'.'\` mein.

- \`habitGrid(['2026-03-01', '2026-03-03'], '2026-03-04', 5)\` → \`".x.x."\`
- \`habitGrid([], '2026-01-01', 3)\` → \`"..."\`` }, starter: `function habitGrid(done, today, n) {
  
}`, solution: `function habitGrid(done, today, n) {
  const set = new Set(done);
  return Array.from({ length: n }, (_, i) =>
    set.has(
      new Date(Date.parse(today) - (n - 1 - i) * 864e5)
        .toISOString()
        .slice(0, 10),
    )
      ? 'x'
      : '.',
  ).join('');
}`, test: `return jsx({"f":"habitGrid","args":["['2026-03-01', '2026-03-03'], '2026-03-04', 5","[], '2026-01-01', 3"]},["\\".x.x.\\"","\\"...\\""]);` } },
  ],
};
