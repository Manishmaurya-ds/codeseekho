export default {
  id: 'js-rare-temporal2',
  title: { en: 'Temporal: now, zones and tiny units', hi: 'Temporal: abhi, zones aur chhote units' },
  blocks: [
    { en: `\`Temporal.Now\` is the clock: \`plainDateISO()\` today, \`plainTimeISO()\` the time, \`plainDateTimeISO()\` both, \`zonedDateTimeISO()\` with the time zone, \`instant()\` the moment for the whole world, \`timeZoneId()\` where the computer thinks it is. Each of them takes a time zone: \`Temporal.Now.plainDateISO('Asia/Tokyo')\` is today in Tokyo.`, hi: `\`Temporal.Now\` ghadi hai: \`plainDateISO()\` aaj, \`plainTimeISO()\` time, \`plainDateTimeISO()\` dono, \`zonedDateTimeISO()\` time zone ke saath, \`instant()\` poori duniya ka pal, \`timeZoneId()\` computer khud ko kahan samajhta hai. Har ek time zone leta hai: \`Temporal.Now.plainDateISO('Asia/Tokyo')\` = Tokyo mein aaj.` },
    { title: { en: 'The clock in five ways', hi: 'Ghadi paanch tareekon se' }, code: `console.log(Temporal.Now.timeZoneId().length > 0);
console.log(Temporal.Now.plainDateISO('Asia/Kolkata').toString().length);
console.log(Temporal.Now.plainTimeISO() instanceof Temporal.PlainTime);
console.log(Temporal.Now.plainDateTimeISO('UTC').year >= 2026);
console.log(Temporal.Now.instant().epochMilliseconds > 0, Temporal.Now.zonedDateTimeISO('UTC').offset);` },
    { exercise: { task: { en: `Write the function \`isTodayIn\`. Is an ISO date today in the time zone? The present moment comes as text, so that it can be tested: \`Temporal.Instant.from(now).toZonedDateTimeISO(zone).toPlainDate().equals(date)\`.

- \`isTodayIn('2026-01-01T20:00:00Z', '2026-01-02', 'Asia/Kolkata')\` → \`true\`
- \`isTodayIn('2026-01-01T20:00:00Z', '2026-01-02', 'UTC')\` → \`false\``, hi: `Function \`isTodayIn\` likho. Kya ISO date us time zone mein aaj hai? Abhi ka pal text mein, taaki test ho sake: \`Temporal.Instant.from(now).toZonedDateTimeISO(zone).toPlainDate().equals(date)\`.

- \`isTodayIn('2026-01-01T20:00:00Z', '2026-01-02', 'Asia/Kolkata')\` → \`true\`
- \`isTodayIn('2026-01-01T20:00:00Z', '2026-01-02', 'UTC')\` → \`false\`` }, starter: `function isTodayIn(now, date, zone) {
  
}`, solution: `function isTodayIn(now, date, zone) {
  return Temporal.Instant.from(now)
    .toZonedDateTimeISO(zone)
    .toPlainDate()
    .equals(date);
}`, test: `return jsx({"f":"isTodayIn","args":["'2026-01-01T20:00:00Z', '2026-01-02', 'Asia/Kolkata'","'2026-01-01T20:00:00Z', '2026-01-02', 'UTC'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`daysAgo\`. Which date was \`n\` days before? (\`subtract\`)

- \`daysAgo('2026-03-01', 1)\` → \`"2026-02-28"\`
- \`daysAgo('2026-01-05', 10)\` → \`"2025-12-26"\``, hi: `Function \`daysAgo\` likho. \`n\` din pehle kaunsi date? (\`subtract\`)

- \`daysAgo('2026-03-01', 1)\` → \`"2026-02-28"\`
- \`daysAgo('2026-01-05', 10)\` → \`"2025-12-26"\`` }, starter: `function daysAgo(date, n) {
  
}`, solution: `function daysAgo(date, n) {
  return Temporal.PlainDate.from(date).subtract({ days: n }).toString();
}`, test: `return jsx({"f":"daysAgo","args":["'2026-03-01', 1","'2026-01-05', 10"]},["\\"2026-02-28\\"","\\"2025-12-26\\""]);` } },
    { exercise: { task: { en: `Write the function \`ageExact\`. \`[years, months, days]\` from the birthday to a day: \`day.since(birthday, { largestUnit: 'years' })\`.

- \`ageExact('2005-03-20', '2026-01-05')\` → \`[20, 9, 16]\`
- \`ageExact('2026-01-01', '2026-01-01')\` → \`[0, 0, 0]\``, hi: `Function \`ageExact\` likho. Birthday se us din tak \`[years, months, days]\`: \`day.since(birthday, { largestUnit: 'years' })\`.

- \`ageExact('2005-03-20', '2026-01-05')\` → \`[20, 9, 16]\`
- \`ageExact('2026-01-01', '2026-01-01')\` → \`[0, 0, 0]\`` }, starter: `function ageExact(birthday, day) {
  
}`, solution: `function ageExact(birthday, day) {
  const d = Temporal.PlainDate.from(day).since(birthday, {
    largestUnit: 'years',
  });
  return [d.years, d.months, d.days];
}`, test: `return jsx({"f":"ageExact","args":["'2005-03-20', '2026-01-05'","'2026-01-01', '2026-01-01'"]},["[20, 9, 16]","[0, 0, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`weeksAndDays\`. Pregnancy, projects: \`[weeks, days]\` between two dates (\`largestUnit: 'weeks'\`).

- \`weeksAndDays('2026-01-01', '2026-02-10')\` → \`[5, 5]\`
- \`weeksAndDays('2026-01-01', '2026-01-03')\` → \`[0, 2]\``, hi: `Function \`weeksAndDays\` likho. Pregnancy, projects: do dates ke beech \`[weeks, days]\` (\`largestUnit: 'weeks'\`).

- \`weeksAndDays('2026-01-01', '2026-02-10')\` → \`[5, 5]\`
- \`weeksAndDays('2026-01-01', '2026-01-03')\` → \`[0, 2]\`` }, starter: `function weeksAndDays(a, b) {
  
}`, solution: `function weeksAndDays(a, b) {
  const d = Temporal.PlainDate.from(a).until(b, { largestUnit: 'weeks' });
  return [d.weeks, d.days];
}`, test: `return jsx({"f":"weeksAndDays","args":["'2026-01-01', '2026-02-10'","'2026-01-01', '2026-01-03'"]},["[5, 5]","[0, 2]"]);` } },
    { exercise: { task: { en: `Write the function \`dayNumberOf\`. Which day of the year (\`dayOfYear\`), and how many are still to come (\`daysInYear\`)?

- \`dayNumberOf('2026-02-01')\` → \`[32, 333]\`
- \`dayNumberOf('2024-12-31')\` → \`[366, 0]\``, hi: `Function \`dayNumberOf\` likho. Saal ka kaunsa din (\`dayOfYear\`), aur kitne baaki (\`daysInYear\`)?

- \`dayNumberOf('2026-02-01')\` → \`[32, 333]\`
- \`dayNumberOf('2024-12-31')\` → \`[366, 0]\`` }, starter: `function dayNumberOf(date) {
  
}`, solution: `function dayNumberOf(date) {
  const d = Temporal.PlainDate.from(date);
  return [d.dayOfYear, d.daysInYear - d.dayOfYear];
}`, test: `return jsx({"f":"dayNumberOf","args":["'2026-02-01'","'2024-12-31'"]},["[32, 333]","[366, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`clockParts\`. Second and thousandths of a time: \`[second, millisecond]\`.

- \`clockParts('10:20:30.045')\` → \`[30, 45]\`
- \`clockParts('08:00')\` → \`[0, 0]\``, hi: `Function \`clockParts\` likho. Time ka second aur hazaarwa hissa: \`[second, millisecond]\`.

- \`clockParts('10:20:30.045')\` → \`[30, 45]\`
- \`clockParts('08:00')\` → \`[0, 0]\`` }, starter: `function clockParts(t) {
  
}`, solution: `function clockParts(t) {
  const { second, millisecond } = Temporal.PlainTime.from(t);
  return [second, millisecond];
}`, test: `return jsx({"f":"clockParts","args":["'10:20:30.045'","'08:00'"]},["[30, 45]","[0, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`calendarFacts\`. \`[calendarId, monthCode, daysInWeek]\` of a date in a calendar (Hebrew leap months have codes such as \`M05L\`).

- \`calendarFacts('2026-05-01', 'iso8601')\` → \`["iso8601", "M05", 7]\`
- \`calendarFacts('2024-02-20', 'hebrew')\` → \`["hebrew", "M05L", 7]\``, hi: `Function \`calendarFacts\` likho. Date ka \`[calendarId, monthCode, daysInWeek]\` ek calendar mein (Hebrew leap months ke code \`M05L\` jaise).

- \`calendarFacts('2026-05-01', 'iso8601')\` → \`["iso8601", "M05", 7]\`
- \`calendarFacts('2024-02-20', 'hebrew')\` → \`["hebrew", "M05L", 7]\`` }, starter: `function calendarFacts(date, calendar) {
  
}`, solution: `function calendarFacts(date, calendar) {
  const d = Temporal.PlainDate.from(date).withCalendar(calendar);
  return [d.calendarId, d.monthCode, d.daysInWeek];
}`, test: `return jsx({"f":"calendarFacts","args":["'2026-05-01', 'iso8601'","'2024-02-20', 'hebrew'"]},["[\\"iso8601\\", \\"M05\\", 7]","[\\"hebrew\\", \\"M05L\\", 7]"]);` } },
    { exercise: { task: { en: `Write the function \`zoneOffset\`. \`[offset, hours]\` of a zone at a moment: \`offset\` as text, hours from \`offsetNanoseconds\`.

- \`zoneOffset('2026-01-01T00:00:00Z', 'Asia/Kolkata')\` → \`["+05:30", 5.5]\`
- \`zoneOffset('2026-07-01T00:00:00Z', 'Europe/Berlin')\` → \`["+02:00", 2]\``, hi: `Function \`zoneOffset\` likho. Us pal zone ka \`[offset, hours]\`: \`offset\` text, hours \`offsetNanoseconds\` se.

- \`zoneOffset('2026-01-01T00:00:00Z', 'Asia/Kolkata')\` → \`["+05:30", 5.5]\`
- \`zoneOffset('2026-07-01T00:00:00Z', 'Europe/Berlin')\` → \`["+02:00", 2]\`` }, starter: `function zoneOffset(moment, zone) {
  
}`, solution: `function zoneOffset(moment, zone) {
  const z = Temporal.Instant.from(moment).toZonedDateTimeISO(zone);
  return [z.offset, z.offsetNanoseconds / 3.6e12];
}`, test: `return jsx({"f":"zoneOffset","args":["'2026-01-01T00:00:00Z', 'Asia/Kolkata'","'2026-07-01T00:00:00Z', 'Europe/Berlin'"]},["[\\"+05:30\\", 5.5]","[\\"+02:00\\", 2]"]);` } },
    { exercise: { task: { en: `Write the function \`morningIn\`. A \`ZonedDateTime\` of the day \`date\` at 09:30 in the zone (\`toZonedDateTime(zone).startOfDay()\`, then \`withPlainTime\`), as milliseconds (\`epochMilliseconds\`).

- \`morningIn('1970-01-01', 'UTC')\` → \`34200000\`
- \`morningIn('1970-01-02', 'Asia/Kolkata')\` → \`100800000\``, hi: `Function \`morningIn\` likho. Zone mein us din 09:30 ka \`ZonedDateTime\` (\`toZonedDateTime(zone).startOfDay()\`, phir \`withPlainTime\`), milliseconds mein (\`epochMilliseconds\`).

- \`morningIn('1970-01-01', 'UTC')\` → \`34200000\`
- \`morningIn('1970-01-02', 'Asia/Kolkata')\` → \`100800000\`` }, starter: `function morningIn(date, zone) {
  
}`, solution: `function morningIn(date, zone) {
  return Temporal.PlainDate.from(date)
    .toZonedDateTime(zone)
    .startOfDay()
    .withPlainTime('09:30').epochMilliseconds;
}`, test: `return jsx({"f":"morningIn","args":["'1970-01-01', 'UTC'","'1970-01-02', 'Asia/Kolkata'"]},["34200000","100800000"]);` } },
    { exercise: { task: { en: `Write the function \`nanoMoment\`. From nanoseconds (BigInt as text) to an ISO text: \`Temporal.Instant.fromEpochNanoseconds\`; and \`epochNanoseconds\` back as text.

- \`nanoMoment('1000000001')\` → \`["1970-01-01T00:00:01.000000001Z", "1000000001"]\`
- \`nanoMoment('0')\` → \`["1970-01-01T00:00:00Z", "0"]\``, hi: `Function \`nanoMoment\` likho. Nanoseconds (BigInt text) se ISO text: \`Temporal.Instant.fromEpochNanoseconds\`; aur \`epochNanoseconds\` wapas text.

- \`nanoMoment('1000000001')\` → \`["1970-01-01T00:00:01.000000001Z", "1000000001"]\`
- \`nanoMoment('0')\` → \`["1970-01-01T00:00:00Z", "0"]\`` }, starter: `function nanoMoment(text) {
  
}`, solution: `function nanoMoment(text) {
  const i = Temporal.Instant.fromEpochNanoseconds(BigInt(text));
  return [i.toString(), String(i.epochNanoseconds)];
}`, test: `return jsx({"f":"nanoMoment","args":["'1000000001'","'0'"]},["[\\"1970-01-01T00:00:01.000000001Z\\", \\"1000000001\\"]","[\\"1970-01-01T00:00:00Z\\", \\"0\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`cutDate\`. A date as month (\`toPlainYearMonth\`) and as yearly day (\`toPlainMonthDay\`): \`['2026-05', '05-01']\`.

- \`cutDate('2026-05-01')\` → \`["2026-05", "05-01"]\`
- \`cutDate('2024-02-29')\` → \`["2024-02", "02-29"]\``, hi: `Function \`cutDate\` likho. Date month ki tarah (\`toPlainYearMonth\`) aur har saal ke din ki tarah (\`toPlainMonthDay\`): \`['2026-05', '05-01']\`.

- \`cutDate('2026-05-01')\` → \`["2026-05", "05-01"]\`
- \`cutDate('2024-02-29')\` → \`["2024-02", "02-29"]\`` }, starter: `function cutDate(date) {
  
}`, solution: `function cutDate(date) {
  const d = Temporal.PlainDate.from(date);
  return [d.toPlainYearMonth().toString(), d.toPlainMonthDay().toString()];
}`, test: `return jsx({"f":"cutDate","args":["'2026-05-01'","'2024-02-29'"]},["[\\"2026-05\\", \\"05-01\\"]","[\\"2024-02\\", \\"02-29\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`stopwatchParts\`. A duration in milliseconds as \`[seconds, milliseconds, microseconds]\`: \`round({ largestUnit: 'seconds' })\`, with fractions (1500.25 ms).

- \`stopwatchParts(1500.25)\` → \`[1, 500, 250]\`
- \`stopwatchParts(20)\` → \`[0, 20, 0]\``, hi: `Function \`stopwatchParts\` likho. Milliseconds ki duration \`[seconds, milliseconds, microseconds]\`: \`round({ largestUnit: 'seconds' })\`, fractions ke saath (1500.25 ms).

- \`stopwatchParts(1500.25)\` → \`[1, 500, 250]\`
- \`stopwatchParts(20)\` → \`[0, 20, 0]\`` }, starter: `function stopwatchParts(ms) {
  
}`, solution: `function stopwatchParts(ms) {
  const d = Temporal.Duration.from({
    microseconds: Math.round(ms * 1000),
  }).round({ largestUnit: 'seconds' });
  return [d.seconds, d.milliseconds, d.microseconds];
}`, test: 'return jsx({"f":"stopwatchParts","args":["1500.25","20"]},["[1, 500, 250]","[0, 20, 0]"]);' } },
  ],
};
