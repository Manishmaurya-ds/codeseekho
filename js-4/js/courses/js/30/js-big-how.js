export default {
  id: 'js-big-how',
  title: { en: 'How a big website works', hi: 'Badi website kaise kaam karti hai' },
  blocks: [
    { en: `You use Amazon, Flipkart, Instagram or YouTube every day. All of them consist of the **same seven parts**. In this section you build more than forty such websites yourself: small, but with the real ideas inside. Names, colours and pictures are our own: a logo or a design of a company must not be copied, an **idea** may be used by everybody.

| Part | What it does | Tools |
|---|---|---|
| Page (frontend) | shows and reacts | HTML, CSS, JavaScript, React |
| Server (backend) | rules, rights, prices | Node + Express, Python |
| Database | keeps everything | PostgreSQL, MySQL (SQL) |
| Cache | answers again without work | Redis |
| Search | finds text quickly | an inverted index, Elasticsearch |
| Files and CDN | pictures and videos near the user | S3, Cloudflare |
| Jobs and queues | mails, video conversion, later | Kafka, RabbitMQ |

**The way of a click**: page → \`fetch('/api/…')\` → load balancer (chooses a server) → server checks login and data → cache? otherwise database → JSON → the page draws it.

**How to build one**: 1. write down what the user can do; 2. the data (tables); 3. the rules as small functions; 4. the page; 5. the server; 6. put it online; 7. measure, then make it fast. In exactly this order the lessons go.`, hi: `Amazon, Flipkart, Instagram ya YouTube tum roz use karte ho. Sab **same saat hisson** se bane hain. Is section mein tum chaalis se zyada aisi websites khud banaoge: chhoti, par asli ideas ke saath. Naam, rang aur tasveerein apni hain: company ka logo ya design copy nahi kar sakte, **idea** sab use kar sakte hain.

| Hissa | Kya karta hai | Tools |
|---|---|---|
| Page (frontend) | dikhata aur react karta hai | HTML, CSS, JavaScript, React |
| Server (backend) | rules, rights, prices | Node + Express, Python |
| Database | sab sambhalta hai | PostgreSQL, MySQL (SQL) |
| Cache | bina kaam dobara jawab | Redis |
| Search | text jaldi dhoondhta hai | inverted index, Elasticsearch |
| Files aur CDN | photos, videos user ke paas | S3, Cloudflare |
| Jobs aur queues | mails, video conversion, baad mein | Kafka, RabbitMQ |

**Click ka raasta**: page → \`fetch('/api/…')\` → load balancer (server chunta hai) → server login aur data check → cache? warna database → JSON → page draw.

**Kaise banayein**: 1. user kya kar sakta hai likho; 2. data (tables); 3. rules chhote functions mein; 4. page; 5. server; 6. online daalo; 7. naapo, phir tez karo. Lessons isi order mein hain.` },
    { title: { en: 'The whole way in 30 lines', hi: 'Poora raasta 30 lines mein' }, code: `const database = { products: [{ id: 1, name: 'Lamp', price: 850 }] };
const cache = new Map();
let queries = 0;

function server(path) {
  const id = Number(path.split('/').at(-1));
  if (cache.has(id)) return { ...cache.get(id), from: 'cache' };
  queries++;
  const row = database.products.find((p) => p.id === id);
  if (!row) return { status: 404 };
  cache.set(id, row);
  return { ...row, from: 'database' };
}

console.log(server('/api/products/1'));
console.log(server('/api/products/1'));
console.log(server('/api/products/9'));
console.log(queries, 'queries');` },
    { how: { en: 'The second visitor gets the answer from the cache: no query. That is why big websites can serve millions of people.', hi: 'Doosre visitor ko jawab cache se: koi query nahi. Isliye badi websites lakhon logon ko sambhaal leti hain.' } },
    { exercise: { task: { en: `Write the function \`freestServer\`. A load balancer: \`servers\` is a list of \`{ name, open }\` (open requests). Give the name of the server with the fewest; equal: the first. Empty list: \`'down'\`.

- \`freestServer([{ name: 'a', open: 5 }, { name: 'b', open: 2 }, { name: 'c', open: 2 }])\` → \`"b"\`
- \`freestServer([])\` → \`"down"\``, hi: `Function \`freestServer\` likho. Load balancer: \`servers\` list \`{ name, open }\` (khuli requests). Sabse kam wale ka naam do; barabar: pehla. Khaali list: \`'down'\`.

- \`freestServer([{ name: 'a', open: 5 }, { name: 'b', open: 2 }, { name: 'c', open: 2 }])\` → \`"b"\`
- \`freestServer([])\` → \`"down"\`` }, starter: `function freestServer(servers) {
  
}`, solution: `function freestServer(servers) {
  return (
    servers.reduce(
      (best, s) => (!best || s.open < best.open ? s : best),
      null,
    )?.name ?? 'down'
  );
}`, test: `return jsx({"f":"freestServer","args":["[{ name: 'a', open: 5 }, { name: 'b', open: 2 }, { name: 'c', open: 2 }]","[]"]},["\\"b\\"","\\"down\\""]);` } },
    { exercise: { task: { en: `Write the function \`shardOf\`. Very big tables are divided over several databases. Write the choice: add the character codes of the user id (a text) and take the remainder by \`n\`.

- \`shardOf('user42', 4)\` → \`1\`
- \`shardOf('asha', 4)\` → \`1\``, hi: `Function \`shardOf\` likho. Bahut badi tables kai databases mein baant di jaati hain. Choice likho: user id (text) ke character codes jodo, \`n\` se remainder.

- \`shardOf('user42', 4)\` → \`1\`
- \`shardOf('asha', 4)\` → \`1\`` }, starter: `function shardOf(id, n) {
  
}`, solution: `function shardOf(id, n) {
  return [...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % n;
}`, test: `return jsx({"f":"shardOf","args":["'user42', 4","'asha', 4","'user42', 8"]},["1","1","5"]);` } },
    { exercise: { task: { en: `Write the function \`cacheKeep\`. A cache with room for \`size\` keys. \`requests\` is a list of keys. Which keys are inside at the end (oldest use first)? A hit makes a key new again; if it is full, the key goes that was not used for the longest time.

- \`cacheKeep(['a', 'b', 'a', 'c', 'd'], 3)\` → \`["a", "c", "d"]\`
- \`cacheKeep(['x', 'x'], 1)\` → \`["x"]\``, hi: `Function \`cacheKeep\` likho. Cache mein \`size\` keys ki jagah. \`requests\` keys ki list. Ant mein andar kaunsi keys (sabse purana use pehle)? Hit key ko phir naya karta hai; full ho toh sabse lambe time se unused key jaaye.

- \`cacheKeep(['a', 'b', 'a', 'c', 'd'], 3)\` → \`["a", "c", "d"]\`
- \`cacheKeep(['x', 'x'], 1)\` → \`["x"]\`` }, starter: `function cacheKeep(requests, size) {
  
}`, solution: `function cacheKeep(requests, size) {
  const keys = new Set();
  for (const key of requests) {
    keys.delete(key);
    keys.add(key);
    if (keys.size > size) keys.delete(keys.values().next().value);
  }
  return [...keys];
}`, test: `return jsx({"f":"cacheKeep","args":["['a', 'b', 'a', 'c', 'd'], 3","['x', 'x'], 1","[], 2"]},["[\\"a\\", \\"c\\", \\"d\\"]","[\\"x\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`serversNeeded\`. How many servers does a website need? \`visitors\` per day, each makes \`clicks\` requests; the busiest second has 10 times the average; one server does \`perSecond\`. Round up, at least 2 (one may break).

- \`serversNeeded(100000, 20, 100)\` → \`3\`
- \`serversNeeded(5000000, 30, 200)\` → \`87\``, hi: `Function \`serversNeeded\` likho. Website ko kitne servers? \`visitors\` per day, har ek \`clicks\` requests; sabse busy second average ka 10 guna; ek server \`perSecond\`. Upar round, kam se kam 2 (ek toot sakta hai).

- \`serversNeeded(100000, 20, 100)\` → \`3\`
- \`serversNeeded(5000000, 30, 200)\` → \`87\`` }, starter: `function serversNeeded(visitors, clicks, perSecond) {
  
}`, solution: `function serversNeeded(visitors, clicks, perSecond) {
  return Math.max(
    2,
    Math.ceil((((visitors * clicks) / 86400) * 10) / perSecond),
  );
}`, test: 'return jsx({"f":"serversNeeded","args":["100000, 20, 100","5000000, 30, 200","10, 1, 100"]},["3","87","2"]);' } },
    { quiz: [{ q: { en: 'Why does the page not talk to the database directly?', hi: 'Page seedha database se baat kyun nahi karta?' }, options: [{ en: 'The database speaks only Python', hi: 'Database sirf Python samajhta hai' }, { en: 'Everybody can read and change the code of a page; rights and prices must be checked where the user cannot reach', hi: 'Page ka code koi bhi padh aur badal sakta hai; rights aur prices wahan check hon jahan user na pahunche' }, { en: 'It would be too fast', hi: 'Bahut tez ho jaata' }], answer: 1, why: { en: 'Never trust the browser: the server checks everything again.', hi: 'Browser par kabhi bharosa nahi: server sab dobara check karta hai.' } }] },
  ],
};
