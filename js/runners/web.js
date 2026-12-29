// Runs HTML, CSS and JavaScript in a sandboxed iframe and brings console output back to the page.
import { guardLoops } from './loop-guard.js';
import { checkLibrary } from './html-checks.js';
import { jsCheckLibrary } from './js-checks.js';
import { getLang } from '../i18n.js';
import { newFeatures, temporal } from './new-features.js';

let seq = 0;

const BRIDGE = (id) => `<script data-cs>(function(){
// Local names: a lesson may have a class Node, a Map of its own or a variable called parent.
var ID=${id},parent=window.parent,Element=window.Element,Map=window.Map,Set=window.Set,Date=window.Date,Error=window.Error,Array=window.Array,Object=window.Object,JSON=window.JSON,String=window.String,Promise=window.Promise,performance=window.performance;
function fmt(v,d){d=d||0;try{if(v===null)return 'null';if(v===undefined)return 'undefined';
if(typeof v==='string')return d?JSON.stringify(v):v;if(typeof v==='function')return '[Function'+(v.name?': '+v.name:'')+']';
if(v instanceof Error)return v.name+': '+v.message;if(typeof v!=='object')return String(v);
if(d>2)return Array.isArray(v)?'[…]':'{…}';
if(Array.isArray(v))return '['+v.map(function(x){return fmt(x,d+1)}).join(', ')+']';
if(v instanceof Element)return '<'+v.tagName.toLowerCase()+(v.id?' id="'+v.id+'"':'')+'>';
if(v instanceof Map)return 'Map('+v.size+') {'+Array.from(v).map(function(e){return fmt(e[0],d+1)+' => '+fmt(e[1],d+1)}).join(', ')+'}';
if(v instanceof Set)return 'Set('+v.size+') {'+Array.from(v).map(function(x){return fmt(x,d+1)}).join(', ')+'}';
if(v instanceof Date)return v.toString();
var ks=Object.keys(v);return '{ '+ks.map(function(k){return k+': '+fmt(v[k],d+1)}).join(', ')+' }';}catch(e){return String(v)}}
var ind=0,cnt={},tm={};
var sent=0;function send(level,args){if(++sent>5000){if(sent===5001)parent.postMessage({__cs:ID,level:'error',text:'Stopped: more than 5,000 lines. Is there an endless loop?'},'*');throw new Error('Too many lines')}var t=Array.prototype.map.call(args,function(a){return fmt(a)}).join(' ');if(ind)t=t.replace(/^/gm,new Array(ind+1).join('  '));if(window.__csTap){window.__csTap(level,t);return}if(level!=='error')(window.__csOut=window.__csOut||[]).push(t);parent.postMessage({__cs:ID,level:level,text:t},'*')}
['log','info','warn','error','debug'].forEach(function(l){var o=console[l];console[l]=function(){send(l,arguments);try{o.apply(console,arguments)}catch(e){}}});
console.table=function(d){send('log',[d])};
function lab(l){return l===undefined?'default':String(l)}
console.group=console.groupCollapsed=function(){if(arguments.length)send('log',arguments);ind++};
console.groupEnd=function(){if(ind)ind--};
console.count=function(l){l=lab(l);cnt[l]=(cnt[l]||0)+1;send('log',[l+': '+cnt[l]])};
console.countReset=function(l){cnt[lab(l)]=0};
console.time=function(l){tm[lab(l)]=performance.now()};
console.timeLog=function(l){l=lab(l);if(l in tm)send('log',[l+': '+(performance.now()-tm[l]).toFixed(2)+' ms'])};
console.timeEnd=function(l){console.timeLog(l);delete tm[lab(l)]};
console.assert=function(c){if(!c){var a=Array.prototype.slice.call(arguments,1);send('error',a.length?['Assertion failed:'].concat(a):['Assertion failed'])}};
console.trace=function(){send('log',['Trace:'].concat(Array.prototype.slice.call(arguments)))};
console.dir=function(o){send('log',[o])};
console.clear=function(){parent.postMessage({__cs:ID,clear:true},'*')};
// The sandbox blocks real storage, cookies and URL changes. Stand-ins keep lesson code working for one run.
function mem(){var d=Object.create(null);return{getItem:function(k){k=String(k);return k in d?d[k]:null},setItem:function(k,v){d[String(k)]=String(v)},removeItem:function(k){delete d[String(k)]},clear:function(){d=Object.create(null)},key:function(i){var ks=Object.keys(d);return i<ks.length?ks[i]:null},get length(){return Object.keys(d).length}}}
['localStorage','sessionStorage'].forEach(function(n){try{window[n].length}catch(e){try{Object.defineProperty(window,n,{value:mem(),configurable:true})}catch(e2){}}});
try{document.cookie}catch(e){var jar={};try{Object.defineProperty(document,'cookie',{configurable:true,get:function(){return Object.keys(jar).map(function(k){return k+'='+jar[k]}).join('; ')},set:function(v){var ps=String(v).split(';'),kv=ps[0].split('='),k=kv.shift().trim(),val=kv.join('=').trim();var dead=ps.slice(1).some(function(p){p=p.trim().toLowerCase();return p==='max-age=0'||p.indexOf('max-age=-')===0||(p.indexOf('expires=')===0&&new Date(p.slice(8))<new Date())});if(dead)delete jar[k];else if(k)jar[k]=val}})}catch(e2){}}
['pushState','replaceState'].forEach(function(m){var o=history[m];history[m]=function(s,t,u){try{return o.call(history,s,t,u)}catch(e){return o.call(history,s,t)}}});
var from=0,turns=0;window.__csLoop=function(n){if(!from){from=Date.now();turns=0;Promise.resolve().then(function(){from=0})}
if((++turns&255)===0&&Date.now()-from>3000)throw new Error('Stopped: the loop in line '+n+' ran for 3 seconds without an end. What makes it stop?')};
window.onerror=function(msg,src,line,col,err){if(sent>5000||/ResizeObserver loop/.test(msg)||(window.__csCalm&&!err&&msg==='Script error.'))return true;var own=/^blob:/.test(src||'');if(!window.__csErr)window.__csErr=err&&err.name?err.name+': '+err.message:msg;send('error',[(err&&err.name?err.name+': '+err.message:msg)+(line?(own?' (row ':' (line ')+line+')':'')]);return true};
window.addEventListener('unhandledrejection',function(e){send('error',['Uncaught (in promise) '+fmt(e.reason)])});
function size(){parent.postMessage({__cs:ID,height:Math.max(document.documentElement.scrollHeight,document.body?document.body.scrollHeight:0)},'*')}
window.addEventListener('message',function(e){if(e.source===parent&&e.data&&e.data.__cs==='print')window.print()});
// In a frame made from text a link such as href="#top" would leave the lesson. Keep it inside.
window.addEventListener('click',function(e){var a=!e.defaultPrevented&&e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.target==='_blank'||e.ctrlKey||e.metaKey)return;e.preventDefault();var h=a.getAttribute('href');if(h==='#')scrollTo(0,0);location.hash=h});
window.addEventListener('load',function(){size();var ic=document.querySelector('link[rel~="icon"]');parent.postMessage({__cs:ID,title:document.title,icon:ic?ic.href:''},'*');if(window.ResizeObserver&&document.body)new ResizeObserver(function(){requestAnimationFrame(size)}).observe(document.body);setTimeout(function(){parent.postMessage({__cs:ID,loaded:true},'*')},60)});
})();<\/script>`;

// In a layer of its own, declared first: every rule of the lesson or the learner is stronger.
const BASE_STYLE = '<style data-cs>@layer page{html{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;line-height:1.5;color:#1f2330;background:#fff}body{margin:12px}}</style>';

const OBSERVER = `window.IntersectionObserver=class{constructor(f,o){o=o||{};this.f=f;this.root=o.root&&o.root.nodeType===1?o.root:null;this.rootMargin=o.rootMargin||'0px';this.thresholds=[].concat(o.threshold==null?0:o.threshold).sort(function(a,b){return a-b});this.l=new Map();this.q=[];var me=this;this.c=function(){me.check()}}
observe(t){if(!this.l.size){this.t=setInterval(this.c,50);addEventListener('scroll',this.c,true)}if(!this.l.has(t))this.l.set(t,null);setTimeout(this.c,0)}
unobserve(t){this.l.delete(t);if(!this.l.size)this.disconnect()}
disconnect(){this.l.clear();clearInterval(this.t);removeEventListener('scroll',this.c,true)}
takeRecords(){return this.q.splice(0)}
check(){var me=this,b=this.root?this.root.getBoundingClientRect():{left:0,top:0,right:innerWidth,bottom:innerHeight},m=this.rootMargin.split(/\\s+/);m=[m[0],m[1]||m[0],m[2]||m[0],m[3]||m[1]||m[0]].map(function(x,i){return parseFloat(x)*(/%/.test(x)?(i%2?b.right-b.left:b.bottom-b.top)/100:1)||0});
var R={left:b.left-m[3],top:b.top-m[0],right:b.right+m[1],bottom:b.bottom+m[2]};
this.l.forEach(function(old,t){var r=t.getBoundingClientRect(),w=Math.min(r.right,R.right)-Math.max(r.left,R.left),h=Math.min(r.bottom,R.bottom)-Math.max(r.top,R.top),hit=w>=0&&h>=0&&t.getClientRects().length>0,area=r.width*r.height,q=!hit?0:area?w*h/area:1,step=hit?1+me.thresholds.filter(function(x){return x<=q+1e-6}).length:0;
if(old===step)return;me.l.set(t,step);if(old!==null||1)me.q.push({target:t,isIntersecting:hit&&(q+1e-6>=me.thresholds[0]),intersectionRatio:q,boundingClientRect:r,intersectionRect:new DOMRect(Math.max(r.left,R.left),Math.max(r.top,R.top),Math.max(0,w),Math.max(0,h)),rootBounds:new DOMRect(R.left,R.top,R.right-R.left,R.bottom-R.top),time:performance.now()})});
if(this.q.length)this.f(this.q.splice(0),this)}};`;

// Safari ignores focus() in a frame that nobody has touched yet. In checks a stand-in then remembers the element and
// sends the events; where the browser does it by itself, nothing changes.
const FOCUS = `(function(){var g=Object.getOwnPropertyDescriptor(Document.prototype,'activeElement').get,P=HTMLElement.prototype,F=P.focus,B=P.blur,FE=window.FocusEvent,fake=null;
function can(e){return e.isConnected&&!e.matches(':disabled')&&e.tabIndex>=(e.hasAttribute('tabindex')?-1:0)&&e.getClientRects().length>0}
function tell(e,t,o){e.dispatchEvent(new FE(t,{bubbles:/in|out/.test(t),composed:true,relatedTarget:o||null}))}
function drop(o){var e=fake;fake=null;if(e&&e.isConnected){tell(e,'blur',o);tell(e,'focusout',o)}}
P.focus=function(o){F.call(this,o);if(g.call(document)===this){fake=null;return}if(this===fake||!can(this))return;drop(this);fake=this;tell(this,'focus');tell(this,'focusin')};
P.blur=function(){if(fake===this)drop(null);else B.call(this)};
Object.defineProperty(document,'activeElement',{configurable:true,get:function(){var r=g.call(document);return fake&&fake.isConnected&&(!r||r===document.body)?fake:r}})})();`;

const MIME = { json: 'application/json', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript' };
/**
 * Several files in one lesson: `<script type="text/plain" data-file="math.js">` in the page can be imported with
 * `import … from './math.js'`. A learner's file with `export` is imported by a tiny main program, so that a check
 * finds its exports in `exports`.
 */
function moduleFiles(code, html) {
  const files = Object.fromEntries([...html.matchAll(/<script type="text\/plain" data-file="([\w./-]+)">\n?([\s\S]*?)<\/script>/g)].map((x) => [x[1], x[2]]));
  const exporting = /^export\s/m.test(code);
  if (!exporting && (!Object.keys(files).length || !/\bimport\b/.test(code))) return { map: '', code };
  const link = (s) => s.replace(/(\bfrom\s*|\bimport\s*\(?\s*)(['"])\.\/([\w./-]+)\2/g, '$1$2#/$3$2');
  const url = (n, s) => `data:${MIME[n.split('.').pop()] || 'text/plain'};charset=utf-8,${encodeURIComponent(/\.m?js$/.test(n) ? guardLoops(link(s)) : s)}`;
  if (exporting) files['app.js'] = code;
  const map = `<script type="importmap" data-cs>${JSON.stringify({ imports: Object.fromEntries(Object.entries(files).map(([n, s]) => [`#/${n}`, url(n, s)])) }).replace(/</g, '\\u003c')}<\/script>`;
  return { map, code: link(code), body: exporting ? "import * as all from '#/app.js'; window.exports = all;" : null };
}

/** Does the code wait at the top level? Then it is wrong as a plain script and right as an async function. */
function needsModule(code) {
  if (!/\bawait\b/.test(code)) return false;
  const fits = (Make) => { try { return Boolean(new Make(code)); } catch { return false; } };
  return !fits(Function) && fits(Object.getPrototypeOf(async () => {}).constructor);
}

// Safari (and every browser on an iPhone) hides the text of errors in our sandboxed page and only says "Script error."
// If the program comes from a blob of the page itself, it tells the message and the line.
const SAFARI = typeof navigator !== 'undefined' && /AppleWebKit/.test(navigator.userAgent) && !/Chrome\//.test(navigator.userAgent);
const inline = (s) => JSON.stringify(s).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

/** Build the document for a block. lang: html | css | js. `html` is extra markup for CSS/JS examples. */
export function buildDoc(lang, code, html = '', imports = false) {
  if (lang === 'css') return { doc: `${BASE_STYLE}<style>${code}</style>${html}`, offset: 0 };
  if (lang === 'js') {
    // Top-level `await` needs a module script; everything else runs as a classic script so onclick="fn()" works.
    const mod = imports || /^(?:import\s*[\w{*'\x22]|export\s)/m.test(code) || needsModule(code);
    const m = moduleFiles(code, html);
    const pre = `${BASE_STYLE}${html}${m.map}\n<script${mod || m.map ? ' type="module"' : ''}>\n`;
    const program = m.body ?? guardLoops(m.code);
    if (SAFARI) return { doc: `${BASE_STYLE}${html}${m.map}\n<script data-cs>document.write('<script${mod || m.map ? ' type="module"' : ''} src="'+URL.createObjectURL(new Blob([${inline(program)}],{type:'text/javascript'}))+'"><\\/script>')<\/script>`, offset: 0 };
    return { doc: `${pre}${program}\n<\/script>`, offset: m.body ? 0 : pre.split('\n').length - 1 };
  }
  const safe = code.replace(/(<script\b(?![^>]*\bsrc\s*=)(?![^>]*\btype\s*=\s*["']?(?!module|text\/javascript))[^>]*>)([\s\S]*?)(?=<\/script>)/gi,
    (all, tag, js, at) => tag + guardLoops(js, code.slice(0, at + tag.length).split('\n').length - 1));
  return { doc: /<(?:html|head|body)[\s>]/i.test(code) ? safe : `${BASE_STYLE}${safe}`, offset: 0 };
}

const server = async (text) => (/['"`]\/api\/|wss:\/\/practice/.test(text) ? (await import('./practice-server.js')).practiceServer : '');

/**
 * Render into `host` (a container element). Returns a promise resolving with { logs, testOk } once the page has
 * loaded (and, for tests, once the check has reported). `onLog(level, text)` streams console output.
 */
export async function runWeb(options) {
  const { lang, code, html = '' } = options;
  if (/^(?:ts|jsx)$/.test(lang)) return runTyped(options);
  if (lang !== 'js') return show(options, '');
  // Helpers that few lessons need are loaded only then.
  let extra = '';
  let program = code;
  const all = `${code}\n${html}\n${options.test ?? ''}`;
  extra += newFeatures(all) + await temporal(all);
  if (/ResizeObserver/.test(code)) extra += '<script data-cs>window.__csCalm=1<\/script>';
  extra += await server(all);
  if (/\bindexedDB\b/.test(all)) extra += (await import('./idb-lite.js')).idbLite;
  if (/\brequire\(|\bfrom\s*['"]|\bimport\s*['"]|\bprocess\.|\bBuffer\.|\bmodule\.exports/.test(code)) {
    const { usesNode, nodeImports, nodeLite } = await import('./node-lite.js');
    if (usesNode(code)) { extra += nodeLite; program = nodeImports(code); }
  }
  return show({ ...options, code: program, typed: options.typed ?? code }, extra);
}

/** TypeScript and JSX: take out what the browser doesn't know, look for mistakes in the types, then run it. */
async function runTyped(options) {
  const { lang, code, html = '', test, types, onLog } = options;
  const { toJs, pageParts, typeCheck } = await import('./ts.js');
  const said = []; const tell = (level, text) => { said.push({ level, text }); onLog?.(level, text); };
  let js; let say = null;
  try { js = toJs(code, lang); } catch (e) { tell('error', `${e.name}: ${e.message}`); return { logs: said, testOk: false, testErr: null, testSay: null }; }
  if (lang === 'ts') {
    const { errors = [], answers = [], failed } = await typeCheck(code, types);
    if (failed) tell('warn', getLang() === 'hi' ? `Types abhi jaanche nahi ja sake (${failed}). Program chalta hai.` : `The types could not be checked now (${failed}). The program runs.`);
    for (const e of errors) tell('error', `Line ${e.line}: ${e.text}`);
    if (types && !failed) {
      const i = answers.findIndex((a) => a !== true); const [kind, text, en, hi] = types[i] ?? [];
      if (errors.length) say = getLang() === 'hi' ? `TypeScript ko line ${errors[0].line} mein galti mili: ${errors[0].text}` : `TypeScript finds a mistake in line ${errors[0].line}: ${errors[0].text}`;
      else if (i >= 0) say = (getLang() === 'hi' ? hi : en) || (kind === 'ok' ? (getLang() === 'hi' ? `Ye chalna chahiye: ${text}\nTypeScript: ${answers[i]}` : `This should be allowed: ${text}\nTypeScript: ${answers[i]}`) : (getLang() === 'hi' ? `Ise TypeScript ko mana karna chahiye: ${text}` : `TypeScript should refuse this: ${text}`));
    }
    const r = await runWeb({ ...options, lang: 'js', code: js, typed: code });
    if (types && failed && (!test || r.testOk)) { r.testOk = false; r.testSay = getLang() === 'hi' ? 'Is sawaal ko internet chahiye: types check nahi ho paaye. Connection dekho, phir Check dabao.' : 'This exercise needs the internet: the types could not be checked. Look at your connection and press Check again.'; }
    else if (types && !test) r.testOk = !say; else if (say && test) r.testOk = false;
    return { ...r, logs: [...said, ...r.logs], typesOk: !say, testSay: say ?? r.testSay };
  }
  const page = await pageParts(code, js, html);
  return show({ ...options, lang: 'js', code: page.js, typed: code, html: page.html, showFrame: true }, newFeatures(`${code}\n${test ?? ''}`) + page.extra + await server(`${code}\n${html}\n${test ?? ''}`));
}

function show({ lang, code, typed = code, html = '', test = null, showFrame = true, host, onLog, onClear, onTitle, settle = 0 }, extra) {
  const id = ++seq;
  const { doc, offset: above } = buildDoc(lang, code, html, lang === 'js' && /^import\s/m.test(typed));
  const lib = !test ? '' : /^return jsx\(/.test(test) ? jsCheckLibrary(typed, getLang() === 'hi') : /\b(?:same|css|ck|sheet)\(/.test(test) ? checkLibrary(code, getLang() === 'hi') : '';
  // The preview may still be below the screen while it is checked. A real observer would then hear nothing, so in
  // checks a stand-in measures what is visible inside of the preview itself.
  const seen = test && lang !== 'css' && code.includes('IntersectionObserver') ? OBSERVER : '';
  // A preview that is not on the screen gets no pictures from requestAnimationFrame. In checks a timer does its work.
  const beat = test && lang === 'js' && /requestAnimationFrame/.test(code) ? 'window.requestAnimationFrame=function(f){return setTimeout(function(){f(performance.now())},16)};window.cancelAnimationFrame=function(n){clearTimeout(n)};' : '';
  const focus = test && lang === 'js' && /activeElement|focus|blur/i.test(`${code}${test}`) ? FOCUS : '';
  const testScript = test
    ? `<script data-cs>${beat}${seen}${focus}window.addEventListener('load',function(){setTimeout(function(){function tell(ok,e){window.parent.postMessage({__cs:${id},test:!!ok,err:e&&!e.say?String(e):null,say:e&&e.say?e.say:null},'*')}try{${lib}var r=(function(){${test}\n})();if(r&&typeof r.then==='function')r.then(function(v){tell(v)},function(e){tell(false,e)});else tell(r)}catch(e){tell(false,e)}},120)});<\/script>`
    : '';
  // Our scripts go first, so that an unclosed comment or quote in the page can't swallow them.
  // Keep <!DOCTYPE html> before them, or the page would drop into quirks mode.
  const ours = BRIDGE(id) + extra + testScript;
  const offset = above + ours.split('\n').length - 1; // lines before the learner's first line
  const dt = doc.match(/^\s*<!doctype[^>]*>/i);
  const full = dt ? dt[0] + ours + doc.slice(dt[0].length) : ours + doc;
  const frame = document.createElement('iframe');
  frame.className = 'preview-frame';
  frame.title = 'Result';
  frame.setAttribute('sandbox', 'allow-scripts allow-modals allow-forms allow-popups allow-downloads');
  frame.allow = 'camera; microphone; display-capture; fullscreen; autoplay; clipboard-write; web-share; picture-in-picture; screen-wake-lock';
  frame.srcdoc = full;
  if (!showFrame) frame.classList.add('offscreen');
  host.replaceChildren(frame);
  const logs = [];
  return new Promise((resolve) => {
    let loaded = false;
    let testOk = test ? null : undefined;
    let testErr = null;
    let testSay = null;
    let lastLog = Date.now();
    let done = false;
    const started = Date.now();
    // With `settle`, wait until the console has been quiet that long (timers, promises), up to 5 seconds.
    const finish = () => {
      if (done || !loaded || testOk === null) return;
      const quiet = Date.now() - lastLog;
      if (settle && quiet < settle && Date.now() - started < 5000) { setTimeout(finish, settle - quiet + 5); return; }
      done = true;
      setTimeout(() => resolve({ logs, testOk, testErr, testSay }), 30);
    };
    const onMsg = (e) => {
      const m = e.data;
      if (!m || m.__cs !== id || e.source !== frame.contentWindow) return;
      if (m.clear) { logs.length = 0; onClear?.(); }
      if (m.level) {
        let text = m.text;
        if (m.level === 'error') text = text.replace(/\((line|row) (\d+)\)$/, (_, kind, n) => (kind === 'row' ? `(line ${n})` : n - offset > 0 ? `(line ${n - offset})` : ''));
        if (/^Script error\./.test(text)) text = getLang() === 'hi' ? 'Script mein error aaya. (Safari wajah nahi batata; Chrome ya Firefox batate hain.)' : 'The script stopped with an error. (Safari does not tell the reason; Chrome and Firefox do.)';
        logs.push({ level: m.level, text });
        lastLog = Date.now();
        onLog?.(m.level, text);
      }
      if (m.height && showFrame) frame.style.height = `${Math.min(Math.max(m.height + 4, 90), 640)}px`;
      if (m.loaded) { loaded = true; finish(); }
      if ('title' in m) onTitle?.(m.title, m.icon, frame);
      if ('test' in m) { testOk = m.test; testErr = m.err; testSay = m.say; finish(); }
    };
    window.addEventListener('message', onMsg);
    // Pages that never finish loading (endless loop) still resolve, so the Run button comes back.
    setTimeout(() => { loaded = true; if (testOk === null) testOk = false; finish(); }, 6000);
  });
}
