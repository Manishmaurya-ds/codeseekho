export default {
  id: 'js-timers',
  title: { en: 'Timers: later, and again and again', hi: 'Timers: baad mein, aur baar-baar' },
  blocks: [
    { en: `- \`setTimeout(fn, 1000)\`: once, after 1000 milliseconds
- \`setInterval(fn, 1000)\`: every second, until you stop it
- Both give a number. With it you stop them: \`clearTimeout(id)\`, \`clearInterval(id)\`

Timers are not exact: 1000 means "not before 1000". In background tabs browsers slow them down. For a clock always ask the real time (\`Date.now()\`) instead of counting the ticks. For animations there is \`requestAnimationFrame\`.

Two patterns every developer needs:

- **Debounce**: wait until somebody has stopped (typing), then act once.
- **Throttle**: act at most every x milliseconds (while scrolling).`, hi: `- \`setTimeout(fn, 1000)\`: ek baar, 1000 millisecond baad
- \`setInterval(fn, 1000)\`: har second, jab tak roko nahi
- Dono number dete hain. Usse rokte ho: \`clearTimeout(id)\`, \`clearInterval(id)\`

Timers exact nahi: 1000 matlab "1000 se pehle nahi". Background tabs mein browser dheema karta hai. Ghadi ke liye ticks ginne ki jagah asli time (\`Date.now()\`) poocho. Animations ke liye \`requestAnimationFrame\`.

Do patterns jo har developer ko chahiye:

- **Debounce**: ruko jab tak koi (likhna) band na kare, phir ek baar karo.
- **Throttle**: zyada se zyada har x millisecond ek baar (scroll karte waqt).` },
    { title: { en: 'A countdown', hi: 'Ulti ginti' }, code: `let n = 3;
const id = setInterval(() => {
  console.log(n);
  n--;
  if (n === 0) {
    clearInterval(id);
    console.log('Go!');
  }
}, 100);` },
    { exercise: { task: { en: 'Write `debounce(fn, ms)`: the new function waits until there was no call for `ms` milliseconds, then `fn` is called once with the last parameters.', hi: '`debounce(fn, ms)` likho: naya function ruke jab tak `ms` millisecond koi call na ho, phir `fn` ek baar aakhri parameters ke saath.' }, starter: '', solution: `function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}`, test: `return jsx({"do":[["x","(async () => { const l = []; const f = debounce((x) => l.push(x), 40); f(1); f(2); f(3); const now = l.length; await wait(120); return [now, l]; })()"],["x","(async () => { const l = []; const f = debounce((x) => l.push(x), 30); f('a'); await wait(90); f('b'); await wait(90); return l; })()"]]},["[0, [3]]","[\\"a\\", \\"b\\"]"]);` } },
    { exercise: { task: { en: 'Write `throttle(fn, ms)`: the first call goes through at once, further calls within `ms` are ignored.', hi: '`throttle(fn, ms)` likho: pehla call turant, `ms` ke andar ke baaki calls chhodo.' }, starter: '', solution: `function throttle(fn, ms) {
  let last = -Infinity;
  return (...args) => {
    const now = performance.now();
    if (now - last < ms) return;
    last = now;
    fn(...args);
  };
}`, test: 'return jsx({"do":[["x","(async () => { const l = []; const f = throttle((x) => l.push(x), 80); f(1); f(2); await wait(20); f(3); await wait(120); f(4); return l; })()"]]},["[1, 4]"]);' } },
    { exercise: { task: { en: 'Write `makeTimer()`: an object with `start()`, `stop()` and `ticks`. While it runs, `ticks` goes up by 1 every 20 ms. A second `start()` must not make it twice as fast.', hi: '`makeTimer()` likho: `start()`, `stop()`, `ticks` wala object. Chalte waqt har 20 ms `ticks` 1 badhe. Doosra `start()` dugna tez na kare.' }, starter: '', solution: `function makeTimer() {
  let id = null;
  const timer = {
    ticks: 0,
    start() {
      if (id !== null) return;
      id = setInterval(() => timer.ticks++, 20);
    },
    stop() {
      clearInterval(id);
      id = null;
    },
  };
  return timer;
}`, test: 'return jsx({"do":[["x","(async () => { const t = makeTimer(); t.start(); await wait(150); t.stop(); const a = t.ticks; await wait(80); return [a >= 2, t.ticks === a]; })()"],["x","(async () => { const a = makeTimer(), b = makeTimer(); a.start(); b.start(); b.start(); await wait(200); a.stop(); b.stop(); return b.ticks <= a.ticks * 1.6 + 1; })()","start() twice must not start two intervals","start() do baar se do interval na chalein"]]},["[true, true]","true"]);' } },
    { quiz: [{ q: { en: 'What do you use for a search field that asks the server while typing?', hi: 'Likhte-likhte server se poochne wale search field ke liye kya?' }, options: ['Debounce', 'Throttle', 'setInterval'], answer: 0, why: { en: 'Only when the person pauses, the question goes out.', hi: 'Jab vyakti ruke tabhi sawaal jaaye.' } }] },
  ],
};
