export default {
  id: 'bugs-one',
  title: { en: 'Bug clinic 1: the page is too wide', hi: 'Bug clinic 1: page zyada chauda' },
  blocks: [
    { en: 'The most frequent bug of the web: on the phone everything can be pushed sideways. The trick to find the guilty one: `* { outline: 1px solid red; }`. The usual suspects follow. In every exercise: find it and repair it.', hi: 'Web ka sabse aam bug: phone par sab side mein khisakta hai. Gunahgaar dhoondhne ka tarika: `* { outline: 1px solid red; }`. Aam mujrim neeche. Har exercise mein: dhoondho aur theek karo.' },
    { exercise: { task: { en: 'The bar sticks out by its padding.', hi: 'Bar padding jitni bahar nikli hai.' }, html: `<style data-cs>
@layer base {
  .page { width: 300px; border: 2px solid silver; } .top { background: navy; color: white; }
}
</style>
<div class="page"><header class="top">Tide School</header><img src="photos/sea.jpg" alt="Sea" class="wide"><p class="word">https://example.org/a-very-long-address-that-never-ends-and-never-breaks</p><div class="cols"><section>One</section><section>Two</section></div><div class="row"><b>Left</b><p class="cut">A long line that should end with three dots in a row</p></div></div>`, starter: `.top {
  width: 100%;
  padding: 20px;
}`, test: 'return sheet(".top {\\n  width: 100%;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}");', solution: `.top {
  width: 100%;
  padding: 20px;
  box-sizing: border-box;
}` } },
    { exercise: { task: { en: 'The photo is wider than its page. Limit it, and keep its shape.', hi: 'Photo page se chaudi. Rok lagao, shape bachao.' }, html: `<style data-cs>
@layer base {
  .page { width: 300px; border: 2px solid silver; } .top { background: navy; color: white; }
}
</style>
<div class="page"><header class="top">Tide School</header><img src="photos/sea.jpg" alt="Sea" class="wide"><p class="word">https://example.org/a-very-long-address-that-never-ends-and-never-breaks</p><div class="cols"><section>One</section><section>Two</section></div><div class="row"><b>Left</b><p class="cut">A long line that should end with three dots in a row</p></div></div>`, starter: `.wide {
  width: 800px;
}`, test: 'return sheet(".wide {\\n  max-width: 100%;\\n  height: auto;\\n}");', solution: `.wide {
  max-width: 100%;
  height: auto;
}` } },
    { exercise: { task: { en: '`100vw` also counts the scrollbar. Use what the parent has: `100%`.', hi: '`100vw` scrollbar bhi ginta hai. Parent jitna lo: `100%`.' }, html: `<style data-cs>
@layer base {
  .page { width: 300px; border: 2px solid silver; } .top { background: navy; color: white; }
}
</style>
<div class="page"><header class="top">Tide School</header><img src="photos/sea.jpg" alt="Sea" class="wide"><p class="word">https://example.org/a-very-long-address-that-never-ends-and-never-breaks</p><div class="cols"><section>One</section><section>Two</section></div><div class="row"><b>Left</b><p class="cut">A long line that should end with three dots in a row</p></div></div>`, starter: `.cols {
  width: 100vw;
  background: lavender;
}`, test: 'return sheet(".cols {\\n  width: 100%;\\n  background: lavender;\\n}") && ck(["loose",["!src:/vw/","Without vw","Bina vw"]]);', solution: `.cols {
  width: 100%;
  background: lavender;
}` } },
    { exercise: { task: { en: 'The long address does not break. Allow it: `overflow-wrap: anywhere`.', hi: 'Lamba address nahi toot-ta. Izaazat do: `overflow-wrap: anywhere`.' }, html: `<style data-cs>
@layer base {
  .page { width: 300px; border: 2px solid silver; } .top { background: navy; color: white; }
}
</style>
<div class="page"><header class="top">Tide School</header><img src="photos/sea.jpg" alt="Sea" class="wide"><p class="word">https://example.org/a-very-long-address-that-never-ends-and-never-breaks</p><div class="cols"><section>One</section><section>Two</section></div><div class="row"><b>Left</b><p class="cut">A long line that should end with three dots in a row</p></div></div>`, starter: '', test: 'return sheet(".word {\\n  overflow-wrap: anywhere;\\n}");', solution: `.word {
  overflow-wrap: anywhere;
}` } },
    { exercise: { task: { en: 'Two columns of `1fr` cannot get narrower than their content. Use `minmax(0, 1fr)` twice.', hi: '`1fr` ke do column content se patle nahi hote. Do baar `minmax(0, 1fr)`.' }, html: `<style data-cs>
@layer base {
  .page { width: 300px; border: 2px solid silver; } .top { background: navy; color: white; }
}
</style>
<div class="page"><header class="top">Tide School</header><img src="photos/sea.jpg" alt="Sea" class="wide"><p class="word">https://example.org/a-very-long-address-that-never-ends-and-never-breaks</p><div class="cols"><section>One</section><section>Two</section></div><div class="row"><b>Left</b><p class="cut">A long line that should end with three dots in a row</p></div></div>`, starter: `.cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
}`, test: 'return sheet(".cols {\\n  display: grid;\\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\\n}") && ck(["loose",["src:/minmax\\\\(\\\\s*0(px)?\\\\s*,\\\\s*1fr\\\\s*\\\\)/","Use minmax(0, 1fr)","minmax(0, 1fr) use karo"]]);', solution: `.cols {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}` } },
    { exercise: { task: { en: 'In a flex row the three dots do not appear. The child must be allowed to shrink: `min-width: 0`.', hi: 'Flex row mein teen dot nahi aate. Bachche ko sikudne do: `min-width: 0`.' }, html: `<style data-cs>
@layer base {
  .page { width: 300px; border: 2px solid silver; } .top { background: navy; color: white; }
}
</style>
<div class="page"><header class="top">Tide School</header><img src="photos/sea.jpg" alt="Sea" class="wide"><p class="word">https://example.org/a-very-long-address-that-never-ends-and-never-breaks</p><div class="cols"><section>One</section><section>Two</section></div><div class="row"><b>Left</b><p class="cut">A long line that should end with three dots in a row</p></div></div>`, starter: `.row {
  display: flex;
  gap: 10px;
}
.cut {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}`, test: 'return sheet(".row {\\n  display: flex;\\n  gap: 10px;\\n}\\n.cut {\\n  min-width: 0;\\n  overflow: hidden;\\n  white-space: nowrap;\\n  text-overflow: ellipsis;\\n}");', solution: `.row {
  display: flex;
  gap: 10px;
}
.cut {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}` } },
    { quiz: [{ q: { en: 'You found the guilty box and want to hide the problem with `body { overflow-x: hidden; }`. What breaks?', hi: 'Gunahgaar mil gaya, tum `body { overflow-x: hidden; }` se chhupana chahte ho. Kya tootega?' }, options: [{ en: 'Nothing at all', hi: 'Kuch nahi' }, { en: '`position: sticky` can stop working, and the text stays cut off', hi: '`position: sticky` band ho sakta hai, text kata rehta hai' }, { en: 'The colours', hi: 'Rang' }], answer: 1, why: { en: 'Repair the box, do not hide it.', hi: 'Box theek karo, chhupao mat.' } }] },
  ],
};
