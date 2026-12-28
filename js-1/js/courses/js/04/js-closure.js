export default {
  id: 'js-closure',
  title: { en: 'Closures: functions with a memory', hi: 'Closures: yaad rakhne wale functions' },
  blocks: [
    { en: `A function keeps the scope in which it was **made**, even when the outer function has long finished. It takes the variables along like a backpack. This is a **closure**.

What for?

- **Private data**: a counter that nobody can change from outside.
- **Function factories**: \`multiplier(3)\` makes a function that triples.
- **Remembering**: results, timers, "only once".

Every call of the outer function makes a **new** backpack. Two counters do not know each other.`, hi: `Function us scope ko saath rakhta hai jahan wo **bana**, chahe bahar wala function kab ka khatam ho gaya ho. Variables ko backpack ki tarah le jaata hai. Yahi **closure** hai.

Kis liye?

- **Private data**: counter jise bahar se koi na badal sake.
- **Function factories**: \`multiplier(3)\` triple karne wala function banata hai.
- **Yaad rakhna**: results, timers, "sirf ek baar".

Bahar wale function ka har call **naya** backpack banata hai. Do counters ek doosre ko nahi jaante.` },
    { title: { en: 'Two counters, two backpacks', hi: 'Do counters, do backpacks' }, code: `function makeCounter(start = 0) {
  let count = start;           // only the inner function can reach it
  return () => {
    count++;
    return count;
  };
}

const visitors = makeCounter();
const tickets = makeCounter(100);
console.log(visitors(), visitors(), visitors());
console.log(tickets());

const multiplier = (factor) => (n) => n * factor;
const triple = multiplier(3);
console.log(triple(5), multiplier(10)(5));` },
    { exercise: { task: { en: 'Write `makeAdder(n)`: it gives a **function** that adds `n` to its parameter.', hi: '`makeAdder(n)` likho: ek **function** de jo apne parameter mein `n` jode.' }, starter: '', solution: `function makeAdder(n) {
  return (x) => x + n;
}`, test: 'return jsx({"do":[["x","makeAdder(5)(10)"],["x","makeAdder(-1)(10)"],["x","[1, 2].map(makeAdder(100))"]]},["15","9","[101, 102]"]);' } },
    { exercise: { task: { en: 'Write `makeCounter()`: each call of the function it gives back counts one further, beginning with 1.', hi: '`makeCounter()` likho: jo function wo de, uska har call ek aage gine, 1 se shuru.' }, starter: '', solution: `function makeCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}`, test: 'return jsx({"do":[["x","(() => { const c = makeCounter(); return [c(), c(), c()]; })()"],["x","(() => { const a = makeCounter(), b = makeCounter(); a(); a(); return [a(), b()]; })()"]]},["[1, 2, 3]","[3, 1]"]);' } },
    { exercise: { task: { en: 'Write `makeWallet(start)`: it gives an object with the functions `add(n)`, `spend(n)` and `balance()`. More than there is cannot be spent (then nothing happens).', hi: '`makeWallet(start)` likho: object de jisme `add(n)`, `spend(n)`, `balance()` functions hon. Jitna hai usse zyada kharch nahi ho sakta (tab kuch na ho).' }, starter: '', solution: `function makeWallet(start) {
  let money = start;
  return {
    add(n) {
      money += n;
    },
    spend(n) {
      if (n <= money) money -= n;
    },
    balance() {
      return money;
    },
  };
}`, test: 'return jsx({"do":[["x","(() => { const w = makeWallet(100); w.add(50); return w.balance(); })()"],["x","(() => { const w = makeWallet(100); w.spend(30); w.spend(500); return w.balance(); })()"],["x","makeWallet(7).money === undefined","The amount must be hidden: no property money on the object","Amount chhupa hona chahiye: object par money property nahi"]]},["150","70","true"]);' } },
    { exercise: { task: { en: 'Write `once(fn)`: the function it gives back calls `fn` only at the first call. Later it gives the first result again.', hi: '`once(fn)` likho: wo function de jo `fn` ko sirf pehli baar bulaye. Baad mein pehla result phir de.' }, starter: '', solution: `function once(fn) {
  let done = false;
  let result;
  return (...args) => {
    if (!done) {
      done = true;
      result = fn(...args);
    }
    return result;
  };
}`, test: 'return jsx({"do":[["x","(() => { let n = 0; const f = once(() => ++n); f(); f(); return [f(), n]; })()"],["x","(() => { const f = once((x) => x * 2); return [f(5), f(100)]; })()"]]},["[1, 1]","[10, 10]"]);' } },
    { exercise: { task: { en: `Write \`makeIdMaker(prefix)\`: its function gives \`'A-1'\`, \`'A-2'\` … for the prefix \`'A'\`.`, hi: `\`makeIdMaker(prefix)\` likho: prefix \`'A'\` ke liye function \`'A-1'\`, \`'A-2'\` … de.` }, starter: '', solution: `function makeIdMaker(prefix) {
  let n = 0;
  return () => \`\${prefix}-\${++n}\`;
}`, test: `return jsx({"do":[["x","(() => { const f = makeIdMaker('A'); return [f(), f(), f()]; })()"],["x","(() => { const f = makeIdMaker('A'), g = makeIdMaker('B'); f(); return [g(), f()]; })()"]]},["[\\"A-1\\", \\"A-2\\", \\"A-3\\"]","[\\"B-1\\", \\"A-2\\"]"]);` } },
    { exercise: { task: { en: 'Write `makeLastFew(size)`: its function takes a value and gives a list of the last `size` values.', hi: '`makeLastFew(size)` likho: function value le aur aakhri `size` values ki list de.' }, starter: '', solution: `function makeLastFew(size) {
  const values = [];
  return (value) => {
    values.push(value);
    if (values.length > size) values.shift();
    return [...values];
  };
}`, test: `return jsx({"do":[["x","(() => { const f = makeLastFew(2); f(1); f(2); return f(3); })()"],["x","makeLastFew(3)('x')"]]},["[2, 3]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: 'Write `makeToggle(a, b)`: its function gives `a`, `b`, `a`, `b` … in turn.', hi: '`makeToggle(a, b)` likho: function baari-baari `a`, `b`, `a`, `b` … de.' }, starter: '', solution: `function makeToggle(a, b) {
  let first = false;
  return () => {
    first = !first;
    return first ? a : b;
  };
}`, test: `return jsx({"do":[["x","(() => { const t = makeToggle('on', 'off'); return [t(), t(), t()]; })()"]]},["[\\"on\\", \\"off\\", \\"on\\"]"]);` } },
    { en: 'A famous trap: with `var` in a loop all functions share **one** variable. With `let` each round has its own.', hi: 'Mashhoor jaal: loop mein `var` se saare functions **ek** variable share karte hain. `let` se har round ka apna.' },
    { quiz: [{ q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const list = [];
for (var i = 0; i < 3; i++) list.push(() => i);
console.log(list[0](), list[1](), list[2]());`, out: true, answer: '3 3 3', why: { en: 'One `i` for all: after the loop it is 3.', hi: 'Sabka ek `i`: loop ke baad 3.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const list = [];
for (let i = 0; i < 3; i++) list.push(() => i);
console.log(list[0](), list[1](), list[2]());`, out: true, answer: '0 1 2', why: { en: 'Each round has its own `i`.', hi: 'Har round ka apna `i`.' } }, { q: { en: 'Why can nobody change `count` from outside?', hi: '`count` ko bahar se koi kyun nahi badal sakta?' }, options: [{ en: 'It lives in the scope of a function that has finished; only the inner function still knows it', hi: 'Wo khatam ho chuke function ke scope mein hai; sirf andar ka function use jaanta hai' }, { en: 'It is a constant', hi: 'Wo constant hai' }, { en: 'It is deleted', hi: 'Wo delete ho gaya' }], answer: 0, why: { en: 'Closures were the way to hide data long before there were private fields in classes.', hi: 'Classes ke private fields se bahut pehle data chhupane ka yahi tareeka tha.' } }] },
  ],
};
