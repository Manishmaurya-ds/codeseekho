export default {
  id: 'js-in-cyber',
  title: { en: 'Cyber security', hi: 'Cyber security' },
  blocks: [
    { en: 'Defenders write tools, too: they read logs, compare fingerprints, measure how strong passwords are and find strange behaviour. Only ever test systems that belong to you or for which you have written permission.', hi: 'Bachane wale bhi tools likhte hain: logs padhte, fingerprints milate, passwords ki taakat naapte, ajeeb behaviour dhoondhte hain. Sirf un systems ko test karo jo tumhare hain ya likhit permission hai.' },
    { exercise: { task: { en: `Write the function \`entropyBits\`. How strong is a password: length × log2(size of the used groups: 26 small, 26 big, 10 digits, 33 others), rounded.

- \`entropyBits('abcdefgh')\` → \`38\`
- \`entropyBits('aB3$xYz9')\` → \`53\``, hi: `Function \`entropyBits\` likho. Password kitna strong: length × log2(use kiye groups: 26 chhote, 26 bade, 10 digits, 33 baaki), rounded.

- \`entropyBits('abcdefgh')\` → \`38\`
- \`entropyBits('aB3$xYz9')\` → \`53\`` }, starter: `function entropyBits(p) {
  
}`, solution: `function entropyBits(p) {
  const n =
    (/[a-z]/.test(p) ? 26 : 0) +
    (/[A-Z]/.test(p) ? 26 : 0) +
    (/\\d/.test(p) ? 10 : 0) +
    (/[^a-zA-Z\\d]/.test(p) ? 33 : 0);
  return Math.round(p.length * Math.log2(n));
}`, test: `return jsx({"f":"entropyBits","args":["'abcdefgh'","'aB3$xYz9'","'1234'"]},["38","53","13"]);` } },
    { exercise: { task: { en: `Write the function \`crackTime\`. Bits of strength at 10 billion tries per second (half of all on average): \`'instantly'\` under 1 s, otherwise seconds, hours, days, years as text \`'3 days'\` (whole, biggest unit that is at least 1).

- \`crackTime(20)\` → \`"instantly"\`
- \`crackTime(50)\` → \`"15 hours"\``, hi: `Function \`crackTime\` likho. Bits ki taakat, 10 arab tries per second (average aadhe): 1 s se kam \`'instantly'\`, warna seconds, hours, days, years ka text \`'3 days'\` (poora, sabse badi unit jo kam se kam 1).

- \`crackTime(20)\` → \`"instantly"\`
- \`crackTime(50)\` → \`"15 hours"\`` }, starter: `function crackTime(bits) {
  
}`, solution: `function crackTime(bits) {
  const s = 2 ** (bits - 1) / 1e10;
  for (const [n, v] of [
    ['years', 31536000],
    ['days', 86400],
    ['hours', 3600],
    ['seconds', 1],
  ])
    if (s >= v) return \`\${Math.floor(s / v)} \${n}\`;
  return 'instantly';
}`, test: 'return jsx({"f":"crackTime","args":["20","50","70"]},["\\"instantly\\"","\\"15 hours\\"","\\"1871 years\\""]);' } },
    { exercise: { task: { en: `Write the function \`bruteForce\`. Login log \`{ ip, ok, at }\` (seconds): addresses with at least 5 failures within 60 seconds.

- \`bruteForce([1, 5, 9, 20, 30].map((at) => ({ ip: '1.1.1.1', ok: false, at })).concat({ ip: '2.2.2.2', ok: false, at: 3 }))\` → \`["1.1.1.1"]\`
- \`bruteForce([])\` → \`[]\``, hi: `Function \`bruteForce\` likho. Login log \`{ ip, ok, at }\` (seconds): 60 seconds mein kam se kam 5 failures wale addresses.

- \`bruteForce([1, 5, 9, 20, 30].map((at) => ({ ip: '1.1.1.1', ok: false, at })).concat({ ip: '2.2.2.2', ok: false, at: 3 }))\` → \`["1.1.1.1"]\`
- \`bruteForce([])\` → \`[]\`` }, starter: `function bruteForce(l) {
  
}`, solution: `function bruteForce(l) {
  const by = {};
  for (const e of l) if (!e.ok) (by[e.ip] ??= []).push(e.at);
  return Object.keys(by).filter((ip) => {
    const t = by[ip].sort((a, b) => a - b);
    return t.some((x, i) => t[i + 4] - x <= 60);
  });
}`, test: `return jsx({"f":"bruteForce","args":["[1, 5, 9, 20, 30].map((at) => ({ ip: '1.1.1.1', ok: false, at })).concat({ ip: '2.2.2.2', ok: false, at: 3 })","[]"]},["[\\"1.1.1.1\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`phishScore\`. Warning signs of a link: an address of numbers +2, \`@\` in it +2, more than 3 points in the host +1, no https +1, \`known\` name in the host but another domain +3.

- \`phishScore('http://192.168.4.5/login', 'mybank.in')\` → \`3\`
- \`phishScore('https://mybank.in.verify-user.co/x', 'mybank.in')\` → \`3\``, hi: `Function \`phishScore\` likho. Link ke warning signs: numbers wala address +2, \`@\` +2, host mein 3 se zyada points +1, https nahi +1, host mein \`known\` naam par doosra domain +3.

- \`phishScore('http://192.168.4.5/login', 'mybank.in')\` → \`3\`
- \`phishScore('https://mybank.in.verify-user.co/x', 'mybank.in')\` → \`3\`` }, starter: `function phishScore(link, known) {
  
}`, solution: `function phishScore(link, known) {
  const { hostname: h, protocol } = new URL(link);
  return (
    (/^[\\d.]+$/.test(h) ? 2 : 0) +
    (link.includes('@') ? 2 : 0) +
    (h.split('.').length > 4 ? 1 : 0) +
    (protocol === 'https:' ? 0 : 1) +
    (h.includes(known.split('.')[0]) &&
    h !== known &&
    !h.endsWith(\`.\${known}\`)
      ? 3
      : 0)
  );
}`, test: `return jsx({"f":"phishScore","args":["'http://192.168.4.5/login', 'mybank.in'","'https://mybank.in.verify-user.co/x', 'mybank.in'","'https://www.mybank.in/', 'mybank.in'"]},["3","3","0"]);` } },
    { exercise: { task: { en: `Write the function \`logAnonym\`. Remove personal data from a log line: e-mails → \`[mail]\`, IPv4 → \`[ip]\`, 10-digit numbers → \`[phone]\`.

- \`logAnonym('asha@mail.in from 10.0.0.5 called 9876543210')\` → \`"[mail] from [ip] called [phone]"\`
- \`logAnonym('ok')\` → \`"ok"\``, hi: `Function \`logAnonym\` likho. Log line se personal data: e-mails → \`[mail]\`, IPv4 → \`[ip]\`, 10 digit numbers → \`[phone]\`.

- \`logAnonym('asha@mail.in from 10.0.0.5 called 9876543210')\` → \`"[mail] from [ip] called [phone]"\`
- \`logAnonym('ok')\` → \`"ok"\`` }, starter: `function logAnonym(t) {
  
}`, solution: `function logAnonym(t) {
  return t
    .replace(/[\\w.+-]+@[\\w-]+\\.[\\w.]+/g, '[mail]')
    .replace(/\\b\\d{1,3}(\\.\\d{1,3}){3}\\b/g, '[ip]')
    .replace(/\\b\\d{10}\\b/g, '[phone]');
}`, test: `return jsx({"f":"logAnonym","args":["'asha@mail.in from 10.0.0.5 called 9876543210'","'ok'"]},["\\"[mail] from [ip] called [phone]\\"","\\"ok\\""]);` } },
    { exercise: { task: { en: `Write the function \`fileChanged\`. Integrity: files \`{ name: hash }\` of yesterday and today; suspicious are changed ones that are not in \`allowed\`.

- \`fileChanged({ 'app.js': 'a1', 'log.txt': 'b1' }, { 'app.js': 'a2', 'log.txt': 'b2', 'new.sh': 'c' }, ['log.txt'])\` → \`["app.js", "new.sh"]\`
- \`fileChanged({}, {}, [])\` → \`[]\``, hi: `Function \`fileChanged\` likho. Integrity: files \`{ name: hash }\` kal aur aaj; badli jo \`allowed\` mein nahi, shak wali.

- \`fileChanged({ 'app.js': 'a1', 'log.txt': 'b1' }, { 'app.js': 'a2', 'log.txt': 'b2', 'new.sh': 'c' }, ['log.txt'])\` → \`["app.js", "new.sh"]\`
- \`fileChanged({}, {}, [])\` → \`[]\`` }, starter: `function fileChanged(a, b, allowed) {
  
}`, solution: `function fileChanged(a, b, allowed) {
  return Object.keys(b)
    .filter((f) => a[f] !== b[f] && !allowed.includes(f))
    .sort();
}`, test: `return jsx({"f":"fileChanged","args":["{ 'app.js': 'a1', 'log.txt': 'b1' }, { 'app.js': 'a2', 'log.txt': 'b2', 'new.sh': 'c' }, ['log.txt']","{}, {}, []"]},["[\\"app.js\\", \\"new.sh\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`portScan\`. Connections \`{ from, port }\`: who tried more than \`max\` different ports?

- \`portScan([], 1)\` → \`[]\``, hi: `Function \`portScan\` likho. Connections \`{ from, port }\`: kisne \`max\` se zyada alag ports?

- \`portScan([], 1)\` → \`[]\`` }, starter: `function portScan(l, max) {
  
}`, solution: `function portScan(l, max) {
  const p = {};
  for (const c of l) (p[c.from] ??= new Set()).add(c.port);
  return Object.keys(p).filter((k) => p[k].size > max);
}`, test: `return jsx({"f":"portScan","args":["[{ from: 'x', port: 1 }, { from: 'x', port: 2 }, { from: 'x', port: 3 }, { from: 'y', port: 1 }, { from: 'y', port: 1 }], 2","[], 1"]},["[\\"x\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`cspHeader\`. From \`{ script: ['self', 'https://cdn.in'], img: ['*'] }\`: \`"script-src 'self' https://cdn.in; img-src *"\` (\`self\` and \`none\` in quotes).

- \`cspHeader({ script: ['self', 'https://cdn.in'], img: ['*'] })\` → \`"script-src 'self' https://cdn.in; img-src *"\`
- \`cspHeader({ object: ['none'] })\` → \`"object-src 'none'"\``, hi: `Function \`cspHeader\` likho. \`{ script: ['self', 'https://cdn.in'], img: ['*'] }\` se: \`"script-src 'self' https://cdn.in; img-src *"\` (\`self\`, \`none\` quotes mein).

- \`cspHeader({ script: ['self', 'https://cdn.in'], img: ['*'] })\` → \`"script-src 'self' https://cdn.in; img-src *"\`
- \`cspHeader({ object: ['none'] })\` → \`"object-src 'none'"\`` }, starter: `function cspHeader(o) {
  
}`, solution: `function cspHeader(o) {
  return Object.entries(o)
    .map(
      ([k, l]) =>
        \`\${k}-src \${l.map((x) => (/^(self|none)$/.test(x) ? \`'\${x}'\` : x)).join(' ')}\`,
    )
    .join('; ');
}`, test: `return jsx({"f":"cspHeader","args":["{ script: ['self', 'https://cdn.in'], img: ['*'] }","{ object: ['none'] }"]},["\\"script-src 'self' https://cdn.in; img-src *\\"","\\"object-src 'none'\\""]);` } },
    { exercise: { task: { en: `Write the function \`firewall\`. Rules \`[action, prefix, port or '*']\`, first hit counts, nothing fits: \`'deny'\`.

- \`firewall([['deny', '10.0.9.', '*'], ['allow', '10.0.', 443]], '10.0.9.4', 443)\` → \`"deny"\`
- \`firewall([['deny', '10.0.9.', '*'], ['allow', '10.0.', 443]], '10.0.1.4', 443)\` → \`"allow"\``, hi: `Function \`firewall\` likho. Rules \`[action, prefix, port ya '*']\`, pehla hit ginta, kuch na ho: \`'deny'\`.

- \`firewall([['deny', '10.0.9.', '*'], ['allow', '10.0.', 443]], '10.0.9.4', 443)\` → \`"deny"\`
- \`firewall([['deny', '10.0.9.', '*'], ['allow', '10.0.', 443]], '10.0.1.4', 443)\` → \`"allow"\`` }, starter: `function firewall(rules, ip, port) {
  
}`, solution: `function firewall(rules, ip, port) {
  return (
    rules.find(
      ([, p, x]) => ip.startsWith(p) && (x === '*' || x === port),
    )?.[0] ?? 'deny'
  );
}`, test: `return jsx({"f":"firewall","args":["[['deny', '10.0.9.', '*'], ['allow', '10.0.', 443]], '10.0.9.4', 443","[['deny', '10.0.9.', '*'], ['allow', '10.0.', 443]], '10.0.1.4', 443","[], '1.1.1.1', 80"]},["\\"deny\\"","\\"allow\\"","\\"deny\\""]);` } },
    { exercise: { task: { en: `Write the function \`totpWindow\`. One-time codes change every 30 seconds: number of the window for a time in ms, and seconds until the next one.

- \`totpWindow(0)\` → \`[0, 30]\`
- \`totpWindow(61000)\` → \`[2, 29]\``, hi: `Function \`totpWindow\` likho. One-time codes har 30 seconds badalte: ms time ka window number, aur agle tak seconds.

- \`totpWindow(0)\` → \`[0, 30]\`
- \`totpWindow(61000)\` → \`[2, 29]\`` }, starter: `function totpWindow(ms) {
  
}`, solution: `function totpWindow(ms) {
  const s = Math.floor(ms / 1000);
  return [Math.floor(s / 30), 30 - (s % 30)];
}`, test: 'return jsx({"f":"totpWindow","args":["0","61000","1700000000000"]},["[0, 30]","[2, 29]","[56666666, 10]"]);' } },
    { exercise: { task: { en: `Write the function \`permAudit\`. Users \`{ name, role, rights }\` and what each role should have: rights that are too much.

- \`permAudit([], {})\` → \`{}\``, hi: `Function \`permAudit\` likho. Users \`{ name, role, rights }\` aur har role ka hona chahiye: jo zyada hain.

- \`permAudit([], {})\` → \`{}\`` }, starter: `function permAudit(users, roles) {
  
}`, solution: `function permAudit(users, roles) {
  return Object.fromEntries(
    users
      .map((u) => [
        u.name,
        u.rights.filter((r) => !roles[u.role].includes(r)),
      ])
      .filter(([, r]) => r.length),
  );
}`, test: `return jsx({"f":"permAudit","args":["[{ name: 'A', role: 'editor', rights: ['read', 'write', 'delete'] }, { name: 'B', role: 'reader', rights: ['read'] }], { editor: ['read', 'write'], reader: ['read'] }","[], {}"]},["{ A: [\\"delete\\"] }","{}"]);` } },
  ],
};
