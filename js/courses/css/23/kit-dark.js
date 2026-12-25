export default {
  id: 'kit-dark',
  title: { en: 'The whole kit in the dark', hi: 'Poora kit andhere mein' },
  blocks: [
    { en: 'A good kit needs only new tokens for the dark, no new parts. That is the proof that it was planned well.', hi: 'Achhe kit ko andhere ke liye sirf naye tokens chahiye, naye hisse nahi. Yahi saboot hai ki plan achha tha.' },
    { exercise: { task: { en: 'Light in `:root`: `--ground: #f4f5f9`, `--card: #ffffff`, `--ink: #161a2e`, `--line: #dfe3ec`, `--main: #3a49d8`, `--on-main: #ffffff`.', hi: 'Halka, `:root` mein: `--ground: #f4f5f9`, `--card: #ffffff`, `--ink: #161a2e`, `--line: #dfe3ec`, `--main: #3a49d8`, `--on-main: #ffffff`.' }, html: `<style data-cs>
@layer base {
  .app { background: var(--ground); color: var(--ink); padding: 24px; font: 17px/1.5 system-ui; } .box { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 20px; } .act { background: var(--main); color: var(--on-main); border: 0; padding: 12px 20px; border-radius: 12px; font: inherit; }
}
</style>
<main class="app"><article class="box"><h3>Evening swim</h3><p>Water 27 degrees.</p><button class="act">I come</button></article></main>`, starter: '', test: `return ck(["loose",["js:getComputedStyle($('.app')).backgroundColor === 'rgb(244, 245, 249)' && getComputedStyle($('.app')).color === 'rgb(22, 26, 46)'","Look at --ground and --ink","--ground aur --ink dekho"],["js:getComputedStyle($('.box')).backgroundColor === 'rgb(255, 255, 255)' && getComputedStyle($('.box')).borderTopColor === 'rgb(223, 227, 236)'","Look at --card and --line","--card aur --line dekho"],["js:getComputedStyle($('.act')).backgroundColor === 'rgb(58, 73, 216)' && getComputedStyle($('.act')).color === 'rgb(255, 255, 255)'","Look at --main and --on-main","--main aur --on-main dekho"]]);`, solution: `:root {
  --ground: #f4f5f9;
  --card: #ffffff;
  --ink: #161a2e;
  --line: #dfe3ec;
  --main: #3a49d8;
  --on-main: #ffffff;
}` } },
    { exercise: { task: { en: 'Both in one go with `light-dark()`: `:root` with `color-scheme: light dark`, `--ground: light-dark(#f4f5f9, #101222)`, `--card: light-dark(#ffffff, #1b1e33)`, `--ink: light-dark(#161a2e, #eceefb)`, `--line: light-dark(#dfe3ec, #30344f)`, `--main: light-dark(#3a49d8, #9aa6ff)`, `--on-main: light-dark(#ffffff, #101222)`. In the dark the main colour is lighter, and its letters are dark!', hi: 'Dono ek saath, `light-dark()` se: `:root` par `color-scheme: light dark`, `--ground: light-dark(#f4f5f9, #101222)`, `--card: light-dark(#ffffff, #1b1e33)`, `--ink: light-dark(#161a2e, #eceefb)`, `--line: light-dark(#dfe3ec, #30344f)`, `--main: light-dark(#3a49d8, #9aa6ff)`, `--on-main: light-dark(#ffffff, #101222)`. Andhere mein mukhya rang halka, aur uske akshar gehre!' }, html: `<style data-cs>
@layer base {
  .app { background: var(--ground); color: var(--ink); padding: 24px; font: 17px/1.5 system-ui; } .box { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 20px; } .act { background: var(--main); color: var(--on-main); border: 0; padding: 12px 20px; border-radius: 12px; font: inherit; }
}
</style>
<main class="app"><article class="box"><h3>Evening swim</h3><p>Water 27 degrees.</p><button class="act">I come</button></article></main>`, starter: '', test: `return ck(["loose",["src:/color-scheme:\\\\s*light\\\\s+dark/","color-scheme: light dark must be there","color-scheme: light dark chahiye"],["js:(document.documentElement.style.colorScheme = 'dark', [['.app', 'backgroundColor', 'rgb(16, 18, 34)'], ['.app', 'color', 'rgb(236, 238, 251)'], ['.box', 'backgroundColor', 'rgb(27, 30, 51)'], ['.box', 'borderTopColor', 'rgb(48, 52, 79)'], ['.act', 'backgroundColor', 'rgb(154, 166, 255)'], ['.act', 'color', 'rgb(16, 18, 34)']].every(([s, p, v]) => getComputedStyle($(s))[p] === v))","In the dark one of the six colours is not right yet","Andhere mein chhe mein se koi rang sahi nahi"],["js:(document.documentElement.style.colorScheme = 'light', [['.app', 'backgroundColor', 'rgb(244, 245, 249)'], ['.app', 'color', 'rgb(22, 26, 46)'], ['.act', 'backgroundColor', 'rgb(58, 73, 216)'], ['.act', 'color', 'rgb(255, 255, 255)']].every(([s, p, v]) => getComputedStyle($(s))[p] === v))","In the light one of the colours is not right yet","Halke mein koi rang sahi nahi"]]);`, solution: `:root {
  color-scheme: light dark;
  --ground: light-dark(#f4f5f9, #101222);
  --card: light-dark(#ffffff, #1b1e33);
  --ink: light-dark(#161a2e, #eceefb);
  --line: light-dark(#dfe3ec, #30344f);
  --main: light-dark(#3a49d8, #9aa6ff);
  --on-main: light-dark(#ffffff, #101222);
}` } },
  ],
};
