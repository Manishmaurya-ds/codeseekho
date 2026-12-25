export default {
  id: 'first-transition',
  title: { en: 'Soft changes: transition', hi: 'Naram badlaav: transition' },
  blocks: [
    { en: `Without a transition every change jumps. \`transition: background 0.3s\` says: when the background changes, take 0.3 seconds for it. It stands on the element **itself**, not in \`:hover\`: then the way back is soft, too.

\`transition: what how-long how when-to-start\`. Several with commas, \`all\` for everything.`, hi: `Transition ke bina har badlaav uchhalta hai. \`transition: background 0.3s\` yaani: background badle to 0.3 second lo. Ye element **par hi** hota hai, \`:hover\` mein nahi: tab wapsi bhi naram.

\`transition: kya kitni-der kaise kab-shuru\`. Kai comma se, sab ke liye \`all\`.` },
    { title: { en: 'Put the mouse on it, or tap', hi: 'Mouse le jao, ya tap karo' }, code: `.buy { transition: background 0.3s, translate 0.2s; }
.buy:hover { background: #0b3a78; translate: 0 -4px; }`, html: `<style data-cs>
@layer base {
  .buy { padding: 14px 28px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<button class="buy">Buy now</button> <a class="link" href="#x">All rooms</a>` },
    { how: { en: 'Two properties change, each with its own time. Take the first line away and try again: it jumps.', hi: 'Do property badalti hain, har ek apne samay mein. Pehli line hatao aur dekho: uchhalta hai.' } },
    { exercise: { task: { en: 'The button changes its background to `crimson` on hover, in `0.4s`.', hi: 'Hover par button ka background `crimson`, `0.4s` mein.' }, html: `<style data-cs>
@layer base {
  .buy { padding: 14px 28px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<button class="buy">Buy now</button> <a class="link" href="#x">All rooms</a>`, starter: '', test: 'return sheet(".buy {\\n  transition: background 0.4s;\\n}\\n.buy:hover {\\n  background: crimson;\\n}");', solution: `.buy {
  transition: background 0.4s;
}
.buy:hover {
  background: crimson;
}` } },
    { exercise: { task: { en: 'The link changes its colour to `orange` in `200ms`.', hi: 'Link ka rang `200ms` mein `orange`.' }, html: `<style data-cs>
@layer base {
  .buy { padding: 14px 28px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<button class="buy">Buy now</button> <a class="link" href="#x">All rooms</a>`, starter: '', test: 'return sheet(".link {\\n  transition: color 200ms;\\n}\\n.link:hover {\\n  color: orange;\\n}");', solution: `.link {
  transition: color 200ms;
}
.link:hover {
  color: orange;
}` } },
    { exercise: { task: { en: 'Everything on the button changes in `0.25s` (`all`): on hover `scale: 1.08` and `border-radius: 30px`.', hi: 'Button par sab `0.25s` mein (`all`): hover par `scale: 1.08`, `border-radius: 30px`.' }, html: `<style data-cs>
@layer base {
  .buy { padding: 14px 28px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<button class="buy">Buy now</button> <a class="link" href="#x">All rooms</a>`, starter: '', test: 'return sheet(".buy {\\n  transition: all 0.25s;\\n}\\n.buy:hover {\\n  scale: 1.08;\\n  border-radius: 30px;\\n}");', solution: `.buy {
  transition: all 0.25s;
}
.buy:hover {
  scale: 1.08;
  border-radius: 30px;
}` } },
    { exercise: { task: { en: 'In four lines: `transition-property: opacity`, `transition-duration: 0.5s`, `transition-timing-function: ease-out`, `transition-delay: 0.1s`; on hover `opacity: 0.6`.', hi: 'Chaar lines mein: `transition-property: opacity`, `transition-duration: 0.5s`, `transition-timing-function: ease-out`, `transition-delay: 0.1s`; hover par `opacity: 0.6`.' }, html: `<style data-cs>
@layer base {
  .buy { padding: 14px 28px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<button class="buy">Buy now</button> <a class="link" href="#x">All rooms</a>`, starter: '', test: 'return sheet(".buy {\\n  transition-property: opacity;\\n  transition-duration: 0.5s;\\n  transition-timing-function: ease-out;\\n  transition-delay: 0.1s;\\n}\\n.buy:hover {\\n  opacity: 0.6;\\n}");', solution: `.buy {
  transition-property: opacity;
  transition-duration: 0.5s;
  transition-timing-function: ease-out;
  transition-delay: 0.1s;
}
.buy:hover {
  opacity: 0.6;
}` } },
    { exercise: { task: { en: 'Fast in, slow out: normally `1s`, but on hover `0.1s`, for `background`; on hover the ground is `green`.', hi: 'Aana tez, jaana dheere: normally `1s`, hover par `0.1s`, `background` ke liye; hover par zameen `green`.' }, html: `<style data-cs>
@layer base {
  .buy { padding: 14px 28px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<button class="buy">Buy now</button> <a class="link" href="#x">All rooms</a>`, starter: '', test: 'return sheet(".buy {\\n  transition: background 1s;\\n}\\n.buy:hover {\\n  background: green;\\n  transition: background 0.1s;\\n}");', solution: `.buy {
  transition: background 1s;
}
.buy:hover {
  background: green;
  transition: background 0.1s;
}` } },
    { quiz: [{ q: { en: 'Where does `transition` belong?', hi: '`transition` kahan likhte hain?' }, options: [{ en: 'In the `:hover` rule', hi: '`:hover` rule mein' }, { en: 'In the normal rule of the element', hi: 'Element ke normal rule mein' }, { en: 'In the HTML', hi: 'HTML mein' }], answer: 1, why: { en: 'Then it works in both directions.', hi: 'Tab dono disha mein chalta hai.' } }] },
    { tip: { en: 'Good times: 0.1 to 0.3 seconds for small things, 0.4 to 0.6 for large ones. Longer feels slow.', hi: 'Achha samay: chhoti cheez 0.1 se 0.3 second, badi 0.4 se 0.6. Zyada ho to dheema lagta hai.' } },
  ],
};
