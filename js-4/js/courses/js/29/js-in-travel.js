export default {
  id: 'js-in-travel',
  title: { en: 'Trains, planes, hotels', hi: 'Trains, planes, hotels' },
  blocks: [
    { en: '**JavaScript in travel:** search forms, seat maps, live delays, prices that change by the minute, booking references, tickets as PDF. A seat must never be sold twice.', hi: '**Travel mein JavaScript:** search forms, seat maps, live delays, har minute badalti prices, booking references, PDF tickets. Ek seat kabhi do baar na bike.' },
    { exercise: { task: { en: `Write the function \`pnrStatus\`. \`'WL 12'\` with \`n\` cancellations: \`'WL 5'\`, or \`'CNF'\` when it is reached.

- \`pnrStatus('WL 12', 7)\` → \`"WL 5"\`
- \`pnrStatus('WL 3', 3)\` → \`"CNF"\``, hi: `Function \`pnrStatus\` likho. \`'WL 12'\` aur \`n\` cancellations: \`'WL 5'\`, ya pahunchne par \`'CNF'\`.

- \`pnrStatus('WL 12', 7)\` → \`"WL 5"\`
- \`pnrStatus('WL 3', 3)\` → \`"CNF"\`` }, starter: `function pnrStatus(s, n) {
  
}`, solution: `function pnrStatus(s, n) {
  if (s === 'CNF') return s;
  const left = Number(s.slice(3)) - n;
  return left > 0 ? \`WL \${left}\` : 'CNF';
}`, test: `return jsx({"f":"pnrStatus","args":["'WL 12', 7","'WL 3', 3","'CNF', 5"]},["\\"WL 5\\"","\\"CNF\\"","\\"CNF\\""]);` } },
    { exercise: { task: { en: `Write the function \`journeyTime\`. Departure and arrival as ISO with time zone: \`'2 h 15 min'\`.

- \`journeyTime('2026-01-01T10:00+05:30', '2026-01-01T12:15+05:30')\` → \`"2 h 15 min"\`
- \`journeyTime('2026-01-01T22:00+05:30', '2026-01-02T01:00+04:00')\` → \`"4 h 30 min"\``, hi: `Function \`journeyTime\` likho. Departure aur arrival ISO time zone ke saath: \`'2 h 15 min'\`.

- \`journeyTime('2026-01-01T10:00+05:30', '2026-01-01T12:15+05:30')\` → \`"2 h 15 min"\`
- \`journeyTime('2026-01-01T22:00+05:30', '2026-01-02T01:00+04:00')\` → \`"4 h 30 min"\`` }, starter: `function journeyTime(a, b) {
  
}`, solution: `function journeyTime(a, b) {
  const m = (Date.parse(b) - Date.parse(a)) / 6e4;
  return \`\${Math.floor(m / 60)} h \${m % 60} min\`;
}`, test: `return jsx({"f":"journeyTime","args":["'2026-01-01T10:00+05:30', '2026-01-01T12:15+05:30'","'2026-01-01T22:00+05:30', '2026-01-02T01:00+04:00'"]},["\\"2 h 15 min\\"","\\"4 h 30 min\\""]);` } },
    { exercise: { task: { en: `Write the function \`seatMap\`. A plane with \`rows\` rows and the letters \`ABC DEF\`: list of rows, taken seats \`x\`, free \`.\`: \`'... x..'\`.

- \`seatMap(2, ['1D', '2A'])\` → \`["... x..", "x.. ..."]\`
- \`seatMap(1, [])\` → \`["... ..."]\``, hi: `Function \`seatMap\` likho. Plane \`rows\` rows, letters \`ABC DEF\`: rows ki list, bhari \`x\`, khaali \`.\`: \`'... x..'\`.

- \`seatMap(2, ['1D', '2A'])\` → \`["... x..", "x.. ..."]\`
- \`seatMap(1, [])\` → \`["... ..."]\`` }, starter: `function seatMap(rows, taken) {
  
}`, solution: `function seatMap(rows, taken) {
  return Array.from({ length: rows }, (_, r) =>
    [...'ABC DEF']
      .map((c) =>
        c === ' ' ? ' ' : taken.includes(\`\${r + 1}\${c}\`) ? 'x' : '.',
      )
      .join(''),
  );
}`, test: `return jsx({"f":"seatMap","args":["2, ['1D', '2A']","1, []"]},["[\\"... x..\\", \\"x.. ...\\"]","[\\"... ...\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`seatsTogether\`. The first \`n\` free seats next to each other in a row such as \`'x..x...'\`: index or −1.

- \`seatsTogether('x..x...', 3)\` → \`4\`
- \`seatsTogether('xx.x', 2)\` → \`-1\``, hi: `Function \`seatsTogether\` likho. Row \`'x..x...'\` mein \`n\` khaali seats saath: index ya −1.

- \`seatsTogether('x..x...', 3)\` → \`4\`
- \`seatsTogether('xx.x', 2)\` → \`-1\`` }, starter: `function seatsTogether(row, n) {
  
}`, solution: `function seatsTogether(row, n) {
  return row.indexOf('.'.repeat(n));
}`, test: `return jsx({"f":"seatsTogether","args":["'x..x...', 3","'xx.x', 2","'....', 1"]},["4","-1","0"]);` } },
    { exercise: { task: { en: `Write the function \`farePrice\`. Price rises with occupancy: base × (1 + occupancy²), and in the last 3 days 30 % more; rounded to tens.

- \`farePrice(3000, 0.5, 10)\` → \`3750\`
- \`farePrice(3000, 0.9, 2)\` → \`7060\``, hi: `Function \`farePrice\` likho. Price bharne ke saath badhti: base × (1 + occupancy²), aakhri 3 din 30 % zyada; tens mein round.

- \`farePrice(3000, 0.5, 10)\` → \`3750\`
- \`farePrice(3000, 0.9, 2)\` → \`7060\`` }, starter: `function farePrice(base, full, days) {
  
}`, solution: `function farePrice(base, full, days) {
  return (
    Math.round((base * (1 + full * full) * (days <= 3 ? 1.3 : 1)) / 10) * 10
  );
}`, test: 'return jsx({"f":"farePrice","args":["3000, 0.5, 10","3000, 0.9, 2","2000, 0, 30"]},["3750","7060","2000"]);' } },
    { exercise: { task: { en: `Write the function \`baggageFee\`. Bags in kg: 15 kg altogether free, each started kg more 450; a single bag over 32 kg is refused (−1).

- \`baggageFee([10, 4])\` → \`0\`
- \`baggageFee([12, 8.5])\` → \`2700\``, hi: `Function \`baggageFee\` likho. Bags kg mein: kul 15 kg free, har shuru kg 450; ek bag 32 kg se zyada mana (−1).

- \`baggageFee([10, 4])\` → \`0\`
- \`baggageFee([12, 8.5])\` → \`2700\`` }, starter: `function baggageFee(bags) {
  
}`, solution: `function baggageFee(bags) {
  return bags.some((b) => b > 32)
    ? -1
    : Math.max(0, Math.ceil(bags.reduce((a, b) => a + b, 0) - 15)) * 450;
}`, test: 'return jsx({"f":"baggageFee","args":["[10, 4]","[12, 8.5]","[40]"]},["0","2700","-1"]);' } },
    { exercise: { task: { en: `Write the function \`delayText\`. Delay in minutes: up to 5 \`'on time'\`, otherwise \`'25 min late'\`, from 60 on \`'1 h 5 min late'\`.

- \`delayText(3)\` → \`"on time"\`
- \`delayText(25)\` → \`"25 min late"\``, hi: `Function \`delayText\` likho. Delay minutes mein: 5 tak \`'on time'\`, warna \`'25 min late'\`, 60 se \`'1 h 5 min late'\`.

- \`delayText(3)\` → \`"on time"\`
- \`delayText(25)\` → \`"25 min late"\`` }, starter: `function delayText(m) {
  
}`, solution: `function delayText(m) {
  return m <= 5
    ? 'on time'
    : m < 60
      ? \`\${m} min late\`
      : \`\${Math.floor(m / 60)} h \${m % 60} min late\`;
}`, test: 'return jsx({"f":"delayText","args":["3","25","65","120"]},["\\"on time\\"","\\"25 min late\\"","\\"1 h 5 min late\\"","\\"2 h 0 min late\\""]);' } },
    { exercise: { task: { en: `Write the function \`connectionOk\`. Can the connection be reached: arrival + delay + \`min\` minutes to change ≤ departure? (minutes of the day)

- \`connectionOk(600, 10, 30, 640)\` → \`true\`
- \`connectionOk(600, 20, 30, 640)\` → \`false\``, hi: `Function \`connectionOk\` likho. Connection milega: arrival + delay + badalne ke \`min\` minutes ≤ departure? (din ke minutes)

- \`connectionOk(600, 10, 30, 640)\` → \`true\`
- \`connectionOk(600, 20, 30, 640)\` → \`false\`` }, starter: `function connectionOk(arrival, delay, min, departure) {
  
}`, solution: `function connectionOk(arrival, delay, min, departure) {
  return arrival + delay + min <= departure;
}`, test: 'return jsx({"f":"connectionOk","args":["600, 10, 30, 640","600, 20, 30, 640"]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`gateChanges\`. Two versions of the board \`{ flight: gate }\`: messages \`'AI5: gate 3 -> 7'\` for changed ones.

- \`gateChanges({ AI5: 3, UK1: 2 }, { AI5: 7, UK1: 2 })\` → \`["AI5: gate 3 -> 7"]\`
- \`gateChanges({}, { X: 1 })\` → \`[]\``, hi: `Function \`gateChanges\` likho. Board ke do versions \`{ flight: gate }\`: badle hue \`'AI5: gate 3 -> 7'\`.

- \`gateChanges({ AI5: 3, UK1: 2 }, { AI5: 7, UK1: 2 })\` → \`["AI5: gate 3 -> 7"]\`
- \`gateChanges({}, { X: 1 })\` → \`[]\`` }, starter: `function gateChanges(a, b) {
  
}`, solution: `function gateChanges(a, b) {
  return Object.keys(a)
    .filter((k) => k in b && a[k] !== b[k])
    .map((k) => \`\${k}: gate \${a[k]} -> \${b[k]}\`);
}`, test: 'return jsx({"f":"gateChanges","args":["{ AI5: 3, UK1: 2 }, { AI5: 7, UK1: 2 }","{}, { X: 1 }"]},["[\\"AI5: gate 3 -> 7\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`roomFree\`. Is a room free from \`from\` to \`to\` (ISO)? Bookings \`[from, to]\`; the day of departure is free again.

- \`roomFree([['2026-01-05', '2026-01-08']], '2026-01-08', '2026-01-10')\` → \`true\`
- \`roomFree([['2026-01-05', '2026-01-08']], '2026-01-07', '2026-01-09')\` → \`false\``, hi: `Function \`roomFree\` likho. Room \`from\` se \`to\` (ISO) khaali? Bookings \`[from, to]\`; departure ka din phir khaali.

- \`roomFree([['2026-01-05', '2026-01-08']], '2026-01-08', '2026-01-10')\` → \`true\`
- \`roomFree([['2026-01-05', '2026-01-08']], '2026-01-07', '2026-01-09')\` → \`false\`` }, starter: `function roomFree(bookings, from, to) {
  
}`, solution: `function roomFree(bookings, from, to) {
  return bookings.every(([a, b]) => to <= a || from >= b);
}`, test: `return jsx({"f":"roomFree","args":["[['2026-01-05', '2026-01-08']], '2026-01-08', '2026-01-10'","[['2026-01-05', '2026-01-08']], '2026-01-07', '2026-01-09'","[], '2026-01-01', '2026-01-02'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`occupancy\`. Percent of occupied nights: \`rooms\` rooms, \`days\` days, bookings in nights.

- \`occupancy(10, 30, [3, 7, 20])\` → \`10\`
- \`occupancy(5, 10, [])\` → \`0\``, hi: `Function \`occupancy\` likho. Bhari raaton ka percent: \`rooms\` rooms, \`days\` din, bookings raaton mein.

- \`occupancy(10, 30, [3, 7, 20])\` → \`10\`
- \`occupancy(5, 10, [])\` → \`0\`` }, starter: `function occupancy(rooms, days, nights) {
  
}`, solution: `function occupancy(rooms, days, nights) {
  return Math.round(
    (nights.reduce((a, b) => a + b, 0) / (rooms * days)) * 100,
  );
}`, test: 'return jsx({"f":"occupancy","args":["10, 30, [3, 7, 20]","5, 10, []"]},["10","0"]);' } },
    { exercise: { task: { en: `Write the function \`stayPrice\`. Nights from an ISO date on: weekdays 2000, Friday and Saturday night 3000, from 7 nights on 10 % less.

- \`stayPrice('2026-01-01', 2)\` → \`5000\`
- \`stayPrice('2026-01-05', 7)\` → \`14400\``, hi: `Function \`stayPrice\` likho. ISO date se raatein: weekdays 2000, Friday-Saturday raat 3000, 7 raaton se 10 % kam.

- \`stayPrice('2026-01-01', 2)\` → \`5000\`
- \`stayPrice('2026-01-05', 7)\` → \`14400\`` }, starter: `function stayPrice(from, n) {
  
}`, solution: `function stayPrice(from, n) {
  let s = 0;
  for (let i = 0; i < n; i++)
    s += [5, 6].includes(new Date(Date.parse(from) + i * 864e5).getUTCDay())
      ? 3000
      : 2000;
  return n >= 7 ? s * 0.9 : s;
}`, test: `return jsx({"f":"stayPrice","args":["'2026-01-01', 2","'2026-01-05', 7"]},["5000","14400"]);` } },
    { exercise: { task: { en: `Write the function \`assignRooms\`. Groups by size, rooms by beds: each group the smallest free room that is big enough, big groups first: \`{ group: room }\`.

- \`assignRooms({ A: 2, B: 4 }, { r1: 4, r2: 2 })\` → \`{ B: "r1", A: "r2" }\`
- \`assignRooms({ A: 5 }, { r1: 2 })\` → \`{ A: null }\``, hi: `Function \`assignRooms\` likho. Groups size se, rooms beds se: har group ko sabse chhota kaafi room, bade groups pehle: \`{ group: room }\`.

- \`assignRooms({ A: 2, B: 4 }, { r1: 4, r2: 2 })\` → \`{ B: "r1", A: "r2" }\`
- \`assignRooms({ A: 5 }, { r1: 2 })\` → \`{ A: null }\`` }, starter: `function assignRooms(groups, rooms) {
  
}`, solution: `function assignRooms(groups, rooms) {
  const free = { ...rooms };
  const out = {};
  for (const [g, n] of Object.entries(groups).sort((a, b) => b[1] - a[1])) {
    const r = Object.keys(free)
      .filter((x) => free[x] >= n)
      .sort((a, b) => free[a] - free[b])[0];
    out[g] = r ?? null;
    delete free[r];
  }
  return out;
}`, test: 'return jsx({"f":"assignRooms","args":["{ A: 2, B: 4 }, { r1: 4, r2: 2 }","{ A: 5 }, { r1: 2 }"]},[["{ B: \\"r1\\", A: \\"r2\\" }","{ A: \\"r2\\", B: \\"r1\\" }"],"{ A: null }"]);' } },
    { exercise: { task: { en: `Write the function \`tripBudget\`. \`{ days, people, hotel, food, fun }\`: hotel per night and room (2 people), food and fun per person and day. Total (days − 1 nights).

- \`tripBudget({ days: 3, people: 3, hotel: 2000, food: 500, fun: 300 })\` → \`15200\`
- \`tripBudget({ days: 1, people: 2, hotel: 999, food: 100, fun: 0 })\` → \`200\``, hi: `Function \`tripBudget\` likho. \`{ days, people, hotel, food, fun }\`: hotel har raat har room (2 log), food aur fun har person har din. Total (days − 1 raatein).

- \`tripBudget({ days: 3, people: 3, hotel: 2000, food: 500, fun: 300 })\` → \`15200\`
- \`tripBudget({ days: 1, people: 2, hotel: 999, food: 100, fun: 0 })\` → \`200\`` }, starter: `function tripBudget(t) {
  
}`, solution: `function tripBudget(t) {
  return (
    (t.days - 1) * Math.ceil(t.people / 2) * t.hotel +
    t.days * t.people * (t.food + t.fun)
  );
}`, test: 'return jsx({"f":"tripBudget","args":["{ days: 3, people: 3, hotel: 2000, food: 500, fun: 300 }","{ days: 1, people: 2, hotel: 999, food: 100, fun: 0 }"]},["15200","200"]);' } },
    { exercise: { task: { en: `Write the function \`timeDifference\`. Hours between two cities (offsets such as \`'+05:30'\`, \`'-04:00'\`): how much later is it in the second?

- \`timeDifference('+05:30', '-04:00')\` → \`-9.5\`
- \`timeDifference('+05:30', '+09:00')\` → \`3.5\``, hi: `Function \`timeDifference\` likho. Do cities ke beech ghante (offsets \`'+05:30'\`, \`'-04:00'\`): doosre mein kitna zyada?

- \`timeDifference('+05:30', '-04:00')\` → \`-9.5\`
- \`timeDifference('+05:30', '+09:00')\` → \`3.5\`` }, starter: `function timeDifference(a, b) {
  
}`, solution: `function timeDifference(a, b) {
  const h = (t) =>
    (t[0] === '-' ? -1 : 1) *
    (Number(t.slice(1, 3)) + Number(t.slice(4)) / 60);
  return h(b) - h(a);
}`, test: `return jsx({"f":"timeDifference","args":["'+05:30', '-04:00'","'+05:30', '+09:00'"]},["-9.5","3.5"]);` } },
    { exercise: { task: { en: `Write the function \`cheapestDays\`. Prices per date \`{ iso: price }\`: the cheapest departure and a return at least \`n\` days later: \`[out, back, sum]\`.

- \`cheapestDays({ '2026-01-01': 500, '2026-01-02': 300, '2026-01-04': 200, '2026-01-05': 100 }, 2)\` → \`["2026-01-02", "2026-01-05", 400]\`
- \`cheapestDays({ '2026-01-01': 5, '2026-01-02': 6 }, 1)\` → \`["2026-01-01", "2026-01-02", 11]\``, hi: `Function \`cheapestDays\` likho. Har date ki price \`{ iso: price }\`: sabse sasta jaana aur kam se kam \`n\` din baad aana: \`[out, back, sum]\`.

- \`cheapestDays({ '2026-01-01': 500, '2026-01-02': 300, '2026-01-04': 200, '2026-01-05': 100 }, 2)\` → \`["2026-01-02", "2026-01-05", 400]\`
- \`cheapestDays({ '2026-01-01': 5, '2026-01-02': 6 }, 1)\` → \`["2026-01-01", "2026-01-02", 11]\`` }, starter: `function cheapestDays(p, n) {
  
}`, solution: `function cheapestDays(p, n) {
  let best = null;
  for (const a in p)
    for (const b in p)
      if (
        (Date.parse(b) - Date.parse(a)) / 864e5 >= n &&
        (!best || p[a] + p[b] < best[2])
      )
        best = [a, b, p[a] + p[b]];
  return best;
}`, test: `return jsx({"f":"cheapestDays","args":["{ '2026-01-01': 500, '2026-01-02': 300, '2026-01-04': 200, '2026-01-05': 100 }, 2","{ '2026-01-01': 5, '2026-01-02': 6 }, 1"]},["[\\"2026-01-02\\", \\"2026-01-05\\", 400]","[\\"2026-01-01\\", \\"2026-01-02\\", 11]"]);` } },
  ],
};
