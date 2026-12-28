export default {
  id: 'js-date-calc',
  title: { en: 'Calculate with dates', hi: 'Dates ka hisaab' },
  blocks: [
    { en: `- **Difference**: subtract two dates, you get milliseconds. A day has 86,400,000 of them. Because of summer time in some countries a day may have 23 or 25 hours: round the result, or calculate in UTC.
- **Add days**: \`date.setDate(date.getDate() + 10)\`. JavaScript goes into the next month by itself. But it changes the date itself: copy it first with \`new Date(date)\`.
- **Compare**: \`<\` and \`>\` work. \`===\` does not (two objects!): compare \`a.getTime() === b.getTime()\`.`, hi: `- **Antar**: do dates ghatao, milliseconds milte hain. Ek din mein 86,400,000. Kuch deshon mein summer time se din 23 ya 25 ghante ka: result round karo, ya UTC mein hisaab karo.
- **Din jodo**: \`date.setDate(date.getDate() + 10)\`. Agle month mein khud chala jaata hai. Par date ko hi badalta hai: pehle \`new Date(date)\` se copy.
- **Compare**: \`<\` aur \`>\` chalte hain. \`===\` nahi (do objects!): \`a.getTime() === b.getTime()\`.` },
    { en: `| You write | What it does |
|---|---|
| \`d.setDate(n)\` | sets the day; too big numbers go into the next month |
| \`d.setMonth(n), setFullYear(n)\` | sets month or year; watch out at the end of a month |
| \`d.setHours(h, m, s, ms)\` | sets the time, also several at once (setMinutes, setSeconds, setMilliseconds too) |
| \`b - a\` | milliseconds between two dates |
| \`d.getUTCDate() …\` | the same parts in UTC (getUTCHours, setUTCDate …) |`, hi: `| Tum likhte ho | Kya karta hai |
|---|---|
| \`d.setDate(n)\` | din set; bade number agle month mein |
| \`d.setMonth(n), setFullYear(n)\` | month ya saal set; mahine ke ant mein dhyaan |
| \`d.setHours(h, m, s, ms)\` | time set, kai ek saath bhi (setMinutes, setSeconds, setMilliseconds bhi) |
| \`b - a\` | do dates ke beech milliseconds |
| \`d.getUTCDate() …\` | wahi hisse UTC mein (getUTCHours, setUTCDate …) |` },
    { title: { en: 'Each of them at work', hi: 'Har ek kaam karte hue' }, code: `const d = new Date(2026, 0, 31);

const a = new Date(d);
a.setDate(a.getDate() + 1);
console.log(a.getMonth() + 1);
const b = new Date(d);
b.setMonth(1);
console.log([b.getMonth() + 1, b.getDate()]);
console.log(new Date(b.setFullYear(2030)).getFullYear());
const c = new Date(d);
c.setHours(23, 59, 0, 0);
console.log(c.getHours());
console.log((new Date(2026, 1, 2) - new Date(2026, 1, 1)) / 3600000);
console.log(new Date(Date.UTC(2026, 0, 1, 5)).getUTCHours());` },
    { quiz: [{ q: { en: 'Which one do you need? Sets month or year; watch out at the end of a month.', hi: 'Kaunsa chahiye? Month ya saal set; mahine ke ant mein dhyaan.' }, options: ['`b - a`', '`d.getUTCDate() …`', '`d.setMonth(n), setFullYear(n)`', '`d.setHours(h, m, s, ms)`'], answer: 2, why: { en: '`d.setMonth(n), setFullYear(n)`: sets month or year; watch out at the end of a month.', hi: '`d.setMonth(n), setFullYear(n)`: month ya saal set; mahine ke ant mein dhyaan.' } }] },
    { exercise: { task: { en: `Write the function \`daysBetween\`. Whole days from date text \`a\` to \`b\` (\`'2026-01-01'\`).

- \`daysBetween('2026-01-01', '2026-01-31')\` → \`30\`
- \`daysBetween('2026-03-01', '2026-02-01')\` → \`-28\``, hi: `Function \`daysBetween\` likho. Date text \`a\` se \`b\` (\`'2026-01-01'\`) tak poore din.

- \`daysBetween('2026-01-01', '2026-01-31')\` → \`30\`
- \`daysBetween('2026-03-01', '2026-02-01')\` → \`-28\`` }, starter: `function daysBetween(a, b) {
  
}`, solution: `function daysBetween(a, b) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
}`, test: `return jsx({"f":"daysBetween","args":["'2026-01-01', '2026-01-31'","'2026-03-01', '2026-02-01'","'2024-02-28', '2024-03-01'"]},["30","-28","2"]);` } },
    { exercise: { task: { en: `Write the function \`addDays\`. Date text plus \`n\` days as date text. In UTC, so that no time zone disturbs.

- \`addDays('2026-01-31', 1)\` → \`"2026-02-01"\`
- \`addDays('2026-12-31', 1)\` → \`"2027-01-01"\``, hi: `Function \`addDays\` likho. Date text plus \`n\` din, date text mein. UTC mein, taaki time zone na bigaade.

- \`addDays('2026-01-31', 1)\` → \`"2026-02-01"\`
- \`addDays('2026-12-31', 1)\` → \`"2027-01-01"\`` }, starter: `function addDays(text, n) {
  
}`, solution: `function addDays(text, n) {
  return new Date(Date.parse(text) + n * 86400000)
    .toISOString()
    .slice(0, 10);
}`, test: `return jsx({"f":"addDays","args":["'2026-01-31', 1","'2026-12-31', 1","'2026-03-01', -1"]},["\\"2026-02-01\\"","\\"2027-01-01\\"","\\"2026-02-28\\""]);` } },
    { exercise: { task: { en: `Write the function \`ageOn\`. The age in full years on a day: \`('2000-05-20', '2026-05-19')\` gives 25.

- \`ageOn('2000-05-20', '2026-05-19')\` → \`25\`
- \`ageOn('2000-05-20', '2026-05-20')\` → \`26\``, hi: `Function \`ageOn\` likho. Kisi din poore saal mein umar: \`('2000-05-20', '2026-05-19')\` se 25.

- \`ageOn('2000-05-20', '2026-05-19')\` → \`25\`
- \`ageOn('2000-05-20', '2026-05-20')\` → \`26\`` }, starter: `function ageOn(birth, day) {
  
}`, solution: `function ageOn(birth, day) {
  const [y, m, d] = birth.split('-').map(Number);
  const [Y, M, D] = day.split('-').map(Number);
  return Y - y - (M < m || (M === m && D < d) ? 1 : 0);
}`, test: `return jsx({"f":"ageOn","args":["'2000-05-20', '2026-05-19'","'2000-05-20', '2026-05-20'","'2010-12-31', '2026-01-01'"]},["25","26","15"]);` } },
    { exercise: { task: { en: `Write the function \`daysUntilBirthday\`. From \`today\` (text) to the next birthday (\`'05-20'\`), 0 if it is today.

- \`daysUntilBirthday('2026-05-19', '05-20')\` → \`1\`
- \`daysUntilBirthday('2026-05-20', '05-20')\` → \`0\``, hi: `Function \`daysUntilBirthday\` likho. \`today\` (text) se agle birthday (\`'05-20'\`) tak din, aaj ho toh 0.

- \`daysUntilBirthday('2026-05-19', '05-20')\` → \`1\`
- \`daysUntilBirthday('2026-05-20', '05-20')\` → \`0\`` }, starter: `function daysUntilBirthday(today, birthday) {
  
}`, solution: `function daysUntilBirthday(today, birthday) {
  const year = Number(today.slice(0, 4));
  let next = Date.parse(\`\${year}-\${birthday}\`);
  if (next < Date.parse(today))
    next = Date.parse(\`\${year + 1}-\${birthday}\`);
  return Math.round((next - Date.parse(today)) / 86400000);
}`, test: `return jsx({"f":"daysUntilBirthday","args":["'2026-05-19', '05-20'","'2026-05-20', '05-20'","'2026-12-31', '01-01'"]},["1","0","1"]);` } },
    { exercise: { task: { en: `Write the function \`lastOfMonth\`. The last day of the month of a date text: \`'2026-02-10'\` gives \`'2026-02-28'\`.

- \`lastOfMonth('2026-02-10')\` → \`"2026-02-28"\`
- \`lastOfMonth('2024-02-01')\` → \`"2024-02-29"\``, hi: `Function \`lastOfMonth\` likho. Date text ke month ka aakhri din: \`'2026-02-10'\` se \`'2026-02-28'\`.

- \`lastOfMonth('2026-02-10')\` → \`"2026-02-28"\`
- \`lastOfMonth('2024-02-01')\` → \`"2024-02-29"\`` }, starter: `function lastOfMonth(text) {
  
}`, solution: `function lastOfMonth(text) {
  const [y, m] = text.split('-').map(Number);
  return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
}`, test: `return jsx({"f":"lastOfMonth","args":["'2026-02-10'","'2024-02-01'","'2026-12-05'"]},["\\"2026-02-28\\"","\\"2024-02-29\\"","\\"2026-12-31\\""]);` } },
    { exercise: { task: { en: `Write the function \`mondayOf\`. The Monday of the week (weeks begin on Monday).

- \`mondayOf('2026-01-15')\` → \`"2026-01-12"\`
- \`mondayOf('2026-01-19')\` → \`"2026-01-19"\``, hi: `Function \`mondayOf\` likho. Us hafte ka Monday (hafta Monday se).

- \`mondayOf('2026-01-15')\` → \`"2026-01-12"\`
- \`mondayOf('2026-01-19')\` → \`"2026-01-19"\`` }, starter: `function mondayOf(text) {
  
}`, solution: `function mondayOf(text) {
  const ms = Date.parse(text);
  const day = (new Date(ms).getUTCDay() + 6) % 7;
  return new Date(ms - day * 86400000).toISOString().slice(0, 10);
}`, test: `return jsx({"f":"mondayOf","args":["'2026-01-15'","'2026-01-19'","'2026-01-12'"]},["\\"2026-01-12\\"","\\"2026-01-19\\"","\\"2026-01-12\\""]);` } },
    { exercise: { task: { en: `Write the function \`workingDays\`. How many days from \`a\` to \`b\` (both included) are Monday to Friday?

- \`workingDays('2026-01-12', '2026-01-18')\` → \`5\`
- \`workingDays('2026-01-17', '2026-01-18')\` → \`0\``, hi: `Function \`workingDays\` likho. \`a\` se \`b\` (dono shaamil) mein kitne din Monday se Friday?

- \`workingDays('2026-01-12', '2026-01-18')\` → \`5\`
- \`workingDays('2026-01-17', '2026-01-18')\` → \`0\`` }, starter: `function workingDays(a, b) {
  
}`, solution: `function workingDays(a, b) {
  let n = 0;
  for (let t = Date.parse(a); t <= Date.parse(b); t += 86400000) {
    const d = new Date(t).getUTCDay();
    if (d !== 0 && d !== 6) n++;
  }
  return n;
}`, test: `return jsx({"f":"workingDays","args":["'2026-01-12', '2026-01-18'","'2026-01-17', '2026-01-18'","'2026-01-01', '2026-01-31'"]},["5","0","22"]);` } },
    { exercise: { task: { en: `Write the function \`dayOfYear\`. Which day of the year is it? 1 February is 32.

- \`dayOfYear('2026-02-01')\` → \`32\`
- \`dayOfYear('2024-12-31')\` → \`366\``, hi: `Function \`dayOfYear\` likho. Saal ka kaunsa din? 1 February 32 hai.

- \`dayOfYear('2026-02-01')\` → \`32\`
- \`dayOfYear('2024-12-31')\` → \`366\`` }, starter: `function dayOfYear(text) {
  
}`, solution: `function dayOfYear(text) {
  return (
    Math.round(
      (Date.parse(text) - Date.parse(\`\${text.slice(0, 4)}-01-01\`)) /
        86400000,
    ) + 1
  );
}`, test: `return jsx({"f":"dayOfYear","args":["'2026-02-01'","'2024-12-31'","'2026-01-01'"]},["32","366","1"]);` } },
    { exercise: { task: { en: 'Write the function `monthGrid`. The days of a month as weeks for a calendar: lists of 7, beginning with Monday, empty places are 0.', hi: 'Function `monthGrid` likho. Month ke din calendar ke hafton mein: 7 ki lists, Monday se, khaali jagah 0.' }, starter: `function monthGrid(year, month) {
  
}`, solution: `function monthGrid(year, month) {
  const first =
    (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const n = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const days = [
    ...new Array(first).fill(0),
    ...Array.from({ length: n }, (_, i) => i + 1),
  ];
  while (days.length % 7) days.push(0);
  return Array.from({ length: days.length / 7 }, (_, w) =>
    days.slice(w * 7, w * 7 + 7),
  );
}`, test: 'return jsx({"f":"monthGrid","args":["2026, 2","2026, 1"]},["[[0, 0, 0, 0, 0, 0, 1], [2, 3, 4, 5, 6, 7, 8], [9, 10, 11, 12, 13, 14, 15], [16, 17, 18, 19, 20, 21, 22], [23, 24, 25, 26, 27, 28, 0]]","[[0, 0, 0, 1, 2, 3, 4], [5, 6, 7, 8, 9, 10, 11], [12, 13, 14, 15, 16, 17, 18], [19, 20, 21, 22, 23, 24, 25], [26, 27, 28, 29, 30, 31, 0]]"]);' } },
    { exercise: { task: { en: `Write the function \`timeAgo\`. Seconds since something happened: \`'just now'\` (below 60), \`'5 minutes ago'\`, \`'2 hours ago'\`, \`'3 days ago'\`; with 1 without s.

- \`timeAgo(30)\` → \`"just now"\`
- \`timeAgo(300)\` → \`"5 minutes ago"\``, hi: `Function \`timeAgo\` likho. Kitne seconds pehle: \`'just now'\` (60 se kam), \`'5 minutes ago'\`, \`'2 hours ago'\`, \`'3 days ago'\`; 1 par bina s.

- \`timeAgo(30)\` → \`"just now"\`
- \`timeAgo(300)\` → \`"5 minutes ago"\`` }, starter: `function timeAgo(s) {
  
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
    { exercise: { task: { en: `Write the function \`countdownParts\`. Milliseconds as \`{ days, hours, minutes, seconds }\`.

- \`countdownParts(90061000)\` → \`{ days: 1, hours: 1, minutes: 1, seconds: 1 }\`
- \`countdownParts(0)\` → \`{ days: 0, hours: 0, minutes: 0, seconds: 0 }\``, hi: `Function \`countdownParts\` likho. Milliseconds ko \`{ days, hours, minutes, seconds }\`.

- \`countdownParts(90061000)\` → \`{ days: 1, hours: 1, minutes: 1, seconds: 1 }\`
- \`countdownParts(0)\` → \`{ days: 0, hours: 0, minutes: 0, seconds: 0 }\`` }, starter: `function countdownParts(ms) {
  
}`, solution: `function countdownParts(ms) {
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60,
  };
}`, test: 'return jsx({"f":"countdownParts","args":["90061000","0","59999"]},["{ days: 1, hours: 1, minutes: 1, seconds: 1 }","{ days: 0, hours: 0, minutes: 0, seconds: 0 }","{ days: 0, hours: 0, minutes: 0, seconds: 59 }"]);' } },
    { exercise: { task: { en: `**Find the mistake.** \`tomorrow\`: gives the next day and leaves the old date alone.

- \`tomorrow(new Date(2026, 0, 31))\` → \`1\`
- \`tomorrow(new Date(2026, 5, 1))\` → \`2\``, hi: `**Galti dhoondho.** \`tomorrow\`: agla din de, purani date na badle.

- \`tomorrow(new Date(2026, 0, 31))\` → \`1\`
- \`tomorrow(new Date(2026, 5, 1))\` → \`2\`` }, starter: `function tomorrow(date) {
  const next = new Date(date);
  next.setDate(next.getDay() + 1);
  return next.getDate();
}`, solution: `function tomorrow(date) {
  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  return next.getDate();
}`, test: 'return jsx({"f":"tomorrow","args":["new Date(2026, 0, 31)","new Date(2026, 5, 1)"]},["1","2"]);' } },
    { quiz: [{ q: { en: 'How do you test whether two Date objects mean the same moment?', hi: 'Do Date objects same pal hain, kaise jaanchoge?' }, options: ['`a === b`', '`a.getTime() === b.getTime()`', '`a == b`'], answer: 1, why: { en: 'Both are objects; `===` asks whether it is the same object.', hi: 'Dono objects hain; `===` poochta hai ki object wahi hai kya.' } }] },
  ],
};
