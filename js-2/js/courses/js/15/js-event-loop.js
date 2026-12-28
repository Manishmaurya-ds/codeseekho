export default {
  id: 'js-event-loop',
  title: { en: 'One thing at a time: the event loop', hi: 'Ek waqt mein ek kaam: event loop' },
  blocks: [
    { en: `JavaScript does **one** thing at a time. How can a page load data, play music and react to clicks then? The browser does the waiting. When something is ready, it puts your function into a queue. As soon as JavaScript has nothing to do, it takes the next function from the queue. That is the **event loop**.

There are two queues:

1. **Microtasks**: what comes after promises (\`then\`, \`await\`, \`queueMicrotask\`). They always come **first**, and all of them.
2. **Tasks**: timers, clicks, network. One after the other; between them the browser may paint.

So the order is always: the normal code to the end → all microtasks → one task → all microtasks → …

This also means: a loop that calculates for 5 seconds blocks everything. No click, no animation, nothing.`, hi: `JavaScript **ek** waqt mein ek kaam karta hai. Phir page data load, music aur clicks kaise? Intezaar browser karta hai. Kuch ready ho toh tumhara function queue mein daalta hai. JavaScript khaali hote hi queue se agla function leta hai. Yahi **event loop** hai.

Do queues hain:

1. **Microtasks**: promises ke baad ka (\`then\`, \`await\`, \`queueMicrotask\`). Hamesha **pehle**, aur saare.
2. **Tasks**: timers, clicks, network. Ek ke baad ek; beech mein browser paint kar sakta hai.

Isliye order hamesha: normal code ant tak → saare microtasks → ek task → saare microtasks → …

Matlab ye bhi: 5 second hisaab karne wala loop sab rok deta hai. Na click, na animation.` },
    { title: { en: 'Guess the order first', hi: 'Pehle order guess karo' }, code: `console.log('1 normal code');
setTimeout(() => console.log('5 task'), 0);
Promise.resolve().then(() => console.log('3 microtask'));
queueMicrotask(() => console.log('4 microtask'));
console.log('2 normal code');` },
    { how: { en: '`setTimeout(…, 0)` does not mean "now", but "as soon as everything else is done".', hi: '`setTimeout(…, 0)` ka matlab "abhi" nahi, balki "jab baaki sab ho jaaye".' } },
    { quiz: [{ q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `setTimeout(() => console.log('A'), 0);
Promise.resolve().then(() => console.log('B'));
console.log('C');`, out: true, answer: `C
B
A`, why: { en: 'First the normal code, then the promise, then the timer.', hi: 'Pehle normal code, phir promise, phir timer.' } }, { q: { en: 'What does this print? Write all of it in one line, with spaces between.', hi: 'Ye kya print karega? Sab ek line mein likho, beech mein space.' }, code: `setTimeout(() => console.log('timer'), 0);
Promise.resolve()
  .then(() => console.log('one'))
  .then(() => console.log('two'));`, out: true, answer: `one
two
timer`, why: { en: 'Microtasks made by microtasks also come before the timer.', hi: 'Microtasks ke banaye microtasks bhi timer se pehle.' } }] },
    { exercise: { task: { en: 'Put `later` after `now` without changing the order of the two lines: use `setTimeout`.', hi: 'Do lines ka order badle bina `later` ko `now` ke baad laao: `setTimeout` use karo.' }, starter: `console.log('later');
console.log('now');`, solution: `setTimeout(() => console.log('later'), 0);
console.log('now');`, test: 'return jsx({"do":[["out",""]],"src":[["/setTimeout/","Use setTimeout","setTimeout use karo"]]},["\\"now\\\\nlater\\""]);' } },
    { quiz: [{ q: { en: 'A loop calculates for 10 seconds. What happens to clicks in this time?', hi: 'Loop 10 second hisaab karta hai. Is dauraan clicks ka kya?' }, options: [{ en: 'They are lost', hi: 'Kho jaate hain' }, { en: 'They wait in the queue until the loop is done', hi: 'Loop khatam hone tak queue mein rukte hain' }, { en: 'They stop the loop', hi: 'Loop rok dete hain' }], answer: 1, why: { en: 'The page looks frozen. For heavy work there are Web Workers, or you cut the work into pieces.', hi: 'Page atka lagta hai. Bhaari kaam ke liye Web Workers, ya kaam tukdon mein.' } }] },
  ],
};
