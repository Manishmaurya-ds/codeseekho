export default {
  id: 'js-num-format',
  title: { en: 'Numbers for people: 12,34,567.00', hi: 'Logon ke liye numbers: 12,34,567.00' },
  blocks: [
    { en: `In India one writes 12,34,567, in the USA 1,234,567, in Germany 1.234.567. \`Intl.NumberFormat\` knows all of them. The first value is the language and country (\`'en-IN'\`), the second an object with wishes. \`n.toLocaleString('en-IN', …)\` is the short form.

For many numbers make the format **once** and use it again: that is much faster.`, hi: `India mein 12,34,567, USA mein 1,234,567, Germany mein 1.234.567. \`Intl.NumberFormat\` sab jaanta hai. Pehli value language aur desh (\`'en-IN'\`), doosri options ka object. \`n.toLocaleString('en-IN', …)\` chhota roop hai.

Bahut numbers ke liye format **ek baar** banao aur baar-baar use karo: bahut tez.` },
    { title: { en: 'One number, many faces', hi: 'Ek number, kai chehre' }, code: `const n = 1234567.891;
console.log(n.toLocaleString('en-IN'));
console.log(n.toLocaleString('en-US'));
console.log(n.toLocaleString('de-DE'));

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
console.log(rupees.format(49999.5));

console.log((0.256).toLocaleString('en-IN', { style: 'percent', maximumFractionDigits: 1 }));
console.log(n.toLocaleString('en-IN', { notation: 'compact' }));
console.log((60).toLocaleString('en-IN', { style: 'unit', unit: 'kilometer-per-hour' }));` },
    { exercise: { task: { en: `Write the function \`formatIndian\`. It writes the number in the Indian way.

- \`formatIndian(1234567)\` → \`"12,34,567"\`
- \`formatIndian(999)\` → \`"999"\``, hi: `Function \`formatIndian\` likho. Number ko Indian tareeke se likhe.

- \`formatIndian(1234567)\` → \`"12,34,567"\`
- \`formatIndian(999)\` → \`"999"\`` }, starter: `function formatIndian(n) {
  
}`, solution: `function formatIndian(n) {
  return n.toLocaleString('en-IN');
}`, test: 'return jsx({"f":"formatIndian","args":["1234567","999","100000"]},["\\"12,34,567\\"","\\"999\\"","\\"1,00,000\\""]);' } },
    { exercise: { task: { en: `Write the function \`formatRupees\`. As rupees without paise: \`'₹1,50,000'\`. (\`maximumFractionDigits: 0\`)

- \`formatRupees(150000)\` → \`"₹1,50,000"\`
- \`formatRupees(99.6)\` → \`"₹100"\``, hi: `Function \`formatRupees\` likho. Rupaye bina paise: \`'₹1,50,000'\`. (\`maximumFractionDigits: 0\`)

- \`formatRupees(150000)\` → \`"₹1,50,000"\`
- \`formatRupees(99.6)\` → \`"₹100"\`` }, starter: `function formatRupees(n) {
  
}`, solution: `function formatRupees(n) {
  return n.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
}`, test: 'return jsx({"f":"formatRupees","args":["150000","99.6","0"]},["\\"₹1,50,000\\"","\\"₹100\\"","\\"₹0\\""]);' } },
    { exercise: { task: { en: `Write the function \`formatPercent\`. 0.256 becomes \`'26%'\`.

- \`formatPercent(0.256)\` → \`"26%"\`
- \`formatPercent(1)\` → \`"100%"\``, hi: `Function \`formatPercent\` likho. 0.256 se \`'26%'\`.

- \`formatPercent(0.256)\` → \`"26%"\`
- \`formatPercent(1)\` → \`"100%"\`` }, starter: `function formatPercent(x) {
  
}`, solution: `function formatPercent(x) {
  return x.toLocaleString('en-IN', { style: 'percent' });
}`, test: 'return jsx({"f":"formatPercent","args":["0.256","1","0.005"]},["\\"26%\\"","\\"100%\\"","\\"1%\\""]);' } },
    { exercise: { task: { en: `Write the function \`withDecimals\`. Always exactly two digits after the point, Indian way.

- \`withDecimals(1234.5)\` → \`"1,234.50"\`
- \`withDecimals(7)\` → \`"7.00"\``, hi: `Function \`withDecimals\` likho. Hamesha point ke baad theek do digits, Indian tareeka.

- \`withDecimals(1234.5)\` → \`"1,234.50"\`
- \`withDecimals(7)\` → \`"7.00"\`` }, starter: `function withDecimals(n) {
  
}`, solution: `function withDecimals(n) {
  return n.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}`, test: 'return jsx({"f":"withDecimals","args":["1234.5","7","0.999"]},["\\"1,234.50\\"","\\"7.00\\"","\\"1.00\\""]);' } },
    { exercise: { task: { en: `Write the function \`ordinal\`. 1 becomes \`'1st'\`, 2 \`'2nd'\`, 3 \`'3rd'\`, 4 \`'4th'\`, 11 \`'11th'\`, 21 \`'21st'\`.

- \`ordinal(1)\` → \`"1st"\`
- \`ordinal(2)\` → \`"2nd"\``, hi: `Function \`ordinal\` likho. 1 se \`'1st'\`, 2 \`'2nd'\`, 3 \`'3rd'\`, 4 \`'4th'\`, 11 \`'11th'\`, 21 \`'21st'\`.

- \`ordinal(1)\` → \`"1st"\`
- \`ordinal(2)\` → \`"2nd"\`` }, starter: `function ordinal(n) {
  
}`, solution: `function ordinal(n) {
  const rest = n % 100;
  if (rest >= 11 && rest <= 13) return \`\${n}th\`;
  return n + (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th');
}`, test: 'return jsx({"f":"ordinal","args":["1","2","13","23","111"]},["\\"1st\\"","\\"2nd\\"","\\"13th\\"","\\"23rd\\"","\\"111th\\""]);' } },
    { exercise: { task: { en: `Write the function \`fileSize\`. Bytes for people: below 1024 \`'500 B'\`, then KB, MB, GB with one digit: \`'1.5 KB'\`.

- \`fileSize(500)\` → \`"500 B"\`
- \`fileSize(1536)\` → \`"1.5 KB"\``, hi: `Function \`fileSize\` likho. Logon ke liye bytes: 1024 se kam \`'500 B'\`, phir KB, MB, GB ek digit ke saath: \`'1.5 KB'\`.

- \`fileSize(500)\` → \`"500 B"\`
- \`fileSize(1536)\` → \`"1.5 KB"\`` }, starter: `function fileSize(bytes) {
  
}`, solution: `function fileSize(bytes) {
  if (bytes < 1024) return \`\${bytes} B\`;
  const names = ['KB', 'MB', 'GB', 'TB'];
  let i = -1;
  do {
    bytes /= 1024;
    i++;
  } while (bytes >= 1024);
  return \`\${bytes.toFixed(1)} \${names[i]}\`;
}`, test: 'return jsx({"f":"fileSize","args":["500","1536","1048576","5368709120"]},["\\"500 B\\"","\\"1.5 KB\\"","\\"1.0 MB\\"","\\"5.0 GB\\""]);' } },
    { exercise: { task: { en: `Write the function \`lakhCrore\`. 250000 becomes \`'2.5 lakh'\`, 30000000 \`'3 crore'\`, smaller numbers stay as text.

- \`lakhCrore(250000)\` → \`"2.5 lakh"\`
- \`lakhCrore(30000000)\` → \`"3 crore"\``, hi: `Function \`lakhCrore\` likho. 250000 se \`'2.5 lakh'\`, 30000000 se \`'3 crore'\`, chhote numbers text mein waise.

- \`lakhCrore(250000)\` → \`"2.5 lakh"\`
- \`lakhCrore(30000000)\` → \`"3 crore"\`` }, starter: `function lakhCrore(n) {
  
}`, solution: `function lakhCrore(n) {
  return n >= 1e7
    ? \`\${n / 1e7} crore\`
    : n >= 1e5
      ? \`\${n / 1e5} lakh\`
      : String(n);
}`, test: 'return jsx({"f":"lakhCrore","args":["250000","30000000","5000","12500000"]},["\\"2.5 lakh\\"","\\"3 crore\\"","\\"5000\\"","\\"1.25 crore\\""]);' } },
  ],
};
