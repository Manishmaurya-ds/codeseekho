export default {
  id: 'js-cv-waapi',
  title: { en: 'Animate elements: Web Animations', hi: 'Elements animate karo: Web Animations' },
  blocks: [
    { en: `Elements of the page are best animated by CSS (\`transition\`, \`@keyframes\`). From JavaScript the same engine is available:

\`\`\`
const run = box.animate(
  [{ transform: 'translateX(0)' }, { transform: 'translateX(200px)' }],
  { duration: 400, easing: 'ease-out', fill: 'forwards' },
);
await run.finished;
\`\`\`

- \`run.pause()\`, \`play()\`, \`reverse()\`, \`cancel()\`, \`finish()\`, \`run.playbackRate = 2\`, \`run.currentTime\`
- **Smooth**: animate only \`transform\` and \`opacity\`. \`left\`, \`width\`, \`top\` force a new layout for each picture.
- \`matchMedia('(prefers-reduced-motion: reduce)').matches\`: some people get dizzy. Then leave big movements out.
- **FLIP**: an element jumps to its new place, then you animate it from its old place there. That is how lists sort themselves softly.`, hi: `Page ke elements CSS (\`transition\`, \`@keyframes\`) se sabse achhe animate hote hain. JavaScript se wahi engine:

\`\`\`
const run = box.animate(
  [{ transform: 'translateX(0)' }, { transform: 'translateX(200px)' }],
  { duration: 400, easing: 'ease-out', fill: 'forwards' },
);
await run.finished;
\`\`\`

- \`run.pause()\`, \`play()\`, \`reverse()\`, \`cancel()\`, \`finish()\`, \`run.playbackRate = 2\`, \`run.currentTime\`
- **Smooth**: sirf \`transform\` aur \`opacity\` animate karo. \`left\`, \`width\`, \`top\` har tasveer par naya layout karwate hain.
- \`matchMedia('(prefers-reduced-motion: reduce)').matches\`: kuch logon ko chakkar aata hai. Tab bade movements chhodo.
- **FLIP**: element nayi jagah kood jaata hai, phir purani jagah se wahan animate. Lists aise naram sort hoti hain.` },
    { title: { en: 'Sort softly (FLIP)', hi: 'Naram sort (FLIP)' }, code: `const list = document.querySelector('#list');
document.querySelector('#go').addEventListener('click', () => {
  const items = [...list.children];
  const before = new Map(items.map((li) => [li, li.getBoundingClientRect().top]));       // First
  list.append(...items.toSorted((a, b) => a.textContent.localeCompare(b.textContent)));  // Last
  for (const li of items) {
    const jump = before.get(li) - li.getBoundingClientRect().top;                         // Invert
    li.animate([{ transform: \`translateY(\${jump}px)\` }, { transform: 'none' }], { duration: 400, easing: 'ease' }); // Play
  }
});`, html: `<style data-cs>
@layer base {
  #box { width: 60px; height: 60px; margin-bottom: 12px; border-radius: 16px; background: #db2777; } #list { width: 200px; padding: 0; list-style: none; } #list li { margin: 6px 0; padding: 10px 14px; border-radius: 10px; background: #fce7f3; } button { padding: 9px 18px; border: 0; border-radius: 10px; background: #831843; color: white; font: inherit; }
}
</style>
<div id="box"></div><button id="go">Go</button><ul id="list"><li>C</li><li>A</li><li>B</li></ul>` },
    { exercise: { task: { en: `\`#go\` lets \`#box\` slide 150 px to the right in 100 ms (\`translateX\`), where it stays (\`fill: 'forwards'\`). Afterwards the button says \`Arrived\`.`, hi: `\`#go\` \`#box\` ko 100 ms mein 150 px daayein khiskaye (\`translateX\`), wahin rahe (\`fill: 'forwards'\`). Baad mein button \`Arrived\` bole.` }, html: `<style data-cs>
@layer base {
  #box { width: 60px; height: 60px; margin-bottom: 12px; border-radius: 16px; background: #db2777; } #list { width: 200px; padding: 0; list-style: none; } #list li { margin: 6px 0; padding: 10px 14px; border-radius: 10px; background: #fce7f3; } button { padding: 9px 18px; border: 0; border-radius: 10px; background: #831843; color: white; font: inherit; }
}
</style>
<div id="box"></div><button id="go">Go</button><ul id="list"><li>C</li><li>A</li><li>B</li></ul>`, starter: '', solution: `const go = document.querySelector('#go');
go.addEventListener('click', async () => {
  const run = document
    .querySelector('#box')
    .animate([{ transform: 'none' }, { transform: 'translateX(150px)' }], {
      duration: 100,
      fill: 'forwards',
    });
  await run.finished;
  go.textContent = 'Arrived';
});`, test: `return jsx({"do":[["x","(() => { window.__x = document.querySelector('#box').getBoundingClientRect().left; return see('#go'); })()"],["click","#go"],["wait","500"],["x","[Math.round(document.querySelector('#box').getBoundingClientRect().left - window.__x), see('#go')]"]]},["\\"Go\\"","[150, \\"Arrived\\"]"]);` } },
    { exercise: { task: { en: 'Write `fadeOut(element, ms)`: animates `opacity` to 0, then removes the element. Gives a promise.', hi: '`fadeOut(element, ms)` likho: `opacity` 0 tak, phir element hatao. Promise do.' }, html: `<style data-cs>
@layer base {
  #box { width: 60px; height: 60px; margin-bottom: 12px; border-radius: 16px; background: #db2777; } #list { width: 200px; padding: 0; list-style: none; } #list li { margin: 6px 0; padding: 10px 14px; border-radius: 10px; background: #fce7f3; } button { padding: 9px 18px; border: 0; border-radius: 10px; background: #831843; color: white; font: inherit; }
}
</style>
<div id="box"></div><button id="go">Go</button><ul id="list"><li>C</li><li>A</li><li>B</li></ul>`, starter: '', solution: `async function fadeOut(element, ms) {
  await element.animate([{ opacity: 1 }, { opacity: 0 }], ms).finished;
  element.remove();
}`, test: `return jsx({"do":[["x","(async () => { const li = document.querySelector('#list li'); const p = fadeOut(li, 60); const there = li.isConnected; await p; return [there, li.isConnected, document.querySelectorAll('#list li').length]; })()"]]},["[true, false, 2]"]);` } },
    { quiz: [{ q: { en: 'Which two properties run smoothest?', hi: 'Kaunsi do properties sabse smooth?' }, options: [{ en: '`width` and `height`', hi: '`width` aur `height`' }, { en: '`transform` and `opacity`', hi: '`transform` aur `opacity`' }, { en: '`left` and `top`', hi: '`left` aur `top`' }], answer: 1, why: { en: 'The graphics chip moves finished pictures; nothing has to be calculated again.', hi: 'Graphics chip taiyaar tasveerein hilata hai; kuch phir calculate nahi hota.' } }] },
  ],
};
