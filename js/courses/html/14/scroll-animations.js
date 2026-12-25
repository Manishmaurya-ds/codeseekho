export default {
  id: 'scroll-animations',
  title: { en: 'Animations that follow the finger: scroll timelines', hi: 'Ungli ke saath chalte animations: scroll timeline' },
  blocks: [
    { en: `Normal animations run by the clock. **Scroll-driven** ones run by scrolling: back when you scroll back, still when you stop. Two kinds of timeline:

| Written | Runs with |
|---|---|
| \`animation-timeline: scroll()\` | the whole page: 0 % at the top, 100 % at the end |
| \`animation-timeline: view()\` | one element: from entering the screen to leaving it |

\`animation-range\` chooses a part: \`entry\` (while it comes in), \`exit\` (while it goes out), \`cover\` (the whole way).

Rules: write \`animation\` first and \`animation-timeline\` after it. No seconds are needed, \`linear\` fits best. And always put a net under it: people with \`prefers-reduced-motion\` get no movement.`, hi: `Aam animation ghadi se chalte hain. **Scroll-driven** wale scroll se: wapas scroll karo to wapas, ruko to ruk jaate hain. Do tarah ki timeline:

| Likha | Kiske saath chalta hai |
|---|---|
| \`animation-timeline: scroll()\` | poora page: upar 0 %, ant mein 100 % |
| \`animation-timeline: view()\` | ek element: screen par aane se jaane tak |

\`animation-range\` hissa chunta hai: \`entry\` (aate waqt), \`exit\` (jaate waqt), \`cover\` (poora raasta).

Niyam: pehle \`animation\`, uske baad \`animation-timeline\`. Second nahi chahiye, \`linear\` sabse sahi. Aur hamesha neeche jaal rakho: \`prefers-reduced-motion\` wale logon ko koi hilna nahi.` },
    { title: { en: 'Reading line, zooming photo, appearing text', hi: 'Padhne ki line, zoom hoti photo, ubharta text' }, code: `<style>
  html { scroll-behavior: smooth; }
  body { margin: 0; font: 18px/1.7 Georgia, serif; }
  .bar { position: fixed; inset: 0 0 auto 0; height: 6px; background: #e4572e; transform-origin: left; animation: grow linear both; animation-timeline: scroll(); }
  @keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  .hero { height: 420px; background: url(photos/hills-fog.jpg) center / cover; animation: zoom linear both; animation-timeline: view(); animation-range: exit; }
  @keyframes zoom { to { transform: scale(1.3); opacity: 0; } }
  main { max-width: 34em; margin: auto; padding: 40px 20px; }
  main p { animation: come linear both; animation-timeline: view(); animation-range: entry 20% cover 30%; }
  @keyframes come { from { opacity: 0; translate: 0 50px; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>
<div class="bar"></div>
<div class="hero"></div>
<main>
  <h1>The hill behind the school</h1>
  <p>Scroll slowly. The orange line on top shows how much is read.</p>
  <p>The photo grows and fades while it leaves the screen.</p>
  <p>Every paragraph comes up from below, exactly as fast as your finger moves.</p>
  <p>Scroll back, and everything runs backwards.</p>
  <p>There is no JavaScript on this page. Not one line.</p>
  <p>In browsers that do not know it yet, the text simply stands there. Nothing is lost.</p>
</main>` },
    { how: { en: `1. \`.bar\` uses \`scroll()\`: its width follows the page from 0 to 1. \`transform-origin: left\` lets it grow from the left.
2. \`.hero\` uses \`view()\` with the range \`exit\`: it only moves while it leaves the screen.
3. The paragraphs start when 20 % of them are inside and are finished when 30 % of the way is done.
4. The last \`@media\` switches everything off for people who asked for less motion.`, hi: `1. \`.bar\` \`scroll()\` leta hai: chaudai page ke saath 0 se 1. \`transform-origin: left\` se left se badhta hai.
2. \`.hero\` \`view()\` aur range \`exit\`: sirf screen chhodte waqt hilta hai.
3. Paragraph 20 % andar aane par shuru, raaste ke 30 % par poore.
4. Aakhri \`@media\` un logon ke liye sab band karta hai jinhone kam motion maanga hai.` } },
    { exercise: { task: { en: 'A reading line: `.bar` is `fixed` with `inset: 0 0 auto 0`, 5 pixels high, `#7c5cff`, `transform-origin: left`. The keyframes `grow` go from `transform: scaleX(0)` to `scaleX(1)`. `.bar` gets `animation: grow linear both` and `animation-timeline: scroll()`.', hi: 'Padhne ki line: `.bar` `fixed`, `inset: 0 0 auto 0`, 5 pixel lambi, `#7c5cff`, `transform-origin: left`. Keyframes `grow`: `transform: scaleX(0)` se `scaleX(1)`. `.bar` ko `animation: grow linear both` aur `animation-timeline: scroll()`.' }, starter: `<div class="bar"></div>
<p style="height: 1500px">A long text</p>`, test: 'return css("\\u003cstyle>\\n  .bar { position: fixed; inset: 0 0 auto 0; height: 5px; background: #7c5cff; transform-origin: left; animation: grow linear both; animation-timeline: scroll(); }\\n  @keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }\\n\\u003c/style>\\n\\u003cdiv class=\\"bar\\">\\u003c/div>\\n\\u003cp style=\\"height: 1500px\\">A long text\\u003c/p>") && ck([["src:/animation-timeline:\\\\s*scroll\\\\(\\\\)/","The line should follow the page: animation-timeline: scroll()","Line page ke saath chale: animation-timeline: scroll()"]]);', solution: `<style>
  .bar { position: fixed; inset: 0 0 auto 0; height: 5px; background: #7c5cff; transform-origin: left; animation: grow linear both; animation-timeline: scroll(); }
  @keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
</style>
<div class="bar"></div>
<p style="height: 1500px">A long text</p>` } },
    { exercise: { task: { en: 'A photo that becomes sharp while it comes in: the keyframes `sharp` start from `filter: blur(20px)`. `img` gets `animation: sharp linear both`, `animation-timeline: view()` and `animation-range: entry`.', hi: 'Photo jo aate-aate saaf hoti hai: keyframes `sharp`, `filter: blur(20px)` se shuru (`from`). `img` ko `animation: sharp linear both`, `animation-timeline: view()`, `animation-range: entry`.' }, starter: `<p style="height: 700px">Scroll down</p>
<img src="photos/cat.jpg" alt="A cat" width="300">`, test: 'return same("\\u003cstyle>\\n  @keyframes sharp { from { filter: blur(20px); } }\\n  img { animation: sharp linear both; animation-timeline: view(); animation-range: entry; }\\n\\u003c/style>\\n\\u003cp style=\\"height: 700px\\">Scroll down\\u003c/p>\\n\\u003cimg src=\\"photos/cat.jpg\\" alt=\\"A cat\\" width=\\"300\\">") && ck([["src:/@keyframes\\\\s+sharp\\\\s*\\\\{\\\\s*(from|0%)\\\\s*\\\\{\\\\s*filter:\\\\s*blur\\\\(20px\\\\)/","The keyframes sharp should start from filter: blur(20px).","keyframes sharp filter: blur(20px) se shuru ho."],["src:/animation:[^;}]*sharp/","img needs animation: sharp linear both","img ko animation: sharp linear both chahiye"],["src:/animation-timeline:\\\\s*view\\\\(\\\\)/","img needs animation-timeline: view()","img ko animation-timeline: view() chahiye"],["src:/animation-range:\\\\s*entry\\\\s*[;}]/","img needs animation-range: entry","img ko animation-range: entry chahiye"]]);', solution: `<style>
  @keyframes sharp { from { filter: blur(20px); } }
  img { animation: sharp linear both; animation-timeline: view(); animation-range: entry; }
</style>
<p style="height: 700px">Scroll down</p>
<img src="photos/cat.jpg" alt="A cat" width="300">` } },
    { exercise: { task: { en: 'Safety: people who asked for less motion get none. In `@media (prefers-reduced-motion: reduce)` every element (`*`) has `animation: none`.', hi: 'Safety: kam motion maangne walon ko kuch nahi. `@media (prefers-reduced-motion: reduce)` mein har element (`*`) `animation: none`.' }, starter: '<p>Calm</p>', test: 'return same("\\u003cstyle>\\n  @media (prefers-reduced-motion: reduce) { * { animation: none; } }\\n\\u003c/style>\\n\\u003cp>Calm\\u003c/p>");', solution: `<style>
  @media (prefers-reduced-motion: reduce) { * { animation: none; } }
</style>
<p>Calm</p>` } },
    { exercise: { task: { en: 'Snap pages sideways: `.row` is a flex box that scrolls sideways (`overflow-x: auto`) with `scroll-snap-type: x mandatory`. Each `section` in it is `flex: 0 0 100%` and snaps in the middle (`scroll-snap-align: center`).', hi: 'Side mein chipakte pages: `.row` flex box, side mein scroll (`overflow-x: auto`), `scroll-snap-type: x mandatory`. Andar har `section` `flex: 0 0 100%`, beech mein chipke (`scroll-snap-align: center`).' }, starter: '<div class="row"><section>One</section><section>Two</section><section>Three</section></div>', test: 'return same("\\u003cstyle>\\n  .row { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; }\\n  section { flex: 0 0 100%; scroll-snap-align: center; }\\n\\u003c/style>\\n\\u003cdiv class=\\"row\\">\\u003csection>One\\u003c/section>\\u003csection>Two\\u003c/section>\\u003csection>Three\\u003c/section>\\u003c/div>");', solution: `<style>
  .row { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; }
  section { flex: 0 0 100%; scroll-snap-align: center; }
</style>
<div class="row"><section>One</section><section>Two</section><section>Three</section></div>` } },
  ],
};
