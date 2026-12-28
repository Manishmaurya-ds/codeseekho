export default {
  id: 'js-pr-school',
  title: { en: 'School, home, health', hi: 'School, ghar, sehat' },
  blocks: [
    { exercise: { task: { en: `Write the function \`passList\`. Names of all who have at least 35 in **every** subject \`{ name, marks: [...] }\`.

- \`passList([{ name: 'A', marks: [40, 35] }, { name: 'B', marks: [90, 20] }])\` → \`["A"]\`
- \`passList([])\` → \`[]\``, hi: `Function \`passList\` likho. Un sab ke naam jinke **har** subject mein kam se kam 35 \`{ name, marks: [...] }\`.

- \`passList([{ name: 'A', marks: [40, 35] }, { name: 'B', marks: [90, 20] }])\` → \`["A"]\`
- \`passList([])\` → \`[]\`` }, starter: `function passList(l) {
  
}`, solution: `function passList(l) {
  return l.filter((s) => s.marks.every((m) => m >= 35)).map((s) => s.name);
}`, test: `return jsx({"f":"passList","args":["[{ name: 'A', marks: [40, 35] }, { name: 'B', marks: [90, 20] }]","[]"]},["[\\"A\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`attendance\`. Percent of \`'P'\` in a text such as \`'PPAP'\`, rounded; nothing: 0.

- \`attendance('PPAP')\` → \`75\`
- \`attendance('')\` → \`0\``, hi: `Function \`attendance\` likho. \`'PPAP'\` mein \`'P'\` ka percent, rounded; khaali: 0.

- \`attendance('PPAP')\` → \`75\`
- \`attendance('')\` → \`0\`` }, starter: `function attendance(t) {
  
}`, solution: `function attendance(t) {
  return t
    ? Math.round(([...t].filter((c) => c === 'P').length / t.length) * 100)
    : 0;
}`, test: `return jsx({"f":"attendance","args":["'PPAP'","''","'PPP'"]},["75","0","100"]);` } },
    { exercise: { task: { en: `Write the function \`classesNeeded\`. You were present \`p\` of \`n\` times. How many classes in a row must you attend to reach 75 %?

- \`classesNeeded(5, 10)\` → \`10\`
- \`classesNeeded(9, 10)\` → \`0\``, hi: `Function \`classesNeeded\` likho. \`n\` mein se \`p\` baar present. 75 % ke liye lagataar kitni classes?

- \`classesNeeded(5, 10)\` → \`10\`
- \`classesNeeded(9, 10)\` → \`0\`` }, starter: `function classesNeeded(p, n) {
  
}`, solution: `function classesNeeded(p, n) {
  let k = 0;
  while ((p + k) / (n + k) < 0.75) k++;
  return k;
}`, test: 'return jsx({"f":"classesNeeded","args":["5, 10","9, 10","0, 1"]},["10","0","3"]);' } },
    { exercise: { task: { en: `Write the function \`cgpaOf\`. Credits and grade points \`[[credits, points], …]\`: CGPA with two digits.

- \`cgpaOf([[4, 9], [3, 8], [2, 10]])\` → \`8.89\`
- \`cgpaOf([[1, 7]])\` → \`7\``, hi: `Function \`cgpaOf\` likho. Credits aur grade points \`[[credits, points], …]\`: CGPA do digits.

- \`cgpaOf([[4, 9], [3, 8], [2, 10]])\` → \`8.89\`
- \`cgpaOf([[1, 7]])\` → \`7\`` }, starter: `function cgpaOf(l) {
  
}`, solution: `function cgpaOf(l) {
  return (
    Math.round(
      (l.reduce((s, [c, p]) => s + c * p, 0) /
        l.reduce((s, [c]) => s + c, 0)) *
        100,
    ) / 100
  );
}`, test: 'return jsx({"f":"cgpaOf","args":["[[4, 9], [3, 8], [2, 10]]","[[1, 7]]"]},["8.89","7"]);' } },
    { exercise: { task: { en: `Write the function \`dropLowest\`. Average without the \`k\` lowest marks, two digits.

- \`dropLowest([50, 90, 70], 1)\` → \`80\`
- \`dropLowest([10, 20], 0)\` → \`15\``, hi: `Function \`dropLowest\` likho. \`k\` sabse kam marks ke bina average, do digits.

- \`dropLowest([50, 90, 70], 1)\` → \`80\`
- \`dropLowest([10, 20], 0)\` → \`15\`` }, starter: `function dropLowest(m, k) {
  
}`, solution: `function dropLowest(m, k) {
  const l = m.toSorted((a, b) => a - b).slice(k);
  return Math.round((l.reduce((a, b) => a + b) / l.length) * 100) / 100;
}`, test: 'return jsx({"f":"dropLowest","args":["[50, 90, 70], 1","[10, 20], 0"]},["80","15"]);' } },
    { exercise: { task: { en: `Write the function \`seatPlan\`. Names row by row on desks with \`k\` seats: list of rows, empty seats \`'-'\`.

- \`seatPlan(['A', 'B', 'C', 'D', 'E'], 3)\` → \`[["A", "B", "C"], ["D", "E", "-"]]\`
- \`seatPlan(['A'], 2)\` → \`[["A", "-"]]\``, hi: `Function \`seatPlan\` likho. Naam row by row, har desk \`k\` seats: rows ki list, khaali \`'-'\`.

- \`seatPlan(['A', 'B', 'C', 'D', 'E'], 3)\` → \`[["A", "B", "C"], ["D", "E", "-"]]\`
- \`seatPlan(['A'], 2)\` → \`[["A", "-"]]\`` }, starter: `function seatPlan(n, k) {
  
}`, solution: `function seatPlan(n, k) {
  return Array.from({ length: Math.ceil(n.length / k) }, (_, r) =>
    Array.from({ length: k }, (__, c) => n[r * k + c] ?? '-'),
  );
}`, test: `return jsx({"f":"seatPlan","args":["['A', 'B', 'C', 'D', 'E'], 3","['A'], 2"]},["[[\\"A\\", \\"B\\", \\"C\\"], [\\"D\\", \\"E\\", \\"-\\"]]","[[\\"A\\", \\"-\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`quizScore\`. Answers and key: +4 right, −1 wrong, 0 for \`''\`.

- \`quizScore(['a', 'b', '', 'd'], ['a', 'c', 'b', 'd'])\` → \`7\`
- \`quizScore([], [])\` → \`0\``, hi: `Function \`quizScore\` likho. Answers aur key: +4 sahi, −1 galat, \`''\` 0.

- \`quizScore(['a', 'b', '', 'd'], ['a', 'c', 'b', 'd'])\` → \`7\`
- \`quizScore([], [])\` → \`0\`` }, starter: `function quizScore(a, key) {
  
}`, solution: `function quizScore(a, key) {
  return a.reduce(
    (s, x, i) => s + (x === '' ? 0 : x === key[i] ? 4 : -1),
    0,
  );
}`, test: `return jsx({"f":"quizScore","args":["['a', 'b', '', 'd'], ['a', 'c', 'b', 'd']","[], []"]},["7","0"]);` } },
    { exercise: { task: { en: `Write the function \`bmiGroup\`. \`kg / m²\`: under 18.5 \`'low'\`, under 25 \`'normal'\`, otherwise \`'high'\`.

- \`bmiGroup(50, 1.8)\` → \`"low"\`
- \`bmiGroup(70, 1.75)\` → \`"normal"\``, hi: `Function \`bmiGroup\` likho. \`kg / m²\`: 18.5 se kam \`'low'\`, 25 se kam \`'normal'\`, warna \`'high'\`.

- \`bmiGroup(50, 1.8)\` → \`"low"\`
- \`bmiGroup(70, 1.75)\` → \`"normal"\`` }, starter: `function bmiGroup(kg, m) {
  
}`, solution: `function bmiGroup(kg, m) {
  const b = kg / (m * m);
  return b < 18.5 ? 'low' : b < 25 ? 'normal' : 'high';
}`, test: 'return jsx({"f":"bmiGroup","args":["50, 1.8","70, 1.75","95, 1.7"]},["\\"low\\"","\\"normal\\"","\\"high\\""]);' } },
    { exercise: { task: { en: `Write the function \`waterPlan\`. Drink \`litres\` between \`from\` and \`to\` o'clock, one glass (0.25 l) at even distances, the first at \`from\`: the times as \`'8:00'\`.

- \`waterPlan(1, 8, 14)\` → \`["8:00", "10:00", "12:00", "14:00"]\`
- \`waterPlan(0.5, 10, 11)\` → \`["10:00", "11:00"]\``, hi: `Function \`waterPlan\` likho. \`from\` se \`to\` baje ke beech \`litres\` paani, glass 0.25 l, barabar fasle, pehla \`from\` par: times \`'8:00'\`.

- \`waterPlan(1, 8, 14)\` → \`["8:00", "10:00", "12:00", "14:00"]\`
- \`waterPlan(0.5, 10, 11)\` → \`["10:00", "11:00"]\`` }, starter: `function waterPlan(litres, from, to) {
  
}`, solution: `function waterPlan(litres, from, to) {
  const n = Math.ceil(litres / 0.25);
  return Array.from({ length: n }, (_, i) => {
    const m = Math.round(from * 60 + (i * (to - from) * 60) / (n - 1));
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
}`, test: 'return jsx({"f":"waterPlan","args":["1, 8, 14","0.5, 10, 11"]},["[\\"8:00\\", \\"10:00\\", \\"12:00\\", \\"14:00\\"]","[\\"10:00\\", \\"11:00\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`stepsGoal\`. Steps per day: on how many days was the \`goal\` reached, and what is the longest row of such days?

- \`stepsGoal([9000, 11000, 12000, 5000, 10000], 10000)\` → \`[3, 2]\`
- \`stepsGoal([], 5)\` → \`[0, 0]\``, hi: `Function \`stepsGoal\` likho. Har din steps: \`goal\` kitne din poora, aur aise dinon ki sabse lambi qatar?

- \`stepsGoal([9000, 11000, 12000, 5000, 10000], 10000)\` → \`[3, 2]\`
- \`stepsGoal([], 5)\` → \`[0, 0]\`` }, starter: `function stepsGoal(l, goal) {
  
}`, solution: `function stepsGoal(l, goal) {
  let run = 0;
  let best = 0;
  for (const s of l) {
    run = s >= goal ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return [l.filter((s) => s >= goal).length, best];
}`, test: 'return jsx({"f":"stepsGoal","args":["[9000, 11000, 12000, 5000, 10000], 10000","[], 5"]},["[3, 2]","[0, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`scaleRecipe\`. Ingredients for \`from\` people → for \`to\` people, one digit.

- \`scaleRecipe({ flour: 200, eggs: 2 }, 4, 6)\` → \`{ flour: 300, eggs: 3 }\`
- \`scaleRecipe({ rice: 100 }, 2, 1)\` → \`{ rice: 50 }\``, hi: `Function \`scaleRecipe\` likho. \`from\` logon ki ingredients → \`to\` logon ki, ek digit.

- \`scaleRecipe({ flour: 200, eggs: 2 }, 4, 6)\` → \`{ flour: 300, eggs: 3 }\`
- \`scaleRecipe({ rice: 100 }, 2, 1)\` → \`{ rice: 50 }\`` }, starter: `function scaleRecipe(r, from, to) {
  
}`, solution: `function scaleRecipe(r, from, to) {
  return Object.fromEntries(
    Object.entries(r).map(([k, v]) => [
      k,
      Math.round((v / from) * to * 10) / 10,
    ]),
  );
}`, test: 'return jsx({"f":"scaleRecipe","args":["{ flour: 200, eggs: 2 }, 4, 6","{ rice: 100 }, 2, 1"]},[["{ flour: 300, eggs: 3 }","{ eggs: 3, flour: 300 }"],"{ rice: 50 }"]);' } },
    { exercise: { task: { en: `Write the function \`canCook\`. Which recipes \`{ name, needs: [...] }\` are possible with what is in the kitchen?

- \`canCook([{ name: 'Tea', needs: ['milk', 'leaves'] }, { name: 'Omelette', needs: ['eggs'] }], ['milk', 'leaves'])\` → \`["Tea"]\`
- \`canCook([], [])\` → \`[]\``, hi: `Function \`canCook\` likho. Kitchen ki cheezon se kaunsi recipes \`{ name, needs: [...] }\` ban sakti hain?

- \`canCook([{ name: 'Tea', needs: ['milk', 'leaves'] }, { name: 'Omelette', needs: ['eggs'] }], ['milk', 'leaves'])\` → \`["Tea"]\`
- \`canCook([], [])\` → \`[]\`` }, starter: `function canCook(recipes, have) {
  
}`, solution: `function canCook(recipes, have) {
  return recipes
    .filter((r) => r.needs.every((n) => have.includes(n)))
    .map((r) => r.name);
}`, test: `return jsx({"f":"canCook","args":["[{ name: 'Tea', needs: ['milk', 'leaves'] }, { name: 'Omelette', needs: ['eggs'] }], ['milk', 'leaves']","[], []"]},["[\\"Tea\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`shoppingFor\`. What must be bought for the recipes? Needs \`{ name: amount }\` summed up, minus what is there; only positive.

- \`shoppingFor([{ milk: 2, eggs: 1 }, { milk: 1 }], { milk: 1, eggs: 5 })\` → \`{ milk: 2 }\`
- \`shoppingFor([], {})\` → \`{}\``, hi: `Function \`shoppingFor\` likho. Recipes ke liye kya kharidna? Needs \`{ name: amount }\` ka jod minus jo hai; sirf positive.

- \`shoppingFor([{ milk: 2, eggs: 1 }, { milk: 1 }], { milk: 1, eggs: 5 })\` → \`{ milk: 2 }\`
- \`shoppingFor([], {})\` → \`{}\`` }, starter: `function shoppingFor(needs, have) {
  
}`, solution: `function shoppingFor(needs, have) {
  const all = {};
  for (const n of needs)
    for (const [k, v] of Object.entries(n)) all[k] = (all[k] ?? 0) + v;
  return Object.fromEntries(
    Object.entries(all)
      .map(([k, v]) => [k, v - (have[k] ?? 0)])
      .filter(([, v]) => v > 0),
  );
}`, test: 'return jsx({"f":"shoppingFor","args":["[{ milk: 2, eggs: 1 }, { milk: 1 }], { milk: 1, eggs: 5 }","[], {}"]},["{ milk: 2 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`expiresSoon\`. Food \`{ name, until }\` (ISO): what goes bad within \`days\` from \`today\` (already bad ones, too), soonest first.

- \`expiresSoon([], '2026-01-01', 1)\` → \`[]\``, hi: `Function \`expiresSoon\` likho. Khana \`{ name, until }\` (ISO): \`today\` se \`days\` mein kya kharab (kharab ho chuka bhi), pehle wala pehle.

- \`expiresSoon([], '2026-01-01', 1)\` → \`[]\`` }, starter: `function expiresSoon(food, today, days) {
  
}`, solution: `function expiresSoon(food, today, days) {
  return food
    .filter(
      (f) => (Date.parse(f.until) - Date.parse(today)) / 864e5 <= days,
    )
    .sort((a, b) => (a.until < b.until ? -1 : 1))
    .map((f) => f.name);
}`, test: `return jsx({"f":"expiresSoon","args":["[{ name: 'Milk', until: '2026-01-03' }, { name: 'Rice', until: '2027-01-01' }, { name: 'Bread', until: '2026-01-01' }], '2026-01-02', 2","[], '2026-01-01', 1"]},["[\\"Bread\\", \\"Milk\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`unitsUsed\`. Meter readings of an electricity meter: units per month, and the month (index) with the most.

- \`unitsUsed([100, 250, 330, 600])\` → \`{ units: [150, 80, 270], top: 2 }\`
- \`unitsUsed([5, 10])\` → \`{ units: [5], top: 0 }\``, hi: `Function \`unitsUsed\` likho. Bijli meter ki readings: har mahine units, aur sabse zyada wala mahina (index).

- \`unitsUsed([100, 250, 330, 600])\` → \`{ units: [150, 80, 270], top: 2 }\`
- \`unitsUsed([5, 10])\` → \`{ units: [5], top: 0 }\`` }, starter: `function unitsUsed(r) {
  
}`, solution: `function unitsUsed(r) {
  const u = r.slice(1).map((x, i) => x - r[i]);
  return { units: u, top: u.indexOf(Math.max(...u)) };
}`, test: 'return jsx({"f":"unitsUsed","args":["[100, 250, 330, 600]","[5, 10]"]},[["{ units: [150, 80, 270], top: 2 }","{ top: 2, units: [150, 80, 270] }"],["{ units: [5], top: 0 }","{ top: 0, units: [5] }"]]);' } },
    { exercise: { task: { en: `Write the function \`paintNeeded\`. Litres of paint: walls \`[w, h]\` minus \`openings\` m², two coats, 10 m² per litre, rounded up.

- \`paintNeeded([[4, 3], [5, 3]], 3)\` → \`5\`
- \`paintNeeded([[1, 1]], 0)\` → \`1\``, hi: `Function \`paintNeeded\` likho. Paint litres: deewarein \`[w, h]\` minus \`openings\` m², do coat, 10 m² per litre, upar round.

- \`paintNeeded([[4, 3], [5, 3]], 3)\` → \`5\`
- \`paintNeeded([[1, 1]], 0)\` → \`1\`` }, starter: `function paintNeeded(walls, openings) {
  
}`, solution: `function paintNeeded(walls, openings) {
  return Math.ceil(
    ((walls.reduce((s, [w, h]) => s + w * h, 0) - openings) * 2) / 10,
  );
}`, test: 'return jsx({"f":"paintNeeded","args":["[[4, 3], [5, 3]], 3","[[1, 1]], 0"]},["5","1"]);' } },
    { exercise: { task: { en: `Write the function \`tilesNeeded\`. Tiles of \`t\` × \`t\` cm for a floor in cm (cut pieces count as whole ones).

- \`tilesNeeded(300, 250, 30)\` → \`90\`
- \`tilesNeeded(100, 100, 50)\` → \`4\``, hi: `Function \`tilesNeeded\` likho. \`t\` × \`t\` cm tiles, floor cm mein (kate tukde poore ginte hain).

- \`tilesNeeded(300, 250, 30)\` → \`90\`
- \`tilesNeeded(100, 100, 50)\` → \`4\`` }, starter: `function tilesNeeded(w, h, t) {
  
}`, solution: `function tilesNeeded(w, h, t) {
  return Math.ceil(w / t) * Math.ceil(h / t);
}`, test: 'return jsx({"f":"tilesNeeded","args":["300, 250, 30","100, 100, 50"]},["90","4"]);' } },
    { exercise: { task: { en: `Write the function \`carpool\`. Seats per car (\`seats\`), names: who sits in which car? The first one of each car drives.

- \`carpool(['A', 'B', 'C', 'D', 'E'], 4)\` → \`[{ driver: "A", riders: ["B", "C", "D"] }, { driver: "E", riders: [] }]\`
- \`carpool(['A'], 4)\` → \`[{ driver: "A", riders: [] }]\``, hi: `Function \`carpool\` likho. Har car mein \`seats\`, naam: kaun kis car mein? Har car ka pehla driver.

- \`carpool(['A', 'B', 'C', 'D', 'E'], 4)\` → \`[{ driver: "A", riders: ["B", "C", "D"] }, { driver: "E", riders: [] }]\`
- \`carpool(['A'], 4)\` → \`[{ driver: "A", riders: [] }]\`` }, starter: `function carpool(names, seats) {
  
}`, solution: `function carpool(names, seats) {
  return Array.from({ length: Math.ceil(names.length / seats) }, (_, i) => {
    const [driver, ...riders] = names.slice(i * seats, i * seats + seats);
    return { driver, riders };
  });
}`, test: `return jsx({"f":"carpool","args":["['A', 'B', 'C', 'D', 'E'], 4","['A'], 4"]},["[{ driver: \\"A\\", riders: [\\"B\\", \\"C\\", \\"D\\"] }, { driver: \\"E\\", riders: [] }]","[{ driver: \\"A\\", riders: [] }]"]);` } },
    { exercise: { task: { en: `Write the function \`choreWheel\`. Tasks rotate each week: who does what in week \`w\` (0 …)? \`{ person: task }\`

- \`choreWheel(['A', 'B', 'C'], ['cook', 'clean', 'shop'], 1)\` → \`{ A: "clean", B: "shop", C: "cook" }\`
- \`choreWheel(['A'], ['cook'], 9)\` → \`{ A: "cook" }\``, hi: `Function \`choreWheel\` likho. Kaam har hafte ghoomte hain: week \`w\` (0 …) mein kaun kya? \`{ person: task }\`

- \`choreWheel(['A', 'B', 'C'], ['cook', 'clean', 'shop'], 1)\` → \`{ A: "clean", B: "shop", C: "cook" }\`
- \`choreWheel(['A'], ['cook'], 9)\` → \`{ A: "cook" }\`` }, starter: `function choreWheel(people, tasks, w) {
  
}`, solution: `function choreWheel(people, tasks, w) {
  return Object.fromEntries(
    people.map((p, i) => [p, tasks[(i + w) % tasks.length]]),
  );
}`, test: `return jsx({"f":"choreWheel","args":["['A', 'B', 'C'], ['cook', 'clean', 'shop'], 1","['A'], ['cook'], 9"]},["{ A: \\"clean\\", B: \\"shop\\", C: \\"cook\\" }","{ A: \\"cook\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`examPlan\`. Topics with hours \`{ name, hours }\` and \`perDay\` hours: plan by days, topics in order, longer ones are divided: list of \`{ name: hours }\`.

- \`examPlan([{ name: 'SQL', hours: 3 }, { name: 'JS', hours: 4 }], 5)\` → \`[{ SQL: 3, JS: 2 }, { JS: 2 }]\`
- \`examPlan([{ name: 'A', hours: 1 }], 5)\` → \`[{ A: 1 }]\``, hi: `Function \`examPlan\` likho. Topics \`{ name, hours }\` aur \`perDay\` ghante: dinon ka plan, order mein, lambe baante hue: \`{ name: hours }\` ki list.

- \`examPlan([{ name: 'SQL', hours: 3 }, { name: 'JS', hours: 4 }], 5)\` → \`[{ SQL: 3, JS: 2 }, { JS: 2 }]\`
- \`examPlan([{ name: 'A', hours: 1 }], 5)\` → \`[{ A: 1 }]\`` }, starter: `function examPlan(topics, perDay) {
  
}`, solution: `function examPlan(topics, perDay) {
  const days = [];
  let free = 0;
  for (const { name, hours } of topics) {
    let h = hours;
    while (h > 0) {
      if (!free) {
        days.push({});
        free = perDay;
      }
      const x = Math.min(h, free);
      days.at(-1)[name] = x;
      h -= x;
      free -= x;
    }
  }
  return days;
}`, test: `return jsx({"f":"examPlan","args":["[{ name: 'SQL', hours: 3 }, { name: 'JS', hours: 4 }], 5","[{ name: 'A', hours: 1 }], 5"]},[["[{ SQL: 3, JS: 2 }, { JS: 2 }]","[{ JS: 2, SQL: 3 }, { JS: 2 }]"],"[{ A: 1 }]"]);` } },
  ],
};
