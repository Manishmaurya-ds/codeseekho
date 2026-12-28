export default {
  id: 'js-class-practice',
  title: { en: 'Practice: classes from real programs', hi: 'Practice: asli programs ki classes' },
  blocks: [
    { en: 'Each task is a small building block as it appears in real applications.', hi: 'Har task asli applications ka ek chhota block hai.' },
    { exercise: { task: { en: '`Cart`: `add(name, price, count = 1)` (the same name adds to the count), `remove(name)`, getter `total`.', hi: '`Cart`: `add(name, price, count = 1)` (same naam count badhaye), `remove(name)`, getter `total`.' }, starter: '', solution: `class Cart {
  #items = new Map();
  add(name, price, count = 1) {
    const item = this.#items.get(name) ?? { price, count: 0 };
    item.count += count;
    this.#items.set(name, item);
  }
  remove(name) {
    this.#items.delete(name);
  }
  get total() {
    return [...this.#items.values()].reduce(
      (s, x) => s + x.price * x.count,
      0,
    );
  }
}`, test: `return jsx({"do":[["x","(() => { const c = new Cart(); c.add('pen', 10); c.add('pen', 10, 2); c.add('bag', 500); return c.total; })()"],["x","(() => { const c = new Cart(); c.add('pen', 10); c.remove('pen'); return c.total; })()"]]},["530","0"]);` } },
    { exercise: { task: { en: '`Library`: `add(title)`, `lend(title, person)` gives true, or false when it is unknown or away; `giveBack(title)`; `whoHas(title)` gives the person or null.', hi: '`Library`: `add(title)`, `lend(title, person)` true, ya anjaan/bahar ho toh false; `giveBack(title)`; `whoHas(title)` person ya null.' }, starter: '', solution: `class Library {
  #books = new Map();
  add(title) {
    this.#books.set(title, null);
  }
  lend(title, person) {
    if (this.#books.get(title) !== null) return false;
    this.#books.set(title, person);
    return true;
  }
  giveBack(title) {
    if (this.#books.has(title)) this.#books.set(title, null);
  }
  whoHas(title) {
    return this.#books.get(title) ?? null;
  }
}`, test: `return jsx({"do":[["x","(() => { const l = new Library(); l.add('A'); return [l.lend('A', 'Dev'), l.lend('A', 'Mia'), l.whoHas('A'), l.lend('Z', 'x')]; })()"],["x","(() => { const l = new Library(); l.add('A'); l.lend('A', 'Dev'); l.giveBack('A'); return [l.whoHas('A'), l.lend('A', 'Mia')]; })()"]]},["[true, false, \\"Dev\\", false]","[null, true]"]);` } },
    { exercise: { task: { en: '`EventEmitter`: `on(name, fn)`, `off(name, fn)`, `emit(name, ...args)` calls all functions of this name. `once(name, fn)` calls only one time.', hi: '`EventEmitter`: `on(name, fn)`, `off(name, fn)`, `emit(name, ...args)` is naam ke saare functions bulaye. `once(name, fn)` sirf ek baar.' }, starter: '', solution: `class EventEmitter {
  #listeners = new Map();
  on(name, fn) {
    if (!this.#listeners.has(name)) this.#listeners.set(name, new Set());
    this.#listeners.get(name).add(fn);
  }
  off(name, fn) {
    this.#listeners.get(name)?.delete(fn);
  }
  once(name, fn) {
    const wrapper = (...args) => {
      this.off(name, wrapper);
      fn(...args);
    };
    this.on(name, wrapper);
  }
  emit(name, ...args) {
    for (const fn of [...(this.#listeners.get(name) ?? [])]) fn(...args);
  }
}`, test: `return jsx({"do":[["x","(() => { const e = new EventEmitter(), l = []; e.on('a', (x) => l.push(x)); e.emit('a', 1); e.emit('b', 2); e.emit('a', 3); return l; })()"],["x","(() => { const e = new EventEmitter(), l = []; const f = () => l.push('f'); e.on('a', f); e.off('a', f); e.once('a', () => l.push('o')); e.emit('a'); e.emit('a'); return l; })()"]]},["[1, 3]","[\\"o\\"]"]);` } },
    { exercise: { task: { en: `\`Matrix(rows)\`: \`get(r, c)\`, \`plus(other)\`, \`times(other)\` as new matrices, \`toString()\` with lines like \`'1 2'\`.`, hi: `\`Matrix(rows)\`: \`get(r, c)\`, \`plus(other)\`, \`times(other)\` naye matrix, \`toString()\` lines \`'1 2'\` jaisi.` }, starter: '', solution: `class Matrix {
  constructor(rows) {
    this.rows = rows;
  }
  get(r, c) {
    return this.rows[r][c];
  }
  plus(other) {
    return new Matrix(
      this.rows.map((row, r) => row.map((x, c) => x + other.get(r, c))),
    );
  }
  times(other) {
    return new Matrix(
      this.rows.map((row) =>
        other.rows[0].map((_, c) =>
          row.reduce((s, x, i) => s + x * other.get(i, c), 0),
        ),
      ),
    );
  }
  toString() {
    return this.rows.map((r) => r.join(' ')).join('\\n');
  }
}`, test: 'return jsx({"do":[["x","new Matrix([[1, 2], [3, 4]]).times(new Matrix([[0, 1], [1, 0]])).toString()"],["x","new Matrix([[1, 2]]).plus(new Matrix([[5, 5]])).rows"]]},["\\"2 1\\\\n4 3\\"","[[6, 7]]"]);' } },
    { exercise: { task: { en: '`History(start)`: getter `value`, `set(v)`, `undo()`, `redo()`. After a new `set` there is nothing left to redo.', hi: '`History(start)`: getter `value`, `set(v)`, `undo()`, `redo()`. Naye `set` ke baad redo khaali.' }, starter: '', solution: `class History {
  #past = [];
  #future = [];
  #now;
  constructor(start) {
    this.#now = start;
  }
  get value() {
    return this.#now;
  }
  set(v) {
    this.#past.push(this.#now);
    this.#now = v;
    this.#future = [];
  }
  undo() {
    if (!this.#past.length) return;
    this.#future.push(this.#now);
    this.#now = this.#past.pop();
  }
  redo() {
    if (!this.#future.length) return;
    this.#past.push(this.#now);
    this.#now = this.#future.pop();
  }
}`, test: `return jsx({"do":[["x","(() => { const h = new History('a'); h.set('b'); h.set('c'); h.undo(); const x = h.value; h.undo(); h.undo(); const y = h.value; h.redo(); return [x, y, h.value]; })()"],["x","(() => { const h = new History(1); h.set(2); h.undo(); h.set(3); h.redo(); return h.value; })()"]]},["[\\"b\\", \\"a\\", \\"b\\"]","3"]);` } },
    { exercise: { task: { en: '`LinkedList`: `add(value)` at the end, `remove(value)` (the first one), `toArray()`, `reverse()`. Use nodes `{ value, next }`, no array inside.', hi: '`LinkedList`: `add(value)` ant mein, `remove(value)` (pehla), `toArray()`, `reverse()`. Nodes `{ value, next }`, andar array nahi.' }, starter: '', solution: `class LinkedList {
  head = null;
  add(value) {
    const node = { value, next: null };
    if (!this.head) {
      this.head = node;
      return;
    }
    let last = this.head;
    while (last.next) last = last.next;
    last.next = node;
  }
  remove(value) {
    if (!this.head) return;
    if (this.head.value === value) {
      this.head = this.head.next;
      return;
    }
    let node = this.head;
    while (node.next && node.next.value !== value) node = node.next;
    if (node.next) node.next = node.next.next;
  }
  reverse() {
    let before = null;
    let node = this.head;
    while (node) {
      const next = node.next;
      node.next = before;
      before = node;
      node = next;
    }
    this.head = before;
  }
  toArray() {
    const list = [];
    for (let n = this.head; n; n = n.next) list.push(n.value);
    return list;
  }
}`, test: `return jsx({"do":[["x","(() => { const l = new LinkedList(); l.add(1); l.add(2); l.add(3); l.remove(2); l.add(4); l.reverse(); return l.toArray(); })()"],["x","(() => { const l = new LinkedList(); l.remove(1); l.add('a'); l.remove('a'); return l.toArray(); })()"]]},["[4, 3, 1]","[]"]);` } },
    { exercise: { task: { en: `\`Validator\`: \`new Validator().min(3).max(10).matches(/^[a-z]+$/).test(text)\` gives a list of the broken rules: \`'min'\`, \`'max'\`, \`'matches'\`.`, hi: `\`Validator\`: \`new Validator().min(3).max(10).matches(/^[a-z]+$/).test(text)\` toote rules ki list de: \`'min'\`, \`'max'\`, \`'matches'\`.` }, starter: '', solution: `class Validator {
  #rules = [];
  #add(name, ok) {
    this.#rules.push([name, ok]);
    return this;
  }
  min(n) {
    return this.#add('min', (t) => t.length >= n);
  }
  max(n) {
    return this.#add('max', (t) => t.length <= n);
  }
  matches(re) {
    return this.#add('matches', (t) => re.test(t));
  }
  test(text) {
    return this.#rules.filter(([, ok]) => !ok(text)).map(([name]) => name);
  }
}`, test: `return jsx({"do":[["x","new Validator().min(3).max(10).matches(/^[a-z]+$/).test('A')"],["x","new Validator().min(3).max(10).matches(/^[a-z]+$/).test('hello')"],["x","new Validator().max(2).test('abc')"]]},["[\\"min\\", \\"matches\\"]","[]","[\\"max\\"]"]);` } },
    { exercise: { task: { en: '`ParkingLot(places)`: `enter(plate)` gives the number of the lowest free place (from 1) or null; a car that is already in gets its place again; `leave(plate)`; getter `free`.', hi: '`ParkingLot(places)`: `enter(plate)` sabse chhoti khaali jagah ka number (1 se) ya null; pehle se andar car ko wahi jagah; `leave(plate)`; getter `free`.' }, starter: '', solution: `class ParkingLot {
  #places;
  constructor(places) {
    this.#places = new Array(places).fill(null);
  }
  enter(plate) {
    let i = this.#places.indexOf(plate);
    if (i === -1) i = this.#places.indexOf(null);
    if (i === -1) return null;
    this.#places[i] = plate;
    return i + 1;
  }
  leave(plate) {
    const i = this.#places.indexOf(plate);
    if (i !== -1) this.#places[i] = null;
  }
  get free() {
    return this.#places.filter((p) => p === null).length;
  }
}`, test: `return jsx({"do":[["x","(() => { const p = new ParkingLot(2); return [p.enter('A'), p.enter('B'), p.enter('C'), p.enter('A'), p.free]; })()"],["x","(() => { const p = new ParkingLot(2); p.enter('A'); p.enter('B'); p.leave('A'); return [p.enter('C'), p.free]; })()"]]},["[1, 2, null, 1, 0]","[1, 0]"]);` } },
    { exercise: { task: { en: '`Elevator(floors)`: starts at 0. `call(floor)` remembers a floor (only valid ones, no doubles); `step()` moves one floor towards the first call and removes it on arrival; getter `floor`.', hi: '`Elevator(floors)`: 0 se shuru. `call(floor)` floor yaad rakhe (sirf sahi, doubles nahi); `step()` pehle call ki taraf ek floor, pahunchne par hataye; getter `floor`.' }, starter: '', solution: `class Elevator {
  #floors;
  #calls = [];
  #at = 0;
  constructor(floors) {
    this.#floors = floors;
  }
  get floor() {
    return this.#at;
  }
  call(floor) {
    if (floor < 0 || floor >= this.#floors || this.#calls.includes(floor))
      return;
    this.#calls.push(floor);
  }
  step() {
    if (!this.#calls.length) return;
    this.#at += Math.sign(this.#calls[0] - this.#at);
    if (this.#at === this.#calls[0]) this.#calls.shift();
  }
}`, test: 'return jsx({"do":[["x","(() => { const e = new Elevator(5), l = []; e.call(2); e.call(1); e.call(9); for (let i = 0; i < 5; i++) { e.step(); l.push(e.floor); } return l; })()"]]},["[1, 2, 1, 1, 1]"]);' } },
  ],
};
