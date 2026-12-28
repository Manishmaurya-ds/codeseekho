export default {
  id: 'js-br-url',
  title: { en: 'The address: URL, URLSearchParams, history', hi: 'Address: URL, URLSearchParams, history' },
  blocks: [
    { en: `The object \`URL\` takes an address apart: \`new URL('https://shop.in/list?color=red&page=2#top')\` has \`.host\`, \`.pathname\`, \`.searchParams\`, \`.hash\`. It also does the encoding of spaces and special signs for you. Never glue addresses together by hand.

\`location.href\` is the address of the page. \`location.assign(…)\` opens another one, \`location.reload()\` loads again.

Apps on **one** page (SPA) change the address without loading: \`history.pushState(state, '', '/product/7')\`. When the visitor presses "back", the event \`popstate\` comes. A **router** decides from the address which page is drawn.`, hi: `Object \`URL\` address ko tod kar deta hai: \`new URL('https://shop.in/list?color=red&page=2#top')\` mein \`.host\`, \`.pathname\`, \`.searchParams\`, \`.hash\`. Spaces aur special signs ki encoding bhi khud karta hai. Address kabhi haath se mat jodo.

\`location.href\` page ka address. \`location.assign(…)\` doosra kholta hai, \`location.reload()\` phir load.

**Ek** page wale apps (SPA) bina load ke address badalte hain: \`history.pushState(state, '', '/product/7')\`. "Back" dabane par event \`popstate\`. **Router** address se tay karta hai kaunsa page bane.` },
    { title: { en: 'Take apart and build', hi: 'Todna aur banana' }, code: `const url = new URL('https://shop.example/list?color=red&size=M&size=L#top');
console.log(url.host, url.pathname, url.hash);
console.log(url.searchParams.get('color'), url.searchParams.getAll('size'));

url.searchParams.set('q', 'tea & coffee');
url.searchParams.delete('size');
console.log(url.href);
console.log(new URL('../img/a.png', 'https://shop.example/list/red/').href);
console.log(URL.canParse('not an address'));` },
    { exercise: { task: { en: `Write the function \`queryToObject\`. \`'?a=1&b=2'\` → \`{ a: '1', b: '2' }\`.

- \`queryToObject('?a=1&b=2')\` → \`{ a: "1", b: "2" }\`
- \`queryToObject('')\` → \`{}\``, hi: `Function \`queryToObject\` likho. \`'?a=1&b=2'\` → \`{ a: '1', b: '2' }\`.

- \`queryToObject('?a=1&b=2')\` → \`{ a: "1", b: "2" }\`
- \`queryToObject('')\` → \`{}\`` }, starter: `function queryToObject(query) {
  
}`, solution: `function queryToObject(query) {
  return Object.fromEntries(new URLSearchParams(query));
}`, test: `return jsx({"f":"queryToObject","args":["'?a=1&b=2'","''","'?q=tea%20%26%20milk'"]},["{ a: \\"1\\", b: \\"2\\" }","{}","{ q: \\"tea & milk\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`addParams\`. Add an object of parameters to an address. Values that are \`null\` or \`undefined\` are left out.

- \`addParams('https://a.in/list', { page: 2, q: 'red shoes' })\` → \`"https://a.in/list?page=2&q=red+shoes"\`
- \`addParams('https://a.in/?x=1', { x: 5, y: null })\` → \`"https://a.in/?x=5"\``, hi: `Function \`addParams\` likho. Address mein parameters ka object jodo. \`null\` ya \`undefined\` values chhodo.

- \`addParams('https://a.in/list', { page: 2, q: 'red shoes' })\` → \`"https://a.in/list?page=2&q=red+shoes"\`
- \`addParams('https://a.in/?x=1', { x: 5, y: null })\` → \`"https://a.in/?x=5"\`` }, starter: `function addParams(address, params) {
  
}`, solution: `function addParams(address, params) {
  const url = new URL(address);
  for (const [k, v] of Object.entries(params)) {
    if (v != null) url.searchParams.set(k, v);
  }
  return url.href;
}`, test: `return jsx({"f":"addParams","args":["'https://a.in/list', { page: 2, q: 'red shoes' }","'https://a.in/?x=1', { x: 5, y: null }","'https://a.in/', {}"]},["\\"https://a.in/list?page=2&q=red+shoes\\"","\\"https://a.in/?x=5\\"","\\"https://a.in/\\""]);` } },
    { exercise: { task: { en: `Write the function \`domainOf\`. The host without \`www.\`, or null if it is no address.

- \`domainOf('https://www.example.org/a?b=1')\` → \`"example.org"\`
- \`domainOf('http://shop.example.in')\` → \`"shop.example.in"\``, hi: `Function \`domainOf\` likho. \`www.\` ke bina host, ya address na ho toh null.

- \`domainOf('https://www.example.org/a?b=1')\` → \`"example.org"\`
- \`domainOf('http://shop.example.in')\` → \`"shop.example.in"\`` }, starter: `function domainOf(text) {
  
}`, solution: `function domainOf(text) {
  return URL.canParse(text)
    ? new URL(text).hostname.replace(/^www\\./, '')
    : null;
}`, test: `return jsx({"f":"domainOf","args":["'https://www.example.org/a?b=1'","'http://shop.example.in'","'hello'"]},["\\"example.org\\"","\\"shop.example.in\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`isOutside\`. Does the link lead to another website than \`home\`? (Links such as \`/about\` stay here.)

- \`isOutside('/about', 'https://a.in/')\` → \`false\`
- \`isOutside('https://b.in/x', 'https://a.in/')\` → \`true\``, hi: `Function \`isOutside\` likho. Kya link \`home\` se alag website par le jaata hai? (\`/about\` jaise links yahin.)

- \`isOutside('/about', 'https://a.in/')\` → \`false\`
- \`isOutside('https://b.in/x', 'https://a.in/')\` → \`true\`` }, starter: `function isOutside(link, home) {
  
}`, solution: `function isOutside(link, home) {
  return new URL(link, home).origin !== new URL(home).origin;
}`, test: `return jsx({"f":"isOutside","args":["'/about', 'https://a.in/'","'https://b.in/x', 'https://a.in/'","'https://a.in/x', 'https://a.in/'","'#top', 'https://a.in/'"]},["false","true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`withoutTracking\`. Remove all parameters that begin with \`utm_\`.

- \`withoutTracking('https://a.in/?utm_source=mail&id=7&utm_medium=x')\` → \`"https://a.in/?id=7"\`
- \`withoutTracking('https://a.in/b?q=1')\` → \`"https://a.in/b?q=1"\``, hi: `Function \`withoutTracking\` likho. \`utm_\` se shuru saare parameters hatao.

- \`withoutTracking('https://a.in/?utm_source=mail&id=7&utm_medium=x')\` → \`"https://a.in/?id=7"\`
- \`withoutTracking('https://a.in/b?q=1')\` → \`"https://a.in/b?q=1"\`` }, starter: `function withoutTracking(address) {
  
}`, solution: `function withoutTracking(address) {
  const url = new URL(address);
  for (const key of [...url.searchParams.keys()])
    if (key.startsWith('utm_')) url.searchParams.delete(key);
  return url.href;
}`, test: `return jsx({"f":"withoutTracking","args":["'https://a.in/?utm_source=mail&id=7&utm_medium=x'","'https://a.in/b?q=1'"]},["\\"https://a.in/?id=7\\"","\\"https://a.in/b?q=1\\""]);` } },
    { exercise: { task: { en: `Write the function \`matchRoute\`. The heart of a router: pattern \`/product/:id\` and path \`/product/7\` give \`{ id: '7' }\`. No match: \`null\`.

- \`matchRoute('/product/:id', '/product/7')\` → \`{ id: "7" }\`
- \`matchRoute('/user/:name/post/:n', '/user/asha/post/3')\` → \`{ name: "asha", n: "3" }\``, hi: `Function \`matchRoute\` likho. Router ka dil: pattern \`/product/:id\` aur path \`/product/7\` se \`{ id: '7' }\`. Match nahi: \`null\`.

- \`matchRoute('/product/:id', '/product/7')\` → \`{ id: "7" }\`
- \`matchRoute('/user/:name/post/:n', '/user/asha/post/3')\` → \`{ name: "asha", n: "3" }\`` }, starter: `function matchRoute(pattern, path) {
  
}`, solution: `function matchRoute(pattern, path) {
  const a = pattern.split('/');
  const b = path.split('/');
  if (a.length !== b.length) return null;
  const params = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(':'))
      params[a[i].slice(1)] = decodeURIComponent(b[i]);
    else if (a[i] !== b[i]) return null;
  }
  return params;
}`, test: `return jsx({"f":"matchRoute","args":["'/product/:id', '/product/7'","'/user/:name/post/:n', '/user/asha/post/3'","'/about', '/about'","'/product/:id', '/cart/7'","'/product/:id', '/product/7/edit'"]},["{ id: \\"7\\" }",["{ name: \\"asha\\", n: \\"3\\" }","{ n: \\"3\\", name: \\"asha\\" }"],"{}","null","null"]);` } },
    { exercise: { task: { en: 'Build a **hash router**: on `hashchange` and at the start `#app` shows `Welcome` for `#/` or nothing, `All about tea` for `#/tea`, `Item 7` for `#/item/7`, otherwise `Not found`.', hi: '**Hash router** banao: `hashchange` par aur shuru mein `#app` dikhaye `Welcome` (`#/` ya kuch nahi), `All about tea` (`#/tea`), `Item 7` (`#/item/7`), warna `Not found`.' }, html: `<style data-cs>
@layer base {
  nav { display: flex; gap: 14px; padding: 12px; border-radius: 12px; background: #1f2a44; } nav a { color: #cfe0ff; } main { padding: 18px 4px; font-size: 20px; }
}
</style>
<nav><a href="#/">Home</a> <a href="#/tea">Tea</a> <a href="#/item/7">Item 7</a></nav><main id="app"></main>`, starter: '', solution: `function draw() {
  const path = location.hash.slice(1) || '/';
  const item = path.match(/^\\/item\\/(\\w+)$/);
  let text = 'Not found';
  if (path === '/') text = 'Welcome';
  else if (path === '/tea') text = 'All about tea';
  else if (item) text = \`Item \${item[1]}\`;
  document.querySelector('#app').textContent = text;
}
window.addEventListener('hashchange', draw);
draw();`, test: 'return jsx({"do":[["see","#app"],["click","a:nth-child(2)"],["wait","60"],["see","#app"],["click","a:nth-child(3)"],["wait","60"],["see","#app"]]},["\\"Welcome\\"","\\"All about tea\\"","\\"Item 7\\""]);' } },
    { quiz: [{ q: { en: 'Why does an app on one page call `history.pushState`?', hi: 'Ek page wala app `history.pushState` kyun bulata hai?' }, options: [{ en: 'So that the address fits, can be shared, and "back" works', hi: 'Taaki address sahi ho, share ho, aur "back" chale' }, { en: 'To load the page faster', hi: 'Page tez load ho' }, { en: 'To delete the history', hi: 'History delete ho' }], answer: 0, why: { en: 'Without it, "back" would leave the whole app.', hi: 'Iske bina "back" poora app chhod deta.' } }] },
  ],
};
