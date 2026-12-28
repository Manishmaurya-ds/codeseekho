export default {
  id: 'js-in-stock',
  title: { en: 'Stock market and charts', hi: 'Stock market aur charts' },
  blocks: [
    { en: 'Here you only learn the calculating behind the charts. None of it is advice for investing.', hi: 'Yahan sirf charts ke peeche ka hisaab seekhte ho. Ye investment ki salah nahi hai.' },
    { exercise: { task: { en: `Write the function \`returnsOf\`. Daily change in percent between neighbours, two digits.

- \`returnsOf([100, 110, 99])\` → \`[10, -10]\`
- \`returnsOf([50])\` → \`[]\``, hi: `Function \`returnsOf\` likho. Padosiyon ke beech roz ka badlaav percent, do digits.

- \`returnsOf([100, 110, 99])\` → \`[10, -10]\`
- \`returnsOf([50])\` → \`[]\`` }, starter: `function returnsOf(p) {
  
}`, solution: `function returnsOf(p) {
  return p
    .slice(1)
    .map((x, i) => Math.round(((x - p[i]) / p[i]) * 10000) / 100);
}`, test: 'return jsx({"f":"returnsOf","args":["[100, 110, 99]","[50]"]},["[10, -10]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`candles\`. Prices \`[minute, price]\` → candles of \`size\` minutes: \`[start, open, high, low, close]\`.

- \`candles([[0, 10], [2, 14], [4, 9], [5, 11], [7, 12]], 5)\` → \`[[0, 10, 14, 9, 9], [5, 11, 12, 11, 12]]\`
- \`candles([[3, 5]], 1)\` → \`[[3, 5, 5, 5, 5]]\``, hi: `Function \`candles\` likho. Prices \`[minute, price]\` → \`size\` minutes ki candles: \`[start, open, high, low, close]\`.

- \`candles([[0, 10], [2, 14], [4, 9], [5, 11], [7, 12]], 5)\` → \`[[0, 10, 14, 9, 9], [5, 11, 12, 11, 12]]\`
- \`candles([[3, 5]], 1)\` → \`[[3, 5, 5, 5, 5]]\`` }, starter: `function candles(l, size) {
  
}`, solution: `function candles(l, size) {
  const m = new Map();
  for (const [t, p] of l) {
    const k = Math.floor(t / size) * size;
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(p);
  }
  return [...m].map(([k, p]) => [
    k,
    p[0],
    Math.max(...p),
    Math.min(...p),
    p.at(-1),
  ]);
}`, test: 'return jsx({"f":"candles","args":["[[0, 10], [2, 14], [4, 9], [5, 11], [7, 12]], 5","[[3, 5]], 1"]},["[[0, 10, 14, 9, 9], [5, 11, 12, 11, 12]]","[[3, 5, 5, 5, 5]]"]);' } },
    { exercise: { task: { en: `Write the function \`emaList\`. Exponential average: factor \`k = 2 / (n + 1)\`, first value as start, two digits.

- \`emaList([10, 20, 30], 3)\` → \`[10, 15, 22.5]\`
- \`emaList([5], 9)\` → \`[5]\``, hi: `Function \`emaList\` likho. Exponential average: factor \`k = 2 / (n + 1)\`, pehli value se, do digits.

- \`emaList([10, 20, 30], 3)\` → \`[10, 15, 22.5]\`
- \`emaList([5], 9)\` → \`[5]\`` }, starter: `function emaList(p, n) {
  
}`, solution: `function emaList(p, n) {
  const k = 2 / (n + 1);
  let e = p[0];
  return p.map((x) => {
    e = x * k + e * (1 - k);
    return Math.round(e * 100) / 100;
  });
}`, test: 'return jsx({"f":"emaList","args":["[10, 20, 30], 3","[5], 9"]},["[10, 15, 22.5]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`rsi\`. RSI of all changes: \`100 - 100 / (1 + average gain / average loss)\`, rounded; without losses 100.

- \`rsi([10, 12, 11, 13, 14])\` → \`83\`
- \`rsi([1, 2, 3])\` → \`100\``, hi: `Function \`rsi\` likho. Saare badlaav ka RSI: \`100 - 100 / (1 + average gain / average loss)\`, rounded; loss nahi toh 100.

- \`rsi([10, 12, 11, 13, 14])\` → \`83\`
- \`rsi([1, 2, 3])\` → \`100\`` }, starter: `function rsi(p) {
  
}`, solution: `function rsi(p) {
  let up = 0;
  let down = 0;
  p.slice(1).forEach((x, i) => {
    const d = x - p[i];
    if (d > 0) up += d;
    else down -= d;
  });
  return down === 0 ? 100 : Math.round(100 - 100 / (1 + up / down));
}`, test: 'return jsx({"f":"rsi","args":["[10, 12, 11, 13, 14]","[1, 2, 3]","[5, 4, 5, 4]"]},["83","100","33"]);' } },
    { exercise: { task: { en: `Write the function \`maxDrawdown\`. The biggest fall from a high in percent, one digit.

- \`maxDrawdown([100, 120, 90, 130, 104])\` → \`25\`
- \`maxDrawdown([1, 2, 3])\` → \`0\``, hi: `Function \`maxDrawdown\` likho. High se sabse badi giravat percent, ek digit.

- \`maxDrawdown([100, 120, 90, 130, 104])\` → \`25\`
- \`maxDrawdown([1, 2, 3])\` → \`0\`` }, starter: `function maxDrawdown(p) {
  
}`, solution: `function maxDrawdown(p) {
  let top = p[0];
  let worst = 0;
  for (const x of p) {
    top = Math.max(top, x);
    worst = Math.max(worst, (top - x) / top);
  }
  return Math.round(worst * 1000) / 10;
}`, test: 'return jsx({"f":"maxDrawdown","args":["[100, 120, 90, 130, 104]","[1, 2, 3]"]},["25","0"]);' } },
    { exercise: { task: { en: `Write the function \`portfolioValue\`. Buys and sells \`{ name, n, price }\` (sell: negative n) and prices now: \`{ value, profit }\`.

- \`portfolioValue([{ name: 'A', n: 10, price: 100 }, { name: 'A', n: -4, price: 120 }], { A: 110 })\` → \`{ value: 660, profit: 140 }\`
- \`portfolioValue([], {})\` → \`{ value: 0, profit: 0 }\``, hi: `Function \`portfolioValue\` likho. Kharid aur bikri \`{ name, n, price }\` (bikri: negative n) aur abhi ki prices: \`{ value, profit }\`.

- \`portfolioValue([{ name: 'A', n: 10, price: 100 }, { name: 'A', n: -4, price: 120 }], { A: 110 })\` → \`{ value: 660, profit: 140 }\`
- \`portfolioValue([], {})\` → \`{ value: 0, profit: 0 }\`` }, starter: `function portfolioValue(l, now) {
  
}`, solution: `function portfolioValue(l, now) {
  const value = l.reduce((s, t) => s + t.n * now[t.name], 0);
  return {
    value,
    profit: value - l.reduce((s, t) => s + t.n * t.price, 0),
  };
}`, test: `return jsx({"f":"portfolioValue","args":["[{ name: 'A', n: 10, price: 100 }, { name: 'A', n: -4, price: 120 }], { A: 110 }","[], {}"]},[["{ value: 660, profit: 140 }","{ profit: 140, value: 660 }"],["{ value: 0, profit: 0 }","{ profit: 0, value: 0 }"]]);` } },
    { exercise: { task: { en: `Write the function \`crossSignals\`. Where does the short row cross the long one? Index and \`'up'\` or \`'down'\`.

- \`crossSignals([1, 3, 5, 2], [2, 2, 3, 3])\` → \`[[1, "up"], [3, "down"]]\`
- \`crossSignals([1], [2])\` → \`[]\``, hi: `Function \`crossSignals\` likho. Chhoti row lambi ko kahan kaat-ti hai? Index aur \`'up'\` ya \`'down'\`.

- \`crossSignals([1, 3, 5, 2], [2, 2, 3, 3])\` → \`[[1, "up"], [3, "down"]]\`
- \`crossSignals([1], [2])\` → \`[]\`` }, starter: `function crossSignals(a, b) {
  
}`, solution: `function crossSignals(a, b) {
  return a.flatMap((x, i) => {
    if (!i) return [];
    const was = a[i - 1] > b[i - 1];
    const is = x > b[i];
    return was === is ? [] : [[i, is ? 'up' : 'down']];
  });
}`, test: 'return jsx({"f":"crossSignals","args":["[1, 3, 5, 2], [2, 2, 3, 3]","[1], [2]"]},["[[1, \\"up\\"], [3, \\"down\\"]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`orderBook\`. Buy orders \`[price, n]\` and sell orders: what is traded (highest buyer with the cheapest seller, at the seller's price)? List \`[price, n]\`.

- \`orderBook([[101, 5], [100, 3]], [[99, 2], [101, 4], [105, 1]])\` → \`[[99, 2], [101, 3]]\`
- \`orderBook([[90, 1]], [[95, 1]])\` → \`[]\``, hi: `Function \`orderBook\` likho. Buy orders \`[price, n]\` aur sell orders: kya trade hua (sabse oonchi buy, sabse sasti sell, seller ki price)? List \`[price, n]\`.

- \`orderBook([[101, 5], [100, 3]], [[99, 2], [101, 4], [105, 1]])\` → \`[[99, 2], [101, 3]]\`
- \`orderBook([[90, 1]], [[95, 1]])\` → \`[]\`` }, starter: `function orderBook(buy, sell) {
  
}`, solution: `function orderBook(buy, sell) {
  const b = buy.map((x) => [...x]).sort((x, y) => y[0] - x[0]);
  const s = sell.map((x) => [...x]).sort((x, y) => x[0] - y[0]);
  const out = [];
  while (b.length && s.length && b[0][0] >= s[0][0]) {
    const n = Math.min(b[0][1], s[0][1]);
    out.push([s[0][0], n]);
    b[0][1] -= n;
    s[0][1] -= n;
    if (!b[0][1]) b.shift();
    if (!s[0][1]) s.shift();
  }
  return out;
}`, test: 'return jsx({"f":"orderBook","args":["[[101, 5], [100, 3]], [[99, 2], [101, 4], [105, 1]]","[[90, 1]], [[95, 1]]"]},["[[99, 2], [101, 3]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`splitAdjust\`. Shares were split 1 : \`k\` at index \`i\`: divide all earlier prices by \`k\`, two digits.

- \`splitAdjust([100, 110, 11.5], 2, 10)\` → \`[10, 11, 11.5]\`
- \`splitAdjust([5], 0, 2)\` → \`[5]\``, hi: `Function \`splitAdjust\` likho. Index \`i\` par shares 1 : \`k\` split: pehle ki saari prices \`k\` se divide, do digits.

- \`splitAdjust([100, 110, 11.5], 2, 10)\` → \`[10, 11, 11.5]\`
- \`splitAdjust([5], 0, 2)\` → \`[5]\`` }, starter: `function splitAdjust(p, i, k) {
  
}`, solution: `function splitAdjust(p, i, k) {
  return p.map((x, j) => (j < i ? Math.round((x / k) * 100) / 100 : x));
}`, test: 'return jsx({"f":"splitAdjust","args":["[100, 110, 11.5], 2, 10","[5], 0, 2"]},["[10, 11, 11.5]","[5]"]);' } },
    { exercise: { task: { en: `Write the function \`sectorShare\`. Holdings \`{ name, sector, value }\`: percent per sector, biggest first, rounded.

- \`sectorShare([{ sector: 'IT', value: 50 }, { sector: 'Bank', value: 120 }, { sector: 'IT', value: 30 }])\` → \`[["Bank", 60], ["IT", 40]]\`
- \`sectorShare([])\` → \`[]\``, hi: `Function \`sectorShare\` likho. Holdings \`{ name, sector, value }\`: har sector percent, bada pehle, rounded.

- \`sectorShare([{ sector: 'IT', value: 50 }, { sector: 'Bank', value: 120 }, { sector: 'IT', value: 30 }])\` → \`[["Bank", 60], ["IT", 40]]\`
- \`sectorShare([])\` → \`[]\`` }, starter: `function sectorShare(l) {
  
}`, solution: `function sectorShare(l) {
  const all = l.reduce((s, h) => s + h.value, 0);
  const t = {};
  for (const h of l) t[h.sector] = (t[h.sector] ?? 0) + h.value;
  return Object.entries(t)
    .sort((a, b) => b[1] - a[1])
    .map(([s, v]) => [s, Math.round((v / all) * 100)]);
}`, test: `return jsx({"f":"sectorShare","args":["[{ sector: 'IT', value: 50 }, { sector: 'Bank', value: 120 }, { sector: 'IT', value: 30 }]","[]"]},["[[\\"Bank\\", 60], [\\"IT\\", 40]]","[]"]);` } },
  ],
};
