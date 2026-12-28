export default {
  id: 'js-in-energy',
  title: { en: 'Energy and electricity', hi: 'Energy aur bijli' },
  blocks: [
    { en: 'Meters, solar roofs, charging stations: data every few minutes, tariffs with time zones, forecasts. Charts are the heart of these apps.', hi: 'Meters, solar chhatein, charging stations: har kuch minute data, time ke hisaab se tariffs, forecasts. In apps ka dil charts hain.' },
    { exercise: { task: { en: `Write the function \`timeTariff\`. Units per hour (24 values): from 18 to 22 o'clock 10 per unit, from 0 to 6 4, otherwise 7.

- \`timeTariff(Array(24).fill(1))\` → \`162\`
- \`timeTariff(Array.from({ length: 24 }, (_, h) => (h === 19 ? 5 : 0)))\` → \`50\``, hi: `Function \`timeTariff\` likho. Har ghante units (24 values): 18 se 22 baje 10, 0 se 6 4, warna 7 per unit.

- \`timeTariff(Array(24).fill(1))\` → \`162\`
- \`timeTariff(Array.from({ length: 24 }, (_, h) => (h === 19 ? 5 : 0)))\` → \`50\`` }, starter: `function timeTariff(u) {
  
}`, solution: `function timeTariff(u) {
  return u.reduce(
    (s, n, h) => s + n * (h >= 18 && h < 22 ? 10 : h < 6 ? 4 : 7),
    0,
  );
}`, test: 'return jsx({"f":"timeTariff","args":["Array(24).fill(1)","Array.from({ length: 24 }, (_, h) => (h === 19 ? 5 : 0))"]},["162","50"]);' } },
    { exercise: { task: { en: `Write the function \`solarYield\`. Panels × watts × sun hours × 0.8 / 1000 per day: kWh per month (30 days), rounded.

- \`solarYield(10, 400, 5)\` → \`480\`
- \`solarYield(4, 330, 4.5)\` → \`143\``, hi: `Function \`solarYield\` likho. Panels × watts × sun hours × 0.8 / 1000 per day: mahine (30 din) ke kWh, rounded.

- \`solarYield(10, 400, 5)\` → \`480\`
- \`solarYield(4, 330, 4.5)\` → \`143\`` }, starter: `function solarYield(n, watt, hours) {
  
}`, solution: `function solarYield(n, watt, hours) {
  return Math.round(((n * watt * hours * 0.8) / 1000) * 30);
}`, test: 'return jsx({"f":"solarYield","args":["10, 400, 5","4, 330, 4.5"]},["480","143"]);' } },
    { exercise: { task: { en: `Write the function \`netMeter\`. Per hour made and used: how much is bought and how much is sold? \`{ buy, sell }\`

- \`netMeter([0, 5, 6], [2, 3, 1])\` → \`{ buy: 2, sell: 7 }\`
- \`netMeter([], [])\` → \`{ buy: 0, sell: 0 }\``, hi: `Function \`netMeter\` likho. Har ghante bana aur use hua: kitna kharida, kitna becha? \`{ buy, sell }\`

- \`netMeter([0, 5, 6], [2, 3, 1])\` → \`{ buy: 2, sell: 7 }\`
- \`netMeter([], [])\` → \`{ buy: 0, sell: 0 }\`` }, starter: `function netMeter(made, used) {
  
}`, solution: `function netMeter(made, used) {
  return made.reduce(
    (o, m, i) => ({
      buy: o.buy + Math.max(0, used[i] - m),
      sell: o.sell + Math.max(0, m - used[i]),
    }),
    { buy: 0, sell: 0 },
  );
}`, test: 'return jsx({"f":"netMeter","args":["[0, 5, 6], [2, 3, 1]","[], []"]},["{ buy: 2, sell: 7 }","{ buy: 0, sell: 0 }"]);' } },
    { exercise: { task: { en: `Write the function \`batterySim\`. A home battery of \`size\` kWh: surplus loads, need empties it. Level after each hour for \`made − used\` values.

- \`batterySim(10, [4, 8, -5, -9])\` → \`[4, 10, 5, 0]\`
- \`batterySim(5, [])\` → \`[]\``, hi: `Function \`batterySim\` likho. \`size\` kWh ki ghar ki battery: zyada bijli bharti, zaroorat khaali karti. \`made − used\` values par har ghante level.

- \`batterySim(10, [4, 8, -5, -9])\` → \`[4, 10, 5, 0]\`
- \`batterySim(5, [])\` → \`[]\`` }, starter: `function batterySim(size, diff) {
  
}`, solution: `function batterySim(size, diff) {
  let b = 0;
  return diff.map((d) => (b = Math.min(size, Math.max(0, b + d))));
}`, test: 'return jsx({"f":"batterySim","args":["10, [4, 8, -5, -9]","5, []"]},["[4, 10, 5, 0]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`paybackYears\`. A system costs \`price\`, saves \`perYear\`, and electricity gets \`p\` % more expensive each year: after how many years is it paid?

- \`paybackYears(100000, 20000, 0)\` → \`5\`
- \`paybackYears(100000, 15000, 5)\` → \`6\``, hi: `Function \`paybackYears\` likho. System \`price\`, har saal \`perYear\` bachat, bijli har saal \`p\` % mehngi: kitne saal mein vasool?

- \`paybackYears(100000, 20000, 0)\` → \`5\`
- \`paybackYears(100000, 15000, 5)\` → \`6\`` }, starter: `function paybackYears(price, perYear, p) {
  
}`, solution: `function paybackYears(price, perYear, p) {
  let y = 0;
  while (price > 0) {
    price -= perYear;
    perYear *= 1 + p / 100;
    y++;
  }
  return y;
}`, test: 'return jsx({"f":"paybackYears","args":["100000, 20000, 0","100000, 15000, 5"]},["5","6"]);' } },
    { exercise: { task: { en: `Write the function \`chargeTime\`. Electric car: battery kWh, from % to %, power kW; above 80 % only half the power. Minutes, rounded.

- \`chargeTime(50, 20, 80, 50)\` → \`36\`
- \`chargeTime(50, 60, 100, 25)\` → \`72\``, hi: `Function \`chargeTime\` likho. Electric car: battery kWh, % se %, power kW; 80 % ke upar aadhi power. Minutes, rounded.

- \`chargeTime(50, 20, 80, 50)\` → \`36\`
- \`chargeTime(50, 60, 100, 25)\` → \`72\`` }, starter: `function chargeTime(kwh, from, to, kw) {
  
}`, solution: `function chargeTime(kwh, from, to, kw) {
  const low = Math.max(0, Math.min(to, 80) - from);
  const high = Math.max(0, to - Math.max(from, 80));
  return Math.round(
    (((low / 100) * kwh) / kw + ((high / 100) * kwh) / (kw / 2)) * 60,
  );
}`, test: 'return jsx({"f":"chargeTime","args":["50, 20, 80, 50","50, 60, 100, 25"]},["36","72"]);' } },
    { exercise: { task: { en: `Write the function \`rangeLeft\`. Car: kWh left, use per 100 km, and the way: \`'ok'\`, \`'tight'\` (less than 20 km rest) or \`'charge first'\`.

- \`rangeLeft(30, 15, 150)\` → \`"ok"\`
- \`rangeLeft(30, 15, 190)\` → \`"tight"\``, hi: `Function \`rangeLeft\` likho. Car: bache kWh, per 100 km use, aur raasta: \`'ok'\`, \`'tight'\` (20 km se kam bacha) ya \`'charge first'\`.

- \`rangeLeft(30, 15, 150)\` → \`"ok"\`
- \`rangeLeft(30, 15, 190)\` → \`"tight"\`` }, starter: `function rangeLeft(kwh, use, km) {
  
}`, solution: `function rangeLeft(kwh, use, km) {
  const rest = (kwh / use) * 100 - km;
  return rest < 0 ? 'charge first' : rest < 20 ? 'tight' : 'ok';
}`, test: 'return jsx({"f":"rangeLeft","args":["30, 15, 150","30, 15, 190","10, 20, 90"]},["\\"ok\\"","\\"tight\\"","\\"charge first\\""]);' } },
    { exercise: { task: { en: `Write the function \`applianceCost\`. Watt, hours a day, price per unit: cost per month (30 days), two digits.

- \`applianceCost(1500, 1, 8)\` → \`360\`
- \`applianceCost(10, 24, 7.5)\` → \`54\``, hi: `Function \`applianceCost\` likho. Watt, roz ke ghante, price per unit: mahine (30 din) ka kharcha, do digits.

- \`applianceCost(1500, 1, 8)\` → \`360\`
- \`applianceCost(10, 24, 7.5)\` → \`54\`` }, starter: `function applianceCost(w, h, price) {
  
}`, solution: `function applianceCost(w, h, price) {
  return Math.round((w / 1000) * h * 30 * price * 100) / 100;
}`, test: 'return jsx({"f":"applianceCost","args":["1500, 1, 8","10, 24, 7.5"]},["360","54"]);' } },
    { exercise: { task: { en: `Write the function \`peakShave\`. Loads per hour: cut everything above \`max\` and put it into the hours with the least load (one unit at a time, the first of equals).

- \`peakShave([2, 9, 3, 5], 6)\` → \`[4, 6, 4, 5]\`
- \`peakShave([1, 1], 5)\` → \`[1, 1]\``, hi: `Function \`peakShave\` likho. Har ghante load: \`max\` se upar kaato aur sabse kam load wale ghanton mein (ek-ek unit, pehla) daalo.

- \`peakShave([2, 9, 3, 5], 6)\` → \`[4, 6, 4, 5]\`
- \`peakShave([1, 1], 5)\` → \`[1, 1]\`` }, starter: `function peakShave(l, max) {
  
}`, solution: `function peakShave(l, max) {
  const a = [...l];
  let over = 0;
  a.forEach((x, i) => {
    if (x > max) {
      over += x - max;
      a[i] = max;
    }
  });
  while (over-- > 0) a[a.indexOf(Math.min(...a))]++;
  return a;
}`, test: 'return jsx({"f":"peakShave","args":["[2, 9, 3, 5], 6","[1, 1], 5"]},["[4, 6, 4, 5]","[1, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`co2Saved\`. kWh of sun power × 0.7 kg CO₂; as text in kg, from 1000 on in tonnes with one digit.

- \`co2Saved(100)\` → \`"70 kg"\`
- \`co2Saved(5000)\` → \`"3.5 t"\``, hi: `Function \`co2Saved\` likho. Sun power kWh × 0.7 kg CO₂; text kg mein, 1000 se tonnes, ek digit.

- \`co2Saved(100)\` → \`"70 kg"\`
- \`co2Saved(5000)\` → \`"3.5 t"\`` }, starter: `function co2Saved(kwh) {
  
}`, solution: `function co2Saved(kwh) {
  const kg = kwh * 0.7;
  return kg >= 1000
    ? \`\${(kg / 1000).toFixed(1)} t\`
    : \`\${Math.round(kg)} kg\`;
}`, test: 'return jsx({"f":"co2Saved","args":["100","5000"]},["\\"70 kg\\"","\\"3.5 t\\""]);' } },
    { exercise: { task: { en: `Write the function \`meterJumps\`. Readings that are smaller than the one before (a changed meter) or bigger than \`max\` more: their indexes.

- \`meterJumps([100, 110, 5, 15, 900], 100)\` → \`[2, 4]\`
- \`meterJumps([1, 2], 5)\` → \`[]\``, hi: `Function \`meterJumps\` likho. Readings jo pichhli se chhoti (meter badla) ya \`max\` se zyada badhi: unke indexes.

- \`meterJumps([100, 110, 5, 15, 900], 100)\` → \`[2, 4]\`
- \`meterJumps([1, 2], 5)\` → \`[]\`` }, starter: `function meterJumps(r, max) {
  
}`, solution: `function meterJumps(r, max) {
  return r.flatMap((x, i) =>
    i && (x < r[i - 1] || x - r[i - 1] > max) ? [i] : [],
  );
}`, test: 'return jsx({"f":"meterJumps","args":["[100, 110, 5, 15, 900], 100","[1, 2], 5"]},["[2, 4]","[]"]);' } },
  ],
};
