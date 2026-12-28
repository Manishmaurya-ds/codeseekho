export default {
  id: 'js-date-format',
  title: { en: 'Dates for people', hi: 'Logon ke liye dates' },
  blocks: [
    { en: `Never write names of months by hand. \`date.toLocaleDateString('en-IN', { … })\` knows them in every language. For many dates make one \`Intl.DateTimeFormat\` and use it again.

Wishes: \`weekday\`, \`year\`, \`month\`, \`day\`, \`hour\`, \`minute\`, \`timeZone\`, each with \`'numeric'\`, \`'2-digit'\`, \`'long'\` or \`'short'\`. Or simply \`dateStyle\` and \`timeStyle\` with \`'full'\`, \`'long'\`, \`'medium'\`, \`'short'\`.`, hi: `Months ke naam haath se mat likho. \`date.toLocaleDateString('en-IN', { … })\` har language mein jaanta hai. Bahut dates ke liye ek \`Intl.DateTimeFormat\` banao aur baar-baar use karo.

Options: \`weekday\`, \`year\`, \`month\`, \`day\`, \`hour\`, \`minute\`, \`timeZone\`, har ek \`'numeric'\`, \`'2-digit'\`, \`'long'\` ya \`'short'\`. Ya seedha \`dateStyle\` aur \`timeStyle\`: \`'full'\`, \`'long'\`, \`'medium'\`, \`'short'\`.` },
    { title: { en: 'One date, many languages', hi: 'Ek date, kai languages' }, code: `const d = new Date(Date.UTC(2026, 0, 26, 4, 30));
const india = { timeZone: 'Asia/Kolkata' };
console.log(d.toLocaleDateString('en-IN', { ...india, dateStyle: 'long' }));
console.log(d.toLocaleDateString('en-IN', { ...india, weekday: 'long', day: 'numeric', month: 'short' }));
console.log(d.toLocaleDateString('de-DE', { ...india, dateStyle: 'full' }));
console.log(d.toLocaleTimeString('en-IN', { ...india, hour: '2-digit', minute: '2-digit' }));
console.log(d.toLocaleTimeString('en-US', { timeZone: 'America/New_York', timeStyle: 'short' }));` },
    { exercise: { task: { en: `Write the function \`longDate\`. Date text as \`'26 January 2026'\` (en-GB or en-IN, in UTC).

- \`longDate('2026-01-26')\` → \`"26 January 2026"\`
- \`longDate('1999-12-31')\` → \`"31 December 1999"\``, hi: `Function \`longDate\` likho. Date text \`'26 January 2026'\` jaisa (en-GB ya en-IN, UTC mein).

- \`longDate('2026-01-26')\` → \`"26 January 2026"\`
- \`longDate('1999-12-31')\` → \`"31 December 1999"\`` }, starter: `function longDate(text) {
  
}`, solution: `function longDate(text) {
  return new Date(text).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}`, test: `return jsx({"f":"longDate","args":["'2026-01-26'","'1999-12-31'"]},["\\"26 January 2026\\"","\\"31 December 1999\\""]);` } },
    { exercise: { task: { en: `Write the function \`shortWeekday\`. The short weekday in English: \`'Mon'\` (UTC).

- \`shortWeekday('2026-01-26')\` → \`"Mon"\`
- \`shortWeekday('2026-01-25')\` → \`"Sun"\``, hi: `Function \`shortWeekday\` likho. English mein chhota weekday: \`'Mon'\` (UTC).

- \`shortWeekday('2026-01-26')\` → \`"Mon"\`
- \`shortWeekday('2026-01-25')\` → \`"Sun"\`` }, starter: `function shortWeekday(text) {
  
}`, solution: `function shortWeekday(text) {
  return new Date(text).toLocaleDateString('en-US', {
    weekday: 'short',
    timeZone: 'UTC',
  });
}`, test: `return jsx({"f":"shortWeekday","args":["'2026-01-26'","'2026-01-25'"]},["\\"Mon\\"","\\"Sun\\""]);` } },
    { exercise: { task: { en: 'Write the function `monthNames`. The names of all 12 months in a language, with a loop.', hi: 'Function `monthNames` likho. Ek language mein saare 12 months ke naam, loop se.' }, starter: `function monthNames(language) {
  
}`, solution: `function monthNames(language) {
  return Array.from({ length: 12 }, (_, m) =>
    new Date(Date.UTC(2026, m, 1)).toLocaleDateString(language, {
      month: 'long',
      timeZone: 'UTC',
    }),
  );
}`, test: `return jsx({"f":"monthNames","args":["'en'","'fr'"]},["[\\"January\\", \\"February\\", \\"March\\", \\"April\\", \\"May\\", \\"June\\", \\"July\\", \\"August\\", \\"September\\", \\"October\\", \\"November\\", \\"December\\"]","[\\"janvier\\", \\"février\\", \\"mars\\", \\"avril\\", \\"mai\\", \\"juin\\", \\"juillet\\", \\"août\\", \\"septembre\\", \\"octobre\\", \\"novembre\\", \\"décembre\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`timeInCity\`. A moment (ISO text) as time \`'10:00'\` in a time zone, 24 hours (\`en-GB\`).

- \`timeInCity('2026-01-26T04:30:00Z', 'Asia/Kolkata')\` → \`"10:00"\`
- \`timeInCity('2026-01-26T04:30:00Z', 'Asia/Tokyo')\` → \`"13:30"\``, hi: `Function \`timeInCity\` likho. Ek pal (ISO text) kisi time zone mein \`'10:00'\`, 24 ghante (\`en-GB\`).

- \`timeInCity('2026-01-26T04:30:00Z', 'Asia/Kolkata')\` → \`"10:00"\`
- \`timeInCity('2026-01-26T04:30:00Z', 'Asia/Tokyo')\` → \`"13:30"\`` }, starter: `function timeInCity(iso, zone) {
  
}`, solution: `function timeInCity(iso, zone) {
  return new Date(iso).toLocaleTimeString('en-GB', {
    timeZone: zone,
    hour: '2-digit',
    minute: '2-digit',
  });
}`, test: `return jsx({"f":"timeInCity","args":["'2026-01-26T04:30:00Z', 'Asia/Kolkata'","'2026-01-26T04:30:00Z', 'Asia/Tokyo'","'2026-01-26T04:30:00Z', 'UTC'"]},["\\"10:00\\"","\\"13:30\\"","\\"04:30\\""]);` } },
    { quiz: [{ q: { en: 'Your server stores times. In which form?', hi: 'Tumhara server time store karta hai. Kis roop mein?' }, options: [{ en: 'ISO text in UTC, for example `2026-01-26T04:30:00Z`', hi: 'UTC mein ISO text, jaise `2026-01-26T04:30:00Z`' }, { en: 'As shown to the user', hi: 'Jaise user ko dikhta hai' }, `\`'26 Jan 10 am'\``], answer: 0, why: { en: 'Store in UTC, translate into the local time only when showing.', hi: 'UTC mein store karo, dikhate waqt hi local time mein badlo.' } }] },
  ],
};
