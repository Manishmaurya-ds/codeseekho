export default {
  id: 'js-re-practice',
  title: { en: 'Practice: regular expressions', hi: 'Practice: regular expressions' },
  blocks: [
    { en: 'A good pattern is short and has a comment. If it gets longer than a line, two steps in normal code are often better.', hi: 'Achha pattern chhota hota hai aur uske saath comment. Ek line se lamba ho jaaye toh normal code ke do steps aksar behtar.' },
    { exercise: { task: { en: `Write the function \`cleanPhone\`. Accepts \`'+91 98765 43210'\`, \`'098765-43210'\`, \`'9876543210'\` and gives the 10 digits, otherwise null.

- \`cleanPhone('+91 98765 43210')\` → \`"9876543210"\`
- \`cleanPhone('098765-43210')\` → \`"9876543210"\``, hi: `Function \`cleanPhone\` likho. \`'+91 98765 43210'\`, \`'098765-43210'\`, \`'9876543210'\` se 10 digits, warna null.

- \`cleanPhone('+91 98765 43210')\` → \`"9876543210"\`
- \`cleanPhone('098765-43210')\` → \`"9876543210"\`` }, starter: `function cleanPhone(text) {
  
}`, solution: `function cleanPhone(text) {
  const d = text.replace(/\\D/g, '').replace(/^(91|0)(?=\\d{10}$)/, '');
  return /^[6-9]\\d{9}$/.test(d) ? d : null;
}`, test: `return jsx({"f":"cleanPhone","args":["'+91 98765 43210'","'098765-43210'","'12345'"]},["\\"9876543210\\"","\\"9876543210\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`slugOf\`. A title as part of an address: small letters, groups of other signs become one \`-\`, none at the edges.

- \`slugOf('  Hello, World! 2026 ')\` → \`"hello-world-2026"\`
- \`slugOf('A--B')\` → \`"a-b"\``, hi: `Function \`slugOf\` likho. Title address ke hisse jaisa: chhote akshar, baaki signs ke group ek \`-\`, kinare par nahi.

- \`slugOf('  Hello, World! 2026 ')\` → \`"hello-world-2026"\`
- \`slugOf('A--B')\` → \`"a-b"\`` }, starter: `function slugOf(title) {
  
}`, solution: `function slugOf(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}`, test: `return jsx({"f":"slugOf","args":["'  Hello, World! 2026 '","'A--B'","'!!!'"]},["\\"hello-world-2026\\"","\\"a-b\\"","\\"\\""]);` } },
    { exercise: { task: { en: `Write the function \`markdownToHtml\`. \`**bold**\` becomes \`<b>\`, \`*slanted*\` \`<i>\`, \`\` \`code\` \`\` \`<code>\`.

- \`markdownToHtml('a **b** *c* \`d\`')\` → \`"a <b>b</b> <i>c</i> <code>d</code>"\`
- \`markdownToHtml('x')\` → \`"x"\``, hi: `Function \`markdownToHtml\` likho. \`**bold**\` \`<b>\`, \`*slanted*\` \`<i>\`, \`\` \`code\` \`\` \`<code>\` bane.

- \`markdownToHtml('a **b** *c* \`d\`')\` → \`"a <b>b</b> <i>c</i> <code>d</code>"\`
- \`markdownToHtml('x')\` → \`"x"\`` }, starter: `function markdownToHtml(md) {
  
}`, solution: `function markdownToHtml(md) {
  return md
    .replace(/\\*\\*(.+?)\\*\\*/g, '<b>$1</b>')
    .replace(/\\*(.+?)\\*/g, '<i>$1</i>')
    .replace(/\`(.+?)\`/g, '<code>$1</code>');
}`, test: `return jsx({"f":"markdownToHtml","args":["'a **b** *c* \`d\`'","'x'"]},["\\"a <b>b</b> <i>c</i> <code>d</code>\\"","\\"x\\""]);` } },
    { exercise: { task: { en: `Write the function \`tokenize\`. A calculation as a list of its parts: numbers (also with a point) and signs.

- \`tokenize('3 + 4.5*(2-1)')\` → \`["3", "+", "4.5", "*", "(", "2", "-", "1", ")"]\`
- \`tokenize('7')\` → \`["7"]\``, hi: `Function \`tokenize\` likho. Hisaab ke hisson ki list: numbers (point wale bhi) aur signs.

- \`tokenize('3 + 4.5*(2-1)')\` → \`["3", "+", "4.5", "*", "(", "2", "-", "1", ")"]\`
- \`tokenize('7')\` → \`["7"]\`` }, starter: `function tokenize(text) {
  
}`, solution: `function tokenize(text) {
  return text.match(/\\d+(\\.\\d+)?|[-+*/()]/g);
}`, test: `return jsx({"f":"tokenize","args":["'3 + 4.5*(2-1)'","'7'"]},["[\\"3\\", \\"+\\", \\"4.5\\", \\"*\\", \\"(\\", \\"2\\", \\"-\\", \\"1\\", \\")\\"]","[\\"7\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`csvSplit\`. Splits a CSV line; a field in double quotes may contain commas. The quotes disappear.

- \`csvSplit('a,"b,c",d')\` → \`["a", "b,c", "d"]\`
- \`csvSplit('x')\` → \`["x"]\``, hi: `Function \`csvSplit\` likho. CSV line split kare; double quotes wale field mein comma ho sakta hai. Quotes hat jaayein.

- \`csvSplit('a,"b,c",d')\` → \`["a", "b,c", "d"]\`
- \`csvSplit('x')\` → \`["x"]\`` }, starter: `function csvSplit(line) {
  
}`, solution: `function csvSplit(line) {
  return [...line.matchAll(/(?:^|,)(?:"([^"]*)"|([^,]*))/g)].map(
    (m) => m[1] ?? m[2],
  );
}`, test: `return jsx({"f":"csvSplit","args":["'a,\\"b,c\\",d'","'x'","'\\"1,2\\",\\"3\\"'"]},["[\\"a\\", \\"b,c\\", \\"d\\"]","[\\"x\\"]","[\\"1,2\\", \\"3\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`extractMails\`. All e-mail addresses in a text, small letters, each once.

- \`extractMails('Asha@mail.in, dev@x.org and asha@mail.in')\` → \`["asha@mail.in", "dev@x.org"]\`
- \`extractMails('')\` → \`[]\``, hi: `Function \`extractMails\` likho. Text ke saare e-mail, chhote akshar, har ek ek baar.

- \`extractMails('Asha@mail.in, dev@x.org and asha@mail.in')\` → \`["asha@mail.in", "dev@x.org"]\`
- \`extractMails('')\` → \`[]\`` }, starter: `function extractMails(text) {
  
}`, solution: `function extractMails(text) {
  return [
    ...new Set(
      (text.match(/[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+/g) ?? []).map((m) =>
        m.toLowerCase(),
      ),
    ),
  ];
}`, test: `return jsx({"f":"extractMails","args":["'Asha@mail.in, dev@x.org and asha@mail.in'","''"]},["[\\"asha@mail.in\\", \\"dev@x.org\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`hideCard\`. Every group of 16 digits (with or without spaces after 4) shows only the last 4: \`**** **** **** 1234\`.

- \`hideCard('pay 1111 2222 3333 1234 now')\` → \`"pay **** **** **** 1234 now"\`
- \`hideCard('1111222233334444')\` → \`"**** **** **** 4444"\``, hi: `Function \`hideCard\` likho. 16 digits ka har group (4 ke baad space ho ya na ho) sirf aakhri 4 dikhaye: \`**** **** **** 1234\`.

- \`hideCard('pay 1111 2222 3333 1234 now')\` → \`"pay **** **** **** 1234 now"\`
- \`hideCard('1111222233334444')\` → \`"**** **** **** 4444"\`` }, starter: `function hideCard(text) {
  
}`, solution: `function hideCard(text) {
  return text.replace(/\\b(?:\\d{4} ?){3}(\\d{4})\\b/g, '**** **** **** $1');
}`, test: `return jsx({"f":"hideCard","args":["'pay 1111 2222 3333 1234 now'","'1111222233334444'","'12'"]},["\\"pay **** **** **** 1234 now\\"","\\"**** **** **** 4444\\"","\\"12\\""]);` } },
    { exercise: { task: { en: `Write the function \`isIpv4\`. Four numbers from 0 to 255 with points, no zeros in front.

- \`isIpv4('192.168.1.1')\` → \`true\`
- \`isIpv4('256.1.1.1')\` → \`false\``, hi: `Function \`isIpv4\` likho. Point wale chaar numbers 0 se 255, aage zero nahi.

- \`isIpv4('192.168.1.1')\` → \`true\`
- \`isIpv4('256.1.1.1')\` → \`false\`` }, starter: `function isIpv4(ip) {
  
}`, solution: `function isIpv4(ip) {
  return (
    /^((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.|$)){4}$/.test(ip) &&
    !ip.endsWith('.')
  );
}`, test: `return jsx({"f":"isIpv4","args":["'192.168.1.1'","'256.1.1.1'","'1.2.3'","'01.2.3.4'"]},["true","false","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`routeMatch\`. A pattern like \`'/user/:id/post/:nr'\` and a path: gives the parts as an object, or null.

- \`routeMatch('/user/:id/post/:nr', '/user/7/post/12')\` → \`{ id: "7", nr: "12" }\`
- \`routeMatch('/a/:b', '/x/1')\` → \`null\``, hi: `Function \`routeMatch\` likho. \`'/user/:id/post/:nr'\` jaisa pattern aur path: hisse object mein, ya null.

- \`routeMatch('/user/:id/post/:nr', '/user/7/post/12')\` → \`{ id: "7", nr: "12" }\`
- \`routeMatch('/a/:b', '/x/1')\` → \`null\`` }, starter: `function routeMatch(pattern, path) {
  
}`, solution: `function routeMatch(pattern, path) {
  const re = new RegExp(\`^\${pattern.replace(/:(\\w+)/g, '(?<$1>[^/]+)')}$\`);
  const m = path.match(re);
  return m ? { ...m.groups } : null;
}`, test: `return jsx({"f":"routeMatch","args":["'/user/:id/post/:nr', '/user/7/post/12'","'/a/:b', '/x/1'","'/', '/'"]},["{ id: \\"7\\", nr: \\"12\\" }","null","{}"]);` } },
    { exercise: { task: { en: `Write the function \`wordFrequencyTop\`. The three most frequent words of a text (small letters), ties by the alphabet.

- \`wordFrequencyTop('the cat and the dog and the bird')\` → \`["the", "and", "bird"]\`
- \`wordFrequencyTop('b a')\` → \`["a", "b"]\``, hi: `Function \`wordFrequencyTop\` likho. Text ke teen sabse zyada aane wale words (chhote akshar), barabar ho toh alphabet se.

- \`wordFrequencyTop('the cat and the dog and the bird')\` → \`["the", "and", "bird"]\`
- \`wordFrequencyTop('b a')\` → \`["a", "b"]\`` }, starter: `function wordFrequencyTop(text) {
  
}`, solution: `function wordFrequencyTop(text) {
  const c = {};
  for (const w of text.toLowerCase().match(/[a-z]+/g) ?? [])
    c[w] = (c[w] ?? 0) + 1;
  return Object.keys(c)
    .sort((a, b) => c[b] - c[a] || (a < b ? -1 : 1))
    .slice(0, 3);
}`, test: `return jsx({"f":"wordFrequencyTop","args":["'the cat and the dog and the bird'","'b a'"]},["[\\"the\\", \\"and\\", \\"bird\\"]","[\\"a\\", \\"b\\"]"]);` } },
  ],
};
