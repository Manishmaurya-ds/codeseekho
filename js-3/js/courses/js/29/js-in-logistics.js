export default {
  id: 'js-in-logistics',
  title: { en: 'Warehouses and parcels', hi: 'Warehouses aur parcels' },
  blocks: [
    { en: 'Scanners, storage places, routes, tracking pages: JavaScript runs on the handheld scanner, on the big screen in the hall, and in the tracking page that everybody opens five times a day.', hi: 'Scanners, storage jagah, routes, tracking pages: JavaScript haath ke scanner par, hall ki badi screen par, aur us tracking page mein jo sab din mein paanch baar kholte hain.' },
    { exercise: { task: { en: `Write the function \`trackingCheck\`. Tracking numbers: two letters, eight digits, check digit = sum of the digits % 10. Valid?

- \`trackingCheck('IN123456786')\` → \`true\`
- \`trackingCheck('IN123456785')\` → \`false\``, hi: `Function \`trackingCheck\` likho. Tracking numbers: do letters, aath digits, check digit = digits ka jod % 10. Valid?

- \`trackingCheck('IN123456786')\` → \`true\`
- \`trackingCheck('IN123456785')\` → \`false\`` }, starter: `function trackingCheck(t) {
  
}`, solution: `function trackingCheck(t) {
  return (
    /^[A-Z]{2}\\d{9}$/.test(t) &&
    [...t.slice(2, 10)].reduce((s, d) => s + Number(d), 0) % 10 ===
      Number(t.at(-1))
  );
}`, test: `return jsx({"f":"trackingCheck","args":["'IN123456786'","'IN123456785'","'X1'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`volumeWeight\`. Billed is the bigger one: real kg or cm³ / 5000, rounded up to half kg.

- \`volumeWeight(2, [30, 30, 30])\` → \`5.5\`
- \`volumeWeight(10, [10, 10, 10])\` → \`10\``, hi: `Function \`volumeWeight\` likho. Jo bada ho uska paisa: asli kg ya cm³ / 5000, aadhe kg tak upar.

- \`volumeWeight(2, [30, 30, 30])\` → \`5.5\`
- \`volumeWeight(10, [10, 10, 10])\` → \`10\`` }, starter: `function volumeWeight(kg, [l, w, h]) {
  
}`, solution: `function volumeWeight(kg, [l, w, h]) {
  return Math.ceil(Math.max(kg, (l * w * h) / 5000) * 2) / 2;
}`, test: 'return jsx({"f":"volumeWeight","args":["2, [30, 30, 30]","10, [10, 10, 10]","0.2, [10, 10, 10]"]},["5.5","10","0.5"]);' } },
    { exercise: { task: { en: `Write the function \`zoneOf\`. Zone by the first digit of the PIN codes: same first two \`'A'\`, same first \`'B'\`, otherwise \`'C'\`.

- \`zoneOf('411001', '411045')\` → \`"A"\`
- \`zoneOf('411001', '400001')\` → \`"B"\``, hi: `Function \`zoneOf\` likho. PIN codes ke pehle digit se zone: pehle do same \`'A'\`, pehla same \`'B'\`, warna \`'C'\`.

- \`zoneOf('411001', '411045')\` → \`"A"\`
- \`zoneOf('411001', '400001')\` → \`"B"\`` }, starter: `function zoneOf(a, b) {
  
}`, solution: `function zoneOf(a, b) {
  return a.slice(0, 2) === b.slice(0, 2) ? 'A' : a[0] === b[0] ? 'B' : 'C';
}`, test: `return jsx({"f":"zoneOf","args":["'411001', '411045'","'411001', '400001'","'411001', '560001'"]},["\\"A\\"","\\"B\\"","\\"C\\""]);` } },
    { exercise: { task: { en: `Write the function \`shelfPlace\`. Place number (from 0) → \`'A-03-2'\`: aisle letters with 20 shelves of 5 levels each.

- \`shelfPlace(0)\` → \`"A-01-1"\`
- \`shelfPlace(11)\` → \`"A-03-2"\``, hi: `Function \`shelfPlace\` likho. Jagah number (0 se) → \`'A-03-2'\`: aisle letter, 20 shelves, har ek 5 levels.

- \`shelfPlace(0)\` → \`"A-01-1"\`
- \`shelfPlace(11)\` → \`"A-03-2"\`` }, starter: `function shelfPlace(n) {
  
}`, solution: `function shelfPlace(n) {
  const level = (n % 5) + 1;
  const shelf = Math.floor(n / 5) % 20;
  return \`\${String.fromCharCode(65 + Math.floor(n / 100))}-\${String(shelf + 1).padStart(2, '0')}-\${level}\`;
}`, test: 'return jsx({"f":"shelfPlace","args":["0","11","100","237"]},["\\"A-01-1\\"","\\"A-03-2\\"","\\"B-01-1\\"","\\"C-08-3\\""]);' } },
    { exercise: { task: { en: `Write the function \`pickPath\`. Walk through the warehouse in a snake: odd aisles upwards, even ones downwards. Sort places \`[aisle, shelf]\`.

- \`pickPath([[2, 1], [1, 9], [2, 7], [1, 2]])\` → \`[[1, 2], [1, 9], [2, 7], [2, 1]]\`
- \`pickPath([])\` → \`[]\``, hi: `Function \`pickPath\` likho. Warehouse mein saanp jaisa: odd aisles upar, even neeche. Jagah \`[aisle, shelf]\` sort karo.

- \`pickPath([[2, 1], [1, 9], [2, 7], [1, 2]])\` → \`[[1, 2], [1, 9], [2, 7], [2, 1]]\`
- \`pickPath([])\` → \`[]\`` }, starter: `function pickPath(l) {
  
}`, solution: `function pickPath(l) {
  return l.toSorted(
    (a, b) => a[0] - b[0] || (a[0] % 2 ? a[1] - b[1] : b[1] - a[1]),
  );
}`, test: 'return jsx({"f":"pickPath","args":["[[2, 1], [1, 9], [2, 7], [1, 2]]","[]"]},["[[1, 2], [1, 9], [2, 7], [2, 1]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`abcClass\`. ABC analysis: sort by turnover; goods that together make the first 80 % are \`A\`, up to 95 % \`B\`, the rest \`C\`.

- \`abcClass({ pen: 800, mug: 150, clip: 50 })\` → \`{ pen: "A", mug: "B", clip: "C" }\`
- \`abcClass({ x: 1 })\` → \`{ x: "A" }\``, hi: `Function \`abcClass\` likho. ABC analysis: turnover se sort; pehle 80 % wale \`A\`, 95 % tak \`B\`, baaki \`C\`.

- \`abcClass({ pen: 800, mug: 150, clip: 50 })\` → \`{ pen: "A", mug: "B", clip: "C" }\`
- \`abcClass({ x: 1 })\` → \`{ x: "A" }\`` }, starter: `function abcClass(t) {
  
}`, solution: `function abcClass(t) {
  const all = Object.values(t).reduce((a, b) => a + b, 0);
  let sum = 0;
  return Object.fromEntries(
    Object.entries(t)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => {
        const before = sum / all;
        sum += v;
        return [k, before < 0.8 ? 'A' : before < 0.95 ? 'B' : 'C'];
      }),
  );
}`, test: 'return jsx({"f":"abcClass","args":["{ pen: 800, mug: 150, clip: 50 }","{ x: 1 }"]},[["{ pen: \\"A\\", mug: \\"B\\", clip: \\"C\\" }","{ clip: \\"C\\", mug: \\"B\\", pen: \\"A\\" }"],"{ x: \\"A\\" }"]);' } },
    { exercise: { task: { en: `Write the function \`reorderPoint\`. Order again when the stock reaches: use per day × delivery days + safety stock. How many days until then (rounded down)?

- \`reorderPoint(100, 10, 5, 20)\` → \`3\`
- \`reorderPoint(50, 10, 5, 20)\` → \`0\``, hi: `Function \`reorderPoint\` likho. Order tab jab stock itna: roz ka use × delivery din + safety stock. Tab tak kitne din (neeche round)?

- \`reorderPoint(100, 10, 5, 20)\` → \`3\`
- \`reorderPoint(50, 10, 5, 20)\` → \`0\`` }, starter: `function reorderPoint(stock, perDay, lead, safety) {
  
}`, solution: `function reorderPoint(stock, perDay, lead, safety) {
  return Math.max(
    0,
    Math.floor((stock - (perDay * lead + safety)) / perDay),
  );
}`, test: 'return jsx({"f":"reorderPoint","args":["100, 10, 5, 20","50, 10, 5, 20"]},["3","0"]);' } },
    { exercise: { task: { en: `Write the function \`fifoOut\`. Take \`n\` pieces from batches \`[date, count]\`, oldest first: \`{ taken: [[date, n]], left }\`.

- \`fifoOut([['2026-01-05', 10], ['2026-01-01', 4]], 6)\` → \`{ taken: [["2026-01-01", 4], ["2026-01-05", 2]], left: 0 }\`
- \`fifoOut([['2026-01-01', 2]], 5)\` → \`{ taken: [["2026-01-01", 2]], left: 3 }\``, hi: `Function \`fifoOut\` likho. Batches \`[date, count]\` se \`n\` pieces, purana pehle: \`{ taken: [[date, n]], left }\`.

- \`fifoOut([['2026-01-05', 10], ['2026-01-01', 4]], 6)\` → \`{ taken: [["2026-01-01", 4], ["2026-01-05", 2]], left: 0 }\`
- \`fifoOut([['2026-01-01', 2]], 5)\` → \`{ taken: [["2026-01-01", 2]], left: 3 }\`` }, starter: `function fifoOut(batches, n) {
  
}`, solution: `function fifoOut(batches, n) {
  const taken = [];
  for (const [d, c] of batches.toSorted((a, b) => (a[0] < b[0] ? -1 : 1))) {
    const x = Math.min(c, n);
    if (x) taken.push([d, x]);
    n -= x;
  }
  return { taken, left: n };
}`, test: `return jsx({"f":"fifoOut","args":["[['2026-01-05', 10], ['2026-01-01', 4]], 6","[['2026-01-01', 2]], 5"]},[["{ taken: [[\\"2026-01-01\\", 4], [\\"2026-01-05\\", 2]], left: 0 }","{ left: 0, taken: [[\\"2026-01-01\\", 4], [\\"2026-01-05\\", 2]] }"],["{ taken: [[\\"2026-01-01\\", 2]], left: 3 }","{ left: 3, taken: [[\\"2026-01-01\\", 2]] }"]]);` } },
    { exercise: { task: { en: `Write the function \`loadTruck\`. Pallets \`{ id, kg, stop }\`: what is unloaded last goes in first. Order of loading, up to \`max\` kg (whoever doesn't fit stays).

- \`loadTruck([{ id: 'a', kg: 500, stop: 1 }, { id: 'b', kg: 700, stop: 3 }, { id: 'c', kg: 400, stop: 2 }], 1200)\` → \`["b", "c"]\`
- \`loadTruck([], 1)\` → \`[]\``, hi: `Function \`loadTruck\` likho. Pallets \`{ id, kg, stop }\`: jo aakhir mein utrega wo pehle chadhe. Loading order, \`max\` kg tak (jo na aaye wo rahe).

- \`loadTruck([{ id: 'a', kg: 500, stop: 1 }, { id: 'b', kg: 700, stop: 3 }, { id: 'c', kg: 400, stop: 2 }], 1200)\` → \`["b", "c"]\`
- \`loadTruck([], 1)\` → \`[]\`` }, starter: `function loadTruck(l, max) {
  
}`, solution: `function loadTruck(l, max) {
  const out = [];
  for (const p of l.toSorted((a, b) => b.stop - a.stop))
    if (p.kg <= max) {
      out.push(p.id);
      max -= p.kg;
    }
  return out;
}`, test: `return jsx({"f":"loadTruck","args":["[{ id: 'a', kg: 500, stop: 1 }, { id: 'b', kg: 700, stop: 3 }, { id: 'c', kg: 400, stop: 2 }], 1200","[], 1"]},["[\\"b\\", \\"c\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`trackingTimeline\`. Scan events \`{ at, place, code }\` → texts, newest first: codes \`PU\` picked up, \`TR\` in transit, \`OD\` out for delivery, \`DL\` delivered: \`'delivered, Pune'\`.

- \`trackingTimeline([{ at: 1, place: 'Goa', code: 'PU' }, { at: 9, place: 'Pune', code: 'DL' }])\` → \`["delivered, Pune", "picked up, Goa"]\`
- \`trackingTimeline([])\` → \`[]\``, hi: `Function \`trackingTimeline\` likho. Scan events \`{ at, place, code }\` → texts, naya pehle: \`PU\` picked up, \`TR\` in transit, \`OD\` out for delivery, \`DL\` delivered: \`'delivered, Pune'\`.

- \`trackingTimeline([{ at: 1, place: 'Goa', code: 'PU' }, { at: 9, place: 'Pune', code: 'DL' }])\` → \`["delivered, Pune", "picked up, Goa"]\`
- \`trackingTimeline([])\` → \`[]\`` }, starter: `function trackingTimeline(l) {
  
}`, solution: `function trackingTimeline(l) {
  const t = {
    PU: 'picked up',
    TR: 'in transit',
    OD: 'out for delivery',
    DL: 'delivered',
  };
  return l
    .toSorted((a, b) => b.at - a.at)
    .map((e) => \`\${t[e.code]}, \${e.place}\`);
}`, test: `return jsx({"f":"trackingTimeline","args":["[{ at: 1, place: 'Goa', code: 'PU' }, { at: 9, place: 'Pune', code: 'DL' }]","[]"]},["[\\"delivered, Pune\\", \\"picked up, Goa\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`lateParcels\`. Parcels \`{ id, due, delivered }\` (ISO, delivered may be null): late ones by \`today\`, with days.

- \`lateParcels([], '2026-01-01')\` → \`{}\``, hi: `Function \`lateParcels\` likho. Parcels \`{ id, due, delivered }\` (ISO, delivered null ho sakta): \`today\` tak late wale, dinon ke saath.

- \`lateParcels([], '2026-01-01')\` → \`{}\`` }, starter: `function lateParcels(l, today) {
  
}`, solution: `function lateParcels(l, today) {
  return Object.fromEntries(
    l
      .map((p) => [
        p.id,
        (Date.parse(p.delivered ?? today) - Date.parse(p.due)) / 864e5,
      ])
      .filter(([, d]) => d > 0),
  );
}`, test: `return jsx({"f":"lateParcels","args":["[{ id: 1, due: '2026-01-01', delivered: '2026-01-03' }, { id: 2, due: '2026-01-01', delivered: null }, { id: 3, due: '2026-01-09', delivered: null }], '2026-01-05'","[], '2026-01-01'"]},["{ 1: 2, 2: 4 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`cartonFit\`. Fits the thing into the box (all sides sorted compared)? Smallest box by volume from a list, or null.

- \`cartonFit([10, 30, 20], [[40, 40, 40], [20, 10, 30], [5, 5, 5]])\` → \`[20, 10, 30]\`
- \`cartonFit([9, 9, 9], [[1, 1, 1]])\` → \`null\``, hi: `Function \`cartonFit\` likho. Kya cheez box mein (sides sort karke milao)? List se sabse chhota box (volume), ya null.

- \`cartonFit([10, 30, 20], [[40, 40, 40], [20, 10, 30], [5, 5, 5]])\` → \`[20, 10, 30]\`
- \`cartonFit([9, 9, 9], [[1, 1, 1]])\` → \`null\`` }, starter: `function cartonFit(thing, boxes) {
  
}`, solution: `function cartonFit(thing, boxes) {
  const s = (x) => x.toSorted((a, b) => a - b);
  const t = s(thing);
  return (
    boxes
      .filter((b) => s(b).every((v, i) => v >= t[i]))
      .sort((a, b) => a[0] * a[1] * a[2] - b[0] * b[1] * b[2])[0] ?? null
  );
}`, test: 'return jsx({"f":"cartonFit","args":["[10, 30, 20], [[40, 40, 40], [20, 10, 30], [5, 5, 5]]","[9, 9, 9], [[1, 1, 1]]"]},["[20, 10, 30]","null"]);' } },
    { exercise: { task: { en: `Write the function \`fleetUse\`. Trips \`{ truck, km, kg, max }\`: average load in percent per truck, weighted by km (rounded).

- \`fleetUse([{ truck: 'T1', km: 100, kg: 500, max: 1000 }, { truck: 'T1', km: 300, kg: 1000, max: 1000 }])\` → \`{ T1: 88 }\`
- \`fleetUse([])\` → \`{}\``, hi: `Function \`fleetUse\` likho. Trips \`{ truck, km, kg, max }\`: har truck ka average load percent, km se weighted (rounded).

- \`fleetUse([{ truck: 'T1', km: 100, kg: 500, max: 1000 }, { truck: 'T1', km: 300, kg: 1000, max: 1000 }])\` → \`{ T1: 88 }\`
- \`fleetUse([])\` → \`{}\`` }, starter: `function fleetUse(l) {
  
}`, solution: `function fleetUse(l) {
  const t = {};
  for (const { truck, km, kg, max } of l) {
    t[truck] ??= [0, 0];
    t[truck][0] += km * (kg / max);
    t[truck][1] += km;
  }
  return Object.fromEntries(
    Object.entries(t).map(([k, [a, b]]) => [k, Math.round((a / b) * 100)]),
  );
}`, test: `return jsx({"f":"fleetUse","args":["[{ truck: 'T1', km: 100, kg: 500, max: 1000 }, { truck: 'T1', km: 300, kg: 1000, max: 1000 }]","[]"]},["{ T1: 88 }","{}"]);` } },
  ],
};
