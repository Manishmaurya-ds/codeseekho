// A small IndexedDB in memory. The lesson frame is sandboxed and has no real database, so lessons that use
// `indexedDB` get this stand-in with the same calls. It lives as long as one run.
function install() {
  const { Map, Error, DOMException, setTimeout, Event, EventTarget, structuredClone, Array, Object, Date } = window;
  const all = new Map();
  const later = (f) => setTimeout(f, 0);
  class Target extends EventTarget {
    emit(type, more = {}) { const e = Object.assign(new Event(type, { bubbles: type === 'error', cancelable: true }), more); this.dispatchEvent(e); this[`on${type}`]?.(e); return e; }
  }
  const rank = (k) => (Array.isArray(k) ? 3 : typeof k === 'string' ? 2 : k instanceof Date ? 1 : 0);
  function cmp(a, b) {
    const r = rank(a) - rank(b); if (r) return r;
    if (rank(a) === 3) { for (let i = 0; i < Math.min(a.length, b.length); i += 1) { const c = cmp(a[i], b[i]); if (c) return c; } return a.length - b.length; }
    return a < b ? -1 : a > b ? 1 : 0;
  }
  const fits = (range, key) => range == null || (range instanceof KeyRange ? range.includes(key) : cmp(range, key) === 0);
  class KeyRange {
    constructor(lower, upper, lowerOpen = false, upperOpen = false) { Object.assign(this, { lower, upper, lowerOpen, upperOpen }); }
    includes(k) {
      if (this.lower !== undefined) { const c = cmp(k, this.lower); if (c < 0 || (c === 0 && this.lowerOpen)) return false; }
      if (this.upper !== undefined) { const c = cmp(k, this.upper); if (c > 0 || (c === 0 && this.upperOpen)) return false; }
      return true;
    }
    static only(v) { return new KeyRange(v, v); }
    static lowerBound(v, open) { return new KeyRange(v, undefined, open); }
    static upperBound(v, open) { return new KeyRange(undefined, v, false, open); }
    static bound(a, b, x, y) { return new KeyRange(a, b, x, y); }
  }
  const at = (o, path) => (Array.isArray(path) ? path.map((p) => at(o, p)) : String(path).split('.').reduce((v, k) => v?.[k], o));
  const names = (list) => Object.assign([...list].sort(), { contains(n) { return this.includes(n); }, item(i) { return this[i] ?? null; } });
  function request(tx, work, source) {
    const q = new Target(); Object.assign(q, { readyState: 'pending', result: undefined, error: null, transaction: tx, source });
    if (tx.over) throw new DOMException('The transaction has finished.', 'TransactionInactiveError');
    tx.open += 1;
    later(() => {
      if (tx.over) return;
      q.readyState = 'done';
      try { q.result = work(); q.emit('success'); } catch (e) { q.error = e; const ev = q.emit('error'); if (!ev.defaultPrevented) tx.fail(e); }
      tx.open -= 1; later(() => tx.check());
    });
    return q;
  }
  class Cursor {
    constructor(q, rows, i, tx, store, withValue) { Object.assign(this, { q, rows, i, tx, store }); const r = rows[i]; this.key = r.key; this.primaryKey = r.id; if (withValue) this.value = structuredClone(r.value); this.withValue = withValue; }
    advance(n) { const { q, rows, i, tx, store } = this; tx.open += 1; later(() => { q.result = i + n < rows.length ? new Cursor(q, rows, i + n, tx, store, this.withValue) : null; q.emit('success'); tx.open -= 1; later(() => tx.check()); }); }
    continue() { this.advance(1); }
    update(value) { return this.store.put(value, this.store.keyPath == null ? this.primaryKey : undefined); }
    delete() { return this.store.delete(this.primaryKey); }
  }
  class Reader {
    row(range, dir = 'next') { const r = this.rows().filter((x) => fits(range, x.key)).sort((a, b) => cmp(a.key, b.key) || cmp(a.id, b.id)); return dir.startsWith('prev') ? r.reverse() : r; }
    get(k) { return request(this.tx, () => { const r = this.row(k)[0]; return r && structuredClone(r.value); }, this); }
    getKey(k) { return request(this.tx, () => this.row(k)[0]?.id, this); }
    getAll(k, n) { return request(this.tx, () => this.row(k).slice(0, n || undefined).map((r) => structuredClone(r.value)), this); }
    getAllKeys(k, n) { return request(this.tx, () => this.row(k).slice(0, n || undefined).map((r) => r.id), this); }
    count(k) { return request(this.tx, () => this.row(k).length, this); }
    cursor(k, dir, v) { const q = request(this.tx, () => { const rows = this.row(k, dir); return rows.length ? new Cursor(q, rows, 0, this.tx, this.store ?? this, v) : null; }, this); return q; }
    openCursor(k, dir) { return this.cursor(k, dir, true); }
    openKeyCursor(k, dir) { return this.cursor(k, dir, false); }
  }
  class Index extends Reader {
    constructor(store, name) { super(); Object.assign(this, { store, name, tx: store.tx, ...store.data.indexes.get(name) }); this.objectStore = store; }
    rows() { return [...this.store.data.rows.values()].flatMap((r) => { const k = at(r.value, this.keyPath); if (k === undefined) return []; return (this.multiEntry && Array.isArray(k) ? k : [k]).map((key) => ({ key, id: r.id, value: r.value })); }); }
  }
  class Store extends Reader {
    constructor(tx, name) { super(); this.tx = tx; this.transaction = tx; this.name = name; this.data = tx.db.data.stores.get(name); this.keyPath = this.data.keyPath; this.autoIncrement = this.data.auto; }
    get indexNames() { return names(this.data.indexes.keys()); }
    rows() { return [...this.data.rows.values()].map((r) => ({ ...r, key: r.id })); }
    write(value, key, fresh) {
      if (this.tx.mode === 'readonly') throw new DOMException('The transaction is read-only.', 'ReadOnlyError');
      const v = structuredClone(value); const d = this.data;
      return request(this.tx, () => {
        let id = d.keyPath == null ? key : at(v, d.keyPath);
        if (id === undefined && d.auto) { d.next += 1; id = d.next; if (d.keyPath != null) v[d.keyPath] = id; }
        if (id === undefined) throw new DOMException('The record has no key.', 'DataError');
        if (typeof id === 'number' && id > d.next) d.next = Math.floor(id);
        const k = JSON.stringify([rank(id), id]);
        if (fresh && d.rows.has(k)) throw new DOMException('Key already exists in the object store.', 'ConstraintError');
        for (const [, x] of d.indexes) if (x.unique && [...d.rows].some(([kk, r]) => kk !== k && at(r.value, x.keyPath) !== undefined && at(v, x.keyPath) !== undefined && cmp(at(r.value, x.keyPath), at(v, x.keyPath)) === 0)) throw new DOMException('An index wants every value only once.', 'ConstraintError');
        d.rows.set(k, { id, value: v }); return id;
      }, this);
    }
    add(v, k) { return this.write(v, k, true); }
    put(v, k) { return this.write(v, k, false); }
    delete(range) { if (this.tx.mode === 'readonly') throw new DOMException('The transaction is read-only.', 'ReadOnlyError'); return request(this.tx, () => { for (const [k, r] of [...this.data.rows]) if (fits(range, r.id)) this.data.rows.delete(k); }, this); }
    clear() { if (this.tx.mode === 'readonly') throw new DOMException('The transaction is read-only.', 'ReadOnlyError'); return request(this.tx, () => { this.data.rows.clear(); }, this); }
    createIndex(name, keyPath, { unique = false, multiEntry = false } = {}) { this.data.indexes.set(name, { keyPath, unique, multiEntry }); return new Index(this, name); }
    deleteIndex(name) { this.data.indexes.delete(name); }
    index(name) { if (!this.data.indexes.has(name)) throw new DOMException(`There is no index "${name}".`, 'NotFoundError'); return new Index(this, name); }
  }
  class Transaction extends Target {
    constructor(db, list, mode) {
      super(); Object.assign(this, { db, mode, open: 0, over: false, error: null, scope: list });
      this.before = mode === 'readonly' ? null : new Map(list.map((n) => { const d = db.data.stores.get(n); return [n, d && { rows: new Map(d.rows), next: d.next }]; }));
      later(() => later(() => this.check()));
    }
    get objectStoreNames() { return names(this.scope); }
    objectStore(n) { if (!this.db.data.stores.has(n) || (this.mode !== 'versionchange' && !this.scope.includes(n))) throw new DOMException(`There is no store "${n}" in this transaction.`, 'NotFoundError'); return new Store(this, n); }
    check() { if (!this.over && !this.open) { this.over = true; this.emit('complete'); } }
    commit() { later(() => this.check()); }
    abort() { this.fail(null); }
    fail(e) { if (this.over) return; this.over = true; this.error = e; for (const [n, d] of this.before ?? []) if (d) Object.assign(this.db.data.stores.get(n), d); this.emit('abort'); }
  }
  class Database extends Target {
    constructor(name, data) { super(); Object.assign(this, { name, data }); }
    get version() { return this.data.version; }
    get objectStoreNames() { return names(this.data.stores.keys()); }
    createObjectStore(name, { keyPath = null, autoIncrement = false } = {}) {
      if (!this.upgrade) throw new DOMException('Stores can only be made while upgrading.', 'InvalidStateError');
      this.data.stores.set(name, { keyPath, auto: autoIncrement, next: 0, rows: new Map(), indexes: new Map() }); return new Store(this.upgrade, name);
    }
    deleteObjectStore(name) { this.data.stores.delete(name); }
    transaction(list, mode = 'readonly') { const l = [].concat(list); for (const n of l) if (!this.data.stores.has(n)) throw new DOMException(`There is no store "${n}".`, 'NotFoundError'); return new Transaction(this, l, mode); }
    close() { this.closed = true; }
  }
  const indexedDB = {
    open(name, version) {
      const q = new Target(); q.result = undefined; q.error = null;
      later(() => {
        let data = all.get(name); const old = data?.version ?? 0; const want = version ?? (old || 1);
        if (want < old) { q.error = new DOMException('The saved version is newer.', 'VersionError'); q.emit('error'); return; }
        if (!data) { data = { version: 0, stores: new Map() }; all.set(name, data); }
        const db = new Database(name, data); q.result = db;
        const ready = () => { q.transaction = null; db.upgrade = null; q.emit('success'); };
        if (want === old) { ready(); return; }
        data.version = want; const tx = new Transaction(db, [...data.stores.keys()], 'versionchange'); db.upgrade = tx; q.transaction = tx;
        tx.addEventListener('complete', () => later(ready));
        q.emit('upgradeneeded', { oldVersion: old, newVersion: want });
      });
      return q;
    },
    deleteDatabase(name) { const q = new Target(); later(() => { all.delete(name); q.result = undefined; q.emit('success'); }); return q; },
    databases: async () => [...all].map(([name, d]) => ({ name, version: d.version })),
    cmp: (a, b) => Math.sign(cmp(a, b)),
  };
  void Error;
  for (const [k, v] of Object.entries({ indexedDB, IDBKeyRange: KeyRange })) Object.defineProperty(window, k, { value: v, configurable: true, writable: true });
}
export const idbLite = `<script data-cs>(${install})();</script>`;
