export default {
  id: 'js-async-iter',
  title: { en: 'Streams of values: for await', hi: 'Values ki dhaara: for await' },
  blocks: [
    { en: `Some things arrive bit by bit: lines of a big file, messages of a chat, pages of a list. For this there are **async iterators**: like normal ones, but \`next()\` gives a promise. You go through them with \`for await (const x of source)\`, and you make them with \`async function*\`.

The practical part: whoever receives decides the speed. The next page is loaded only when it is asked for.`, hi: `Kuch cheezein thoda-thoda aati hain: badi file ki lines, chat ke messages, list ke pages. Iske liye **async iterators**: normal jaise, par \`next()\` promise deta hai. \`for await (const x of source)\` se ghoomo, \`async function*\` se banao.

Kaam ki baat: lene wala speed tay karta hai. Agla page tabhi load hota hai jab maanga jaaye.` },
    { title: { en: 'Page after page', hi: 'Page ke baad page' }, code: `const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function loadPage(n) { await wait(20); return n <= 3 ? [\`item \${n}a\`, \`item \${n}b\`] : []; }

async function* allItems() {
  for (let n = 1; ; n++) {
    const page = await loadPage(n);
    if (!page.length) return;
    yield* page;
  }
}
for await (const item of allItems()) {
  console.log(item);
  if (item === 'item 2a') break;     // page 3 is never loaded
}
console.log(await Array.fromAsync(allItems()));` },
    { exercise: { task: { en: 'Write the async generator `ticks(n, ms)`: yields 1 … n, with a pause of `ms` before each.', hi: 'Async generator `ticks(n, ms)`: 1 … n yield kare, har ek se pehle `ms` pause.' }, starter: '', solution: `async function* ticks(n, ms) {
  for (let i = 1; i <= n; i++) {
    await new Promise((resolve) => setTimeout(resolve, ms));
    yield i;
  }
}`, test: 'return jsx({"do":[["x","(async () => { const l = []; for await (const x of ticks(3, 3)) l.push(x); return l; })()"]],"src":[["/async\\\\s+function\\\\s*\\\\*/","Write async function*","async function* likho"]]},["[1, 2, 3]"]);' } },
    { exercise: { task: { en: 'Write `collect(source, max)`: collects at most `max` values of an async source in a list and then stops asking.', hi: '`collect(source, max)` likho: async source ki zyada se zyada `max` values list mein, phir maangna band.' }, starter: '', solution: `async function collect(source, max) {
  const list = [];
  if (max <= 0) return list;
  for await (const x of source) {
    list.push(x);
    if (list.length >= max) break;
  }
  return list;
}`, test: `return jsx({"do":[["x","(async () => { let asked = 0; async function* g() { while (true) yield ++asked; } return [await collect(g(), 3), asked]; })()"],["x","collect((async function* () { yield 'a'; })(), 5)"]]},["[[1, 2, 3], 3]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: 'Write `mapAsync(source, fn)` as an async generator: changes every value of an async source with `fn` (which may be async).', hi: '`mapAsync(source, fn)` async generator: async source ki har value `fn` se badle (jo async ho sakta hai).' }, starter: '', solution: `async function* mapAsync(source, fn) {
  for await (const x of source) yield await fn(x);
}`, test: 'return jsx({"do":[["x","(async () => { async function* g() { yield 1; yield 2; } const l = []; for await (const x of mapAsync(g(), async (n) => n * 5)) l.push(x); return l; })()"]]},["[5, 10]"]);' } },
    { exercise: { task: { en: 'Write `channel()`: an object with `send(value)`, `close()` that can be used in `for await`. Values that were sent before anybody listens are kept.', hi: '`channel()` likho: `send(value)`, `close()` wala object jo `for await` mein chale. Sunne se pehle bheji values rakhi jaayein.' }, starter: '', solution: `function channel() {
  const values = [];
  let wake = null;
  let closed = false;
  return {
    send(value) {
      values.push(value);
      wake?.();
    },
    close() {
      closed = true;
      wake?.();
    },
    async *[Symbol.asyncIterator]() {
      while (true) {
        while (values.length) yield values.shift();
        if (closed) return;
        await new Promise((resolve) => {
          wake = resolve;
        });
      }
    },
  };
}`, test: `return jsx({"do":[["x","(async () => { const c = channel(); c.send('a'); setTimeout(() => { c.send('b'); c.close(); }, 10); const l = []; for await (const x of c) l.push(x); return l; })()"]]},["[\\"a\\", \\"b\\"]"]);` } },
  ],
};
