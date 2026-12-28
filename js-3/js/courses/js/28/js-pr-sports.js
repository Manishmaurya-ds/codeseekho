export default {
  id: 'js-pr-sports',
  title: { en: 'Sports, travel, shops', hi: 'Sports, travel, shops' },
  blocks: [
    { exercise: { task: { en: `Write the function \`strikeRate\`. Cricket: runs per 100 balls, one digit; no balls: 0.

- \`strikeRate(45, 30)\` → \`150\`
- \`strikeRate(0, 10)\` → \`0\``, hi: `Function \`strikeRate\` likho. Cricket: 100 balls par runs, ek digit; balls nahi: 0.

- \`strikeRate(45, 30)\` → \`150\`
- \`strikeRate(0, 10)\` → \`0\`` }, starter: `function strikeRate(runs, balls) {
  
}`, solution: `function strikeRate(runs, balls) {
  return balls ? Math.round((runs / balls) * 1000) / 10 : 0;
}`, test: 'return jsx({"f":"strikeRate","args":["45, 30","0, 10","5, 0"]},["150","0","0"]);' } },
    { exercise: { task: { en: `Write the function \`oversText\`. Balls as overs: 47 → \`'7.5'\`.

- \`oversText(47)\` → \`"7.5"\`
- \`oversText(6)\` → \`"1.0"\``, hi: `Function \`oversText\` likho. Balls ko overs mein: 47 → \`'7.5'\`.

- \`oversText(47)\` → \`"7.5"\`
- \`oversText(6)\` → \`"1.0"\`` }, starter: `function oversText(b) {
  
}`, solution: `function oversText(b) {
  return \`\${Math.floor(b / 6)}.\${b % 6}\`;
}`, test: 'return jsx({"f":"oversText","args":["47","6","0"]},["\\"7.5\\"","\\"1.0\\"","\\"0.0\\""]);' } },
    { exercise: { task: { en: `Write the function \`requiredRate\`. Runs still needed per over (one digit): target, score, balls left.

- \`requiredRate(180, 120, 36)\` → \`10\`
- \`requiredRate(100, 100, 5)\` → \`0\``, hi: `Function \`requiredRate\` likho. Har over kitne runs chahiye (ek digit): target, score, balls bache.

- \`requiredRate(180, 120, 36)\` → \`10\`
- \`requiredRate(100, 100, 5)\` → \`0\`` }, starter: `function requiredRate(target, score, balls) {
  
}`, solution: `function requiredRate(target, score, balls) {
  return target <= score
    ? 0
    : Math.round(((target - score) / (balls / 6)) * 10) / 10;
}`, test: 'return jsx({"f":"requiredRate","args":["180, 120, 36","100, 100, 5"]},["10","0"]);' } },
    { exercise: { task: { en: `Write the function \`cricketScore\`. An over as text \`'1 4 W 0 wd 6'\`: \`{ runs, wickets, balls }\` (\`wd\` and \`nb\` give one run and are no ball).

- \`cricketScore('1 4 W 0 wd 6')\` → \`{ runs: 12, wickets: 1, balls: 5 }\`
- \`cricketScore('nb nb')\` → \`{ runs: 2, wickets: 0, balls: 0 }\``, hi: `Function \`cricketScore\` likho. Over text mein \`'1 4 W 0 wd 6'\`: \`{ runs, wickets, balls }\` (\`wd\`, \`nb\` ek run, ball nahi).

- \`cricketScore('1 4 W 0 wd 6')\` → \`{ runs: 12, wickets: 1, balls: 5 }\`
- \`cricketScore('nb nb')\` → \`{ runs: 2, wickets: 0, balls: 0 }\`` }, starter: `function cricketScore(t) {
  
}`, solution: `function cricketScore(t) {
  const l = t.split(' ');
  const extra = l.filter((x) => /^(wd|nb)$/.test(x)).length;
  return {
    runs: extra + l.reduce((s, x) => s + (Number(x) || 0), 0),
    wickets: l.filter((x) => x === 'W').length,
    balls: l.length - extra,
  };
}`, test: `return jsx({"f":"cricketScore","args":["'1 4 W 0 wd 6'","'nb nb'"]},[["{ runs: 12, wickets: 1, balls: 5 }","{ balls: 5, runs: 12, wickets: 1 }"],["{ runs: 2, wickets: 0, balls: 0 }","{ balls: 0, runs: 2, wickets: 0 }"]]);` } },
    { exercise: { task: { en: `Write the function \`leagueTable\`. Results \`['A', 2, 'B', 1]\`: win 3, draw 1 point. Table \`[team, points, goal difference]\`, sorted by points, difference, name.

- \`leagueTable([['A', 2, 'B', 1], ['B', 0, 'C', 0], ['C', 1, 'A', 3]])\` → \`[["A", 6, 3], ["B", 1, -1], ["C", 1, -2]]\`
- \`leagueTable([])\` → \`[]\``, hi: `Function \`leagueTable\` likho. Results \`['A', 2, 'B', 1]\`: jeet 3, draw 1 point. Table \`[team, points, goal difference]\`, points, difference, naam se sorted.

- \`leagueTable([['A', 2, 'B', 1], ['B', 0, 'C', 0], ['C', 1, 'A', 3]])\` → \`[["A", 6, 3], ["B", 1, -1], ["C", 1, -2]]\`
- \`leagueTable([])\` → \`[]\`` }, starter: `function leagueTable(games) {
  
}`, solution: `function leagueTable(games) {
  const t = {};
  const add = (n, p, d) => {
    t[n] ??= [n, 0, 0];
    t[n][1] += p;
    t[n][2] += d;
  };
  for (const [a, x, b, y] of games) {
    add(a, x > y ? 3 : x === y ? 1 : 0, x - y);
    add(b, y > x ? 3 : x === y ? 1 : 0, y - x);
  }
  return Object.values(t).sort(
    (p, q) => q[1] - p[1] || q[2] - p[2] || (p[0] < q[0] ? -1 : 1),
  );
}`, test: `return jsx({"f":"leagueTable","args":["[['A', 2, 'B', 1], ['B', 0, 'C', 0], ['C', 1, 'A', 3]]","[]"]},["[[\\"A\\", 6, 3], [\\"B\\", 1, -1], [\\"C\\", 1, -2]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`knockout\`. Tournament: neighbours play, the one with the higher strength wins, until one is left. All rounds as lists of names.

- \`knockout([['A', 5], ['B', 3], ['C', 9], ['D', 1]])\` → \`[["A", "B", "C", "D"], ["A", "C"], ["C"]]\`
- \`knockout([['X', 1]])\` → \`[["X"]]\``, hi: `Function \`knockout\` likho. Tournament: padosi khelte hain, zyada strength jeetti hai, ek bachne tak. Saare rounds naamon ki lists.

- \`knockout([['A', 5], ['B', 3], ['C', 9], ['D', 1]])\` → \`[["A", "B", "C", "D"], ["A", "C"], ["C"]]\`
- \`knockout([['X', 1]])\` → \`[["X"]]\`` }, starter: `function knockout(teams) {
  
}`, solution: `function knockout(teams) {
  const out = [teams.map((t) => t[0])];
  let l = teams;
  while (l.length > 1) {
    l = Array.from({ length: l.length / 2 }, (_, i) =>
      l[2 * i][1] >= l[2 * i + 1][1] ? l[2 * i] : l[2 * i + 1],
    );
    out.push(l.map((t) => t[0]));
  }
  return out;
}`, test: `return jsx({"f":"knockout","args":["[['A', 5], ['B', 3], ['C', 9], ['D', 1]]","[['X', 1]]"]},["[[\\"A\\", \\"B\\", \\"C\\", \\"D\\"], [\\"A\\", \\"C\\"], [\\"C\\"]]","[[\\"X\\"]]"]);` } },
    { exercise: { task: { en: `Write the function \`lapTimes\`. Total times at the end of each lap (seconds) → time of each lap, and the fastest lap number (from 1).

- \`lapTimes([62, 121, 185])\` → \`{ laps: [62, 59, 64], fastest: 2 }\`
- \`lapTimes([70])\` → \`{ laps: [70], fastest: 1 }\``, hi: `Function \`lapTimes\` likho. Har lap ke ant ka kul time (seconds) → har lap ka time, aur sabse tez lap number (1 se).

- \`lapTimes([62, 121, 185])\` → \`{ laps: [62, 59, 64], fastest: 2 }\`
- \`lapTimes([70])\` → \`{ laps: [70], fastest: 1 }\`` }, starter: `function lapTimes(t) {
  
}`, solution: `function lapTimes(t) {
  const laps = t.map((x, i) => x - (t[i - 1] ?? 0));
  return { laps, fastest: laps.indexOf(Math.min(...laps)) + 1 };
}`, test: 'return jsx({"f":"lapTimes","args":["[62, 121, 185]","[70]"]},[["{ laps: [62, 59, 64], fastest: 2 }","{ fastest: 2, laps: [62, 59, 64] }"],["{ laps: [70], fastest: 1 }","{ fastest: 1, laps: [70] }"]]);' } },
    { exercise: { task: { en: `Write the function \`medals\`. Results \`['IN', 'gold']\`: medal table \`[country, gold, silver, bronze]\`, sorted as at the Olympics.

- \`medals([['IN', 'gold'], ['JP', 'silver'], ['KE', 'gold'], ['KE', 'bronze']])\` → \`[["KE", 1, 0, 1], ["IN", 1, 0, 0], ["JP", 0, 1, 0]]\`
- \`medals([])\` → \`[]\``, hi: `Function \`medals\` likho. Results \`['IN', 'gold']\`: medal table \`[country, gold, silver, bronze]\`, Olympics jaisa sorted.

- \`medals([['IN', 'gold'], ['JP', 'silver'], ['KE', 'gold'], ['KE', 'bronze']])\` → \`[["KE", 1, 0, 1], ["IN", 1, 0, 0], ["JP", 0, 1, 0]]\`
- \`medals([])\` → \`[]\`` }, starter: `function medals(r) {
  
}`, solution: `function medals(r) {
  const t = {};
  for (const [c, m] of r) {
    t[c] ??= [c, 0, 0, 0];
    t[c][{ gold: 1, silver: 2, bronze: 3 }[m]]++;
  }
  return Object.values(t).sort(
    (a, b) =>
      b[1] - a[1] || b[2] - a[2] || b[3] - a[3] || (a[0] < b[0] ? -1 : 1),
  );
}`, test: `return jsx({"f":"medals","args":["[['IN', 'gold'], ['JP', 'silver'], ['KE', 'gold'], ['KE', 'bronze']]","[]"]},["[[\\"KE\\", 1, 0, 1], [\\"IN\\", 1, 0, 0], [\\"JP\\", 0, 1, 0]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`fareFor\`. A taxi: 30 for the first km, 12 for each further started km, at night (22 to 5 o'clock) 25 % more, rounded.

- \`fareFor(5.2, 14)\` → \`90\`
- \`fareFor(0.8, 23)\` → \`38\``, hi: `Function \`fareFor\` likho. Taxi: pehle km 30, har agla shuru km 12, raat (22 se 5 baje) 25 % zyada, rounded.

- \`fareFor(5.2, 14)\` → \`90\`
- \`fareFor(0.8, 23)\` → \`38\`` }, starter: `function fareFor(km, hour) {
  
}`, solution: `function fareFor(km, hour) {
  return Math.round(
    (30 + Math.max(0, Math.ceil(km) - 1) * 12) *
      (hour >= 22 || hour < 5 ? 1.25 : 1),
  );
}`, test: 'return jsx({"f":"fareFor","args":["5.2, 14","0.8, 23","3, 4"]},["90","38","68"]);' } },
    { exercise: { task: { en: `Write the function \`refundPercent\`. A ticket is given back \`h\` hours before departure: from 48 h 100 %, from 12 h 50 %, from 4 h 25 %, otherwise 0.

- \`refundPercent(50)\` → \`100\`
- \`refundPercent(12)\` → \`50\``, hi: `Function \`refundPercent\` likho. Ticket departure se \`h\` ghante pehle wapas: 48 h se 100 %, 12 h se 50 %, 4 h se 25 %, warna 0.

- \`refundPercent(50)\` → \`100\`
- \`refundPercent(12)\` → \`50\`` }, starter: `function refundPercent(h) {
  
}`, solution: `function refundPercent(h) {
  return h >= 48 ? 100 : h >= 12 ? 50 : h >= 4 ? 25 : 0;
}`, test: 'return jsx({"f":"refundPercent","args":["50","12","5","1"]},["100","50","25","0"]);' } },
    { exercise: { task: { en: `Write the function \`seatClass\`. Coach seats of a sleeper (1 to 72): kind of berth by \`n % 8\`: 1, 4 lower; 2, 5 middle; 3, 6 upper; 7 side lower; 0 side upper.

- \`seatClass(1)\` → \`"lower"\`
- \`seatClass(8)\` → \`"side upper"\``, hi: `Function \`seatClass\` likho. Sleeper coach seats (1 se 72): \`n % 8\` se berth: 1, 4 lower; 2, 5 middle; 3, 6 upper; 7 side lower; 0 side upper.

- \`seatClass(1)\` → \`"lower"\`
- \`seatClass(8)\` → \`"side upper"\`` }, starter: `function seatClass(n) {
  
}`, solution: `function seatClass(n) {
  return [
    'side upper',
    'lower',
    'middle',
    'upper',
    'lower',
    'middle',
    'upper',
    'side lower',
  ][n % 8];
}`, test: 'return jsx({"f":"seatClass","args":["1","8","23","30"]},["\\"lower\\"","\\"side upper\\"","\\"side lower\\"","\\"upper\\""]);' } },
    { exercise: { task: { en: `Write the function \`trainStops\`. Stops \`[name, arrival]\` in order: which ones come between \`from\` and \`to\` (without both)? Wrong direction: null.

- \`trainStops([['Pune', '10:00'], ['Daund', '11:20'], ['Solapur', '14:00']], 'Pune', 'Solapur')\` → \`["Daund"]\`
- \`trainStops([['A', '1'], ['B', '2']], 'B', 'A')\` → \`null\``, hi: `Function \`trainStops\` likho. Stops \`[name, arrival]\` order mein: \`from\` aur \`to\` ke beech kaunse (dono nahi)? Ulti disha: null.

- \`trainStops([['Pune', '10:00'], ['Daund', '11:20'], ['Solapur', '14:00']], 'Pune', 'Solapur')\` → \`["Daund"]\`
- \`trainStops([['A', '1'], ['B', '2']], 'B', 'A')\` → \`null\`` }, starter: `function trainStops(stops, from, to) {
  
}`, solution: `function trainStops(stops, from, to) {
  const n = stops.map((s) => s[0]);
  const [a, b] = [n.indexOf(from), n.indexOf(to)];
  return a < 0 || b < 0 || a > b ? null : n.slice(a + 1, b);
}`, test: `return jsx({"f":"trainStops","args":["[['Pune', '10:00'], ['Daund', '11:20'], ['Solapur', '14:00']], 'Pune', 'Solapur'","[['A', '1'], ['B', '2']], 'B', 'A'"]},["[\\"Daund\\"]","null"]);` } },
    { exercise: { task: { en: `Write the function \`packBags\`. Bags hold \`max\` kg. Put things (kg) one after the other into the first bag that still has room. Number of bags.

- \`packBags([4, 8, 1, 4, 2, 1], 10)\` → \`2\`
- \`packBags([], 5)\` → \`0\``, hi: `Function \`packBags\` likho. Bags \`max\` kg. Cheezein (kg) ek ke baad ek pehle bag mein jisme jagah. Bags ki ginti.

- \`packBags([4, 8, 1, 4, 2, 1], 10)\` → \`2\`
- \`packBags([], 5)\` → \`0\`` }, starter: `function packBags(things, max) {
  
}`, solution: `function packBags(things, max) {
  const bags = [];
  for (const t of things) {
    const i = bags.findIndex((b) => b + t <= max);
    if (i < 0) bags.push(t);
    else bags[i] += t;
  }
  return bags.length;
}`, test: 'return jsx({"f":"packBags","args":["[4, 8, 1, 4, 2, 1], 10","[], 5"]},["2","0"]);' } },
    { exercise: { task: { en: `Write the function \`reorderList\`. Products \`{ name, stock, perDay }\`: which last less than \`days\` days? With the amount that is missing for \`days\` days.

- \`reorderList([{ name: 'Pen', stock: 10, perDay: 5 }, { name: 'Mug', stock: 90, perDay: 1 }], 7)\` → \`{ Pen: 25 }\`
- \`reorderList([], 1)\` → \`{}\``, hi: `Function \`reorderList\` likho. Products \`{ name, stock, perDay }\`: kaunse \`days\` din se kam chalenge? \`days\` din ke liye kitna kam hai.

- \`reorderList([{ name: 'Pen', stock: 10, perDay: 5 }, { name: 'Mug', stock: 90, perDay: 1 }], 7)\` → \`{ Pen: 25 }\`
- \`reorderList([], 1)\` → \`{}\`` }, starter: `function reorderList(l, days) {
  
}`, solution: `function reorderList(l, days) {
  return Object.fromEntries(
    l
      .filter((p) => p.stock < p.perDay * days)
      .map((p) => [p.name, p.perDay * days - p.stock]),
  );
}`, test: `return jsx({"f":"reorderList","args":["[{ name: 'Pen', stock: 10, perDay: 5 }, { name: 'Mug', stock: 90, perDay: 1 }], 7","[], 1"]},["{ Pen: 25 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`busyHour\`. Visits as \`'10:15'\`: the hour with the most visits (the earliest of equals).

- \`busyHour(['10:15', '11:00', '10:50', '11:20', '09:00'])\` → \`10\`
- \`busyHour(['08:00'])\` → \`8\``, hi: `Function \`busyHour\` likho. Visits \`'10:15'\`: sabse zyada visits wala ghanta (barabar mein pehla).

- \`busyHour(['10:15', '11:00', '10:50', '11:20', '09:00'])\` → \`10\`
- \`busyHour(['08:00'])\` → \`8\`` }, starter: `function busyHour(v) {
  
}`, solution: `function busyHour(v) {
  const n = {};
  for (const t of v)
    n[Number(t.slice(0, 2))] = (n[Number(t.slice(0, 2))] ?? 0) + 1;
  return Number(Object.keys(n).reduce((a, b) => (n[b] > n[a] ? b : a)));
}`, test: `return jsx({"f":"busyHour","args":["['10:15', '11:00', '10:50', '11:20', '09:00']","['08:00']"]},["10","8"]);` } },
    { exercise: { task: { en: `Write the function \`alsoBought\`. Baskets (lists): what was bought most often together with \`item\`? Equal: alphabetically; nothing: null.

- \`alsoBought([['tea', 'milk'], ['tea', 'milk', 'cake'], ['tea', 'cake'], ['pen']], 'tea')\` → \`"cake"\`
- \`alsoBought([['pen']], 'pen')\` → \`null\``, hi: `Function \`alsoBought\` likho. Baskets (lists): \`item\` ke saath sabse zyada kya kharida gaya? Barabar: alphabetically; kuch nahi: null.

- \`alsoBought([['tea', 'milk'], ['tea', 'milk', 'cake'], ['tea', 'cake'], ['pen']], 'tea')\` → \`"cake"\`
- \`alsoBought([['pen']], 'pen')\` → \`null\`` }, starter: `function alsoBought(baskets, item) {
  
}`, solution: `function alsoBought(baskets, item) {
  const n = {};
  for (const b of baskets)
    if (b.includes(item))
      for (const x of b) if (x !== item) n[x] = (n[x] ?? 0) + 1;
  return (
    Object.keys(n).sort((a, b) => n[b] - n[a] || (a < b ? -1 : 1))[0] ??
    null
  );
}`, test: `return jsx({"f":"alsoBought","args":["[['tea', 'milk'], ['tea', 'milk', 'cake'], ['tea', 'cake'], ['pen']], 'tea'","[['pen']], 'pen'"]},["\\"cake\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`queueTimes\`. Customers need these minutes, \`k\` cash desks, each goes to the desk that is free first. When is everything done?

- \`queueTimes([5, 3, 4], 1)\` → \`12\`
- \`queueTimes([10, 2, 3, 3], 2)\` → \`10\``, hi: `Function \`queueTimes\` likho. Customers ko itne minutes, \`k\` counters, har ek pehle khaali counter par. Sab kab khatam?

- \`queueTimes([5, 3, 4], 1)\` → \`12\`
- \`queueTimes([10, 2, 3, 3], 2)\` → \`10\`` }, starter: `function queueTimes(l, k) {
  
}`, solution: `function queueTimes(l, k) {
  const d = Array(k).fill(0);
  for (const m of l) {
    const i = d.indexOf(Math.min(...d));
    d[i] += m;
  }
  return Math.max(...d);
}`, test: 'return jsx({"f":"queueTimes","args":["[5, 3, 4], 1","[10, 2, 3, 3], 2","[], 3"]},["12","10","0"]);' } },
    { exercise: { task: { en: `Write the function \`floorTrip\`. A lift starts at floor 0 and visits these floors: how many floors does it travel, and how many stops (same floor in a row counts once)?

- \`floorTrip([3, 1, 1, 5])\` → \`[9, 3]\`
- \`floorTrip([])\` → \`[0, 0]\``, hi: `Function \`floorTrip\` likho. Lift floor 0 se in floors par: kul kitne floors chali, kitne stops (lagataar same floor ek baar)?

- \`floorTrip([3, 1, 1, 5])\` → \`[9, 3]\`
- \`floorTrip([])\` → \`[0, 0]\`` }, starter: `function floorTrip(f) {
  
}`, solution: `function floorTrip(f) {
  let at = 0;
  let way = 0;
  let stops = 0;
  for (const x of f) {
    if (x === at) continue;
    way += Math.abs(x - at);
    at = x;
    stops++;
  }
  return [way, stops];
}`, test: 'return jsx({"f":"floorTrip","args":["[3, 1, 1, 5]","[]"]},["[9, 3]","[0, 0]"]);' } },
  ],
};
