// Helpers for writing DSA lessons compactly. Every coding problem is checked by the Python runtime's
// check_fn / check_cls / check_io (js/runners/cs_runtime.py) against a reference on examples + random cases.
export const c = String.raw;
const py = (v) => JSON.stringify(v); // a JS string → a valid Python string literal

export const p = (en, hi) => ({ en, hi });
export const h = (en, hi) => ({ h: { en, hi } });
export const tip = (en, hi) => ({ tip: { en, hi } });
export const warn = (en, hi) => ({ warn: { en, hi } });

/** A runnable example plus its line-by-line explanation. */
export const ex = (titleEn, titleHi, code, howEn, howHi) => [
  { title: { en: titleEn, hi: titleHi }, code },
  ...(howEn ? [{ how: { en: howEn, hi: howHi } }] : []),
];
/** An example that reads input(): stdin is put into the Input box. */
export const exIn = (titleEn, titleHi, stdin, code, howEn, howHi) => [
  { title: { en: titleEn, hi: titleHi }, code, stdin },
  ...(howEn ? [{ how: { en: howEn, hi: howHi } }] : []),
];
/** Code that is shown but not run (other languages, errors on purpose, slow demos). */
export const show = (titleEn, titleHi, code, howEn, howHi) => [
  { title: { en: titleEn, hi: titleHi }, code, run: false },
  ...(howEn ? [{ how: { en: howEn, hi: howHi } }] : []),
];

const opt = (o) => (Array.isArray(o) ? { en: o[0], hi: o[1] } : o.replace(/`/g, '')); // code options are drawn as code anyway
/** Multiple choice. options: strings or [en, hi] pairs; answer: index. */
export const mcq = (qEn, qHi, options, answer, whyEn, whyHi, code) => ({
  q: { en: qEn, hi: qHi }, ...(code ? { code } : {}), options: options.map(opt), answer, why: { en: whyEn, hi: whyHi },
});
/** "What does this print?" (typed answer, verified by running the code). */
export const out = (code, answer, whyEn, whyHi) => ({
  q: { en: 'What does this print?', hi: 'Ye kya print karega?' }, code, answer: String(answer), out: true, why: { en: whyEn, hi: whyHi },
});
export const quiz = (...qs) => ({ quiz: qs });

export const LISTNODE = c`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
`;
export const TREENODE = c`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
`;

const pylist = (xs) => `[${xs.map(py).join(', ')}]`;
const kw = (pairs) => pairs.filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => `, ${k}=${v}`).join('');
const task = (o) => ({ en: o.en, hi: o.hi });
/**
 * A "write this function" problem.
 * o = { en, hi, sig: 'name(a, b)', sol, ref?, cases?: 'python list of arg tuples', gen?: 'python expr using R',
 *       n?, mode?: 'eq'|'sorted'|'deep'|'set'|'float'|'lambda got, want, args: ...', one?: true (single argument),
 *       io?: 'L.'/'T' (convert args: L = linked list, T = tree, C = [values, pos] list with a cycle, K = list of lists),
 *       out?: 'L'|'T'|'K' (list of lists)|'I' (index of the returned node in the first list, -1 for None), mutate?: index, ex?: [python asserts],
 *       forbid?: [...], big?, limit?, hint?: [en, hi], starter? }
 */
export function fn(o) {
  const name = o.sig.split('(')[0].trim();
  const uses = (o.io || '') + (o.out || '') + (o.needs || '');
  const pre = (/[LCKI]/.test(uses) ? LISTNODE + '\n\n' : '') + (uses.includes('T') ? TREENODE + '\n\n' : '');
  const starter = o.starter ?? `${pre}def ${o.sig}:\n    pass\n`;
  const solution = pre + o.sol.trim() + '\n';
  const ref = pre + (o.ref || o.sol).trim() + '\n';
  const test = `check_fn(${py(name)}, ${py(ref)}` + kw([
    ['cases', o.cases], ['gen', o.gen && py(o.gen)], ['n', o.n], ['mode', o.mode && py(o.mode)],
    ['one', o.one ? 'True' : undefined], ['args_in', o.io && py(o.io)], ['out', o.out && py(o.out)],
    ['mutate', o.mutate], ['examples', o.ex && pylist(o.ex)], ['forbid', o.forbid && pylist(o.forbid)],
    ['big', o.big && py(o.big)], ['limit', o.limit], ['bigref', o.big && o.ref && py(solution)],
  ]) + ')';
  return { exercise: { task: task(o), starter, test, solution, ...(o.hint ? { hint: { en: o.hint[0], hi: o.hint[1] } } : {}) } };
}

/**
 * A "design this class" problem. o = { en, hi, name, sol, ref?, ops: 'python list of op sequences', gen?, n?, starter, hint? }
 * Each op sequence: [(ctor args), ("method", arg, ...), ...]; every return value is compared with the reference.
 */
export function cls(o) {
  const test = `check_cls(${py(o.name)}, ${py((o.ref || o.sol).trim() + '\n')}` + kw([
    ['ops', o.ops], ['gen', o.gen && py(o.gen)], ['n', o.n], ['forbid', o.forbid && pylist(o.forbid)],
  ]) + ')';
  return { exercise: { task: task(o), starter: o.starter, test, solution: o.sol.trim() + '\n', ...(o.hint ? { hint: { en: o.hint[0], hi: o.hint[1] } } : {}) } };
}

/**
 * A "read input, print output" program. o = { en, hi, sol, inputs: [strings], gen?, n?, starter?, hint? }
 * The first input is put into the Input box so Run works straight away.
 */
export function prog(o) {
  const test = `check_io(${py(o.sol.trim() + '\n')}` + kw([
    ['inputs', o.inputs && pylist(o.inputs)], ['gen', o.gen && py(o.gen)], ['n', o.n], ['forbid', o.forbid && pylist(o.forbid)],
  ]) + ')';
  return { exercise: { task: task(o), starter: o.starter ?? '# read the input with input() and print the answer\n', stdin: o.inputs?.[0] ?? '', test, solution: o.sol.trim() + '\n', ...(o.hint ? { hint: { en: o.hint[0], hi: o.hint[1] } } : {}) } };
}

/** A program without input: it only prints (first lessons of Chapter 0). */
export const say = (o) => prog({ inputs: [''], starter: '# write your code here\n', ...o });

/** A lesson: flattens nested arrays of blocks. */
export const lesson = (id, en, hi, ...blocks) => ({ id, title: { en, hi }, blocks: blocks.flat(Infinity) });
