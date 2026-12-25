// Runs HTML, CSS and JavaScript in a sandboxed iframe and brings console output back to the page.
import { guardLoops } from './loop-guard.js';
import { checkLibrary } from './html-checks.js';
import { getLang } from '../i18n.js';

let seq = 0;

const BRIDGE = (id) => `<script data-cs>(function(){
var ID=${id};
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
var sent=0;function send(level,args){if(++sent>5000){if(sent===5001)parent.postMessage({__cs:ID,level:'error',text:'Stopped: more than 5,000 lines. Is there an endless loop?'},'*');throw new Error('Too many lines')}var t=Array.prototype.map.call(args,function(a){return fmt(a)}).join(' ');if(ind)t=t.replace(/^/gm,new Array(ind+1).join('  '));parent.postMessage({__cs:ID,level:level,text:t},'*')}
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
window.onerror=function(msg,src,line,col,err){if(sent>5000||/ResizeObserver loop/.test(msg))return true;send('error',[(err&&err.name?err.name+': '+err.message:msg)+(line?' (line '+line+')':'')]);return true};
window.addEventListener('unhandledrejection',function(e){send('error',['Uncaught (in promise) '+fmt(e.reason)])});
function size(){parent.postMessage({__cs:ID,height:Math.max(document.documentElement.scrollHeight,document.body?document.body.scrollHeight:0)},'*')}
window.addEventListener('message',function(e){if(e.source===parent&&e.data&&e.data.__cs==='print')window.print()});
window.addEventListener('load',function(){size();var ic=document.querySelector('link[rel~="icon"]');parent.postMessage({__cs:ID,title:document.title,icon:ic?ic.href:''},'*');if(window.ResizeObserver&&document.body)new ResizeObserver(function(){requestAnimationFrame(size)}).observe(document.body);setTimeout(function(){parent.postMessage({__cs:ID,loaded:true},'*')},60)});
})();<\/script>`;

// In a layer of its own, declared first: every rule of the lesson or the learner is stronger.
const BASE_STYLE = '<style data-cs>@layer page{html{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;line-height:1.5;color:#1f2330;background:#fff}body{margin:12px}}</style>';

/** Build the document for a block. lang: html | css | js. `html` is extra markup for CSS/JS examples. */
export function buildDoc(lang, code, html = '') {
  if (lang === 'css') return { doc: `${BASE_STYLE}<style>${code}</style>${html}`, offset: 0 };
  if (lang === 'js') {
    // Top-level `await` needs a module script; everything else runs as a classic script so onclick="fn()" works.
    const mod = /^(?:(?:const|let|var)\s+[^\n=]+=\s*)?await\b|^for\s+await\b/m.test(code);
    const pre = `${BASE_STYLE}${html}\n<script${mod ? ' type="module"' : ''}>\n`;
    return { doc: `${pre}${guardLoops(code)}\n<\/script>`, offset: pre.split('\n').length - 1 };
  }
  const safe = code.replace(/(<script\b(?![^>]*\bsrc\s*=)(?![^>]*\btype\s*=\s*["']?(?!module|text\/javascript))[^>]*>)([\s\S]*?)(?=<\/script>)/gi,
    (all, tag, js, at) => tag + guardLoops(js, code.slice(0, at + tag.length).split('\n').length - 1));
  return { doc: /<(?:html|head|body)[\s>]/i.test(code) ? safe : `${BASE_STYLE}${safe}`, offset: 0 };
}

/**
 * Render into `host` (a container element). Returns a promise resolving with { logs, testOk } once the page has
 * loaded (and, for tests, once the check has reported). `onLog(level, text)` streams console output.
 */
export function runWeb({ lang, code, html = '', test = null, showFrame = true, host, onLog, onClear, onTitle, settle = 0 }) {
  const id = ++seq;
  const { doc, offset: above } = buildDoc(lang, code, html);
  const lib = test && /\b(?:same|css|ck|sheet)\(/.test(test) ? checkLibrary(code, getLang() === 'hi') : '';
  // The preview may still be below the screen while it is checked. Observers then hear nothing, so tell them once
  // what is visible inside the preview itself.
  const seen = test && lang === 'html' && code.includes('IntersectionObserver')
    ? `var IO=window.IntersectionObserver;window.IntersectionObserver=class extends IO{constructor(f,o){super(f,o);this.__f=f}observe(t){super.observe(t);var me=this;setTimeout(function(){var r=t.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>=0)me.__f([{target:t,isIntersecting:true,intersectionRatio:1,boundingClientRect:r,intersectionRect:r,rootBounds:null,time:performance.now()}],me)},0)}};`
    : '';
  const testScript = test
    ? `<script data-cs>${seen}window.addEventListener('load',function(){setTimeout(function(){var ok=false,err=null,say=null;try{${lib}ok=!!(function(){${test}\n})()}catch(e){if(e&&e.say)say=e.say;else err=String(e)}parent.postMessage({__cs:${id},test:ok,err:err,say:say},'*')},120)});<\/script>`
    : '';
  // Our scripts go first, so that an unclosed comment or quote in the page can't swallow them.
  // Keep <!DOCTYPE html> before them, or the page would drop into quirks mode.
  const ours = BRIDGE(id) + testScript;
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
        if (m.level === 'error') text = text.replace(/\(line (\d+)\)$/, (_, n) => (n - offset > 0 ? `(line ${n - offset})` : ''));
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
