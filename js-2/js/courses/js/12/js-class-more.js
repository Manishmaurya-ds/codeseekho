export default {
  id: 'js-class-more',
  title: { en: 'Practice 2: twenty small classes', hi: 'Practice 2: bees chhoti classes' },
  blocks: [
    { en: 'A class pays off as soon as data and the rules for them belong together. Each of these is taken from a real program, only smaller. Ask yourself every time: what must **nobody** be able to break from outside? That becomes private.', hi: 'Class tab kaam ki jab data aur uske rules saath hon. Har ek asli program se, bas chhoti. Har baar poochho: bahar se **koi** kya na tod sake? Wahi private.' },
    { exercise: { task: { en: `\`Battery(percent)\`: \`use(n)\`, \`charge(n)\`, always between 0 and 100; getter \`level\`; getter \`icon\`: \`'low'\` under 20, \`'full'\` at 100, otherwise \`'ok'\`.`, hi: `\`Battery(percent)\`: \`use(n)\`, \`charge(n)\`, hamesha 0 se 100; getter \`level\`; getter \`icon\`: 20 se kam \`'low'\`, 100 par \`'full'\`, warna \`'ok'\`.` }, starter: '', solution: `class Battery {
  #level;
  constructor(percent) {
    this.#level = percent;
  }
  use(n) {
    this.#level = Math.max(0, this.#level - n);
  }
  charge(n) {
    this.#level = Math.min(100, this.#level + n);
  }
  get level() {
    return this.#level;
  }
  get icon() {
    return this.#level < 20 ? 'low' : this.#level === 100 ? 'full' : 'ok';
  }
}`, test: 'return jsx({"do":[["x","(() => { const b = new Battery(50); b.use(40); const a = [b.level, b.icon]; b.use(40); b.charge(300); return [a, b.level, b.icon]; })()"]]},["[[10, \\"low\\"], 100, \\"full\\"]"]);' } },
    { exercise: { task: { en: '`Countdown(seconds)`: `tick()` counts one down (never below 0) and gives `true` exactly once: at the moment when 0 is reached.', hi: '`Countdown(seconds)`: `tick()` ek kam kare (0 se neeche nahi) aur theek ek baar `true` de: jab 0 pahunche.' }, starter: '', solution: `class Countdown {
  constructor(seconds) {
    this.left = seconds;
  }
  tick() {
    if (this.left === 0) return false;
    this.left--;
    return this.left === 0;
  }
}`, test: 'return jsx({"do":[["x","(() => { const c = new Countdown(2); return [c.tick(), c.tick(), c.tick(), c.left]; })()"]]},["[false, true, false, 0]"]);' } },
    { exercise: { task: { en: `\`Fraction(top, bottom)\`: always shortened (4/8 → 1/2, the sign on top), \`plus\`, \`times\` (new fractions), \`toString()\` \`'1/2'\`, whole ones \`'3'\`.`, hi: `\`Fraction(top, bottom)\`: hamesha chhota (4/8 → 1/2, sign upar), \`plus\`, \`times\` (naye fractions), \`toString()\` \`'1/2'\`, poore \`'3'\`.` }, starter: '', solution: `class Fraction {
  constructor(top, bottom) {
    const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
    const d = gcd(top, bottom) * Math.sign(bottom);
    this.top = top / d;
    this.bottom = bottom / d;
  }
  plus(o) {
    return new Fraction(
      this.top * o.bottom + o.top * this.bottom,
      this.bottom * o.bottom,
    );
  }
  times(o) {
    return new Fraction(this.top * o.top, this.bottom * o.bottom);
  }
  toString() {
    return this.bottom === 1
      ? String(this.top)
      : \`\${this.top}/\${this.bottom}\`;
  }
}`, test: 'return jsx({"do":[["x","[String(new Fraction(4, 8)), String(new Fraction(1, 2).plus(new Fraction(1, 3))), String(new Fraction(2, -4)), String(new Fraction(3, 2).times(new Fraction(2, 1)))]"]]},["[\\"1/2\\", \\"5/6\\", \\"-1/2\\", \\"3\\"]"]);' } },
    { exercise: { task: { en: '`Vector(x, y)`: `plus`, `scale(k)`, getter `length`, `unit()` (same direction, length 1), static `Vector.fromAngle(deg)`; numbers rounded to 3 digits in `toArray()`.', hi: '`Vector(x, y)`: `plus`, `scale(k)`, getter `length`, `unit()` (same disha, length 1), static `Vector.fromAngle(deg)`; `toArray()` 3 digits tak round.' }, starter: '', solution: `class Vector {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  static fromAngle(deg) {
    const a = (deg * Math.PI) / 180;
    return new Vector(Math.cos(a), Math.sin(a));
  }
  plus(o) {
    return new Vector(this.x + o.x, this.y + o.y);
  }
  scale(k) {
    return new Vector(this.x * k, this.y * k);
  }
  get length() {
    return Math.hypot(this.x, this.y);
  }
  unit() {
    return this.scale(1 / this.length);
  }
  toArray() {
    return [this.x, this.y].map((n) => Math.round(n * 1000) / 1000 + 0);
  }
}`, test: 'return jsx({"do":[["x","[new Vector(3, 4).length, new Vector(3, 4).unit().toArray(), Vector.fromAngle(90).toArray(), new Vector(1, 1).plus(new Vector(2, 0)).scale(2).toArray()]"]]},["[5, [0.6, 0.8], [0, 1], [6, 2]]"]);' } },
    { exercise: { task: { en: '`Playlist`: `add(title)`, `next()`, `previous()` in a ring, `remove(title)` (the present song stays the present one if possible), getter `now` (or null).', hi: '`Playlist`: `add(title)`, `next()`, `previous()` ring mein, `remove(title)` (ho sake toh abhi wala gaana wahi rahe), getter `now` (ya null).' }, starter: '', solution: `class Playlist {
  #songs = [];
  #at = 0;
  add(title) {
    this.#songs.push(title);
  }
  next() {
    if (this.#songs.length) this.#at = (this.#at + 1) % this.#songs.length;
  }
  previous() {
    const n = this.#songs.length;
    if (n) this.#at = (this.#at + n - 1) % n;
  }
  remove(title) {
    const i = this.#songs.indexOf(title);
    if (i < 0) return;
    this.#songs.splice(i, 1);
    if (i < this.#at || this.#at === this.#songs.length)
      this.#at = Math.max(0, this.#at - 1);
  }
  get now() {
    return this.#songs[this.#at] ?? null;
  }
}`, test: `return jsx({"do":[["x","(() => { const p = new Playlist(); const empty = p.now; p.next(); for (const s of ['a', 'b', 'c']) p.add(s); p.previous(); const last = p.now; p.remove('a'); const same = p.now; p.next(); p.remove('b'); return [empty, last, same, p.now]; })()"]]},["[null, \\"c\\", \\"c\\", \\"c\\"]"]);` } },
    { exercise: { task: { en: '`Wallet(limit)`: `spend(amount, day)` gives true if the sum of this day stays within `limit`; a new day begins at 0; `spentOn(day)`.', hi: '`Wallet(limit)`: `spend(amount, day)` true agar us din ka jod `limit` mein; naya din 0 se; `spentOn(day)`.' }, starter: '', solution: `class Wallet {
  #days = new Map();
  constructor(limit) {
    this.limit = limit;
  }
  spentOn(day) {
    return this.#days.get(day) ?? 0;
  }
  spend(amount, day) {
    if (this.spentOn(day) + amount > this.limit) return false;
    this.#days.set(day, this.spentOn(day) + amount);
    return true;
  }
}`, test: `return jsx({"do":[["x","(() => { const w = new Wallet(100); return [w.spend(70, 'Mon'), w.spend(40, 'Mon'), w.spend(40, 'Tue'), w.spentOn('Mon'), w.spentOn('Sun')]; })()"]]},["[true, false, true, 70, 0]"]);` } },
    { exercise: { task: { en: '`Dice(sides, random = Math.random)`: `roll()` 1 … sides, `history` of all rolls, getter `average` (two digits, no rolls: 0). The random function can be handed over: that makes it testable.', hi: '`Dice(sides, random = Math.random)`: `roll()` 1 … sides, saare rolls ki `history`, getter `average` (do digits, koi roll nahi: 0). Random function diya ja sakta hai: isliye test ho sakta hai.' }, starter: '', solution: `class Dice {
  history = [];
  constructor(sides, random = Math.random) {
    this.sides = sides;
    this.random = random;
  }
  roll() {
    const n = Math.floor(this.random() * this.sides) + 1;
    this.history.push(n);
    return n;
  }
  get average() {
    const { length } = this.history;
    return length
      ? Math.round(
          (this.history.reduce((a, b) => a + b, 0) / length) * 100,
        ) / 100
      : 0;
  }
}`, test: 'return jsx({"do":[["x","(() => { const list = [0, 0.99, 0.5]; const d = new Dice(6, () => list.shift()); const before = d.average; return [before, d.roll(), d.roll(), d.roll(), d.history, d.average]; })()"]]},["[0, 1, 6, 4, [1, 6, 4], 3.67]"]);' } },
    { exercise: { task: { en: '`Recipe(name, serves)`: `add(item, amount)`, `scaleTo(people)` gives an object item → amount for this number of people (two digits); the recipe itself does not change.', hi: '`Recipe(name, serves)`: `add(item, amount)`, `scaleTo(people)` itne logon ke liye item → amount object (do digits); recipe khud na badle.' }, starter: '', solution: `class Recipe {
  #items = new Map();
  constructor(name, serves) {
    this.name = name;
    this.serves = serves;
  }
  add(item, amount) {
    this.#items.set(item, amount);
    return this;
  }
  scaleTo(people) {
    return Object.fromEntries(
      [...this.#items].map(([k, n]) => [
        k,
        Math.round(((n * people) / this.serves) * 100) / 100,
      ]),
    );
  }
}`, test: `return jsx({"do":[["x","(() => { const r = new Recipe('Dal', 4).add('lentils', 200).add('salt', 1.5); return [r.scaleTo(6), r.scaleTo(4), r.name]; })()"]]},["[{ lentils: 300, salt: 2.25 }, { lentils: 200, salt: 1.5 }, \\"Dal\\"]"]);` } },
    { exercise: { task: { en: '`Thermostat(wish)`: `measure(t)` switches the heating on below wish − 1, off above wish + 1, in between it stays as it was (that is called *hysteresis*, otherwise it would switch every second); getter `on`.', hi: '`Thermostat(wish)`: `measure(t)`: wish − 1 se neeche heating on, wish + 1 se upar off, beech mein jaisa tha (ise *hysteresis* kehte hain, warna har second switch); getter `on`.' }, starter: '', solution: `class Thermostat {
  #on = false;
  constructor(wish) {
    this.wish = wish;
  }
  measure(t) {
    if (t < this.wish - 1) this.#on = true;
    else if (t > this.wish + 1) this.#on = false;
    return this.#on;
  }
  get on() {
    return this.#on;
  }
}`, test: 'return jsx({"do":[["x","(() => { const t = new Thermostat(20); return [t.on, ...[19.5, 18, 20, 20.9, 21.5, 20].map((x) => t.measure(x))]; })()"]]},["[false, false, true, true, true, false, false]"]);' } },
    { exercise: { task: { en: '`Poll(options)`: `vote(person, option)`: one vote each, a new one replaces the old one, unknown options throw `RangeError`; `result()` gives `[option, votes]` sorted by votes.', hi: '`Poll(options)`: `vote(person, option)`: har ek ka ek vote, naya purane ki jagah, anjaan option `RangeError`; `result()` `[option, votes]`, votes se sorted.' }, starter: '', solution: `class Poll {
  #votes = new Map();
  constructor(options) {
    this.options = options;
  }
  vote(person, option) {
    if (!this.options.includes(option)) throw new RangeError(option);
    this.#votes.set(person, option);
  }
  result() {
    const all = [...this.#votes.values()];
    return this.options
      .map((o) => [o, all.filter((v) => v === o).length])
      .sort((a, b) => b[1] - a[1]);
  }
}`, test: `return jsx({"do":[["x","(() => { const p = new Poll(['tea', 'milk']); p.vote('a', 'tea'); p.vote('b', 'milk'); p.vote('a', 'milk'); let e; try { p.vote('c', 'beer'); } catch (x) { e = x.name; } return [p.result(), e]; })()"]]},["[[[\\"milk\\", 2], [\\"tea\\", 0]], \\"RangeError\\"]"]);` } },
    { exercise: { task: { en: '`Bitmap(width, height)`: `set(x, y)`, `get(x, y)` (outside: false), stored in a `Uint8Array` with one **bit** per pixel; `bytes` = its length.', hi: '`Bitmap(width, height)`: `set(x, y)`, `get(x, y)` (bahar: false), `Uint8Array` mein har pixel ek **bit**; `bytes` = uski length.' }, starter: '', solution: `class Bitmap {
  #data;
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.#data = new Uint8Array(Math.ceil((width * height) / 8));
  }
  get bytes() {
    return this.#data.length;
  }
  set(x, y) {
    const i = y * this.width + x;
    this.#data[i >> 3] |= 1 << (i & 7);
  }
  get(x, y) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return false;
    const i = y * this.width + x;
    return (this.#data[i >> 3] & (1 << (i & 7))) !== 0;
  }
}`, test: 'return jsx({"do":[["x","(() => { const b = new Bitmap(10, 3); b.set(9, 1); b.set(0, 0); return [b.bytes, b.get(9, 1), b.get(8, 1), b.get(0, 0), b.get(10, 0)]; })()"]]},["[4, true, false, true, false]"]);' } },
    { exercise: { task: { en: `\`Tag(name)\`: \`Tag('a').attr('href', '/x').text('Go').toString()\` → \`<a href="/x">Go</a>\`; without text \`<br>\`-like only the opening tag. Works without \`new\` (use a function that makes the object).`, hi: `\`Tag(name)\`: \`Tag('a').attr('href', '/x').text('Go').toString()\` → \`<a href="/x">Go</a>\`; bina text sirf opening tag. \`new\` ke bina chale (function jo object banaye).` }, starter: '', solution: `class TagBuilder {
  #attributes = '';
  #text = null;
  constructor(name) {
    this.name = name;
  }
  attr(key, value) {
    this.#attributes += \` \${key}="\${value}"\`;
    return this;
  }
  text(t) {
    this.#text = t;
    return this;
  }
  toString() {
    const open = \`<\${this.name}\${this.#attributes}>\`;
    return this.#text === null
      ? open
      : \`\${open}\${this.#text}</\${this.name}>\`;
  }
}
const Tag = (name) => new TagBuilder(name);`, test: `return jsx({"do":[["x","[String(Tag('a').attr('href', '/x').text('Go')), String(Tag('img').attr('src', 'a.jpg').attr('alt', '')), \`\${Tag('b').text('')}\`]"]]},["[\\"<a href=\\\\\\"/x\\\\\\">Go</a>\\", \\"<img src=\\\\\\"a.jpg\\\\\\" alt=\\\\\\"\\\\\\">\\", \\"<b></b>\\"]"]);` } },
    { exercise: { task: { en: '`Queue2(size)` for a shop with numbers: `take()` gives the next number (1, 2, …) or null if `size` people are waiting; `call()` gives the number whose turn it is, or null; `ahead(n)`: how many are before number `n`.', hi: 'Number wali dukaan ke liye `Queue2(size)`: `take()` agla number (1, 2, …) ya null jab `size` log waiting; `call()` jiski baari, ya null; `ahead(n)`: number `n` se pehle kitne.' }, starter: '', solution: `class Queue2 {
  #last = 0;
  #called = 0;
  constructor(size) {
    this.size = size;
  }
  take() {
    if (this.#last - this.#called >= this.size) return null;
    return ++this.#last;
  }
  call() {
    return this.#called < this.#last ? ++this.#called : null;
  }
  ahead(n) {
    return Math.max(0, n - this.#called - 1);
  }
}`, test: 'return jsx({"do":[["x","(() => { const q = new Queue2(2); return [q.call(), q.take(), q.take(), q.take(), q.ahead(2), q.call(), q.ahead(2), q.take(), q.call(), q.call(), q.call()]; })()"]]},["[null, 1, 2, null, 1, 1, 0, 3, 2, 3, null]"]);' } },
    { exercise: { task: { en: `\`Enum\`: \`Enum('RED', 'GREEN')\` gives a frozen object: \`Colors.RED.name\` is \`'RED'\`, \`Colors.RED.index\` 0, \`Colors.values()\` all, and \`Colors.RED === Colors.RED\`, but equal to nothing else.`, hi: `\`Enum('RED', 'GREEN')\` frozen object de: \`Colors.RED.name\` = \`'RED'\`, \`Colors.RED.index\` 0, \`Colors.values()\` sab, \`Colors.RED === Colors.RED\`, par aur kisi ke barabar nahi.` }, starter: '', solution: `function Enum(...names) {
  const items = names.map((name, index) =>
    Object.freeze({ name, index, toString: () => name }),
  );
  return Object.freeze({
    ...Object.fromEntries(items.map((x) => [x.name, x])),
    values: () => items,
  });
}`, test: `return jsx({"do":[["x","(() => { const C = Enum('RED', 'GREEN'); let e = 'no error'; try { (() => { 'use strict'; C.RED.name = 'x'; })(); } catch (x) { e = x.name; } return [C.RED.name, C.GREEN.index, C.values().length, \`\${C.GREEN}\`, C.RED === C.RED, Object.isFrozen(C), e]; })()"]]},["[\\"RED\\", 1, 2, \\"GREEN\\", true, true, \\"TypeError\\"]"]);` } },
    { exercise: { task: { en: `Abstract class: \`Shape2\` must not be used directly (\`new Shape2()\` throws \`TypeError('abstract')\`), and a child without \`area()\` gives \`Error('area is missing')\` when it is called through \`describe()\` = \`'12 square units'\`. Write \`Shape2\` and \`Box2(w, h)\`.`, hi: `Abstract class: \`Shape2\` seedha use nahi (\`new Shape2()\` \`TypeError('abstract')\`), aur \`area()\` ke bina child \`describe()\` = \`'12 square units'\` par \`Error('area is missing')\`. \`Shape2\` aur \`Box2(w, h)\` likho.` }, starter: '', solution: `class Shape2 {
  constructor() {
    if (new.target === Shape2) throw new TypeError('abstract');
  }
  area() {
    throw new Error('area is missing');
  }
  describe() {
    return \`\${this.area()} square units\`;
  }
}
class Box2 extends Shape2 {
  constructor(w, h) {
    super();
    Object.assign(this, { w, h });
  }
  area() {
    return this.w * this.h;
  }
}`, test: 'return jsx({"do":[["x","(() => { const t = (f) => { try { return f(); } catch (e) { return `${e.name}: ${e.message}`; } }; class Empty extends Shape2 {} return [new Box2(3, 4).describe(), t(() => new Shape2()), t(() => new Empty().describe())]; })()"]]},["[\\"12 square units\\", \\"TypeError: abstract\\", \\"Error: area is missing\\"]"]);' } },
    { exercise: { task: { en: 'State machine: `Door` begins `closed`; `open()`, `close()`, `lock(code)`, `unlock(code)`. Only possible changes work (closed → open, closed → locked …), everything else gives false; unlocking needs the same code.', hi: 'State machine: `Door` `closed` se shuru; `open()`, `close()`, `lock(code)`, `unlock(code)`. Sirf mumkin badlaav (closed → open, closed → locked …), baaki false; unlock ko same code.' }, starter: '', solution: `class Door {
  #code;
  state = 'closed';
  #go(from, to) {
    if (this.state !== from) return false;
    this.state = to;
    return true;
  }
  open() {
    return this.#go('closed', 'open');
  }
  close() {
    return this.#go('open', 'closed');
  }
  lock(code) {
    if (!this.#go('closed', 'locked')) return false;
    this.#code = code;
    return true;
  }
  unlock(code) {
    return code === this.#code && this.#go('locked', 'closed');
  }
}`, test: 'return jsx({"do":[["x","(() => { const d = new Door(); return [d.open(), d.lock(1), d.close(), d.lock(1), d.open(), d.unlock(2), d.unlock(1), d.open(), d.state]; })()"]]},["[true, false, true, true, false, false, true, true, \\"open\\"]"]);' } },
    { exercise: { task: { en: 'Immutable: `Settings({ size: 1 })` with `with(changes)` that gives a **new** `Settings`; the object is frozen; `equals(other)` compares the contents.', hi: 'Immutable: `Settings({ size: 1 })` aur `with(changes)` jo **naya** `Settings` de; object frozen; `equals(other)` content compare kare.' }, starter: '', solution: `class Settings {
  constructor(values) {
    Object.assign(this, values);
    Object.freeze(this);
  }
  with(changes) {
    return new Settings({ ...this, ...changes });
  }
  equals(other) {
    const keys = Object.keys(this);
    return (
      keys.length === Object.keys(other).length &&
      keys.every((k) => Object.is(this[k], other[k]))
    );
  }
}`, test: `return jsx({"do":[["x","(() => { const a = new Settings({ size: 1, name: 'x' }); const b = a.with({ size: 2 }); return [a.size, b.size, b.name, a.equals(b), a.equals(b.with({ size: 1 })), Object.isFrozen(b), b instanceof Settings]; })()"]]},["[1, 2, \\"x\\", false, true, true, true]"]);` } },
  ],
};
