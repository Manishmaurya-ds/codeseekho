export default {
  id: 'js-in-food',
  title: { en: 'Food delivery and restaurants', hi: 'Food delivery aur restaurants' },
  blocks: [
    { en: '**JavaScript here:** menus, live orders on the kitchen screen, riders on the map, prices by distance, waiting times. Almost everything is "live": WebSockets and maps.', hi: '**Yahan JavaScript:** menus, kitchen screen par live orders, map par riders, doori se prices, intezaar ka time. Lagbhag sab "live": WebSockets aur maps.' },
    { exercise: { task: { en: `Write the function \`menuBySection\`. Dishes \`{ name, section, available }\`: only available ones, grouped by section.

- \`menuBySection([{ name: 'Dal', section: 'Main', available: true }, { name: 'Tea', section: 'Drinks', available: false }])\` → \`{ Main: ["Dal"] }\`
- \`menuBySection([])\` → \`{}\``, hi: `Function \`menuBySection\` likho. Dishes \`{ name, section, available }\`: sirf available, section se group.

- \`menuBySection([{ name: 'Dal', section: 'Main', available: true }, { name: 'Tea', section: 'Drinks', available: false }])\` → \`{ Main: ["Dal"] }\`
- \`menuBySection([])\` → \`{}\`` }, starter: `function menuBySection(l) {
  
}`, solution: `function menuBySection(l) {
  const out = {};
  for (const d of l) if (d.available) (out[d.section] ??= []).push(d.name);
  return out;
}`, test: `return jsx({"f":"menuBySection","args":["[{ name: 'Dal', section: 'Main', available: true }, { name: 'Tea', section: 'Drinks', available: false }]","[]"]},["{ Main: [\\"Dal\\"] }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`dietFilter\`. Dishes with \`tags\`: only those that have all wishes, e.g. \`['veg', 'no nuts']\`.

- \`dietFilter([{ name: 'Dal', tags: ['veg', 'no nuts'] }, { name: 'Kheer', tags: ['veg'] }], ['veg', 'no nuts'])\` → \`["Dal"]\`
- \`dietFilter([{ name: 'X', tags: [] }], [])\` → \`["X"]\``, hi: `Function \`dietFilter\` likho. \`tags\` wali dishes: sirf jinme saari wishes, jaise \`['veg', 'no nuts']\`.

- \`dietFilter([{ name: 'Dal', tags: ['veg', 'no nuts'] }, { name: 'Kheer', tags: ['veg'] }], ['veg', 'no nuts'])\` → \`["Dal"]\`
- \`dietFilter([{ name: 'X', tags: [] }], [])\` → \`["X"]\`` }, starter: `function dietFilter(l, w) {
  
}`, solution: `function dietFilter(l, w) {
  return l
    .filter((d) => w.every((t) => d.tags.includes(t)))
    .map((d) => d.name);
}`, test: `return jsx({"f":"dietFilter","args":["[{ name: 'Dal', tags: ['veg', 'no nuts'] }, { name: 'Kheer', tags: ['veg'] }], ['veg', 'no nuts']","[{ name: 'X', tags: [] }], []"]},["[\\"Dal\\"]","[\\"X\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`deliveryFee\`. Up to 2 km 20, each further started km 8; in rain × 1.5; from an order of 400 on free up to 5 km.

- \`deliveryFee(3.2, false, 100)\` → \`36\`
- \`deliveryFee(3.2, true, 100)\` → \`54\``, hi: `Function \`deliveryFee\` likho. 2 km tak 20, har agla shuru km 8; baarish mein × 1.5; 400 ke order se 5 km tak free.

- \`deliveryFee(3.2, false, 100)\` → \`36\`
- \`deliveryFee(3.2, true, 100)\` → \`54\`` }, starter: `function deliveryFee(km, rain, order) {
  
}`, solution: `function deliveryFee(km, rain, order) {
  return order >= 400 && km <= 5
    ? 0
    : (20 + Math.max(0, Math.ceil(km - 2)) * 8) * (rain ? 1.5 : 1);
}`, test: 'return jsx({"f":"deliveryFee","args":["3.2, false, 100","3.2, true, 100","4, false, 500","8, false, 500"]},["36","54","0","68"]);' } },
    { exercise: { task: { en: `Write the function \`etaRange\`. Minutes: kitchen + km × 4, as a range \`'25–35 min'\`: rounded down to 5, and 10 more.

- \`etaRange(15, 3)\` → \`"25–35 min"\`
- \`etaRange(10, 1)\` → \`"10–20 min"\``, hi: `Function \`etaRange\` likho. Minutes: kitchen + km × 4, range \`'25–35 min'\`: 5 mein neeche round, aur 10 zyada.

- \`etaRange(15, 3)\` → \`"25–35 min"\`
- \`etaRange(10, 1)\` → \`"10–20 min"\`` }, starter: `function etaRange(kitchen, km) {
  
}`, solution: `function etaRange(kitchen, km) {
  const t = Math.floor((kitchen + km * 4) / 5) * 5;
  return \`\${t}–\${t + 10} min\`;
}`, test: 'return jsx({"f":"etaRange","args":["15, 3","10, 1"]},["\\"25–35 min\\"","\\"10–20 min\\""]);' } },
    { exercise: { task: { en: `Write the function \`nearestRider\`. Free riders \`{ name, x, y, free }\`: the closest to the restaurant; nobody: null.

- \`nearestRider([], 0, 0)\` → \`null\``, hi: `Function \`nearestRider\` likho. Khaali riders \`{ name, x, y, free }\`: restaurant ke sabse paas; koi nahi: null.

- \`nearestRider([], 0, 0)\` → \`null\`` }, starter: `function nearestRider(l, x, y) {
  
}`, solution: `function nearestRider(l, x, y) {
  return (
    l
      .filter((r) => r.free)
      .sort(
        (a, b) =>
          Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y),
      )[0]?.name ?? null
  );
}`, test: `return jsx({"f":"nearestRider","args":["[{ name: 'A', x: 0, y: 5, free: true }, { name: 'B', x: 1, y: 1, free: false }, { name: 'C', x: 3, y: 0, free: true }], 0, 0","[], 0, 0"]},["\\"C\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`kitchenScreen\`. Orders \`{ id, minutes, status }\`: only \`'cooking'\`, oldest first, over 20 minutes with \`'!'\` behind the id.

- \`kitchenScreen([])\` → \`[]\``, hi: `Function \`kitchenScreen\` likho. Orders \`{ id, minutes, status }\`: sirf \`'cooking'\`, purana pehle, 20 minutes se zyada par id ke peeche \`'!'\`.

- \`kitchenScreen([])\` → \`[]\`` }, starter: `function kitchenScreen(l) {
  
}`, solution: `function kitchenScreen(l) {
  return l
    .filter((o) => o.status === 'cooking')
    .sort((a, b) => b.minutes - a.minutes)
    .map((o) => o.id + (o.minutes > 20 ? '!' : ''));
}`, test: `return jsx({"f":"kitchenScreen","args":["[{ id: 1, minutes: 5, status: 'cooking' }, { id: 2, minutes: 25, status: 'cooking' }, { id: 3, minutes: 30, status: 'done' }]","[]"]},["[\\"2!\\", \\"1\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`combineDishes\`. For the cook: all dishes of all open orders added up \`{ dish: count }\`.

- \`combineDishes([{ Dal: 2, Roti: 4 }, { Roti: 1 }])\` → \`{ Dal: 2, Roti: 5 }\`
- \`combineDishes([])\` → \`{}\``, hi: `Function \`combineDishes\` likho. Cook ke liye: saare open orders ki dishes ka jod \`{ dish: count }\`.

- \`combineDishes([{ Dal: 2, Roti: 4 }, { Roti: 1 }])\` → \`{ Dal: 2, Roti: 5 }\`
- \`combineDishes([])\` → \`{}\`` }, starter: `function combineDishes(orders) {
  
}`, solution: `function combineDishes(orders) {
  return orders.reduce((s, o) => {
    for (const [d, n] of Object.entries(o)) s[d] = (s[d] ?? 0) + n;
    return s;
  }, {});
}`, test: 'return jsx({"f":"combineDishes","args":["[{ Dal: 2, Roti: 4 }, { Roti: 1 }]","[]"]},["{ Dal: 2, Roti: 5 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`splitByGuest\`. Everybody pays their own dishes, shared ones (\`who: 'all'\`) are divided: \`{ guest: amount }\`.

- \`splitByGuest([{ who: 'A', price: 100 }, { who: 'all', price: 60 }], ['A', 'B'])\` → \`{ A: 130, B: 30 }\`
- \`splitByGuest([], ['A'])\` → \`{ A: 0 }\``, hi: `Function \`splitByGuest\` likho. Sab apni dishes dete hain, shared (\`who: 'all'\`) barabar: \`{ guest: amount }\`.

- \`splitByGuest([{ who: 'A', price: 100 }, { who: 'all', price: 60 }], ['A', 'B'])\` → \`{ A: 130, B: 30 }\`
- \`splitByGuest([], ['A'])\` → \`{ A: 0 }\`` }, starter: `function splitByGuest(l, guests) {
  
}`, solution: `function splitByGuest(l, guests) {
  return Object.fromEntries(
    guests.map((g) => [
      g,
      l.reduce(
        (s, d) =>
          s +
          (d.who === g
            ? d.price
            : d.who === 'all'
              ? d.price / guests.length
              : 0),
        0,
      ),
    ]),
  );
}`, test: `return jsx({"f":"splitByGuest","args":["[{ who: 'A', price: 100 }, { who: 'all', price: 60 }], ['A', 'B']","[], ['A']"]},["{ A: 130, B: 30 }","{ A: 0 }"]);` } },
    { exercise: { task: { en: `Write the function \`tableFor\`. The smallest free table \`{ no, seats, free }\` with enough seats; none: null.

- \`tableFor([{ no: 1, seats: 6, free: true }, { no: 2, seats: 4, free: true }, { no: 3, seats: 4, free: false }], 3)\` → \`2\`
- \`tableFor([{ no: 1, seats: 2, free: true }], 5)\` → \`null\``, hi: `Function \`tableFor\` likho. Sabse chhoti khaali table \`{ no, seats, free }\` jisme kaafi seats; nahi: null.

- \`tableFor([{ no: 1, seats: 6, free: true }, { no: 2, seats: 4, free: true }, { no: 3, seats: 4, free: false }], 3)\` → \`2\`
- \`tableFor([{ no: 1, seats: 2, free: true }], 5)\` → \`null\`` }, starter: `function tableFor(l, n) {
  
}`, solution: `function tableFor(l, n) {
  return (
    l
      .filter((t) => t.free && t.seats >= n)
      .sort((a, b) => a.seats - b.seats)[0]?.no ?? null
  );
}`, test: 'return jsx({"f":"tableFor","args":["[{ no: 1, seats: 6, free: true }, { no: 2, seats: 4, free: true }, { no: 3, seats: 4, free: false }], 3","[{ no: 1, seats: 2, free: true }], 5"]},["2","null"]);' } },
    { exercise: { task: { en: `Write the function \`stockOut\`. Which dishes can no longer be made? Recipes \`{ dish: { item: amount } }\`, stock \`{ item: amount }\`.

- \`stockOut({ Dal: { lentils: 100 }, Tea: { milk: 50 } }, { lentils: 500, milk: 20 })\` → \`["Tea"]\`
- \`stockOut({}, {})\` → \`[]\``, hi: `Function \`stockOut\` likho. Kaunsi dishes ab nahi ban saktin? Recipes \`{ dish: { item: amount } }\`, stock \`{ item: amount }\`.

- \`stockOut({ Dal: { lentils: 100 }, Tea: { milk: 50 } }, { lentils: 500, milk: 20 })\` → \`["Tea"]\`
- \`stockOut({}, {})\` → \`[]\`` }, starter: `function stockOut(r, s) {
  
}`, solution: `function stockOut(r, s) {
  return Object.keys(r).filter((d) =>
    Object.entries(r[d]).some(([i, n]) => (s[i] ?? 0) < n),
  );
}`, test: 'return jsx({"f":"stockOut","args":["{ Dal: { lentils: 100 }, Tea: { milk: 50 } }, { lentils: 500, milk: 20 }","{}, {}"]},["[\\"Tea\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`portionsLeft\`. How many portions of this recipe are still possible?

- \`portionsLeft({ milk: 100, leaves: 5 }, { milk: 950, leaves: 30 })\` → \`6\`
- \`portionsLeft({ eggs: 2 }, {})\` → \`0\``, hi: `Function \`portionsLeft\` likho. Is recipe ke kitne portions abhi ban sakte hain?

- \`portionsLeft({ milk: 100, leaves: 5 }, { milk: 950, leaves: 30 })\` → \`6\`
- \`portionsLeft({ eggs: 2 }, {})\` → \`0\`` }, starter: `function portionsLeft(recipe, stock) {
  
}`, solution: `function portionsLeft(recipe, stock) {
  return Math.min(
    ...Object.entries(recipe).map(([i, n]) =>
      Math.floor((stock[i] ?? 0) / n),
    ),
  );
}`, test: 'return jsx({"f":"portionsLeft","args":["{ milk: 100, leaves: 5 }, { milk: 950, leaves: 30 }","{ eggs: 2 }, {}"]},["6","0"]);' } },
    { exercise: { task: { en: `Write the function \`peakOrders\`. Orders with hours: which \`n\` hours in a row have the most orders? First hour.

- \`peakOrders([12, 13, 13, 13, 19, 20, 20], 2)\` → \`12\`
- \`peakOrders([8], 1)\` → \`8\``, hi: `Function \`peakOrders\` likho. Orders ke ghante: kaunse lagataar \`n\` ghante sabse zyada orders? Pehla ghanta.

- \`peakOrders([12, 13, 13, 13, 19, 20, 20], 2)\` → \`12\`
- \`peakOrders([8], 1)\` → \`8\`` }, starter: `function peakOrders(hours, n) {
  
}`, solution: `function peakOrders(hours, n) {
  let best = [0, -1];
  for (let h = 0; h + n <= 24; h++) {
    const c = hours.filter((x) => x >= h && x < h + n).length;
    if (c > best[1]) best = [h, c];
  }
  return best[0];
}`, test: 'return jsx({"f":"peakOrders","args":["[12, 13, 13, 13, 19, 20, 20], 2","[8], 1"]},["12","8"]);' } },
    { exercise: { task: { en: `Write the function \`riderRoute\`. One rider, several stops: always drive to the nearest next one, starting at \`[0, 0]\`: order of the names.

- \`riderRoute({ A: [5, 0], B: [1, 0], C: [2, 2] })\` → \`["B", "C", "A"]\`
- \`riderRoute({ A: [1, 1] })\` → \`["A"]\``, hi: `Function \`riderRoute\` likho. Ek rider, kai stops: hamesha sabse paas wale par, \`[0, 0]\` se: naamon ka order.

- \`riderRoute({ A: [5, 0], B: [1, 0], C: [2, 2] })\` → \`["B", "C", "A"]\`
- \`riderRoute({ A: [1, 1] })\` → \`["A"]\`` }, starter: `function riderRoute(stops) {
  
}`, solution: `function riderRoute(stops) {
  let at = [0, 0];
  const left = { ...stops };
  const out = [];
  while (Object.keys(left).length) {
    const n = Object.keys(left).reduce((a, b) =>
      Math.hypot(left[b][0] - at[0], left[b][1] - at[1]) <
      Math.hypot(left[a][0] - at[0], left[a][1] - at[1])
        ? b
        : a,
    );
    out.push(n);
    at = left[n];
    delete left[n];
  }
  return out;
}`, test: 'return jsx({"f":"riderRoute","args":["{ A: [5, 0], B: [1, 0], C: [2, 2] }","{ A: [1, 1] }"]},["[\\"B\\", \\"C\\", \\"A\\"]","[\\"A\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`foodCost\`. Cost of a dish in percent of its price: recipe \`{ item: grams }\`, prices per kg. One digit.

- \`foodCost({ rice: 200, dal: 100 }, { rice: 60, dal: 120 }, 150)\` → \`16\`
- \`foodCost({ x: 1000 }, { x: 10 }, 100)\` → \`10\``, hi: `Function \`foodCost\` likho. Dish ki cost price ke percent mein: recipe \`{ item: grams }\`, prices per kg. Ek digit.

- \`foodCost({ rice: 200, dal: 100 }, { rice: 60, dal: 120 }, 150)\` → \`16\`
- \`foodCost({ x: 1000 }, { x: 10 }, 100)\` → \`10\`` }, starter: `function foodCost(r, perKg, price) {
  
}`, solution: `function foodCost(r, perKg, price) {
  return (
    Math.round(
      (Object.entries(r).reduce(
        (s, [i, g]) => s + (g / 1000) * perKg[i],
        0,
      ) /
        price) *
        1000,
    ) / 10
  );
}`, test: 'return jsx({"f":"foodCost","args":["{ rice: 200, dal: 100 }, { rice: 60, dal: 120 }, 150","{ x: 1000 }, { x: 10 }, 100"]},["16","10"]);' } },
    { exercise: { task: { en: `Write the function \`happyHour\`. Drinks are half price from 17 to 19 o'clock on weekdays (1–5). Total of \`[{ kind, price }]\`.

- \`happyHour([{ kind: 'drink', price: 100 }, { kind: 'food', price: 200 }], 18, 3)\` → \`250\`
- \`happyHour([{ kind: 'drink', price: 100 }], 18, 6)\` → \`100\``, hi: `Function \`happyHour\` likho. Drinks weekdays (1–5) 17 se 19 baje aadhe price. \`[{ kind, price }]\` ka total.

- \`happyHour([{ kind: 'drink', price: 100 }, { kind: 'food', price: 200 }], 18, 3)\` → \`250\`
- \`happyHour([{ kind: 'drink', price: 100 }], 18, 6)\` → \`100\`` }, starter: `function happyHour(l, hour, day) {
  
}`, solution: `function happyHour(l, hour, day) {
  return l.reduce(
    (s, x) =>
      s +
      (x.kind === 'drink' && hour >= 17 && hour < 19 && day >= 1 && day <= 5
        ? x.price / 2
        : x.price),
    0,
  );
}`, test: `return jsx({"f":"happyHour","args":["[{ kind: 'drink', price: 100 }, { kind: 'food', price: 200 }], 18, 3","[{ kind: 'drink', price: 100 }], 18, 6"]},["250","100"]);` } },
  ],
};
