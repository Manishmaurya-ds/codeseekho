export default {
  id: 'final-2',
  title: { en: 'Test 2: layout and movement', hi: 'Test 2: layout aur harkat' },
  blocks: [
    { en: 'Now chapters 10 to 18: grid, flex, position, responsive, animation, forms.', hi: 'Ab chapter 10 se 18: grid, flex, position, responsive, animation, form.' },
    { quiz: [{ q: { en: 'Which one centres a child both ways in one line?', hi: 'Ek line mein bachche ko dono taraf se beech mein kaunsa laata hai?' }, options: ['`text-align: center`', '`display: grid; place-items: center`', '`margin: 50%`'], answer: 1, why: { en: '`place-items` is short for `align-items` and `justify-items`.', hi: '`place-items` yaani `align-items` aur `justify-items`.' } }, { q: { en: '`@media (min-width: 700px)` works …', hi: '`@media (min-width: 700px)` chalta hai …' }, options: [{ en: 'up to 700 pixels', hi: '700 pixel tak' }, { en: 'from 700 pixels on', hi: '700 pixel se' }], answer: 1, why: { en: '`min` means: at least.', hi: '`min` yaani: kam se kam.' } }, { q: { en: 'Which animation is cheap for the browser?', hi: 'Browser ke liye sasti animation kaunsi?' }, options: ['`height`', '`margin-top`', '`opacity`'], answer: 2, why: { en: '`opacity` and transforms need no new layout.', hi: '`opacity` aur transforms ko naya layout nahi chahiye.' } }, { q: { en: 'What does `scroll-snap-type: x mandatory` belong to?', hi: '`scroll-snap-type: x mandatory` kahan lagta hai?' }, options: [{ en: 'The box that scrolls', hi: 'Jo box scroll hota hai' }, { en: 'Each picture in it', hi: 'Andar ki har picture' }], answer: 0, why: { en: 'The pictures get `scroll-snap-align`.', hi: 'Pictures ko `scroll-snap-align`.' } }] },
    { exercise: { task: { en: '`.top` stays at the top while scrolling: ground `#1f3324`, letters `white`, padding `14px 20px`, name at the left, menu at the right, above everything (`z-index: 2`).', hi: '`.top` scroll par upar rahe: zameen `#1f3324`, akshar `white`, padding `14px 20px`, naam left, menu right, sabse upar (`z-index: 2`).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; font: 16px/1.5 system-ui; } img { display: block; width: 100%; } figure { margin: 0; }
}
</style>
<header class="top"><b>Trailhead</b><nav><a href="#w">Walks</a><a href="#g">Guides</a></nav></header><main class="walks"><figure><img src="photos/larch.jpg" alt="Yellow trees"><figcaption>October walk</figcaption></figure><figure><img src="photos/peaks.jpg" alt="Mountains"><figcaption>Two passes</figcaption></figure><figure><img src="photos/forest.jpg" alt="Forest"><figcaption>Fog and fern</figcaption></figure></main><form class="book"><input type="email" required placeholder="Mail"><button>Book</button></form>`, starter: '', test: 'return sheet(".top {\\n  position: sticky;\\n  top: 0;\\n  z-index: 2;\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 14px 20px;\\n  background: #1f3324;\\n  color: white;\\n}");', solution: `.top {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  padding: 14px 20px;
  background: #1f3324;
  color: white;
}` } },
    { exercise: { task: { en: '`.walks`: one column on phones, three from `800px`, `18px` apart, padding `20px`. The photos: shape `3 / 2`, not squeezed, corners `14px`.', hi: '`.walks`: phone par ek column, `800px` se teen, `18px` doori, padding `20px`. Photos: shape `3 / 2`, bina dabe, kone `14px`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; font: 16px/1.5 system-ui; } img { display: block; width: 100%; } figure { margin: 0; }
}
</style>
<header class="top"><b>Trailhead</b><nav><a href="#w">Walks</a><a href="#g">Guides</a></nav></header><main class="walks"><figure><img src="photos/larch.jpg" alt="Yellow trees"><figcaption>October walk</figcaption></figure><figure><img src="photos/peaks.jpg" alt="Mountains"><figcaption>Two passes</figcaption></figure><figure><img src="photos/forest.jpg" alt="Forest"><figcaption>Fog and fern</figcaption></figure></main><form class="book"><input type="email" required placeholder="Mail"><button>Book</button></form>`, starter: '', test: 'return sheet(".walks {\\n  display: grid;\\n  gap: 18px;\\n  padding: 20px;\\n}\\n.walks img {\\n  aspect-ratio: 3 / 2;\\n  object-fit: cover;\\n  border-radius: 14px;\\n}\\n@media (min-width: 800px) {\\n  .walks {\\n    grid-template-columns: repeat(3, 1fr);\\n  }\\n}");', solution: `.walks {
  display: grid;
  gap: 18px;
  padding: 20px;
}
.walks img {
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 14px;
}
@media (min-width: 800px) {
  .walks {
    grid-template-columns: repeat(3, 1fr);
  }
}` } },
    { exercise: { task: { en: 'The caption lies on the photo, bottom left, `12px` from both edges, `white`, on `rgb(0 0 0 / 55%)`, padding `6px 12px`.', hi: 'Caption photo par, neeche left, dono kinaron se `12px`, `white`, `rgb(0 0 0 / 55%)` par, padding `6px 12px`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; font: 16px/1.5 system-ui; } img { display: block; width: 100%; } figure { margin: 0; }
}
</style>
<header class="top"><b>Trailhead</b><nav><a href="#w">Walks</a><a href="#g">Guides</a></nav></header><main class="walks"><figure><img src="photos/larch.jpg" alt="Yellow trees"><figcaption>October walk</figcaption></figure><figure><img src="photos/peaks.jpg" alt="Mountains"><figcaption>Two passes</figcaption></figure><figure><img src="photos/forest.jpg" alt="Forest"><figcaption>Fog and fern</figcaption></figure></main><form class="book"><input type="email" required placeholder="Mail"><button>Book</button></form>`, starter: '', test: 'return sheet(".walks figure {\\n  position: relative;\\n}\\n.walks figcaption {\\n  position: absolute;\\n  left: 12px;\\n  bottom: 12px;\\n  padding: 6px 12px;\\n  background: rgb(0 0 0 / 55%);\\n  color: white;\\n}");', solution: `.walks figure {
  position: relative;
}
.walks figcaption {
  position: absolute;
  left: 12px;
  bottom: 12px;
  padding: 6px 12px;
  background: rgb(0 0 0 / 55%);
  color: white;
}` } },
    { exercise: { task: { en: 'The photos come up one after the other: animation `up 0.6s ease-out backwards` from `opacity: 0; translate: 0 40px`; the second `figure` waits `0.15s`, the third `0.3s`.', hi: 'Photos ek ke baad ek aayen: animation `up 0.6s ease-out backwards`, `opacity: 0; translate: 0 40px` se; doosri `figure` `0.15s`, teesri `0.3s` ruke.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; font: 16px/1.5 system-ui; } img { display: block; width: 100%; } figure { margin: 0; }
}
</style>
<header class="top"><b>Trailhead</b><nav><a href="#w">Walks</a><a href="#g">Guides</a></nav></header><main class="walks"><figure><img src="photos/larch.jpg" alt="Yellow trees"><figcaption>October walk</figcaption></figure><figure><img src="photos/peaks.jpg" alt="Mountains"><figcaption>Two passes</figcaption></figure><figure><img src="photos/forest.jpg" alt="Forest"><figcaption>Fog and fern</figcaption></figure></main><form class="book"><input type="email" required placeholder="Mail"><button>Book</button></form>`, starter: '', test: 'return sheet("figure {\\n  animation: up 0.6s ease-out backwards;\\n}\\nfigure:nth-child(2) {\\n  animation-delay: 0.15s;\\n}\\nfigure:nth-child(3) {\\n  animation-delay: 0.3s;\\n}\\n@keyframes up {\\n  from {\\n    opacity: 0;\\n    translate: 0 40px;\\n  }\\n}");', solution: `figure {
  animation: up 0.6s ease-out backwards;
}
figure:nth-child(2) {
  animation-delay: 0.15s;
}
figure:nth-child(3) {
  animation-delay: 0.3s;
}
@keyframes up {
  from {
    opacity: 0;
    translate: 0 40px;
  }
}` } },
    { exercise: { task: { en: '`.book`: a flex row, `8px` apart, padding `20px`; the field takes the free room and may shrink (`flex: 1`, `min-width: 0`), padding `12px`, font of the page. As long as the mail is not right, the button is half see-through (`opacity: 0.5`).', hi: '`.book`: flex row, `8px` doori, padding `20px`; field khaali jagah le aur sikud sake (`flex: 1`, `min-width: 0`), padding `12px`, page ka font. Mail sahi na ho tab tak button aadha paardarshi (`opacity: 0.5`).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; font: 16px/1.5 system-ui; } img { display: block; width: 100%; } figure { margin: 0; }
}
</style>
<header class="top"><b>Trailhead</b><nav><a href="#w">Walks</a><a href="#g">Guides</a></nav></header><main class="walks"><figure><img src="photos/larch.jpg" alt="Yellow trees"><figcaption>October walk</figcaption></figure><figure><img src="photos/peaks.jpg" alt="Mountains"><figcaption>Two passes</figcaption></figure><figure><img src="photos/forest.jpg" alt="Forest"><figcaption>Fog and fern</figcaption></figure></main><form class="book"><input type="email" required placeholder="Mail"><button>Book</button></form>`, starter: '', test: 'return sheet(".book {\\n  display: flex;\\n  gap: 8px;\\n  padding: 20px;\\n}\\n.book input {\\n  flex: 1;\\n  min-width: 0;\\n  padding: 12px;\\n  font: inherit;\\n}\\n.book:has(:invalid) button {\\n  opacity: 0.5;\\n}");', solution: `.book {
  display: flex;
  gap: 8px;
  padding: 20px;
}
.book input {
  flex: 1;
  min-width: 0;
  padding: 12px;
  font: inherit;
}
.book:has(:invalid) button {
  opacity: 0.5;
}` } },
    { exercise: { task: { en: 'People who do not like movement see everything at once: no animation for `figure`.', hi: 'Jinhe hilna pasand nahi wo sab turant dekhen: `figure` par animation nahi.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; font: 16px/1.5 system-ui; } img { display: block; width: 100%; } figure { margin: 0; }
}
</style>
<header class="top"><b>Trailhead</b><nav><a href="#w">Walks</a><a href="#g">Guides</a></nav></header><main class="walks"><figure><img src="photos/larch.jpg" alt="Yellow trees"><figcaption>October walk</figcaption></figure><figure><img src="photos/peaks.jpg" alt="Mountains"><figcaption>Two passes</figcaption></figure><figure><img src="photos/forest.jpg" alt="Forest"><figcaption>Fog and fern</figcaption></figure></main><form class="book"><input type="email" required placeholder="Mail"><button>Book</button></form>`, starter: '', test: 'return sheet("@media (prefers-reduced-motion: reduce) {\\n  figure {\\n    animation: none;\\n  }\\n}");', solution: `@media (prefers-reduced-motion: reduce) {
  figure {
    animation: none;
  }
}` } },
  ],
};
