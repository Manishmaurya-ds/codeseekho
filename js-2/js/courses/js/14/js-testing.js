export default {
  id: 'js-testing',
  title: { en: 'Write tests', hi: 'Tests likho' },
  blocks: [
    { en: `A test is code that checks code. You write down once what should come out, and from then on the computer checks it after every change, in a second. So you can improve old code without fear.

The words you find in every test tool:

- \`describe('cart', () => { … })\`: a group
- \`test('adds prices', () => { … })\` (or \`it\`): one case
- \`expect(sum([1, 2])).toBe(3)\`: the expectation

What do you test? The normal case, the edges (empty list, 0, one element, very long), and the wrong inputs. In **TDD** the test is written first: red (fails) → green (simplest solution) → tidy up.

You will build a small test tool yourself now. Then the big ones (Vitest, Jest, node:test) hold no secrets any more.`, hi: `Test wo code hai jo code jaanchta hai. Ek baar likho kya aana chahiye, phir har badlaav ke baad computer ek second mein jaanchta hai. Purana code bina dar ke sudhaar sakte ho.

Har test tool ke shabd:

- \`describe('cart', () => { … })\`: group
- \`test('adds prices', () => { … })\` (ya \`it\`): ek case
- \`expect(sum([1, 2])).toBe(3)\`: ummeed

Kya test karein? Normal case, kinare (khaali list, 0, ek element, bahut lamba), aur galat inputs. **TDD** mein test pehle: red (fail) → green (sabse simple solution) → saaf karo.

Ab khud chhota test tool banaoge. Phir bade wale (Vitest, Jest, node:test) mein koi raaz nahi rahega.` },
    { title: { en: 'A test tool in twenty lines', hi: 'Bees lines ka test tool' }, code: `const results = [];
function test(name, fn) {
  try { fn(); results.push(\`ok   \${name}\`); }
  catch (e) { results.push(\`FAIL \${name}: \${e.message}\`); }
}
const expect = (got) => ({
  toBe(want) { if (!Object.is(got, want)) throw new Error(\`expected \${want}, got \${got}\`); },
  toEqual(want) { if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error('not equal'); },
  toThrow() { try { got(); } catch { return; } throw new Error('did not throw'); },
});

const sum = (list) => list.reduce((a, b) => a + b, 0);
test('adds numbers', () => expect(sum([1, 2])).toBe(3));
test('empty list is 0', () => expect(sum([])).toBe(0));
test('this one is wrong on purpose', () => expect(sum([1])).toBe(2));
test('null throws', () => expect(() => sum(null)).toThrow());
console.log(results.join('\\n'));` },
    { exercise: { task: { en: `Write \`expectBe(got, want)\`: true when both are equal (\`Object.is\`), otherwise an \`Error\` with the message \`'expected 3, got 5'\`.`, hi: `\`expectBe(got, want)\` likho: barabar (\`Object.is\`) ho toh true, warna message \`'expected 3, got 5'\` wala \`Error\`.` }, starter: '', solution: `function expectBe(got, want) {
  if (!Object.is(got, want))
    throw new Error(\`expected \${want}, got \${got}\`);
  return true;
}`, test: 'return jsx({"do":[["x","expectBe(NaN, NaN)"],["x","(() => { try { expectBe(5, 3); } catch (e) { return e.message; } })()"]]},["true","\\"expected 3, got 5\\""]);' } },
    { exercise: { task: { en: 'Write `runTests(tests)`: gets an object name → function and gives `{ passed, failed: [names] }`.', hi: '`runTests(tests)` likho: naam → function wala object le, `{ passed, failed: [naam] }` de.' }, starter: '', solution: `function runTests(tests) {
  let passed = 0;
  const failed = [];
  for (const [name, fn] of Object.entries(tests)) {
    try {
      fn();
      passed++;
    } catch {
      failed.push(name);
    }
  }
  return { passed, failed };
}`, test: `return jsx({"do":[["x","runTests({ a: () => {}, b: () => { throw new Error('x'); }, c: () => {} })"],["x","runTests({})"]]},[["{ passed: 2, failed: [\\"b\\"] }","{ failed: [\\"b\\"], passed: 2 }"],["{ passed: 0, failed: [] }","{ failed: [], passed: 0 }"]]);` } },
    { exercise: { task: { en: 'Write a spy: `spy()` gives a function that remembers its calls in `calls` (lists of parameters) and gives back what was set with `returns(value)`.', hi: 'Spy likho: `spy()` function de jo apne calls `calls` mein yaad rakhe (parameters ki lists) aur `returns(value)` se set kiya wapas de.' }, starter: '', solution: `function spy() {
  let result;
  const fn = (...args) => {
    fn.calls.push(args);
    return result;
  };
  fn.calls = [];
  fn.returns = (value) => {
    result = value;
    return fn;
  };
  return fn;
}`, test: `return jsx({"do":[["x","(() => { const s = spy().returns(7); return [s(1, 2), s('x'), s.calls]; })()"]]},["[7, 7, [[1, 2], [\\"x\\"]]]"]);` } },
    { exercise: { task: { en: `These tests describe a function \`initialsOf\`: \`'Asha Rao'\` → \`'AR'\`, \`'  om  '\` → \`'O'\`, \`''\` → \`''\`, \`'mia van der berg'\` → \`'MVDB'\`. Write the function (TDD).`, hi: `Ye tests function \`initialsOf\` batate hain: \`'Asha Rao'\` → \`'AR'\`, \`'  om  '\` → \`'O'\`, \`''\` → \`''\`, \`'mia van der berg'\` → \`'MVDB'\`. Function likho (TDD).` }, starter: '', solution: `function initialsOf(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0].toUpperCase())
    .join('');
}`, test: `return jsx({"do":[["x","initialsOf('Asha Rao')"],["x","initialsOf('  om  ')"],["x","initialsOf('')"],["x","initialsOf('mia van der berg')"]]},["\\"AR\\"","\\"O\\"","\\"\\"","\\"MVDB\\""]);` } },
    { quiz: [{ q: { en: 'Which inputs are worth a test for `average(list)`?', hi: '`average(list)` ke liye kaunse inputs test karne layak?' }, options: [{ en: 'Only `[1, 2, 3]`', hi: 'Sirf `[1, 2, 3]`' }, { en: '`[1, 2, 3]`, `[5]`, `[]`, numbers with a point, negative ones', hi: '`[1, 2, 3]`, `[5]`, `[]`, point wale numbers, negative' }, { en: 'All possible lists', hi: 'Saari possible lists' }], answer: 1, why: { en: 'The normal case and the edges. The empty list is the most popular place for bugs.', hi: 'Normal case aur kinare. Khaali list bugs ki sabse pasandeeda jagah.' } }] },
  ],
};
