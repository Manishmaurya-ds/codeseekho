export default {
  id: 'js-pr-india',
  title: { en: 'Around the corner: problems from daily life', hi: 'Gali ke paas: roz ki zindagi ke problems' },
  blocks: [
    { en: 'Nothing abstract here: tea stalls, trains, cricket, weddings, power cuts. Whoever can turn such things into code can program.', hi: 'Yahan kuch abstract nahi: chai stall, trains, cricket, shaadi, bijli jaana. Jo aisi cheezein code mein badal sake woh programmer hai.' },
    { exercise: { task: { en: `Write the function \`teaStall\`. A stall sold cups at different hours \`{ hour: cups }\`. The hour with the most cups, and how many of the daily total in percent (rounded): \`[hour, percent]\`.

- \`teaStall({ 7: 40, 8: 90, 17: 70 })\` → \`[8, 45]\`
- \`teaStall({ 9: 5 })\` → \`[9, 100]\``, hi: `Function \`teaStall\` likho. Stall ne alag ghanton mein cups beche \`{ hour: cups }\`. Sabse zyada wala ghanta, aur din ke total ka kitna percent (rounded): \`[hour, percent]\`.

- \`teaStall({ 7: 40, 8: 90, 17: 70 })\` → \`[8, 45]\`
- \`teaStall({ 9: 5 })\` → \`[9, 100]\`` }, starter: `function teaStall(sold) {
  
}`, solution: `function teaStall(sold) {
  const [hour, cups] = Object.entries(sold).reduce((a, b) =>
    b[1] > a[1] ? b : a,
  );
  return [
    Number(hour),
    Math.round(
      (cups / Object.values(sold).reduce((a, b) => a + b, 0)) * 100,
    ),
  ];
}`, test: 'return jsx({"f":"teaStall","args":["{ 7: 40, 8: 90, 17: 70 }","{ 9: 5 }"]},["[8, 45]","[9, 100]"]);' } },
    { exercise: { task: { en: `Write the function \`autoFare\`. Auto rickshaw: 30 for the first 1.5 km, then 20 per km started; at night (22–5 o'clock) 25 % more, rounded.

- \`autoFare(1, 10)\` → \`30\`
- \`autoFare(3.2, 10)\` → \`70\``, hi: `Function \`autoFare\` likho. Auto: pehle 1.5 km ke 30, phir har shuru km ke 20; raat (22–5 baje) 25 % zyada, rounded.

- \`autoFare(1, 10)\` → \`30\`
- \`autoFare(3.2, 10)\` → \`70\`` }, starter: `function autoFare(km, hour) {
  
}`, solution: `function autoFare(km, hour) {
  const base = 30 + Math.max(0, Math.ceil(km - 1.5)) * 20;
  return Math.round(hour >= 22 || hour < 5 ? base * 1.25 : base);
}`, test: 'return jsx({"f":"autoFare","args":["1, 10","3.2, 10","3.2, 23"]},["30","70","88"]);' } },
    { exercise: { task: { en: `Write the function \`weddingTables\`. Guests by family \`{ Rao: 6, Khan: 3 }\`, tables of 8: families sit together, always at the first table with enough room (largest family first). Number of tables.

- \`weddingTables({ A: 6, B: 3, C: 5, D: 2 })\` → \`2\`
- \`weddingTables({ A: 8 })\` → \`1\``, hi: `Function \`weddingTables\` likho. Families ke mehmaan \`{ Rao: 6, Khan: 3 }\`, 8 ki tables: family saath, hamesha pehli table jahan jagah (badi family pehle). Kitni tables?

- \`weddingTables({ A: 6, B: 3, C: 5, D: 2 })\` → \`2\`
- \`weddingTables({ A: 8 })\` → \`1\`` }, starter: `function weddingTables(families) {
  
}`, solution: `function weddingTables(families) {
  const free = [];
  for (const n of Object.values(families).sort((a, b) => b - a)) {
    const i = free.findIndex((f) => f >= n);
    if (i < 0) free.push(8 - n);
    else free[i] -= n;
  }
  return free.length;
}`, test: 'return jsx({"f":"weddingTables","args":["{ A: 6, B: 3, C: 5, D: 2 }","{ A: 8 }","{}"]},["2","1","0"]);' } },
    { exercise: { task: { en: `Write the function \`powerCuts\`. Power cuts \`['14:10', '14:50']\` of a day: total minutes, longest cut. \`[total, longest]\`

- \`powerCuts([['14:10', '14:50'], ['20:00', '21:15']])\` → \`[115, 75]\`
- \`powerCuts([])\` → \`[0, 0]\``, hi: `Function \`powerCuts\` likho. Din ke power cuts \`['14:10', '14:50']\`: kul minutes, sabse lamba. \`[total, longest]\`

- \`powerCuts([['14:10', '14:50'], ['20:00', '21:15']])\` → \`[115, 75]\`
- \`powerCuts([])\` → \`[0, 0]\`` }, starter: `function powerCuts(cuts) {
  
}`, solution: `function powerCuts(cuts) {
  const m = (t) => {
    const [h, x] = t.split(':').map(Number);
    return h * 60 + x;
  };
  const all = cuts.map(([a, b]) => m(b) - m(a));
  return [all.reduce((a, b) => a + b, 0), Math.max(0, ...all)];
}`, test: `return jsx({"f":"powerCuts","args":["[['14:10', '14:50'], ['20:00', '21:15']]","[]"]},["[115, 75]","[0, 0]"]);` } },
    { exercise: { task: { en: `Write the function \`overSummary\`. Balls of an over as signs: \`'1.4W6'\`: a digit = runs, \`.\` = none, \`W\` = wicket. Text \`'11 runs, 1 wicket'\`.

- \`overSummary('1.4W6')\` → \`"11 runs, 1 wicket"\`
- \`overSummary('......')\` → \`"0 runs, 0 wickets"\``, hi: `Function \`overSummary\` likho. Over ki balls signs mein: \`'1.4W6'\`: digit = runs, \`.\` = kuch nahi, \`W\` = wicket. Text \`'11 runs, 1 wicket'\`.

- \`overSummary('1.4W6')\` → \`"11 runs, 1 wicket"\`
- \`overSummary('......')\` → \`"0 runs, 0 wickets"\`` }, starter: `function overSummary(over) {
  
}`, solution: `function overSummary(over) {
  const runs = [...over].reduce((s, c) => s + (Number(c) || 0), 0);
  const w = over.split('W').length - 1;
  return \`\${runs} run\${runs === 1 ? '' : 's'}, \${w} wicket\${w === 1 ? '' : 's'}\`;
}`, test: `return jsx({"f":"overSummary","args":["'1.4W6'","'......'","'WW1'"]},["\\"11 runs, 1 wicket\\"","\\"0 runs, 0 wickets\\"","\\"1 run, 2 wickets\\""]);` } },
    { exercise: { task: { en: `Write the function \`trainRunning\`. A train is \`late\` minutes late. At every one of the next \`stops\` stations it makes up 3 minutes, but never arrives early. Delay at the last one.

- \`trainRunning(20, 4)\` → \`8\`
- \`trainRunning(5, 9)\` → \`0\``, hi: `Function \`trainRunning\` likho. Train \`late\` minutes late hai. Agle har \`stops\` station par 3 minute kam, par kabhi pehle nahi. Aakhri par delay.

- \`trainRunning(20, 4)\` → \`8\`
- \`trainRunning(5, 9)\` → \`0\`` }, starter: `function trainRunning(late, stops) {
  
}`, solution: `function trainRunning(late, stops) {
  return Math.max(0, late - 3 * stops);
}`, test: 'return jsx({"f":"trainRunning","args":["20, 4","5, 9"]},["8","0"]);' } },
    { exercise: { task: { en: `Write the function \`wholesale\`. Mangoes: 1 dozen costs \`price\`; from 5 dozen 10 % off, from 20 dozen 20 % off; loose pieces cost a tenth of the dozen price. Total for \`n\` pieces.

- \`wholesale(15, 600)\` → \`780\`
- \`wholesale(60, 600)\` → \`2700\``, hi: `Function \`wholesale\` likho. Aam: 1 darjan \`price\`; 5 darjan se 10 % kam, 20 darjan se 20 %; khule pieces darjan price ka dasva hissa. \`n\` pieces ka total.

- \`wholesale(15, 600)\` → \`780\`
- \`wholesale(60, 600)\` → \`2700\`` }, starter: `function wholesale(n, price) {
  
}`, solution: `function wholesale(n, price) {
  const dozens = Math.floor(n / 12);
  const off = dozens >= 20 ? 0.8 : dozens >= 5 ? 0.9 : 1;
  return (
    Math.round((dozens * price * off + (n % 12) * (price / 10)) * 100) / 100
  );
}`, test: 'return jsx({"f":"wholesale","args":["15, 600","60, 600","240, 100"]},["780","2700","1600"]);' } },
    { exercise: { task: { en: `Write the function \`billShare\`. Flatmates \`{ Mia: 30, Dev: 15 }\` (days at home): share a bill by days, rounded to rupees; the rounding difference goes to the first.

- \`billShare(1000, { Mia: 30, Dev: 15, Om: 30 })\` → \`{ Mia: 400, Dev: 200, Om: 400 }\`
- \`billShare(1000, { A: 1, B: 1, C: 1 })\` → \`{ A: 334, B: 333, C: 333 }\``, hi: `Function \`billShare\` likho. Flatmates \`{ Mia: 30, Dev: 15 }\` (ghar par din): bill dinon ke hisaab se, rupees mein round; rounding ka fark pehle ko.

- \`billShare(1000, { Mia: 30, Dev: 15, Om: 30 })\` → \`{ Mia: 400, Dev: 200, Om: 400 }\`
- \`billShare(1000, { A: 1, B: 1, C: 1 })\` → \`{ A: 334, B: 333, C: 333 }\`` }, starter: `function billShare(bill, days) {
  
}`, solution: `function billShare(bill, days) {
  const all = Object.values(days).reduce((a, b) => a + b, 0);
  const out = Object.fromEntries(
    Object.entries(days).map(([k, d]) => [k, Math.round((bill * d) / all)]),
  );
  const first = Object.keys(days)[0];
  out[first] += bill - Object.values(out).reduce((a, b) => a + b, 0);
  return out;
}`, test: 'return jsx({"f":"billShare","args":["1000, { Mia: 30, Dev: 15, Om: 30 }","1000, { A: 1, B: 1, C: 1 }"]},[["{ Mia: 400, Dev: 200, Om: 400 }","{ Dev: 200, Mia: 400, Om: 400 }"],"{ A: 334, B: 333, C: 333 }"]);' } },
    { exercise: { task: { en: `Write the function \`gasCylinder\`. A gas cylinder holds 14.2 kg, each meal needs \`grams\`. With \`meals\` meals a day: for how many full days?

- \`gasCylinder(150, 3)\` → \`31\`
- \`gasCylinder(200, 2)\` → \`35\``, hi: `Function \`gasCylinder\` likho. Cylinder mein 14.2 kg, har khane ko \`grams\`. Roz \`meals\` khane: kitne poore din?

- \`gasCylinder(150, 3)\` → \`31\`
- \`gasCylinder(200, 2)\` → \`35\`` }, starter: `function gasCylinder(grams, meals) {
  
}`, solution: `function gasCylinder(grams, meals) {
  return Math.floor(14200 / (grams * meals));
}`, test: 'return jsx({"f":"gasCylinder","args":["150, 3","200, 2"]},["31","35"]);' } },
    { exercise: { task: { en: `Write the function \`festivalLights\`. A chain of \`n\` lamps, every \`k\`-th is red, the others yellow, the first counts as 1: \`'YYRYYR'\`.

- \`festivalLights(6, 3)\` → \`"YYRYYR"\`
- \`festivalLights(4, 1)\` → \`"RRRR"\``, hi: `Function \`festivalLights\` likho. \`n\` lamps ki ladi, har \`k\`-wa red, baaki yellow, pehla 1: \`'YYRYYR'\`.

- \`festivalLights(6, 3)\` → \`"YYRYYR"\`
- \`festivalLights(4, 1)\` → \`"RRRR"\`` }, starter: `function festivalLights(n, k) {
  
}`, solution: `function festivalLights(n, k) {
  return Array.from({ length: n }, (_, i) =>
    (i + 1) % k ? 'Y' : 'R',
  ).join('');
}`, test: 'return jsx({"f":"festivalLights","args":["6, 3","4, 1","2, 5"]},["\\"YYRYYR\\"","\\"RRRR\\"","\\"YY\\""]);' } },
    { exercise: { task: { en: `Write the function \`metroStops\`. Metro line as a list of stations; how many stations from \`a\` to \`b\`, and in which direction (name of the end station)?

- \`metroStops(['Aluva', 'Edapally', 'MG Road', 'Petta'], 'MG Road', 'Aluva')\` → \`[2, "Aluva"]\`
- \`metroStops(['A', 'B', 'C'], 'A', 'B')\` → \`[1, "C"]\``, hi: `Function \`metroStops\` likho. Metro line stations ki list; \`a\` se \`b\` kitne stations, aur kis disha (aakhri station ka naam)?

- \`metroStops(['Aluva', 'Edapally', 'MG Road', 'Petta'], 'MG Road', 'Aluva')\` → \`[2, "Aluva"]\`
- \`metroStops(['A', 'B', 'C'], 'A', 'B')\` → \`[1, "C"]\`` }, starter: `function metroStops(line, a, b) {
  
}`, solution: `function metroStops(line, a, b) {
  const [i, k] = [line.indexOf(a), line.indexOf(b)];
  return [Math.abs(i - k), k > i ? line.at(-1) : line[0]];
}`, test: `return jsx({"f":"metroStops","args":["['Aluva', 'Edapally', 'MG Road', 'Petta'], 'MG Road', 'Aluva'","['A', 'B', 'C'], 'A', 'B'"]},["[2, \\"Aluva\\"]","[1, \\"C\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`waterTanker\`. Houses need \`litres\` each; a tanker holds \`size\` and fills the houses in order, a house must be filled by one tanker. How many tankers?

- \`waterTanker([500, 700, 400, 900], 1200)\` → \`3\`
- \`waterTanker([], 100)\` → \`0\``, hi: `Function \`waterTanker\` likho. Gharon ko \`litres\` chahiye; tanker mein \`size\`, order mein bhare, ek ghar ek hi tanker se. Kitne tankers?

- \`waterTanker([500, 700, 400, 900], 1200)\` → \`3\`
- \`waterTanker([], 100)\` → \`0\`` }, starter: `function waterTanker(houses, size) {
  
}`, solution: `function waterTanker(houses, size) {
  let n = 0;
  let left = 0;
  for (const h of houses) {
    if (h > left) {
      n++;
      left = size;
    }
    left -= h;
  }
  return n;
}`, test: 'return jsx({"f":"waterTanker","args":["[500, 700, 400, 900], 1200","[], 100","[100, 100], 100"]},["3","0","2"]);' } },
    { exercise: { task: { en: `Write the function \`examHall\`. Roll numbers \`from\` … \`to\`, \`perRoom\` in each room: in which room (from 1) and on which seat (from 1) sits \`roll\`? Not in the list: null.

- \`examHall(101, 180, 30, 135)\` → \`[2, 5]\`
- \`examHall(1, 10, 5, 11)\` → \`null\``, hi: `Function \`examHall\` likho. Roll numbers \`from\` … \`to\`, har room mein \`perRoom\`: \`roll\` kis room (1 se), kis seat (1 se)? List mein nahi: null.

- \`examHall(101, 180, 30, 135)\` → \`[2, 5]\`
- \`examHall(1, 10, 5, 11)\` → \`null\`` }, starter: `function examHall(from, to, perRoom, roll) {
  
}`, solution: `function examHall(from, to, perRoom, roll) {
  return roll < from || roll > to
    ? null
    : [
        Math.floor((roll - from) / perRoom) + 1,
        ((roll - from) % perRoom) + 1,
      ];
}`, test: 'return jsx({"f":"examHall","args":["101, 180, 30, 135","1, 10, 5, 11"]},["[2, 5]","null"]);' } },
    { exercise: { task: { en: `Write the function \`kiranaList\`. A shopping note \`'2 kg rice, 1 soap, 500 g sugar'\` as objects \`{ item, amount, unit }\` (without a unit: \`'piece'\`).

- \`kiranaList('3 eggs')\` → \`[{ item: "eggs", amount: 3, unit: "piece" }]\``, hi: `Function \`kiranaList\` likho. Shopping note \`'2 kg rice, 1 soap, 500 g sugar'\` objects \`{ item, amount, unit }\` mein (unit na ho: \`'piece'\`).

- \`kiranaList('3 eggs')\` → \`[{ item: "eggs", amount: 3, unit: "piece" }]\`` }, starter: `function kiranaList(note) {
  
}`, solution: `function kiranaList(note) {
  return note.split(', ').map((x) => {
    const [, amount, unit = 'piece', item] = x.match(
      /^(\\d+) (?:(kg|g|l|ml) )?(.+)$/,
    );
    return { item, amount: Number(amount), unit };
  });
}`, test: `return jsx({"f":"kiranaList","args":["'2 kg rice, 1 soap, 500 g sugar'","'3 eggs'"]},[["[{ item: \\"rice\\", amount: 2, unit: \\"kg\\" }, { item: \\"soap\\", amount: 1, unit: \\"piece\\" }, { item: \\"sugar\\", amount: 500, unit: \\"g\\" }]","[{ amount: 2, item: \\"rice\\", unit: \\"kg\\" }, { amount: 1, item: \\"soap\\", unit: \\"piece\\" }, { amount: 500, item: \\"sugar\\", unit: \\"g\\" }]"],["[{ item: \\"eggs\\", amount: 3, unit: \\"piece\\" }]","[{ amount: 3, item: \\"eggs\\", unit: \\"piece\\" }]"]]);` } },
    { exercise: { task: { en: `Write the function \`seatSwap\`. In a train \`['A', 'B', 'C']\` somebody asks to swap: swaps \`[i, k]\` one after the other. Who sits where at the end?

- \`seatSwap(['A', 'B', 'C'], [[0, 2], [1, 2]])\` → \`["C", "A", "B"]\`
- \`seatSwap(['A'], [])\` → \`["A"]\``, hi: `Function \`seatSwap\` likho. Train \`['A', 'B', 'C']\` mein swaps \`[i, k]\` ek ke baad ek. Ant mein kaun kahan?

- \`seatSwap(['A', 'B', 'C'], [[0, 2], [1, 2]])\` → \`["C", "A", "B"]\`
- \`seatSwap(['A'], [])\` → \`["A"]\`` }, starter: `function seatSwap(seats, swaps) {
  
}`, solution: `function seatSwap(seats, swaps) {
  const s = [...seats];
  for (const [i, k] of swaps) [s[i], s[k]] = [s[k], s[i]];
  return s;
}`, test: `return jsx({"f":"seatSwap","args":["['A', 'B', 'C'], [[0, 2], [1, 2]]","['A'], []"]},["[\\"C\\", \\"A\\", \\"B\\"]","[\\"A\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`monsoon\`. Rain in mm per day: the first day of the first stretch of at least \`n\` rainy days (over 2.5 mm) in a row, counted from 1; none: 0.

- \`monsoon([0, 5, 0, 3, 8, 9, 0], 3)\` → \`4\`
- \`monsoon([1, 1], 1)\` → \`0\``, hi: `Function \`monsoon\` likho. Roz ki baarish mm mein: pehli baar lagataar kam se kam \`n\` baarish wale din (2.5 mm se zyada) kis din (1 se) shuru; nahi: 0.

- \`monsoon([0, 5, 0, 3, 8, 9, 0], 3)\` → \`4\`
- \`monsoon([1, 1], 1)\` → \`0\`` }, starter: `function monsoon(rain, n) {
  
}`, solution: `function monsoon(rain, n) {
  let run = 0;
  for (let i = 0; i < rain.length; i++) {
    run = rain[i] > 2.5 ? run + 1 : 0;
    if (run === n) return i - n + 2;
  }
  return 0;
}`, test: 'return jsx({"f":"monsoon","args":["[0, 5, 0, 3, 8, 9, 0], 3","[1, 1], 1"]},["4","0"]);' } },
    { exercise: { task: { en: `Write the function \`missedCalls\`. Missed calls as \`'Dev, Mia (3), Om'\` from a list of names in the order of the calls (one entry per person, the last caller first).

- \`missedCalls(['Om', 'Mia', 'Mia', 'Mia', 'Dev'])\` → \`"Dev, Mia (3), Om"\`
- \`missedCalls(['A', 'B', 'A'])\` → \`"A (2), B"\``, hi: `Function \`missedCalls\` likho. Missed calls \`'Dev, Mia (3), Om'\` mein, calls ke order ki naam list se (har ek ek baar, aakhri caller pehle).

- \`missedCalls(['Om', 'Mia', 'Mia', 'Mia', 'Dev'])\` → \`"Dev, Mia (3), Om"\`
- \`missedCalls(['A', 'B', 'A'])\` → \`"A (2), B"\`` }, starter: `function missedCalls(calls) {
  
}`, solution: `function missedCalls(calls) {
  const n = new Map();
  for (const c of calls.toReversed()) n.set(c, (n.get(c) ?? 0) + 1);
  return [...n].map(([k, x]) => (x > 1 ? \`\${k} (\${x})\` : k)).join(', ');
}`, test: `return jsx({"f":"missedCalls","args":["['Om', 'Mia', 'Mia', 'Mia', 'Dev']","['A', 'B', 'A']"]},["\\"Dev, Mia (3), Om\\"","\\"A (2), B\\""]);` } },
    { exercise: { task: { en: `Write the function \`houseNumber\`. Houses on the left have odd, on the right even numbers. How many houses lie **between** two houses on the same side; different sides: null.

- \`houseNumber(3, 11)\` → \`3\`
- \`houseNumber(4, 6)\` → \`0\``, hi: `Function \`houseNumber\` likho. Baayein odd, daayein even ghar number. Same side ke do gharon ke **beech** kitne ghar; alag side: null.

- \`houseNumber(3, 11)\` → \`3\`
- \`houseNumber(4, 6)\` → \`0\`` }, starter: `function houseNumber(a, b) {
  
}`, solution: `function houseNumber(a, b) {
  return a % 2 !== b % 2 ? null : Math.max(0, Math.abs(a - b) / 2 - 1);
}`, test: 'return jsx({"f":"houseNumber","args":["3, 11","4, 6","3, 8"]},["3","0","null"]);' } },
    { exercise: { task: { en: `Write the function \`rationQueue\`. A shop serves everybody in \`each\` minutes, opens at minute 0 and closes for lunch from \`a\` to \`b\` (nobody is started who would not be finished by then). When (minute) is person \`n\` (from 1) finished?

- \`rationQueue(4, 10, 35, 60)\` → \`70\`
- \`rationQueue(2, 10, 35, 60)\` → \`20\``, hi: `Function \`rationQueue\` likho. Dukaan har ek ko \`each\` minutes, minute 0 par khulti, lunch \`a\` se \`b\` (jo tab tak khatam na ho use shuru nahi karte). Person \`n\` (1 se) kis minute par khatam?

- \`rationQueue(4, 10, 35, 60)\` → \`70\`
- \`rationQueue(2, 10, 35, 60)\` → \`20\`` }, starter: `function rationQueue(n, each, a, b) {
  
}`, solution: `function rationQueue(n, each, a, b) {
  let time = 0;
  for (let i = 0; i < n; i++) {
    if (time < b && time + each > a) time = b;
    time += each;
  }
  return time;
}`, test: 'return jsx({"f":"rationQueue","args":["4, 10, 35, 60","2, 10, 35, 60"]},["70","20"]);' } },
    { exercise: { task: { en: `Write the function \`phoneBill\`. Data plan: \`daily\` GB a day; whoever uses more continues at a slow speed. \`used\` per day: on how many days was the limit reached, and how much was unused altogether (one digit)?

- \`phoneBill(1.5, [1, 2, 1.5, 0.2])\` → \`[2, 1.8]\`
- \`phoneBill(1, [])\` → \`[0, 0]\``, hi: `Function \`phoneBill\` likho. Data plan: roz \`daily\` GB; zyada par slow. Har din \`used\`: kitne din limit pahunchi, kul kitna bacha (ek digit)?

- \`phoneBill(1.5, [1, 2, 1.5, 0.2])\` → \`[2, 1.8]\`
- \`phoneBill(1, [])\` → \`[0, 0]\`` }, starter: `function phoneBill(daily, used) {
  
}`, solution: `function phoneBill(daily, used) {
  return [
    used.filter((u) => u >= daily).length,
    Math.round(used.reduce((s, u) => s + Math.max(0, daily - u), 0) * 10) /
      10,
  ];
}`, test: 'return jsx({"f":"phoneBill","args":["1.5, [1, 2, 1.5, 0.2]","1, []"]},["[2, 1.8]","[0, 0]"]);' } },
  ],
};
