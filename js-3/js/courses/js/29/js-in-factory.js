export default {
  id: 'js-in-factory',
  title: { en: 'Factories and machines', hi: 'Factories aur machines' },
  blocks: [
    { en: 'Machines send numbers every second. JavaScript shows them on dashboards, watches limits, calculates how well a line runs, and even controls small devices (Node on small computers).', hi: 'Machines har second numbers bhejti hain. JavaScript unhe dashboards par dikhata, limits dekhta, line kitni achhi chalti ginta, aur chhote devices bhi chalata hai (chhote computers par Node).' },
    { exercise: { task: { en: `Write the function \`oee\`. Overall effectiveness: availability × performance × quality in percent (one digit): run/plan minutes, made/possible pieces, good/made.

- \`oee(400, 480, 900, 1000, 880)\` → \`73.3\`
- \`oee(480, 480, 10, 10, 10)\` → \`100\``, hi: `Function \`oee\` likho. Overall effectiveness: availability × performance × quality percent (ek digit): chali/plan minutes, bane/possible pieces, achhe/bane.

- \`oee(400, 480, 900, 1000, 880)\` → \`73.3\`
- \`oee(480, 480, 10, 10, 10)\` → \`100\`` }, starter: `function oee(run, plan, made, possible, good) {
  
}`, solution: `function oee(run, plan, made, possible, good) {
  return (
    Math.round((run / plan) * (made / possible) * (good / made) * 1000) / 10
  );
}`, test: 'return jsx({"f":"oee","args":["400, 480, 900, 1000, 880","480, 480, 10, 10, 10"]},["73.3","100"]);' } },
    { exercise: { task: { en: `Write the function \`taktTime\`. Seconds per piece so that the customers' demand is met: available seconds / pieces, one digit.

- \`taktTime(27000, 450)\` → \`60\`
- \`taktTime(28800, 1000)\` → \`28.8\``, hi: `Function \`taktTime\` likho. Demand poori karne ke liye har piece ke seconds: available seconds / pieces, ek digit.

- \`taktTime(27000, 450)\` → \`60\`
- \`taktTime(28800, 1000)\` → \`28.8\`` }, starter: `function taktTime(seconds, pieces) {
  
}`, solution: `function taktTime(seconds, pieces) {
  return Math.round((seconds / pieces) * 10) / 10;
}`, test: 'return jsx({"f":"taktTime","args":["27000, 450","28800, 1000"]},["60","28.8"]);' } },
    { exercise: { task: { en: `Write the function \`bottleneck\`. Stations \`{ name: seconds }\`: the slowest one and how many pieces per hour the line can make at most.

- \`bottleneck({ cut: 30, weld: 45, paint: 40 })\` → \`["weld", 80]\`
- \`bottleneck({ a: 10 })\` → \`["a", 360]\``, hi: `Function \`bottleneck\` likho. Stations \`{ name: seconds }\`: sabse slow, aur line ek ghante mein zyada se zyada kitne pieces.

- \`bottleneck({ cut: 30, weld: 45, paint: 40 })\` → \`["weld", 80]\`
- \`bottleneck({ a: 10 })\` → \`["a", 360]\`` }, starter: `function bottleneck(s) {
  
}`, solution: `function bottleneck(s) {
  const n = Object.keys(s).reduce((a, b) => (s[b] > s[a] ? b : a));
  return [n, Math.floor(3600 / s[n])];
}`, test: 'return jsx({"f":"bottleneck","args":["{ cut: 30, weld: 45, paint: 40 }","{ a: 10 }"]},["[\\"weld\\", 80]","[\\"a\\", 360]"]);' } },
    { exercise: { task: { en: `Write the function \`alarmState\`. With hysteresis: alarm on above \`high\`, off only below \`low\`: list of states for the values.

- \`alarmState([70, 85, 78, 74, 90], 80, 75)\` → \`[false, true, true, false, true]\`
- \`alarmState([1], 5, 2)\` → \`[false]\``, hi: `Function \`alarmState\` likho. Hysteresis ke saath: \`high\` se upar alarm on, \`low\` se neeche hi off: har value ki state.

- \`alarmState([70, 85, 78, 74, 90], 80, 75)\` → \`[false, true, true, false, true]\`
- \`alarmState([1], 5, 2)\` → \`[false]\`` }, starter: `function alarmState(v, high, low) {
  
}`, solution: `function alarmState(v, high, low) {
  let on = false;
  return v.map((x) => {
    if (x > high) on = true;
    else if (x < low) on = false;
    return on;
  });
}`, test: 'return jsx({"f":"alarmState","args":["[70, 85, 78, 74, 90], 80, 75","[1], 5, 2"]},["[false, true, true, false, true]","[false]"]);' } },
    { exercise: { task: { en: `Write the function \`controlLimits\`. Quality control: average ± 3 standard deviations, two digits; which values lie outside? \`{ low, high, out }\`

- \`controlLimits([10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 30])\` → \`{ low: -4.92, high: 28.25, out: [30] }\`
- \`controlLimits([5, 6, 7])\` → \`{ low: 3.55, high: 8.45, out: [] }\``, hi: `Function \`controlLimits\` likho. Quality control: average ± 3 standard deviations, do digits; kaunsi values bahar? \`{ low, high, out }\`

- \`controlLimits([10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 30])\` → \`{ low: -4.92, high: 28.25, out: [30] }\`
- \`controlLimits([5, 6, 7])\` → \`{ low: 3.55, high: 8.45, out: [] }\`` }, starter: `function controlLimits(v) {
  
}`, solution: `function controlLimits(v) {
  const m = v.reduce((a, b) => a + b) / v.length;
  const s = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length);
  const r = (x) => Math.round(x * 100) / 100;
  return {
    low: r(m - 3 * s),
    high: r(m + 3 * s),
    out: v.filter((x) => Math.abs(x - m) > 3 * s),
  };
}`, test: 'return jsx({"f":"controlLimits","args":["[10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 30]","[5, 6, 7]"]},[["{ low: -4.92, high: 28.25, out: [30] }","{ high: 28.25, low: -4.92, out: [30] }"],["{ low: 3.55, high: 8.45, out: [] }","{ high: 8.45, low: 3.55, out: [] }"]]);' } },
    { exercise: { task: { en: `Write the function \`downtimeByCause\`. Stops \`{ cause, minutes }\`: sum per cause, biggest first, with the share in percent (Pareto): \`[[cause, minutes, percent]]\`.

- \`downtimeByCause([{ cause: 'tool', minutes: 30 }, { cause: 'power', minutes: 60 }, { cause: 'tool', minutes: 10 }])\` → \`[["power", 60, 60], ["tool", 40, 40]]\`
- \`downtimeByCause([])\` → \`[]\``, hi: `Function \`downtimeByCause\` likho. Stops \`{ cause, minutes }\`: har wajah ka jod, bada pehle, percent ke saath (Pareto): \`[[cause, minutes, percent]]\`.

- \`downtimeByCause([{ cause: 'tool', minutes: 30 }, { cause: 'power', minutes: 60 }, { cause: 'tool', minutes: 10 }])\` → \`[["power", 60, 60], ["tool", 40, 40]]\`
- \`downtimeByCause([])\` → \`[]\`` }, starter: `function downtimeByCause(l) {
  
}`, solution: `function downtimeByCause(l) {
  const t = {};
  for (const s of l) t[s.cause] = (t[s.cause] ?? 0) + s.minutes;
  const all = Object.values(t).reduce((a, b) => a + b, 0);
  return Object.entries(t)
    .sort((a, b) => b[1] - a[1])
    .map(([c, m]) => [c, m, Math.round((m / all) * 100)]);
}`, test: `return jsx({"f":"downtimeByCause","args":["[{ cause: 'tool', minutes: 30 }, { cause: 'power', minutes: 60 }, { cause: 'tool', minutes: 10 }]","[]"]},["[[\\"power\\", 60, 60], [\\"tool\\", 40, 40]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`partsList\`. A bill of materials \`{ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32 } }\`: all basic parts for \`n\` pieces.

- \`partsList({ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32, rim: 1 } }, 'bike', 3)\` → \`{ spoke: 192, rim: 6, frame: 3 }\`
- \`partsList({}, 'bolt', 5)\` → \`{ bolt: 5 }\``, hi: `Function \`partsList\` likho. Bill of materials \`{ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32 } }\`: \`n\` pieces ke saare basic parts.

- \`partsList({ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32, rim: 1 } }, 'bike', 3)\` → \`{ spoke: 192, rim: 6, frame: 3 }\`
- \`partsList({}, 'bolt', 5)\` → \`{ bolt: 5 }\`` }, starter: `function partsList(bom, item, n) {
  
}`, solution: `function partsList(bom, item, n) {
  if (!bom[item]) return { [item]: n };
  const out = {};
  for (const [p, k] of Object.entries(bom[item]))
    for (const [q, m] of Object.entries(partsList(bom, p, k * n)))
      out[q] = (out[q] ?? 0) + m;
  return out;
}`, test: `return jsx({"f":"partsList","args":["{ bike: { wheel: 2, frame: 1 }, wheel: { spoke: 32, rim: 1 } }, 'bike', 3","{}, 'bolt', 5"]},[["{ spoke: 192, rim: 6, frame: 3 }","{ frame: 3, rim: 6, spoke: 192 }"],"{ bolt: 5 }"]);` } },
    { exercise: { task: { en: `Write the function \`maintenanceDue\`. Machines \`{ name, hours, last }\`: due when \`hours - last\` ≥ \`every\`; soonest first, also those with less than 50 hours left.

- \`maintenanceDue([], 1)\` → \`[]\``, hi: `Function \`maintenanceDue\` likho. Machines \`{ name, hours, last }\`: \`hours - last\` ≥ \`every\` toh due; jaldi wale pehle, 50 se kam ghante bache wale bhi.

- \`maintenanceDue([], 1)\` → \`[]\`` }, starter: `function maintenanceDue(l, every) {
  
}`, solution: `function maintenanceDue(l, every) {
  return l
    .map((m) => [m.name, every - (m.hours - m.last)])
    .filter(([, left]) => left < 50)
    .sort((a, b) => a[1] - b[1]);
}`, test: `return jsx({"f":"maintenanceDue","args":["[{ name: 'A', hours: 1000, last: 400 }, { name: 'B', hours: 700, last: 240 }, { name: 'C', hours: 100, last: 0 }], 500","[], 1"]},["[[\\"A\\", -100], [\\"B\\", 40]]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`smoothSensor\`. Exponential smoothing: start with the first value, then \`s = a * x + (1 - a) * s\`, one digit.

- \`smoothSensor([10, 20, 20], 0.5)\` → \`[10, 15, 17.5]\`
- \`smoothSensor([5], 0.1)\` → \`[5]\``, hi: `Function \`smoothSensor\` likho. Exponential smoothing: pehli value se, phir \`s = a * x + (1 - a) * s\`, ek digit.

- \`smoothSensor([10, 20, 20], 0.5)\` → \`[10, 15, 17.5]\`
- \`smoothSensor([5], 0.1)\` → \`[5]\`` }, starter: `function smoothSensor(v, a) {
  
}`, solution: `function smoothSensor(v, a) {
  let s = v[0];
  return v.map((x) => {
    s = a * x + (1 - a) * s;
    return Math.round(s * 10) / 10;
  });
}`, test: 'return jsx({"f":"smoothSensor","args":["[10, 20, 20], 0.5","[5], 0.1"]},["[10, 15, 17.5]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`missingSamples\`. Time stamps in seconds that should come every \`step\`: gaps \`[after, how many are missing]\`.

- \`missingSamples([0, 10, 20, 50, 60], 10)\` → \`[[20, 2]]\`
- \`missingSamples([0], 5)\` → \`[]\``, hi: `Function \`missingSamples\` likho. Time stamps (seconds) jo har \`step\` par aane chahiye: gaps \`[kiske baad, kitne missing]\`.

- \`missingSamples([0, 10, 20, 50, 60], 10)\` → \`[[20, 2]]\`
- \`missingSamples([0], 5)\` → \`[]\`` }, starter: `function missingSamples(t, step) {
  
}`, solution: `function missingSamples(t, step) {
  return t.slice(1).flatMap((x, i) => {
    const n = Math.round((x - t[i]) / step) - 1;
    return n > 0 ? [[t[i], n]] : [];
  });
}`, test: 'return jsx({"f":"missingSamples","args":["[0, 10, 20, 50, 60], 10","[0], 5"]},["[[20, 2]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`energyPerPiece\`. Meter in kWh before and after, pieces made, price per kWh: \`{ kwh, cost }\` per piece, three and two digits.

- \`energyPerPiece(1000, 1250, 400, 8)\` → \`{ kwh: 0.625, cost: 5 }\`
- \`energyPerPiece(0, 1, 3, 6)\` → \`{ kwh: 0.333, cost: 2 }\``, hi: `Function \`energyPerPiece\` likho. Meter kWh pehle aur baad, bane pieces, price per kWh: har piece \`{ kwh, cost }\`, teen aur do digits.

- \`energyPerPiece(1000, 1250, 400, 8)\` → \`{ kwh: 0.625, cost: 5 }\`
- \`energyPerPiece(0, 1, 3, 6)\` → \`{ kwh: 0.333, cost: 2 }\`` }, starter: `function energyPerPiece(a, b, n, price) {
  
}`, solution: `function energyPerPiece(a, b, n, price) {
  return {
    kwh: Math.round(((b - a) / n) * 1000) / 1000,
    cost: Math.round((((b - a) * price) / n) * 100) / 100,
  };
}`, test: 'return jsx({"f":"energyPerPiece","args":["1000, 1250, 400, 8","0, 1, 3, 6"]},[["{ kwh: 0.625, cost: 5 }","{ cost: 5, kwh: 0.625 }"],["{ kwh: 0.333, cost: 2 }","{ cost: 2, kwh: 0.333 }"]]);' } },
    { exercise: { task: { en: `Write the function \`cutPlan\`. Cut rods of \`length\` from these pieces with little waste: longest first, each into the first rod with room. The rods as lists.

- \`cutPlan(100, [60, 50, 40, 30, 20])\` → \`[[60, 40], [50, 30, 20]]\`
- \`cutPlan(10, [])\` → \`[]\``, hi: `Function \`cutPlan\` likho. \`length\` lambi rods se ye pieces kam waste mein: lambe pehle, har ek pehli rod mein jisme jagah. Rods lists mein.

- \`cutPlan(100, [60, 50, 40, 30, 20])\` → \`[[60, 40], [50, 30, 20]]\`
- \`cutPlan(10, [])\` → \`[]\`` }, starter: `function cutPlan(length, pieces) {
  
}`, solution: `function cutPlan(length, pieces) {
  const rods = [];
  for (const p of pieces.toSorted((a, b) => b - a)) {
    const r = rods.find((x) => x.reduce((a, b) => a + b, 0) + p <= length);
    if (r) r.push(p);
    else rods.push([p]);
  }
  return rods;
}`, test: 'return jsx({"f":"cutPlan","args":["100, [60, 50, 40, 30, 20]","10, []"]},["[[60, 40], [50, 30, 20]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`serialRange\`. Serial numbers \`'MX-000123'\`: the next \`n\`.

- \`serialRange('MX-000123', 2)\` → \`["MX-000124", "MX-000125"]\`
- \`serialRange('A-99', 1)\` → \`["A-100"]\``, hi: `Function \`serialRange\` likho. Serial numbers \`'MX-000123'\`: agle \`n\`.

- \`serialRange('MX-000123', 2)\` → \`["MX-000124", "MX-000125"]\`
- \`serialRange('A-99', 1)\` → \`["A-100"]\`` }, starter: `function serialRange(last, n) {
  
}`, solution: `function serialRange(last, n) {
  const [p, d] = last.split('-');
  return Array.from(
    { length: n },
    (_, i) => \`\${p}-\${String(Number(d) + i + 1).padStart(d.length, '0')}\`,
  );
}`, test: `return jsx({"f":"serialRange","args":["'MX-000123', 2","'A-99', 1"]},["[\\"MX-000124\\", \\"MX-000125\\"]","[\\"A-100\\"]"]);` } },
  ],
};
