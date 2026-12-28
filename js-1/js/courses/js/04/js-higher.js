export default {
  id: 'js-higher',
  title: { en: 'Functions that make functions: compose, curry, partial', hi: 'Functions banane wale functions: compose, curry, partial' },
  blocks: [
    { en: `Since functions are values, you can build new functions from old ones. Three patterns you meet in every bigger project:

- **Compose / pipe**: connect small functions to a line of machines. \`pipe(trim, upper, exclaim)('  hi ')\`.
- **Partial application**: fill in some parameters now, the others later. \`const add5 = (x) => add(5, x)\`.
- **Currying**: a function with several parameters becomes a chain of functions with one each: \`add(1)(2)(3)\`.

What is this good for? Small, tested parts that can be put together again and again, instead of one big function that nobody understands.`, hi: `Functions values hain, isliye purane se naye bana sakte ho. Har bade project mein teen patterns:

- **Compose / pipe**: chhote functions ko machine line mein jodo. \`pipe(trim, upper, exclaim)('  hi ')\`.
- **Partial application**: kuch parameters abhi, baaki baad mein. \`const add5 = (x) => add(5, x)\`.
- **Currying**: kai parameters wala function ek-ek parameter wale functions ki chain: \`add(1)(2)(3)\`.

Fayda? Chhote, tested hisse jo baar-baar jud sakein, ek bade function ki jagah jo kisi ko samajh na aaye.` },
    { title: { en: 'A line of small machines', hi: 'Chhoti machines ki line' }, code: `const pipe = (...fns) => (value) => fns.reduce((v, fn) => fn(v), value);

const trim = (t) => t.trim();
const lower = (t) => t.toLowerCase();
const dashes = (t) => t.replaceAll(' ', '-');

const slug = pipe(trim, lower, dashes);
console.log(slug('  My First Blog Post '));

const discount = (percent) => (price) => price - (price * percent) / 100;
const summerSale = discount(20);
console.log([100, 250].map(summerSale));` },
    { exercise: { task: { en: 'Write `compose2(f, g)`: a function that first uses `g`, then `f` on the result: f(g(x)).', hi: '`compose2(f, g)` likho: pehle `g`, phir result par `f`: f(g(x)).' }, starter: '', solution: 'const compose2 = (f, g) => (x) => f(g(x));', test: 'return jsx({"do":[["x","compose2((n) => n + 1, (n) => n * 10)(5)"],["x","compose2((t) => t.length, (n) => String(n))(12345)"]]},["51","5"]);' } },
    { exercise: { task: { en: 'Write `pipe(...fns)`: the value goes through all functions from left to right.', hi: '`pipe(...fns)` likho: value saare functions mein left se right jaaye.' }, starter: '', solution: `function pipe(...fns) {
  return (value) => {
    for (const fn of fns) value = fn(value);
    return value;
  };
}`, test: `return jsx({"do":[["x","pipe((n) => n + 1, (n) => n * 2)(3)"],["x","pipe()(7)"],["x","pipe((t) => t.trim(), (t) => t.length)('  abc ')"]]},["8","7","3"]);` } },
    { exercise: { task: { en: 'Write `curry3(fn)`: it turns a function with three parameters into `f(a)(b)(c)`.', hi: '`curry3(fn)` likho: teen parameters wale function ko `f(a)(b)(c)` bana de.' }, starter: '', solution: 'const curry3 = (fn) => (a) => (b) => (c) => fn(a, b, c);', test: `return jsx({"do":[["x","curry3((a, b, c) => a + b + c)(1)(2)(3)"],["x","curry3((a, b, c) => [c, b, a])('x')('y')('z')"]]},["6","[\\"z\\", \\"y\\", \\"x\\"]"]);` } },
    { exercise: { task: { en: 'Write `partial(fn, ...first)`: a function that fills the first parameters and takes the others later.', hi: '`partial(fn, ...first)` likho: pehle parameters bhar de, baaki baad mein le.' }, starter: '', solution: `const partial =
  (fn, ...first) =>
  (...rest) =>
    fn(...first, ...rest);`, test: 'return jsx({"do":[["x","partial((a, b, c) => `${a}${b}${c}`, 1, 2)(3)"],["x","partial(Math.max, 10)(3, 20)"]]},["\\"123\\"","20"]);' } },
    { exercise: { task: { en: 'Write `flip(fn)`: the same function with its two parameters swapped.', hi: '`flip(fn)` likho: wahi function, do parameters ulte.' }, starter: '', solution: 'const flip = (fn) => (a, b) => fn(b, a);', test: `return jsx({"do":[["x","flip((a, b) => a - b)(2, 10)"],["x","flip((a, b) => \`\${a}/\${b}\`)('x', 'y')"]]},["8","\\"y/x\\""]);` } },
    { exercise: { task: { en: 'Write `not(test)`: a test that says the opposite.', hi: '`not(test)` likho: ulta jawab dene wala test.' }, starter: '', solution: `const not =
  (test) =>
  (...args) =>
    !test(...args);`, test: 'return jsx({"do":[["x","[1, 2, 3, 4].filter(not((n) => n % 2 === 0))"],["x","not(() => true)()"]]},["[1, 3]","false"]);' } },
    { exercise: { task: { en: 'Write `both(a, b)`: a test that is true when both tests are true.', hi: '`both(a, b)` likho: test jo true ho jab dono tests true hon.' }, starter: '', solution: 'const both = (a, b) => (value) => a(value) && b(value);', test: 'return jsx({"do":[["x","[1, 5, 10, 15].filter(both((n) => n > 3, (n) => n < 12))"]]},["[5, 10]"]);' } },
    { exercise: { task: { en: 'Write `sumAll`: it can be called as `sumAll(1)(2)(3)()`. The empty call gives the sum.', hi: '`sumAll` likho: `sumAll(1)(2)(3)()` ki tarah bula sakein. Khaali call jod de.' }, starter: '', solution: `function sumAll(total) {
  return (next) => (next === undefined ? total : sumAll(total + next));
}`, test: 'return jsx({"do":[["x","sumAll(1)(2)(3)()"],["x","sumAll(10)()"]]},["6","10"]);' } },
    { quiz: [{ q: { en: '`const add = a => b => a + b;` How do you call it?', hi: '`const add = a => b => a + b;` ise kaise bulaoge?' }, options: ['`add(1, 2)`', '`add(1)(2)`', '`add[1][2]`'], answer: 1, why: { en: 'The first call gives a function, the second one gives the result.', hi: 'Pehla call function deta hai, doosra result.' } }] },
  ],
};
