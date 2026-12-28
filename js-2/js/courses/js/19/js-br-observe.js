export default {
  id: 'js-br-observe',
  title: { en: 'Observers: seen, resized, changed', hi: 'Observers: dikha, size badla, content badla' },
  blocks: [
    { en: `Instead of asking again and again, let the browser tell you:

- **IntersectionObserver**: an element comes into view or leaves it. For lazy loading, endless lists, animations while scrolling, "seen" counters. Options: \`rootMargin: '200px'\` (earlier), \`threshold: 0.5\` (half visible).
- **ResizeObserver**: an element changes its size.
- **MutationObserver**: the DOM changes below an element (\`childList\`, \`attributes\`, \`subtree\`).
- **PerformanceObserver**: measures how fast the page is for real people.

All work alike: \`const o = new XObserver((entries) => …)\`, \`o.observe(element)\`, \`o.unobserve(element)\`, \`o.disconnect()\`.`, hi: `Baar baar poochhne ki jagah browser ko batane do:

- **IntersectionObserver**: element dikhne lagta hai ya jaata hai. Lazy loading, endless lists, scroll animations, "seen" ginti ke liye. Options: \`rootMargin: '200px'\` (pehle hi), \`threshold: 0.5\` (aadha dikha).
- **ResizeObserver**: element ka size badla.
- **MutationObserver**: element ke neeche DOM badla (\`childList\`, \`attributes\`, \`subtree\`).
- **PerformanceObserver**: asli logon ke liye page kitna tez.

Sab ek jaise: \`const o = new XObserver((entries) => …)\`, \`o.observe(element)\`, \`o.unobserve(element)\`, \`o.disconnect()\`.` },
    { title: { en: 'Endless list', hi: 'Endless list' }, code: `const feed = document.querySelector('#feed');
const end = document.querySelector('#end');
let n = 5;
new IntersectionObserver((entries) => {
  if (!entries[0].isIntersecting || n >= 30) return;
  for (let i = 0; i < 5; i++) {
    const p = document.createElement('p');
    p.textContent = ++n;
    p.className = 'in';
    end.before(p);
  }
  document.querySelector('#info').textContent = \`\${n} loaded. Scroll in the grey box!\`;
}, { root: feed, rootMargin: '100px' }).observe(end);`, html: `<style data-cs>
@layer base {
  #feed { height: 160px; overflow: auto; border-radius: 12px; background: #f1f5f9; } #feed p { height: 70px; margin: 8px; padding: 10px; border-radius: 10px; background: white; opacity: .3; transition: opacity .3s; } #feed p.in { opacity: 1; } #box { width: 200px; margin-top: 12px; padding: 12px; background: #dcfce7; }
}
</style>
<div id="feed"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p><div id="end">…</div></div><div id="box">Box</div><p id="info"></p>` },
    { exercise: { task: { en: 'Every `p` in `#feed` gets the class `in` as soon as at least half of it is visible, and is no longer observed afterwards.', hi: '`#feed` ka har `p` class `in` paaye jab kam se kam aadha dikhe, uske baad observe na ho.' }, html: `<style data-cs>
@layer base {
  #feed { height: 160px; overflow: auto; border-radius: 12px; background: #f1f5f9; } #feed p { height: 70px; margin: 8px; padding: 10px; border-radius: 10px; background: white; opacity: .3; transition: opacity .3s; } #feed p.in { opacity: 1; } #box { width: 200px; margin-top: 12px; padding: 12px; background: #dcfce7; }
}
</style>
<div id="feed"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p><div id="end">…</div></div><div id="box">Box</div><p id="info"></p>`, starter: '', solution: `const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  },
  { root: document.querySelector('#feed'), threshold: 0.5 },
);
for (const p of document.querySelectorAll('#feed p')) observer.observe(p);`, test: `return jsx({"do":[["wait","200"],["x","document.querySelectorAll('.in').length"],["x","(() => { document.querySelector('#feed').scrollTop = 9999; return true; })()"],["wait","250"],["x","document.querySelectorAll('.in').length"]]},["2","true","3"]);` } },
    { exercise: { task: { en: '`#info` always shows the width of `#box` as `200 px`, also after it changes (`ResizeObserver`, `offsetWidth`).', hi: '`#info` hamesha `#box` ki width dikhaye, jaise `224 px`, badalne par bhi (`ResizeObserver`, `offsetWidth`).' }, html: `<style data-cs>
@layer base {
  #feed { height: 160px; overflow: auto; border-radius: 12px; background: #f1f5f9; } #feed p { height: 70px; margin: 8px; padding: 10px; border-radius: 10px; background: white; opacity: .3; transition: opacity .3s; } #feed p.in { opacity: 1; } #box { width: 200px; margin-top: 12px; padding: 12px; background: #dcfce7; }
}
</style>
<div id="feed"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p><div id="end">…</div></div><div id="box">Box</div><p id="info"></p>`, starter: '', solution: `const box = document.querySelector('#box');
new ResizeObserver(() => {
  document.querySelector('#info').textContent = \`\${box.offsetWidth} px\`;
}).observe(box);`, test: `return jsx({"do":[["wait","150"],["see","#info"],["x","(() => { document.querySelector('#box').style.width = '100px'; return true; })()"],["wait","200"],["see","#info"]]},["\\"224 px\\"","true","\\"124 px\\""]);` } },
    { exercise: { task: { en: 'Count in `#info` how many children were **added** to `#box` (`MutationObserver`).', hi: '`#info` mein gino `#box` mein kitne bachche **jude** (`MutationObserver`).' }, html: `<style data-cs>
@layer base {
  #feed { height: 160px; overflow: auto; border-radius: 12px; background: #f1f5f9; } #feed p { height: 70px; margin: 8px; padding: 10px; border-radius: 10px; background: white; opacity: .3; transition: opacity .3s; } #feed p.in { opacity: 1; } #box { width: 200px; margin-top: 12px; padding: 12px; background: #dcfce7; }
}
</style>
<div id="feed"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p><div id="end">…</div></div><div id="box">Box</div><p id="info"></p>`, starter: '', solution: `let added = 0;
new MutationObserver((records) => {
  for (const r of records) added += r.addedNodes.length;
  document.querySelector('#info').textContent = added;
}).observe(document.querySelector('#box'), { childList: true });`, test: `return jsx({"do":[["x","(() => { const b = document.querySelector('#box'); b.append(document.createElement('i'), document.createElement('b')); b.firstElementChild.remove(); return true; })()"],["wait","60"],["see","#info"]]},["true","\\"2\\""]);` } },
    { quiz: [{ q: { en: 'Pictures far below should only load when they are nearly visible. What fits?', hi: 'Neeche ki pictures tabhi load hon jab lagbhag dikhne wali hon. Kya sahi?' }, options: [{ en: '`loading="lazy"` or an IntersectionObserver with `rootMargin`', hi: '`loading="lazy"` ya `rootMargin` wala IntersectionObserver' }, { en: 'A `scroll` listener that measures everything', hi: 'Sab naapne wala `scroll` listener' }, 'MutationObserver'], answer: 0, why: { en: 'For plain pictures the HTML attribute is enough.', hi: 'Simple pictures ke liye HTML attribute kaafi.' } }] },
  ],
};
