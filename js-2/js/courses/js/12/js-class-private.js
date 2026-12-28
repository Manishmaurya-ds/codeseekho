export default {
  id: 'js-class-private',
  title: { en: 'Fields, private parts and getters', hi: 'Fields, private hisse aur getters' },
  blocks: [
    { en: `Properties can be written directly in the class: \`count = 0;\`. A \`#\` in front makes them **private**: \`#balance\`. Nobody outside can read or change them, not even by accident: it is a SyntaxError. Methods may be private too: \`#check()\`.

That is called **encapsulation**: the outside sees only what it needs. Inside you may change everything later without breaking the code of others.

Getters and setters work like in objects: \`get balance() { return this.#balance; }\`. With only a getter the value can be read, but not written.`, hi: `Properties seedhe class mein likh sakte ho: \`count = 0;\`. Aage \`#\` lagao toh **private**: \`#balance\`. Bahar se koi na padh sakta na badal sakta, galti se bhi nahi: SyntaxError. Methods bhi private: \`#check()\`.

Ise **encapsulation** kehte hain: bahar sirf wahi dikhta hai jo chahiye. Andar baad mein sab badal sakte ho, doosron ka code nahi tootega.

Getters aur setters objects jaise: \`get balance() { return this.#balance; }\`. Sirf getter ho toh value padh sakte ho, likh nahi sakte.` },
    { title: { en: 'A bank account that protects itself', hi: 'Bank account jo khud ko bachata hai' }, code: `class Account {
  #balance = 0;
  #log = [];
  owner;

  constructor(owner) { this.owner = owner; }

  #note(text) { this.#log.push(text); }

  deposit(amount) {
    if (amount <= 0) throw new RangeError('The amount must be above 0');
    this.#balance += amount;
    this.#note(\`+\${amount}\`);
  }
  get balance() { return this.#balance; }
  get history() { return [...this.#log]; }   // a copy, not the real list
  static isAccount(x) { return #balance in x; }
}
const a = new Account('Asha');
a.deposit(500);
a.balance = 1000000;          // no setter: nothing happens
console.log(a.balance, a.history, a._balance);
console.log(Account.isAccount(a), Account.isAccount({}));` },
    { exercise: { task: { en: 'Write the class `Temperature` with a private `#celsius`, a getter `celsius`, a getter `fahrenheit` (C × 9 / 5 + 32), and a setter `celsius` that ignores values below -273.15.', hi: 'Class `Temperature`: private `#celsius`, getter `celsius`, getter `fahrenheit` (C × 9 / 5 + 32), aur setter `celsius` jo -273.15 se neeche ki values chhod de.' }, starter: '', solution: `class Temperature {
  #celsius;
  constructor(celsius) {
    this.#celsius = celsius;
  }
  get celsius() {
    return this.#celsius;
  }
  set celsius(value) {
    if (value >= -273.15) this.#celsius = value;
  }
  get fahrenheit() {
    return (this.#celsius * 9) / 5 + 32;
  }
}`, test: 'return jsx({"do":[["x","new Temperature(100).fahrenheit"],["x","(() => { const t = new Temperature(5); t.celsius = -300; const a = t.celsius; t.celsius = 20; return [a, t.celsius]; })()"],["x","Object.keys(new Temperature(1)).length"]],"src":[["/#celsius/","Make it private: #celsius","Private banao: #celsius"]]},["212","[5, 20]","0"]);' } },
    { exercise: { task: { en: 'Write the class `PasswordBox(password)`: `open(attempt)` gives true for the right password. After 3 wrong attempts in a row it stays closed for ever, also for the right one. The password must not be visible from outside.', hi: 'Class `PasswordBox(password)`: `open(attempt)` sahi password par true. Lagataar 3 galat ke baad hamesha band, sahi par bhi. Password bahar se na dikhe.' }, starter: '', solution: `class PasswordBox {
  #password;
  #wrong = 0;
  constructor(password) {
    this.#password = password;
  }
  open(attempt) {
    if (this.#wrong >= 3) return false;
    if (attempt === this.#password) {
      this.#wrong = 0;
      return true;
    }
    this.#wrong++;
    return false;
  }
}`, test: `return jsx({"do":[["x","(() => { const b = new PasswordBox('x'); return [b.open('a'), b.open('x'), b.open('a'), b.open('b'), b.open('c'), b.open('x')]; })()"],["x","JSON.stringify(new PasswordBox('secret')).includes('secret')"]]},["[false, true, false, false, false, false]","false"]);` } },
    { exercise: { task: { en: 'Write the class `Stack` with a private list: `push(x)`, `pop()`, getter `size`, getter `top`.', hi: 'Private list wali class `Stack`: `push(x)`, `pop()`, getter `size`, getter `top`.' }, starter: '', solution: `class Stack {
  #items = [];
  push(x) {
    this.#items.push(x);
  }
  pop() {
    return this.#items.pop();
  }
  get size() {
    return this.#items.length;
  }
  get top() {
    return this.#items.at(-1);
  }
}`, test: `return jsx({"do":[["x","(() => { const s = new Stack(); s.push('a'); s.push('b'); return [s.top, s.pop(), s.size, s.top]; })()"]],"src":[["/#\\\\w+/","Use a private field","Private field use karo"]]},["[\\"b\\", \\"b\\", 1, \\"a\\"]"]);` } },
    { quiz: [{ q: { en: 'What does `account.#balance` outside of the class do?', hi: 'Class ke bahar `account.#balance` kya karta hai?' }, options: [{ en: 'It gives the value', hi: 'Value deta hai' }, { en: 'It gives undefined', hi: 'undefined deta hai' }, { en: 'It is a SyntaxError', hi: 'SyntaxError' }], answer: 2, why: { en: 'The program does not even start.', hi: 'Program shuru hi nahi hota.' } }] },
  ],
};
