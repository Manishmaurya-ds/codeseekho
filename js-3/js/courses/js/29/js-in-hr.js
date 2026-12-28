export default {
  id: 'js-in-hr',
  title: { en: 'Offices, HR, payroll', hi: 'Offices, HR, payroll' },
  blocks: [
    { exercise: { task: { en: `Write the function \`netSalary\`. Gross minus 12 % provident fund of the basic (half of the gross), minus 200 tax if the gross is over 15000.

- \`netSalary(50000)\` → \`46800\`
- \`netSalary(14000)\` → \`13160\``, hi: `Function \`netSalary\` likho. Gross minus basic (gross ka aadha) ka 12 % provident fund, minus 200 tax agar gross 15000 se zyada.

- \`netSalary(50000)\` → \`46800\`
- \`netSalary(14000)\` → \`13160\`` }, starter: `function netSalary(gross) {
  
}`, solution: `function netSalary(gross) {
  return gross - gross * 0.5 * 0.12 - (gross > 15000 ? 200 : 0);
}`, test: 'return jsx({"f":"netSalary","args":["50000","14000"]},["46800","13160"]);' } },
    { exercise: { task: { en: `Write the function \`payForDays\`. Monthly salary, days of the month, unpaid days: rounded.

- \`payForDays(30000, 30, 2)\` → \`28000\`
- \`payForDays(31000, 31, 0)\` → \`31000\``, hi: `Function \`payForDays\` likho. Monthly salary, mahine ke din, bina paise ke din: rounded.

- \`payForDays(30000, 30, 2)\` → \`28000\`
- \`payForDays(31000, 31, 0)\` → \`31000\`` }, starter: `function payForDays(salary, days, unpaid) {
  
}`, solution: `function payForDays(salary, days, unpaid) {
  return Math.round((salary * (days - unpaid)) / days);
}`, test: 'return jsx({"f":"payForDays","args":["30000, 30, 2","31000, 31, 0"]},["28000","31000"]);' } },
    { exercise: { task: { en: `Write the function \`overtimePay\`. Hours per week: up to 40 normal, then × 1.5, from 50 on × 2.

- \`overtimePay(38, 100)\` → \`3800\`
- \`overtimePay(45, 100)\` → \`4750\``, hi: `Function \`overtimePay\` likho. Hafte ke ghante: 40 tak normal, phir × 1.5, 50 se × 2.

- \`overtimePay(38, 100)\` → \`3800\`
- \`overtimePay(45, 100)\` → \`4750\`` }, starter: `function overtimePay(h, rate) {
  
}`, solution: `function overtimePay(h, rate) {
  return (
    rate *
    (Math.min(h, 40) +
      Math.max(0, Math.min(h, 50) - 40) * 1.5 +
      Math.max(0, h - 50) * 2)
  );
}`, test: 'return jsx({"f":"overtimePay","args":["38, 100","45, 100","55, 100"]},["3800","4750","6500"]);' } },
    { exercise: { task: { en: `Write the function \`leaveLeft\`. Leave days of the year \`perMonth\` × months worked + carried over (at most 5), minus taken.

- \`leaveLeft(2, 6, 8, 4)\` → \`13\`
- \`leaveLeft(1.5, 12, 0, 20)\` → \`-2\``, hi: `Function \`leaveLeft\` likho. Saal ki chhutti \`perMonth\` × kaam ke mahine + pichhli (zyada se zyada 5), minus li hui.

- \`leaveLeft(2, 6, 8, 4)\` → \`13\`
- \`leaveLeft(1.5, 12, 0, 20)\` → \`-2\`` }, starter: `function leaveLeft(perMonth, months, carried, taken) {
  
}`, solution: `function leaveLeft(perMonth, months, carried, taken) {
  return perMonth * months + Math.min(5, carried) - taken;
}`, test: 'return jsx({"f":"leaveLeft","args":["2, 6, 8, 4","1.5, 12, 0, 20"]},["13","-2"]);' } },
    { exercise: { task: { en: `Write the function \`timesheet\`. Stamps \`['09:00', '13:00', '14:00', '18:30']\` in, out, in, out: worked time as \`'8:30'\`; odd number: \`'open'\`.

- \`timesheet(['09:00', '13:00', '14:00', '18:30'])\` → \`"8:30"\`
- \`timesheet(['09:00'])\` → \`"open"\``, hi: `Function \`timesheet\` likho. Stamps \`['09:00', '13:00', '14:00', '18:30']\` in, out, in, out: kaam \`'8:30'\`; odd ginti: \`'open'\`.

- \`timesheet(['09:00', '13:00', '14:00', '18:30'])\` → \`"8:30"\`
- \`timesheet(['09:00'])\` → \`"open"\`` }, starter: `function timesheet(s) {
  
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
    { exercise: { task: { en: `Write the function \`orgChart\`. People \`{ name, boss }\`: how many are below each one altogether (also indirectly)?

- \`orgChart([{ name: 'A', boss: null }, { name: 'B', boss: 'A' }, { name: 'C', boss: 'B' }])\` → \`{ A: 2, B: 1, C: 0 }\`
- \`orgChart([])\` → \`{}\``, hi: `Function \`orgChart\` likho. Log \`{ name, boss }\`: har ek ke neeche kul kitne (indirect bhi)?

- \`orgChart([{ name: 'A', boss: null }, { name: 'B', boss: 'A' }, { name: 'C', boss: 'B' }])\` → \`{ A: 2, B: 1, C: 0 }\`
- \`orgChart([])\` → \`{}\`` }, starter: `function orgChart(l) {
  
}`, solution: `function orgChart(l) {
  const count = (n) =>
    l
      .filter((p) => p.boss === n)
      .reduce((s, p) => s + 1 + count(p.name), 0);
  return Object.fromEntries(l.map((p) => [p.name, count(p.name)]));
}`, test: `return jsx({"f":"orgChart","args":["[{ name: 'A', boss: null }, { name: 'B', boss: 'A' }, { name: 'C', boss: 'B' }]","[]"]},["{ A: 2, B: 1, C: 0 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`shortlist\`. Applicants \`{ name, skills, years }\`: points = found skills × 2 + years (max. 5); only with all \`must\` skills; best first.

- \`shortlist([], ['js'], [])\` → \`[]\``, hi: `Function \`shortlist\` likho. Applicants \`{ name, skills, years }\`: points = mile skills × 2 + saal (max. 5); sirf saari \`must\` skills wale; best pehle.

- \`shortlist([], ['js'], [])\` → \`[]\`` }, starter: `function shortlist(l, must, nice) {
  
}`, solution: `function shortlist(l, must, nice) {
  return l
    .filter((a) => must.every((m) => a.skills.includes(m)))
    .map((a) => [
      a.name,
      [...must, ...nice].filter((s) => a.skills.includes(s)).length * 2 +
        Math.min(5, a.years),
    ])
    .sort((a, b) => b[1] - a[1]);
}`, test: `return jsx({"f":"shortlist","args":["[{ name: 'A', skills: ['js', 'sql'], years: 1 }, { name: 'B', skills: ['js'], years: 9 }, { name: 'C', skills: ['sql'], years: 9 }], ['js'], ['sql', 'css']","[], ['js'], []"]},["[[\\"B\\", 7], [\\"A\\", 5]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`interviewSlots\`. Free hours of several people: hours that suit everybody.

- \`interviewSlots([[9, 10, 14], [10, 14, 15], [14, 10]])\` → \`[10, 14]\`
- \`interviewSlots([[9], [10]])\` → \`[]\``, hi: `Function \`interviewSlots\` likho. Kai logon ke khaali ghante: sabko suit karne wale.

- \`interviewSlots([[9, 10, 14], [10, 14, 15], [14, 10]])\` → \`[10, 14]\`
- \`interviewSlots([[9], [10]])\` → \`[]\`` }, starter: `function interviewSlots(l) {
  
}`, solution: `function interviewSlots(l) {
  return l[0].filter((h) => l.every((p) => p.includes(h)));
}`, test: 'return jsx({"f":"interviewSlots","args":["[[9, 10, 14], [10, 14, 15], [14, 10]]","[[9], [10]]"]},["[10, 14]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`birthdaysSoon\`. People \`{ name, born }\`: who has a birthday within \`days\` days from \`today\` (also over New Year)? Soonest first.

- \`birthdaysSoon([], '2026-01-01', 5)\` → \`[]\``, hi: `Function \`birthdaysSoon\` likho. Log \`{ name, born }\`: \`today\` se \`days\` din mein kiska birthday (New Year paar bhi)? Jaldi wala pehle.

- \`birthdaysSoon([], '2026-01-01', 5)\` → \`[]\`` }, starter: `function birthdaysSoon(l, today, days) {
  
}`, solution: `function birthdaysSoon(l, today, days) {
  const t = Date.parse(today);
  const y = Number(today.slice(0, 4));
  return l
    .map((p) => {
      let d = Date.parse(\`\${y}\${p.born.slice(4)}\`);
      if (d < t) d = Date.parse(\`\${y + 1}\${p.born.slice(4)}\`);
      return [p.name, (d - t) / 864e5];
    })
    .filter(([, n]) => n <= days)
    .sort((a, b) => a[1] - b[1])
    .map(([n]) => n);
}`, test: `return jsx({"f":"birthdaysSoon","args":["[{ name: 'A', born: '1990-01-03' }, { name: 'B', born: '1985-12-30' }, { name: 'C', born: '1999-06-01' }], '2025-12-28', 10","[], '2026-01-01', 5"]},["[\\"B\\", \\"A\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`payslipText\`. Lines of a pay slip: \`'Basic          25,000'\`: name, amount right-aligned in 24 signs, Indian commas.

- \`payslipText({ Basic: 25000, Bonus: 150000 })\` → \`"Basic             25,000\\nBonus           1,50,000"\`
- \`payslipText({})\` → \`""\``, hi: `Function \`payslipText\` likho. Pay slip ki lines: \`'Basic          25,000'\`: naam, amount daayein, 24 signs, Indian commas.

- \`payslipText({ Basic: 25000, Bonus: 150000 })\` → \`"Basic             25,000\\nBonus           1,50,000"\`
- \`payslipText({})\` → \`""\`` }, starter: `function payslipText(o) {
  
}`, solution: `function payslipText(o) {
  return Object.entries(o)
    .map(([k, v]) => {
      const n = v.toLocaleString('en-IN');
      return k + n.padStart(24 - k.length);
    })
    .join('\\n');
}`, test: 'return jsx({"f":"payslipText","args":["{ Basic: 25000, Bonus: 150000 }","{}"]},["\\"Basic             25,000\\\\nBonus           1,50,000\\"","\\"\\""]);' } },
    { exercise: { task: { en: `Write the function \`reviewCycle\`. Feedback \`{ from, to, stars }\`: average per person, but only with at least 3 votes, otherwise \`'too few'\`. Own votes don't count.

- \`reviewCycle([])\` → \`{}\``, hi: `Function \`reviewCycle\` likho. Feedback \`{ from, to, stars }\`: har person ka average, par kam se kam 3 votes, warna \`'too few'\`. Apna vote nahi.

- \`reviewCycle([])\` → \`{}\`` }, starter: `function reviewCycle(l) {
  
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
  ],
};
