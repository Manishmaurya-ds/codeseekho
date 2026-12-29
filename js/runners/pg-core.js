// A real PostgreSQL (PGlite: PostgreSQL compiled to WebAssembly) that answers at once, without waiting for promises.
// Used by the SQL lessons on PostgreSQL (pg-worker.js) and by Python programs with psycopg2 (py-core.js).
import { DBS } from './dbs.js';

let P = null;
let db = null;
let encode = null;
let current = null; // name of the database that is loaded
let clean = false; // nothing was changed since it was loaded
let before = null;
const defs = new Map(); // databases whose text has been fetched
const EXTENSIONS = ['pg_trgm', 'pgcrypto', 'uuid_ossp', 'hstore', 'citext', 'tablefunc', 'fuzzystrmatch', 'unaccent', 'ltree', 'intarray', 'cube', 'earthdistance', 'btree_gist', 'btree_gin'];

/** Starts PostgreSQL. want: text of the program; extensions are fetched only when it names one. */
export async function startPg(base, want = '') {
  if (!P) P = await import(/* @vite-ignore */ `${base}index.js`);
  const need = EXTENSIONS.filter((x) => new RegExp(`\\b${x.replace('_', '[_-]')}\\b`, 'i').test(want) || (x === 'tablefunc' && /\bcrosstab\b/i.test(want)));
  if (db && need.every((x) => db.csHas.includes(x))) return;
  if (db) await db.close();
  const all = [...new Set([...(db?.csHas || []), ...need])];
  const extensions = {};
  for (const x of all) extensions[x] = Object.values(await import(/* @vite-ignore */ `${base}contrib/${x}.js`))[0];
  db = new P.PGlite({ extensions });
  await db.waitReady;
  db.csHas = all;
  encode = P.protocol.serialize;
  current = null;
}

export const pgRunning = () => !!db;

/** Runs SQL (also several statements) and returns { results: [{ columns, oids, mods, rows, tag }], notices, error, status }. */
export function pgExec(sql) {
  const out = { results: [], notices: [], error: null, status: 'I' };
  let open = null;
  const none = { columns: null, oids: [], mods: [], rows: [] };
  new P.protocol.Parser().parse(db.execProtocolRawSync(encode.query(sql)), (m) => {
    if (m.name === 'rowDescription') open = { columns: m.fields.map((f) => f.name), oids: m.fields.map((f) => f.dataTypeID), mods: m.fields.map((f) => f.dataTypeModifier), rows: [], tag: '' };
    else if (m.name === 'dataRow') open.rows.push([...m.fields]);
    else if (m.name === 'commandComplete') { out.results.push({ ...(open || none), tag: m.text }); open = null; }
    else if (m.name === 'emptyQuery') out.results.push({ ...none, tag: '' });
    else if (m.name === 'notice') out.notices.push({ severity: m.severity, message: m.message });
    else if (m.name === 'error') out.error = { message: m.message, code: m.code, severity: m.severity, detail: m.detail, hint: m.hint, position: m.position, table: m.table, column: m.column, constraint: m.constraint, schema: m.schema, where: m.where };
    else if (m.name === 'readyForQuery') out.status = m.status;
  });
  return out;
}

const RESET = `DO $$ DECLARE r record; BEGIN
  FOR r IN SELECT nspname FROM pg_namespace WHERE nspname !~ '^(pg_|information_schema)' LOOP EXECUTE format('DROP SCHEMA %I CASCADE', r.nspname); END LOOP;
  FOR r IN SELECT evtname FROM pg_event_trigger LOOP EXECUTE format('DROP EVENT TRIGGER %I', r.evtname); END LOOP;
  FOR r IN SELECT rolname FROM pg_roles WHERE rolname !~ '^pg_' AND rolname <> 'postgres' LOOP EXECUTE format('DROP OWNED BY %I CASCADE', r.rolname); EXECUTE format('DROP ROLE %I', r.rolname); END LOOP;
END $$; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO public;`;
const mark = () => pgExec('SELECT pg_snapshot_xmax(pg_current_snapshot())').results[0]?.rows[0]?.[0];

/** Fetches the texts of these databases, so that pgUse() can load them without waiting. */
export async function pgLoad(names) {
  for (const n of names) if (DBS[n] && !defs.has(n)) defs.set(n, (await DBS[n]()).default);
}
export const pgNames = () => Object.keys(DBS);
export const pgCurrent = () => current;

/** Puts the database `name` into its first state (nothing to do when no program changed it). */
export function pgUse(name = 'practice') {
  const def = defs.get(name);
  if (!def) throw new Error(`database "${name}" is not loaded`);
  pgExec('ROLLBACK');
  pgExec('RESET SESSION AUTHORIZATION');
  pgExec('DISCARD ALL');
  if (current === name && clean && before === mark()) return;
  clean = false;
  let r = pgExec(RESET);
  if (r.error) throw new Error(`reset: ${r.error.message}`);
  pgExec('DISCARD ALL');
  r = pgExec(def.pg || def.seed);
  if (r.error) throw new Error(`${name}: ${r.error.message}`);
  pgExec('ANALYZE');
  current = name;
  clean = true;
  before = mark();
}
export async function pgFresh(name = 'practice') { await pgLoad([name]); pgUse(name); }
