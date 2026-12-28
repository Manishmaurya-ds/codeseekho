export default {
  id: 'js-in-insurance',
  title: { en: 'Insurance', hi: 'Insurance' },
  blocks: [
    { exercise: { task: { en: `Write the function \`premium\`. Base 3000, each year of age over 30 adds 2 %, smokers +50 %, each year without damage −5 % (at most 50 %). Rounded.

- \`premium(40, false, 2)\` → \`3240\`
- \`premium(25, true, 0)\` → \`4500\``, hi: `Function \`premium\` likho. Base 3000, 30 ke upar har saal 2 %, smoker +50 %, bina damage har saal −5 % (zyada se zyada 50 %). Rounded.

- \`premium(40, false, 2)\` → \`3240\`
- \`premium(25, true, 0)\` → \`4500\`` }, starter: `function premium(age, smoker, clean) {
  
}`, solution: `function premium(age, smoker, clean) {
  return Math.round(
    3000 *
      (1 + Math.max(0, age - 30) * 0.02) *
      (smoker ? 1.5 : 1) *
      (1 - Math.min(0.5, clean * 0.05)),
  );
}`, test: 'return jsx({"f":"premium","args":["40, false, 2","25, true, 0","30, false, 20"]},["3240","4500","1500"]);' } },
    { exercise: { task: { en: `Write the function \`claimPay\`. Damage minus own share, at most the insured sum, never negative; \`percent\` of it is paid.

- \`claimPay(50000, 5000, 100000, 90)\` → \`40500\`
- \`claimPay(3000, 5000, 100000, 100)\` → \`0\``, hi: `Function \`claimPay\` likho. Damage minus apna hissa, zyada se zyada insured sum, negative nahi; uska \`percent\` milta.

- \`claimPay(50000, 5000, 100000, 90)\` → \`40500\`
- \`claimPay(3000, 5000, 100000, 100)\` → \`0\`` }, starter: `function claimPay(damage, own, sum, percent) {
  
}`, solution: `function claimPay(damage, own, sum, percent) {
  return (Math.min(sum, Math.max(0, damage - own)) * percent) / 100;
}`, test: 'return jsx({"f":"claimPay","args":["50000, 5000, 100000, 90","3000, 5000, 100000, 100","500000, 0, 100000, 80"]},["40500","0","80000"]);' } },
    { exercise: { task: { en: `Write the function \`carValue\`. Value of a car: −20 % in the first year, −15 % in each further one; rounded.

- \`carValue(800000, 1)\` → \`640000\`
- \`carValue(800000, 3)\` → \`462400\``, hi: `Function \`carValue\` likho. Car ki value: pehle saal −20 %, har agle −15 %; rounded.

- \`carValue(800000, 1)\` → \`640000\`
- \`carValue(800000, 3)\` → \`462400\`` }, starter: `function carValue(price, years) {
  
}`, solution: `function carValue(price, years) {
  return Math.round(price * (years ? 0.8 * 0.85 ** (years - 1) : 1));
}`, test: 'return jsx({"f":"carValue","args":["800000, 1","800000, 3","500000, 0"]},["640000","462400","500000"]);' } },
    { exercise: { task: { en: `Write the function \`waitingOver\`. Is an illness covered: contract at least \`wait[illness]\` months old (0 if not in the list)?

- \`waitingOver('knee', 20, { knee: 24 })\` → \`false\`
- \`waitingOver('flu', 1, { knee: 24 })\` → \`true\``, hi: `Function \`waitingOver\` likho. Bimaari covered: contract kam se kam \`wait[illness]\` mahine purana (list mein na ho toh 0)?

- \`waitingOver('knee', 20, { knee: 24 })\` → \`false\`
- \`waitingOver('flu', 1, { knee: 24 })\` → \`true\`` }, starter: `function waitingOver(illness, months, wait) {
  
}`, solution: `function waitingOver(illness, months, wait) {
  return months >= (wait[illness] ?? 0);
}`, test: `return jsx({"f":"waitingOver","args":["'knee', 20, { knee: 24 }","'flu', 1, { knee: 24 }","'knee', 24, { knee: 24 }"]},["false","true","true"]);` } },
    { exercise: { task: { en: `Write the function \`riskClass\`. Points: age over 50 +2, BMI over 30 +2, dangerous sport +3, no doctor for 5 years +1: 0–1 \`'low'\`, 2–4 \`'medium'\`, more \`'high'\`.

- \`riskClass({ age: 30, bmi: 22, sport: false, noDoctor: true })\` → \`"low"\`
- \`riskClass({ age: 55, bmi: 31, sport: false, noDoctor: false })\` → \`"medium"\``, hi: `Function \`riskClass\` likho. Points: age 50 se zyada +2, BMI 30 se zyada +2, khatarnak sport +3, 5 saal doctor nahi +1: 0–1 \`'low'\`, 2–4 \`'medium'\`, zyada \`'high'\`.

- \`riskClass({ age: 30, bmi: 22, sport: false, noDoctor: true })\` → \`"low"\`
- \`riskClass({ age: 55, bmi: 31, sport: false, noDoctor: false })\` → \`"medium"\`` }, starter: `function riskClass(p) {
  
}`, solution: `function riskClass(p) {
  const s =
    (p.age > 50 ? 2 : 0) +
    (p.bmi > 30 ? 2 : 0) +
    (p.sport ? 3 : 0) +
    (p.noDoctor ? 1 : 0);
  return s <= 1 ? 'low' : s <= 4 ? 'medium' : 'high';
}`, test: 'return jsx({"f":"riskClass","args":["{ age: 30, bmi: 22, sport: false, noDoctor: true }","{ age: 55, bmi: 31, sport: false, noDoctor: false }","{ age: 55, bmi: 20, sport: true, noDoctor: false }"]},["\\"low\\"","\\"medium\\"","\\"high\\""]);' } },
    { exercise: { task: { en: `Write the function \`lossRatio\`. Paid claims / premiums in percent for each year \`{ year: [premiums, claims] }\`, rounded.

- \`lossRatio({ 2024: [1000, 650], 2025: [2000, 2200] })\` → \`{ 2024: 65, 2025: 110 }\`
- \`lossRatio({})\` → \`{}\``, hi: `Function \`lossRatio\` likho. Har saal \`{ year: [premiums, claims] }\`: claims / premiums percent, rounded.

- \`lossRatio({ 2024: [1000, 650], 2025: [2000, 2200] })\` → \`{ 2024: 65, 2025: 110 }\`
- \`lossRatio({})\` → \`{}\`` }, starter: `function lossRatio(y) {
  
}`, solution: `function lossRatio(y) {
  return Object.fromEntries(
    Object.entries(y).map(([k, [p, c]]) => [k, Math.round((c / p) * 100)]),
  );
}`, test: 'return jsx({"f":"lossRatio","args":["{ 2024: [1000, 650], 2025: [2000, 2200] }","{}"]},["{ 2024: 65, 2025: 110 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`claimSteps\`. Allowed ways of a claim: \`new → checking → approved → paid\`, \`checking → rejected\`. Is this history correct?

- \`claimSteps(['new', 'checking', 'approved', 'paid'])\` → \`true\`
- \`claimSteps(['new', 'approved'])\` → \`false\``, hi: `Function \`claimSteps\` likho. Claim ke allowed raaste: \`new → checking → approved → paid\`, \`checking → rejected\`. Kya ye history sahi?

- \`claimSteps(['new', 'checking', 'approved', 'paid'])\` → \`true\`
- \`claimSteps(['new', 'approved'])\` → \`false\`` }, starter: `function claimSteps(h) {
  
}`, solution: `function claimSteps(h) {
  const next = {
    new: ['checking'],
    checking: ['approved', 'rejected'],
    approved: ['paid'],
  };
  return (
    h[0] === 'new' &&
    h.slice(1).every((s, i) => (next[h[i]] ?? []).includes(s))
  );
}`, test: `return jsx({"f":"claimSteps","args":["['new', 'checking', 'approved', 'paid']","['new', 'approved']","['new', 'checking', 'rejected']"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`proRata\`. A contract is cancelled: paid for \`days\` days, used \`used\`: refund minus 10 % fee, rounded.

- \`proRata(3650, 365, 100)\` → \`2385\`
- \`proRata(1000, 30, 30)\` → \`0\``, hi: `Function \`proRata\` likho. Contract cancel: \`days\` din ka paisa diya, \`used\` use: refund minus 10 % fee, rounded.

- \`proRata(3650, 365, 100)\` → \`2385\`
- \`proRata(1000, 30, 30)\` → \`0\`` }, starter: `function proRata(paid, days, used) {
  
}`, solution: `function proRata(paid, days, used) {
  return Math.round(((paid * (days - used)) / days) * 0.9);
}`, test: 'return jsx({"f":"proRata","args":["3650, 365, 100","1000, 30, 30"]},["2385","0"]);' } },
    { exercise: { task: { en: `Write the function \`doubleClaims\`. Claims \`{ id, person, day, amount }\`: same person and amount within 7 days: pairs of ids.

- \`doubleClaims([])\` → \`[]\``, hi: `Function \`doubleClaims\` likho. Claims \`{ id, person, day, amount }\`: 7 din mein same person aur amount: ids ke pairs.

- \`doubleClaims([])\` → \`[]\`` }, starter: `function doubleClaims(l) {
  
}`, solution: `function doubleClaims(l) {
  return l.flatMap((a, i) =>
    l
      .slice(i + 1)
      .filter(
        (b) =>
          a.person === b.person &&
          a.amount === b.amount &&
          Math.abs(a.day - b.day) <= 7,
      )
      .map((b) => [a.id, b.id]),
  );
}`, test: `return jsx({"f":"doubleClaims","args":["[{ id: 1, person: 'A', day: 1, amount: 500 }, { id: 2, person: 'A', day: 5, amount: 500 }, { id: 3, person: 'A', day: 20, amount: 500 }]","[]"]},["[[1, 2]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`renewalList\`. Contracts \`{ no, ends }\` (ISO) that end within 30 days from \`today\`, soonest first.

- \`renewalList([{ no: 1, ends: '2026-01-20' }, { no: 2, ends: '2026-05-01' }, { no: 3, ends: '2026-01-05' }], '2026-01-01')\` → \`[3, 1]\`
- \`renewalList([], '2026-01-01')\` → \`[]\``, hi: `Function \`renewalList\` likho. Contracts \`{ no, ends }\` (ISO) jo \`today\` se 30 din mein khatam, jaldi wale pehle.

- \`renewalList([{ no: 1, ends: '2026-01-20' }, { no: 2, ends: '2026-05-01' }, { no: 3, ends: '2026-01-05' }], '2026-01-01')\` → \`[3, 1]\`
- \`renewalList([], '2026-01-01')\` → \`[]\`` }, starter: `function renewalList(l, today) {
  
}`, solution: `function renewalList(l, today) {
  return l
    .filter((c) => {
      const d = (Date.parse(c.ends) - Date.parse(today)) / 864e5;
      return d >= 0 && d <= 30;
    })
    .sort((a, b) => (a.ends < b.ends ? -1 : 1))
    .map((c) => c.no);
}`, test: `return jsx({"f":"renewalList","args":["[{ no: 1, ends: '2026-01-20' }, { no: 2, ends: '2026-05-01' }, { no: 3, ends: '2026-01-05' }], '2026-01-01'","[], '2026-01-01'"]},["[3, 1]","[]"]);` } },
  ],
};
