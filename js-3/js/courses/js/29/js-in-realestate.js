export default {
  id: 'js-in-realestate',
  title: { en: 'Houses and flats', hi: 'Ghar aur flats' },
  blocks: [
    { exercise: { task: { en: `Write the function \`perSqft\`. Price per square foot, rounded; the cheapest flat of \`[{ name, price, sqft }]\`. \`[name, price per sqft]\`

- \`perSqft([{ name: 'A', price: 5000000, sqft: 1000 }, { name: 'B', price: 4800000, sqft: 800 }])\` → \`["A", 5000]\`
- \`perSqft([{ name: 'X', price: 100, sqft: 3 }])\` → \`["X", 33]\``, hi: `Function \`perSqft\` likho. Per square foot price, rounded; \`[{ name, price, sqft }]\` ka sabse sasta. \`[name, price per sqft]\`

- \`perSqft([{ name: 'A', price: 5000000, sqft: 1000 }, { name: 'B', price: 4800000, sqft: 800 }])\` → \`["A", 5000]\`
- \`perSqft([{ name: 'X', price: 100, sqft: 3 }])\` → \`["X", 33]\`` }, starter: `function perSqft(l) {
  
}`, solution: `function perSqft(l) {
  return l
    .map((f) => [f.name, Math.round(f.price / f.sqft)])
    .sort((a, b) => a[1] - b[1])[0];
}`, test: `return jsx({"f":"perSqft","args":["[{ name: 'A', price: 5000000, sqft: 1000 }, { name: 'B', price: 4800000, sqft: 800 }]","[{ name: 'X', price: 100, sqft: 3 }]"]},["[\\"A\\", 5000]","[\\"X\\", 33]"]);` } },
    { exercise: { task: { en: `Write the function \`matchFlats\`. Search \`{ maxRent, minRooms, areas }\`: ids of fitting flats, cheapest first.

- \`matchFlats([], { maxRent: 1, minRooms: 1, areas: [] })\` → \`[]\``, hi: `Function \`matchFlats\` likho. Search \`{ maxRent, minRooms, areas }\`: fit flats ke ids, sasta pehle.

- \`matchFlats([], { maxRent: 1, minRooms: 1, areas: [] })\` → \`[]\`` }, starter: `function matchFlats(l, s) {
  
}`, solution: `function matchFlats(l, s) {
  return l
    .filter(
      (f) =>
        f.rent <= s.maxRent &&
        f.rooms >= s.minRooms &&
        s.areas.includes(f.area),
    )
    .sort((a, b) => a.rent - b.rent)
    .map((f) => f.id);
}`, test: `return jsx({"f":"matchFlats","args":["[{ id: 1, rent: 20000, rooms: 2, area: 'Baner' }, { id: 2, rent: 15000, rooms: 2, area: 'Aundh' }, { id: 3, rent: 9000, rooms: 1, area: 'Aundh' }], { maxRent: 20000, minRooms: 2, areas: ['Aundh', 'Baner'] }","[], { maxRent: 1, minRooms: 1, areas: [] }"]},["[2, 1]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`rentRise\`. Rent rises by \`p\` % after every 11 months: rent in month \`m\` (from 1), rounded.

- \`rentRise(20000, 5, 11)\` → \`20000\`
- \`rentRise(20000, 5, 12)\` → \`21000\``, hi: `Function \`rentRise\` likho. Har 11 mahine baad rent \`p\` % badhta: mahine \`m\` (1 se) mein rent, rounded.

- \`rentRise(20000, 5, 11)\` → \`20000\`
- \`rentRise(20000, 5, 12)\` → \`21000\`` }, starter: `function rentRise(rent, p, m) {
  
}`, solution: `function rentRise(rent, p, m) {
  return Math.round(rent * (1 + p / 100) ** Math.floor((m - 1) / 11));
}`, test: 'return jsx({"f":"rentRise","args":["20000, 5, 11","20000, 5, 12","20000, 5, 24"]},["20000","21000","22050"]);' } },
    { exercise: { task: { en: `Write the function \`rentalYield\`. Yearly rent minus costs in percent of the price, two digits.

- \`rentalYield(25000, 40000, 6000000)\` → \`4.33\`
- \`rentalYield(10000, 0, 2400000)\` → \`5\``, hi: `Function \`rentalYield\` likho. Saal ka rent minus kharche, price ke percent mein, do digits.

- \`rentalYield(25000, 40000, 6000000)\` → \`4.33\`
- \`rentalYield(10000, 0, 2400000)\` → \`5\`` }, starter: `function rentalYield(rent, costs, price) {
  
}`, solution: `function rentalYield(rent, costs, price) {
  return Math.round(((rent * 12 - costs) / price) * 10000) / 100;
}`, test: 'return jsx({"f":"rentalYield","args":["25000, 40000, 6000000","10000, 0, 2400000"]},["4.33","5"]);' } },
    { exercise: { task: { en: `Write the function \`buyOrRent\`. After how many years is buying cheaper: price vs. rent per year that rises by \`p\` %? (at most 100, then null)

- \`buyOrRent(1000000, 100000, 0)\` → \`10\`
- \`buyOrRent(1000000, 100000, 10)\` → \`8\``, hi: `Function \`buyOrRent\` likho. Kitne saal baad kharidna sasta: price vs. saal ka rent jo \`p\` % badhta? (zyada se zyada 100, phir null)

- \`buyOrRent(1000000, 100000, 0)\` → \`10\`
- \`buyOrRent(1000000, 100000, 10)\` → \`8\`` }, starter: `function buyOrRent(price, rent, p) {
  
}`, solution: `function buyOrRent(price, rent, p) {
  let sum = 0;
  for (let y = 1; y <= 100; y++) {
    sum += rent;
    if (sum >= price) return y;
    rent *= 1 + p / 100;
  }
  return null;
}`, test: 'return jsx({"f":"buyOrRent","args":["1000000, 100000, 0","1000000, 100000, 10","1000000, 1, 0"]},["10","8","null"]);' } },
    { exercise: { task: { en: `Write the function \`roomAreas\`. Rooms \`{ name: [w, l] }\` in feet: area of each and the total.

- \`roomAreas({ hall: [12, 15], bed: [10, 10] })\` → \`{ hall: 180, bed: 100, total: 280 }\`
- \`roomAreas({})\` → \`{ total: 0 }\``, hi: `Function \`roomAreas\` likho. Rooms \`{ name: [w, l] }\` feet mein: har ek ka area aur total.

- \`roomAreas({ hall: [12, 15], bed: [10, 10] })\` → \`{ hall: 180, bed: 100, total: 280 }\`
- \`roomAreas({})\` → \`{ total: 0 }\`` }, starter: `function roomAreas(r) {
  
}`, solution: `function roomAreas(r) {
  const out = Object.fromEntries(
    Object.entries(r).map(([k, [a, b]]) => [k, a * b]),
  );
  return { ...out, total: Object.values(out).reduce((a, b) => a + b, 0) };
}`, test: 'return jsx({"f":"roomAreas","args":["{ hall: [12, 15], bed: [10, 10] }","{}"]},[["{ hall: 180, bed: 100, total: 280 }","{ bed: 100, hall: 180, total: 280 }"],"{ total: 0 }"]);' } },
    { exercise: { task: { en: `Write the function \`visitPlan\`. Visits on one day: each lasts 30 minutes, 20 minutes way between. Start times from \`start\` (minutes) for \`n\` flats, as \`'10:50'\`.

- \`visitPlan(600, 3)\` → \`["10:00", "10:50", "11:40"]\`
- \`visitPlan(540, 1)\` → \`["9:00"]\``, hi: `Function \`visitPlan\` likho. Ek din ki visits: har ek 30 minutes, beech mein 20 minutes raasta. \`start\` (minutes) se \`n\` flats ke times \`'10:50'\`.

- \`visitPlan(600, 3)\` → \`["10:00", "10:50", "11:40"]\`
- \`visitPlan(540, 1)\` → \`["9:00"]\`` }, starter: `function visitPlan(start, n) {
  
}`, solution: `function visitPlan(start, n) {
  return Array.from({ length: n }, (_, i) => {
    const t = start + i * 50;
    return \`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`;
  });
}`, test: 'return jsx({"f":"visitPlan","args":["600, 3","540, 1"]},["[\\"10:00\\", \\"10:50\\", \\"11:40\\"]","[\\"9:00\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`mapCluster\`. Pins \`[lat, lng]\` in boxes of \`size\` degrees: list of \`[count, average lat, average lng]\`, biggest first (two digits).

- \`mapCluster([[18.51, 73.81], [18.53, 73.83], [19.1, 72.9]], 0.5)\` → \`[[2, 18.52, 73.82], [1, 19.1, 72.9]]\`
- \`mapCluster([], 1)\` → \`[]\``, hi: `Function \`mapCluster\` likho. Pins \`[lat, lng]\` \`size\` degree ke dabbon mein: \`[count, average lat, average lng]\`, bada pehle (do digits).

- \`mapCluster([[18.51, 73.81], [18.53, 73.83], [19.1, 72.9]], 0.5)\` → \`[[2, 18.52, 73.82], [1, 19.1, 72.9]]\`
- \`mapCluster([], 1)\` → \`[]\`` }, starter: `function mapCluster(pins, size) {
  
}`, solution: `function mapCluster(pins, size) {
  const m = {};
  for (const [a, b] of pins)
    (m[\`\${Math.floor(a / size)},\${Math.floor(b / size)}\`] ??= []).push([
      a,
      b,
    ]);
  const avg = (l, i) =>
    Math.round((l.reduce((s, p) => s + p[i], 0) / l.length) * 100) / 100;
  return Object.values(m)
    .map((l) => [l.length, avg(l, 0), avg(l, 1)])
    .sort((a, b) => b[0] - a[0]);
}`, test: 'return jsx({"f":"mapCluster","args":["[[18.51, 73.81], [18.53, 73.83], [19.1, 72.9]], 0.5","[], 1"]},["[[2, 18.52, 73.82], [1, 19.1, 72.9]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`stampDuty\`. Price, city share: men 6 %, women 5 %, joint 5.5 %, plus 1 % registration (at most 30000). Rounded.

- \`stampDuty(2000000, 'women')\` → \`120000\`
- \`stampDuty(5000000, 'men')\` → \`330000\``, hi: `Function \`stampDuty\` likho. Price: men 6 %, women 5 %, joint 5.5 %, plus 1 % registration (zyada se zyada 30000). Rounded.

- \`stampDuty(2000000, 'women')\` → \`120000\`
- \`stampDuty(5000000, 'men')\` → \`330000\`` }, starter: `function stampDuty(price, who) {
  
}`, solution: `function stampDuty(price, who) {
  return Math.round(
    (price * { men: 6, women: 5, joint: 5.5 }[who]) / 100 +
      Math.min(30000, price * 0.01),
  );
}`, test: `return jsx({"f":"stampDuty","args":["2000000, 'women'","5000000, 'men'","5000000, 'joint'"]},["120000","330000","305000"]);` } },
    { exercise: { task: { en: `Write the function \`listingText\`. From \`{ rooms, sqft, area, furnished }\`: \`'2 BHK, 950 sq ft in Baner, furnished'\` (without the last part if it is not).

- \`listingText({ rooms: 2, sqft: 950, area: 'Baner', furnished: true })\` → \`"2 BHK, 950 sq ft in Baner, furnished"\`
- \`listingText({ rooms: 1, sqft: 1450, area: 'Aundh', furnished: false })\` → \`"1 BHK, 1,450 sq ft in Aundh"\``, hi: `Function \`listingText\` likho. \`{ rooms, sqft, area, furnished }\` se: \`'2 BHK, 950 sq ft in Baner, furnished'\` (na ho toh aakhri hissa nahi).

- \`listingText({ rooms: 2, sqft: 950, area: 'Baner', furnished: true })\` → \`"2 BHK, 950 sq ft in Baner, furnished"\`
- \`listingText({ rooms: 1, sqft: 1450, area: 'Aundh', furnished: false })\` → \`"1 BHK, 1,450 sq ft in Aundh"\`` }, starter: `function listingText(f) {
  
}`, solution: `function listingText(f) {
  return \`\${f.rooms} BHK, \${f.sqft.toLocaleString('en-IN')} sq ft in \${f.area}\${f.furnished ? ', furnished' : ''}\`;
}`, test: `return jsx({"f":"listingText","args":["{ rooms: 2, sqft: 950, area: 'Baner', furnished: true }","{ rooms: 1, sqft: 1450, area: 'Aundh', furnished: false }"]},["\\"2 BHK, 950 sq ft in Baner, furnished\\"","\\"1 BHK, 1,450 sq ft in Aundh\\""]);` } },
  ],
};
