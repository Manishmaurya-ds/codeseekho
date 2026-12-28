export default {
  id: 'js-in-bank',
  title: { en: 'Banks', hi: 'Banks' },
  blocks: [
    { en: '**JavaScript in banks:** the net banking page, the app (often React Native), the servers behind it (Node), and thousands of small rules. Three things count more than anywhere else: exact amounts (whole paise), traceable steps, nothing half finished.', hi: '**Banks mein JavaScript:** net banking page, app (aksar React Native), peeche ke servers (Node), aur hazaaron chhote rules. Yahan teen cheezein sabse zaroori: exact amounts (poore paise), har step ka record, kuch bhi aadha nahi.' },
    { exercise: { task: { en: `Write the function \`accountMask\`. Account number: only the last 4 digits visible, the rest \`X\`.

- \`accountMask('123456789012')\` → \`"XXXXXXXX9012"\`
- \`accountMask('1234')\` → \`"1234"\``, hi: `Function \`accountMask\` likho. Account number: sirf aakhri 4 digits, baaki \`X\`.

- \`accountMask('123456789012')\` → \`"XXXXXXXX9012"\`
- \`accountMask('1234')\` → \`"1234"\`` }, starter: `function accountMask(no) {
  
}`, solution: `function accountMask(no) {
  return no.slice(0, -4).replace(/./g, 'X') + no.slice(-4);
}`, test: `return jsx({"f":"accountMask","args":["'123456789012'","'1234'"]},["\\"XXXXXXXX9012\\"","\\"1234\\""]);` } },
    { exercise: { task: { en: `Write the function \`balanceAfter\`. Entries in paise (\`+\` in, \`-\` out): the balance after each one, beginning with \`start\`.

- \`balanceAfter(1000, [500, -200])\` → \`[1500, 1300]\`
- \`balanceAfter(0, [])\` → \`[]\``, hi: `Function \`balanceAfter\` likho. Entries paise mein (\`+\` aaya, \`-\` gaya): \`start\` se har ek ke baad balance.

- \`balanceAfter(1000, [500, -200])\` → \`[1500, 1300]\`
- \`balanceAfter(0, [])\` → \`[]\`` }, starter: `function balanceAfter(start, list) {
  
}`, solution: `function balanceAfter(start, list) {
  return list.map((x) => (start += x));
}`, test: 'return jsx({"f":"balanceAfter","args":["1000, [500, -200]","0, []"]},["[1500, 1300]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`minBalanceFee\`. The fee is 5 % of what is missing to the minimum balance, at least 50, at most 500; nothing if enough is there.

- \`minBalanceFee(9000, 10000)\` → \`50\`
- \`minBalanceFee(10000, 10000)\` → \`0\``, hi: `Function \`minBalanceFee\` likho. Minimum balance se jitna kam, uska 5 %, kam se kam 50, zyada se zyada 500; kaafi ho toh 0.

- \`minBalanceFee(9000, 10000)\` → \`50\`
- \`minBalanceFee(10000, 10000)\` → \`0\`` }, starter: `function minBalanceFee(balance, min) {
  
}`, solution: `function minBalanceFee(balance, min) {
  return balance >= min
    ? 0
    : Math.min(500, Math.max(50, (min - balance) * 0.05));
}`, test: 'return jsx({"f":"minBalanceFee","args":["9000, 10000","10000, 10000","0, 25000","2000, 5000"]},["50","0","500","150"]);' } },
    { exercise: { task: { en: `Write the function \`dailyInterest\`. Savings interest: the sum of all end-of-day balances × yearly percent / 365, two digits.

- \`dailyInterest([10000, 10000, 12000], 3.5)\` → \`3.07\`
- \`dailyInterest([], 4)\` → \`0\``, hi: `Function \`dailyInterest\` likho. Savings byaaj: saare din ke ant ke balances ka jod × saalana percent / 365, do digits.

- \`dailyInterest([10000, 10000, 12000], 3.5)\` → \`3.07\`
- \`dailyInterest([], 4)\` → \`0\`` }, starter: `function dailyInterest(days, percent) {
  
}`, solution: `function dailyInterest(days, percent) {
  return (
    Math.round(
      ((days.reduce((a, b) => a + b, 0) * percent) / 100 / 365) * 100,
    ) / 100
  );
}`, test: 'return jsx({"f":"dailyInterest","args":["[10000, 10000, 12000], 3.5","[], 4"]},["3.07","0"]);' } },
    { exercise: { task: { en: `Write the function \`canWithdraw\`. Cash machine: only multiples of 100, at most the balance and at most \`limit\` minus what was already taken today. Reason as text or \`'ok'\`.

- \`canWithdraw(500, 1000, 0, 10000)\` → \`"ok"\`
- \`canWithdraw(550, 1000, 0, 10000)\` → \`"only multiples of 100"\``, hi: `Function \`canWithdraw\` likho. ATM: sirf 100 ke multiples, balance tak, aur \`limit\` minus aaj nikala hua. Wajah text ya \`'ok'\`.

- \`canWithdraw(500, 1000, 0, 10000)\` → \`"ok"\`
- \`canWithdraw(550, 1000, 0, 10000)\` → \`"only multiples of 100"\`` }, starter: `function canWithdraw(amount, balance, today, limit) {
  
}`, solution: `function canWithdraw(amount, balance, today, limit) {
  return amount <= 0 || amount % 100
    ? 'only multiples of 100'
    : amount > balance
      ? 'not enough money'
      : today + amount > limit
        ? 'daily limit reached'
        : 'ok';
}`, test: 'return jsx({"f":"canWithdraw","args":["500, 1000, 0, 10000","550, 1000, 0, 10000","5000, 1000, 0, 10000","500, 9000, 9800, 10000"]},["\\"ok\\"","\\"only multiples of 100\\"","\\"not enough money\\"","\\"daily limit reached\\""]);' } },
    { exercise: { task: { en: `Write the function \`emiSchedule\`. The first \`n\` months of a loan: \`{ interest, principal, left }\` with the monthly rate \`r\` % and the payment \`emi\`, all rounded to rupees.

- \`emiSchedule(100000, 1, 8885, 2)\` → \`[{ interest: 1000, principal: 7885, left: 92115 }, { interest: 921, principal: 7964, left: 84151 }]\`
- \`emiSchedule(1000, 2, 520, 1)\` → \`[{ interest: 20, principal: 500, left: 500 }]\``, hi: `Function \`emiSchedule\` likho. Loan ke pehle \`n\` mahine: \`{ interest, principal, left }\`, monthly rate \`r\` %, payment \`emi\`, sab rupees mein.

- \`emiSchedule(100000, 1, 8885, 2)\` → \`[{ interest: 1000, principal: 7885, left: 92115 }, { interest: 921, principal: 7964, left: 84151 }]\`
- \`emiSchedule(1000, 2, 520, 1)\` → \`[{ interest: 20, principal: 500, left: 500 }]\`` }, starter: `function emiSchedule(loan, r, emi, n) {
  
}`, solution: `function emiSchedule(loan, r, emi, n) {
  return Array.from({ length: n }, () => {
    const interest = Math.round((loan * r) / 100);
    const principal = emi - interest;
    loan -= principal;
    return { interest, principal, left: loan };
  });
}`, test: 'return jsx({"f":"emiSchedule","args":["100000, 1, 8885, 2","1000, 2, 520, 1"]},[["[{ interest: 1000, principal: 7885, left: 92115 }, { interest: 921, principal: 7964, left: 84151 }]","[{ interest: 1000, left: 92115, principal: 7885 }, { interest: 921, left: 84151, principal: 7964 }]"],["[{ interest: 20, principal: 500, left: 500 }]","[{ interest: 20, left: 500, principal: 500 }]"]]);' } },
    { exercise: { task: { en: `Write the function \`prepayGain\`. How many payments fewer are needed if \`extra\` is paid at once at the beginning? (loan, monthly %, emi)

- \`prepayGain(100000, 1, 9000, 20000)\` → \`2\`
- \`prepayGain(50000, 1, 5000, 0)\` → \`0\``, hi: `Function \`prepayGain\` likho. Shuru mein \`extra\` ek saath dene par kitni payments kam? (loan, monthly %, emi)

- \`prepayGain(100000, 1, 9000, 20000)\` → \`2\`
- \`prepayGain(50000, 1, 5000, 0)\` → \`0\`` }, starter: `function prepayGain(loan, r, emi, extra) {
  
}`, solution: `function prepayGain(loan, r, emi, extra) {
  const count = (l) => {
    let n = 0;
    while (l > 0 && n < 1000) {
      l = l * (1 + r / 100) - emi;
      n++;
    }
    return n;
  };
  return count(loan) - count(loan - extra);
}`, test: 'return jsx({"f":"prepayGain","args":["100000, 1, 9000, 20000","50000, 1, 5000, 0"]},["2","0"]);' } },
    { exercise: { task: { en: `Write the function \`creditScoreBand\`. 300 to 900: from 750 \`'excellent'\`, 700 \`'good'\`, 650 \`'fair'\`, below \`'poor'\`; outside \`'invalid'\`.

- \`creditScoreBand(780)\` → \`"excellent"\`
- \`creditScoreBand(700)\` → \`"good"\``, hi: `Function \`creditScoreBand\` likho. 300 se 900: 750 se \`'excellent'\`, 700 \`'good'\`, 650 \`'fair'\`, neeche \`'poor'\`; bahar \`'invalid'\`.

- \`creditScoreBand(780)\` → \`"excellent"\`
- \`creditScoreBand(700)\` → \`"good"\`` }, starter: `function creditScoreBand(s) {
  
}`, solution: `function creditScoreBand(s) {
  return s < 300 || s > 900
    ? 'invalid'
    : s >= 750
      ? 'excellent'
      : s >= 700
        ? 'good'
        : s >= 650
          ? 'fair'
          : 'poor';
}`, test: 'return jsx({"f":"creditScoreBand","args":["780","700","649","950"]},["\\"excellent\\"","\\"good\\"","\\"poor\\"","\\"invalid\\""]);' } },
    { exercise: { task: { en: `Write the function \`loanAllowed\`. EMIs together may be at most 40 % of the income: how big may the new EMI be? Never below 0.

- \`loanAllowed(50000, [5000, 3000])\` → \`12000\`
- \`loanAllowed(20000, [9000])\` → \`0\``, hi: `Function \`loanAllowed\` likho. Saari EMIs income ke 40 % tak: nayi EMI kitni badi ho sakti? 0 se neeche nahi.

- \`loanAllowed(50000, [5000, 3000])\` → \`12000\`
- \`loanAllowed(20000, [9000])\` → \`0\`` }, starter: `function loanAllowed(income, emis) {
  
}`, solution: `function loanAllowed(income, emis) {
  return Math.max(0, income * 0.4 - emis.reduce((a, b) => a + b, 0));
}`, test: 'return jsx({"f":"loanAllowed","args":["50000, [5000, 3000]","20000, [9000]"]},["12000","0"]);' } },
    { exercise: { task: { en: `Write the function \`suspicious\`. Fraud rules for a payment \`{ amount, city, minute }\` and the last one: over 10 × the average, or another city within 60 minutes. List of reasons \`'amount'\`, \`'place'\`.

- \`suspicious({ amount: 50000, city: 'Pune', minute: 100 }, { city: 'Pune', minute: 90 }, 1000)\` → \`["amount"]\`
- \`suspicious({ amount: 50000, city: 'Delhi', minute: 100 }, { city: 'Pune', minute: 90 }, 1000)\` → \`["amount", "place"]\``, hi: `Function \`suspicious\` likho. Payment \`{ amount, city, minute }\` aur pichhla: average ke 10 × se zyada, ya 60 minute mein doosra city. Wajah ki list \`'amount'\`, \`'place'\`.

- \`suspicious({ amount: 50000, city: 'Pune', minute: 100 }, { city: 'Pune', minute: 90 }, 1000)\` → \`["amount"]\`
- \`suspicious({ amount: 50000, city: 'Delhi', minute: 100 }, { city: 'Pune', minute: 90 }, 1000)\` → \`["amount", "place"]\`` }, starter: `function suspicious(p, last, avg) {
  
}`, solution: `function suspicious(p, last, avg) {
  return [
    ...(p.amount > avg * 10 ? ['amount'] : []),
    ...(p.city !== last.city && p.minute - last.minute <= 60
      ? ['place']
      : []),
  ];
}`, test: `return jsx({"f":"suspicious","args":["{ amount: 50000, city: 'Pune', minute: 100 }, { city: 'Pune', minute: 90 }, 1000","{ amount: 50000, city: 'Delhi', minute: 100 }, { city: 'Pune', minute: 90 }, 1000","{ amount: 5, city: 'Delhi', minute: 200 }, { city: 'Pune', minute: 90 }, 100"]},["[\\"amount\\"]","[\\"amount\\", \\"place\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`statementTotals\`. Statement lines \`{ kind, amount }\`, where kind is \`'credit'\` or \`'debit'\`: \`{ in, out, count }\`.

- \`statementTotals([{ kind: 'credit', amount: 500 }, { kind: 'debit', amount: 200 }, { kind: 'debit', amount: 50 }])\` → \`{ in: 500, out: 250, count: 3 }\`
- \`statementTotals([])\` → \`{ in: 0, out: 0, count: 0 }\``, hi: `Function \`statementTotals\` likho. Statement lines \`{ kind, amount }\`, kind \`'credit'\` ya \`'debit'\`: \`{ in, out, count }\`.

- \`statementTotals([{ kind: 'credit', amount: 500 }, { kind: 'debit', amount: 200 }, { kind: 'debit', amount: 50 }])\` → \`{ in: 500, out: 250, count: 3 }\`
- \`statementTotals([])\` → \`{ in: 0, out: 0, count: 0 }\`` }, starter: `function statementTotals(l) {
  
}`, solution: `function statementTotals(l) {
  const sum = (k) =>
    l.filter((x) => x.kind === k).reduce((s, x) => s + x.amount, 0);
  return { in: sum('credit'), out: sum('debit'), count: l.length };
}`, test: `return jsx({"f":"statementTotals","args":["[{ kind: 'credit', amount: 500 }, { kind: 'debit', amount: 200 }, { kind: 'debit', amount: 50 }]","[]"]},[["{ in: 500, out: 250, count: 3 }","{ count: 3, in: 500, out: 250 }"],["{ in: 0, out: 0, count: 0 }","{ count: 0, in: 0, out: 0 }"]]);` } },
    { exercise: { task: { en: `Write the function \`chequeWords\`. Check a cheque: number, date (ISO) and today: \`'stale'\` after more than 90 days, \`'early'\` for a date in the future, otherwise \`'ok'\`.

- \`chequeWords('2026-01-01', '2026-02-01')\` → \`"ok"\`
- \`chequeWords('2026-01-01', '2026-06-01')\` → \`"stale"\``, hi: `Function \`chequeWords\` likho. Cheque jaanch: date (ISO) aur aaj: 90 din se zyada \`'stale'\`, future date \`'early'\`, warna \`'ok'\`.

- \`chequeWords('2026-01-01', '2026-02-01')\` → \`"ok"\`
- \`chequeWords('2026-01-01', '2026-06-01')\` → \`"stale"\`` }, starter: `function chequeWords(date, today) {
  
}`, solution: `function chequeWords(date, today) {
  const d = (Date.parse(today) - Date.parse(date)) / 864e5;
  return d < 0 ? 'early' : d > 90 ? 'stale' : 'ok';
}`, test: `return jsx({"f":"chequeWords","args":["'2026-01-01', '2026-02-01'","'2026-01-01', '2026-06-01'","'2026-03-01', '2026-02-01'"]},["\\"ok\\"","\\"stale\\"","\\"early\\""]);` } },
    { exercise: { task: { en: `Write the function \`doubleEntry\`. Bookkeeping: each booking \`[from, to, amount]\` moves money between accounts. Balances of all accounts (they add up to 0).

- \`doubleEntry([['bank', 'rent', 500], ['sales', 'bank', 900]])\` → \`{ bank: 400, rent: 500, sales: -900 }\`
- \`doubleEntry([])\` → \`{}\``, hi: `Function \`doubleEntry\` likho. Bookkeeping: har booking \`[from, to, amount]\` accounts ke beech paisa. Saare balances (jod 0).

- \`doubleEntry([['bank', 'rent', 500], ['sales', 'bank', 900]])\` → \`{ bank: 400, rent: 500, sales: -900 }\`
- \`doubleEntry([])\` → \`{}\`` }, starter: `function doubleEntry(list) {
  
}`, solution: `function doubleEntry(list) {
  const b = {};
  for (const [f, t, a] of list) {
    b[f] = (b[f] ?? 0) - a;
    b[t] = (b[t] ?? 0) + a;
  }
  return b;
}`, test: `return jsx({"f":"doubleEntry","args":["[['bank', 'rent', 500], ['sales', 'bank', 900]]","[]"]},["{ bank: 400, rent: 500, sales: -900 }","{}"]);` } },
    { exercise: { task: { en: `Write the function \`reconcile\`. Compare the bank's list with your own (\`{ id, amount }\`): ids that are missing at one side or differ: \`{ onlyBank, onlyOurs, different }\`.

- \`reconcile([{ id: 1, amount: 5 }, { id: 2, amount: 7 }], [{ id: 2, amount: 8 }, { id: 3, amount: 1 }])\` → \`{ onlyBank: [1], onlyOurs: [3], different: [2] }\`
- \`reconcile([], [])\` → \`{ onlyBank: [], onlyOurs: [], different: [] }\``, hi: `Function \`reconcile\` likho. Bank ki list ko apni (\`{ id, amount }\`) se milao: \`{ onlyBank, onlyOurs, different }\` ids.

- \`reconcile([{ id: 1, amount: 5 }, { id: 2, amount: 7 }], [{ id: 2, amount: 8 }, { id: 3, amount: 1 }])\` → \`{ onlyBank: [1], onlyOurs: [3], different: [2] }\`
- \`reconcile([], [])\` → \`{ onlyBank: [], onlyOurs: [], different: [] }\`` }, starter: `function reconcile(bank, ours) {
  
}`, solution: `function reconcile(bank, ours) {
  const o = new Map(ours.map((x) => [x.id, x.amount]));
  const b = new Map(bank.map((x) => [x.id, x.amount]));
  return {
    onlyBank: bank.filter((x) => !o.has(x.id)).map((x) => x.id),
    onlyOurs: ours.filter((x) => !b.has(x.id)).map((x) => x.id),
    different: bank
      .filter((x) => o.has(x.id) && o.get(x.id) !== x.amount)
      .map((x) => x.id),
  };
}`, test: 'return jsx({"f":"reconcile","args":["[{ id: 1, amount: 5 }, { id: 2, amount: 7 }], [{ id: 2, amount: 8 }, { id: 3, amount: 1 }]","[], []"]},[["{ onlyBank: [1], onlyOurs: [3], different: [2] }","{ different: [2], onlyBank: [1], onlyOurs: [3] }"],["{ onlyBank: [], onlyOurs: [], different: [] }","{ different: [], onlyBank: [], onlyOurs: [] }"]]);' } },
    { exercise: { task: { en: `Write the function \`fdMaturity\`. A fixed deposit with interest every quarter: \`p * (1 + r / 400) ** quarters\`, rounded.

- \`fdMaturity(100000, 7, 4)\` → \`107186\`
- \`fdMaturity(50000, 6.5, 20)\` → \`69021\``, hi: `Function \`fdMaturity\` likho. Fixed deposit, har quarter byaaj: \`p * (1 + r / 400) ** quarters\`, rounded.

- \`fdMaturity(100000, 7, 4)\` → \`107186\`
- \`fdMaturity(50000, 6.5, 20)\` → \`69021\`` }, starter: `function fdMaturity(p, r, quarters) {
  
}`, solution: `function fdMaturity(p, r, quarters) {
  return Math.round(p * (1 + r / 400) ** quarters);
}`, test: 'return jsx({"f":"fdMaturity","args":["100000, 7, 4","50000, 6.5, 20"]},["107186","69021"]);' } },
    { exercise: { task: { en: `Write the function \`otpValid\`. An OTP \`{ code, at }\` is right for 5 minutes and at most 3 tries. Answer for a typed code at time \`now\` (ms) with \`tries\` before.

- \`otpValid({ code: '1234', at: 0 }, '1234', 60000, 0)\` → \`"ok"\`
- \`otpValid({ code: '1234', at: 0 }, '1234', 400000, 0)\` → \`"expired"\``, hi: `Function \`otpValid\` likho. OTP \`{ code, at }\` 5 minute aur zyada se zyada 3 tries. \`now\` (ms) par typed code, pehle \`tries\`.

- \`otpValid({ code: '1234', at: 0 }, '1234', 60000, 0)\` → \`"ok"\`
- \`otpValid({ code: '1234', at: 0 }, '1234', 400000, 0)\` → \`"expired"\`` }, starter: `function otpValid(otp, typed, now, tries) {
  
}`, solution: `function otpValid(otp, typed, now, tries) {
  return tries >= 3
    ? 'blocked'
    : now - otp.at > 300000
      ? 'expired'
      : typed === otp.code
        ? 'ok'
        : 'wrong';
}`, test: `return jsx({"f":"otpValid","args":["{ code: '1234', at: 0 }, '1234', 60000, 0","{ code: '1234', at: 0 }, '1234', 400000, 0","{ code: '1234', at: 0 }, '9999', 1000, 1","{ code: '1234', at: 0 }, '1234', 1000, 3"]},["\\"ok\\"","\\"expired\\"","\\"wrong\\"","\\"blocked\\""]);` } },
    { exercise: { task: { en: `Write the function \`exchangeSpread\`. A bank buys below and sells above the middle rate by \`spread\` %: what does somebody get who changes \`amount\` of rupees into dollars and at once back? Two digits.

- \`exchangeSpread(90000, 90, 1)\` → \`88217.82\`
- \`exchangeSpread(1000, 80, 0)\` → \`1000\``, hi: `Function \`exchangeSpread\` likho. Bank middle rate se \`spread\` % kam mein khareedta, zyada mein bechta hai: rupees → dollars → wapas, kitna mila? Do digits.

- \`exchangeSpread(90000, 90, 1)\` → \`88217.82\`
- \`exchangeSpread(1000, 80, 0)\` → \`1000\`` }, starter: `function exchangeSpread(amount, rate, spread) {
  
}`, solution: `function exchangeSpread(amount, rate, spread) {
  return (
    Math.round(
      (amount / (rate * (1 + spread / 100))) *
        rate *
        (1 - spread / 100) *
        100,
    ) / 100
  );
}`, test: 'return jsx({"f":"exchangeSpread","args":["90000, 90, 1","1000, 80, 0"]},["88217.82","1000"]);' } },
  ],
};
