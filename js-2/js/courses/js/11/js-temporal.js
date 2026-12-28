export default {
  id: 'js-temporal',
  title: { en: 'Temporal: the new way for dates', hi: 'Temporal: dates ka naya tareeka' },
  blocks: [
    { en: `\`Date\` is from 1995 and full of traps: months from 0, changes itself, no real time zones. Its successor is **Temporal**: separate types for a date, a time, a moment. Nothing changes itself, months begin with 1.

| Type | For |
|---|---|
| \`Temporal.PlainDate\` | a date: birthday |
| \`Temporal.PlainTime\` | a time: opening hours |
| \`Temporal.PlainDateTime\` | both, without time zone |
| \`Temporal.ZonedDateTime\` | a real moment at a place: flight |
| \`Temporal.Instant\` | a point in time, worldwide |
| \`Temporal.Duration\` | a length: 1 hour 30 minutes |

Chrome and Firefox know it, Safari is still working on it. If your visitors have older browsers, take the ready-made stand-in \`temporal-polyfill\`. (In these lessons it is loaded by itself if your browser has no Temporal yet.)`, hi: `\`Date\` 1995 ka hai aur jaal se bhara: months 0 se, khud badalta hai, asli time zones nahi. Uska uttaradhikari **Temporal**: date, time, pal ke alag types. Kuch khud nahi badalta, months 1 se.

| Type | Kis liye |
|---|---|
| \`Temporal.PlainDate\` | date: birthday |
| \`Temporal.PlainTime\` | time: khulne ka samay |
| \`Temporal.PlainDateTime\` | dono, bina time zone |
| \`Temporal.ZonedDateTime\` | kisi jagah ka asli pal: flight |
| \`Temporal.Instant\` | duniya bhar ka ek pal |
| \`Temporal.Duration\` | lambai: 1 ghanta 30 minute |

Chrome aur Firefox jaante hain, Safari abhi kaam kar raha hai. Purane browsers ke liye \`temporal-polyfill\`. (In lessons mein ye khud load hota hai agar tumhare browser mein Temporal nahi.)` },
    { title: { en: 'Dates that make sense', hi: 'Samajh aane wali dates' }, code: `const d = Temporal.PlainDate.from('2026-01-31');
console.log(d.month, d.dayOfWeek, d.daysInMonth, d.inLeapYear);
console.log(d.add({ months: 1 }).toString());
console.log(d.until('2026-12-25').days);
console.log(d.until('2026-12-25', { largestUnit: 'month' }).toString());

const flight = Temporal.ZonedDateTime.from('2026-03-01T22:15[Asia/Kolkata]');
console.log(flight.add({ hours: 9 }).withTimeZone('Europe/London').toPlainTime().toString());
console.log(Temporal.PlainDate.compare('2026-01-01', '2026-02-01'));` },
    { exercise: { task: { en: `Write the function \`nextMonthDay\`. The same day one month later, as text: 31 January gives 28 February.

- \`nextMonthDay('2026-01-31')\` → \`"2026-02-28"\`
- \`nextMonthDay('2026-12-15')\` → \`"2027-01-15"\``, hi: `Function \`nextMonthDay\` likho. Ek month baad wahi din, text mein: 31 January se 28 February.

- \`nextMonthDay('2026-01-31')\` → \`"2026-02-28"\`
- \`nextMonthDay('2026-12-15')\` → \`"2027-01-15"\`` }, starter: `function nextMonthDay(text) {
  
}`, solution: `function nextMonthDay(text) {
  return Temporal.PlainDate.from(text).add({ months: 1 }).toString();
}`, test: `return jsx({"f":"nextMonthDay","args":["'2026-01-31'","'2026-12-15'","'2024-01-30'"]},["\\"2026-02-28\\"","\\"2027-01-15\\"","\\"2024-02-29\\""]);` } },
    { exercise: { task: { en: `Write the function \`daysUntil\`. Days from \`a\` to \`b\` with Temporal.

- \`daysUntil('2026-01-01', '2026-12-25')\` → \`358\`
- \`daysUntil('2026-02-01', '2026-01-01')\` → \`-31\``, hi: `Function \`daysUntil\` likho. Temporal se \`a\` se \`b\` tak din.

- \`daysUntil('2026-01-01', '2026-12-25')\` → \`358\`
- \`daysUntil('2026-02-01', '2026-01-01')\` → \`-31\`` }, starter: `function daysUntil(a, b) {
  
}`, solution: `function daysUntil(a, b) {
  return Temporal.PlainDate.from(a).until(b).days;
}`, test: `return jsx({"f":"daysUntil","args":["'2026-01-01', '2026-12-25'","'2026-02-01', '2026-01-01'"]},["358","-31"]);` } },
    { exercise: { task: { en: `Write the function \`ageTemporal\`. The age in years on a day with \`until\` and \`largestUnit: 'year'\`.

- \`ageTemporal('2000-05-20', '2026-05-19')\` → \`25\`
- \`ageTemporal('2000-05-20', '2026-05-20')\` → \`26\``, hi: `Function \`ageTemporal\` likho. \`until\` aur \`largestUnit: 'year'\` se kisi din umar.

- \`ageTemporal('2000-05-20', '2026-05-19')\` → \`25\`
- \`ageTemporal('2000-05-20', '2026-05-20')\` → \`26\`` }, starter: `function ageTemporal(birth, day) {
  
}`, solution: `function ageTemporal(birth, day) {
  return Temporal.PlainDate.from(birth).until(day, { largestUnit: 'year' })
    .years;
}`, test: `return jsx({"f":"ageTemporal","args":["'2000-05-20', '2026-05-19'","'2000-05-20', '2026-05-20'"]},["25","26"]);` } },
    { exercise: { task: { en: `Write the function \`meetingEnd\`. A start time \`'14:45'\` plus minutes: the end as \`'16:15'\`.

- \`meetingEnd('14:45', 90)\` → \`"16:15"\`
- \`meetingEnd('23:30', 45)\` → \`"00:15"\``, hi: `Function \`meetingEnd\` likho. Shuru \`'14:45'\` plus minutes: ant \`'16:15'\`.

- \`meetingEnd('14:45', 90)\` → \`"16:15"\`
- \`meetingEnd('23:30', 45)\` → \`"00:15"\`` }, starter: `function meetingEnd(start, minutes) {
  
}`, solution: `function meetingEnd(start, minutes) {
  return Temporal.PlainTime.from(start)
    .add({ minutes })
    .toString({ smallestUnit: 'minute' });
}`, test: `return jsx({"f":"meetingEnd","args":["'14:45', 90","'23:30', 45"]},["\\"16:15\\"","\\"00:15\\""]);` } },
    { exercise: { task: { en: `Write the function \`isoWeek\`. The number of the week in the year.

- \`isoWeek('2026-01-15')\` → \`3\`
- \`isoWeek('2026-12-31')\` → \`53\``, hi: `Function \`isoWeek\` likho. Saal ka week number.

- \`isoWeek('2026-01-15')\` → \`3\`
- \`isoWeek('2026-12-31')\` → \`53\`` }, starter: `function isoWeek(text) {
  
}`, solution: `function isoWeek(text) {
  return Temporal.PlainDate.from(text).weekOfYear;
}`, test: `return jsx({"f":"isoWeek","args":["'2026-01-15'","'2026-12-31'","'2027-01-01'"]},["3","53","53"]);` } },
    { quiz: [{ q: { en: `Which month does \`Temporal.PlainDate.from('2026-01-05').month\` give?`, hi: `\`Temporal.PlainDate.from('2026-01-05').month\` kya deta hai?` }, options: ['0', '1'], answer: 1, why: { en: 'At last months begin with 1.', hi: 'Aakhirkar months 1 se shuru.' } }] },
  ],
};
