export default {
  id: 'js-br-idb',
  title: { en: 'IndexedDB: a real database in the browser', hi: 'IndexedDB: browser mein asli database' },
  blocks: [
    { en: `For thousands of entries, pictures and offline apps there is **IndexedDB**. It has databases, in them **stores** (like tables), in them objects with a **key**, and **indexes** for searching.

It works with events, not with promises:

1. \`indexedDB.open('shop', 1)\` – a name and a version number
2. \`upgradeneeded\`: runs only for a new version. Only here you create stores.
3. \`success\`: \`request.result\` is the database
4. Everything happens in a **transaction**: \`db.transaction('items', 'readwrite')\`. It succeeds completely or not at all.

Because the events are long-winded, everybody writes a small helper that makes a promise from a request. That is the exercise below. (In the lessons a stand-in in memory is used; the calls are the same.)`, hi: `Hazaaron entries, pictures, offline apps ke liye **IndexedDB**. Usme databases, unme **stores** (tables jaise), unme **key** wale objects, aur dhoondhne ke liye **indexes**.

Events se chalta hai, promises se nahi:

1. \`indexedDB.open('shop', 1)\` – naam aur version number
2. \`upgradeneeded\`: sirf naye version par. Stores sirf yahan bante hain.
3. \`success\`: \`request.result\` database hai
4. Sab **transaction** mein: \`db.transaction('items', 'readwrite')\`. Poora hota hai ya bilkul nahi.

Events lambe hain, isliye sab ek chhota helper likhte hain jo request se promise banata hai. Neeche wahi exercise. (Lessons mein memory wala stand-in hai; calls same.)` },
    { title: { en: 'Store and read', hi: 'Store karo aur padho' }, code: `const request = indexedDB.open('shop', 1);
request.onupgradeneeded = () => {
  const store = request.result.createObjectStore('items', { keyPath: 'id', autoIncrement: true });
  store.createIndex('byCity', 'city');
};
request.onsuccess = () => {
  const db = request.result;
  const tx = db.transaction('items', 'readwrite');
  const store = tx.objectStore('items');
  store.add({ name: 'Lamp', city: 'Pune' });
  store.add({ name: 'Mug', city: 'Goa' });
  store.add({ name: 'Rug', city: 'Pune' });
  tx.oncomplete = () => {
    const read = db.transaction('items').objectStore('items');
    read.getAll().onsuccess = (e) => console.log(e.target.result);
    read.index('byCity').getAll('Pune').onsuccess = (e) => console.log(e.target.result.map((x) => x.name));
  };
};` },
    { exercise: { task: { en: 'Write `promised(request)`: a promise that is fulfilled with `request.result` or rejected with `request.error`.', hi: '`promised(request)` likho: promise jo `request.result` se poora ho ya `request.error` se reject.' }, starter: '', solution: `function promised(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}`, test: `return jsx({"do":[["x","(async () => { const r = indexedDB.open('t1', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); const db = await promised(r); const s = db.transaction('s', 'readwrite').objectStore('s'); await promised(s.put('hi', 1)); return promised(s.get(1)); })()"],["x","(async () => { const r = indexedDB.open('t1', 1); const db = await promised(r); const s = db.transaction('s', 'readwrite').objectStore('s'); return promised(s.add('x', 1)).catch((e) => e.name); })()"]]},["\\"hi\\"","\\"ConstraintError\\""]);` } },
    { exercise: { task: { en: 'Write a small notebook on top of it: `openNotes()` (database `notes`, version 1, store `notes`, key `id` automatic), `addNote(db, text)` (gives the new id) and `allNotes(db)`. All give promises.', hi: 'Uske upar chhoti notebook: `openNotes()` (database `notes`, version 1, store `notes`, key `id` automatic), `addNote(db, text)` (nayi id de), `allNotes(db)`. Sab promises.' }, starter: '', solution: `const promised = (request) =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
function openNotes() {
  const request = indexedDB.open('notes', 1);
  request.onupgradeneeded = () =>
    request.result.createObjectStore('notes', {
      keyPath: 'id',
      autoIncrement: true,
    });
  return promised(request);
}
const addNote = (db, text) =>
  promised(
    db.transaction('notes', 'readwrite').objectStore('notes').add({ text }),
  );
const allNotes = (db) =>
  promised(db.transaction('notes').objectStore('notes').getAll());`, test: `return jsx({"do":[["x","(async () => { const db = await openNotes(); const a = await addNote(db, 'Milk'); const b = await addNote(db, 'Tea'); return [a, b, await allNotes(db)]; })()"]]},[["[1, 2, [{ text: \\"Milk\\", id: 1 }, { text: \\"Tea\\", id: 2 }]]","[1, 2, [{ id: 1, text: \\"Milk\\" }, { id: 2, text: \\"Tea\\" }]]"]]);` } },
    { exercise: { task: { en: 'Write `cheaperThan(db, max)`: all products with a price below `max` with the index `byPrice` of the store `products` and `IDBKeyRange.upperBound(max, true)`. The database is prepared by `prepare()`.', hi: '`cheaperThan(db, max)` likho: `max` se kam price ke saare products, store `products` ke index `byPrice` aur `IDBKeyRange.upperBound(max, true)` se. Database `prepare()` banata hai.' }, starter: `function prepare() {
  return new Promise((resolve) => {
    const r = indexedDB.open('shop2', 1);
    r.onupgradeneeded = () => {
      const s = r.result.createObjectStore('products', { keyPath: 'name' });
      s.createIndex('byPrice', 'price');
      for (const [name, price] of [
        ['Lamp', 850],
        ['Pen', 10],
        ['Mug', 240],
      ])
        s.add({ name, price });
    };
    r.onsuccess = () => resolve(r.result);
  });
}
// Your function:`, solution: `function prepare() {
  return new Promise((resolve) => {
    const r = indexedDB.open('shop2', 1);
    r.onupgradeneeded = () => {
      const s = r.result.createObjectStore('products', { keyPath: 'name' });
      s.createIndex('byPrice', 'price');
      for (const [name, price] of [
        ['Lamp', 850],
        ['Pen', 10],
        ['Mug', 240],
      ])
        s.add({ name, price });
    };
    r.onsuccess = () => resolve(r.result);
  });
}
// Your function:
function cheaperThan(db, max) {
  return new Promise((resolve, reject) => {
    const index = db
      .transaction('products')
      .objectStore('products')
      .index('byPrice');
    const request = index.getAll(IDBKeyRange.upperBound(max, true));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}`, test: 'return jsx({"do":[["x","(async () => { const db = await prepare(); return [(await cheaperThan(db, 850)).map((p) => p.name), await cheaperThan(db, 5)]; })()"]]},["[[\\"Pen\\", \\"Mug\\"], []]"]);' } },
    { quiz: [{ q: { en: 'Where may you create a store?', hi: 'Store kahan bana sakte ho?' }, options: [{ en: 'Only in `upgradeneeded`', hi: 'Sirf `upgradeneeded` mein' }, { en: 'Everywhere', hi: 'Kahin bhi' }, { en: 'In `success`', hi: '`success` mein' }], answer: 0, why: { en: 'To change the structure later you open the database with a higher version.', hi: 'Baad mein structure badalne ke liye bade version se kholo.' } }] },
  ],
};
