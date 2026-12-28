export default {
  id: 'js-callback-async',
  title: { en: 'Callbacks and why they were not enough', hi: 'Callbacks aur wo kaafi kyun nahi the' },
  blocks: [
    { en: `A function that takes time cannot simply \`return\` its result: the result does not exist yet. The oldest solution: you hand over a function that is called later with the result. In Node.js its first parameter is always the error: \`(error, result) => …\`.

With several steps, however, this becomes a staircase to the right ("callback hell"), and errors have to be checked at every step. That is why promises were invented.`, hi: `Jis function mein time lage wo result seedha \`return\` nahi kar sakta: result abhi hai hi nahi. Sabse purana solution: function do jo baad mein result ke saath bulaya jaaye. Node.js mein uska pehla parameter hamesha error: \`(error, result) => …\`.

Par kai steps mein ye right ki taraf seedhi ban jaati hai ("callback hell"), aur har step par error jaanchna padta hai. Isiliye promises bane.` },
    { title: { en: 'The staircase', hi: 'Seedhi' }, code: `function load(what, done) {
  setTimeout(() => (what === 'bad' ? done(new Error('not found')) : done(null, \`\${what} data\`)), 50);
}
load('user', (error, user) => {
  if (error) return console.log(error.message);
  console.log(user);
  load('orders', (error2, orders) => {
    if (error2) return console.log(error2.message);
    console.log(orders);
    load('bad', (error3) => console.log('third step:', error3.message));
  });
});` },
    { exercise: { task: { en: `Write \`later(value, ms, callback)\`: it calls \`callback(null, value)\` after \`ms\` milliseconds; without a value (\`undefined\`) \`callback(new Error('nothing'))\`.`, hi: `\`later(value, ms, callback)\` likho: \`ms\` baad \`callback(null, value)\`; value na ho (\`undefined\`) toh \`callback(new Error('nothing'))\`.` }, starter: '', solution: `function later(value, ms, callback) {
  setTimeout(() => {
    if (value === undefined) callback(new Error('nothing'));
    else callback(null, value);
  }, ms);
}`, test: 'return jsx({"do":[["x","new Promise((ok) => later(5, 20, (e, v) => ok([e, v])))"],["x","new Promise((ok) => later(undefined, 20, (e) => ok(e.message)))"]]},["[null, 5]","\\"nothing\\""]);' } },
    { exercise: { task: { en: 'Write `inSeries(tasks, done)`: each task is `(callback) => …`. Call them one after the other, collect the results, and call `done(null, results)`, or `done(error)` at the first error.', hi: '`inSeries(tasks, done)` likho: har task `(callback) => …`. Ek ke baad ek bulao, results jodo, `done(null, results)`, ya pehle error par `done(error)`.' }, starter: '', solution: `function inSeries(tasks, done) {
  const results = [];
  const next = (i) => {
    if (i === tasks.length) return done(null, results);
    tasks[i]((error, value) => {
      if (error) return done(error);
      results.push(value);
      next(i + 1);
    });
  };
  next(0);
}`, test: `return jsx({"do":[["x","new Promise((ok) => inSeries([(cb) => setTimeout(() => cb(null, 'a'), 30), (cb) => cb(null, 'b')], (e, r) => ok(r)))"],["x","new Promise((ok) => { let ran = 0; inSeries([(cb) => cb(new Error('stop')), (cb) => { ran++; cb(null, 1); }], (e) => ok([e.message, ran])); })"]]},["[\\"a\\", \\"b\\"]","[\\"stop\\", 0]"]);` } },
  ],
};
