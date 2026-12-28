export default {
  id: 'js-hunt-clean2',
  title: { en: 'Bug hunt: not cleaned up (2)', hi: 'Bug hunt: Saaf nahi kiya (2)' },
  blocks: [
    { exercise: { task: { en: `**Bug report.** \`priceItems\`: \`'Tea 15, Bun 20'\` becomes \`{ Tea: 15, Bun: 20 }\`.

\`priceItems('Tea 15, Bun 20')\` gives \`{ Tea: "15", Bun: "20" }\`. It should give \`{ Tea: 15, Bun: 20 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`priceItems\`: \`'Tea 15, Bun 20'\` se \`{ Tea: 15, Bun: 20 }\`.

\`priceItems('Tea 15, Bun 20')\` \`{ Tea: "15", Bun: "20" }\` deta hai. Hona chahiye \`{ Tea: 15, Bun: 20 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function priceItems(text) {
  return Object.fromEntries(
    [...text.matchAll(/([A-Za-z]+) (\\d+)/g)].map(([, n, p]) => [n, p]),
  );
}`, solution: `function priceItems(text) {
  return Object.fromEntries(
    [...text.matchAll(/([A-Za-z]+) (\\d+)/g)].map(([, n, p]) => [
      n,
      Number(p),
    ]),
  );
}`, test: `return jsx({"f":"priceItems","args":["'Tea 15, Bun 20'","''"]},[["{ Tea: 15, Bun: 20 }","{ Bun: 20, Tea: 15 }"],"{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`invoiceNumber\`: Invoice numbers \`INV-2026-0007\`: give the next one; in a new \`year\` it starts with 0001.

\`invoiceNumber('INV-2026-0007', 2026)\` gives \`"INV-2026-00071"\`. It should give \`"INV-2026-0008"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`invoiceNumber\`: Invoice numbers \`INV-2026-0007\`: agla do; naye \`year\` mein 0001 se.

\`invoiceNumber('INV-2026-0007', 2026)\` \`"INV-2026-00071"\` deta hai. Hona chahiye \`"INV-2026-0008"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function invoiceNumber(last, year) {
  const [, y, n] = last.split('-');
  return \`INV-\${year}-\${String(Number(y) === year ? n + 1 : 1).padStart(4, '0')}\`;
}`, solution: `function invoiceNumber(last, year) {
  const [, y, n] = last.split('-');
  return \`INV-\${year}-\${String(Number(y) === year ? Number(n) + 1 : 1).padStart(4, '0')}\`;
}`, test: `return jsx({"f":"invoiceNumber","args":["'INV-2026-0007', 2026","'INV-2025-0412', 2026","'INV-2026-0999', 2026"]},["\\"INV-2026-0008\\"","\\"INV-2026-0001\\"","\\"INV-2026-1000\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`trackingCheck\`: Tracking numbers: two letters, eight digits, check digit = sum of the digits % 10. Valid?

\`trackingCheck('IN123456786')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`trackingCheck\`: Tracking numbers: do letters, aath digits, check digit = digits ka jod % 10. Valid?

\`trackingCheck('IN123456786')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function trackingCheck(t) {
  return (
    /^[A-Z]{2}\\d{9}$/.test(t) &&
    [...t.slice(2, 10)].reduce((s, d) => s + d, 0) % 10 === Number(t.at(-1))
  );
}`, solution: `function trackingCheck(t) {
  return (
    /^[A-Z]{2}\\d{9}$/.test(t) &&
    [...t.slice(2, 10)].reduce((s, d) => s + Number(d), 0) % 10 ===
      Number(t.at(-1))
  );
}`, test: `return jsx({"f":"trackingCheck","args":["'IN123456786'","'IN123456785'","'X1'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`dateParts\`: \`'2026-01-15'\` in any text: \`{ year, month, day }\` as numbers, or null.

\`dateParts('on 2026-01-15 at')\` gives \`{ year: "2026", month: 1, day: 15 }\`. It should give \`{ year: 2026, month: 1, day: 15 }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`dateParts\`: Kisi text mein \`'2026-01-15'\`: \`{ year, month, day }\` numbers mein, ya null.

\`dateParts('on 2026-01-15 at')\` \`{ year: "2026", month: 1, day: 15 }\` deta hai. Hona chahiye \`{ year: 2026, month: 1, day: 15 }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function dateParts(text) {
  const m = text.match(/(\\d{4})-(\\d\\d)-(\\d\\d)/);
  return m ? { year: m[1], month: Number(m[2]), day: Number(m[3]) } : null;
}`, solution: `function dateParts(text) {
  const m = text.match(/(\\d{4})-(\\d\\d)-(\\d\\d)/);
  return m
    ? { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) }
    : null;
}`, test: `return jsx({"f":"dateParts","args":["'on 2026-01-15 at'","'no date'"]},[["{ year: 2026, month: 1, day: 15 }","{ day: 15, month: 1, year: 2026 }"],"null"]);` } },
    { exercise: { task: { en: `**Bug report.** \`extractMails\`: All e-mail addresses in a text, small letters, each once.

\`extractMails('Asha@mail.in, dev@x.org and asha@mail.in')\` gives \`["Asha@mail.in", "dev@x.org", "asha@mail.in"]\`. It should give \`["asha@mail.in", "dev@x.org"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`extractMails\`: Text ke saare e-mail, chhote akshar, har ek ek baar.

\`extractMails('Asha@mail.in, dev@x.org and asha@mail.in')\` \`["Asha@mail.in", "dev@x.org", "asha@mail.in"]\` deta hai. Hona chahiye \`["asha@mail.in", "dev@x.org"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function extractMails(text) {
  return [
    ...new Set(
      (text.match(/[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+/g) ?? []).map((m) => m),
    ),
  ];
}`, solution: `function extractMails(text) {
  return [
    ...new Set(
      (text.match(/[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+/g) ?? []).map((m) =>
        m.toLowerCase(),
      ),
    ),
  ];
}`, test: `return jsx({"f":"extractMails","args":["'Asha@mail.in, dev@x.org and asha@mail.in'","''"]},["[\\"asha@mail.in\\", \\"dev@x.org\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`parseKeyValues\`: \`'a=1; b = two ;c='\` → \`{ a: '1', b: 'two', c: '' }\`.

\`parseKeyValues('a=1; b = two ;c=')\` gives \`{ a: "1", " b ": " two ", c: "" }\`. It should give \`{ a: "1", b: "two", c: "" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`parseKeyValues\`: \`'a=1; b = two ;c='\` → \`{ a: '1', b: 'two', c: '' }\`.

\`parseKeyValues('a=1; b = two ;c=')\` \`{ a: "1", " b ": " two ", c: "" }\` deta hai. Hona chahiye \`{ a: "1", b: "two", c: "" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function parseKeyValues(t) {
  return Object.fromEntries(
    t
      .split(';')
      .filter((p) => p.trim())
      .map((p) => p.split('=').map((x) => x)),
  );
}`, solution: `function parseKeyValues(t) {
  return Object.fromEntries(
    t
      .split(';')
      .filter((p) => p.trim())
      .map((p) => p.split('=').map((x) => x.trim())),
  );
}`, test: `return jsx({"f":"parseKeyValues","args":["'a=1; b = two ;c='","''"]},["{ a: \\"1\\", b: \\"two\\", c: \\"\\" }","{}"]);` } },
    { exercise: { task: { en: `**Bug report.** \`snakeToCamel\`: Databases like \`student_id\`, JavaScript likes \`studentId\`. Change all keys of a row.

\`snakeToCamel({ student_id: 1, first_name: 'A' })\` gives \`{ studentid: 1, firstname: "A" }\`. It should give \`{ studentId: 1, firstName: "A" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`snakeToCamel\`: Database ko \`student_id\` pasand, JavaScript ko \`studentId\`. Row ki saari keys badlo.

\`snakeToCamel({ student_id: 1, first_name: 'A' })\` \`{ studentid: 1, firstname: "A" }\` deta hai. Hona chahiye \`{ studentId: 1, firstName: "A" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function snakeToCamel(row) {
  return Object.fromEntries(
    Object.entries(row).map(([k, v]) => [
      k.replace(/_([a-z])/g, (_, c) => c),
      v,
    ]),
  );
}`, solution: `function snakeToCamel(row) {
  return Object.fromEntries(
    Object.entries(row).map(([k, v]) => [
      k.replace(/_([a-z])/g, (_, c) => c.toUpperCase()),
      v,
    ]),
  );
}`, test: `return jsx({"f":"snakeToCamel","args":["{ student_id: 1, first_name: 'A' }","{ id: 5 }"]},[["{ studentId: 1, firstName: \\"A\\" }","{ firstName: \\"A\\", studentId: 1 }"],"{ id: 5 }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`ageOn\`: The age in full years on a day: \`('2000-05-20', '2026-05-19')\` gives 25.

\`ageOn('2000-05-20', '2026-05-19')\` gives \`26\`. It should give \`25\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`ageOn\`: Kisi din poore saal mein umar: \`('2000-05-20', '2026-05-19')\` se 25.

\`ageOn('2000-05-20', '2026-05-19')\` \`26\` deta hai. Hona chahiye \`25\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function ageOn(birth, day) {
  const [y, m, d] = birth.split('-');
  const [Y, M, D] = day.split('-').map(Number);
  return Y - y - (M < m || (M === m && D < d) ? 1 : 0);
}`, solution: `function ageOn(birth, day) {
  const [y, m, d] = birth.split('-').map(Number);
  const [Y, M, D] = day.split('-').map(Number);
  return Y - y - (M < m || (M === m && D < d) ? 1 : 0);
}`, test: `return jsx({"f":"ageOn","args":["'2000-05-20', '2026-05-19'","'2000-05-20', '2026-05-20'","'2010-12-31', '2026-01-01'"]},["25","26","15"]);` } },
    { exercise: { task: { en: `**Bug report.** \`indianShort\`: 150000 → \`'1.5 L'\`, 23000000 → \`'2.3 Cr'\`, 4500 → \`'4.5 K'\`.

\`indianShort(80)\` gives \`80\`. It should give \`"80"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`indianShort\`: 150000 → \`'1.5 L'\`, 23000000 → \`'2.3 Cr'\`, 4500 → \`'4.5 K'\`.

\`indianShort(80)\` \`80\` deta hai. Hona chahiye \`"80"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function indianShort(n) {
  for (const [v, s] of [
    [1e7, 'Cr'],
    [1e5, 'L'],
    [1e3, 'K'],
  ])
    if (n >= v) return \`\${Math.floor((n / v) * 10) / 10} \${s}\`;
  return n;
}`, solution: `function indianShort(n) {
  for (const [v, s] of [
    [1e7, 'Cr'],
    [1e5, 'L'],
    [1e3, 'K'],
  ])
    if (n >= v) return \`\${Math.floor((n / v) * 10) / 10} \${s}\`;
  return String(n);
}`, test: 'return jsx({"f":"indianShort","args":["150000","23000000","4500","80"]},["\\"1.5 L\\"","\\"2.3 Cr\\"","\\"4.5 K\\"","\\"80\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`shortNumber\`: 1500 → \`'1.5K'\`, 2300000 → \`'2.3M'\`, below 1000 as it is; \`.0\` is left out.

\`shortNumber(999)\` gives \`999\`. It should give \`"999"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`shortNumber\`: 1500 → \`'1.5K'\`, 2300000 → \`'2.3M'\`, 1000 se kam waisa; \`.0\` nahi.

\`shortNumber(999)\` \`999\` deta hai. Hona chahiye \`"999"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function shortNumber(n) {
  for (const [v, s] of [
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ])
    if (n >= v) return \`\${String(Math.floor((n / v) * 10) / 10)}\${s}\`;
  return n;
}`, solution: `function shortNumber(n) {
  for (const [v, s] of [
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ])
    if (n >= v) return \`\${String(Math.floor((n / v) * 10) / 10)}\${s}\`;
  return String(n);
}`, test: 'return jsx({"f":"shortNumber","args":["1500","2300000","999","2000"]},["\\"1.5K\\"","\\"2.3M\\"","\\"999\\"","\\"2K\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`cmpVersions\`: Compare two versions: −1, 0 or 1 (\`'1.10.0'\` is newer than \`'1.9.9'\`).

\`cmpVersions('1.10.0', '1.9.9')\` gives \`-1\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`cmpVersions\`: Do versions milao: −1, 0 ya 1 (\`'1.10.0'\` \`'1.9.9'\` se naya).

\`cmpVersions('1.10.0', '1.9.9')\` \`-1\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function cmpVersions(a, b) {
  const x = a.split('.');
  const y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++)
    if (x[i] !== y[i]) return x[i] > y[i] ? 1 : -1;
  return 0;
}`, solution: `function cmpVersions(a, b) {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++)
    if (x[i] !== y[i]) return x[i] > y[i] ? 1 : -1;
  return 0;
}`, test: `return jsx({"f":"cmpVersions","args":["'1.10.0', '1.9.9'","'2.0.0', '2.0.0'","'0.9.1', '1.0.0'"]},["1","0","-1"]);` } },
    { exercise: { task: { en: `**Bug report.** \`chaptersOf\`: A description with lines \`0:00 Intro\`, \`12:30 Tea\`: \`[[seconds, title]]\`; other lines are ignored.

\`chaptersOf('My video\\n0:00 Intro\\n12:30 Tea\\n1:02:05 End')\` gives \`[["000", "Intro"], ["72030", "Tea"], ["36012005", "End"]]\`. It should give \`[[0, "Intro"], [750, "Tea"], [3725, "End"]]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`chaptersOf\`: Description mein lines \`0:00 Intro\`, \`12:30 Tea\`: \`[[seconds, title]]\`; baaki lines chhodo.

\`chaptersOf('My video\\n0:00 Intro\\n12:30 Tea\\n1:02:05 End')\` \`[["000", "Intro"], ["72030", "Tea"], ["36012005", "End"]]\` deta hai. Hona chahiye \`[[0, "Intro"], [750, "Tea"], [3725, "End"]]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function chaptersOf(t) {
  return [...t.matchAll(/^((?:\\d+:)?\\d+:\\d\\d) (.+)$/gm)].map(
    ([, time, title]) => [
      time.split(':').reduce((s, x) => s * 60 + x, 0),
      title,
    ],
  );
}`, solution: `function chaptersOf(t) {
  return [...t.matchAll(/^((?:\\d+:)?\\d+:\\d\\d) (.+)$/gm)].map(
    ([, time, title]) => [
      time.split(':').reduce((s, x) => s * 60 + Number(x), 0),
      title,
    ],
  );
}`, test: `return jsx({"f":"chaptersOf","args":["'My video\\\\n0:00 Intro\\\\n12:30 Tea\\\\n1:02:05 End'","'none'"]},["[[0, \\"Intro\\"], [750, \\"Tea\\"], [3725, \\"End\\"]]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sameNetwork\`: Do two addresses belong to the same network \`/bits\`?

\`sameNetwork('192.168.1.10', '192.168.1.200', 24)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sameNetwork\`: Kya do addresses same network \`/bits\` mein?

\`sameNetwork('192.168.1.10', '192.168.1.200', 24)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sameNetwork(a, b, bits) {
  const n = (ip) => ip.split('.').reduce((s, p) => s * 256 + p, 0);
  const size = 2 ** (32 - bits);
  return Math.floor(n(a) / size) === Math.floor(n(b) / size);
}`, solution: `function sameNetwork(a, b, bits) {
  const n = (ip) => ip.split('.').reduce((s, p) => s * 256 + Number(p), 0);
  const size = 2 ** (32 - bits);
  return Math.floor(n(a) / size) === Math.floor(n(b) / size);
}`, test: `return jsx({"f":"sameNetwork","args":["'192.168.1.10', '192.168.1.200', 24","'10.0.0.1', '10.1.0.1', 16","'10.0.0.1', '10.0.0.6', 30"]},["true","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`compareVersions\`: Compares two versions: -1 when \`a\` is older, 1 when newer, 0 when equal. Compare the numbers, not the text!

\`compareVersions('1.9.0', '1.10.0')\` gives \`1\`. It should give \`-1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`compareVersions\`: Do versions compare: \`a\` purana ho toh -1, naya 1, barabar 0. Numbers compare karo, text nahi!

\`compareVersions('1.9.0', '1.10.0')\` \`1\` deta hai. Hona chahiye \`-1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function compareVersions(a, b) {
  const x = a.split('.');
  const y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  }
  return 0;
}`, solution: `function compareVersions(a, b) {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  }
  return 0;
}`, test: `return jsx({"f":"compareVersions","args":["'1.9.0', '1.10.0'","'2.0.0', '1.9.9'","'1.2.3', '1.2.3'"]},["-1","1","0"]);` } },
    { exercise: { task: { en: `**Bug report.** \`sumDurations\`: Add texts such as \`'1:45'\` (hours:minutes): the total in the same form.

\`sumDurations(['1:45', '0:30', '10:00'])\` gives \`"10075051000:00"\`. It should give \`"12:15"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sumDurations\`: \`'1:45'\` (ghante:minutes) jaise texts jodo: total usi form mein.

\`sumDurations(['1:45', '0:30', '10:00'])\` \`"10075051000:00"\` deta hai. Hona chahiye \`"12:15"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sumDurations(list) {
  const all = list.reduce((s, t) => {
    const [h, m] = t.split(':');
    return s + h * 60 + m;
  }, 0);
  return \`\${Math.floor(all / 60)}:\${String(all % 60).padStart(2, '0')}\`;
}`, solution: `function sumDurations(list) {
  const all = list.reduce((s, t) => {
    const [h, m] = t.split(':').map(Number);
    return s + h * 60 + m;
  }, 0);
  return \`\${Math.floor(all / 60)}:\${String(all % 60).padStart(2, '0')}\`;
}`, test: `return jsx({"f":"sumDurations","args":["['1:45', '0:30', '10:00']","[]","['0:05']"]},["\\"12:15\\"","\\"0:00\\"","\\"0:05\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`luhnValid\`: Check a card number: from the right, double every second digit (minus 9 if above 9); the sum must be divisible by 10.

\`luhnValid('4539578763621486')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`luhnValid\`: Card number jaancho: right se har doosra digit dugna (9 se upar ho toh minus 9); jod 10 se bhaag ho.

\`luhnValid('4539578763621486')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function luhnValid(number) {
  let sum = 0;
  const digits = [...number].reverse();
  digits.forEach((d, i) => {
    if (i % 2) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  });
  return sum % 10 === 0;
}`, solution: `function luhnValid(number) {
  let sum = 0;
  const digits = [...number].reverse().map(Number);
  digits.forEach((d, i) => {
    if (i % 2) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  });
  return sum % 10 === 0;
}`, test: `return jsx({"f":"luhnValid","args":["'4539578763621486'","'1234567812345678'","'0'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`addMonths\`: Add months to an ISO date; if the day does not exist, take the last day of the month.

\`addMonths('2026-01-31', 1)\` gives \`"2026-03-02"\`. It should give \`"2026-02-28"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`addMonths\`: ISO date mein mahine jodo; din na ho toh mahine ka aakhri din.

\`addMonths('2026-01-31', 1)\` \`"2026-03-02"\` deta hai. Hona chahiye \`"2026-02-28"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function addMonths(iso, n) {
  const [y, m, d] = iso.split('-');
  const last = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(d, last)))
    .toISOString()
    .slice(0, 10);
}`, solution: `function addMonths(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  const last = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(d, last)))
    .toISOString()
    .slice(0, 10);
}`, test: `return jsx({"f":"addMonths","args":["'2026-01-31', 1","'2026-01-15', 12","'2024-01-31', 1"]},["\\"2026-02-28\\"","\\"2027-01-15\\"","\\"2024-02-29\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`mentionsMe\`: Does a message concern me? \`(text, me, groups)\`: \`@me\`, \`@channel\`, or \`@group\` if I am in it (whole words, any case). \`mia@dev.in\` is not a mention.

\`mentionsMe('Hi @Mia!', 'mia', {})\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`mentionsMe\`: Message mere baare mein? \`(text, me, groups)\`: \`@me\`, \`@channel\`, ya \`@group\` agar main usme (poore words, koi bhi case). \`mia@dev.in\` mention nahi.

\`mentionsMe('Hi @Mia!', 'mia', {})\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function mentionsMe(text, me, groups) {
  const names = [...text.matchAll(/(?<![\\w.])@(\\w+)/g)].map((m) => m[1]);
  return names.some(
    (n) => n === me || n === 'channel' || (groups[n] ?? []).includes(me),
  );
}`, solution: `function mentionsMe(text, me, groups) {
  const names = [...text.toLowerCase().matchAll(/(?<![\\w.])@(\\w+)/g)].map(
    (m) => m[1],
  );
  return names.some(
    (n) => n === me || n === 'channel' || (groups[n] ?? []).includes(me),
  );
}`, test: `return jsx({"f":"mentionsMe","args":["'Hi @Mia!', 'mia', {}","'mail mia@dev.in', 'dev', {}","'@design please look', 'mia', { design: ['mia', 'asha'] }","'@design please look', 'dev', { design: ['mia'] }"]},["true","false","true","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`markdownTable\`: A Markdown table as a list of objects (\`---\` line is skipped, everything trimmed).

\`markdownTable('|name| age|\\n|---|---|\\n| Asha|21 |\\n|Dev |30|')\` gives \`[{ name: " Asha", " age": "21 " }, { name: "Dev ", " age": "30" }]\`. It should give \`[{ name: "Asha", age: "21" }, { name: "Dev", age: "30" }]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`markdownTable\`: Markdown table se objects ki list (\`---\` line chhodo, sab trim).

\`markdownTable('|name| age|\\n|---|---|\\n| Asha|21 |\\n|Dev |30|')\` \`[{ name: " Asha", " age": "21 " }, { name: "Dev ", " age": "30" }]\` deta hai. Hona chahiye \`[{ name: "Asha", age: "21" }, { name: "Dev", age: "30" }]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function markdownTable(t) {
  const [head, , ...rows] = t.split('\\n').map((l) =>
    l
      .replace(/^\\||\\|$/g, '')
      .split('|')
      .map((c) => c),
  );
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}`, solution: `function markdownTable(t) {
  const [head, , ...rows] = t.split('\\n').map((l) =>
    l
      .replace(/^\\||\\|$/g, '')
      .split('|')
      .map((c) => c.trim()),
  );
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}`, test: `return jsx({"f":"markdownTable","args":["'|name| age|\\\\n|---|---|\\\\n| Asha|21 |\\\\n|Dev |30|'","'|a|\\\\n|---|'"]},[["[{ name: \\"Asha\\", age: \\"21\\" }, { name: \\"Dev\\", age: \\"30\\" }]","[{ age: \\"21\\", name: \\"Asha\\" }, { age: \\"30\\", name: \\"Dev\\" }]"],"[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`csvProfile\`: Columns of a table (list of objects): \`{ column: { filled, kinds } }\`: number of filled values and different values.

\`csvProfile([{ a: 1, b: '' }, { a: 1, b: 'x' }])\` gives \`{ a: { filled: 2, kinds: 2 }, b: { filled: 1, kinds: 1 } }\`. It should give \`{ a: { filled: 2, kinds: 1 }, b: { filled: 1, kinds: 1 } }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`csvProfile\`: Table (objects ki list) ke columns: \`{ column: { filled, kinds } }\`: bhari aur alag values ki ginti.

\`csvProfile([{ a: 1, b: '' }, { a: 1, b: 'x' }])\` \`{ a: { filled: 2, kinds: 2 }, b: { filled: 1, kinds: 1 } }\` deta hai. Hona chahiye \`{ a: { filled: 2, kinds: 1 }, b: { filled: 1, kinds: 1 } }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function csvProfile(rows) {
  return Object.fromEntries(
    Object.keys(rows[0]).map((k) => {
      const v = rows.map((r) => r[k]).filter((x) => x !== '' && x != null);
      return [k, { filled: v.length, kinds: v.length }];
    }),
  );
}`, solution: `function csvProfile(rows) {
  return Object.fromEntries(
    Object.keys(rows[0]).map((k) => {
      const v = rows.map((r) => r[k]).filter((x) => x !== '' && x != null);
      return [k, { filled: v.length, kinds: new Set(v).size }];
    }),
  );
}`, test: `return jsx({"f":"csvProfile","args":["[{ a: 1, b: '' }, { a: 1, b: 'x' }]","[{ q: null }]"]},["{ a: { filled: 2, kinds: 1 }, b: { filled: 1, kinds: 1 } }","{ q: { filled: 0, kinds: 0 } }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`badgeText\`: Conference badges: \`'Dr. ASHA RAO'\` → first name big, last name in the second line, titles away: \`'ASHA\\nRao'\`.

\`badgeText('mr. dev kumar singh')\` gives \`"DEV\\nkumar singh"\`. It should give \`"DEV\\nKumar Singh"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`badgeText\`: Conference badges: \`'Dr. ASHA RAO'\` → pehla naam bada, last name doosri line, titles nahi: \`'ASHA\\nRao'\`.

\`badgeText('mr. dev kumar singh')\` \`"DEV\\nkumar singh"\` deta hai. Hona chahiye \`"DEV\\nKumar Singh"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function badgeText(t) {
  const w = t
    .replace(/\\b(dr|mr|mrs|ms|prof)\\.\\s*/gi, '')
    .trim()
    .split(/\\s+/);
  return \`\${w[0].toUpperCase()}\\n\${w
    .slice(1)
    .map((x) => x[0] + x.slice(1).toLowerCase())
    .join(' ')}\`;
}`, solution: `function badgeText(t) {
  const w = t
    .replace(/\\b(dr|mr|mrs|ms|prof)\\.\\s*/gi, '')
    .trim()
    .split(/\\s+/);
  return \`\${w[0].toUpperCase()}\\n\${w
    .slice(1)
    .map((x) => x[0].toUpperCase() + x.slice(1).toLowerCase())
    .join(' ')}\`;
}`, test: `return jsx({"f":"badgeText","args":["'Dr. ASHA RAO'","'mr. dev kumar singh'"]},["\\"ASHA\\\\nRao\\"","\\"DEV\\\\nKumar Singh\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`answerSame\`: Compare typed answers kindly: spaces at the edges, double spaces, case and a point at the end don't matter; a number may be written \`5\`, \`5.0\`.

\`answerSame(' New  Delhi. ', 'new delhi')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`answerSame\`: Typed answers narmi se: kinare ke spaces, double spaces, case, ant ka point nahi ginta; number \`5\`, \`5.0\` same.

\`answerSame(' New  Delhi. ', 'new delhi')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function answerSame(a, b) {
  const n = (t) => {
    const s = t.toLowerCase().replace(/\\s+/g, ' ').replace(/\\.$/, '');
    return s !== '' && !Number.isNaN(Number(s)) ? String(Number(s)) : s;
  };
  return n(a) === n(b);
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
    { exercise: { task: { en: `**Bug report.** \`passwordScore\`: One point each: at least 8 signs, a small letter, a big letter, a digit, another sign.

\`passwordScore('Abc123!x')\` gives \`4\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`passwordScore\`: Ek-ek point: kam se kam 8 signs, chhota akshar, bada akshar, digit, koi aur sign.

\`passwordScore('Abc123!x')\` \`4\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function passwordScore(p) {
  let score = 0;
  if (p.length >= 8) score++;
  if (p !== p.toUpperCase()) score++;
  if (p !== p) score++;
  if ([...p].some((c) => c >= '0' && c <= '9')) score++;
  if ([...p].some((c) => !/[a-zA-Z0-9]/.test(c))) score++;
  return score;
}`, solution: `function passwordScore(p) {
  let score = 0;
  if (p.length >= 8) score++;
  if (p !== p.toUpperCase()) score++;
  if (p !== p.toLowerCase()) score++;
  if ([...p].some((c) => c >= '0' && c <= '9')) score++;
  if ([...p].some((c) => !/[a-zA-Z0-9]/.test(c))) score++;
  return score;
}`, test: `return jsx({"f":"passwordScore","args":["'Abc123!x'","'abc'","'12345678'"]},["5","1","2"]);` } },
    { exercise: { task: { en: `**Bug report.** \`timesheet\`: Stamps \`['09:00', '13:00', '14:00', '18:30']\` in, out, in, out: worked time as \`'8:30'\`; odd number: \`'open'\`.

\`timesheet(['09:00', '13:00', '14:00', '18:30'])\` gives \`"NaN:NaN"\`. It should give \`"8:30"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`timesheet\`: Stamps \`['09:00', '13:00', '14:00', '18:30']\` in, out, in, out: kaam \`'8:30'\`; odd ginti: \`'open'\`.

\`timesheet(['09:00', '13:00', '14:00', '18:30'])\` \`"NaN:NaN"\` deta hai. Hona chahiye \`"8:30"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function timesheet(s) {
  if (s.length % 2) return 'open';
  const m = s
    .map((t) => {
      const [h, x] = t.split(':');
      return h * 60 + x;
    })
    .reduce((a, x, i) => a + (i % 2 ? x : -x), 0);
  return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
}`, solution: `function timesheet(s) {
  if (s.length % 2) return 'open';
  const m = s
    .map((t) => {
      const [h, x] = t.split(':').map(Number);
      return h * 60 + x;
    })
    .reduce((a, x, i) => a + (i % 2 ? x : -x), 0);
  return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
}`, test: `return jsx({"f":"timesheet","args":["['09:00', '13:00', '14:00', '18:30']","['09:00']","[]"]},["\\"8:30\\"","\\"open\\"","\\"0:00\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`trends\`: What is talked about? \`messages\` = \`[{ text, minutes }]\` (age). A hashtag (any case) counts 3 points in messages of the last hour, 1 in older ones, once per message. The three best as texts \`#goa\`, equal: alphabetically.

\`trends([{ text: '#Goa #goa', minutes: 5 }, { text: '#rain', minutes: 90 }, { text: '#rain #tea', minutes: 100 }, { text: '#cat', minutes: 500 }])\` gives \`["#goa", "#Goa", "#rain"]\`. It should give \`["#goa", "#rain", "#cat"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`trends\`: Kiski baat ho rahi hai? \`messages\` = \`[{ text, minutes }]\` (umar). Hashtag (koi bhi case) pichle ghante ke messages mein 3 points, purane mein 1, har message ek baar. Sabse achhe teen \`#goa\`, barabar: alphabetically.

\`trends([{ text: '#Goa #goa', minutes: 5 }, { text: '#rain', minutes: 90 }, { text: '#rain #tea', minutes: 100 }, { text: '#cat', minutes: 500 }])\` \`["#goa", "#Goa", "#rain"]\` deta hai. Hona chahiye \`["#goa", "#rain", "#cat"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function trends(messages) {
  const n = new Map();
  for (const { text, minutes } of messages)
    for (const t of new Set(text.match(/#\\w+/g)))
      n.set(t, (n.get(t) ?? 0) + (minutes <= 60 ? 3 : 1));
  return [...n]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([t]) => t);
}`, solution: `function trends(messages) {
  const n = new Map();
  for (const { text, minutes } of messages)
    for (const t of new Set(text.toLowerCase().match(/#\\w+/g)))
      n.set(t, (n.get(t) ?? 0) + (minutes <= 60 ? 3 : 1));
  return [...n]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([t]) => t);
}`, test: `return jsx({"f":"trends","args":["[{ text: '#Goa #goa', minutes: 5 }, { text: '#rain', minutes: 90 }, { text: '#rain #tea', minutes: 100 }, { text: '#cat', minutes: 500 }]","[]"]},["[\\"#goa\\", \\"#rain\\", \\"#cat\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`addressOf\`: An address from a title: \`Tea & Milk: 5 Tips!\` → \`tea-milk-5-tips\`; accents away (\`é\` → \`e\`), at most \`max\` signs, cut only between words.

\`addressOf('Tea & Milk: 5 Tips!', 50)\` gives \`"ea-ilk-5-ips"\`. It should give \`"tea-milk-5-tips"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`addressOf\`: Title se address: \`Tea & Milk: 5 Tips!\` → \`tea-milk-5-tips\`; accents hatao (\`é\` → \`e\`), max \`max\` signs, sirf words ke beech kaato.

\`addressOf('Tea & Milk: 5 Tips!', 50)\` \`"ea-ilk-5-ips"\` deta hai. Hona chahiye \`"tea-milk-5-tips"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function addressOf(title, max) {
  const s = title
    .normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '')

    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (s.length <= max) return s;
  const cut = s.slice(0, max + 1);
  return cut.includes('-')
    ? cut.slice(0, cut.lastIndexOf('-'))
    : s.slice(0, max);
}`, solution: `function addressOf(title, max) {
  const s = title
    .normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (s.length <= max) return s;
  const cut = s.slice(0, max + 1);
  return cut.includes('-')
    ? cut.slice(0, cut.lastIndexOf('-'))
    : s.slice(0, max);
}`, test: `return jsx({"f":"addressOf","args":["'Tea & Milk: 5 Tips!', 50","'Café crème at home', 12","'  ', 9"]},["\\"tea-milk-5-tips\\"","\\"cafe-creme\\"","\\"\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`searchRank\`: Points for a search word: 3 if the name begins with it, 2 if it contains it, 1 if only the text contains it. Names sorted by points (then alphabetically), 0 points left out.

\`searchRank([{ name: 'Tea cup', text: '' }, { name: 'Green tea', text: '' }, { name: 'Mug', text: 'for tea' }, { name: 'Pen', text: '' }], 'tea')\` gives \`["Green tea", "Mug"]\`. It should give \`["Tea cup", "Green tea", "Mug"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`searchRank\`: Search word ke points: naam usse shuru 3, naam mein 2, sirf text mein 1. Points se sorted naam (phir alphabetically), 0 chhodo.

\`searchRank([{ name: 'Tea cup', text: '' }, { name: 'Green tea', text: '' }, { name: 'Mug', text: 'for tea' }, { name: 'Pen', text: '' }], 'tea')\` \`["Green tea", "Mug"]\` deta hai. Hona chahiye \`["Tea cup", "Green tea", "Mug"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function searchRank(l, q) {
  const p = (x) => {
    const n = x.name;
    return n.startsWith(q)
      ? 3
      : n.includes(q)
        ? 2
        : x.text.toLowerCase().includes(q)
          ? 1
          : 0;
  };
  return l
    .filter(p)
    .sort((a, b) => p(b) - p(a) || a.name.localeCompare(b.name))
    .map((x) => x.name);
}`, solution: `function searchRank(l, q) {
  const p = (x) => {
    const n = x.name.toLowerCase();
    return n.startsWith(q)
      ? 3
      : n.includes(q)
        ? 2
        : x.text.toLowerCase().includes(q)
          ? 1
          : 0;
  };
  return l
    .filter(p)
    .sort((a, b) => p(b) - p(a) || a.name.localeCompare(b.name))
    .map((x) => x.name);
}`, test: `return jsx({"f":"searchRank","args":["[{ name: 'Tea cup', text: '' }, { name: 'Green tea', text: '' }, { name: 'Mug', text: 'for tea' }, { name: 'Pen', text: '' }], 'tea'","[], 'x'"]},["[\\"Tea cup\\", \\"Green tea\\", \\"Mug\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`workTime\`: Text for a job in a CV: \`(from, to)\` as \`'2023-04'\`, \`to\` may be \`null\` = today is \`'2026-12'\`; both months count: \`1 yr 3 mos\`, \`2 yrs\`, \`5 mos\`, \`1 mo\`.

\`workTime('2023-04', '2024-06')\` gives \`"100 yrs 3 mos"\`. It should give \`"1 yr 3 mos"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`workTime\`: CV mein job ka text: \`(from, to)\` \`'2023-04'\` jaisa, \`to\` \`null\` = aaj \`'2026-12'\`; dono mahine ginte hain: \`1 yr 3 mos\`, \`2 yrs\`, \`5 mos\`, \`1 mo\`.

\`workTime('2023-04', '2024-06')\` \`"100 yrs 3 mos"\` deta hai. Hona chahiye \`"1 yr 3 mos"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function workTime(from, to) {
  const months = (t) => {
    const [y, m] = t.split('-');
    return y * 12 + m;
  };
  const n = months(to ?? '2026-12') - months(from) + 1;
  const y = Math.floor(n / 12);
  const m = n % 12;
  return [
    y && \`\${y} yr\${y > 1 ? 's' : ''}\`,
    m && \`\${m} mo\${m > 1 ? 's' : ''}\`,
  ]
    .filter(Boolean)
    .join(' ');
}`, solution: `function workTime(from, to) {
  const months = (t) => {
    const [y, m] = t.split('-').map(Number);
    return y * 12 + m;
  };
  const n = months(to ?? '2026-12') - months(from) + 1;
  const y = Math.floor(n / 12);
  const m = n % 12;
  return [
    y && \`\${y} yr\${y > 1 ? 's' : ''}\`,
    m && \`\${m} mo\${m > 1 ? 's' : ''}\`,
  ]
    .filter(Boolean)
    .join(' ');
}`, test: `return jsx({"f":"workTime","args":["'2023-04', '2024-06'","'2024-01', '2025-12'","'2026-12', null","'2026-08', null"]},["\\"1 yr 3 mos\\"","\\"2 yrs\\"","\\"1 mo\\"","\\"5 mos\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`fitsRange\`: Does a version fit \`'^1.2.3'\`, \`'~1.2.3'\` or \`'1.2.3'\`? (major above 0)

\`fitsRange('1.9.0', '^1.2.3')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fitsRange\`: Kya version \`'^1.2.3'\`, \`'~1.2.3'\` ya \`'1.2.3'\` mein fit? (major 0 se upar)

\`fitsRange('1.9.0', '^1.2.3')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fitsRange(version, range) {
  const v = version.split('.').map(Number);
  const r = range.replace(/^[\\^~]/, '').split('.');
  const notOlder =
    v[0] !== r[0]
      ? v[0] > r[0]
      : v[1] !== r[1]
        ? v[1] > r[1]
        : v[2] >= r[2];
  if (range[0] === '^') return v[0] === r[0] && notOlder;
  if (range[0] === '~') return v[0] === r[0] && v[1] === r[1] && notOlder;
  return version === range;
}`, solution: `function fitsRange(version, range) {
  const v = version.split('.').map(Number);
  const r = range
    .replace(/^[\\^~]/, '')
    .split('.')
    .map(Number);
  const notOlder =
    v[0] !== r[0]
      ? v[0] > r[0]
      : v[1] !== r[1]
        ? v[1] > r[1]
        : v[2] >= r[2];
  if (range[0] === '^') return v[0] === r[0] && notOlder;
  if (range[0] === '~') return v[0] === r[0] && v[1] === r[1] && notOlder;
  return version === range;
}`, test: `return jsx({"f":"fitsRange","args":["'1.9.0', '^1.2.3'","'2.0.0', '^1.2.3'","'1.2.9', '~1.2.3'","'1.3.0', '~1.2.3'","'1.2.2', '^1.2.3'","'1.2.3', '1.2.3'"]},["true","false","true","false","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`chaseStep\`: How does a monster find you? \`map\` = texts (\`#\` wall), monster and player \`[x, y]\`. Give the first step \`[x, y]\` of a shortest way (breadth-first from the **player**; among equal ones the order up, right, down, left); no way: stay.

\`chaseStep(['.....', '.###.', '.....'], [0, 0], [4, 2])\` gives \`[0, 0]\`. It should give \`[1, 0]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`chaseStep\`: Monster tumhe kaise dhoondhe? \`map\` = texts (\`#\` deewar), monster aur player \`[x, y]\`. Sabse chhote raaste ka pehla step \`[x, y]\` (**player** se breadth-first; barabar mein order upar, daayein, neeche, baayein); raasta nahi: wahin.

\`chaseStep(['.....', '.###.', '.....'], [0, 0], [4, 2])\` \`[0, 0]\` deta hai. Hona chahiye \`[1, 0]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function chaseStep(map, [mx, my], [px, py]) {
  const far = new Map([[\`\${px},\${py}\`, 0]]);
  const list = [[px, py]];
  const near = ([x, y]) =>
    [
      [x, y - 1],
      [x + 1, y],
      [x, y + 1],
      [x - 1, y],
    ].filter(([a, b]) => map[b]?.[a] && map[b][a] !== '#');
  for (const p of list)
    for (const q of near(p))
      if (!far.has(String(q))) {
        far.set(String(q), far.get(p) + 1);
        list.push(q);
      }
  const here = far.get(\`\${mx},\${my}\`);
  if (!here) return [mx, my];
  return near([mx, my]).find((q) => far.get(String(q)) === here - 1);
}`, solution: `function chaseStep(map, [mx, my], [px, py]) {
  const far = new Map([[\`\${px},\${py}\`, 0]]);
  const list = [[px, py]];
  const near = ([x, y]) =>
    [
      [x, y - 1],
      [x + 1, y],
      [x, y + 1],
      [x - 1, y],
    ].filter(([a, b]) => map[b]?.[a] && map[b][a] !== '#');
  for (const p of list)
    for (const q of near(p))
      if (!far.has(String(q))) {
        far.set(String(q), far.get(String(p)) + 1);
        list.push(q);
      }
  const here = far.get(\`\${mx},\${my}\`);
  if (!here) return [mx, my];
  return near([mx, my]).find((q) => far.get(String(q)) === here - 1);
}`, test: `return jsx({"f":"chaseStep","args":["['.....', '.###.', '.....'], [0, 0], [4, 2]","['.#.', '.#.'], [0, 0], [2, 0]","['...'], [0, 0], [2, 0]"]},["[1, 0]","[0, 0]","[1, 0]"]);` } },
  ],
};
