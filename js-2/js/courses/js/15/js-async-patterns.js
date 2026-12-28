export default {
  id: 'js-async-patterns',
  title: { en: 'Patterns: retry, limit, queue, cancel', hi: 'Patterns: retry, limit, queue, cancel' },
  blocks: [
    { en: `Networks fail, servers are slow, people click five times. These patterns are the daily bread of professionals:

- **Retry with growing pauses** (backoff): try again after 100, 200, 400 ms …
- **Limit**: at most 3 requests at the same time
- **Cancel**: \`AbortController\` gives a \`signal\`; \`controller.abort()\` tells everybody who listens to stop. \`fetch(url, { signal })\` understands it.
- **Only the last one counts**: when somebody types quickly, an old slow answer must not overwrite the new one.`, hi: `Network fail hota hai, server slow, log paanch baar click karte hain. Ye patterns professionals ki roz ki roti hain:

- **Retry badhte pause ke saath** (backoff): 100, 200, 400 ms baad phir …
- **Limit**: ek saath zyada se zyada 3 requests
- **Cancel**: \`AbortController\` \`signal\` deta hai; \`controller.abort()\` sab sunne walon ko rokta hai. \`fetch(url, { signal })\` samajhta hai.
- **Sirf aakhri gine**: koi tezi se likhe toh purana slow jawab naye ko na mitaaye.` },
    { title: { en: 'Stop, please', hi: 'Ruko, please' }, code: `function work(signal) {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => resolve('finished'), 200);
    signal.addEventListener('abort', () => { clearTimeout(id); reject(signal.reason); });
  });
}
const controller = new AbortController();
setTimeout(() => controller.abort(new Error('changed my mind')), 50);
try { console.log(await work(controller.signal)); }
catch (error) { console.log(error.message, controller.signal.aborted); }` },
    { exercise: { task: { en: 'Write `retry(fn, times, pause)`: calls the async `fn`; if it fails, it waits `pause` ms and tries again, up to `times` tries in all. The pause doubles each time. After the last one the error goes out.', hi: '`retry(fn, times, pause)` likho: async `fn` bulaye; fail ho toh `pause` ms ruke, phir try, kul `times` baar. Pause har baar dugna. Aakhri ke baad error bahar.' }, starter: '', solution: `async function retry(fn, times, pause) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i >= times) throw error;
      await new Promise((resolve) => setTimeout(resolve, pause));
      pause *= 2;
    }
  }
}`, test: `return jsx({"do":[["x","(async () => { let n = 0; const r = await retry(async () => { if (++n < 3) throw new Error('x'); return 'ok'; }, 5, 5); return [r, n]; })()"],["x","(async () => { let n = 0; try { await retry(async () => { n++; throw new Error('never'); }, 3, 2); } catch (e) { return [e.message, n]; } })()"]]},["[\\"ok\\", 3]","[\\"never\\", 3]"]);` } },
    { exercise: { task: { en: 'Write `mapLimit(list, limit, fn)`: like `map` with an async function, but at most `limit` run at the same time. Results in the order of the list.', hi: '`mapLimit(list, limit, fn)` likho: async function wala `map`, par ek saath zyada se zyada `limit`. Results list ke order mein.' }, starter: '', solution: `async function mapLimit(list, limit, fn) {
  const results = new Array(list.length);
  let next = 0;
  const worker = async () => {
    while (next < list.length) {
      const i = next++;
      results[i] = await fn(list[i]);
    }
  };
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}`, test: 'return jsx({"do":[["x","mapLimit([3, 1, 2], 2, async (n) => { await wait(n * 5); return n * 10; })"],["x","(async () => { let now = 0, most = 0; await mapLimit([1, 2, 3, 4, 5, 6], 2, async () => { now++; most = Math.max(most, now); await wait(5); now--; }); return most; })()"]]},["[30, 10, 20]","2"]);' } },
    { exercise: { task: { en: 'Write `latestOnly(fn)`: the new async function gives the result of `fn`, but if a newer call was made in the meantime, it gives `null`.', hi: '`latestOnly(fn)` likho: naya async function `fn` ka result de, par beech mein naya call ho gaya ho toh `null`.' }, starter: '', solution: `function latestOnly(fn) {
  let last = 0;
  return async (...args) => {
    const me = ++last;
    const result = await fn(...args);
    return me === last ? result : null;
  };
}`, test: `return jsx({"do":[["x","(async () => { const f = latestOnly(async (t, ms) => { await wait(ms); return t; }); return Promise.all([f('old', 40), f('new', 5)]); })()"],["x","(async () => { const f = latestOnly(async (x) => x); return [await f(1), await f(2)]; })()"]]},["[null, \\"new\\"]","[1, 2]"]);` } },
    { exercise: { task: { en: 'Write the class `TaskQueue`: `add(fn)` gives a promise for the result of the async `fn`; the tasks run strictly one after the other. A failed task does not stop the others.', hi: 'Class `TaskQueue`: `add(fn)` async `fn` ke result ka promise de; tasks bilkul ek ke baad ek. Fail hua task baaki ko na roke.' }, starter: '', solution: `class TaskQueue {
  #last = Promise.resolve();
  add(fn) {
    const result = this.#last.then(() => fn());
    this.#last = result.catch(() => {});
    return result;
  }
}`, test: `return jsx({"do":[["x","(async () => { const q = new TaskQueue(), l = []; const a = q.add(async () => { l.push('a1'); await wait(20); l.push('a2'); return 1; }); const b = q.add(async () => { l.push('b'); return 2; }); return [await a, await b, l]; })()"],["x","(async () => { const q = new TaskQueue(); const a = q.add(async () => { throw new Error('x'); }).catch((e) => e.message); const b = q.add(async () => 'fine'); return [await a, await b]; })()"]]},["[1, 2, [\\"a1\\", \\"a2\\", \\"b\\"]]","[\\"x\\", \\"fine\\"]"]);` } },
    { exercise: { task: { en: 'Write `cachedLoader(load)`: loads each key only once, also when two requests come at the same time. If loading fails, the next call tries again.', hi: '`cachedLoader(load)` likho: har key ek hi baar load ho, do requests ek saath aayein tab bhi. Load fail ho toh agla call phir try kare.' }, starter: '', solution: `function cachedLoader(load) {
  const cache = new Map();
  return (key) => {
    if (!cache.has(key)) {
      const promise = load(key).catch((error) => {
        cache.delete(key);
        throw error;
      });
      cache.set(key, promise);
    }
    return cache.get(key);
  };
}`, test: `return jsx({"do":[["x","(async () => { let n = 0; const f = cachedLoader(async (k) => { n++; await wait(5); return k + '!'; }); return [await Promise.all([f('a'), f('a')]), await f('a'), n]; })()"],["x","(async () => { let n = 0; const f = cachedLoader(async () => { if (++n === 1) throw new Error('x'); return 'ok'; }); const a = await f('k').catch(() => 'failed'); return [a, await f('k')]; })()"]]},["[[\\"a!\\", \\"a!\\"], \\"a!\\", 1]","[\\"failed\\", \\"ok\\"]"]);` } },
    { exercise: { task: { en: 'Write `poll(ask, ms, times)`: calls the async `ask()` every `ms` ms until it gives something truthy and gives this; after `times` tries null.', hi: '`poll(ask, ms, times)` likho: async `ask()` har `ms` ms bulaye jab tak kuch truthy na de; `times` baar ke baad null.' }, starter: '', solution: `async function poll(ask, ms, times) {
  for (let i = 0; i < times; i++) {
    const result = await ask();
    if (result) return result;
    await new Promise((resolve) => setTimeout(resolve, ms));
  }
  return null;
}`, test: `return jsx({"do":[["x","(() => { let n = 0; return poll(async () => (++n === 3 ? 'ready' : false), 3, 10); })()"],["x","(async () => (await poll(async () => 0, 2, 3)) === null)()"]]},["\\"ready\\"","true"]);` } },
  ],
};
