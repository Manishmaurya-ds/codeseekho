export default {
  id: 'easing',
  title: { en: 'The rhythm of movement: easing', hi: 'Harkat ki taal: easing' },
  blocks: [
    { en: `Nothing in nature starts and stops at once. The **timing function** gives the rhythm:

| Name | Feeling |
|---|---|
| \`ease\` | starts fast, ends softly (normal) |
| \`linear\` | always the same speed, like a machine; only for turning things |
| \`ease-in\` | slow at the start: for things that leave |
| \`ease-out\` | slow at the end: for things that arrive |
| \`ease-in-out\` | slow at both ends: for things that move from A to B |
| \`cubic-bezier(x1, y1, x2, y2)\` | your own curve; values above 1 swing over the goal |
| \`steps(6)\` | in 6 jumps, like the hand of a clock |
| \`linear(0, 0.8, 1.1, 1)\` | your own points: even springs and bouncing |`, hi: `Kudrat mein kuch bhi ekdam shuru ya band nahi hota. **Timing function** taal deta hai:

| Naam | Ehsaas |
|---|---|
| \`ease\` | tez shuru, naram ant (normal) |
| \`linear\` | hamesha same speed, machine jaisa; sirf ghoomne wali cheezon ke liye |
| \`ease-in\` | shuru dheere: jaane wali cheezon ke liye |
| \`ease-out\` | ant dheere: aane wali cheezon ke liye |
| \`ease-in-out\` | dono taraf dheere: A se B |
| \`cubic-bezier(x1, y1, x2, y2)\` | apni curve; 1 se zyada value goal ke paar jhoolti hai |
| \`steps(6)\` | 6 jhatkon mein, ghadi ki sui jaisa |
| \`linear(0, 0.8, 1.1, 1)\` | apne point: spring aur uchhal bhi |` },
    { title: { en: 'Four runners: put the mouse on the field', hi: 'Chaar daudne wale: mouse maidan par le jao' }, code: `.road i { transition: translate 1.2s; }
.road:hover i { translate: 180px 0; }
.b { transition-timing-function: linear !important; }
.c { transition-timing-function: cubic-bezier(0.3, 1.6, 0.5, 1) !important; }
.d { transition-timing-function: steps(6) !important; }`, html: `<style data-cs>
@layer base {
  .road { background: #eef4ff; padding: 12px; } .road i { display: block; width: 74px; margin: 8px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; border-radius: 8px; }
}
</style>
<div class="road"><i class="a">ease</i><i class="b">linear</i><i class="c">spring</i><i class="d">steps</i></div>` },
    { how: { en: 'All arrive at the same moment, but each on another way. The third one runs over the goal and comes back.', hi: 'Sab ek saath pahunchte hain, par har ek alag tareeke se. Teesra goal ke paar jaakar wapas aata hai.' } },
    { exercise: { task: { en: '`.a` moves (`translate`, `0.8s`) with `ease-in-out`.', hi: '`.a` (`translate`, `0.8s`) `ease-in-out` se.' }, html: `<style data-cs>
@layer base {
  .road { background: #eef4ff; padding: 12px; } .road i { display: block; width: 74px; margin: 8px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; border-radius: 8px; }
}
</style>
<div class="road"><i class="a">ease</i><i class="b">linear</i><i class="c">spring</i><i class="d">steps</i></div>`, starter: '', test: 'return sheet(".a {\\n  transition: translate 0.8s ease-in-out;\\n}");', solution: `.a {
  transition: translate 0.8s ease-in-out;
}` } },
    { exercise: { task: { en: '`.c` with a swing: `transition: translate 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)`.', hi: '`.c` jhoole ke saath: `transition: translate 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)`.' }, html: `<style data-cs>
@layer base {
  .road { background: #eef4ff; padding: 12px; } .road i { display: block; width: 74px; margin: 8px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; border-radius: 8px; }
}
</style>
<div class="road"><i class="a">ease</i><i class="b">linear</i><i class="c">spring</i><i class="d">steps</i></div>`, starter: '', test: 'return sheet(".c {\\n  transition: translate 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);\\n}");', solution: `.c {
  transition: translate 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}` } },
    { exercise: { task: { en: '`.d` in five jumps in `1s`, the first at once: `steps(5, jump-start)`.', hi: '`.d` `1s` mein paanch jhatke, pehla turant: `steps(5, jump-start)`.' }, html: `<style data-cs>
@layer base {
  .road { background: #eef4ff; padding: 12px; } .road i { display: block; width: 74px; margin: 8px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; border-radius: 8px; }
}
</style>
<div class="road"><i class="a">ease</i><i class="b">linear</i><i class="c">spring</i><i class="d">steps</i></div>`, starter: '', test: 'return sheet(".d {\\n  transition: translate 1s steps(5, jump-start);\\n}");', solution: `.d {
  transition: translate 1s steps(5, jump-start);
}` } },
    { exercise: { task: { en: '`.b` bounces like a ball: `transition: translate 1s linear(0, 0.4 20%, 1 40%, 0.75 55%, 1 70%, 0.93 82%, 1)`.', hi: '`.b` gend jaisa uchhle: `transition: translate 1s linear(0, 0.4 20%, 1 40%, 0.75 55%, 1 70%, 0.93 82%, 1)`.' }, html: `<style data-cs>
@layer base {
  .road { background: #eef4ff; padding: 12px; } .road i { display: block; width: 74px; margin: 8px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; border-radius: 8px; }
}
</style>
<div class="road"><i class="a">ease</i><i class="b">linear</i><i class="c">spring</i><i class="d">steps</i></div>`, starter: '', test: 'return sheet(".b {\\n  transition: translate 1s linear(0, 0.4 20%, 1 40%, 0.75 55%, 1 70%, 0.93 82%, 1);\\n}");', solution: `.b {
  transition: translate 1s linear(0, 0.4 20%, 1 40%, 0.75 55%, 1 70%, 0.93 82%, 1);
}` } },
    { quiz: [{ q: { en: 'A menu flies into the screen. Which rhythm?', hi: 'Menu screen mein udta hua aata hai. Kaunsi taal?' }, options: ['`ease-in`', '`ease-out`', '`linear`'], answer: 1, why: { en: 'It arrives, so it brakes at the end.', hi: 'Wo pahunchta hai, isliye ant mein brake.' } }] },
  ],
};
