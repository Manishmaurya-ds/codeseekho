export default {
  id: 'js-in-hospital',
  title: { en: 'Hospitals and clinics', hi: 'Hospitals aur clinics' },
  blocks: [
    { en: '**JavaScript in medicine:** appointments, patient files, lab results on screens, reminders, video consultations. Rules here are only exercises for programming; a real product is checked by doctors and authorities.', hi: '**Medicine mein JavaScript:** appointments, patient files, screens par lab results, reminders, video consultation. Yahan ke rules sirf programming exercise hain; asli product doctors aur authorities jaanchte hain.' },
    { exercise: { task: { en: `Write the function \`slotsOfDay\`. Appointment times from \`from\` to \`to\` (hours) every \`min\` minutes, break from 13 to 14 o'clock: \`'9:00'\` …

- \`slotsOfDay(12, 15, 30)\` → \`["12:00", "12:30", "14:00", "14:30"]\`
- \`slotsOfDay(9, 10, 20)\` → \`["9:00", "9:20", "9:40"]\``, hi: `Function \`slotsOfDay\` likho. Appointment times \`from\` se \`to\` (ghante) har \`min\` minutes, 13 se 14 break: \`'9:00'\` …

- \`slotsOfDay(12, 15, 30)\` → \`["12:00", "12:30", "14:00", "14:30"]\`
- \`slotsOfDay(9, 10, 20)\` → \`["9:00", "9:20", "9:40"]\`` }, starter: `function slotsOfDay(from, to, min) {
  
}`, solution: `function slotsOfDay(from, to, min) {
  const out = [];
  for (let t = from * 60; t < to * 60; t += min)
    if (t < 780 || t >= 840)
      out.push(\`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`);
  return out;
}`, test: 'return jsx({"f":"slotsOfDay","args":["12, 15, 30","9, 10, 20"]},["[\\"12:00\\", \\"12:30\\", \\"14:00\\", \\"14:30\\"]","[\\"9:00\\", \\"9:20\\", \\"9:40\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`bookSlot\`. Book a time: \`{ ok, booked }\`; already booked: ok false and nothing changes.

- \`bookSlot(['9:00'], '9:30')\` → \`{ ok: true, booked: ["9:00", "9:30"] }\`
- \`bookSlot(['9:00'], '9:00')\` → \`{ ok: false, booked: ["9:00"] }\``, hi: `Function \`bookSlot\` likho. Time book karo: \`{ ok, booked }\`; pehle se booked: ok false, kuch na badle.

- \`bookSlot(['9:00'], '9:30')\` → \`{ ok: true, booked: ["9:00", "9:30"] }\`
- \`bookSlot(['9:00'], '9:00')\` → \`{ ok: false, booked: ["9:00"] }\`` }, starter: `function bookSlot(booked, time) {
  
}`, solution: `function bookSlot(booked, time) {
  return booked.includes(time)
    ? { ok: false, booked }
    : { ok: true, booked: [...booked, time] };
}`, test: `return jsx({"f":"bookSlot","args":["['9:00'], '9:30'","['9:00'], '9:00'"]},[["{ ok: true, booked: [\\"9:00\\", \\"9:30\\"] }","{ booked: [\\"9:00\\", \\"9:30\\"], ok: true }"],["{ ok: false, booked: [\\"9:00\\"] }","{ booked: [\\"9:00\\"], ok: false }"]]);` } },
    { exercise: { task: { en: `Write the function \`triageOrder\`. Emergency room: smaller \`level\` first, with the same level who came earlier (\`at\`). Names.

- \`triageOrder([{ name: 'A', level: 3, at: 1 }, { name: 'B', level: 1, at: 5 }, { name: 'C', level: 3, at: 0 }])\` → \`["B", "C", "A"]\`
- \`triageOrder([])\` → \`[]\``, hi: `Function \`triageOrder\` likho. Emergency: chhota \`level\` pehle, same level par jo pehle aaya (\`at\`). Naam.

- \`triageOrder([{ name: 'A', level: 3, at: 1 }, { name: 'B', level: 1, at: 5 }, { name: 'C', level: 3, at: 0 }])\` → \`["B", "C", "A"]\`
- \`triageOrder([])\` → \`[]\`` }, starter: `function triageOrder(l) {
  
}`, solution: `function triageOrder(l) {
  return l
    .toSorted((a, b) => a.level - b.level || a.at - b.at)
    .map((p) => p.name);
}`, test: `return jsx({"f":"triageOrder","args":["[{ name: 'A', level: 3, at: 1 }, { name: 'B', level: 1, at: 5 }, { name: 'C', level: 3, at: 0 }]","[]"]},["[\\"B\\", \\"C\\", \\"A\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`waitEstimate\`. \`n\` patients in front, \`doctors\` doctors, \`min\` minutes each: the waiting time.

- \`waitEstimate(5, 2, 10)\` → \`20\`
- \`waitEstimate(0, 1, 10)\` → \`0\``, hi: `Function \`waitEstimate\` likho. Aage \`n\` patients, \`doctors\` doctors, har ek \`min\` minutes: intezaar.

- \`waitEstimate(5, 2, 10)\` → \`20\`
- \`waitEstimate(0, 1, 10)\` → \`0\`` }, starter: `function waitEstimate(n, doctors, min) {
  
}`, solution: `function waitEstimate(n, doctors, min) {
  return Math.floor(n / doctors) * min;
}`, test: 'return jsx({"f":"waitEstimate","args":["5, 2, 10","0, 1, 10","4, 2, 15"]},["20","0","30"]);' } },
    { exercise: { task: { en: `Write the function \`doseTimes\`. A reminder: \`n\` times a day, evenly between 8 and 20 o'clock: whole times \`'8:00'\`; once a day: only 8:00.

- \`doseTimes(3)\` → \`["8:00", "14:00", "20:00"]\`
- \`doseTimes(1)\` → \`["8:00"]\``, hi: `Function \`doseTimes\` likho. Reminder: din mein \`n\` baar, 8 aur 20 baje ke beech barabar: \`'8:00'\`; ek baar: sirf 8:00.

- \`doseTimes(3)\` → \`["8:00", "14:00", "20:00"]\`
- \`doseTimes(1)\` → \`["8:00"]\`` }, starter: `function doseTimes(n) {
  
}`, solution: `function doseTimes(n) {
  return Array.from({ length: n }, (_, i) => {
    const m = 480 + (n > 1 ? Math.round((i * 720) / (n - 1)) : 0);
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
}`, test: 'return jsx({"f":"doseTimes","args":["3","1","4"]},["[\\"8:00\\", \\"14:00\\", \\"20:00\\"]","[\\"8:00\\"]","[\\"8:00\\", \\"12:00\\", \\"16:00\\", \\"20:00\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`tabletsNeeded\`. Tablets for \`days\` days with \`perDay\` a day, in packs of \`pack\`: \`[packs, left over]\`.

- \`tabletsNeeded(7, 3, 10)\` → \`[3, 9]\`
- \`tabletsNeeded(5, 2, 10)\` → \`[1, 0]\``, hi: `Function \`tabletsNeeded\` likho. \`days\` din, \`perDay\` roz, \`pack\` ke packs: \`[packs, bache]\`.

- \`tabletsNeeded(7, 3, 10)\` → \`[3, 9]\`
- \`tabletsNeeded(5, 2, 10)\` → \`[1, 0]\`` }, starter: `function tabletsNeeded(days, perDay, pack) {
  
}`, solution: `function tabletsNeeded(days, perDay, pack) {
  const n = days * perDay;
  const p = Math.ceil(n / pack);
  return [p, p * pack - n];
}`, test: 'return jsx({"f":"tabletsNeeded","args":["7, 3, 10","5, 2, 10"]},["[3, 9]","[1, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`labFlags\`. Values against normal ranges \`{ name: [low, high] }\`: \`'low'\`, \`'high'\` or \`'ok'\` for each.

- \`labFlags({ sugar: 130, iron: 40 }, { sugar: [70, 110], iron: [60, 170] })\` → \`{ sugar: "high", iron: "low" }\`
- \`labFlags({ x: 5 }, { x: [5, 5] })\` → \`{ x: "ok" }\``, hi: `Function \`labFlags\` likho. Values ko normal ranges \`{ name: [low, high] }\` se: har ek \`'low'\`, \`'high'\` ya \`'ok'\`.

- \`labFlags({ sugar: 130, iron: 40 }, { sugar: [70, 110], iron: [60, 170] })\` → \`{ sugar: "high", iron: "low" }\`
- \`labFlags({ x: 5 }, { x: [5, 5] })\` → \`{ x: "ok" }\`` }, starter: `function labFlags(v, r) {
  
}`, solution: `function labFlags(v, r) {
  return Object.fromEntries(
    Object.entries(v).map(([k, x]) => [
      k,
      x < r[k][0] ? 'low' : x > r[k][1] ? 'high' : 'ok',
    ]),
  );
}`, test: 'return jsx({"f":"labFlags","args":["{ sugar: 130, iron: 40 }, { sugar: [70, 110], iron: [60, 170] }","{ x: 5 }, { x: [5, 5] }"]},[["{ sugar: \\"high\\", iron: \\"low\\" }","{ iron: \\"low\\", sugar: \\"high\\" }"],"{ x: \\"ok\\" }"]);' } },
    { exercise: { task: { en: `Write the function \`trendOf\`. The last three values of a row: \`'rising'\`, \`'falling'\` or \`'stable'\` (rising: each bigger than the one before).

- \`trendOf([5, 6, 7, 9])\` → \`"rising"\`
- \`trendOf([9, 7, 3])\` → \`"falling"\``, hi: `Function \`trendOf\` likho. Aakhri teen values: \`'rising'\`, \`'falling'\` ya \`'stable'\` (rising: har ek pichhle se bada).

- \`trendOf([5, 6, 7, 9])\` → \`"rising"\`
- \`trendOf([9, 7, 3])\` → \`"falling"\`` }, starter: `function trendOf(v) {
  
}`, solution: `function trendOf(v) {
  const [a, b, c] = v.slice(-3);
  return a < b && b < c ? 'rising' : a > b && b > c ? 'falling' : 'stable';
}`, test: 'return jsx({"f":"trendOf","args":["[5, 6, 7, 9]","[9, 7, 3]","[5, 6, 5]"]},["\\"rising\\"","\\"falling\\"","\\"stable\\""]);' } },
    { exercise: { task: { en: `Write the function \`bedPlan\`. Beds per ward \`{ ward: total }\`, patients \`[{ ward }]\`: free beds.

- \`bedPlan({ A: 3, B: 1 }, [{ ward: 'A' }, { ward: 'B' }])\` → \`{ A: 2, B: 0 }\`
- \`bedPlan({ A: 2 }, [])\` → \`{ A: 2 }\``, hi: `Function \`bedPlan\` likho. Har ward ke beds \`{ ward: total }\`, patients \`[{ ward }]\`: khaali beds.

- \`bedPlan({ A: 3, B: 1 }, [{ ward: 'A' }, { ward: 'B' }])\` → \`{ A: 2, B: 0 }\`
- \`bedPlan({ A: 2 }, [])\` → \`{ A: 2 }\`` }, starter: `function bedPlan(beds, patients) {
  
}`, solution: `function bedPlan(beds, patients) {
  return Object.fromEntries(
    Object.entries(beds).map(([w, n]) => [
      w,
      n - patients.filter((p) => p.ward === w).length,
    ]),
  );
}`, test: `return jsx({"f":"bedPlan","args":["{ A: 3, B: 1 }, [{ ward: 'A' }, { ward: 'B' }]","{ A: 2 }, []"]},["{ A: 2, B: 0 }","{ A: 2 }"]);` } },
    { exercise: { task: { en: `Write the function \`patientAge\`. Age for the file: from 2 years on \`'34 y'\`, below that in months \`'14 m'\`, from ISO dates.

- \`patientAge('1990-05-10', '2026-01-01')\` → \`"35 y"\`
- \`patientAge('2024-11-15', '2026-01-20')\` → \`"14 m"\``, hi: `Function \`patientAge\` likho. File ke liye age: 2 saal se \`'34 y'\`, neeche mahine \`'14 m'\`, ISO dates se.

- \`patientAge('1990-05-10', '2026-01-01')\` → \`"35 y"\`
- \`patientAge('2024-11-15', '2026-01-20')\` → \`"14 m"\`` }, starter: `function patientAge(born, today) {
  
}`, solution: `function patientAge(born, today) {
  const [y, m, d] = born.split('-').map(Number);
  const [a, b, c] = today.split('-').map(Number);
  const months = (a - y) * 12 + b - m - (c < d ? 1 : 0);
  return months >= 24 ? \`\${Math.floor(months / 12)} y\` : \`\${months} m\`;
}`, test: `return jsx({"f":"patientAge","args":["'1990-05-10', '2026-01-01'","'2024-11-15', '2026-01-20'","'2025-12-31', '2026-01-30'"]},["\\"35 y\\"","\\"14 m\\"","\\"0 m\\""]);` } },
    { exercise: { task: { en: `Write the function \`mergePatients\`. The same person was entered twice: join two files; newer values win (\`updated\` ISO), empty ones never overwrite.

- \`mergePatients({ name: 'Asha', phone: '', updated: '2026-02-01' }, { name: 'A. Rao', phone: '99', updated: '2026-01-01' })\` → \`{ name: "Asha", phone: "99", updated: "2026-02-01" }\`
- \`mergePatients({ a: 1, updated: '1' }, { a: 2, updated: '2' })\` → \`{ a: 2, updated: "2" }\``, hi: `Function \`mergePatients\` likho. Ek hi person do baar: do files jodo; nayi values (\`updated\` ISO) jeetein, khaali kabhi overwrite na kare.

- \`mergePatients({ name: 'Asha', phone: '', updated: '2026-02-01' }, { name: 'A. Rao', phone: '99', updated: '2026-01-01' })\` → \`{ name: "Asha", phone: "99", updated: "2026-02-01" }\`
- \`mergePatients({ a: 1, updated: '1' }, { a: 2, updated: '2' })\` → \`{ a: 2, updated: "2" }\`` }, starter: `function mergePatients(x, y) {
  
}`, solution: `function mergePatients(x, y) {
  const [old, fresh] = x.updated < y.updated ? [x, y] : [y, x];
  return {
    ...old,
    ...Object.fromEntries(
      Object.entries(fresh).filter(([, v]) => v !== '' && v != null),
    ),
  };
}`, test: `return jsx({"f":"mergePatients","args":["{ name: 'Asha', phone: '', updated: '2026-02-01' }, { name: 'A. Rao', phone: '99', updated: '2026-01-01' }","{ a: 1, updated: '1' }, { a: 2, updated: '2' }"]},["{ name: \\"Asha\\", phone: \\"99\\", updated: \\"2026-02-01\\" }","{ a: 2, updated: \\"2\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`noShowRate\`. Appointments \`{ status: 'came' or 'missed' }\` per doctor: percent missed.

- \`noShowRate([{ doctor: 'R', status: 'came' }, { doctor: 'R', status: 'missed' }, { doctor: 'S', status: 'came' }])\` → \`{ R: 50, S: 0 }\`
- \`noShowRate([])\` → \`{}\``, hi: `Function \`noShowRate\` likho. Appointments \`{ status: 'came' ya 'missed' }\` har doctor: missed percent.

- \`noShowRate([{ doctor: 'R', status: 'came' }, { doctor: 'R', status: 'missed' }, { doctor: 'S', status: 'came' }])\` → \`{ R: 50, S: 0 }\`
- \`noShowRate([])\` → \`{}\`` }, starter: `function noShowRate(l) {
  
}`, solution: `function noShowRate(l) {
  const t = {};
  for (const { doctor, status } of l) {
    t[doctor] ??= [0, 0];
    t[doctor][0]++;
    if (status === 'missed') t[doctor][1]++;
  }
  return Object.fromEntries(
    Object.entries(t).map(([d, [n, m]]) => [d, Math.round((m / n) * 100)]),
  );
}`, test: `return jsx({"f":"noShowRate","args":["[{ doctor: 'R', status: 'came' }, { doctor: 'R', status: 'missed' }, { doctor: 'S', status: 'came' }]","[]"]},["{ R: 50, S: 0 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`rosterGaps\`. Shifts that need \`need\` people: which ones have too few? \`{ shift: [names] }\` → \`{ shift: missing }\`.

- \`rosterGaps({ early: ['A', 'B'], late: ['C'] }, 2)\` → \`{ late: 1 }\`
- \`rosterGaps({ night: ['A', 'B', 'C'] }, 2)\` → \`{}\``, hi: `Function \`rosterGaps\` likho. Har shift ko \`need\` log: kis mein kam? \`{ shift: [names] }\` → \`{ shift: missing }\`.

- \`rosterGaps({ early: ['A', 'B'], late: ['C'] }, 2)\` → \`{ late: 1 }\`
- \`rosterGaps({ night: ['A', 'B', 'C'] }, 2)\` → \`{}\`` }, starter: `function rosterGaps(r, need) {
  
}`, solution: `function rosterGaps(r, need) {
  return Object.fromEntries(
    Object.entries(r)
      .filter(([, n]) => n.length < need)
      .map(([s, n]) => [s, need - n.length]),
  );
}`, test: `return jsx({"f":"rosterGaps","args":["{ early: ['A', 'B'], late: ['C'] }, 2","{ night: ['A', 'B', 'C'] }, 2"]},["{ late: 1 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`allergyCheck\`. Medicine contains ingredients; which of the patient's allergies does it hit (big or small letters)?

- \`allergyCheck(['Penicillin', 'Starch'], ['penicillin', 'nuts'])\` → \`["penicillin"]\`
- \`allergyCheck(['Water'], [])\` → \`[]\``, hi: `Function \`allergyCheck\` likho. Medicine ke ingredients; patient ki kaunsi allergies lagti hain (bada-chhota nahi)?

- \`allergyCheck(['Penicillin', 'Starch'], ['penicillin', 'nuts'])\` → \`["penicillin"]\`
- \`allergyCheck(['Water'], [])\` → \`[]\`` }, starter: `function allergyCheck(ingredients, allergies) {
  
}`, solution: `function allergyCheck(ingredients, allergies) {
  return allergies.filter((a) =>
    ingredients.some((i) => i.toLowerCase() === a.toLowerCase()),
  );
}`, test: `return jsx({"f":"allergyCheck","args":["['Penicillin', 'Starch'], ['penicillin', 'nuts']","['Water'], []"]},["[\\"penicillin\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`heartZones\`. Highest pulse 220 − age; training zones as \`[from, to]\` for 50–60, 60–70, 70–80 % (rounded).

- \`heartZones(20)\` → \`[[100, 120], [120, 140], [140, 160]]\`
- \`heartZones(50)\` → \`[[85, 102], [102, 119], [119, 136]]\``, hi: `Function \`heartZones\` likho. Highest pulse 220 − age; training zones \`[from, to]\` 50–60, 60–70, 70–80 % (rounded).

- \`heartZones(20)\` → \`[[100, 120], [120, 140], [140, 160]]\`
- \`heartZones(50)\` → \`[[85, 102], [102, 119], [119, 136]]\`` }, starter: `function heartZones(age) {
  
}`, solution: `function heartZones(age) {
  const m = 220 - age;
  return [50, 60, 70].map((p) => [
    Math.round((m * p) / 100),
    Math.round((m * (p + 10)) / 100),
  ]);
}`, test: 'return jsx({"f":"heartZones","args":["20","50"]},["[[100, 120], [120, 140], [140, 160]]","[[85, 102], [102, 119], [119, 136]]"]);' } },
  ],
};
