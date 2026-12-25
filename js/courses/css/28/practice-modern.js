export default {
  id: 'practice-modern',
  title: { en: 'Old code, new words', hi: 'Purana code, naye shabd' },
  blocks: [
    { en: 'Twelve pieces from old projects. Say the same with less. The page must look alike.', hi: 'Purane project ke baarah tukde. Wahi kam mein bolo. Page waisa hi dikhe.' },
    { exercise: { task: { en: 'Four properties, one word: `inset`.', hi: 'Chaar property, ek shabd: `inset`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.t {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}`, test: 'return sheet(".t {\\n  position: absolute;\\n  inset: 0;\\n}") && ck(["loose",["src:/inset/","Use inset","inset use karo"]]);', solution: `.t {
  position: absolute;
  inset: 0;
}` } },
    { exercise: { task: { en: '`transform: rotate(8deg)` has its own word now: `rotate`.', hi: '`transform: rotate(8deg)` ka ab apna shabd hai: `rotate`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.t {
  display: inline-block;
  transform: rotate(8deg);
}`, test: 'return sheet(".t {\\n  display: inline-block;\\n  rotate: 8deg;\\n}");', solution: `.t {
  display: inline-block;
  rotate: 8deg;
}` } },
    { exercise: { task: { en: 'The padding trick for a 16 to 9 shape was needed for ten years. Today: `aspect-ratio: 16 / 9` for `.box` and nothing else.', hi: '16:9 shape ke liye padding trick das saal chali. Aaj: `.box` par `aspect-ratio: 16 / 9`, aur kuch nahi.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.box {
  height: 0;
  padding-bottom: 56.25%;
}`, test: 'return sheet(".box {\\n  aspect-ratio: 16 / 9;\\n}") && ck(["loose",["!src:/padding/","Without padding","Bina padding"]]);', solution: `.box {
  aspect-ratio: 16 / 9;
}` } },
    { exercise: { task: { en: 'Margins that are taken away from the last one: use `gap` in a flex row.', hi: 'Margin jo aakhri se hataaya jaata hai: flex row mein `gap`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.menu li {
  float: left;
  margin-right: 20px;
}
.menu li:last-child {
  margin-right: 0;
}`, test: 'return sheet(".menu {\\n  display: flex;\\n  gap: 20px;\\n}") && ck(["loose",["!src:/float|margin/","Without float and margin","Bina float aur margin"]]);', solution: `.menu {
  display: flex;
  gap: 20px;
}` } },
    { exercise: { task: { en: '`:nth-child(1), :nth-child(2)` in one: `:nth-child(-n + 2)`.', hi: '`:nth-child(1), :nth-child(2)` ek mein: `:nth-child(-n + 2)`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.menu li:nth-child(1), .menu li:nth-child(2) {
  color: crimson;
}`, test: 'return sheet(".menu li:nth-child(-n + 2) {\\n  color: crimson;\\n}") && ck(["loose",["src:/-n\\\\s*\\\\+\\\\s*2/","Use -n + 2","-n + 2 use karo"]]);', solution: `.menu li:nth-child(-n + 2) {
  color: crimson;
}` } },
    { exercise: { task: { en: 'Two media queries in one line: `(400px <= width <= 800px)`.', hi: 'Do media query ek mein: `(400px <= width <= 800px)`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `@media (min-width: 400px) and (max-width: 800px) {
  .t {
    color: crimson;
  }
}`, test: 'return ck(["loose",["src:/@media\\\\s*\\\\(\\\\s*400px\\\\s*\\u003c=\\\\s*width\\\\s*\\u003c=\\\\s*800px\\\\s*\\\\)\\\\s*\\\\{\\\\s*\\\\.t\\\\s*\\\\{\\\\s*color:\\\\s*crimson/","@media (400px \\u003c= width \\u003c= 800px)","@media (400px \\u003c= width \\u003c= 800px)"]]);', solution: `@media (400px <= width <= 800px) {
  .t {
    color: crimson;
  }
}` } },
    { exercise: { task: { en: `\`rgba(0, 0, 0, 0.4)\` in today's writing: \`rgb(0 0 0 / 40%)\`.`, hi: '`rgba(0, 0, 0, 0.4)` aaj: `rgb(0 0 0 / 40%)`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.t {
  background: rgba(0, 0, 0, 0.4);
}`, test: 'return sheet(".t {\\n  background: rgb(0 0 0 / 40%);\\n}") && ck(["loose",["src:/rgb\\\\(\\\\s*0\\\\s+0\\\\s+0\\\\s*\\\\/\\\\s*(40%|0?\\\\.4)\\\\s*\\\\)/","rgb(0 0 0 / 40%)","rgb(0 0 0 / 40%)"]]);', solution: `.t {
  background: rgb(0 0 0 / 40%);
}` } },
    { exercise: { task: { en: 'Same selector three times: nest it. `.box` with `&:hover` and `& .t`.', hi: 'Teen baar wahi selector: nest karo. `.box`, `&:hover`, `& .t`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.box {
  background: ivory;
}
.box:hover {
  background: gold;
}
.box .t {
  color: navy;
}`, test: 'return sheet(".box {\\n  background: ivory;\\n  &:hover {\\n    background: gold;\\n  }\\n  & .t {\\n    color: navy;\\n  }\\n}") && ck(["loose",["src:/&:hover/","Nest the rules in .box","Rules .box ke andar nest karo"]]);', solution: `.box {
  background: ivory;
  &:hover {
    background: gold;
  }
  & .t {
    color: navy;
  }
}` } },
    { exercise: { task: { en: 'A long list of selectors: `:is()`.', hi: 'Selectors ki lambi list: `:is()`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.box .t, .box img {
  border: 1px solid gray;
}`, test: 'return sheet(".box :is(.t, img) {\\n  border: 1px solid gray;\\n}") && ck(["loose",["src:/:is\\\\(/","Use :is( )",":is( ) use karo"]]);', solution: `.box :is(.t, img) {
  border: 1px solid gray;
}` } },
    { exercise: { task: { en: 'Left and right for every language: `padding-inline`, `margin-block`.', hi: 'Har bhasha ke liye left-right: `padding-inline`, `margin-block`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.menu {
  padding-left: 24px;
  padding-right: 24px;
  margin-top: 10px;
  margin-bottom: 10px;
}`, test: 'return sheet(".menu {\\n  padding-inline: 24px;\\n  margin-block: 10px;\\n}") && ck(["loose",["!src:/left|right|top|bottom/","Only two words: padding-inline, margin-block","Sirf do shabd: padding-inline, margin-block"]]);', solution: `.menu {
  padding-inline: 24px;
  margin-block: 10px;
}` } },
    { exercise: { task: { en: 'Darker by hand: let the browser mix: `color-mix(in srgb, teal, black 20%)`.', hi: 'Haath se gehra: browser milaye: `color-mix(in srgb, teal, black 20%)`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: `.t {
  background: teal;
}
.t:hover {
  background: #006666;
}`, test: 'return sheet(".t {\\n  background: teal;\\n}\\n.t:hover {\\n  background: color-mix(in srgb, teal, black 20%);\\n}") && ck(["loose",["src:/color-mix/","Use color-mix","color-mix use karo"]]);', solution: `.t {
  background: teal;
}
.t:hover {
  background: color-mix(in srgb, teal, black 20%);
}` } },
    { exercise: { task: { en: 'A script only to know if the box is ticked? Not any more: `:has()`. The `body` gets `#14121f` when the mouse is over `.t`.', hi: 'Sirf haalat jaanne ko script? Nahi: `:has()`. Mouse `.t` par ho to `body` `#14121f`.' }, html: `<style data-cs>
@layer base {
  .box { width: 300px; } .menu { padding: 0; list-style: none; }
}
</style>
<div class="box"><img src="photos/room.jpg" alt="Room"><span class="t">Room with sea</span></div><ul class="menu"><li>One</li><li>Two</li><li>Three</li></ul>`, starter: '', test: 'return sheet("body:has(.t:hover) {\\n  background: #14121f;\\n}");', solution: `body:has(.t:hover) {
  background: #14121f;
}` } },
  ],
};
