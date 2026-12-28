export default {
  id: 'js-br-pwa',
  title: { en: 'Offline and on the home screen: PWA', hi: 'Offline aur home screen par: PWA' },
  blocks: [
    { en: `A **Progressive Web App** is a website that can be installed, starts from the home screen and works without network. Three things make it:

1. \`https\`
2. A **manifest** (\`<link rel="manifest" href="app.webmanifest">\`): name, colours, icons, \`"display": "standalone"\`
3. A **service worker**: a program between page and network. It can answer requests from a cache.

\`\`\`
// in the page
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
\`\`\`

\`\`\`
// sw.js
const CACHE = 'v3';
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/', '/app.css', '/app.js'])));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
});
self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((hit) => hit ?? fetch(e.request)));
});
\`\`\`

Famous strategies: **cache first** (pictures, fonts), **network first** (news), **stale while revalidate** (show the old one at once, load the new one for next time). In the exercises you write them as functions, with a cache and a network that are handed in. So they can be tested without a real service worker.`, hi: `**Progressive Web App** wo website jo install ho, home screen se khule aur bina network chale. Teen cheezein:

1. \`https\`
2. **Manifest** (\`<link rel="manifest" href="app.webmanifest">\`): naam, rang, icons, \`"display": "standalone"\`
3. **Service worker**: page aur network ke beech ka program. Cache se jawab de sakta hai.

\`\`\`
// page mein
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
\`\`\`

\`\`\`
// sw.js
const CACHE = 'v3';
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/', '/app.css', '/app.js'])));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
});
self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((hit) => hit ?? fetch(e.request)));
});
\`\`\`

Mashhoor strategies: **cache first** (pictures, fonts), **network first** (news), **stale while revalidate** (purana turant dikhao, naya agli baar ke liye). Exercises mein inhe functions ki tarah likhte ho, cache aur network bahar se milte hain. Isse asli service worker ke bina test hota hai.` },
    { exercise: { task: { en: 'Write `cacheFirst(key, cache, load)`: `cache` is a `Map`. If the key is there, give it. Otherwise `await load(key)`, store and give it.', hi: '`cacheFirst(key, cache, load)` likho: `cache` ek `Map`. Key ho toh do. Warna `await load(key)`, store karo aur do.' }, starter: '', solution: `async function cacheFirst(key, cache, load) {
  if (cache.has(key)) return cache.get(key);
  const fresh = await load(key);
  cache.set(key, fresh);
  return fresh;
}`, test: `return jsx({"do":[["x","(async () => { const c = new Map(); let n = 0; const load = async (k) => { n++; return k.toUpperCase(); }; return [await cacheFirst('a', c, load), await cacheFirst('a', c, load), n]; })()"]]},["[\\"A\\", \\"A\\", 1]"]);` } },
    { exercise: { task: { en: 'Write `networkFirst(key, cache, load)`: try the network and store it; if it fails, give the cached value; if there is none, pass the error on.', hi: '`networkFirst(key, cache, load)` likho: pehle network aur store; fail ho toh cache wali value; wo bhi na ho toh error aage.' }, starter: '', solution: `async function networkFirst(key, cache, load) {
  try {
    const fresh = await load(key);
    cache.set(key, fresh);
    return fresh;
  } catch (error) {
    if (cache.has(key)) return cache.get(key);
    throw error;
  }
}`, test: `return jsx({"do":[["x","(async () => { const c = new Map(); const ok = async () => 'new'; const bad = async () => { throw new Error('offline'); }; const none = await networkFirst('x', c, bad).catch((e) => e.message); return [none, await networkFirst('x', c, ok), await networkFirst('x', c, bad)]; })()"]]},["[\\"offline\\", \\"new\\", \\"new\\"]"]);` } },
    { exercise: { task: { en: 'Write `staleWhileRevalidate(key, cache, load)`: a cached value is given **at once**, and a fresh one is loaded in the background and stored. Without a cached value: wait for the network.', hi: '`staleWhileRevalidate(key, cache, load)` likho: cache wali value **turant**, naya background mein load aur store. Cache na ho: network ka intezaar.' }, starter: '', solution: `async function staleWhileRevalidate(key, cache, load) {
  const loading = load(key).then((fresh) => {
    cache.set(key, fresh);
    return fresh;
  });
  if (cache.has(key)) {
    loading.catch(() => {});
    return cache.get(key);
  }
  return loading;
}`, test: `return jsx({"do":[["x","(async () => { const c = new Map([['a', 'old']]); const first = await staleWhileRevalidate('a', c, async () => 'new'); await new Promise((r) => setTimeout(r, 10)); return [first, c.get('a'), await staleWhileRevalidate('b', c, async () => 'b1')]; })()"],["x","(async () => { const c = new Map([['a', 'old']]); return staleWhileRevalidate('a', c, async () => { throw new Error('offline'); }); })()"]]},["[\\"old\\", \\"new\\", \\"b1\\"]","\\"old\\""]);` } },
    { exercise: { task: { en: `Write the function \`strategyFor\`. Choose for a request path: \`.png .jpg .webp .woff2 .css .js\` → \`'cache first'\`, paths with \`/api/\` → \`'network first'\`, everything else → \`'stale while revalidate'\`.

- \`strategyFor('/img/a.webp')\` → \`"cache first"\`
- \`strategyFor('/api/news')\` → \`"network first"\``, hi: `Function \`strategyFor\` likho. Request path ke liye chuno: \`.png .jpg .webp .woff2 .css .js\` → \`'cache first'\`, \`/api/\` wale → \`'network first'\`, baaki → \`'stale while revalidate'\`.

- \`strategyFor('/img/a.webp')\` → \`"cache first"\`
- \`strategyFor('/api/news')\` → \`"network first"\`` }, starter: `function strategyFor(path) {
  
}`, solution: `function strategyFor(path) {
  return /\\.(png|jpg|webp|woff2|css|js)$/.test(path)
    ? 'cache first'
    : path.includes('/api/')
      ? 'network first'
      : 'stale while revalidate';
}`, test: `return jsx({"f":"strategyFor","args":["'/img/a.webp'","'/api/news'","'/about'","'/app.js'"]},["\\"cache first\\"","\\"network first\\"","\\"stale while revalidate\\"","\\"cache first\\""]);` } },
    { exercise: { task: { en: `Write the function \`oldCaches\`. Which caches must be deleted? All that begin with \`prefix\` except the current one.

- \`oldCaches(['app-v1', 'app-v2', 'other', 'app-v3'], 'app-', 'app-v3')\` → \`["app-v1", "app-v2"]\`
- \`oldCaches([], 'a', 'a1')\` → \`[]\``, hi: `Function \`oldCaches\` likho. Kaunse caches delete hon? \`prefix\` se shuru saare, current chhodkar.

- \`oldCaches(['app-v1', 'app-v2', 'other', 'app-v3'], 'app-', 'app-v3')\` → \`["app-v1", "app-v2"]\`
- \`oldCaches([], 'a', 'a1')\` → \`[]\`` }, starter: `function oldCaches(names, prefix, current) {
  
}`, solution: `function oldCaches(names, prefix, current) {
  return names.filter((n) => n.startsWith(prefix) && n !== current);
}`, test: `return jsx({"f":"oldCaches","args":["['app-v1', 'app-v2', 'other', 'app-v3'], 'app-', 'app-v3'","[], 'a', 'a1'"]},["[\\"app-v1\\", \\"app-v2\\"]","[]"]);` } },
    { quiz: [{ q: { en: 'The page still shows the old version after an update. Typical reason?', hi: 'Update ke baad bhi purana version dikhta hai. Aam wajah?' }, options: [{ en: 'The service worker answers from the old cache', hi: 'Service worker purane cache se jawab deta hai' }, { en: 'The internet is slow', hi: 'Internet slow' }, { en: 'HTML cannot be updated', hi: 'HTML update nahi hota' }], answer: 0, why: { en: 'Give the cache a new name with each version and delete the old ones in `activate`.', hi: 'Har version par cache ka naya naam do aur purane `activate` mein delete karo.' } }] },
  ],
};
