export default {
  id: 'js-error-kinds',
  title: { en: 'The kinds of errors, and your own ones', hi: 'Errors ke prakaar, aur apne khud ke' },
  blocks: [
    { en: `Built in: \`Error\` (general), \`TypeError\` (wrong kind of value), \`RangeError\` (value out of range), \`ReferenceError\` (unknown name), \`SyntaxError\` (grammar, also from \`JSON.parse\`), \`URIError\`, \`EvalError\`, \`AggregateError\` (several at once, from \`Promise.any\`), and \`SuppressedError\`.

In bigger programs you make your own: \`class NotFoundError extends Error\`. Then the caller can decide: "not found" → show a message, everything else → pass on with \`throw error\`.

With \`cause\` you keep the original reason: \`new Error('Could not load the profile', { cause: error })\`.`, hi: `Built-in: \`Error\` (general), \`TypeError\` (galat tarah ki value), \`RangeError\` (range se bahar), \`ReferenceError\` (anjaan naam), \`SyntaxError\` (grammar, \`JSON.parse\` se bhi), \`URIError\`, \`EvalError\`, \`AggregateError\` (kai ek saath, \`Promise.any\` se), aur \`SuppressedError\`.

Bade programs mein apne banao: \`class NotFoundError extends Error\`. Phir bulane wala decide kare: "nahi mila" → message, baaki sab → \`throw error\` se aage.

\`cause\` se asli wajah rakho: \`new Error('Could not load the profile', { cause: error })\`.` },
    { title: { en: 'Own kinds, and passing on', hi: 'Apne prakaar, aur aage bhejna' }, code: `class NotFoundError extends Error {
  constructor(what) {
    super(\`\${what} was not found\`);
    this.name = 'NotFoundError';
    this.what = what;
  }
}
function find(id) {
  if (id === 1) return 'Asha';
  if (id === 2) throw new NotFoundError('user 2');
  return undefined.name;
}
for (const id of [1, 2, 3]) {
  try {
    console.log(find(id));
  } catch (error) {
    if (error instanceof NotFoundError) console.log('Please check:', error.message);
    else console.log('A real bug:', error.name);
  }
}
const outer = new Error('Profile could not be loaded', { cause: new TypeError('no net') });
console.log(outer.cause.name, String(outer));` },
    { exercise: { task: { en: `Write the class \`ValidationError extends Error\` with \`name\` \`'ValidationError'\` and a property \`field\`: \`new ValidationError('age', 'too young')\`.`, hi: `Class \`ValidationError extends Error\`: \`name\` \`'ValidationError'\` aur property \`field\`: \`new ValidationError('age', 'too young')\`.` }, starter: '', solution: `class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}`, test: `return jsx({"do":[["x","(() => { const e = new ValidationError('age', 'too young'); return [e.name, e.field, e.message, e instanceof Error]; })()"],["x","String(new ValidationError('a', 'b'))"]]},["[\\"ValidationError\\", \\"age\\", \\"too young\\", true]","\\"ValidationError: b\\""]);` } },
    { exercise: { task: { en: `Write \`loadConfig(text)\`: it parses JSON. Broken text throws an \`Error\` with the message \`'Config is broken'\` and the original error as \`cause\`.`, hi: `\`loadConfig(text)\` likho: JSON parse kare. Toota text \`Error\` de, message \`'Config is broken'\`, asli error \`cause\` mein.` }, starter: '', solution: `function loadConfig(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error('Config is broken', { cause: error });
  }
}`, test: `return jsx({"do":[["x","loadConfig('{\\"a\\":1}')"],["x","(() => { try { loadConfig('{'); } catch (e) { return [e.message, e.cause.name]; } })()"]]},["{ a: 1 }","[\\"Config is broken\\", \\"SyntaxError\\"]"]);` } },
    { exercise: { task: { en: `Write \`handle(fn)\`: runs \`fn\`. A \`RangeError\` becomes the text \`'out of range'\`, all other errors go on to the caller.`, hi: `\`handle(fn)\` likho: \`fn\` chalaye. \`RangeError\` text \`'out of range'\` bane, baaki errors aage jaayein.` }, starter: '', solution: `function handle(fn) {
  try {
    return fn();
  } catch (error) {
    if (error instanceof RangeError) return 'out of range';
    throw error;
  }
}`, test: `return jsx({"do":[["x","handle(() => 'x'.repeat(-1))"],["x","handle(() => 5)"],["x","(() => { try { handle(() => null.a); return 'swallowed'; } catch (e) { return e.name; } })()","Other errors must be thrown again","Baaki errors phir throw hon"]]},["\\"out of range\\"","5","\\"TypeError\\""]);` } },
    { quiz: [{ q: { en: `What is \`'x'.repeat(-1)\`?`, hi: `\`'x'.repeat(-1)\` kya hai?` }, options: [`\`''\``, 'TypeError', 'RangeError'], answer: 2, why: { en: 'The type is right (a number), but the value is out of the allowed range.', hi: 'Type sahi (number), par value allowed range se bahar.' } }] },
  ],
};
