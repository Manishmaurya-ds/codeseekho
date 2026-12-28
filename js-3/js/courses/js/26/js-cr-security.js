export default {
  id: 'js-cr-security',
  title: { en: 'Security: think like an attacker', hi: 'Security: hamlawar ki tarah socho' },
  blocks: [
    { en: `The most important dangers for JavaScript developers:

1. **XSS**: text of a stranger runs as program in your page. Defence: \`textContent\`, frameworks escape by themselves, never \`innerHTML\`, \`eval\`, \`new Function\` with foreign text; for allowed HTML the library **DOMPurify**; a **Content-Security-Policy** header.
2. **Links**: \`javascript:alert(1)\` as address of a link is a program, too. Allow only \`https:\` and \`mailto:\`.
3. **CSRF**: another page sends a form in the name of the visitor. Defence: cookies with \`SameSite\`, tokens.
4. **Secrets in the frontend**: everything that is sent to the browser can be read by everybody. API keys belong on the server.
5. **Prototype pollution**: merging foreign objects with the key \`__proto__\`.
6. **ReDoS**: a regular expression such as \`(a+)+$\` can block the page for minutes.
7. **Packages**: \`npm audit\`, few dependencies, lock file.
8. **Never trust the browser**: prices, rights and limits are checked on the server.`, hi: `JavaScript developers ke liye sabse bade khatre:

1. **XSS**: ajnabi ka text tumhare page mein program ban kar chalta hai. Bachav: \`textContent\`, frameworks khud escape karte hain, paraye text ke saath \`innerHTML\`, \`eval\`, \`new Function\` kabhi nahi; allowed HTML ke liye **DOMPurify**; **Content-Security-Policy** header.
2. **Links**: link ka address \`javascript:alert(1)\` bhi program hai. Sirf \`https:\` aur \`mailto:\` allow.
3. **CSRF**: doosra page visitor ke naam se form bhejta hai. Bachav: \`SameSite\` cookies, tokens.
4. **Frontend mein secrets**: browser ko bheja sab koi bhi padh sakta hai. API keys server par.
5. **Prototype pollution**: \`__proto__\` key wale paraye objects merge karna.
6. **ReDoS**: \`(a+)+$\` jaisa regular expression page ko minuton rok sakta hai.
7. **Packages**: \`npm audit\`, kam dependencies, lock file.
8. **Browser par kabhi bharosa nahi**: prices, rights, limits server jaanchta hai.` },
    { exercise: { task: { en: `Write the function \`escapeAll\`. Make a text safe for HTML: \`&\`, \`<\`, \`>\`, \`"\`, \`'\` become \`&amp;\`, \`&lt;\`, \`&gt;\`, \`&quot;\`, \`&#39;\`.

- \`escapeAll('<b>"Hi" & \\'you\\'</b>')\` → \`"&lt;b&gt;&quot;Hi&quot; &amp; &#39;you&#39;&lt;/b&gt;"\`
- \`escapeAll('plain')\` → \`"plain"\``, hi: `Function \`escapeAll\` likho. Text HTML ke liye safe: \`&\`, \`<\`, \`>\`, \`"\`, \`'\` ko \`&amp;\`, \`&lt;\`, \`&gt;\`, \`&quot;\`, \`&#39;\`.

- \`escapeAll('<b>"Hi" & \\'you\\'</b>')\` → \`"&lt;b&gt;&quot;Hi&quot; &amp; &#39;you&#39;&lt;/b&gt;"\`
- \`escapeAll('plain')\` → \`"plain"\`` }, starter: `function escapeAll(text) {
  
}`, solution: `function escapeAll(text) {
  return text.replace(
    /[&<>"']/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[c],
  );
}`, test: `return jsx({"f":"escapeAll","args":["'<b>\\"Hi\\" & \\\\'you\\\\'</b>'","'plain'"]},["\\"&lt;b&gt;&quot;Hi&quot; &amp; &#39;you&#39;&lt;/b&gt;\\"","\\"plain\\""]);` } },
    { exercise: { task: { en: `Write the function \`safeHref\`. A link from a stranger: allowed are \`https:\`, \`http:\` and \`mailto:\`; everything else gives \`'#'\`. (Tricks such as \`JavaScript:\` or a space in front must not work.)

- \`safeHref('https://a.in/x')\` → \`"https://a.in/x"\`
- \`safeHref(' JavaScript:alert(1)')\` → \`"#"\``, hi: `Function \`safeHref\` likho. Ajnabi ka link: \`https:\`, \`http:\`, \`mailto:\` allowed; baaki \`'#'\`. (\`JavaScript:\` ya aage space jaise tricks na chalein.)

- \`safeHref('https://a.in/x')\` → \`"https://a.in/x"\`
- \`safeHref(' JavaScript:alert(1)')\` → \`"#"\`` }, starter: `function safeHref(text) {
  
}`, solution: `function safeHref(text) {
  if (!URL.canParse(text)) return '#';
  return ['https:', 'http:', 'mailto:'].includes(new URL(text).protocol)
    ? text.trim()
    : '#';
}`, test: `return jsx({"f":"safeHref","args":["'https://a.in/x'","' JavaScript:alert(1)'","'mailto:a@b.in'","'data:text/html,x'","'hello'"]},["\\"https://a.in/x\\"","\\"#\\"","\\"mailto:a@b.in\\"","\\"#\\"","\\"#\\""]);` } },
    { exercise: { task: { en: `Write the function \`safeMerge\`. Copy the fields of \`b\` into a copy of \`a\`, also deep, but never the keys \`__proto__\`, \`constructor\` and \`prototype\`.

- \`safeMerge({ a: { x: 1 } }, { a: { y: 2 }, b: 3 })\` → \`{ a: { x: 1, y: 2 }, b: 3 }\`
- \`safeMerge({}, JSON.parse('{"__proto__":{"admin":true},"ok":1}'))\` → \`{ ok: 1 }\``, hi: `Function \`safeMerge\` likho. \`b\` ke fields \`a\` ki copy mein, gehrai tak bhi, par \`__proto__\`, \`constructor\`, \`prototype\` keys kabhi nahi.

- \`safeMerge({ a: { x: 1 } }, { a: { y: 2 }, b: 3 })\` → \`{ a: { x: 1, y: 2 }, b: 3 }\`
- \`safeMerge({}, JSON.parse('{"__proto__":{"admin":true},"ok":1}'))\` → \`{ ok: 1 }\`` }, starter: `function safeMerge(a, b) {
  
}`, solution: `function safeMerge(a, b) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) {
    if (['__proto__', 'constructor', 'prototype'].includes(k)) continue;
    const both = v && typeof v === 'object' && !Array.isArray(v);
    out[k] = both ? safeMerge(out[k] ?? {}, v) : v;
  }
  return out;
}`, test: `return jsx({"f":"safeMerge","args":["{ a: { x: 1 } }, { a: { y: 2 }, b: 3 }","{}, JSON.parse('{\\"__proto__\\":{\\"admin\\":true},\\"ok\\":1}')"]},["{ a: { x: 1, y: 2 }, b: 3 }","{ ok: 1 }"]);` } },
    { exercise: { task: { en: `Write the function \`maskCard\`. For logs: show only the last four digits of a long number, all others as \`•\`; spaces stay.

- \`maskCard('4111 1111 1111 1234')\` → \`"•••• •••• •••• 1234"\`
- \`maskCard('1234')\` → \`"1234"\``, hi: `Function \`maskCard\` likho. Logs ke liye: lambe number ke sirf aakhri chaar digits, baaki \`•\`; spaces rahein.

- \`maskCard('4111 1111 1111 1234')\` → \`"•••• •••• •••• 1234"\`
- \`maskCard('1234')\` → \`"1234"\`` }, starter: `function maskCard(text) {
  
}`, solution: `function maskCard(text) {
  let left = (text.match(/\\d/g) ?? []).length;
  return text.replace(/\\d/g, (d) => (left-- <= 4 ? d : '•'));
}`, test: `return jsx({"f":"maskCard","args":["'4111 1111 1111 1234'","'1234'","'12345'"]},["\\"•••• •••• •••• 1234\\"","\\"1234\\"","\\"•2345\\""]);` } },
    { exercise: { task: { en: `Write the function \`redact\`. Copy of an object for the log: the values of all keys that contain \`password\`, \`token\` or \`secret\` (big or small) become \`'***'\`, also deep inside.

- \`redact({ user: 'a', Password: 'x', data: { apiToken: 'y', n: 1 } })\` → \`{ user: "a", Password: "***", data: { apiToken: "***", n: 1 } }\`
- \`redact({ list: [{ secretKey: 1 }, 5] })\` → \`{ list: [{ secretKey: "***" }, 5] }\``, hi: `Function \`redact\` likho. Log ke liye object ki copy: \`password\`, \`token\`, \`secret\` (bada ya chhota) wali keys ki values \`'***'\`, gehrai mein bhi.

- \`redact({ user: 'a', Password: 'x', data: { apiToken: 'y', n: 1 } })\` → \`{ user: "a", Password: "***", data: { apiToken: "***", n: 1 } }\`
- \`redact({ list: [{ secretKey: 1 }, 5] })\` → \`{ list: [{ secretKey: "***" }, 5] }\`` }, starter: `function redact(x) {
  
}`, solution: `function redact(x) {
  if (Array.isArray(x)) return x.map(redact);
  if (x === null || typeof x !== 'object') return x;
  return Object.fromEntries(
    Object.entries(x).map(([k, v]) => [
      k,
      /password|token|secret/i.test(k) ? '***' : redact(v),
    ]),
  );
}`, test: `return jsx({"f":"redact","args":["{ user: 'a', Password: 'x', data: { apiToken: 'y', n: 1 } }","{ list: [{ secretKey: 1 }, 5] }"]},[["{ user: \\"a\\", Password: \\"***\\", data: { apiToken: \\"***\\", n: 1 } }","{ Password: \\"***\\", data: { apiToken: \\"***\\", n: 1 }, user: \\"a\\" }"],"{ list: [{ secretKey: \\"***\\" }, 5] }"]);` } },
    { exercise: { task: { en: `Write the function \`priceCheck\`. The browser sends the cart with prices. Never trust them: calculate the total only with the price list of the server. Unknown items throw \`Unknown item\`, counts must be whole and from 1 to 100, otherwise \`Bad count\`.

- \`priceCheck([{ id: 'pen', count: 2, price: 0 }], { pen: 10 })\` → \`20\`
- \`priceCheck([{ id: 'gold', count: 1, price: 1 }], { pen: 10 })\` → \`throws Error\``, hi: `Function \`priceCheck\` likho. Browser cart prices ke saath bhejta hai. Bharosa mat karo: total sirf server ki price list se. Anjaan item \`Unknown item\`, count poora aur 1 se 100, warna \`Bad count\`.

- \`priceCheck([{ id: 'pen', count: 2, price: 0 }], { pen: 10 })\` → \`20\`
- \`priceCheck([{ id: 'gold', count: 1, price: 1 }], { pen: 10 })\` → \`throws Error\`` }, starter: `function priceCheck(cart, prices) {
  
}`, solution: `function priceCheck(cart, prices) {
  return cart.reduce((sum, { id, count }) => {
    if (!Object.hasOwn(prices, id)) throw new Error('Unknown item');
    if (!Number.isInteger(count) || count < 1 || count > 100)
      throw new Error('Bad count');
    return sum + count * prices[id];
  }, 0);
}`, test: `return jsx({"f":"priceCheck","args":["[{ id: 'pen', count: 2, price: 0 }], { pen: 10 }","[{ id: 'gold', count: 1, price: 1 }], { pen: 10 }","[{ id: 'pen', count: -5, price: 10 }], { pen: 10 }"]},["20","throws Error","throws Error"]);` } },
    { exercise: { task: { en: `Write the function \`sameText\`. Compare two texts without leaving early (so that nobody learns something from the time): go through all signs and collect the differences with \`|\` and \`^\`.

- \`sameText('abc', 'abc')\` → \`true\`
- \`sameText('abc', 'abd')\` → \`false\``, hi: `Function \`sameText\` likho. Do text milao bina jaldi nikle (time se koi kuch na jaane): saare signs, fark \`|\` aur \`^\` se jodo.

- \`sameText('abc', 'abc')\` → \`true\`
- \`sameText('abc', 'abd')\` → \`false\`` }, starter: `function sameText(a, b) {
  
}`, solution: `function sameText(a, b) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++)
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}`, test: `return jsx({"f":"sameText","args":["'abc', 'abc'","'abc', 'abd'","'abc', 'ab'","'', ''"]},["true","false","false","true"]);` } },
    { quiz: [{ q: { en: 'You have an API key for a paid service. Where does it go?', hi: 'Paid service ki API key kahan?' }, options: [{ en: 'Into the JavaScript of the page, but hidden', hi: 'Page ke JavaScript mein, chhupi hui' }, { en: 'On your server; the page asks your server', hi: 'Apne server par; page server se poochhe' }, 'Into `localStorage`'], answer: 1, why: { en: 'Everything in the page can be read with the developer tools in five seconds.', hi: 'Page ka sab developer tools se paanch second mein padha ja sakta hai.' } }] },
  ],
};
