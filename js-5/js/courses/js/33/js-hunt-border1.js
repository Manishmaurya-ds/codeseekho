export default {
  id: 'js-hunt-border1',
  title: { en: 'Bug hunt: mistakes at the border (1)', hi: 'Bug hunt: Kinare ki galtiyan (1)' },
  blocks: [
    { en: 'Does "from 18 on" include 18? `<` or `<=`: one sign, and exactly one value is wrong. Nobody notices it until a customer who is exactly 18 calls. **Test the border itself, one below and one above.**', hi: '"18 se" mein 18 shaamil hai? `<` ya `<=`: ek sign, aur bas ek value galat. Kisi ko pata nahi chalta jab tak theek 18 saal ka customer phone na kare. **Kinara khud, ek neeche, ek upar test karo.**' },
    { exercise: { task: { en: `**Bug report.** \`signsDiffer\`: It says whether one number is negative and the other one positive.

\`signsDiffer(0, -3)\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`signsDiffer\`: Kya ek negative aur doosra positive hai?

\`signsDiffer(0, -3)\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function signsDiffer(a, b) {
  return a * b <= 0;
}`, solution: `function signsDiffer(a, b) {
  return a * b < 0;
}`, test: 'return jsx({"f":"signsDiffer","args":["-1, 5","2, 3","-4, -9","0, -3"]},["true","false","false","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isPast\`: Is the date before \`today\`?

\`isPast('2026-01-02', '2026-01-02')\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isPast\`: Kya date \`today\` se pehle hai?

\`isPast('2026-01-02', '2026-01-02')\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isPast(date, today) {
  return date <= today;
}`, solution: `function isPast(date, today) {
  return date < today;
}`, test: `return jsx({"f":"isPast","args":["'2026-01-01', '2026-01-02'","'2026-01-02', '2026-01-02'"]},["true","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`ticketPrice\`: Children under 12 pay 50, all others 120.

\`ticketPrice(12)\` gives \`50\`. It should give \`120\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`ticketPrice\`: 12 se chhote bachche 50 dete hain, baaki 120.

\`ticketPrice(12)\` \`50\` deta hai. Hona chahiye \`120\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function ticketPrice(age) {
  return age <= 12 ? 50 : 120;
}`, solution: `function ticketPrice(age) {
  return age < 12 ? 50 : 120;
}`, test: 'return jsx({"f":"ticketPrice","args":["8","12","45"]},["50","120","120"]);' } },
    { exercise: { task: { en: `**Bug report.** \`signOf\`: It gives 1 for positive numbers, -1 for negative ones and 0 for zero.

\`signOf(0)\` gives \`-1\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`signOf\`: Positive ke liye 1, negative ke liye -1, zero ke liye 0.

\`signOf(0)\` \`-1\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function signOf(n) {
  return n > 0 ? 1 : n <= 0 ? -1 : 0;
}`, solution: `function signOf(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}`, test: 'return jsx({"f":"signOf","args":["12","-7","0"]},["1","-1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`clash\`: Do two appointments \`['10:00', '11:00']\` overlap? Touching is allowed.

\`clash(['10:00', '11:00'], ['11:00', '12:00'])\` gives \`true\`. It should give \`false\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`clash\`: Kya do appointments \`['10:00', '11:00']\` takraate hain? Chhoona theek.

\`clash(['10:00', '11:00'], ['11:00', '12:00'])\` \`true\` deta hai. Hona chahiye \`false\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function clash([a, b], [c, d]) {
  return a < d && c <= b;
}`, solution: `function clash([a, b], [c, d]) {
  return a < d && c < b;
}`, test: `return jsx({"f":"clash","args":["['10:00', '11:00'], ['10:30', '12:00']","['10:00', '11:00'], ['11:00', '12:00']","['09:00', '18:00'], ['10:00', '11:00']"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`isExpired\`: A token has \`exp\` in **seconds** since 1970; \`now\` is \`Date.now()\` in milliseconds. Is it over?

\`isExpired({ exp: 1000 }, 1000000)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isExpired\`: Token mein \`exp\` 1970 se **seconds** mein; \`now\` \`Date.now()\` milliseconds. Khatam?

\`isExpired({ exp: 1000 }, 1000000)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isExpired(token, now) {
  return token.exp * 1000 < now;
}`, solution: `function isExpired(token, now) {
  return token.exp * 1000 <= now;
}`, test: 'return jsx({"f":"isExpired","args":["{ exp: 1000 }, 999999","{ exp: 1000 }, 1000000","{ exp: 2000000000 }, 1700000000000"]},["false","true","false"]);' } },
    { exercise: { task: { en: `**Bug report.** \`isFull\`: It says whether the bus is full: at least as many passengers as seats.

\`isFull(40, 40)\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`isFull\`: Kya bus full hai: seats jitne ya zyada passengers?

\`isFull(40, 40)\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function isFull(passengers, seats) {
  return passengers > seats;
}`, solution: `function isFull(passengers, seats) {
  return passengers >= seats;
}`, test: 'return jsx({"f":"isFull","args":["40, 40","39, 40","45, 40"]},["true","false","true"]);' } },
    { exercise: { task: { en: `**Bug report.** \`countPositive\`: How many numbers are above 0?

\`countPositive([0, 0])\` gives \`2\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`countPositive\`: Kitne numbers 0 se upar?

\`countPositive([0, 0])\` \`2\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function countPositive(list) {
  return list.filter((n) => n >= 0).length;
}`, solution: `function countPositive(list) {
  return list.filter((n) => n > 0).length;
}`, test: 'return jsx({"f":"countPositive","args":["[1, -2, 3]","[]","[0, 0]"]},["2","0","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`refundPercent\`: A ticket is given back \`h\` hours before departure: from 48 h 100 %, from 12 h 50 %, from 4 h 25 %, otherwise 0.

\`refundPercent(12)\` gives \`25\`. It should give \`50\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`refundPercent\`: Ticket departure se \`h\` ghante pehle wapas: 48 h se 100 %, 12 h se 50 %, 4 h se 25 %, warna 0.

\`refundPercent(12)\` \`25\` deta hai. Hona chahiye \`50\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function refundPercent(h) {
  return h >= 48 ? 100 : h > 12 ? 50 : h >= 4 ? 25 : 0;
}`, solution: `function refundPercent(h) {
  return h >= 48 ? 100 : h >= 12 ? 50 : h >= 4 ? 25 : 0;
}`, test: 'return jsx({"f":"refundPercent","args":["50","12","5","1"]},["100","50","25","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`signalBars\`: dBm: from −70 on 4 bars, −85 3, −100 2, −110 1, otherwise 0.

\`signalBars(-110)\` gives \`0\`. It should give \`1\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`signalBars\`: dBm: −70 se 4 bars, −85 3, −100 2, −110 1, warna 0.

\`signalBars(-110)\` \`0\` deta hai. Hona chahiye \`1\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function signalBars(dbm) {
  return [-110, -100, -85, -70].filter((x) => dbm > x).length;
}`, solution: `function signalBars(dbm) {
  return [-110, -100, -85, -70].filter((x) => dbm >= x).length;
}`, test: 'return jsx({"f":"signalBars","args":["-60","-90","-120","-110"]},["4","2","0","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`shorten\`: Texts longer than \`max\` signs are cut and get \`'…'\` at the end; the result has at most \`max\` signs.

\`shorten('abcdef', 6)\` gives \`"abcde…"\`. It should give \`"abcdef"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`shorten\`: \`max\` signs se lambe text kaato, ant mein \`'…'\`; result zyada se zyada \`max\` signs.

\`shorten('abcdef', 6)\` \`"abcde…"\` deta hai. Hona chahiye \`"abcdef"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function shorten(text, max) {
  return text.length >= max ? text.slice(0, max - 1) + '…' : text;
}`, solution: `function shorten(text, max) {
  return text.length > max ? text.slice(0, max - 1) + '…' : text;
}`, test: `return jsx({"f":"shorten","args":["'Hello World', 8","'Hi', 8","'abcdef', 6"]},["\\"Hello W…\\"","\\"Hi\\"","\\"abcdef\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`roomFree\`: Is a room free from \`from\` to \`to\` (ISO)? Bookings \`[from, to]\`; the day of departure is free again.

\`roomFree([['2026-01-05', '2026-01-08']], '2026-01-08', '2026-01-10')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`roomFree\`: Room \`from\` se \`to\` (ISO) khaali? Bookings \`[from, to]\`; departure ka din phir khaali.

\`roomFree([['2026-01-05', '2026-01-08']], '2026-01-08', '2026-01-10')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function roomFree(bookings, from, to) {
  return bookings.every(([a, b]) => to <= a || from > b);
}`, solution: `function roomFree(bookings, from, to) {
  return bookings.every(([a, b]) => to <= a || from >= b);
}`, test: `return jsx({"f":"roomFree","args":["[['2026-01-05', '2026-01-08']], '2026-01-08', '2026-01-10'","[['2026-01-05', '2026-01-08']], '2026-01-07', '2026-01-09'","[], '2026-01-01', '2026-01-02'"]},["true","false","true"]);` } },
    { exercise: { task: { en: `**Bug report.** \`passList\`: Names of all who have at least 35 in **every** subject \`{ name, marks: [...] }\`.

\`passList([{ name: 'A', marks: [40, 35] }, { name: 'B', marks: [90, 20] }])\` gives \`[]\`. It should give \`["A"]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`passList\`: Un sab ke naam jinke **har** subject mein kam se kam 35 \`{ name, marks: [...] }\`.

\`passList([{ name: 'A', marks: [40, 35] }, { name: 'B', marks: [90, 20] }])\` \`[]\` deta hai. Hona chahiye \`["A"]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function passList(l) {
  return l.filter((s) => s.marks.every((m) => m > 35)).map((s) => s.name);
}`, solution: `function passList(l) {
  return l.filter((s) => s.marks.every((m) => m >= 35)).map((s) => s.name);
}`, test: `return jsx({"f":"passList","args":["[{ name: 'A', marks: [40, 35] }, { name: 'B', marks: [90, 20] }]","[]"]},["[\\"A\\"]","[]"]);` } },
    { exercise: { task: { en: `**Bug report.** \`fromPy15\`: \`max(words, key=len)\` (the first of the longest)

\`fromPy15(['a', 'ccc', 'bbb'])\` gives \`"bbb"\`. It should give \`"ccc"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`fromPy15\`: \`max(words, key=len)\` (sabse lambon mein pehla)

\`fromPy15(['a', 'ccc', 'bbb'])\` \`"bbb"\` deta hai. Hona chahiye \`"ccc"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function fromPy15(words) {
  return words.reduce((best, w) => (w.length >= best.length ? w : best));
}`, solution: `function fromPy15(words) {
  return words.reduce((best, w) => (w.length > best.length ? w : best));
}`, test: `return jsx({"f":"fromPy15","args":["['a', 'ccc', 'bbb']","['x']"]},["\\"ccc\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`ludoSteps\`: A token needs a 6 to come out (it is then at 0), afterwards it runs. Position after these dice, −1 = still inside.

\`ludoSteps([3, 6, 4, 2])\` gives \`-1\`. It should give \`6\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`ludoSteps\`: Token nikalne ko 6 chahiye (phir 0 par), uske baad chalta hai. In dice ke baad position, −1 = abhi andar.

\`ludoSteps([3, 6, 4, 2])\` \`-1\` deta hai. Hona chahiye \`6\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function ludoSteps(dice) {
  return dice.reduce((p, d) => (p <= 0 ? (d === 6 ? 0 : -1) : p + d), -1);
}`, solution: `function ludoSteps(dice) {
  return dice.reduce((p, d) => (p < 0 ? (d === 6 ? 0 : -1) : p + d), -1);
}`, test: 'return jsx({"f":"ludoSteps","args":["[3, 6, 4, 2]","[1, 2]","[6]"]},["6","-1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`josephus\`: \`n\` people in a circle, every \`k\`-th leaves. Which number (from 1) is left at the end?

\`josephus(7, 3)\` gives \`1\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`josephus\`: \`n\` log circle mein, har \`k\`-va jaata hai. Ant mein kaunsa number (1 se)?

\`josephus(7, 3)\` \`1\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function josephus(n, k) {
  let r = 0;
  for (let i = 2; i < n; i++) r = (r + k) % i;
  return r + 1;
}`, solution: `function josephus(n, k) {
  let r = 0;
  for (let i = 2; i <= n; i++) r = (r + k) % i;
  return r + 1;
}`, test: 'return jsx({"f":"josephus","args":["7, 3","5, 2","1, 5"]},["4","3","1"]);' } },
    { exercise: { task: { en: `**Bug report.** \`sumTo\`: It adds all whole numbers from 1 to \`n\` in a loop.

\`sumTo(5)\` gives \`10\`. It should give \`15\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`sumTo\`: 1 se \`n\` tak saare poore numbers loop se jode.

\`sumTo(5)\` \`10\` deta hai. Hona chahiye \`15\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function sumTo(n) {
  let sum = 0;
  let i = 1;
  while (i < n) {
    sum += i;
    i++;
  }
  return sum;
}`, solution: `function sumTo(n) {
  let sum = 0;
  let i = 1;
  while (i <= n) {
    sum += i;
    i++;
  }
  return sum;
}`, test: 'return jsx({"f":"sumTo","args":["5","100","1","0"]},["15","5050","1","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`factorial\`: 5! = 5 × 4 × 3 × 2 × 1. And 0! is 1.

\`factorial(5)\` gives \`24\`. It should give \`120\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`factorial\`: 5! = 5 × 4 × 3 × 2 × 1. Aur 0! 1 hai.

\`factorial(5)\` \`24\` deta hai. Hona chahiye \`120\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function factorial(n) {
  let result = 1;
  for (let i = 2; i < n; i++) {
    result *= i;
  }
  return result;
}`, solution: `function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}`, test: 'return jsx({"f":"factorial","args":["5","1","0","10"]},["120","1","1","3628800"]);' } },
    { exercise: { task: { en: `**Bug report.** \`openNow\`: Opening hours \`{ 1: ['09:00', '17:00'] … }\` (1 = Monday). Is it open on \`weekday\` at \`time\`?

\`openNow({ 1: ['09:00', '17:00'] }, 1, '09:00')\` gives \`false\`. It should give \`true\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`openNow\`: Khulne ka samay \`{ 1: ['09:00', '17:00'] … }\` (1 = Monday). \`weekday\` ko \`time\` par khula hai?

\`openNow({ 1: ['09:00', '17:00'] }, 1, '09:00')\` \`false\` deta hai. Hona chahiye \`true\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function openNow(hours, weekday, time) {
  const h = hours[weekday];
  return !!h && time > h[0] && time < h[1];
}`, solution: `function openNow(hours, weekday, time) {
  const h = hours[weekday];
  return !!h && time >= h[0] && time < h[1];
}`, test: `return jsx({"f":"openNow","args":["{ 1: ['09:00', '17:00'] }, 1, '09:00'","{ 1: ['09:00', '17:00'] }, 1, '17:00'","{}, 0, '10:00'"]},["true","false","false"]);` } },
    { exercise: { task: { en: `**Bug report.** \`numberLine\`: It gives \`'1-2-3-4'\` for 4.

\`numberLine(4)\` gives \`"1-2-3"\`. It should give \`"1-2-3-4"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`numberLine\`: 4 ke liye \`'1-2-3-4'\` de.

\`numberLine(4)\` \`"1-2-3"\` deta hai. Hona chahiye \`"1-2-3-4"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function numberLine(n) {
  let text = '1';
  for (let i = 2; i < n; i++) {
    text += \`-\${i}\`;
  }
  return text;
}`, solution: `function numberLine(n) {
  let text = '1';
  for (let i = 2; i <= n; i++) {
    text += \`-\${i}\`;
  }
  return text;
}`, test: 'return jsx({"f":"numberLine","args":["4","1","6"]},["\\"1-2-3-4\\"","\\"1\\"","\\"1-2-3-4-5-6\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`shiftOp\`: My operation \`mine\` was made without knowing \`theirs\`, which came first at the server. Only insertions (\`{ at, ins }\`): if theirs stands before mine or at the same place, mine moves by the length of theirs.

\`shiftOp({ at: 3, ins: 'A' }, { at: 3, ins: 'B' })\` gives \`{ at: 3, ins: "A" }\`. It should give \`{ at: 4, ins: "A" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`shiftOp\`: Mera operation \`mine\` \`theirs\` jaane bina bana, jo server par pehle aaya. Sirf insertions (\`{ at, ins }\`): unka mere se pehle ya same jagah ho toh mera unki length se khiske.

\`shiftOp({ at: 3, ins: 'A' }, { at: 3, ins: 'B' })\` \`{ at: 3, ins: "A" }\` deta hai. Hona chahiye \`{ at: 4, ins: "A" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function shiftOp(mine, theirs) {
  return theirs.at < mine.at
    ? { ...mine, at: mine.at + theirs.ins.length }
    : mine;
}`, solution: `function shiftOp(mine, theirs) {
  return theirs.at <= mine.at
    ? { ...mine, at: mine.at + theirs.ins.length }
    : mine;
}`, test: `return jsx({"f":"shiftOp","args":["{ at: 5, ins: 'A' }, { at: 2, ins: 'xyz' }","{ at: 2, ins: 'A' }, { at: 5, ins: 'xyz' }","{ at: 3, ins: 'A' }, { at: 3, ins: 'B' }"]},["{ at: 8, ins: \\"A\\" }","{ at: 2, ins: \\"A\\" }","{ at: 4, ins: \\"A\\" }"]);` } },
    { exercise: { task: { en: `**Bug report.** \`driverPay\`: Trips \`{ price, tip }\`: the company keeps 20 % of the price; bonus 200 from 10 trips on.

\`driverPay(Array(10).fill({ price: 100, tip: 0 }))\` gives \`800\`. It should give \`1000\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`driverPay\`: Trips \`{ price, tip }\`: company price ka 20 % rakhti; 10 trips se bonus 200.

\`driverPay(Array(10).fill({ price: 100, tip: 0 }))\` \`800\` deta hai. Hona chahiye \`1000\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function driverPay(l) {
  return (
    l.reduce((s, t) => s + t.price * 0.8 + t.tip, 0) +
    (l.length > 10 ? 200 : 0)
  );
}`, solution: `function driverPay(l) {
  return (
    l.reduce((s, t) => s + t.price * 0.8 + t.tip, 0) +
    (l.length >= 10 ? 200 : 0)
  );
}`, test: 'return jsx({"f":"driverPay","args":["[{ price: 100, tip: 10 }]","Array(10).fill({ price: 100, tip: 0 })"]},["90","1000"]);' } },
    { exercise: { task: { en: `**Bug report.** \`everySecond\`: It gives the letters at the positions 0, 2, 4 …

\`everySecond('abcdef')\` gives \`"aceundefined"\`. It should give \`"ace"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`everySecond\`: Position 0, 2, 4 … ke akshar de.

\`everySecond('abcdef')\` \`"aceundefined"\` deta hai. Hona chahiye \`"ace"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function everySecond(text) {
  let result = '';
  for (let i = 0; i <= text.length; i += 2) result += text[i];
  return result;
}`, solution: `function everySecond(text) {
  let result = '';
  for (let i = 0; i < text.length; i += 2) result += text[i];
  return result;
}`, test: `return jsx({"f":"everySecond","args":["'abcdef'","'x'","'hello'"]},["\\"ace\\"","\\"x\\"","\\"hlo\\""]);` } },
    { exercise: { task: { en: `**Bug report.** \`insideCircle\`: How many points lie in the circle (edge included)?

\`insideCircle([[0, 0], [3, 4], [6, 0]], [0, 0], 5)\` gives \`1\`. It should give \`2\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`insideCircle\`: Circle mein kitne points (kinara bhi)?

\`insideCircle([[0, 0], [3, 4], [6, 0]], [0, 0], 5)\` \`1\` deta hai. Hona chahiye \`2\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function insideCircle(points, [cx, cy], r) {
  return points.filter(([x, y]) => (x - cx) ** 2 + (y - cy) ** 2 < r * r)
    .length;
}`, solution: `function insideCircle(points, [cx, cy], r) {
  return points.filter(([x, y]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r)
    .length;
}`, test: 'return jsx({"f":"insideCircle","args":["[[0, 0], [3, 4], [6, 0]], [0, 0], 5","[], [0, 0], 1"]},["2","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`ordinal\`: 1 becomes \`'1st'\`, 2 \`'2nd'\`, 3 \`'3rd'\`, 4 \`'4th'\`, 11 \`'11th'\`, 21 \`'21st'\`.

\`ordinal(111)\` gives \`"111st"\`. It should give \`"111th"\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`ordinal\`: 1 se \`'1st'\`, 2 \`'2nd'\`, 3 \`'3rd'\`, 4 \`'4th'\`, 11 \`'11th'\`, 21 \`'21st'\`.

\`ordinal(111)\` \`"111st"\` deta hai. Hona chahiye \`"111th"\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function ordinal(n) {
  const rest = n % 100;
  if (rest > 11 && rest <= 13) return \`\${n}th\`;
  return n + (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th');
}`, solution: `function ordinal(n) {
  const rest = n % 100;
  if (rest >= 11 && rest <= 13) return \`\${n}th\`;
  return n + (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th');
}`, test: 'return jsx({"f":"ordinal","args":["1","2","13","23","111"]},["\\"1st\\"","\\"2nd\\"","\\"13th\\"","\\"23rd\\"","\\"111th\\""]);' } },
    { exercise: { task: { en: `**Bug report.** \`paybackYears\`: A system costs \`price\`, saves \`perYear\`, and electricity gets \`p\` % more expensive each year: after how many years is it paid?

\`paybackYears(100000, 20000, 0)\` gives \`6\`. It should give \`5\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`paybackYears\`: System \`price\`, har saal \`perYear\` bachat, bijli har saal \`p\` % mehngi: kitne saal mein vasool?

\`paybackYears(100000, 20000, 0)\` \`6\` deta hai. Hona chahiye \`5\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function paybackYears(price, perYear, p) {
  let y = 0;
  while (price >= 0) {
    price -= perYear;
    perYear *= 1 + p / 100;
    y++;
  }
  return y;
}`, solution: `function paybackYears(price, perYear, p) {
  let y = 0;
  while (price > 0) {
    price -= perYear;
    perYear *= 1 + p / 100;
    y++;
  }
  return y;
}`, test: 'return jsx({"f":"paybackYears","args":["100000, 20000, 0","100000, 15000, 5"]},["5","6"]);' } },
    { exercise: { task: { en: `**Bug report.** \`signsCount\`: How many are negative, zero, positive? \`[n, z, p]\`

\`signsCount([-1, 0, 5, 7])\` gives \`[2, 1, 2]\`. It should give \`[1, 1, 2]\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`signsCount\`: Kitne negative, zero, positive? \`[n, z, p]\`

\`signsCount([-1, 0, 5, 7])\` \`[2, 1, 2]\` deta hai. Hona chahiye \`[1, 1, 2]\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function signsCount(list) {
  return [
    list.filter((x) => x <= 0).length,
    list.filter((x) => x === 0).length,
    list.filter((x) => x > 0).length,
  ];
}`, solution: `function signsCount(list) {
  return [
    list.filter((x) => x < 0).length,
    list.filter((x) => x === 0).length,
    list.filter((x) => x > 0).length,
  ];
}`, test: 'return jsx({"f":"signsCount","args":["[-1, 0, 5, 7]","[]"]},["[1, 1, 2]","[0, 0, 0]"]);' } },
    { exercise: { task: { en: `**Bug report.** \`closest\`: It gives the number of the list which is closest to \`target\` (the first one if equal).

\`closest([0, 10], 5)\` gives \`10\`. It should give \`0\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`closest\`: List ka wo number jo \`target\` ke sabse paas ho (barabar ho toh pehla).

\`closest([0, 10], 5)\` \`10\` deta hai. Hona chahiye \`0\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function closest(list, target) {
  let best = list[0];
  for (const n of list) {
    if (Math.abs(n - target) <= Math.abs(best - target)) best = n;
  }
  return best;
}`, solution: `function closest(list, target) {
  let best = list[0];
  for (const n of list) {
    if (Math.abs(n - target) < Math.abs(best - target)) best = n;
  }
  return best;
}`, test: 'return jsx({"f":"closest","args":["[1, 8, 12], 9","[0, 10], 5"]},["8","0"]);' } },
    { exercise: { task: { en: `**Bug report.** \`rootFloor\`: The whole part of the square root of \`n\`, only with binary search (no \`Math.sqrt\`).

\`rootFloor(16)\` gives \`3\`. It should give \`4\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`rootFloor\`: \`n\` ke square root ka poora hissa, sirf binary search se (\`Math.sqrt\` nahi).

\`rootFloor(16)\` \`3\` deta hai. Hona chahiye \`4\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function rootFloor(n) {
  let a = 0;
  let b = n + 1;
  while (b - a > 1) {
    const m = Math.floor((a + b) / 2);
    if (m * m < n) a = m;
    else b = m;
  }
  return a;
}`, solution: `function rootFloor(n) {
  let a = 0;
  let b = n + 1;
  while (b - a > 1) {
    const m = Math.floor((a + b) / 2);
    if (m * m <= n) a = m;
    else b = m;
  }
  return a;
}`, test: 'return jsx({"f":"rootFloor","args":["0","15","16","1000000"]},["0","3","4","1000"]);' } },
    { exercise: { task: { en: `**Bug report.** \`labFlags\`: Values against normal ranges \`{ name: [low, high] }\`: \`'low'\`, \`'high'\` or \`'ok'\` for each.

\`labFlags({ x: 5 }, { x: [5, 5] })\` gives \`{ x: "low" }\`. It should give \`{ x: "ok" }\`. Exactly one place is wrong. Find it and repair it.`, hi: `**Bug report.** \`labFlags\`: Values ko normal ranges \`{ name: [low, high] }\` se: har ek \`'low'\`, \`'high'\` ya \`'ok'\`.

\`labFlags({ x: 5 }, { x: [5, 5] })\` \`{ x: "low" }\` deta hai. Hona chahiye \`{ x: "ok" }\`. Theek ek jagah galat hai. Dhoondho aur theek karo.` }, starter: `function labFlags(v, r) {
  return Object.fromEntries(
    Object.entries(v).map(([k, x]) => [
      k,
      x <= r[k][0] ? 'low' : x > r[k][1] ? 'high' : 'ok',
    ]),
  );
}`, solution: `function labFlags(v, r) {
  return Object.fromEntries(
    Object.entries(v).map(([k, x]) => [
      k,
      x < r[k][0] ? 'low' : x > r[k][1] ? 'high' : 'ok',
    ]),
  );
}`, test: 'return jsx({"f":"labFlags","args":["{ sugar: 130, iron: 40 }, { sugar: [70, 110], iron: [60, 170] }","{ x: 5 }, { x: [5, 5] }"]},[["{ sugar: \\"high\\", iron: \\"low\\" }","{ iron: \\"low\\", sugar: \\"high\\" }"],"{ x: \\"ok\\" }"]);' } },
  ],
};
