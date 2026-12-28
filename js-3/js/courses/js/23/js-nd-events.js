export default {
  id: 'js-nd-events',
  title: { en: 'Events, streams, timers', hi: 'Events, streams, timers' },
  blocks: [
    { en: `- **EventEmitter**: the base of nearly everything in Node: \`emitter.on('order', fn)\`, \`emitter.emit('order', data)\`, \`once\`, \`off\`. An event with the name \`error\` without a listener stops the program!
- **Streams** move big things in small pieces: a file of 5 GB needs only a few MB of memory. \`Readable\`, \`Writable\`, \`Transform\`. Connect them with \`pipeline\`:

\`\`\`
await pipeline(
  fs.createReadStream('big.csv'),
  new Transform({ transform(chunk, enc, done) { done(null, chunk.toString().toUpperCase()); } }),
  fs.createWriteStream('out.csv'),
);
\`\`\`

- Reading comfortably: \`for await (const chunk of stream) { … }\`
- Line by line: \`readline.createInterface({ input: stream })\``, hi: `- **EventEmitter**: Node mein lagbhag sab ki buniyaad: \`emitter.on('order', fn)\`, \`emitter.emit('order', data)\`, \`once\`, \`off\`. \`error\` naam ka event bina listener program rok deta hai!
- **Streams** badi cheezein chhote tukdon mein le jaate hain: 5 GB file ko sirf kuch MB memory. \`Readable\`, \`Writable\`, \`Transform\`. \`pipeline\` se jodo:

\`\`\`
await pipeline(
  fs.createReadStream('big.csv'),
  new Transform({ transform(chunk, enc, done) { done(null, chunk.toString().toUpperCase()); } }),
  fs.createWriteStream('out.csv'),
);
\`\`\`

- Aaram se padhna: \`for await (const chunk of stream) { … }\`
- Line by line: \`readline.createInterface({ input: stream })\`` },
    { title: { en: 'A shop that announces orders', hi: 'Orders ki khabar dene wali shop' }, code: `import { EventEmitter } from 'node:events';
import readline from 'node:readline';
import fs from 'node:fs';

class Shop extends EventEmitter {
  order(item) { this.emit('order', { item, time: 'now' }); }
}
const shop = new Shop();
shop.on('order', (o) => console.log('kitchen:', o.item));
shop.once('order', () => console.log('first order of the day!'));
shop.order('tea');
shop.order('samosa');

const lines = readline.createInterface({ input: fs.createReadStream('data/sales.csv') });
for await (const line of lines) console.log(line);` },
    { exercise: { task: { en: 'Write a class `Countdown` (an EventEmitter): `run(n)` emits `tick` with n, n − 1 … 1 and then `end`.', hi: 'Class `Countdown` (EventEmitter) likho: `run(n)` `tick` bheje n, n − 1 … 1 ke saath, phir `end`.' }, starter: '', solution: `const { EventEmitter } = require('node:events');

class Countdown extends EventEmitter {
  run(n) {
    for (let i = n; i > 0; i--) this.emit('tick', i);
    this.emit('end');
  }
}`, test: `return jsx({"do":[["x","(() => { const c = new Countdown(); const out = []; c.on('tick', (n) => out.push(n)); c.on('end', () => out.push('end')); c.run(3); return out; })()"],["x","(() => { const c = new Countdown(); const out = []; c.on('end', () => out.push('end')); c.run(0); return out; })()"]]},["[3, 2, 1, \\"end\\"]","[\\"end\\"]"]);` } },
    { exercise: { task: { en: 'Write your **own** emitter without `node:events`: class `Emitter` with `on(name, fn)`, `off(name, fn)`, `once(name, fn)` and `emit(name, ...data)` (gives true if somebody listened).', hi: '**Apna** emitter bina `node:events`: class `Emitter` jisme `on(name, fn)`, `off(name, fn)`, `once(name, fn)`, `emit(name, ...data)` (koi sun raha tha toh true).' }, starter: '', solution: `class Emitter {
  #listeners = new Map();
  on(name, fn) {
    if (!this.#listeners.has(name)) this.#listeners.set(name, []);
    this.#listeners.get(name).push(fn);
    return this;
  }
  off(name, fn) {
    const list = this.#listeners.get(name) ?? [];
    this.#listeners.set(
      name,
      list.filter((f) => f !== fn),
    );
    return this;
  }
  once(name, fn) {
    const one = (...data) => {
      this.off(name, one);
      fn(...data);
    };
    return this.on(name, one);
  }
  emit(name, ...data) {
    const list = this.#listeners.get(name) ?? [];
    for (const fn of list) fn(...data);
    return list.length > 0;
  }
}`, test: `return jsx({"do":[["x","(() => { const e = new Emitter(); const out = []; const f = (x) => out.push(x); e.on('a', f); e.once('a', (x) => out.push(x * 10)); e.emit('a', 1); e.emit('a', 2); e.off('a', f); return [out, e.emit('a', 3), e.emit('zzz')]; })()"]]},["[[1, 10, 2], false, false]"]);` } },
    { exercise: { task: { en: 'Write `upper()`: a `Transform` stream that makes everything big. Then use it to copy `notes.txt` to `loud.txt` with `pipeline`.', hi: '`upper()` likho: `Transform` stream jo sab bada kare. Phir `pipeline` se `notes.txt` ko `loud.txt` mein.' }, starter: '', solution: `const fs = require('node:fs');
const { Transform } = require('node:stream');
const { pipeline } = require('node:stream/promises');

function upper() {
  return new Transform({
    transform(chunk, encoding, done) {
      done(null, chunk.toString().toUpperCase());
    },
  });
}
pipeline(
  fs.createReadStream('notes.txt'),
  upper(),
  fs.createWriteStream('loud.txt'),
);`, test: `return jsx({"do":[["wait","120"],["x","require('fs').readFileSync('loud.txt', 'utf8')"]],"src":[["/Transform/","Use a Transform stream","Transform stream use karo"]]},["\\"BUY MILK\\\\nCALL MIA\\\\nLEARN NODE\\""]);` } },
    { quiz: [{ q: { en: 'What is a stream good for?', hi: 'Stream kis kaam ka?' }, options: [{ en: 'Files that are bigger than the memory', hi: 'Memory se badi files' }, { en: 'Sorting', hi: 'Sort karna' }, { en: 'Prettier output', hi: 'Sundar output' }], answer: 0, why: { en: 'It holds only one small piece at a time.', hi: 'Ek waqt mein sirf ek chhota tukda rakhta hai.' } }] },
  ],
};
