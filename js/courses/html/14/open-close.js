export default {
  id: 'open-close',
  title: { en: 'Soft opening and closing: @starting-style, auto height', hi: 'Naram khulna-band hona: @starting-style, auto height' },
  blocks: [
    { en: `Two things could never move in CSS: something that appears from \`display: none\`, and a box that grows to \`height: auto\`. Both work now:

- \`@starting-style { … }\` says how an element looks in the very first moment, so that it can move from there.
- \`transition-behavior: allow-discrete\` (or \`allow-discrete\` in the \`transition\`) lets \`display\` wait until the closing is finished.
- \`interpolate-size: allow-keywords\` on \`:root\` lets sizes move to \`auto\`.
- \`details::details-content\` is the unfolding part of \`details\`.`, hi: `CSS mein do cheezein kabhi nahi chal sakti thi: jo \`display: none\` se aaye, aur box jo \`height: auto\` tak badhe. Ab dono chalte hain:

- \`@starting-style { … }\` batata hai element pehle pal mein kaisa dikhe, taaki wahan se chal sake.
- \`transition-behavior: allow-discrete\` (ya \`transition\` mein \`allow-discrete\`) \`display\` ko band hone tak rokta hai.
- \`:root\` par \`interpolate-size: allow-keywords\` size ko \`auto\` tak chalne deta hai.
- \`details::details-content\` \`details\` ka khulne wala hissa hai.` },
    { title: { en: 'Questions that unfold softly', hi: 'Naram khulne wale sawaal' }, code: `<style>
  :root { interpolate-size: allow-keywords; }
  body { font: 18px/1.6 system-ui, sans-serif; padding: 20px; }
  details { border-bottom: 1px solid #d9dee7; }
  summary { padding: 18px 0; font-weight: 600; cursor: pointer; list-style: none; display: flex; justify-content: space-between; }
  summary::after { content: "+"; font-size: 26px; line-height: 1; transition: rotate 0.35s; }
  details[open] summary::after { rotate: 45deg; }
  details::details-content { height: 0; overflow: clip; transition: height 0.35s, content-visibility 0.35s allow-discrete; }
  details[open]::details-content { height: auto; }
</style>
<details name="q"><summary>Do you deliver on Sunday?</summary><p>Yes, until eight in the evening.</p></details>
<details name="q"><summary>Can I pay at the door?</summary><p>Cash and card, both.</p></details>` },
    { how: { en: `1. \`interpolate-size: allow-keywords\` allows moving to \`auto\`. It stands once, on \`:root\`.
2. \`::details-content\` is closed at height 0 and open at \`auto\`. The transition moves between them.
3. The plus turns by 45 degrees and becomes a cross.
4. Both \`details\` share the \`name\` \`q\`: opening one closes the other.`, hi: `1. \`interpolate-size: allow-keywords\` \`auto\` tak chalne deta hai. Ek baar, \`:root\` par.
2. \`::details-content\` band mein height 0, khule mein \`auto\`. Transition beech mein chalta hai.
3. Plus 45 degree ghoom ke cross ban jaata hai.
4. Dono \`details\` ka \`name\` \`q\` hai: ek khulne par doosra band.` } },
    { exercise: { task: { en: 'Allow movement to `auto`: `:root` gets `interpolate-size: allow-keywords`. `.box` has the height 0, hides what sticks out and has `transition: height 0.4s`. On `.box.open` the height is `auto`.', hi: '`auto` tak chalne do: `:root` ko `interpolate-size: allow-keywords`. `.box` height 0, bahar ka hissa chhupaye, `transition: height 0.4s`. `.box.open` height `auto`.' }, starter: '<div class="box open"><p>All the small print.</p></div>', test: 'return same("\\u003cstyle>\\n  :root { interpolate-size: allow-keywords; }\\n  .box { height: 0; overflow: hidden; transition: height 0.4s; }\\n  .box.open { height: auto; }\\n\\u003c/style>\\n\\u003cdiv class=\\"box open\\">\\u003cp>All the small print.\\u003c/p>\\u003c/div>") && ck([["src:/interpolate-size:\\\\s*allow-keywords/",":root needs interpolate-size: allow-keywords",":root ko interpolate-size: allow-keywords chahiye"],["src:/\\\\.box\\\\s*\\\\{[^}]*height:\\\\s*0/",".box needs height: 0",".box ko height: 0 chahiye"],["src:/\\\\.box\\\\s*\\\\{[^}]*overflow:\\\\s*(hidden|clip)/",".box must hide what sticks out: overflow: hidden",".box bahar ka hissa chhupaye: overflow: hidden"],["src:/\\\\.box\\\\s*\\\\{[^}]*transition:[^;}]*height/",".box needs transition: height 0.4s",".box ko transition: height 0.4s chahiye"],["src:/\\\\.box\\\\.open\\\\s*\\\\{[^}]*height:\\\\s*auto/",".box.open needs height: auto",".box.open ko height: auto chahiye"]]);', solution: `<style>
  :root { interpolate-size: allow-keywords; }
  .box { height: 0; overflow: hidden; transition: height 0.4s; }
  .box.open { height: auto; }
</style>
<div class="box open"><p>All the small print.</p></div>` } },
    { exercise: { task: { en: 'A toast that comes in softly: `.toast` has the opacity 1 and `transition: opacity 0.5s`. In `@starting-style` it has the opacity 0.', hi: 'Naram aane wala toast: `.toast` opacity 1, `transition: opacity 0.5s`. `@starting-style` mein opacity 0.' }, starter: '<p class="toast">Saved</p>', test: 'return same("\\u003cstyle>\\n  .toast { opacity: 1; transition: opacity 0.5s; }\\n  @starting-style { .toast { opacity: 0; } }\\n\\u003c/style>\\n\\u003cp class=\\"toast\\">Saved\\u003c/p>") && ck([["src:/\\\\.toast\\\\s*\\\\{[^}]*opacity:\\\\s*1/",".toast needs opacity: 1",".toast ko opacity: 1 chahiye"],["src:/transition:\\\\s*opacity\\\\s+(0?\\\\.5s|500ms)/",".toast needs transition: opacity 0.5s",".toast ko transition: opacity 0.5s chahiye"],["src:/@starting-style\\\\s*\\\\{\\\\s*\\\\.toast\\\\s*\\\\{\\\\s*opacity:\\\\s*0/","Write @starting-style { .toast { opacity: 0; } }","@starting-style { .toast { opacity: 0; } } likho"]]);', solution: `<style>
  .toast { opacity: 1; transition: opacity 0.5s; }
  @starting-style { .toast { opacity: 0; } }
</style>
<p class="toast">Saved</p>` } },
    { exercise: { task: { en: 'A gallery that opens under the mouse: `.fold` is a flex box with a gap of 8 pixels and 300 pixels high. Its `img` have `flex: 1`, a width of 0, `cover`, corners 16 and `transition: flex 0.5s`. On hover an `img` gets `flex: 5`.', hi: 'Mouse ke neeche khulne wali gallery: `.fold` flex box, gap 8, 300 pixel lamba. `img` `flex: 1`, width 0, `cover`, kone 16, `transition: flex 0.5s`. Hover par `img` ko `flex: 5`.' }, starter: `<div class="fold">
  <img src="photos/sea.jpg" alt="Sea"><img src="photos/forest.jpg" alt="Forest"><img src="photos/hills.jpg" alt="Hills"><img src="photos/city.jpg" alt="City">
</div>`, test: 'return same("\\u003cstyle>\\n  .fold { display: flex; gap: 8px; height: 300px; }\\n  img { flex: 1; width: 0; object-fit: cover; border-radius: 16px; transition: flex 0.5s; }\\n  img:hover { flex: 5; }\\n\\u003c/style>\\n\\u003cdiv class=\\"fold\\">\\n  \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"Sea\\">\\u003cimg src=\\"photos/forest.jpg\\" alt=\\"Forest\\">\\u003cimg src=\\"photos/hills.jpg\\" alt=\\"Hills\\">\\u003cimg src=\\"photos/city.jpg\\" alt=\\"City\\">\\n\\u003c/div>");', solution: `<style>
  .fold { display: flex; gap: 8px; height: 300px; }
  img { flex: 1; width: 0; object-fit: cover; border-radius: 16px; transition: flex 0.5s; }
  img:hover { flex: 5; }
</style>
<div class="fold">
  <img src="photos/sea.jpg" alt="Sea"><img src="photos/forest.jpg" alt="Forest"><img src="photos/hills.jpg" alt="Hills"><img src="photos/city.jpg" alt="City">
</div>` } },
  ],
};
