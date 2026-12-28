// The newest parts of JavaScript for browsers that do not have them yet (older phones, Safari).
// Nothing here replaces anything that exists. It is added to a lesson only if the lesson uses one of these names.
/* eslint-disable no-extend-native */
const NAMES = /\b(?:toSorted|toReversed|toSpliced|with|findLast|findLastIndex|fromAsync|groupBy|hasOwn|union|intersection|difference|symmetricDifference|isSubsetOf|isSupersetOf|isDisjointFrom|withResolvers|try|Iterator|take|drop|toArray|flatMap|some|every|find|map|filter|reduce|forEach|getOrInsert|getOrInsertComputed|sumPrecise|f16round|escape|isError|isWellFormed|toWellFormed|fromBase64|toBase64|fromHex|toHex|setFromHex|setFromBase64|dispose|asyncDispose|DisposableStack|AsyncDisposableStack|SuppressedError|getWeekInfo|getTextInfo|getCalendars|getNumberingSystems|getHourCycles|getCollations|getTimeZones|captureStackTrace)\b/;

function add() {
  const put = (o, name, value) => { if (o && !(name in o)) Object.defineProperty(o, name, { value, writable: true, configurable: true }); };
  const A = Array.prototype;
  put(A, 'findLast', function findLast(f, t) { for (let i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return this[i]; return undefined; });
  put(A, 'findLastIndex', function findLastIndex(f, t) { for (let i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return i; return -1; });
  put(A, 'toSorted', function toSorted(f) { return Array.from(this).sort(f); });
  put(A, 'toReversed', function toReversed() { return Array.from(this).reverse(); });
  put(A, 'toSpliced', function toSpliced(...a) { const c = Array.from(this); c.splice(...a); return c; });
  put(A, 'with', function with_(i, x) { const c = Array.from(this); const k = i < 0 ? c.length + i : i; if (k < 0 || k >= c.length) throw new RangeError('Invalid index'); c[k] = x; return c; });
  put(Object, 'hasOwn', (o, k) => Object.prototype.hasOwnProperty.call(o, k));
  put(Object, 'groupBy', (l, f) => { const o = Object.create(null); let i = 0; for (const x of l) (o[f(x, i++)] ??= []).push(x); return o; });
  put(Map, 'groupBy', (l, f) => { const m = new Map(); let i = 0; for (const x of l) { const k = f(x, i++); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; });
  for (const M of [Map, WeakMap]) {
    put(M.prototype, 'getOrInsert', function getOrInsert(k, v) { if (!this.has(k)) this.set(k, v); return this.get(k); });
    put(M.prototype, 'getOrInsertComputed', function getOrInsertComputed(k, f) { if (!this.has(k)) this.set(k, f(k)); return this.get(k); });
  }
  const S = Set.prototype; const all = (o) => (typeof o[Symbol.iterator] === 'function' && !(o instanceof Map) ? [...o] : [...o.keys()]);
  put(S, 'union', function union(o) { return new Set([...this, ...all(o)]); });
  put(S, 'intersection', function intersection(o) { return this.size <= o.size ? new Set([...this].filter((x) => o.has(x))) : new Set(all(o).filter((x) => this.has(x))); });
  put(S, 'difference', function difference(o) { return new Set([...this].filter((x) => !o.has(x))); });
  put(S, 'symmetricDifference', function symmetricDifference(o) { return new Set([...[...this].filter((x) => !o.has(x)), ...all(o).filter((x) => !this.has(x))]); });
  put(S, 'isSubsetOf', function isSubsetOf(o) { return [...this].every((x) => o.has(x)); });
  put(S, 'isSupersetOf', function isSupersetOf(o) { return all(o).every((x) => this.has(x)); });
  put(S, 'isDisjointFrom', function isDisjointFrom(o) { return ![...this].some((x) => o.has(x)); });
  put(Promise, 'withResolvers', function withResolvers() { let resolve, reject; const promise = new this((a, b) => { resolve = a; reject = b; }); return { promise, resolve, reject }; });
  put(Promise, 'try', function try_(f, ...a) { return new this((r) => { r(f(...a)); }); });
  put(Array, 'fromAsync', async (l, f) => { const o = []; const it = l[Symbol.asyncIterator] || l[Symbol.iterator] ? l : Array.from(l); let i = 0; for await (const x of it) { o.push(f ? await f(x, i) : x); i += 1; } return o; });
  // Iterators and their helpers
  const P = Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));
  if (!('Iterator' in globalThis)) { const I = function Iterator() {}; I.prototype = P; put(P, 'constructor', I); globalThis.Iterator = I; }
  const gen = (f) => function helper(...a) { return f(this, ...a); };
  const run = (it) => ({ [Symbol.iterator]: () => (typeof it.next === 'function' ? it : it[Symbol.iterator]()) });
  put(P, 'map', gen(function* map(it, f) { let i = 0; for (const x of run(it)) yield f(x, i++); }));
  put(P, 'filter', gen(function* filter(it, f) { let i = 0; for (const x of run(it)) if (f(x, i++)) yield x; }));
  put(P, 'take', gen(function* take(it, n) { let k = n; if (k <= 0) { it.return?.(); return; } for (const x of run(it)) { yield x; k -= 1; if (k <= 0) return; } }));
  put(P, 'drop', gen(function* drop(it, n) { let k = n; for (const x of run(it)) { if (k > 0) k -= 1; else yield x; } }));
  put(P, 'flatMap', gen(function* flatMap(it, f) { let i = 0; for (const x of run(it)) yield* f(x, i++); }));
  put(P, 'toArray', function toArray() { return [...run(this)]; });
  put(P, 'forEach', function forEach(f) { let i = 0; for (const x of run(this)) f(x, i++); });
  put(P, 'some', function some(f) { let i = 0; for (const x of run(this)) if (f(x, i++)) return true; return false; });
  put(P, 'every', function every(f) { let i = 0; for (const x of run(this)) if (!f(x, i++)) return false; return true; });
  put(P, 'find', function find(f) { let i = 0; for (const x of run(this)) if (f(x, i++)) return x; return undefined; });
  put(P, 'reduce', function reduce(f, ...s) { let i = 0; let has = s.length > 0; let r = s[0]; for (const x of run(this)) { if (has) r = f(r, x, i); else { r = x; has = true; } i += 1; } if (!has) throw new TypeError('Reduce of an empty iterator with no initial value'); return r; });
  const I = globalThis.Iterator; const open = (x) => (x[Symbol.iterator] ? x[Symbol.iterator]() : x);
  put(I, 'from', (x) => { const it = open(x); return 'map' in it && P.isPrototypeOf(it) ? it : (function* from() { yield* run(it); })(); });
  put(I, 'concat', function* concat(...l) { for (const x of l) yield* x; });
  const zip = function* zip(list, { mode = 'shortest', padding } = {}, keys = null) {
    const its = list.map(open); const fill = padding ? (keys ? keys.map((k) => padding[k]) : [...padding]) : [];
    for (;;) {
      const r = its.map((it) => it.next()); const ends = r.filter((x) => x.done).length;
      if (mode === 'strict' && ends && ends < r.length) throw new TypeError('The iterators have different lengths');
      if (ends === r.length || (ends && mode !== 'longest')) return;
      const row = r.map((x, i) => (x.done ? fill[i] : x.value));
      yield keys ? Object.assign(Object.create(null), Object.fromEntries(keys.map((k, i) => [k, row[i]]))) : row;
    }
  };
  put(I, 'zip', (l, o) => zip([...l], o));
  put(I, 'zipKeyed', (l, o) => zip(Object.values(l), o, Object.keys(l)));
  // Numbers and texts
  put(Math, 'sumPrecise', (l) => {
    const p = []; let any = false; let special = 0;
    for (const n of l) {
      if (typeof n !== 'number') throw new TypeError('Only numbers can be added');
      any ||= !Object.is(n, -0); if (!Number.isFinite(n)) { special += n; continue; }
      let x = n; let i = 0;
      for (let y of p) { if (Math.abs(x) < Math.abs(y)) [x, y] = [y, x]; const hi = x + y; const lo = y - (hi - x); if (lo) p[i++] = lo; x = hi; }
      p.length = i; p.push(x);
    }
    return special !== 0 || Number.isNaN(special) ? special : any ? p.reduceRight((a, b) => a + b, 0) : -0;
  });
  put(Math, 'f16round', (x) => { if (!Number.isFinite(x) || x === 0) return x; const a = Math.abs(x); if (a >= 65520) return Math.sign(x) * Infinity; const e = Math.max(-14, Math.floor(Math.log2(a))); const u = 2 ** (e - 10); const q = a / u; let r = Math.round(q); if (Math.abs(q % 1) === 0.5 && r % 2) r -= 1; return Math.sign(x) * r * u; });
  const hex = (c) => `\\x${c.charCodeAt(0).toString(16).padStart(2, '0')}`;
  put(RegExp, 'escape', (s) => s.replace(/^[\da-z]|[\\^$.*+?()[\]{}|/]|[,\-=<>#&!%:;@~'`"\s]/gi, (c, i) => (/[\\^$.*+?()[\]{}|/]/.test(c) ? `\\${c}` : /[\da-z]/i.test(c) && i ? c : hex(c))));
  put(String.prototype, 'isWellFormed', function isWellFormed() { return !/\p{Surrogate}/u.test(this); });
  put(String.prototype, 'toWellFormed', function toWellFormed() { return this.replace(/\p{Surrogate}/gu, '\ufffd'); });
  put(Error, 'isError', (x) => Object.prototype.toString.call(x) === '[object Error]' || x instanceof Error);
  // Bytes
  const U = Uint8Array; const bin = (b) => Array.from(b, (x) => String.fromCharCode(x)).join('');
  put(U, 'fromBase64', (t, o = {}) => U.from(atob(o.alphabet === 'base64url' ? t.replace(/-/g, '+').replace(/_/g, '/') : t), (c) => c.charCodeAt(0)));
  put(U, 'fromHex', (t) => { if (t.length % 2 || /[^\da-f]/i.test(t)) throw new SyntaxError('No hexadecimal text'); return U.from(t.match(/../g) ?? [], (x) => parseInt(x, 16)); });
  put(U.prototype, 'toBase64', function toBase64(o = {}) { let t = btoa(bin(this)); if (o.alphabet === 'base64url') t = t.replace(/\+/g, '-').replace(/\//g, '_'); return o.omitPadding ? t.replace(/=+$/, '') : t; });
  put(U.prototype, 'toHex', function toHex() { return Array.from(this, (x) => x.toString(16).padStart(2, '0')).join(''); });
  put(U.prototype, 'setFromHex', function setFromHex(t) { const b = U.fromHex(t).subarray(0, this.length); this.set(b); return { read: b.length * 2, written: b.length }; });
  put(U.prototype, 'setFromBase64', function setFromBase64(t) { const b = U.fromBase64(t); const n = b.length <= this.length ? b.length : Math.floor(this.length / 3) * 3; this.set(b.subarray(0, n)); return { read: n === b.length ? t.length : (n / 3) * 4, written: n }; });
  // Tidying up
  for (const n of ['dispose', 'asyncDispose']) if (!Symbol[n]) Object.defineProperty(Symbol, n, { value: Symbol(`Symbol.${n}`) });
  if (!('SuppressedError' in globalThis)) globalThis.SuppressedError = class SuppressedError extends Error { constructor(error, suppressed, message) { super(message); this.name = 'SuppressedError'; this.error = error; this.suppressed = suppressed; } };
  const stack = (later) => class {
    #list = []; disposed = false;
    use(x) { if (x !== null && x !== undefined) this.#list.push(() => (later && x[Symbol.asyncDispose] ? x[Symbol.asyncDispose]() : x[Symbol.dispose]())); return x; }
    adopt(x, f) { this.#list.push(() => f(x)); return x; }
    defer(f) { this.#list.push(f); }
    move() { const s = new this.constructor(); s.#list = this.#list; this.#list = []; this.disposed = true; return s; }
    tidy() { this.disposed = true; const l = this.#list.reverse(); this.#list = []; return l; }
  };
  const fold = (has, e, old) => (has ? new globalThis.SuppressedError(e, old) : e);
  if (!('DisposableStack' in globalThis)) globalThis.DisposableStack = class DisposableStack extends stack(false) { dispose() { let e, has = false; for (const f of this.tidy()) try { f(); } catch (x) { e = fold(has, x, e); has = true; } if (has) throw e; } [Symbol.dispose]() { this.dispose(); } };
  if (!('AsyncDisposableStack' in globalThis)) globalThis.AsyncDisposableStack = class AsyncDisposableStack extends stack(true) { async disposeAsync() { let e, has = false; for (const f of this.tidy()) try { await f(); } catch (x) { e = fold(has, x, e); has = true; } if (has) throw e; } [Symbol.asyncDispose]() { return this.disposeAsync(); } };
  const L = Intl.Locale?.prototype;
  if (L) for (const [f, p] of [['getWeekInfo', 'weekInfo'], ['getTextInfo', 'textInfo'], ['getCalendars', 'calendars'], ['getNumberingSystems', 'numberingSystems'], ['getHourCycles', 'hourCycles'], ['getCollations', 'collations'], ['getTimeZones', 'timeZones']]) if (p in L) put(L, f, function info() { return this[p]; });
}

const HERE = () => [[Array.prototype, 'toSorted'], [Array.prototype, 'findLast'], [Set.prototype, 'union'], [Object, 'groupBy'], [Promise, 'try'], [Promise, 'withResolvers'], [Array, 'fromAsync'], [globalThis, 'Iterator'], [Map.prototype, 'getOrInsert'], [Math, 'sumPrecise'], [RegExp, 'escape'], [Error, 'isError'], [String.prototype, 'isWellFormed'], [Uint8Array, 'fromBase64'], [globalThis, 'AsyncDisposableStack'], [globalThis, 'DisposableStack'], [Intl.Locale?.prototype ?? {}, 'getWeekInfo'], [globalThis.Iterator ?? {}, 'zip'], [globalThis.Iterator ?? {}, 'concat'], [globalThis.Iterator?.prototype ?? {}, 'take']]
  .every(([o, n]) => n in o);
let complete;

/** The script for a lesson with this code, or '' if the browser already has everything (or the lesson needs nothing). */
export function newFeatures(code) {
  complete ??= HERE();
  return complete || !NAMES.test(code) ? '' : `<script data-cs>(${add})();<\/script>`;
}
/** The text of the `Temporal` file for lessons that use it in a browser without it. */
export async function temporal(code) {
  if (!/\bTemporal\b|toTemporalInstant/.test(code) || 'Temporal' in globalThis) return '';
  const r = await fetch(new URL('../vendor/temporal.min.js', import.meta.url));
  return r.ok ? `<script data-cs>${(await r.text()).replace(/<\/script/g, '<\\/script')}<\/script>` : '';
}
