export default {
  id: 'js-ts-classes',
  title: { en: 'Classes, enums, async, overloads', hi: 'Classes, enums, async, overloads' },
  blocks: [
    { en: `- Fields with a type: \`name: string;\`. Visibility: \`private\`, \`protected\`, \`public\` (only checked by TypeScript) or \`#name\` (really private).
- Short form: \`constructor(private readonly db: Db) {}\` makes the field at the same time
- \`implements Shape\`: a class promises to have the shape of an interface. \`abstract class\`: only for inheriting.
- \`async\` functions give \`Promise<T>\`
- **Enums** exist (\`enum Color { Red, Green }\`), but many teams prefer unions of texts or an object with \`as const\`
- **Overloads**: several signatures for one function, if the result depends on the kind of input`, hi: `- Type wale fields: \`name: string;\`. Visibility: \`private\`, \`protected\`, \`public\` (sirf TypeScript jaanchta hai) ya \`#name\` (sach mein private).
- Chhota form: \`constructor(private readonly db: Db) {}\` field bhi bana deta hai
- \`implements Shape\`: class interface ke shape ka vaada karti hai. \`abstract class\`: sirf inherit karne ke liye.
- \`async\` functions \`Promise<T>\` dete hain
- **Enums** hain (\`enum Color { Red, Green }\`), par kai teams texts ke union ya \`as const\` object pasand karti hain
- **Overloads**: ek function ke kai signatures, jab result input ke type par depend kare` },
    { title: { en: 'Notifiers behind one interface', hi: 'Ek interface ke peeche notifiers' }, code: `interface Notifier { send(to: string, text: string): Promise<boolean> }

class MailNotifier implements Notifier {
  constructor(private readonly from: string) {}
  async send(to: string, text: string) {
    console.log(\`mail \${this.from} -> \${to}: \${text}\`);
    return true;
  }
}
class LoudNotifier implements Notifier {
  constructor(private readonly inner: Notifier) {}
  send(to: string, text: string) { return this.inner.send(to, text.toUpperCase()); }
}
const n: Notifier = new LoudNotifier(new MailNotifier('shop'));
n.send('asha', 'your order is ready').then((ok) => console.log(ok));

enum Level { Low = 1, High = 10 }
console.log(Level.High, Level[1]);`, lang: 'ts' },
    { exercise: { task: { en: 'Write the class `Wallet` with a private `balance` (starts at 0), `add(amount: number): void`, `pay(amount: number): boolean` (false if there is not enough) and the getter `amount`.', hi: 'Class `Wallet` likho: private `balance` (0 se), `add(amount: number): void`, `pay(amount: number): boolean` (kam ho toh false), getter `amount`.' }, lang: 'ts', types: [['ok', 'const w = new Wallet(); w.add(5); const b: boolean = w.pay(1);'], ['bad', 'const w = new Wallet(); w.balance = 1000000;'], ['bad', 'const w = new Wallet(); w.amount = 5;']], starter: '', solution: `class Wallet {
  private balance = 0;
  add(amount: number): void {
    this.balance += amount;
  }
  pay(amount: number): boolean {
    if (amount > this.balance) return false;
    this.balance -= amount;
    return true;
  }
  get amount(): number {
    return this.balance;
  }
}`, test: 'return jsx({"do":[["x","(() => { const w = new Wallet(); w.add(100); return [w.pay(30), w.pay(500), w.amount]; })()"]]},["[true, false, 70]"]);' } },
    { exercise: { task: { en: '`Storage2` is an interface with `get(key: string): string | null` and `set(key: string, value: string): void`. Write the class `MemoryStorage` that `implements` it.', hi: '`Storage2` interface: `get(key: string): string | null`, `set(key: string, value: string): void`. Class `MemoryStorage` likho jo `implements` kare.' }, lang: 'ts', types: [['ok', `const s: Storage2 = new MemoryStorage(); const x: string | null = s.get('a');`], ['bad', `new MemoryStorage().set('a', 5);`]], starter: '', solution: `interface Storage2 {
  get(key: string): string | null;
  set(key: string, value: string): void;
}
class MemoryStorage implements Storage2 {
  private data = new Map<string, string>();
  get(key: string): string | null {
    return this.data.get(key) ?? null;
  }
  set(key: string, value: string): void {
    this.data.set(key, value);
  }
}`, test: `return jsx({"do":[["x","(() => { const m = new MemoryStorage(); m.set('a', '1'); return [m.get('a'), m.get('b') === null]; })()"]],"src":[["/implements\\\\s+Storage2/","Use implements Storage2","implements Storage2 use karo"]]},["[\\"1\\", true]"]);` } },
    { exercise: { task: { en: '`load<T>(value, ms)` waits and gives the value back. Write it with the right return type.', hi: '`load<T>(value, ms)` ruk kar value wapas deta hai. Sahi return type ke saath likho.' }, lang: 'ts', types: [['ok', `const p: Promise<number> = load(5, 1); load('a', 1).then((s) => s.toUpperCase());`], ['bad', 'const n: number = load(5, 1);']], starter: '', solution: `async function load<T>(value: T, ms: number): Promise<T> {
  await new Promise<void>((done) => setTimeout(done, ms));
  return value;
}`, test: `return jsx({"do":[["x","load(5, 5)"],["x","load('x', 1)"]]},["5","\\"x\\""]);` } },
    { exercise: { task: { en: `Overloads: \`make('number')\` gives a number (0), \`make('text')\` a text (\`''\`), and TypeScript knows which.`, hi: `Overloads: \`make('number')\` number (0) de, \`make('text')\` text (\`''\`), aur TypeScript jaane kaunsa.` }, lang: 'ts', types: [['ok', `const n: number = make('number'); const s: string = make('text');`], ['bad', `const n: number = make('text');`]], starter: '', solution: `function make(kind: 'number'): number;
function make(kind: 'text'): string;
function make(kind: 'number' | 'text'): number | string {
  return kind === 'number' ? 0 : '';
}`, test: `return jsx({"do":[["x","[make('number'), make('text')]"]]},["[0, \\"\\"]"]);` } },
    { quiz: [{ q: { en: 'What is `private` in TypeScript at run time?', hi: 'TypeScript ka `private` chalte waqt kya hai?' }, options: [{ en: 'Nothing: only the compiler watches it', hi: 'Kuch nahi: sirf compiler dekhta hai' }, { en: 'Really unreachable', hi: 'Sach mein band' }, { en: 'Encrypted', hi: 'Encrypted' }], answer: 0, why: { en: '`#name` is really private, also at run time.', hi: '`#name` chalte waqt bhi sach mein private.' } }] },
  ],
};
