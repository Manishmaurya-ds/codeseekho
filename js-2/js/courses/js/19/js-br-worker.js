export default {
  id: 'js-br-worker',
  title: { en: 'Web Workers: work in the background', hi: 'Web Workers: background mein kaam' },
  blocks: [
    { en: `JavaScript has one main thread. While it calculates for 2 seconds, nothing on the page reacts. A **worker** is a second program in the background. It has no DOM; both sides send messages:

\`\`\`
// main program
const worker = new Worker('worker.js');
worker.postMessage(40);
worker.onmessage = (e) => console.log(e.data);

// worker.js
onmessage = (e) => postMessage(heavy(e.data));
\`\`\`

- Messages are **copied** (structured clone). Big \`ArrayBuffer\`s can be handed over without copying: \`postMessage(buffer, [buffer])\`.
- \`worker.terminate()\` ends it.
- A worker from a text: \`new Worker(URL.createObjectURL(new Blob([code])))\`, as below.
- **SharedWorker**: for several tabs. **Service worker**: between page and network, for offline apps (next lesson).

No worker needed for short things: cut long work into pieces and let the browser breathe in between: \`await scheduler.yield()\` or \`await new Promise(requestAnimationFrame)\`.`, hi: `JavaScript ka ek main thread hai. Wo 2 second calculate kare toh page kuch nahi sunta. **Worker** background mein doosra program hai. Uske paas DOM nahi; dono messages bhejte hain:

\`\`\`
// main program
const worker = new Worker('worker.js');
worker.postMessage(40);
worker.onmessage = (e) => console.log(e.data);

// worker.js
onmessage = (e) => postMessage(heavy(e.data));
\`\`\`

- Messages **copy** hote hain (structured clone). Bade \`ArrayBuffer\` bina copy ke: \`postMessage(buffer, [buffer])\`.
- \`worker.terminate()\` khatam karta hai.
- Text se worker: \`new Worker(URL.createObjectURL(new Blob([code])))\`, jaise neeche.
- **SharedWorker**: kai tabs ke liye. **Service worker**: page aur network ke beech, offline apps ke liye (agla lesson).

Chhote kaam ke liye worker nahi: lambe kaam ko tukdon mein baanto aur beech mein browser ko saans lene do: \`await scheduler.yield()\` ya \`await new Promise(requestAnimationFrame)\`.` },
    { title: { en: 'Primes in the background', hi: 'Background mein primes' }, code: `const code = \`
  onmessage = (e) => {
    let n = 0;
    for (let i = 2; i <= e.data; i++) {
      let prime = true;
      for (let j = 2; j * j <= i; j++) if (i % j === 0) { prime = false; break; }
      if (prime) n++;
    }
    postMessage(n);
  };\`;
const worker = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
worker.onmessage = (e) => { console.log('primes:', e.data); worker.terminate(); };
worker.postMessage(20000);
console.log('the page goes on at once');` },
    { exercise: { task: { en: 'Write `inWorker(fn, value)`: runs a (pure) function in a worker and gives its result as a promise. The text of a function is `fn.toString()`.', hi: '`inWorker(fn, value)` likho: (pure) function worker mein chalaye, result promise mein. Function ka text `fn.toString()`.' }, starter: '', solution: `function inWorker(fn, value) {
  return new Promise((resolve, reject) => {
    const code = \`onmessage = (e) => postMessage((\${fn})(e.data));\`;
    const worker = new Worker(
      URL.createObjectURL(new Blob([code], { type: 'text/javascript' })),
    );
    worker.onmessage = (e) => {
      worker.terminate();
      resolve(e.data);
    };
    worker.onerror = (e) => {
      worker.terminate();
      reject(new Error(e.message));
    };
    worker.postMessage(value);
  });
}`, test: 'return jsx({"do":[["x","inWorker((n) => n * 2, 21)"],["x","inWorker((list) => list.map((x) => x ** 2).reduce((a, b) => a + b), [1, 2, 3])"]]},["42","14"]);' } },
    { exercise: { task: { en: 'Write `inPieces(list, work, size)`: calls `work(item)` for everything, but after each `size` items lets the browser breathe (`setTimeout` 0). Gives a promise with all results.', hi: '`inPieces(list, work, size)` likho: sab ke liye `work(item)`, par har `size` items ke baad browser ko saans (`setTimeout` 0). Saare results ka promise.' }, starter: '', solution: `async function inPieces(list, work, size) {
  const results = [];
  for (let i = 0; i < list.length; i++) {
    if (i && i % size === 0)
      await new Promise((done) => setTimeout(done, 0));
    results.push(work(list[i]));
  }
  return results;
}`, test: 'return jsx({"do":[["x","inPieces([1, 2, 3, 4, 5], (x) => x * 10, 2)"],["x","(async () => { let ticks = 0; const t = setInterval(() => ticks++, 0); await inPieces([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], (x) => x, 1); clearInterval(t); return ticks > 0; })()","The browser gets time in between","Beech mein browser ko time milta hai"]]},["[10, 20, 30, 40, 50]","true"]);' } },
    { quiz: [{ q: { en: 'What can a worker **not** do?', hi: 'Worker kya **nahi** kar sakta?' }, options: [{ en: 'Calculate', hi: 'Calculate' }, { en: 'Change the page with `document.querySelector`', hi: '`document.querySelector` se page badalna' }, { en: 'Use `fetch`', hi: '`fetch`' }], answer: 1, why: { en: 'It sends its result, and the main program changes the page.', hi: 'Wo result bhejta hai, main program page badalta hai.' } }] },
  ],
};
