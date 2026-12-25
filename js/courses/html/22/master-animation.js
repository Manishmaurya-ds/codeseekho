export default {
  id: 'master-animation',
  title: { en: 'Master: Animations', hi: 'Master: Animations' },
  blocks: [
    { en: `One skill, twenty times: **Animations**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`@keyframes\` tells the story and gives it a name. \`animation\` plays it: name, time, how often. \`alternate\` plays it back again.`, hi: `Ek skill, bees baar: **Animations**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`@keyframes\` kahani batata hai aur naam deta hai. \`animation\` use chalata hai: naam, samay, kitni baar. \`alternate\` ulta bhi chalata hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .dot { width: 60px; height: 60px; background: #e2512f; animation: hop 1s infinite alternate; }
  @keyframes hop { to { translate: 0 40px; } }
</style>
<div class="dot"></div>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#d02f66\`, corners \`50%\`
- keyframes \`hop\`: at the end \`translate: 0px 40px\`
- it takes \`0.6s\`, without end, there and back`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#d02f66\`, kone \`50%\`
- keyframes \`hop\`: ant mein \`translate: 0px 40px\`
- \`0.6s\` le, hamesha, aage aur wapas` }, starter: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #d02f66;
    border-radius: 50%;
    ___: ___ 0.6s infinite alternate;
  }
  ___ hop {
    ___ { translate: 0px 40px; }
  }
</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #d02f66; border-radius: 50%; animation-name: hop; animation-duration: 0.6s; animation-iteration-count: infinite; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'hop' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('translate') === (() => { const e = document.createElement('i'); e.style.setProperty('translate', '0px 40px'); return e.style.getPropertyValue('translate'); })()))","@keyframes hop should end with translate: 0px 40px.","@keyframes hop ka ant translate: 0px 40px ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #d02f66;
    border-radius: 50%;
    animation: hop 0.6s infinite alternate;
  }
  @keyframes hop {
    to { translate: 0px 40px; }
  }
</style>
<div class="dot"></div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#3d617d\`, corners \`0%\`
- keyframes \`turn\`: at the end \`rotate: 360deg\`
- it takes \`2s\`, without end`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#3d617d\`, kone \`0%\`
- keyframes \`turn\`: ant mein \`rotate: 360deg\`
- \`2s\` le, hamesha` }, starter: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #3d617d;
    border-radius: 0%;
    ___: ___ 2s infinite;
  }
  ___ turn {
    ___ { rotate: 360deg; }
  }
</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #3d617d; border-radius: 0%; animation-name: turn; animation-duration: 2s; animation-iteration-count: infinite; animation-direction: normal}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'turn' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('rotate') === (() => { const e = document.createElement('i'); e.style.setProperty('rotate', '360deg'); return e.style.getPropertyValue('rotate'); })()))","@keyframes turn should end with rotate: 360deg.","@keyframes turn ka ant rotate: 360deg ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #3d617d;
    border-radius: 0%;
    animation: turn 2s infinite;
  }
  @keyframes turn {
    to { rotate: 360deg; }
  }
</style>
<div class="dot"></div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#ffb703\`, corners \`50%\`
- keyframes \`glow\`: at the end \`opacity: 0.3\`
- it takes \`1.2s\`, without end, there and back`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#ffb703\`, kone \`50%\`
- keyframes \`glow\`: ant mein \`opacity: 0.3\`
- \`1.2s\` le, hamesha, aage aur wapas` }, starter: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #ffb703;
    border-radius: 50%;
    ___: ___ 1.2s infinite alternate;
  }
  ___ glow {
    ___ { opacity: 0.3; }
  }
</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #ffb703; border-radius: 50%; animation-name: glow; animation-duration: 1.2s; animation-iteration-count: infinite; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'glow' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('opacity') === (() => { const e = document.createElement('i'); e.style.setProperty('opacity', '0.3'); return e.style.getPropertyValue('opacity'); })()))","@keyframes glow should end with opacity: 0.3.","@keyframes glow ka ant opacity: 0.3 ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #ffb703;
    border-radius: 50%;
    animation: glow 1.2s infinite alternate;
  }
  @keyframes glow {
    to { opacity: 0.3; }
  }
</style>
<div class="dot"></div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#ffcf5c\`, corners \`20%\`
- keyframes \`grow\`: at the end \`scale: 1.5\`
- it takes \`1s\`, without end, there and back`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#ffcf5c\`, kone \`20%\`
- keyframes \`grow\`: ant mein \`scale: 1.5\`
- \`1s\` le, hamesha, aage aur wapas` }, starter: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #ffcf5c;
    border-radius: 20%;
    ___: ___ 1s infinite alternate;
  }
  ___ grow {
    ___ { scale: 1.5; }
  }
</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #ffcf5c; border-radius: 20%; animation-name: grow; animation-duration: 1s; animation-iteration-count: infinite; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'grow' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('scale') === (() => { const e = document.createElement('i'); e.style.setProperty('scale', '1.5'); return e.style.getPropertyValue('scale'); })()))","@keyframes grow should end with scale: 1.5.","@keyframes grow ka ant scale: 1.5 ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #ffcf5c;
    border-radius: 20%;
    animation: grow 1s infinite alternate;
  }
  @keyframes grow {
    to { scale: 1.5; }
  }
</style>
<div class="dot"></div>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#a02f7a\`, corners \`10%\`
- keyframes \`drive\`: at the end \`translate: 180px 0px\`
- it takes \`3s\`, without end`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#a02f7a\`, kone \`10%\`
- keyframes \`drive\`: ant mein \`translate: 180px 0px\`
- \`3s\` le, hamesha` }, starter: `<style>

</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #a02f7a; border-radius: 10%; animation-name: drive; animation-duration: 3s; animation-iteration-count: infinite; animation-direction: normal}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'drive' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('translate') === (() => { const e = document.createElement('i'); e.style.setProperty('translate', '180px 0px'); return e.style.getPropertyValue('translate'); })()))","@keyframes drive should end with translate: 180px 0px.","@keyframes drive ka ant translate: 180px 0px ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #a02f7a;
    border-radius: 10%;
    animation: drive 3s infinite;
  }
  @keyframes drive {
    to { translate: 180px 0px; }
  }
</style>
<div class="dot"></div>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#2f8f2f\`, corners \`0%\`
- keyframes \`nod\`: at the end \`rotate: 25deg\`
- it takes \`0.8s\`, 4 times, there and back`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#2f8f2f\`, kone \`0%\`
- keyframes \`nod\`: ant mein \`rotate: 25deg\`
- \`0.8s\` le, 4 baar, aage aur wapas` }, starter: `<style>

</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #2f8f2f; border-radius: 0%; animation-name: nod; animation-duration: 0.8s; animation-iteration-count: 4; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'nod' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('rotate') === (() => { const e = document.createElement('i'); e.style.setProperty('rotate', '25deg'); return e.style.getPropertyValue('rotate'); })()))","@keyframes nod should end with rotate: 25deg.","@keyframes nod ka ant rotate: 25deg ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #2f8f2f;
    border-radius: 0%;
    animation: nod 0.8s 4 alternate;
  }
  @keyframes nod {
    to { rotate: 25deg; }
  }
</style>
<div class="dot"></div>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#7044e0\`, corners \`50%\`
- keyframes \`drop\`: at the end \`translate: 0px 120px\`
- it takes \`0.9s\`, 2 times`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#7044e0\`, kone \`50%\`
- keyframes \`drop\`: ant mein \`translate: 0px 120px\`
- \`0.9s\` le, 2 baar` }, starter: `<style>

</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #7044e0; border-radius: 50%; animation-name: drop; animation-duration: 0.9s; animation-iteration-count: 2; animation-direction: normal}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'drop' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('translate') === (() => { const e = document.createElement('i'); e.style.setProperty('translate', '0px 120px'); return e.style.getPropertyValue('translate'); })()))","@keyframes drop should end with translate: 0px 120px.","@keyframes drop ka ant translate: 0px 120px ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #7044e0;
    border-radius: 50%;
    animation: drop 0.9s 2;
  }
  @keyframes drop {
    to { translate: 0px 120px; }
  }
</style>
<div class="dot"></div>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#4cc3ff\`, corners \`30%\`
- keyframes \`fade\`: at the end \`opacity: 0\`
- it takes \`1.5s\`, 3 times, there and back`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#4cc3ff\`, kone \`30%\`
- keyframes \`fade\`: ant mein \`opacity: 0\`
- \`1.5s\` le, 3 baar, aage aur wapas` }, starter: `<style>

</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #4cc3ff; border-radius: 30%; animation-name: fade; animation-duration: 1.5s; animation-iteration-count: 3; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'fade' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('opacity') === (() => { const e = document.createElement('i'); e.style.setProperty('opacity', '0'); return e.style.getPropertyValue('opacity'); })()))","@keyframes fade should end with opacity: 0.","@keyframes fade ka ant opacity: 0 ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #4cc3ff;
    border-radius: 30%;
    animation: fade 1.5s 3 alternate;
  }
  @keyframes fade {
    to { opacity: 0; }
  }
</style>
<div class="dot"></div>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#b77900\`, corners \`50%\`
- keyframes \`shrink\`: at the end \`scale: 0.4\`
- it takes \`0.7s\`, without end, there and back`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#b77900\`, kone \`50%\`
- keyframes \`shrink\`: ant mein \`scale: 0.4\`
- \`0.7s\` le, hamesha, aage aur wapas` }, starter: `<style>
  .dots {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #b77900;
    border-radius: 50%;
    animation: shrink 0.7 s infinite alternate;
  }
  @keyframes shrink {
    to { scale 0.4; }
  }
</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #b77900; border-radius: 50%; animation-name: shrink; animation-duration: 0.7s; animation-iteration-count: infinite; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'shrink' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('scale') === (() => { const e = document.createElement('i'); e.style.setProperty('scale', '0.4'); return e.style.getPropertyValue('scale'); })()))","@keyframes shrink should end with scale: 0.4.","@keyframes shrink ka ant scale: 0.4 ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #b77900;
    border-radius: 50%;
    animation: shrink 0.7s infinite alternate;
  }
  @keyframes shrink {
    to { scale: 0.4; }
  }
</style>
<div class="dot"></div>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#e2512f\`, corners \`8%\`
- keyframes \`spin\`: at the end \`rotate: -360deg\`
- it takes \`1.4s\`, without end`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#e2512f\`, kone \`8%\`
- keyframes \`spin\`: ant mein \`rotate: -360deg\`
- \`1.4s\` le, hamesha` }, starter: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #e2512f;
    border-radius: 8%;
    animation: spins 1.4 s infinite;
  }
  @keyframe spin {
    to { rotate: -360deg; }
  }
</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #e2512f; border-radius: 8%; animation-name: spin; animation-duration: 1.4s; animation-iteration-count: infinite; animation-direction: normal}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'spin' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('rotate') === (() => { const e = document.createElement('i'); e.style.setProperty('rotate', '-360deg'); return e.style.getPropertyValue('rotate'); })()))","@keyframes spin should end with rotate: -360deg.","@keyframes spin ka ant rotate: -360deg ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #e2512f;
    border-radius: 8%;
    animation: spin 1.4s infinite;
  }
  @keyframes spin {
    to { rotate: -360deg; }
  }
</style>
<div class="dot"></div>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#7a6a00\`, corners \`40%\`
- keyframes \`drift\`: at the end \`translate: 60px 60px\`
- it takes \`2.4s\`, without end, there and back`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#7a6a00\`, kone \`40%\`
- keyframes \`drift\`: ant mein \`translate: 60px 60px\`
- \`2.4s\` le, hamesha, aage aur wapas` }, starter: `<style>
  .dots {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #7a6a00;
    border-radius: 40%;
    animation: drifts 2.4s infinite alternate;
  }
  @keyframes drift {
    to { translate 60px 60px; }
  }
</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #7a6a00; border-radius: 40%; animation-name: drift; animation-duration: 2.4s; animation-iteration-count: infinite; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'drift' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('translate') === (() => { const e = document.createElement('i'); e.style.setProperty('translate', '60px 60px'); return e.style.getPropertyValue('translate'); })()))","@keyframes drift should end with translate: 60px 60px.","@keyframes drift ka ant translate: 60px 60px ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #7a6a00;
    border-radius: 40%;
    animation: drift 2.4s infinite alternate;
  }
  @keyframes drift {
    to { translate: 60px 60px; }
  }
</style>
<div class="dot"></div>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#1d6fd1\`, corners \`50%\`
- keyframes \`blink\`: at the end \`opacity: 0.1\`
- it takes \`0.4s\`, 6 times, there and back`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#1d6fd1\`, kone \`50%\`
- keyframes \`blink\`: ant mein \`opacity: 0.1\`
- \`0.4s\` le, 6 baar, aage aur wapas` }, starter: `<style>
  .dots {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #1d6fd1;
    border-radius: 50%;
    animation: blink 0.4 s 6 alternate;
  }
  @keyframe blink {
    to { opacity: 0.1; }
  }
</style>
<div class="dot"></div>`, test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #1d6fd1; border-radius: 50%; animation-name: blink; animation-duration: 0.4s; animation-iteration-count: 6; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'blink' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('opacity') === (() => { const e = document.createElement('i'); e.style.setProperty('opacity', '0.1'); return e.style.getPropertyValue('opacity'); })()))","@keyframes blink should end with opacity: 0.1.","@keyframes blink ka ant opacity: 0.1 ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #1d6fd1;
    border-radius: 50%;
    animation: blink 0.4s 6 alternate;
  }
  @keyframes blink {
    to { opacity: 0.1; }
  }
</style>
<div class="dot"></div>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#5fe0c0\`, corners \`0%\`
- keyframes \`pump\`: at the end \`scale: 1.2\`
- it takes \`0.5s\`, without end, there and back`, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#5fe0c0\`, kone \`0%\`
- keyframes \`pump\`: ant mein \`scale: 1.2\`
- \`0.5s\` le, hamesha, aage aur wapas` }, starter: '', test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #5fe0c0; border-radius: 0%; animation-name: pump; animation-duration: 0.5s; animation-iteration-count: infinite; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'pump' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('scale') === (() => { const e = document.createElement('i'); e.style.setProperty('scale', '1.2'); return e.style.getPropertyValue('scale'); })()))","@keyframes pump should end with scale: 1.2.","@keyframes pump ka ant scale: 1.2 ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #5fe0c0;
    border-radius: 0%;
    animation: pump 0.5s infinite alternate;
  }
  @keyframes pump {
    to { scale: 1.2; }
  }
</style>
<div class="dot"></div>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#ff6f91\`, corners \`12%\`
- keyframes \`swing\`: at the end \`rotate: 60deg\`
- it takes \`1.1s\`, without end, there and back`, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#ff6f91\`, kone \`12%\`
- keyframes \`swing\`: ant mein \`rotate: 60deg\`
- \`1.1s\` le, hamesha, aage aur wapas` }, starter: '', test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #ff6f91; border-radius: 12%; animation-name: swing; animation-duration: 1.1s; animation-iteration-count: infinite; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'swing' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('rotate') === (() => { const e = document.createElement('i'); e.style.setProperty('rotate', '60deg'); return e.style.getPropertyValue('rotate'); })()))","@keyframes swing should end with rotate: 60deg.","@keyframes swing ka ant rotate: 60deg ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #ff6f91;
    border-radius: 12%;
    animation: swing 1.1s infinite alternate;
  }
  @keyframes swing {
    to { rotate: 60deg; }
  }
</style>
<div class="dot"></div>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#8d7bff\`, corners \`50%\`
- keyframes \`rise\`: at the end \`translate: 0px -40px\`
- it takes \`1.8s\`, without end, there and back`, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#8d7bff\`, kone \`50%\`
- keyframes \`rise\`: ant mein \`translate: 0px -40px\`
- \`1.8s\` le, hamesha, aage aur wapas` }, starter: '', test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #8d7bff; border-radius: 50%; animation-name: rise; animation-duration: 1.8s; animation-iteration-count: infinite; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'rise' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('translate') === (() => { const e = document.createElement('i'); e.style.setProperty('translate', '0px -40px'); return e.style.getPropertyValue('translate'); })()))","@keyframes rise should end with translate: 0px -40px.","@keyframes rise ka ant translate: 0px -40px ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #8d7bff;
    border-radius: 50%;
    animation: rise 1.8s infinite alternate;
  }
  @keyframes rise {
    to { translate: 0px -40px; }
  }
</style>
<div class="dot"></div>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`dot\`: \`80px\` by \`80px\`, margin \`60px\`, ground \`#5c7f2e\`, corners \`50%\`
- keyframes \`melt\`: at the end \`scale: 0.1\`
- it takes \`2.2s\`, 1 time`, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`dot\`: \`80px\` × \`80px\`, margin \`60px\`, zameen \`#5c7f2e\`, kone \`50%\`
- keyframes \`melt\`: ant mein \`scale: 0.1\`
- \`2.2s\` le, 1 baar` }, starter: '', test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #5c7f2e; border-radius: 50%; animation-name: melt; animation-duration: 2.2s; animation-iteration-count: 1; animation-direction: normal}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'melt' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('scale') === (() => { const e = document.createElement('i'); e.style.setProperty('scale', '0.1'); return e.style.getPropertyValue('scale'); })()))","@keyframes melt should end with scale: 0.1.","@keyframes melt ka ant scale: 0.1 ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #5c7f2e;
    border-radius: 50%;
    animation: melt 2.2s 1;
  }
  @keyframes melt {
    to { scale: 0.1; }
  }
</style>
<div class="dot"></div>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** A dot (`div`, class `dot`), `80px` by `80px`, margin `60px`, `#007c91`, corners `16%`. It should `race` (that is the name): end at `translate: 200px 0px`, in `0.9s`, 5 times, and always back again (alternate).', hi: '**Message (chaalis bachchon wali teacher):** Dot (`div`, class `dot`), `80px` × `80px`, margin `60px`, `#007c91`, kone `16%`. Animation ka naam `race`: ant `translate: 200px 0px`, `0.9s` mein, 5 baar, aur har baar wapas (alternate).' }, starter: '', test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #007c91; border-radius: 16%; animation-name: race; animation-duration: 0.9s; animation-iteration-count: 5; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'race' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('translate') === (() => { const e = document.createElement('i'); e.style.setProperty('translate', '200px 0px'); return e.style.getPropertyValue('translate'); })()))","@keyframes race should end with translate: 200px 0px.","@keyframes race ka ant translate: 200px 0px ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #007c91;
    border-radius: 16%;
    animation: race 0.9s 5 alternate;
  }
  @keyframes race {
    to { translate: 200px 0px; }
  }
</style>
<div class="dot"></div>` } },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** A dot (`div`, class `dot`), `80px` by `80px`, margin `60px`, `#12866a`, corners `0%`. It should `flash` (that is the name): end at `opacity: 0.5`, in `0.2s`, 10 times, and always back again (alternate).', hi: '**Message (Asha, jo bread banati hai):** Dot (`div`, class `dot`), `80px` × `80px`, margin `60px`, `#12866a`, kone `0%`. Animation ka naam `flash`: ant `opacity: 0.5`, `0.2s` mein, 10 baar, aur har baar wapas (alternate).' }, starter: '', test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #12866a; border-radius: 0%; animation-name: flash; animation-duration: 0.2s; animation-iteration-count: 10; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'flash' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('opacity') === (() => { const e = document.createElement('i'); e.style.setProperty('opacity', '0.5'); return e.style.getPropertyValue('opacity'); })()))","@keyframes flash should end with opacity: 0.5.","@keyframes flash ka ant opacity: 0.5 ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #12866a;
    border-radius: 0%;
    animation: flash 0.2s 10 alternate;
  }
  @keyframes flash {
    to { opacity: 0.5; }
  }
</style>
<div class="dot"></div>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** A dot (`div`, class `dot`), `80px` by `80px`, margin `60px`, `#ff9f5a`, corners `50%`. It should `roll` (that is the name): end at `rotate: 720deg`, in `4s`, for ever.', hi: '**Message (museum wale Mr Bose):** Dot (`div`, class `dot`), `80px` × `80px`, margin `60px`, `#ff9f5a`, kone `50%`. Animation ka naam `roll`: ant `rotate: 720deg`, `4s` mein, hamesha.' }, starter: '', test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #ff9f5a; border-radius: 50%; animation-name: roll; animation-duration: 4s; animation-iteration-count: infinite; animation-direction: normal}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'roll' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('rotate') === (() => { const e = document.createElement('i'); e.style.setProperty('rotate', '720deg'); return e.style.getPropertyValue('rotate'); })()))","@keyframes roll should end with rotate: 720deg.","@keyframes roll ka ant rotate: 720deg ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #ff9f5a;
    border-radius: 50%;
    animation: roll 4s infinite;
  }
  @keyframes roll {
    to { rotate: 720deg; }
  }
</style>
<div class="dot"></div>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** A dot (`div`, class `dot`), `80px` by `80px`, margin `60px`, `#c1121f`, corners `45%`. It should `bloom` (that is the name): end at `scale: 1.8`, in `2.6s`, for ever, and always back again (alternate).', hi: '**Message (Farida, football coach):** Dot (`div`, class `dot`), `80px` × `80px`, margin `60px`, `#c1121f`, kone `45%`. Animation ka naam `bloom`: ant `scale: 1.8`, `2.6s` mein, hamesha, aur har baar wapas (alternate).' }, starter: '', test: `return ck([".dot",".dot{width: 80px; height: 80px; margin: 60px; background-color: #c1121f; border-radius: 45%; animation-name: bloom; animation-duration: 2.6s; animation-iteration-count: infinite; animation-direction: alternate}",["js:[...document.styleSheets].flatMap((s) => [...s.cssRules]).some((r) => r.name === 'bloom' && [...(r.cssRules || [])].some((k) => k.style.getPropertyValue('scale') === (() => { const e = document.createElement('i'); e.style.setProperty('scale', '1.8'); return e.style.getPropertyValue('scale'); })()))","@keyframes bloom should end with scale: 1.8.","@keyframes bloom ka ant scale: 1.8 ho."]]);`, solution: `<style>
  .dot {
    width: 80px;
    height: 80px;
    margin: 60px;
    background: #c1121f;
    border-radius: 45%;
    animation: bloom 2.6s infinite alternate;
  }
  @keyframes bloom {
    to { scale: 1.8; }
  }
</style>
<div class="dot"></div>` } },
  ],
};
