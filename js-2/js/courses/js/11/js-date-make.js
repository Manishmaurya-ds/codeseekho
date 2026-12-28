export default {
  id: 'js-date-make',
  title: { en: 'Make a date and read its parts', hi: 'Date banao aur hisse padho' },
  blocks: [
    { en: `Inside, a \`Date\` is only one number: the milliseconds since 1 January 1970 in London (UTC). Everything else is calculated from it.

Three things to remember:

- **Months begin with 0**: January is 0, December 11. Days begin with 1.
- \`new Date(2026, 0, 15)\` means **your** time zone. \`new Date('2026-01-15')\` (only a date) means UTC. \`new Date('2026-01-15T10:00')\` again your time zone.
- \`getDay()\` is the day of the **week** (0 = Sunday), \`getDate()\` the day of the **month**.`, hi: `Andar \`Date\` sirf ek number hai: 1 January 1970 (London, UTC) se milliseconds. Baaki sab usse calculate hota hai.

Teen baatein yaad rakho:

- **Months 0 se shuru**: January 0, December 11. Din 1 se.
- \`new Date(2026, 0, 15)\` matlab **tumhara** time zone. \`new Date('2026-01-15')\` (sirf date) matlab UTC. \`new Date('2026-01-15T10:00')\` phir tumhara.
- \`getDay()\` **hafte** ka din (0 = Sunday), \`getDate()\` **mahine** ka din.` },
    { en: `| You write | What it does |
|---|---|
| \`new Date()\` | now |
| \`new Date(y, m, d, h, min)\` | a moment in your time zone (month from 0!) |
| \`new Date(text)\` | from a text like 2026-01-15T10:00 |
| \`new Date(ms), Date.now()\` | from milliseconds, and the milliseconds of now |
| \`d.getFullYear(), getMonth(), getDate()\` | year, month (0 to 11), day of the month |
| \`d.getDay()\` | day of the week, 0 = Sunday |
| \`d.getHours(), getMinutes(), getSeconds(), getMilliseconds()\` | the time |
| \`d.getTime()\` | milliseconds since 1970 (valueOf gives the same) |
| \`d.toISOString()\` | text in UTC, for storing and sending |
| \`Date.UTC(y, m, d)\` | milliseconds for a moment in UTC |
| \`Date.parse(text)\` | milliseconds of a text, NaN if it is no date |
| \`d.getTimezoneOffset()\` | minutes to UTC (India: -330) |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`new Date()\` | abhi |
| \`new Date(y, m, d, h, min)\` | tumhare time zone ka pal (month 0 se!) |
| \`new Date(text)\` | 2026-01-15T10:00 jaise text se |
| \`new Date(ms), Date.now()\` | milliseconds se, aur abhi ke milliseconds |
| \`d.getFullYear(), getMonth(), getDate()\` | saal, month (0 se 11), mahine ka din |
| \`d.getDay()\` | hafte ka din, 0 = Sunday |
| \`d.getHours(), getMinutes(), getSeconds(), getMilliseconds()\` | time |
| \`d.getTime()\` | 1970 se milliseconds (valueOf same) |
| \`d.toISOString()\` | UTC mein text, store aur bhejne ke liye |
| \`Date.UTC(y, m, d)\` | UTC pal ke milliseconds |
| \`Date.parse(text)\` | text ke milliseconds, date na ho toh NaN |
| \`d.getTimezoneOffset()\` | UTC se minutes (India: -330) |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const d = new Date(2026, 0, 15, 9, 30);

console.log(new Date() instanceof Date);
console.log(d.getFullYear());
console.log(new Date('2026-01-15T10:00').getHours());
console.log(new Date(0).toISOString());
console.log(typeof Date.now());
console.log([d.getFullYear(), d.getMonth(), d.getDate()]);
console.log(d.getDay());
console.log([
  d.getHours(),
  d.getMinutes(),
  d.getSeconds(),
  d.getMilliseconds(),
]);
console.log(new Date(1000).getTime());
console.log(new Date(1000).valueOf());
console.log(new Date(Date.UTC(2026, 0, 15)).toISOString());
console.log(Date.UTC(1970, 0, 2));
console.log(Date.parse('nonsense'));
console.log(typeof d.getTimezoneOffset());` },
    { quiz: [{ q: { en: 'Which one do you need? Text in UTC, for storing and sending.', hi: 'Kaunsa chahiye? UTC mein text, store aur bhejne ke liye.' }, options: ['`d.toISOString()`', '`Date.UTC(y, m, d)`', '`Date.parse(text)`', '`d.getTimezoneOffset()`'], answer: 0, why: { en: '`d.toISOString()`: text in UTC, for storing and sending.', hi: '`d.toISOString()`: UTC mein text, store aur bhejne ke liye.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const d = new Date(2026, 0, 15, 9, 30);
console.log(d.getDay());`, out: true, answer: '4', why: { en: '`d.getDay()`: day of the week, 0 = Sunday.', hi: '`d.getDay()`: hafte ka din, 0 = Sunday.' } }] },
    { exercise: { task: { en: `Write the function \`weekdayOf\`. The day of the week in English for year, month (1 to 12!) and day.

- \`weekdayOf(2026, 1, 26)\` → \`"Monday"\`
- \`weekdayOf(2000, 2, 29)\` → \`"Tuesday"\``, hi: `Function \`weekdayOf\` likho. Year, month (1 se 12!) aur din ke liye hafte ka din English mein.

- \`weekdayOf(2026, 1, 26)\` → \`"Monday"\`
- \`weekdayOf(2000, 2, 29)\` → \`"Tuesday"\`` }, starter: `function weekdayOf(y, m, d) {
  
}`, solution: `function weekdayOf(y, m, d) {
  return [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ][new Date(y, m - 1, d).getDay()];
}`, test: 'return jsx({"f":"weekdayOf","args":["2026, 1, 26","2000, 2, 29","1947, 8, 15"]},["\\"Monday\\"","\\"Tuesday\\"","\\"Friday\\""]);' } },
    { exercise: { task: { en: `Write the function \`daysOfMonth\`. How many days has the month (1 to 12) in this year? Day 0 of the next month is the last day of this one.

- \`daysOfMonth(2026, 2)\` → \`28\`
- \`daysOfMonth(2024, 2)\` → \`29\``, hi: `Function \`daysOfMonth\` likho. Is saal ke month (1 se 12) mein kitne din? Agle month ka din 0 = is month ka aakhri din.

- \`daysOfMonth(2026, 2)\` → \`28\`
- \`daysOfMonth(2024, 2)\` → \`29\`` }, starter: `function daysOfMonth(year, month) {
  
}`, solution: `function daysOfMonth(year, month) {
  return new Date(year, month, 0).getDate();
}`, test: 'return jsx({"f":"daysOfMonth","args":["2026, 2","2024, 2","2026, 12"]},["28","29","31"]);' } },
    { exercise: { task: { en: `Write the function \`isValidDate\`. Does the text give a real date?

- \`isValidDate('2026-01-15')\` → \`true\`
- \`isValidDate('tomorrow')\` → \`false\``, hi: `Function \`isValidDate\` likho. Kya text se asli date banti hai?

- \`isValidDate('2026-01-15')\` → \`true\`
- \`isValidDate('tomorrow')\` → \`false\`` }, starter: `function isValidDate(text) {
  
}`, solution: `function isValidDate(text) {
  return !Number.isNaN(new Date(text).getTime());
}`, test: `return jsx({"f":"isValidDate","args":["'2026-01-15'","'tomorrow'","'2026-13-01'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isoOf\`. A Date as \`'2026-01-05'\` in the **local** time zone (not with toISOString).

- \`isoOf(new Date(2026, 0, 5))\` → \`"2026-01-05"\`
- \`isoOf(new Date(1999, 11, 31, 23, 59))\` → \`"1999-12-31"\``, hi: `Function \`isoOf\` likho. Date \`'2026-01-05'\` **local** time zone mein (toISOString se nahi).

- \`isoOf(new Date(2026, 0, 5))\` → \`"2026-01-05"\`
- \`isoOf(new Date(1999, 11, 31, 23, 59))\` → \`"1999-12-31"\`` }, starter: `function isoOf(d) {
  
}`, solution: `function isoOf(d) {
  return \`\${d.getFullYear()}-\${String(d.getMonth() + 1).padStart(2, '0')}-\${String(d.getDate()).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"isoOf","args":["new Date(2026, 0, 5)","new Date(1999, 11, 31, 23, 59)"]},["\\"2026-01-05\\"","\\"1999-12-31\\""]);' } },
    { exercise: { task: { en: `Write the function \`isWeekendDate\`. Is this Date a Saturday or a Sunday?

- \`isWeekendDate(new Date(2026, 0, 17))\` → \`true\`
- \`isWeekendDate(new Date(2026, 0, 19))\` → \`false\``, hi: `Function \`isWeekendDate\` likho. Kya ye Date Saturday ya Sunday hai?

- \`isWeekendDate(new Date(2026, 0, 17))\` → \`true\`
- \`isWeekendDate(new Date(2026, 0, 19))\` → \`false\`` }, starter: `function isWeekendDate(d) {
  
}`, solution: `function isWeekendDate(d) {
  return d.getDay() === 0 || d.getDay() === 6;
}`, test: 'return jsx({"f":"isWeekendDate","args":["new Date(2026, 0, 17)","new Date(2026, 0, 19)"]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`clockText\`. The time of a Date as \`'9:05 AM'\`.

- \`clockText(new Date(2026, 0, 1, 9, 5))\` → \`"9:05 AM"\`
- \`clockText(new Date(2026, 0, 1, 0, 0))\` → \`"12:00 AM"\``, hi: `Function \`clockText\` likho. Date ka time \`'9:05 AM'\` jaisa.

- \`clockText(new Date(2026, 0, 1, 9, 5))\` → \`"9:05 AM"\`
- \`clockText(new Date(2026, 0, 1, 0, 0))\` → \`"12:00 AM"\`` }, starter: `function clockText(d) {
  
}`, solution: `function clockText(d) {
  const h = d.getHours();
  return \`\${h % 12 || 12}:\${String(d.getMinutes()).padStart(2, '0')} \${h < 12 ? 'AM' : 'PM'}\`;
}`, test: 'return jsx({"f":"clockText","args":["new Date(2026, 0, 1, 9, 5)","new Date(2026, 0, 1, 0, 0)","new Date(2026, 0, 1, 15, 30)"]},["\\"9:05 AM\\"","\\"12:00 AM\\"","\\"3:30 PM\\""]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`republicDay\`: gives 26 January of a year.

- \`republicDay(2026)\` → \`"26.1.2026"\`
- \`republicDay(2030)\` → \`"26.1.2030"\``, hi: `**Galti dhoondho.** \`republicDay\`: saal ka 26 January de.

- \`republicDay(2026)\` → \`"26.1.2026"\`
- \`republicDay(2030)\` → \`"26.1.2030"\`` }, starter: `function republicDay(year) {
  const d = new Date(year, 1, 26);
  return \`\${d.getDate()}.\${d.getMonth() + 1}.\${d.getFullYear()}\`;
}`, solution: `function republicDay(year) {
  const d = new Date(year, 0, 26);
  return \`\${d.getDate()}.\${d.getMonth() + 1}.\${d.getFullYear()}\`;
}`, test: 'return jsx({"f":"republicDay","args":["2026","2030"]},["\\"26.1.2026\\"","\\"26.1.2030\\""]);' } },
    { quiz: [{ q: { en: 'What does `new Date(2026, 12, 1)` give?', hi: '`new Date(2026, 12, 1)` kya deta hai?' }, options: ['1 December 2026', '1 January 2027', { en: 'An error', hi: 'Error' }], answer: 1, why: { en: 'Month 12 is one too far (they go from 0 to 11), so JavaScript goes on into the next year.', hi: 'Month 12 ek aage hai (0 se 11 hote hain), isliye JavaScript agle saal mein chala jaata hai.' } }] },
  ],
};
