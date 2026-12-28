export default {
  id: 'js-rare-dates',
  title: { en: 'Date: the whole toolbox, UTC included', hi: 'Date: poora toolbox, UTC ke saath' },
  blocks: [
    { en: 'Every method of `Date` exists twice: for the place where the computer stands, and with `UTC` for the world time. Servers always calculate in UTC; only the display is local.', hi: '`Date` ka har method do baar hai: computer ki jagah ke liye, aur `UTC` ke saath world time ke liye. Servers hamesha UTC mein; sirf display local.' },
    { exercise: { task: { en: `Write the function \`utcParts\`. Hours, minutes, seconds, milliseconds of a moment in world time.

- \`utcParts('2026-03-05T04:05:06.007Z')\` → \`[4, 5, 6, 7]\`
- \`utcParts('2026-03-05T00:00:00+05:30')\` → \`[18, 30, 0, 0]\``, hi: `Function \`utcParts\` likho. Ek pal ke hours, minutes, seconds, milliseconds world time mein.

- \`utcParts('2026-03-05T04:05:06.007Z')\` → \`[4, 5, 6, 7]\`
- \`utcParts('2026-03-05T00:00:00+05:30')\` → \`[18, 30, 0, 0]\`` }, starter: `function utcParts(text) {
  
}`, solution: `function utcParts(text) {
  const d = new Date(text);
  return [
    d.getUTCHours(),
    d.getUTCMinutes(),
    d.getUTCSeconds(),
    d.getUTCMilliseconds(),
  ];
}`, test: `return jsx({"f":"utcParts","args":["'2026-03-05T04:05:06.007Z'","'2026-03-05T00:00:00+05:30'"]},["[4, 5, 6, 7]","[18, 30, 0, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`atUtcMidnight\`. The beginning of the same day in world time (\`setUTCHours(0, 0, 0, 0)\`), as ISO text.

- \`atUtcMidnight('2026-03-05T17:45:00Z')\` → \`"2026-03-05T00:00:00.000Z"\`
- \`atUtcMidnight('2026-01-01T03:00:00+05:30')\` → \`"2025-12-31T00:00:00.000Z"\``, hi: `Function \`atUtcMidnight\` likho. World time mein usi din ki shuruaat (\`setUTCHours(0, 0, 0, 0)\`), ISO text.

- \`atUtcMidnight('2026-03-05T17:45:00Z')\` → \`"2026-03-05T00:00:00.000Z"\`
- \`atUtcMidnight('2026-01-01T03:00:00+05:30')\` → \`"2025-12-31T00:00:00.000Z"\`` }, starter: `function atUtcMidnight(text) {
  
}`, solution: `function atUtcMidnight(text) {
  const d = new Date(text);
  d.setUTCHours(0, 0, 0, 0);
  return d.toISOString();
}`, test: `return jsx({"f":"atUtcMidnight","args":["'2026-03-05T17:45:00Z'","'2026-01-01T03:00:00+05:30'"]},["\\"2026-03-05T00:00:00.000Z\\"","\\"2025-12-31T00:00:00.000Z\\""]);` } },
    { exercise: { task: { en: `Write the function \`endOfUtcYear\`. The last millisecond of the year in UTC as ISO text: \`setUTCFullYear(year + 1, 0, 1)\`, midnight, minus 1 with \`setTime\`.

- \`endOfUtcYear(2026)\` → \`"2026-12-31T23:59:59.999Z"\`
- \`endOfUtcYear(1999)\` → \`"1999-12-31T23:59:59.999Z"\``, hi: `Function \`endOfUtcYear\` likho. UTC mein saal ka aakhri millisecond ISO text mein: \`setUTCFullYear(year + 1, 0, 1)\`, midnight, \`setTime\` se minus 1.

- \`endOfUtcYear(2026)\` → \`"2026-12-31T23:59:59.999Z"\`
- \`endOfUtcYear(1999)\` → \`"1999-12-31T23:59:59.999Z"\`` }, starter: `function endOfUtcYear(year) {
  
}`, solution: `function endOfUtcYear(year) {
  const d = new Date(0);
  d.setUTCFullYear(year + 1, 0, 1);
  d.setTime(d.getTime() - 1);
  return d.toISOString();
}`, test: 'return jsx({"f":"endOfUtcYear","args":["2026","1999"]},["\\"2026-12-31T23:59:59.999Z\\"","\\"1999-12-31T23:59:59.999Z\\""]);' } },
    { exercise: { task: { en: `Write the function \`mailDate\`. E-mails and servers write \`Thu, 05 Mar 2026 04:05:06 GMT\`: \`toUTCString()\`.

- \`mailDate('2026-03-05T04:05:06Z')\` → \`"Thu, 05 Mar 2026 04:05:06 GMT"\`
- \`mailDate('2000-12-31T23:59:59Z')\` → \`"Sun, 31 Dec 2000 23:59:59 GMT"\``, hi: `Function \`mailDate\` likho. E-mails aur servers likhte hain \`Thu, 05 Mar 2026 04:05:06 GMT\`: \`toUTCString()\`.

- \`mailDate('2026-03-05T04:05:06Z')\` → \`"Thu, 05 Mar 2026 04:05:06 GMT"\`
- \`mailDate('2000-12-31T23:59:59Z')\` → \`"Sun, 31 Dec 2000 23:59:59 GMT"\`` }, starter: `function mailDate(text) {
  
}`, solution: `function mailDate(text) {
  return new Date(text).toUTCString();
}`, test: `return jsx({"f":"mailDate","args":["'2026-03-05T04:05:06Z'","'2000-12-31T23:59:59Z'"]},["\\"Thu, 05 Mar 2026 04:05:06 GMT\\"","\\"Sun, 31 Dec 2000 23:59:59 GMT\\""]);` } },
    { exercise: { task: { en: `Write the function \`maxAge\`. A server header says until when a file is fresh (\`'Thu, 05 Mar 2026 04:05:06 GMT'\`). Seconds from \`now\` (ISO) until then, never below 0.

- \`maxAge('Thu, 05 Mar 2026 04:05:06 GMT', '2026-03-05T04:00:06Z')\` → \`300\`
- \`maxAge('Thu, 05 Mar 2026 04:05:06 GMT', '2026-03-06T00:00:00Z')\` → \`0\``, hi: `Function \`maxAge\` likho. Server header batata hai file kab tak taazi (\`'Thu, 05 Mar 2026 04:05:06 GMT'\`). \`now\` (ISO) se kitne seconds, 0 se kam nahi.

- \`maxAge('Thu, 05 Mar 2026 04:05:06 GMT', '2026-03-05T04:00:06Z')\` → \`300\`
- \`maxAge('Thu, 05 Mar 2026 04:05:06 GMT', '2026-03-06T00:00:00Z')\` → \`0\`` }, starter: `function maxAge(expires, now) {
  
}`, solution: `function maxAge(expires, now) {
  return Math.max(0, (Date.parse(expires) - Date.parse(now)) / 1000);
}`, test: `return jsx({"f":"maxAge","args":["'Thu, 05 Mar 2026 04:05:06 GMT', '2026-03-05T04:00:06Z'","'Thu, 05 Mar 2026 04:05:06 GMT', '2026-03-06T00:00:00Z'"]},["300","0"]);` } },
    { exercise: { task: { en: `Write the function \`roundToQuarter\`. Round a moment to the next quarter of an hour (up) in UTC: \`'10:07'\` → 10:15. ISO text.

- \`roundToQuarter('2026-03-05T10:07:00Z')\` → \`"2026-03-05T10:15:00.000Z"\`
- \`roundToQuarter('2026-03-05T10:15:00Z')\` → \`"2026-03-05T10:15:00.000Z"\``, hi: `Function \`roundToQuarter\` likho. Pal ko agle quarter ghante (upar) tak UTC mein round karo: \`'10:07'\` → 10:15. ISO text.

- \`roundToQuarter('2026-03-05T10:07:00Z')\` → \`"2026-03-05T10:15:00.000Z"\`
- \`roundToQuarter('2026-03-05T10:15:00Z')\` → \`"2026-03-05T10:15:00.000Z"\`` }, starter: `function roundToQuarter(text) {
  
}`, solution: `function roundToQuarter(text) {
  const q = 15 * 60 * 1000;
  return new Date(Math.ceil(Date.parse(text) / q) * q).toISOString();
}`, test: `return jsx({"f":"roundToQuarter","args":["'2026-03-05T10:07:00Z'","'2026-03-05T10:15:00Z'","'2026-03-05T23:50:01Z'"]},["\\"2026-03-05T10:15:00.000Z\\"","\\"2026-03-05T10:15:00.000Z\\"","\\"2026-03-06T00:00:00.000Z\\""]);` } },
    { exercise: { task: { en: `Write the function \`shiftUtcMonths\`. Add \`n\` months in UTC; if the day does not exist (31 February) take the last day of that month. Date text.

- \`shiftUtcMonths('2026-01-31', 1)\` → \`"2026-02-28"\`
- \`shiftUtcMonths('2026-03-15', -3)\` → \`"2025-12-15"\``, hi: `Function \`shiftUtcMonths\` likho. UTC mein \`n\` months jodo; din na ho (31 February) toh us month ka aakhri din. Date text.

- \`shiftUtcMonths('2026-01-31', 1)\` → \`"2026-02-28"\`
- \`shiftUtcMonths('2026-03-15', -3)\` → \`"2025-12-15"\`` }, starter: `function shiftUtcMonths(text, n) {
  
}`, solution: `function shiftUtcMonths(text, n) {
  const d = new Date(text);
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + n);
  const last = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0),
  ).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d.toISOString().slice(0, 10);
}`, test: `return jsx({"f":"shiftUtcMonths","args":["'2026-01-31', 1","'2026-03-15', -3","'2024-01-30', 1"]},["\\"2026-02-28\\"","\\"2025-12-15\\"","\\"2024-02-29\\""]);` } },
    { exercise: { task: { en: `Write the function \`oldYear\`. An old program shows the year with \`getYear()\`: 2026 → 126. Turn its output back into a real year.

- \`oldYear(126)\` → \`2026\`
- \`oldYear(99)\` → \`1999\``, hi: `Function \`oldYear\` likho. Purana program \`getYear()\` se saal dikhata hai: 2026 → 126. Uska output asli saal mein badlo.

- \`oldYear(126)\` → \`2026\`
- \`oldYear(99)\` → \`1999\`` }, starter: `function oldYear(y) {
  
}`, solution: `function oldYear(y) {
  return y + 1900;
}`, test: 'return jsx({"f":"oldYear","args":["126","99","0"]},["2026","1999","1900"]);' } },
    { exercise: { task: { en: `Write the function \`dateToNumber\`. What is behind a date? \`+date\` and \`date[Symbol.toPrimitive]('number')\` give milliseconds, \`('string')\` a text. Give the milliseconds of an ISO text and whether both ways agree.

- \`dateToNumber('1970-01-02T00:00:00Z')\` → \`[86400000, true]\`
- \`dateToNumber('2026-01-01T00:00:00Z')\` → \`[1767225600000, true]\``, hi: `Function \`dateToNumber\` likho. Date ke peeche kya? \`+date\` aur \`date[Symbol.toPrimitive]('number')\` milliseconds dete hain, \`('string')\` text. ISO text ke milliseconds do aur kya dono raaste same.

- \`dateToNumber('1970-01-02T00:00:00Z')\` → \`[86400000, true]\`
- \`dateToNumber('2026-01-01T00:00:00Z')\` → \`[1767225600000, true]\`` }, starter: `function dateToNumber(text) {
  
}`, solution: `function dateToNumber(text) {
  const d = new Date(text);
  return [+d, +d === d[Symbol.toPrimitive]('number')];
}`, test: `return jsx({"f":"dateToNumber","args":["'1970-01-02T00:00:00Z'","'2026-01-01T00:00:00Z'"]},["[86400000, true]","[1767225600000, true]"]);` } },
    { exercise: { task: { en: `Write the function \`isRealMoment\`. Give false for impossible texts (\`'2026-13-01'\`, \`'tea'\`): the time is then \`NaN\`.

- \`isRealMoment('2026-12-01')\` → \`true\`
- \`isRealMoment('2026-13-01')\` → \`false\``, hi: `Function \`isRealMoment\` likho. Impossible texts (\`'2026-13-01'\`, \`'tea'\`) par false: time tab \`NaN\`.

- \`isRealMoment('2026-12-01')\` → \`true\`
- \`isRealMoment('2026-13-01')\` → \`false\`` }, starter: `function isRealMoment(text) {
  
}`, solution: `function isRealMoment(text) {
  return !Number.isNaN(Date.parse(text));
}`, test: `return jsx({"f":"isRealMoment","args":["'2026-12-01'","'2026-13-01'","'tea'"]},["true","false","false"]);` } },
  ],
};
