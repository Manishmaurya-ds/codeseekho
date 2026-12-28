export default {
  id: 'js-in-farm',
  title: { en: 'Farming and weather', hi: 'Kheti aur mausam' },
  blocks: [
    { en: 'Farm apps show prices, weather, water need and field maps, often on cheap phones with a bad network. So: small pages, offline mode, big buttons.', hi: 'Kheti ke apps prices, mausam, paani ki zaroorat, field maps dikhate hain, aksar saste phones aur kharab network par. Isliye: chhote pages, offline mode, bade buttons.' },
    { exercise: { task: { en: `Write the function \`landUnits\`. Acres in square metres and hectares: \`{ m2, ha }\` (1 acre = 4046.86 m²), whole and two digits.

- \`landUnits(1)\` → \`{ m2: 4047, ha: 0.4 }\`
- \`landUnits(2.5)\` → \`{ m2: 10117, ha: 1.01 }\``, hi: `Function \`landUnits\` likho. Acre ko square metre aur hectare mein: \`{ m2, ha }\` (1 acre = 4046.86 m²), poora aur do digits.

- \`landUnits(1)\` → \`{ m2: 4047, ha: 0.4 }\`
- \`landUnits(2.5)\` → \`{ m2: 10117, ha: 1.01 }\`` }, starter: `function landUnits(acres) {
  
}`, solution: `function landUnits(acres) {
  return {
    m2: Math.round(acres * 4046.86),
    ha: Math.round(acres * 40.4686) / 100,
  };
}`, test: 'return jsx({"f":"landUnits","args":["1","2.5"]},[["{ m2: 4047, ha: 0.4 }","{ ha: 0.4, m2: 4047 }"],["{ m2: 10117, ha: 1.01 }","{ ha: 1.01, m2: 10117 }"]]);' } },
    { exercise: { task: { en: `Write the function \`seedNeed\`. Seeds: area in m², distance between rows and plants in cm, \`rate\` percent come up. Rounded up.

- \`seedNeed(100, 50, 20, 80)\` → \`1250\`
- \`seedNeed(10, 100, 100, 100)\` → \`10\``, hi: `Function \`seedNeed\` likho. Beej: area m², rows aur paudhon ki doori cm, \`rate\` percent ugte hain. Upar round.

- \`seedNeed(100, 50, 20, 80)\` → \`1250\`
- \`seedNeed(10, 100, 100, 100)\` → \`10\`` }, starter: `function seedNeed(m2, rowCm, plantCm, rate) {
  
}`, solution: `function seedNeed(m2, rowCm, plantCm, rate) {
  return Math.ceil(m2 / ((rowCm / 100) * (plantCm / 100)) / (rate / 100));
}`, test: 'return jsx({"f":"seedNeed","args":["100, 50, 20, 80","10, 100, 100, 100"]},["1250","10"]);' } },
    { exercise: { task: { en: `Write the function \`waterToday\`. Need in mm minus rain of the last days (each day counts half as much as the one after it); litres for \`m2\` (1 mm = 1 l per m²). \`rain\` oldest first.

- \`waterToday(10, [4, 2, 1], 100)\` → \`700\`
- \`waterToday(5, [0, 20], 50)\` → \`0\``, hi: `Function \`waterToday\` likho. Zaroorat mm minus pichhle dinon ki baarish (har din agle se aadha ginta hai); \`m2\` ke litres (1 mm = 1 l per m²). \`rain\` purana pehle.

- \`waterToday(10, [4, 2, 1], 100)\` → \`700\`
- \`waterToday(5, [0, 20], 50)\` → \`0\`` }, starter: `function waterToday(need, rain, m2) {
  
}`, solution: `function waterToday(need, rain, m2) {
  const had = rain.reduce((s, r) => s / 2 + r, 0);
  return Math.max(0, need - had) * m2;
}`, test: 'return jsx({"f":"waterToday","args":["10, [4, 2, 1], 100","5, [0, 20], 50"]},["700","0"]);' } },
    { exercise: { task: { en: `Write the function \`mandiBest\`. Prices per market \`{ name, price, km }\`, \`qty\` quintals, transport 8 per km and trip: the market with the best result.

- \`mandiBest([{ name: 'Pune', price: 2000, km: 100 }, { name: 'Local', price: 1950, km: 5 }], 10)\` → \`"Local"\`
- \`mandiBest([{ name: 'Pune', price: 2000, km: 100 }, { name: 'Local', price: 1950, km: 5 }], 50)\` → \`"Pune"\``, hi: `Function \`mandiBest\` likho. Mandi prices \`{ name, price, km }\`, \`qty\` quintal, transport 8 per km: sabse achhe nateeje wali mandi.

- \`mandiBest([{ name: 'Pune', price: 2000, km: 100 }, { name: 'Local', price: 1950, km: 5 }], 10)\` → \`"Local"\`
- \`mandiBest([{ name: 'Pune', price: 2000, km: 100 }, { name: 'Local', price: 1950, km: 5 }], 50)\` → \`"Pune"\`` }, starter: `function mandiBest(l, qty) {
  
}`, solution: `function mandiBest(l, qty) {
  return l.reduce((a, b) =>
    b.price * qty - b.km * 8 > a.price * qty - a.km * 8 ? b : a,
  ).name;
}`, test: `return jsx({"f":"mandiBest","args":["[{ name: 'Pune', price: 2000, km: 100 }, { name: 'Local', price: 1950, km: 5 }], 10","[{ name: 'Pune', price: 2000, km: 100 }, { name: 'Local', price: 1950, km: 5 }], 50"]},["\\"Local\\"","\\"Pune\\""]);` } },
    { exercise: { task: { en: `Write the function \`growingDays\`. Growing degree days: sum of \`(max + min) / 2 − base\`, never negative per day.

- \`growingDays([[30, 20], [28, 16], [10, 4]], 10)\` → \`27\`
- \`growingDays([], 10)\` → \`0\``, hi: `Function \`growingDays\` likho. Growing degree days: \`(max + min) / 2 − base\` ka jod, kisi din negative nahi.

- \`growingDays([[30, 20], [28, 16], [10, 4]], 10)\` → \`27\`
- \`growingDays([], 10)\` → \`0\`` }, starter: `function growingDays(days, base) {
  
}`, solution: `function growingDays(days, base) {
  return days.reduce((s, [a, b]) => s + Math.max(0, (a + b) / 2 - base), 0);
}`, test: 'return jsx({"f":"growingDays","args":["[[30, 20], [28, 16], [10, 4]], 10","[], 10"]},["27","0"]);' } },
    { exercise: { task: { en: `Write the function \`frostNights\`. Nights with a forecast below \`limit\` degrees: dates; the warning goes out the evening before (ISO, one day earlier).

- \`frostNights({ '2026-01-05': 1, '2026-01-06': 6 }, 3)\` → \`["2026-01-04"]\`
- \`frostNights({}, 0)\` → \`[]\``, hi: `Function \`frostNights\` likho. \`limit\` se kam forecast wali raatein: warning ek din pehle ki shaam (ISO, ek din pehle).

- \`frostNights({ '2026-01-05': 1, '2026-01-06': 6 }, 3)\` → \`["2026-01-04"]\`
- \`frostNights({}, 0)\` → \`[]\`` }, starter: `function frostNights(f, limit) {
  
}`, solution: `function frostNights(f, limit) {
  return Object.entries(f)
    .filter(([, t]) => t < limit)
    .map(([d]) =>
      new Date(Date.parse(d) - 864e5).toISOString().slice(0, 10),
    );
}`, test: `return jsx({"f":"frostNights","args":["{ '2026-01-05': 1, '2026-01-06': 6 }, 3","{}, 0"]},["[\\"2026-01-04\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`harvestPlan\`. Fields \`{ name, ripe }\` (day), one per day can be harvested: day for each, the first ripe one first, never before it is ripe.

- \`harvestPlan([{ name: 'A', ripe: 5 }, { name: 'B', ripe: 3 }, { name: 'C', ripe: 3 }])\` → \`{ B: 3, C: 4, A: 5 }\`
- \`harvestPlan([])\` → \`{}\``, hi: `Function \`harvestPlan\` likho. Fields \`{ name, ripe }\` (din), roz ek ki katai: har ek ka din, pehle pakne wala pehle, pakne se pehle nahi.

- \`harvestPlan([{ name: 'A', ripe: 5 }, { name: 'B', ripe: 3 }, { name: 'C', ripe: 3 }])\` → \`{ B: 3, C: 4, A: 5 }\`
- \`harvestPlan([])\` → \`{}\`` }, starter: `function harvestPlan(l) {
  
}`, solution: `function harvestPlan(l) {
  let day = 0;
  return Object.fromEntries(
    l
      .toSorted((a, b) => a.ripe - b.ripe)
      .map((f) => {
        day = Math.max(day + 1, f.ripe);
        return [f.name, day];
      }),
  );
}`, test: `return jsx({"f":"harvestPlan","args":["[{ name: 'A', ripe: 5 }, { name: 'B', ripe: 3 }, { name: 'C', ripe: 3 }]","[]"]},[["{ B: 3, C: 4, A: 5 }","{ A: 5, B: 3, C: 4 }"],"{}"]);` } },
    { exercise: { task: { en: `Write the function \`mixFeed\`. Mix two feeds with \`a\` % and \`b\` % protein so that \`goal\` % come out: share of the first in percent (rounded), null if it is not possible.

- \`mixFeed(40, 10, 16)\` → \`20\`
- \`mixFeed(20, 10, 30)\` → \`null\``, hi: `Function \`mixFeed\` likho. \`a\` % aur \`b\` % protein wale do chaare milao ki \`goal\` % ho: pehle ka hissa percent (rounded), na ho toh null.

- \`mixFeed(40, 10, 16)\` → \`20\`
- \`mixFeed(20, 10, 30)\` → \`null\`` }, starter: `function mixFeed(a, b, goal) {
  
}`, solution: `function mixFeed(a, b, goal) {
  const p = (goal - b) / (a - b);
  return p < 0 || p > 1 ? null : Math.round(p * 100);
}`, test: 'return jsx({"f":"mixFeed","args":["40, 10, 16","20, 10, 30"]},["20","null"]);' } },
    { exercise: { task: { en: `Write the function \`milkBill\`. Milk deliveries \`{ litres, fat }\`: price per litre = fat × 7.5, sum with two digits.

- \`milkBill([{ litres: 10, fat: 4 }, { litres: 5, fat: 6.5 }])\` → \`543.75\`
- \`milkBill([])\` → \`0\``, hi: `Function \`milkBill\` likho. Doodh \`{ litres, fat }\`: price per litre = fat × 7.5, jod do digits.

- \`milkBill([{ litres: 10, fat: 4 }, { litres: 5, fat: 6.5 }])\` → \`543.75\`
- \`milkBill([])\` → \`0\`` }, starter: `function milkBill(l) {
  
}`, solution: `function milkBill(l) {
  return (
    Math.round(l.reduce((s, d) => s + d.litres * d.fat * 7.5, 0) * 100) /
    100
  );
}`, test: 'return jsx({"f":"milkBill","args":["[{ litres: 10, fat: 4 }, { litres: 5, fat: 6.5 }]","[]"]},["543.75","0"]);' } },
    { exercise: { task: { en: `Write the function \`cropRotation\`. In no field may the same crop family stand two years in a row: list of the errors \`'field A: year 2'\` for \`{ A: ['rice', 'rice'] }\` with families \`{ rice: 'grass' }\`.

- \`cropRotation({ A: ['rice', 'wheat', 'pea'], B: ['pea', 'rice'] }, { rice: 'grass', wheat: 'grass', pea: 'legume' })\` → \`["field A: year 2"]\`
- \`cropRotation({}, {})\` → \`[]\``, hi: `Function \`cropRotation\` likho. Kisi field mein do saal lagataar same family nahi: \`{ A: ['rice', 'rice'] }\` aur families \`{ rice: 'grass' }\` ke liye errors \`'field A: year 2'\`.

- \`cropRotation({ A: ['rice', 'wheat', 'pea'], B: ['pea', 'rice'] }, { rice: 'grass', wheat: 'grass', pea: 'legume' })\` → \`["field A: year 2"]\`
- \`cropRotation({}, {})\` → \`[]\`` }, starter: `function cropRotation(fields, fam) {
  
}`, solution: `function cropRotation(fields, fam) {
  return Object.entries(fields).flatMap(([f, y]) =>
    y.flatMap((c, i) =>
      i && fam[c] === fam[y[i - 1]] ? [\`field \${f}: year \${i + 1}\`] : [],
    ),
  );
}`, test: `return jsx({"f":"cropRotation","args":["{ A: ['rice', 'wheat', 'pea'], B: ['pea', 'rice'] }, { rice: 'grass', wheat: 'grass', pea: 'legume' }","{}, {}"]},["[\\"field A: year 2\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`animalAlert\`. Collars send steps per hour. An alarm if the last value is less than half of the average of the ones before.

- \`animalAlert([100, 120, 110, 40])\` → \`true\`
- \`animalAlert([100, 90])\` → \`false\``, hi: `Function \`animalAlert\` likho. Collar har ghante steps bhejta hai. Alarm agar aakhri value pehle walon ke average ke aadhe se kam.

- \`animalAlert([100, 120, 110, 40])\` → \`true\`
- \`animalAlert([100, 90])\` → \`false\`` }, starter: `function animalAlert(v) {
  
}`, solution: `function animalAlert(v) {
  return (
    v.length > 1 &&
    v.at(-1) < v.slice(0, -1).reduce((a, b) => a + b) / (v.length - 1) / 2
  );
}`, test: 'return jsx({"f":"animalAlert","args":["[100, 120, 110, 40]","[100, 90]","[5]"]},["true","false","false"]);' } },
    { exercise: { task: { en: `Write the function \`soilAdvice\`. pH: under 5.5 \`'add lime'\`, over 7.5 \`'add sulphur'\`, otherwise \`'fine'\`; if moisture is under 20, add \`', water it'\`.

- \`soilAdvice(5, 30)\` → \`"add lime"\`
- \`soilAdvice(8, 10)\` → \`"add sulphur, water it"\``, hi: `Function \`soilAdvice\` likho. pH: 5.5 se kam \`'add lime'\`, 7.5 se zyada \`'add sulphur'\`, warna \`'fine'\`; moisture 20 se kam toh \`', water it'\`.

- \`soilAdvice(5, 30)\` → \`"add lime"\`
- \`soilAdvice(8, 10)\` → \`"add sulphur, water it"\`` }, starter: `function soilAdvice(ph, moisture) {
  
}`, solution: `function soilAdvice(ph, moisture) {
  return (
    (ph < 5.5 ? 'add lime' : ph > 7.5 ? 'add sulphur' : 'fine') +
    (moisture < 20 ? ', water it' : '')
  );
}`, test: 'return jsx({"f":"soilAdvice","args":["5, 30","8, 10","6.5, 15"]},["\\"add lime\\"","\\"add sulphur, water it\\"","\\"fine, water it\\""]);' } },
  ],
};
