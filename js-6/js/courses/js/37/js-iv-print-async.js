export default {
  id: 'js-iv-print-async',
  title: { en: 'What does it print? The event loop', hi: 'Kya print hoga? Event loop' },
  blocks: [
    { en: 'The rule for all of these: **first** the running code to the end, **then** all microtasks (promises), **then** one timer, then microtasks again.', hi: 'Sabka rule: **pehle** chalta code ant tak, **phir** saare microtasks (promises), **phir** ek timer, phir microtasks.' },
    { quiz: [{ q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `setTimeout(() => console.log('T'), 0);
queueMicrotask(() => console.log('M'));
console.log('S');`, out: true, answer: `S
M
T`, why: { en: 'Running code, promise, timer.', hi: 'Chalta code, promise, timer.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `console.log('1');
new Promise((r) => {
  console.log('2');
  r();
}).then(() => console.log('4'));
console.log('3');`, out: true, answer: `1
2
3
4`, why: { en: 'The work in `new Promise` runs at once, only `then` waits.', hi: '`new Promise` ka kaam turant, sirf `then` rukta hai.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `async function f() {
  console.log('a');
  await 0;
  console.log('c');
}
f();
console.log('b');`, out: true, answer: `a
b
c`, why: { en: 'Everything after `await` is a `then`.', hi: '`await` ke baad sab `then` hai.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `Promise.resolve()
  .then(() => console.log('A1'))
  .then(() => console.log('A2'));
Promise.resolve()
  .then(() => console.log('B1'))
  .then(() => console.log('B2'));`, out: true, answer: `A1
B1
A2
B2`, why: { en: 'Two chains take turns, step by step.', hi: 'Do chains baari-baari, step by step.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `setTimeout(() => console.log('timer'));
Promise.resolve().then(() => {
  console.log('one');
  Promise.resolve().then(() => console.log('two'));
});`, out: true, answer: `one
two
timer`, why: { en: 'Microtasks that make new microtasks are still finished before the timer.', hi: 'Microtask se bane naye microtasks bhi timer se pehle.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `Promise.reject('x')
  .catch((e) => e + '!')
  .then((v) => console.log(v));`, out: true, answer: 'x!', why: { en: '`catch` gives a good promise again, and `then` after it runs.', hi: '`catch` phir achha promise deta hai, uske baad `then` chalta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `new Promise((ok, no) => {
  ok('first');
  no('second');
  ok('third');
}).then(console.log);`, out: true, answer: 'first', why: { en: 'A promise can be settled only once.', hi: 'Promise sirf ek baar settle hota hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `Promise.resolve('tea')
  .finally(() => 'milk')
  .then(console.log);`, out: true, answer: 'tea', why: { en: '`return` in `finally` does not change the value of a promise.', hi: '`finally` ka `return` promise ki value nahi badalta.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `function f() {
  try {
    return 'try';
  } finally {
    return 'finally';
  }
}
console.log(f());`, out: true, answer: 'finally', why: { en: 'In a normal `try`, however, the `return` in `finally` wins.', hi: 'Par normal `try` mein `finally` ka `return` jeet-ta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const f = async () => 5;
console.log(f() instanceof Promise, f() === 5);`, out: true, answer: 'true false', why: { en: 'An `async` function always gives a promise.', hi: '`async` function hamesha promise deta hai.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `const out = [];
[1, 2].forEach(async (x) => {
  await null;
  out.push(x);
});
console.log(out.length);`, out: true, answer: '0', why: { en: '`forEach` does not wait for async functions.', hi: '`forEach` async functions ka intezaar nahi karta.' } }, { q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code: `Promise.resolve(1)
  .then(2)
  .then((x) => console.log(x));`, out: true, answer: '1', why: { en: 'A `then` that gets no function passes the value on.', hi: 'Bina function wala `then` value aage bhejta hai.' } }] },
  ],
};
