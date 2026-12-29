// The real TypeScript compiler in a worker. It only looks for mistakes in the types; the program itself is made in ts.js.
/* global importScripts, ts */
const BASE = 'https://cdn.jsdelivr.net/npm/typescript@5.9.3/lib/';
const LIBS = 'decorators decorators.legacy es5 es2015.core es2015.collection es2015.symbol es2015.iterable es2015.generator es2015.promise es2015.proxy es2015.reflect es2015.symbol.wellknown es2015 es2016.array.include es2016.intl es2016 es2017.arraybuffer es2017.date es2017.intl es2017.object es2017.sharedmemory es2017.string es2017.typedarrays es2017 es2018.asynciterable es2018.asyncgenerator es2018.promise es2018.regexp es2018.intl es2018 es2019.array es2019.object es2019.string es2019.symbol es2019.intl es2019 es2020.intl es2020.bigint es2020.date es2020.number es2020.promise es2020.sharedmemory es2020.symbol.wellknown es2020.string es2020 es2021.promise es2021.string es2021.weakref es2021.intl es2021 es2022.array es2022.error es2022.intl es2022.object es2022.regexp es2022.string es2022 es2023.array es2023.collection es2023.intl es2023 es2024.arraybuffer es2024.collection es2024.object es2024.promise es2024.regexp es2024.sharedmemory es2024.string es2024 esnext.intl esnext.decorators esnext.disposable esnext.collection esnext.array esnext.iterator esnext.promise esnext.float16 esnext.error esnext.sharedmemory esnext'.split(' ').map((n) => `lib.${n}.d.ts`);
const DOM = ['lib.dom.d.ts', 'lib.dom.iterable.d.ts'];
// Without the page there is no big DOM library, only the few names that every program uses.
const SMALL = `interface Console { log(...x: any[]): void; error(...x: any[]): void; warn(...x: any[]): void; info(...x: any[]): void; table(x: any, c?: string[]): void; assert(v?: boolean, ...x: any[]): void; time(l?: string): void; timeEnd(l?: string): void }
declare var console: Console;
declare function setTimeout(f: (...x: any[]) => void, ms?: number, ...x: any[]): number;
declare function clearTimeout(id?: number): void;
declare function setInterval(f: (...x: any[]) => void, ms?: number, ...x: any[]): number;
declare function clearInterval(id?: number): void;
declare function structuredClone<T>(x: T): T;
declare function queueMicrotask(f: () => void): void;`;
const files = new Map([['small.d.ts', SMALL]]);
const parsed = new Map();
let ready;
const load = (list) => Promise.all(list.filter((n) => !files.has(n)).map(async (n) => {
  const r = await fetch(BASE + n); if (!r.ok) throw new Error(`TypeScript could not be loaded (${r.status})`);
  files.set(n, await r.text());
}));
const source = (name) => {
  if (!parsed.has(name)) parsed.set(name, ts.createSourceFile(name, files.get(name), ts.ScriptTarget.ESNext));
  return parsed.get(name);
};
let before; // the last program: what did not change is not looked at again
function errorsOf(code, dom, options) {
  const main = ts.createSourceFile('main.ts', code, ts.ScriptTarget.ESNext, true);
  const host = {
    getSourceFile: (n) => (n === 'main.ts' ? main : files.has(n) ? source(n) : undefined), fileExists: (n) => n === 'main.ts' || files.has(n), readFile: (n) => (n === 'main.ts' ? code : files.get(n)),
    writeFile() {}, getDefaultLibFileName: () => 'lib.esnext.d.ts', getCurrentDirectory: () => '', getCanonicalFileName: (n) => n, useCaseSensitiveFileNames: () => true, getNewLine: () => '\n', getDefaultLibLocation: () => '',
  };
  const program = ts.createProgram({
    rootNames: ['main.ts', ...(dom ? [] : ['small.d.ts'])], host, oldProgram: before?.dom === dom ? before.program : undefined,
    options: { strict: true, target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Force, moduleResolution: ts.ModuleResolutionKind.Bundler, lib: ['lib.esnext.d.ts', ...(dom ? DOM : [])], noEmit: true, skipLibCheck: true, skipDefaultLibCheck: true, types: [], allowImportingTsExtensions: true, ...options },
  });
  before = { dom, program };
  return [...program.getSyntacticDiagnostics(main), ...program.getSemanticDiagnostics(main)].map((d) => ({ at: d.start ?? 0, line: d.start === undefined ? 0 : main.getLineAndCharacterOfPosition(d.start).line + 1, code: d.code, text: ts.flattenDiagnosticMessageText(d.messageText, '\n') }));
}
onmessage = async ({ data: { id, code, dom, types = [], options = {} } }) => {
  try {
    ready ??= (async () => { importScripts(`${BASE}typescript.js`); await load(LIBS); })().catch((e) => { ready = null; throw e; });
    await ready;
    if (dom) await load(DOM);
    const errors = errorsOf(code, dom, options);
    // Each extra line is put behind the program: 'ok' lines must fit, 'bad' lines must be refused.
    const answers = types.map(([kind, text]) => { const long = `${code}\n;{\n${text}\n}`; const e = errorsOf(long, dom, options).filter((x) => x.at > code.length); return kind === 'ok' ? (e[0]?.text ?? true) : e.length > 0; });
    postMessage({ id, errors, answers });
  } catch (e) { postMessage({ id, failed: String(e.message || e) }); }
};
