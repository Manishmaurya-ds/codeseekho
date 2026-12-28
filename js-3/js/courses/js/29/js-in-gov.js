export default {
  id: 'js-in-gov',
  title: { en: 'Government and forms', hi: 'Sarkar aur forms' },
  blocks: [
    { exercise: { task: { en: `Write the function \`panCheck\`. PAN: 5 letters, 4 digits, 1 letter; the fourth letter tells the kind: \`P\` person, \`C\` company, \`H\` family, others \`'other'\`; wrong form: null.

- \`panCheck('ABCPE1234F')\` → \`"person"\`
- \`panCheck('ABCCE1234F')\` → \`"company"\``, hi: `Function \`panCheck\` likho. PAN: 5 letters, 4 digits, 1 letter; chautha letter kind: \`P\` person, \`C\` company, \`H\` family, baaki \`'other'\`; galat form: null.

- \`panCheck('ABCPE1234F')\` → \`"person"\`
- \`panCheck('ABCCE1234F')\` → \`"company"\`` }, starter: `function panCheck(t) {
  
}`, solution: `function panCheck(t) {
  return /^[A-Z]{5}\\d{4}[A-Z]$/.test(t)
    ? ({ P: 'person', C: 'company', H: 'family' }[t[3]] ?? 'other')
    : null;
}`, test: `return jsx({"f":"panCheck","args":["'ABCPE1234F'","'ABCCE1234F'","'ABC1234'"]},["\\"person\\"","\\"company\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`gstinParts\`. GSTIN with 15 signs: \`{ state, pan, valid }\`: 2 digits state (01–38), 10 signs PAN, 1 sign, \`Z\`, 1 sign.

- \`gstinParts('27ABCPE1234F1Z5')\` → \`{ state: "27", pan: "ABCPE1234F", valid: true }\`
- \`gstinParts('99ABCPE1234F1Z5')\` → \`{ state: "99", pan: "ABCPE1234F", valid: false }\``, hi: `Function \`gstinParts\` likho. GSTIN 15 signs: \`{ state, pan, valid }\`: 2 digits state (01–38), 10 signs PAN, 1 sign, \`Z\`, 1 sign.

- \`gstinParts('27ABCPE1234F1Z5')\` → \`{ state: "27", pan: "ABCPE1234F", valid: true }\`
- \`gstinParts('99ABCPE1234F1Z5')\` → \`{ state: "99", pan: "ABCPE1234F", valid: false }\`` }, starter: `function gstinParts(t) {
  
}`, solution: `function gstinParts(t) {
  const m = t.match(/^(\\d\\d)([A-Z]{5}\\d{4}[A-Z])[1-9A-Z]Z[\\dA-Z]$/);
  const valid = Boolean(m) && Number(m[1]) >= 1 && Number(m[1]) <= 38;
  return { state: t.slice(0, 2), pan: t.slice(2, 12), valid };
}`, test: `return jsx({"f":"gstinParts","args":["'27ABCPE1234F1Z5'","'99ABCPE1234F1Z5'"]},[["{ state: \\"27\\", pan: \\"ABCPE1234F\\", valid: true }","{ pan: \\"ABCPE1234F\\", state: \\"27\\", valid: true }"],["{ state: \\"99\\", pan: \\"ABCPE1234F\\", valid: false }","{ pan: \\"ABCPE1234F\\", state: \\"99\\", valid: false }"]]);` } },
    { exercise: { task: { en: `Write the function \`verhoeffOk\`. Is the check digit of a long number right? Verhoeff's method with the given tables \`d\` (10 × 10) and \`p\` (8 × 10): from the right, \`c = d[c][p[i % 8][digit]]\`, in the end 0.

- \`verhoeffOk('2363')\` → \`true\`
- \`verhoeffOk('2364')\` → \`false\``, hi: `Function \`verhoeffOk\` likho. Lambe number ka check digit sahi? Verhoeff, diye tables \`d\` (10 × 10) aur \`p\` (8 × 10): daayein se \`c = d[c][p[i % 8][digit]]\`, ant mein 0.

- \`verhoeffOk('2363')\` → \`true\`
- \`verhoeffOk('2364')\` → \`false\`` }, starter: `function verhoeffOk(no) {
  
}`, solution: `function verhoeffOk(no) {
  const d = [
    '0123456789',
    '1234067895',
    '2340178956',
    '3401289567',
    '4012395678',
    '5987604321',
    '6598710432',
    '7659821043',
    '8765932104',
    '9876543210',
  ];
  const p = [
    '0123456789',
    '1576283094',
    '5803796142',
    '8916043527',
    '9453126870',
    '4286573901',
    '2793806415',
    '7046913258',
  ];
  return (
    [...no].reverse().reduce((c, x, i) => Number(d[c][p[i % 8][x]]), 0) ===
    0
  );
}`, test: `return jsx({"f":"verhoeffOk","args":["'2363'","'2364'"]},["true","false"]);` } },
    { exercise: { task: { en: `Write the function \`eligible\`. A scheme \`{ minAge, maxAge, maxIncome, states }\`: may this person apply? Give the reasons that speak against it.

- \`eligible({ age: 17, income: 100000, state: 'MH' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH', 'GA'] })\` → \`["age"]\`
- \`eligible({ age: 20, income: 500000, state: 'KA' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH'] })\` → \`["income", "state"]\``, hi: `Function \`eligible\` likho. Scheme \`{ minAge, maxAge, maxIncome, states }\`: kya person apply kar sakta? Khilaaf wajahein do.

- \`eligible({ age: 17, income: 100000, state: 'MH' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH', 'GA'] })\` → \`["age"]\`
- \`eligible({ age: 20, income: 500000, state: 'KA' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH'] })\` → \`["income", "state"]\`` }, starter: `function eligible(p, s) {
  
}`, solution: `function eligible(p, s) {
  return [
    ...(p.age < s.minAge || p.age > s.maxAge ? ['age'] : []),
    ...(p.income > s.maxIncome ? ['income'] : []),
    ...(s.states.includes(p.state) ? [] : ['state']),
  ];
}`, test: `return jsx({"f":"eligible","args":["{ age: 17, income: 100000, state: 'MH' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH', 'GA'] }","{ age: 20, income: 500000, state: 'KA' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH'] }","{ age: 20, income: 1, state: 'MH' }, { minAge: 18, maxAge: 35, maxIncome: 300000, states: ['MH'] }"]},["[\\"age\\"]","[\\"income\\", \\"state\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`voteCount\`. Votes as a list: \`{ winner, percent }\`; with a tie for the first place winner is null.

- \`voteCount(['A', 'B', 'A'])\` → \`{ winner: "A", percent: 66.7 }\`
- \`voteCount(['A', 'B'])\` → \`{ winner: null, percent: 50 }\``, hi: `Function \`voteCount\` likho. Votes ki list: \`{ winner, percent }\`; pehli jagah tie ho toh winner null.

- \`voteCount(['A', 'B', 'A'])\` → \`{ winner: "A", percent: 66.7 }\`
- \`voteCount(['A', 'B'])\` → \`{ winner: null, percent: 50 }\`` }, starter: `function voteCount(v) {
  
}`, solution: `function voteCount(v) {
  const n = {};
  for (const x of v) n[x] = (n[x] ?? 0) + 1;
  const s = Object.entries(n).sort((a, b) => b[1] - a[1]);
  return {
    winner: s[1]?.[1] === s[0][1] ? null : s[0][0],
    percent: Math.round((s[0][1] / v.length) * 1000) / 10,
  };
}`, test: `return jsx({"f":"voteCount","args":["['A', 'B', 'A']","['A', 'B']"]},[["{ winner: \\"A\\", percent: 66.7 }","{ percent: 66.7, winner: \\"A\\" }"],["{ winner: null, percent: 50 }","{ percent: 50, winner: null }"]]);` } },
    { exercise: { task: { en: `Write the function \`seatsDhondt\`. Divide \`n\` seats by votes (D'Hondt): each seat to the biggest \`votes / (seats + 1)\`.

- \`seatsDhondt({ A: 100, B: 80, C: 30 }, 8)\` → \`{ A: 4, B: 3, C: 1 }\`
- \`seatsDhondt({ X: 5 }, 2)\` → \`{ X: 2 }\``, hi: `Function \`seatsDhondt\` likho. \`n\` seats votes se baanto (D'Hondt): har seat sabse bade \`votes / (seats + 1)\` ko.

- \`seatsDhondt({ A: 100, B: 80, C: 30 }, 8)\` → \`{ A: 4, B: 3, C: 1 }\`
- \`seatsDhondt({ X: 5 }, 2)\` → \`{ X: 2 }\`` }, starter: `function seatsDhondt(votes, n) {
  
}`, solution: `function seatsDhondt(votes, n) {
  const s = Object.fromEntries(Object.keys(votes).map((k) => [k, 0]));
  for (let i = 0; i < n; i++)
    s[
      Object.keys(votes).reduce((a, b) =>
        votes[b] / (s[b] + 1) > votes[a] / (s[a] + 1) ? b : a,
      )
    ]++;
  return s;
}`, test: 'return jsx({"f":"seatsDhondt","args":["{ A: 100, B: 80, C: 30 }, 8","{ X: 5 }, 2"]},["{ A: 4, B: 3, C: 1 }","{ X: 2 }"]);' } },
    { exercise: { task: { en: `Write the function \`censusPyramid\`. Ages → groups of 10 years: \`{ '0-9': n, … }\` up to the oldest group, empty ones with 0.

- \`censusPyramid([3, 5, 27, 31])\` → \`{ "0-9": 2, "10-19": 0, "20-29": 1, "30-39": 1 }\`
- \`censusPyramid([9])\` → \`{ "0-9": 1 }\``, hi: `Function \`censusPyramid\` likho. Ages → 10 saal ke groups: \`{ '0-9': n, … }\` sabse bade group tak, khaali 0.

- \`censusPyramid([3, 5, 27, 31])\` → \`{ "0-9": 2, "10-19": 0, "20-29": 1, "30-39": 1 }\`
- \`censusPyramid([9])\` → \`{ "0-9": 1 }\`` }, starter: `function censusPyramid(a) {
  
}`, solution: `function censusPyramid(a) {
  return Object.fromEntries(
    Array.from({ length: Math.floor(Math.max(...a) / 10) + 1 }, (_, g) => [
      \`\${g * 10}-\${g * 10 + 9}\`,
      a.filter((x) => Math.floor(x / 10) === g).length,
    ]),
  );
}`, test: 'return jsx({"f":"censusPyramid","args":["[3, 5, 27, 31]","[9]"]},["{ \\"0-9\\": 2, \\"10-19\\": 0, \\"20-29\\": 1, \\"30-39\\": 1 }","{ \\"0-9\\": 1 }"]);' } },
    { exercise: { task: { en: `Write the function \`fileNumber\`. Applications \`'MH/2026/000123'\`: split into \`{ state, year, no }\`, wrong form: null.

- \`fileNumber('MH/2026/000123')\` → \`{ state: "MH", year: 2026, no: 123 }\`
- \`fileNumber('x/1')\` → \`null\``, hi: `Function \`fileNumber\` likho. Applications \`'MH/2026/000123'\`: \`{ state, year, no }\`, galat form: null.

- \`fileNumber('MH/2026/000123')\` → \`{ state: "MH", year: 2026, no: 123 }\`
- \`fileNumber('x/1')\` → \`null\`` }, starter: `function fileNumber(t) {
  
}`, solution: `function fileNumber(t) {
  const m = t.match(/^([A-Z]{2})\\/(\\d{4})\\/(\\d{6})$/);
  return m ? { state: m[1], year: Number(m[2]), no: Number(m[3]) } : null;
}`, test: `return jsx({"f":"fileNumber","args":["'MH/2026/000123'","'x/1'"]},[["{ state: \\"MH\\", year: 2026, no: 123 }","{ no: 123, state: \\"MH\\", year: 2026 }"],"null"]);` } },
    { exercise: { task: { en: `Write the function \`finePerKm\`. Too fast: up to 10 km/h over 500, up to 20 1000, more 2000, in front of schools double.

- \`finePerKm(65, 60, false)\` → \`500\`
- \`finePerKm(85, 60, true)\` → \`4000\``, hi: `Function \`finePerKm\` likho. Zyada speed: 10 km/h tak 500, 20 tak 1000, zyada 2000, school ke saamne double.

- \`finePerKm(65, 60, false)\` → \`500\`
- \`finePerKm(85, 60, true)\` → \`4000\`` }, starter: `function finePerKm(speed, limit, school) {
  
}`, solution: `function finePerKm(speed, limit, school) {
  const d = speed - limit;
  return d <= 0
    ? 0
    : (d <= 10 ? 500 : d <= 20 ? 1000 : 2000) * (school ? 2 : 1);
}`, test: 'return jsx({"f":"finePerKm","args":["65, 60, false","85, 60, true","50, 60, false"]},["500","4000","0"]);' } },
    { exercise: { task: { en: `Write the function \`translitCheck\`. Names in documents often differ a little: are two names the same if case, spaces, points and double letters don't matter?

- \`translitCheck('Mohd. Imraan', 'mohd imran')\` → \`true\`
- \`translitCheck('Asha', 'Usha')\` → \`false\``, hi: `Function \`translitCheck\` likho. Documents mein naam thode alag: kya do naam same agar case, spaces, points, double letters na ginein?

- \`translitCheck('Mohd. Imraan', 'mohd imran')\` → \`true\`
- \`translitCheck('Asha', 'Usha')\` → \`false\`` }, starter: `function translitCheck(a, b) {
  
}`, solution: `function translitCheck(a, b) {
  const n = (t) =>
    t
      .toLowerCase()
      .replace(/[^a-z]/g, '')
      .replace(/(.)\\1+/g, '$1');
  return n(a) === n(b);
}`, test: `return jsx({"f":"translitCheck","args":["'Mohd. Imraan', 'mohd imran'","'Asha', 'Usha'"]},["true","false"]);` } },
  ],
};
