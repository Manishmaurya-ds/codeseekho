export default {
  id: 'js-pr-money',
  title: { en: 'Money and bills', hi: 'Paisa aur bills' },
  blocks: [
    { en: 'Careful with money: `0.1 + 0.2` is not exactly `0.3`. Calculate in paise (whole numbers) and turn it into rupees only for showing.', hi: 'Paise mein saavdhaan: `0.1 + 0.2` theek `0.3` nahi. Paise (poore numbers) mein calculate karo aur sirf dikhane ke liye rupees banao.' },
    { exercise: { task: { en: `Write the function \`withService\`. A bill plus 10 % service, rounded to whole rupees.

- \`withService(450)\` → \`495\`
- \`withService(99)\` → \`109\``, hi: `Function \`withService\` likho. Bill plus 10 % service, poore rupees mein.

- \`withService(450)\` → \`495\`
- \`withService(99)\` → \`109\`` }, starter: `function withService(bill) {
  
}`, solution: `function withService(bill) {
  return Math.round(bill * 1.1);
}`, test: 'return jsx({"f":"withService","args":["450","99","0"]},["495","109","0"]);' } },
    { exercise: { task: { en: `Write the function \`netFromGross\`. The price contains \`percent\` % tax. What is the price without tax (two digits)?

- \`netFromGross(118, 18)\` → \`100\`
- \`netFromGross(52.5, 5)\` → \`50\``, hi: `Function \`netFromGross\` likho. Price mein \`percent\` % tax shaamil. Bina tax price (do digits)?

- \`netFromGross(118, 18)\` → \`100\`
- \`netFromGross(52.5, 5)\` → \`50\`` }, starter: `function netFromGross(gross, percent) {
  
}`, solution: `function netFromGross(gross, percent) {
  return Math.round((gross / (1 + percent / 100)) * 100) / 100;
}`, test: 'return jsx({"f":"netFromGross","args":["118, 18","52.5, 5","100, 0"]},["100","50","100"]);' } },
    { exercise: { task: { en: `Write the function \`taxSplit\`. GST: divide the tax of a net price into CGST and SGST (half each) in paise; an odd paisa goes to CGST. \`[cgst, sgst]\`

- \`taxSplit(10000, 18)\` → \`[900, 900]\`
- \`taxSplit(105, 5)\` → \`[3, 2]\``, hi: `Function \`taxSplit\` likho. GST: net price ka tax CGST aur SGST mein aadha-aadha, paise mein; bacha paisa CGST ko. \`[cgst, sgst]\`

- \`taxSplit(10000, 18)\` → \`[900, 900]\`
- \`taxSplit(105, 5)\` → \`[3, 2]\`` }, starter: `function taxSplit(paise, percent) {
  
}`, solution: `function taxSplit(paise, percent) {
  const tax = Math.round((paise * percent) / 100);
  return [Math.ceil(tax / 2), Math.floor(tax / 2)];
}`, test: 'return jsx({"f":"taxSplit","args":["10000, 18","105, 5","333, 18"]},["[900, 900]","[3, 2]","[30, 30]"]);' } },
    { exercise: { task: { en: `Write the function \`discountPrice\`. Two discounts one after the other (first a %, then b % of the rest), rounded to two digits.

- \`discountPrice(1000, 20, 10)\` → \`720\`
- \`discountPrice(500, 50, 50)\` → \`125\``, hi: `Function \`discountPrice\` likho. Do discounts ek ke baad ek (pehle a %, phir bache ka b %), do digits.

- \`discountPrice(1000, 20, 10)\` → \`720\`
- \`discountPrice(500, 50, 50)\` → \`125\`` }, starter: `function discountPrice(price, a, b) {
  
}`, solution: `function discountPrice(price, a, b) {
  return Math.round(price * (1 - a / 100) * (1 - b / 100) * 100) / 100;
}`, test: 'return jsx({"f":"discountPrice","args":["1000, 20, 10","500, 50, 50","99, 0, 0"]},["720","125","99"]);' } },
    { exercise: { task: { en: `Write the function \`buyGetFree\`. "Buy \`x\`, get \`y\` free": how much do you pay for \`n\` pieces at \`price\`?

- \`buyGetFree(5, 100, 2, 1)\` → \`400\`
- \`buyGetFree(2, 100, 2, 1)\` → \`200\``, hi: `Function \`buyGetFree\` likho. "\`x\` kharido, \`y\` free": \`n\` pieces ka \`price\` par kitna?

- \`buyGetFree(5, 100, 2, 1)\` → \`400\`
- \`buyGetFree(2, 100, 2, 1)\` → \`200\`` }, starter: `function buyGetFree(n, price, x, y) {
  
}`, solution: `function buyGetFree(n, price, x, y) {
  const group = Math.floor(n / (x + y));
  return (group * x + Math.min(n % (x + y), x)) * price;
}`, test: 'return jsx({"f":"buyGetFree","args":["5, 100, 2, 1","2, 100, 2, 1","10, 10, 3, 1"]},["400","200","80"]);' } },
    { exercise: { task: { en: `Write the function \`cheapestThree\`. "The cheapest of three is free": sort the prices downwards, in each group of three the last one costs nothing.

- \`cheapestThree([100, 50, 80])\` → \`180\`
- \`cheapestThree([10, 20])\` → \`30\``, hi: `Function \`cheapestThree\` likho. "Teen mein sabse sasta free": prices ghatte sort, har teen ke group ka aakhri free.

- \`cheapestThree([100, 50, 80])\` → \`180\`
- \`cheapestThree([10, 20])\` → \`30\`` }, starter: `function cheapestThree(prices) {
  
}`, solution: `function cheapestThree(prices) {
  return prices
    .toSorted((a, b) => b - a)
    .reduce((s, p, i) => s + (i % 3 === 2 ? 0 : p), 0);
}`, test: 'return jsx({"f":"cheapestThree","args":["[100, 50, 80]","[10, 20]","[5, 5, 5, 9, 9, 9]"]},["180","30","28"]);' } },
    { exercise: { task: { en: `Write the function \`tierPrice\`. Price per piece: up to 9 pieces 100, up to 49 90, from 50 on 80. Total.

- \`tierPrice(5)\` → \`500\`
- \`tierPrice(10)\` → \`900\``, hi: `Function \`tierPrice\` likho. Har piece ki price: 9 tak 100, 49 tak 90, 50 se 80. Total.

- \`tierPrice(5)\` → \`500\`
- \`tierPrice(10)\` → \`900\`` }, starter: `function tierPrice(n) {
  
}`, solution: `function tierPrice(n) {
  return n * (n >= 50 ? 80 : n >= 10 ? 90 : 100);
}`, test: 'return jsx({"f":"tierPrice","args":["5","10","50"]},["500","900","4000"]);' } },
    { exercise: { task: { en: `Write the function \`slabTax\`. Income tax in slabs \`[[upTo, percent], …]\` (last \`Infinity\`): each part is taxed with its own rate.

- \`slabTax(750000, [[300000, 0], [700000, 5], [Infinity, 10]])\` → \`25000\`
- \`slabTax(200000, [[300000, 0], [Infinity, 5]])\` → \`0\``, hi: `Function \`slabTax\` likho. Slabs \`[[upTo, percent], …]\` (aakhri \`Infinity\`) wala income tax: har hisse ka apna rate.

- \`slabTax(750000, [[300000, 0], [700000, 5], [Infinity, 10]])\` → \`25000\`
- \`slabTax(200000, [[300000, 0], [Infinity, 5]])\` → \`0\`` }, starter: `function slabTax(income, slabs) {
  
}`, solution: `function slabTax(income, slabs) {
  let tax = 0;
  let from = 0;
  for (const [to, p] of slabs) {
    if (income > from) tax += ((Math.min(income, to) - from) * p) / 100;
    from = to;
  }
  return tax;
}`, test: 'return jsx({"f":"slabTax","args":["750000, [[300000, 0], [700000, 5], [Infinity, 10]]","200000, [[300000, 0], [Infinity, 5]]","500000, [[300000, 0], [Infinity, 5]]"]},["25000","0","10000"]);' } },
    { exercise: { task: { en: `Write the function \`paiseText\`. Paise as text: \`123456\` → \`₹1,234.56\`, always two digits.

- \`paiseText(123456)\` → \`"₹1,234.56"\`
- \`paiseText(5)\` → \`"₹0.05"\``, hi: `Function \`paiseText\` likho. Paise text mein: \`123456\` → \`₹1,234.56\`, hamesha do digits.

- \`paiseText(123456)\` → \`"₹1,234.56"\`
- \`paiseText(5)\` → \`"₹0.05"\`` }, starter: `function paiseText(paise) {
  
}`, solution: `function paiseText(paise) {
  return \`₹\${Math.floor(paise / 100).toLocaleString('en-IN')}.\${String(paise % 100).padStart(2, '0')}\`;
}`, test: 'return jsx({"f":"paiseText","args":["123456","5","10000000"]},["\\"₹1,234.56\\"","\\"₹0.05\\"","\\"₹1,00,000.00\\""]);' } },
    { exercise: { task: { en: `Write the function \`splitPaise\`. Divide a bill in paise among \`n\` friends so that nothing gets lost; the first ones pay one paisa more.

- \`splitPaise(1000, 3)\` → \`[334, 333, 333]\`
- \`splitPaise(10, 5)\` → \`[2, 2, 2, 2, 2]\``, hi: `Function \`splitPaise\` likho. Paise ka bill \`n\` doston mein, kuch na khoye; pehle wale ek paisa zyada.

- \`splitPaise(1000, 3)\` → \`[334, 333, 333]\`
- \`splitPaise(10, 5)\` → \`[2, 2, 2, 2, 2]\`` }, starter: `function splitPaise(paise, n) {
  
}`, solution: `function splitPaise(paise, n) {
  return Array.from({ length: n }, (_, i) =>
    Math.floor((paise + n - 1 - i) / n),
  );
}`, test: 'return jsx({"f":"splitPaise","args":["1000, 3","10, 5","2, 3"]},["[334, 333, 333]","[2, 2, 2, 2, 2]","[1, 1, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`whoOwes\`. Expenses \`{ name, paid }\`, everybody shares equally: how much must each still pay (+) or get (−)? Object.

- \`whoOwes([{ name: 'A', paid: 300 }, { name: 'B', paid: 0 }, { name: 'C', paid: 0 }])\` → \`{ A: -200, B: 100, C: 100 }\`
- \`whoOwes([{ name: 'X', paid: 50 }])\` → \`{ X: 0 }\``, hi: `Function \`whoOwes\` likho. Kharche \`{ name, paid }\`, sab barabar: kise kitna dena (+) ya milna (−)? Object.

- \`whoOwes([{ name: 'A', paid: 300 }, { name: 'B', paid: 0 }, { name: 'C', paid: 0 }])\` → \`{ A: -200, B: 100, C: 100 }\`
- \`whoOwes([{ name: 'X', paid: 50 }])\` → \`{ X: 0 }\`` }, starter: `function whoOwes(list) {
  
}`, solution: `function whoOwes(list) {
  const share = list.reduce((s, p) => s + p.paid, 0) / list.length;
  return Object.fromEntries(list.map((p) => [p.name, share - p.paid]));
}`, test: `return jsx({"f":"whoOwes","args":["[{ name: 'A', paid: 300 }, { name: 'B', paid: 0 }, { name: 'C', paid: 0 }]","[{ name: 'X', paid: 50 }]"]},["{ A: -200, B: 100, C: 100 }","{ X: 0 }"]);` } },
    { exercise: { task: { en: `Write the function \`notesFor\`. Pay an amount with as few notes as possible (500, 200, 100, 50, 20, 10): object only with those you need. What is left goes into \`rest\`, if it is not 0.

- \`notesFor(1280)\` → \`{ 10: 1, 20: 1, 50: 1, 200: 1, 500: 2 }\`
- \`notesFor(35)\` → \`{ 10: 1, 20: 1, rest: 5 }\``, hi: `Function \`notesFor\` likho. Amount kam se kam notes (500, 200, 100, 50, 20, 10) mein: object, sirf jo chahiye. Bacha hua \`rest\`, agar 0 nahi.

- \`notesFor(1280)\` → \`{ 10: 1, 20: 1, 50: 1, 200: 1, 500: 2 }\`
- \`notesFor(35)\` → \`{ 10: 1, 20: 1, rest: 5 }\`` }, starter: `function notesFor(amount) {
  
}`, solution: `function notesFor(amount) {
  const out = {};
  for (const n of [500, 200, 100, 50, 20, 10]) {
    const k = Math.floor(amount / n);
    if (k) out[n] = k;
    amount %= n;
  }
  if (amount) out.rest = amount;
  return out;
}`, test: 'return jsx({"f":"notesFor","args":["1280","35","500"]},[["{ 10: 1, 20: 1, 50: 1, 200: 1, 500: 2 }","{ 10: 1, 20: 1, 200: 1, 50: 1, 500: 2 }"],"{ 10: 1, 20: 1, rest: 5 }","{ 500: 1 }"]);' } },
    { exercise: { task: { en: `Write the function \`simpleSavings\`. Every month you save \`x\`; how many months until you have \`goal\`, if you already have \`start\`?

- \`simpleSavings(0, 500, 5000)\` → \`10\`
- \`simpleSavings(1000, 300, 2000)\` → \`4\``, hi: `Function \`simpleSavings\` likho. Har mahine \`x\` bachate ho; \`goal\` tak kitne mahine, \`start\` pehle se hai?

- \`simpleSavings(0, 500, 5000)\` → \`10\`
- \`simpleSavings(1000, 300, 2000)\` → \`4\`` }, starter: `function simpleSavings(start, x, goal) {
  
}`, solution: `function simpleSavings(start, x, goal) {
  return Math.max(0, Math.ceil((goal - start) / x));
}`, test: 'return jsx({"f":"simpleSavings","args":["0, 500, 5000","1000, 300, 2000","900, 50, 800"]},["10","4","0"]);' } },
    { exercise: { task: { en: `Write the function \`compound\`. Money with interest each year: \`amount * (1 + p / 100) ** years\`, two digits.

- \`compound(1000, 10, 2)\` → \`1210\`
- \`compound(5000, 7, 10)\` → \`9835.76\``, hi: `Function \`compound\` likho. Har saal byaaj: \`amount * (1 + p / 100) ** years\`, do digits.

- \`compound(1000, 10, 2)\` → \`1210\`
- \`compound(5000, 7, 10)\` → \`9835.76\`` }, starter: `function compound(amount, p, years) {
  
}`, solution: `function compound(amount, p, years) {
  return Math.round(amount * (1 + p / 100) ** years * 100) / 100;
}`, test: 'return jsx({"f":"compound","args":["1000, 10, 2","5000, 7, 10","100, 0, 5"]},["1210","9835.76","100"]);' } },
    { exercise: { task: { en: `Write the function \`sipValue\`. A monthly saving plan: at the beginning of each month you pay in \`x\`, at the end of the month there is interest of \`yearly / 12\` percent. Value after \`months\`, rounded to rupees.

- \`sipValue(1000, 12, 12)\` → \`12809\`
- \`sipValue(500, 0, 10)\` → \`5000\``, hi: `Function \`sipValue\` likho. Monthly saving plan: mahine ke shuru mein \`x\`, mahine ke ant mein \`yearly / 12\` percent byaaj. \`months\` baad value, rupees mein.

- \`sipValue(1000, 12, 12)\` → \`12809\`
- \`sipValue(500, 0, 10)\` → \`5000\`` }, starter: `function sipValue(x, yearly, months) {
  
}`, solution: `function sipValue(x, yearly, months) {
  let v = 0;
  for (let i = 0; i < months; i++) v = (v + x) * (1 + yearly / 1200);
  return Math.round(v);
}`, test: 'return jsx({"f":"sipValue","args":["1000, 12, 12","500, 0, 10"]},["12809","5000"]);' } },
    { exercise: { task: { en: `Write the function \`loanMonths\`. A loan: each month interest of \`percent\` % is added, then you pay \`rate\`. How many months until it is paid? Never: −1.

- \`loanMonths(1000, 1, 200)\` → \`6\`
- \`loanMonths(1000, 2, 20)\` → \`-1\``, hi: `Function \`loanMonths\` likho. Loan: har mahine \`percent\` % byaaj judta hai, phir \`rate\` dete ho. Kitne mahine? Kabhi nahi: −1.

- \`loanMonths(1000, 1, 200)\` → \`6\`
- \`loanMonths(1000, 2, 20)\` → \`-1\`` }, starter: `function loanMonths(loan, percent, rate) {
  
}`, solution: `function loanMonths(loan, percent, rate) {
  if (loan * (percent / 100) >= rate) return -1;
  let n = 0;
  while (loan > 0.005) {
    loan = loan * (1 + percent / 100) - rate;
    n++;
  }
  return n;
}`, test: 'return jsx({"f":"loanMonths","args":["1000, 1, 200","1000, 2, 20","500, 0, 100"]},["6","-1","5"]);' } },
    { exercise: { task: { en: `Write the function \`currencyVia\`. Rates to one euro: \`{ INR: 90, USD: 1.1 }\` (EUR itself is 1). Change an amount from one currency to the other, two digits.

- \`currencyVia(900, 'INR', 'USD', { INR: 90, USD: 1.1 })\` → \`11\`
- \`currencyVia(10, 'EUR', 'INR', { INR: 90 })\` → \`900\``, hi: `Function \`currencyVia\` likho. Ek euro ke rates: \`{ INR: 90, USD: 1.1 }\` (EUR khud 1). Amount ek currency se doosri, do digits.

- \`currencyVia(900, 'INR', 'USD', { INR: 90, USD: 1.1 })\` → \`11\`
- \`currencyVia(10, 'EUR', 'INR', { INR: 90 })\` → \`900\`` }, starter: `function currencyVia(amount, from, to, rates) {
  
}`, solution: `function currencyVia(amount, from, to, rates) {
  const r = { EUR: 1, ...rates };
  return Math.round((amount / r[from]) * r[to] * 100) / 100;
}`, test: `return jsx({"f":"currencyVia","args":["900, 'INR', 'USD', { INR: 90, USD: 1.1 }","10, 'EUR', 'INR', { INR: 90 }"]},["11","900"]);` } },
    { exercise: { task: { en: `Write the function \`invoiceNumber\`. Invoice numbers \`INV-2026-0007\`: give the next one; in a new \`year\` it starts with 0001.

- \`invoiceNumber('INV-2026-0007', 2026)\` → \`"INV-2026-0008"\`
- \`invoiceNumber('INV-2025-0412', 2026)\` → \`"INV-2026-0001"\``, hi: `Function \`invoiceNumber\` likho. Invoice numbers \`INV-2026-0007\`: agla do; naye \`year\` mein 0001 se.

- \`invoiceNumber('INV-2026-0007', 2026)\` → \`"INV-2026-0008"\`
- \`invoiceNumber('INV-2025-0412', 2026)\` → \`"INV-2026-0001"\`` }, starter: `function invoiceNumber(last, year) {
  
}`, solution: `function invoiceNumber(last, year) {
  const [, y, n] = last.split('-');
  return \`INV-\${year}-\${String(Number(y) === year ? Number(n) + 1 : 1).padStart(4, '0')}\`;
}`, test: `return jsx({"f":"invoiceNumber","args":["'INV-2026-0007', 2026","'INV-2025-0412', 2026","'INV-2026-0999', 2026"]},["\\"INV-2026-0008\\"","\\"INV-2026-0001\\"","\\"INV-2026-1000\\""]);` } },
    { exercise: { task: { en: `Write the function \`budgetCheck\`. Budget and expenses by category: which categories were exceeded and by how much?

- \`budgetCheck({ food: 100, fun: 50 }, { food: 120, fun: 50 })\` → \`{ food: 20 }\`
- \`budgetCheck({ food: 100 }, { food: 20, gifts: 30 })\` → \`{ gifts: 30 }\``, hi: `Function \`budgetCheck\` likho. Category ke hisaab se budget aur kharche: kaunsi category kitna zyada?

- \`budgetCheck({ food: 100, fun: 50 }, { food: 120, fun: 50 })\` → \`{ food: 20 }\`
- \`budgetCheck({ food: 100 }, { food: 20, gifts: 30 })\` → \`{ gifts: 30 }\`` }, starter: `function budgetCheck(budget, spent) {
  
}`, solution: `function budgetCheck(budget, spent) {
  return Object.fromEntries(
    Object.entries(spent)
      .filter(([k, v]) => v > (budget[k] ?? 0))
      .map(([k, v]) => [k, v - (budget[k] ?? 0)]),
  );
}`, test: 'return jsx({"f":"budgetCheck","args":["{ food: 100, fun: 50 }, { food: 120, fun: 50 }","{ food: 100 }, { food: 20, gifts: 30 }"]},["{ food: 20 }","{ gifts: 30 }"]);' } },
    { exercise: { task: { en: `Write the function \`settleDebts\`. Balances (positive: gets money, sum 0). Who pays whom? Always let the first who owes pay the first who gets: list of \`'A->B:50'\`.

- \`settleDebts({ A: -50, B: 30, C: 20 })\` → \`["A->B:30", "A->C:20"]\`
- \`settleDebts({ A: 0 })\` → \`[]\``, hi: `Function \`settleDebts\` likho. Balances (positive: paisa milega, jod 0). Kaun kise de? Hamesha pehla dene wala pehle lene wale ko: \`'A->B:50'\` ki list.

- \`settleDebts({ A: -50, B: 30, C: 20 })\` → \`["A->B:30", "A->C:20"]\`
- \`settleDebts({ A: 0 })\` → \`[]\`` }, starter: `function settleDebts(balance) {
  
}`, solution: `function settleDebts(balance) {
  const b = { ...balance };
  const out = [];
  for (;;) {
    const from = Object.keys(b).find((k) => b[k] < 0);
    const to = Object.keys(b).find((k) => b[k] > 0);
    if (!from) return out;
    const x = Math.min(-b[from], b[to]);
    b[from] += x;
    b[to] -= x;
    out.push(\`\${from}->\${to}:\${x}\`);
  }
}`, test: 'return jsx({"f":"settleDebts","args":["{ A: -50, B: 30, C: 20 }","{ A: 0 }","{ A: -10, B: -20, C: 30 }"]},["[\\"A->B:30\\", \\"A->C:20\\"]","[]","[\\"A->C:10\\", \\"B->C:20\\"]"]);' } },
  ],
};
