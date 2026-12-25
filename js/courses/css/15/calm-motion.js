export default {
  id: 'calm-motion',
  title: { en: 'Movement that hurts nobody', hi: 'Harkat jo kisi ko takleef na de' },
  blocks: [
    { en: `Large movements make some people really sick. They switch off animations in their phone, and \`@media (prefers-reduced-motion)\` tells you. Two ways:

- **Take away**: \`reduce\` → switch everything off
- **Better: only add**: write animations only inside of \`@media (prefers-reduced-motion: no-preference)\`

And for speed: animate only \`transform\`, \`translate\`, \`rotate\`, \`scale\` and \`opacity\`. They run on the graphics chip. \`width\`, \`top\` or \`margin\` force the browser to measure the whole page again, 60 times a second.`, hi: `Badi harkat se kuch log sach mein beemar hote hain. Wo phone mein animation band karte hain, aur \`@media (prefers-reduced-motion)\` batata hai. Do tareeke:

- **Hatao**: \`reduce\` → sab band
- **Behtar: sirf jodo**: animation sirf \`@media (prefers-reduced-motion: no-preference)\` ke andar

Aur speed ke liye: sirf \`transform\`, \`translate\`, \`rotate\`, \`scale\`, \`opacity\` animate karo. Wo graphics chip par chalte hain. \`width\`, \`top\`, \`margin\` browser ko har second 60 baar poora page naapne par majboor karte hain.` },
    { exercise: { task: { en: 'The banner plays `slide 0.8s` only for people who like movement (`no-preference`).', hi: 'Banner `slide 0.8s` sirf unke liye jinhe harkat pasand (`no-preference`).' }, html: `<style data-cs>
@layer base {
  .banner { width: 200px; padding: 20px; background: #ffe08a; } @keyframes slide { from { translate: -60px 0; } }
}
</style>
<div class="banner">Fresh bread</div>`, starter: '', test: 'return sheet("@media (prefers-reduced-motion: no-preference) {\\n  .banner {\\n    animation: slide 0.8s;\\n  }\\n}");', solution: `@media (prefers-reduced-motion: no-preference) {
  .banner {
    animation: slide 0.8s;
  }
}` } },
    { exercise: { task: { en: 'This animation moves `left` and shakes on weak phones. Rewrite it with `translate: 100px 0`.', hi: 'Ye animation `left` hilati hai aur kamzor phone par atakti hai. `translate: 100px 0` se likho.' }, html: `<style data-cs>
@layer base {
  .banner { width: 200px; padding: 20px; background: #ffe08a; } @keyframes slide { from { translate: -60px 0; } }
}
</style>
<div class="banner">Fresh bread</div>`, starter: `.banner {
  position: relative;
  animation: go 2s infinite alternate;
}
@keyframes go {
  to { left: 100px; }
}`, test: 'return sheet(".banner {\\n  animation: go 2s infinite alternate;\\n}\\n@keyframes go {\\n  to { translate: 100px 0; }\\n}") && ck(["loose",["!src:/left/","Take left away","left hatao"]]);', solution: `.banner {
  animation: go 2s infinite alternate;
}
@keyframes go {
  to { translate: 100px 0; }
}` } },
    { exercise: { task: { en: 'Tell the browser in advance that something will move: `will-change: translate` for `.banner`, but only while the mouse is on it.', hi: 'Browser ko pehle se batao ki kuch hilega: `.banner` par `will-change: translate`, par sirf jab mouse upar ho.' }, html: `<style data-cs>
@layer base {
  .banner { width: 200px; padding: 20px; background: #ffe08a; } @keyframes slide { from { translate: -60px 0; } }
}
</style>
<div class="banner">Fresh bread</div>`, starter: '', test: 'return sheet(".banner:hover {\\n  will-change: translate;\\n}");', solution: `.banner:hover {
  will-change: translate;
}` } },
    { quiz: [{ q: { en: 'Which property is best for a smooth movement?', hi: 'Naram harkat ke liye sabse achhi property?' }, options: ['`margin-left`', '`left`', '`translate`'], answer: 2, why: { en: 'It moves the finished picture, nothing is measured again.', hi: 'Taiyaar tasveer hilti hai, dobara naapna nahi.' } }] },
  ],
};
