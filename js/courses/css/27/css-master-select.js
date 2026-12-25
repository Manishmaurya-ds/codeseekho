export default {
  id: 'css-master-select',
  title: { en: 'Master: Choose the right one', hi: 'Master: Sahi ko chuno' },
  blocks: [
    { en: '`.name` a class, `.a .b` a `.b` somewhere inside of `.a`, `.a > .b` a direct child, `a, b` both, `.a.b` one with both classes, `[href]` with an attribute.', hi: '`.name` class, `.a .b` `.a` ke andar kahin `.b`, `.a > .b` seedha bachcha, `a, b` dono, `.a.b` jisme dono class, `[href]` attribute wala.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.shop > h2, .shop > p {
  margin: 31px 0;
}
.list li:first-child {
  color: #f0668e;
}
.last {
  letter-spacing: 2px;
}
a:not([href]) {
  opacity: 0.6;
}`, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Red Room</h2>
  <ul class="list">
    <li class="new">Tue</li>
    <li>Fri</li>
    <li class="new last">Sat</li>
  </ul>
  <p>
    <a href="#x">Doors open at eight, the band at some point.</a> <a>a music cellar</a>
  </p>
</section>` },
    { how: { en: `- **\`.shop > h2, .shop > p\`**: outer distance \`31px 0\`
- **\`.list li:first-child\`**: letters \`#f0668e\`
- **\`.last\`**: distance between the letters \`2px\`
- **\`a:not([href])\`**: opacity \`0.6\``, hi: `- **\`.shop > h2, .shop > p\`**: bahar \`31px 0\` doori
- **\`.list li:first-child\`**: akshar \`#f0668e\`
- **\`.last\`**: aksharon ke beech \`2px\`
- **\`a:not([href])\`**: opacity \`0.6\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.shop h2\`**: letters \`#e8b04b\`
- **\`.list > .new\`**: weight \`800\`
- **\`.new.last\`**: underlined
- **\`a[href]\`**: letters \`seagreen\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.shop h2\`**: akshar \`#e8b04b\`
- **\`.list > .new\`**: motai \`800\`
- **\`.new.last\`**: underline ke saath
- **\`a[href]\`**: akshar \`seagreen\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Tin Roof</h2>
  <ul class="list">
    <li class="new">212 bands</li>
    <li>Friday</li>
    <li class="new last">Offline</li>
  </ul>
  <p>
    <a href="#x">Listen now</a> <a>a music app</a>
  </p>
</section>`, starter: `.shop h2 {
  color: #e8b04b;
}
.list > .new {
  ___: 800;
}
.new.last {
  text-decoration: ___;
}
a[href] {
  ___: seagreen;
}`, test: 'return sheet(".shop h2 {\\n  color: #e8b04b;\\n}\\n.list > .new {\\n  font-weight: 800;\\n}\\n.new.last {\\n  text-decoration: underline;\\n}\\na[href] {\\n  color: seagreen;\\n}");', solution: `.shop h2 {
  color: #e8b04b;
}
.list > .new {
  font-weight: 800;
}
.new.last {
  text-decoration: underline;
}
a[href] {
  color: seagreen;
}`, hint: { en: 'Properties: `color`, `font-weight`, `text-decoration`', hi: 'Ye properties lagengi: `color`, `font-weight`, `text-decoration`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.shop > h2, .shop > p\`**: outer distance \`11px 0\`
- **\`.list li:first-child\`**: letters \`#b34a25\`
- **\`.last\`**: distance between the letters \`2px\`
- **\`a:not([href])\`**: opacity \`0.6\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.shop > h2, .shop > p\`**: bahar \`11px 0\` doori
- **\`.list li:first-child\`**: akshar \`#b34a25\`
- **\`.last\`**: aksharon ke beech \`2px\`
- **\`a:not([href])\`**: opacity \`0.6\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Fixit</h2>
  <ul class="list">
    <li class="new">3,400</li>
    <li>12 min</li>
    <li class="new last">1 rule</li>
  </ul>
  <p>
    <a href="#x">Ask for help</a> <a>an app for repairs</a>
  </p>
</section>`, starter: `.shop > h2, .shop > p {
  ___: 11px 0;
}
.list li:first-child {
  color: ___;
}
.last {
  letter-spacing: 2px;
}
a:not([href]) {
  opacity: ___;
}`, test: 'return sheet(".shop > h2, .shop > p {\\n  margin: 11px 0;\\n}\\n.list li:first-child {\\n  color: #b34a25;\\n}\\n.last {\\n  letter-spacing: 2px;\\n}\\na:not([href]) {\\n  opacity: 0.6;\\n}");', solution: `.shop > h2, .shop > p {
  margin: 11px 0;
}
.list li:first-child {
  color: #b34a25;
}
.last {
  letter-spacing: 2px;
}
a:not([href]) {
  opacity: 0.6;
}`, hint: { en: 'Properties: `margin`, `color`, `letter-spacing`, `opacity`', hi: 'Ye properties lagengi: `margin`, `color`, `letter-spacing`, `opacity`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`h2 + .list\`**: line above \`3px solid #f2c200\`, \`10px\` air above
- **\`.list li:not(.new)\`**: letters \`gray\`
- **\`.shop p a\`**: letters \`20px\` big
- **\`[href="#x"]\`**: weight \`700\``, hi: `Teen khaali jagah bharo. Plan:

- **\`h2 + .list\`**: upar line \`3px solid #f2c200\`, upar \`10px\` hawa
- **\`.list li:not(.new)\`**: akshar \`gray\`
- **\`.shop p a\`**: akshar \`20px\` bade
- **\`[href="#x"]\`**: motai \`700\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>PENCIL BANK</h2>
  <ul class="list">
    <li class="new">Saved</li>
    <li>Returned</li>
    <li class="new last">Poems</li>
  </ul>
  <p>
    <a href="#x">Open an account</a> <a>a pencil exchange</a>
  </p>
</section>`, starter: `h2 + .list {
  ___: 3px solid #f2c200;
  padding-top: ___;
}
.list li:not(.new) {
  color: gray;
}
.shop p a {
  ___: 20px;
}
[href="#x"] {
  font-weight: 700;
}`, test: 'return sheet("h2 + .list {\\n  border-top: 3px solid #f2c200;\\n  padding-top: 10px;\\n}\\n.list li:not(.new) {\\n  color: gray;\\n}\\n.shop p a {\\n  font-size: 20px;\\n}\\n[href=\\"#x\\"] {\\n  font-weight: 700;\\n}");', solution: `h2 + .list {
  border-top: 3px solid #f2c200;
  padding-top: 10px;
}
.list li:not(.new) {
  color: gray;
}
.shop p a {
  font-size: 20px;
}
[href="#x"] {
  font-weight: 700;
}`, hint: { en: 'Properties: `border-top`, `padding-top`, `color`, `font-size`, `font-weight`', hi: 'Ye properties lagengi: `border-top`, `padding-top`, `color`, `font-size`, `font-weight`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.list .new\`**: ground \`#163530\`
- **\`.list :last-child\`**: italic
- **\`.shop h2 ~ p\`**: text on the right
- **\`.shop a\`**: letters \`#5fd3a2\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.list .new\`**: zameen \`#163530\`
- **\`.list :last-child\`**: tirchhe akshar
- **\`.shop h2 ~ p\`**: text right mein
- **\`.shop a\`**: akshar \`#5fd3a2\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Breathe</h2>
  <ul class="list">
    <li class="new">Rain</li>
    <li>Birds</li>
    <li class="new last">Nobody</li>
  </ul>
  <p>
    <a href="#x">Press play</a> <a>an app with forest sounds</a>
  </p>
</section>`, starter: `.list .new {
  ___: #163530;
}
.list :last-child {
  font-style: ___;
}
.shop h2 ~ p {
  text-align: right;
}
.shop a {
  color: ___;
}`, test: 'return sheet(".list .new {\\n  background: #163530;\\n}\\n.list :last-child {\\n  font-style: italic;\\n}\\n.shop h2 ~ p {\\n  text-align: right;\\n}\\n.shop a {\\n  color: #5fd3a2;\\n}");', solution: `.list .new {
  background: #163530;
}
.list :last-child {
  font-style: italic;
}
.shop h2 ~ p {
  text-align: right;
}
.shop a {
  color: #5fd3a2;
}`, hint: { en: 'Properties: `background`, `font-style`, `text-align`, `color`', hi: 'Ye properties lagengi: `background`, `font-style`, `text-align`, `color`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.list > .new\`**: weight \`800\`
- **\`a[href]\`**: letters \`seagreen\``, hi: `Ye lines abhi baaki hain:

- **\`.list > .new\`**: motai \`800\`
- **\`a[href]\`**: akshar \`seagreen\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Second</h2>
  <ul class="list">
    <li class="new">One hand</li>
    <li>Colour</li>
    <li class="new last">Nothing</li>
  </ul>
  <p>
    <a href="#x">See the watch</a> <a>a calm clock app</a>
  </p>
</section>`, starter: `.shop h2 {
  color: #e8b04b;
}
.list > .new {
}
.new.last {
  text-decoration: underline;
}
a[href] {
}`, test: 'return sheet(".shop h2 {\\n  color: #e8b04b;\\n}\\n.list > .new {\\n  font-weight: 800;\\n}\\n.new.last {\\n  text-decoration: underline;\\n}\\na[href] {\\n  color: seagreen;\\n}");', solution: `.shop h2 {
  color: #e8b04b;
}
.list > .new {
  font-weight: 800;
}
.new.last {
  text-decoration: underline;
}
a[href] {
  color: seagreen;
}`, hint: { en: 'Properties: `color`, `font-weight`, `text-decoration`', hi: 'Ye properties lagengi: `color`, `font-weight`, `text-decoration`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.shop > h2, .shop > p\`**: outer distance \`15px 0\`
- **\`.last\`**: distance between the letters \`2px\``, hi: `Ye lines abhi baaki hain:

- **\`.shop > h2, .shop > p\`**: bahar \`15px 0\` doori
- **\`.last\`**: aksharon ke beech \`2px\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Workshop 12</h2>
  <ul class="list">
    <li class="new">Lamp, new cable</li>
    <li>Radio, sound is back</li>
    <li class="new last">Chair, stops talking</li>
  </ul>
  <p>
    <a href="#x">Bring it in</a> <a>a repair shop</a>
  </p>
</section>`, starter: `.shop > h2, .shop > p {
}
.list li:first-child {
  color: #3c7a45;
}
.last {
}
a:not([href]) {
  opacity: 0.6;
}`, test: 'return sheet(".shop > h2, .shop > p {\\n  margin: 15px 0;\\n}\\n.list li:first-child {\\n  color: #3c7a45;\\n}\\n.last {\\n  letter-spacing: 2px;\\n}\\na:not([href]) {\\n  opacity: 0.6;\\n}");', solution: `.shop > h2, .shop > p {
  margin: 15px 0;
}
.list li:first-child {
  color: #3c7a45;
}
.last {
  letter-spacing: 2px;
}
a:not([href]) {
  opacity: 0.6;
}`, hint: { en: 'Properties: `margin`, `color`, `letter-spacing`, `opacity`', hi: 'Ye properties lagengi: `margin`, `color`, `letter-spacing`, `opacity`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`h2 + .list\`**: \`14px\` air above
- **\`.shop p a\`**: letters \`19px\` big`, hi: `Ye lines abhi baaki hain:

- **\`h2 + .list\`**: upar \`14px\` hawa
- **\`.shop p a\`**: akshar \`19px\` bade` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Monsoon Loud</h2>
  <ul class="list">
    <li class="new">18:00</li>
    <li>19:30</li>
    <li class="new last">21:00</li>
  </ul>
  <p>
    <a href="#x">Tickets at the gate</a> <a>a rain festival</a>
  </p>
</section>`, starter: `h2 + .list {
  border-top: 3px solid #f2c200;
}
.list li:not(.new) {
  color: gray;
}
.shop p a {
}
[href="#x"] {
  font-weight: 700;
}`, test: 'return sheet("h2 + .list {\\n  border-top: 3px solid #f2c200;\\n  padding-top: 14px;\\n}\\n.list li:not(.new) {\\n  color: gray;\\n}\\n.shop p a {\\n  font-size: 19px;\\n}\\n[href=\\"#x\\"] {\\n  font-weight: 700;\\n}");', solution: `h2 + .list {
  border-top: 3px solid #f2c200;
  padding-top: 14px;
}
.list li:not(.new) {
  color: gray;
}
.shop p a {
  font-size: 19px;
}
[href="#x"] {
  font-weight: 700;
}`, hint: { en: 'Properties: `border-top`, `padding-top`, `color`, `font-size`, `font-weight`', hi: 'Ye properties lagengi: `border-top`, `padding-top`, `color`, `font-size`, `font-weight`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.list .new\`**: ground \`#e8d6f0\`
- **\`.shop h2 ~ p\`**: text on the right`, hi: `Ye lines abhi baaki hain:

- **\`.list .new\`**: zameen \`#e8d6f0\`
- **\`.shop h2 ~ p\`**: text right mein` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Whisker Fest</h2>
  <ul class="list">
    <li class="new">14:00</li>
    <li>15:00</li>
    <li class="new last">16:00</li>
  </ul>
  <p>
    <a href="#x">Do nothing with us</a> <a>a cat festival</a>
  </p>
</section>`, starter: `.list .new {
}
.list :last-child {
  font-style: italic;
}
.shop h2 ~ p {
}
.shop a {
  color: #8a35a8;
}`, test: 'return sheet(".list .new {\\n  background: #e8d6f0;\\n}\\n.list :last-child {\\n  font-style: italic;\\n}\\n.shop h2 ~ p {\\n  text-align: right;\\n}\\n.shop a {\\n  color: #8a35a8;\\n}");', solution: `.list .new {
  background: #e8d6f0;
}
.list :last-child {
  font-style: italic;
}
.shop h2 ~ p {
  text-align: right;
}
.shop a {
  color: #8a35a8;
}`, hint: { en: 'Properties: `background`, `font-style`, `text-align`, `color`', hi: 'Ye properties lagengi: `background`, `font-style`, `text-align`, `color`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.shop h2\`**: letters \`#c92a5f\`
- **\`.list > .new\`**: weight \`800\`
- **\`.new.last\`**: underlined
- **\`a[href]\`**: letters \`seagreen\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.shop h2\`**: akshar \`#c92a5f\`
- **\`.list > .new\`**: motai \`800\`
- **\`.new.last\`**: underline ke saath
- **\`a[href]\`**: akshar \`seagreen\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Petal</h2>
  <ul class="list">
    <li class="new">Serum</li>
    <li>Dusk</li>
    <li class="new last">Berry balm</li>
  </ul>
  <p>
    <a href="#x">Bag (1)</a> <a>skin care</a>
  </p>
</section>`, starter: `.shop h2 {
  color #c92a5f;
}
.list > .new {
  font-weight: 800;
}
.new.last {
  tex-decoration: underline;
}
a[href] {
  color: seagreen;
}`, test: 'return sheet(".shop h2 {\\n  color: #c92a5f;\\n}\\n.list > .new {\\n  font-weight: 800;\\n}\\n.new.last {\\n  text-decoration: underline;\\n}\\na[href] {\\n  color: seagreen;\\n}");', solution: `.shop h2 {
  color: #c92a5f;
}
.list > .new {
  font-weight: 800;
}
.new.last {
  text-decoration: underline;
}
a[href] {
  color: seagreen;
}`, hint: { en: 'Properties: `color`, `font-weight`, `text-decoration`', hi: 'Ye properties lagengi: `color`, `font-weight`, `text-decoration`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.shop > h2, .shop > p\`**: outer distance \`19px 0\`
- **\`.list li:first-child\`**: letters \`#e8b04b\`
- **\`.last\`**: distance between the letters \`2px\`
- **\`a:not([href])\`**: opacity \`0.6\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.shop > h2, .shop > p\`**: bahar \`19px 0\` doori
- **\`.list li:first-child\`**: akshar \`#e8b04b\`
- **\`.last\`**: aksharon ke beech \`2px\`
- **\`a:not([href])\`**: opacity \`0.6\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Loud and Clear</h2>
  <ul class="list">
    <li class="new">Red guitar</li>
    <li>Studio ears</li>
    <li class="new last">Telephone, rings</li>
  </ul>
  <p>
    <a href="#x">Bag (2)</a> <a>music things</a>
  </p>
</section>`, starter: `.shop > h2, .shop > p {
  margin: 19px 0;
}
.list li:first-child {
  color = #e8b04b;
}
.last {
  letter-spacing: 2px;
}
a:not([href]) {
  opacity: "0.6";
}`, test: 'return sheet(".shop > h2, .shop > p {\\n  margin: 19px 0;\\n}\\n.list li:first-child {\\n  color: #e8b04b;\\n}\\n.last {\\n  letter-spacing: 2px;\\n}\\na:not([href]) {\\n  opacity: 0.6;\\n}");', solution: `.shop > h2, .shop > p {
  margin: 19px 0;
}
.list li:first-child {
  color: #e8b04b;
}
.last {
  letter-spacing: 2px;
}
a:not([href]) {
  opacity: 0.6;
}`, hint: { en: 'Properties: `margin`, `color`, `letter-spacing`, `opacity`', hi: 'Ye properties lagengi: `margin`, `color`, `letter-spacing`, `opacity`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`h2 + .list\`**: line above \`3px solid #2459d6\`, \`18px\` air above
- **\`.list li:not(.new)\`**: letters \`gray\`
- **\`.shop p a\`**: letters \`18px\` big
- **\`[href="#x"]\`**: weight \`700\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`h2 + .list\`**: upar line \`3px solid #2459d6\`, upar \`18px\` hawa
- **\`.list li:not(.new)\`**: akshar \`gray\`
- **\`.shop p a\`**: akshar \`18px\` bade
- **\`[href="#x"]\`**: motai \`700\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Paperplane</h2>
  <ul class="list">
    <li class="new">Reads</li>
    <li>Sorts</li>
    <li class="new last">Warns</li>
  </ul>
  <p>
    <a href="#x">Try it for a month</a> <a>an app for bills</a>
  </p>
</section>`, starter: `h2 + .list {
  borer-top: 3px solid #2459d6;
  padding-top: 18px;
}
.list li:not(.new) {
  color gray;
}
.shop p a {
  font-size: 18px;
}
[href="#x"] {
  font-weight: 700;
}`, test: 'return sheet("h2 + .list {\\n  border-top: 3px solid #2459d6;\\n  padding-top: 18px;\\n}\\n.list li:not(.new) {\\n  color: gray;\\n}\\n.shop p a {\\n  font-size: 18px;\\n}\\n[href=\\"#x\\"] {\\n  font-weight: 700;\\n}");', solution: `h2 + .list {
  border-top: 3px solid #2459d6;
  padding-top: 18px;
}
.list li:not(.new) {
  color: gray;
}
.shop p a {
  font-size: 18px;
}
[href="#x"] {
  font-weight: 700;
}`, hint: { en: 'Properties: `border-top`, `padding-top`, `color`, `font-size`, `font-weight`', hi: 'Ye properties lagengi: `border-top`, `padding-top`, `color`, `font-size`, `font-weight`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.list .new\`**: ground \`#d9e6d2\`
- **\`.list :last-child\`**: italic
- **\`.shop h2 ~ p\`**: text on the right
- **\`.shop a\`**: letters \`#3c7a45\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.list .new\`**: zameen \`#d9e6d2\`
- **\`.list :last-child\`**: tirchhe akshar
- **\`.shop h2 ~ p\`**: text right mein
- **\`.shop a\`**: akshar \`#3c7a45\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Two Passes</h2>
  <ul class="list">
    <li class="new">Nights</li>
    <li>Weight</li>
    <li class="new last">Food</li>
  </ul>
  <p>
    <a href="#x">Next group: 9 October, three places left.</a> <a>a mountain trek</a>
  </p>
</section>`, starter: `.list .new {
  background: #d9e6d2;
}
.list :last-child {
  font-style = italic;
}
.shop h2 ~ p {
  text-align: right;
}
.shop a {
  color: "#3c7a45";
}`, test: 'return sheet(".list .new {\\n  background: #d9e6d2;\\n}\\n.list :last-child {\\n  font-style: italic;\\n}\\n.shop h2 ~ p {\\n  text-align: right;\\n}\\n.shop a {\\n  color: #3c7a45;\\n}");', solution: `.list .new {
  background: #d9e6d2;
}
.list :last-child {
  font-style: italic;
}
.shop h2 ~ p {
  text-align: right;
}
.shop a {
  color: #3c7a45;
}`, hint: { en: 'Properties: `background`, `font-style`, `text-align`, `color`', hi: 'Ye properties lagengi: `background`, `font-style`, `text-align`, `color`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.shop h2\`**: letters \`#f0668e\`
- **\`.list > .new\`**: weight \`800\`
- **\`.new.last\`**: underlined
- **\`a[href]\`**: letters \`seagreen\``, hi: `Sab likho:

- **\`.shop h2\`**: akshar \`#f0668e\`
- **\`.list > .new\`**: motai \`800\`
- **\`.new.last\`**: underline ke saath
- **\`a[href]\`**: akshar \`seagreen\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Red Room</h2>
  <ul class="list">
    <li class="new">Tue</li>
    <li>Fri</li>
    <li class="new last">Sat</li>
  </ul>
  <p>
    <a href="#x">Doors open at eight, the band at some point.</a> <a>a music cellar</a>
  </p>
</section>`, starter: '', test: 'return sheet(".shop h2 {\\n  color: #f0668e;\\n}\\n.list > .new {\\n  font-weight: 800;\\n}\\n.new.last {\\n  text-decoration: underline;\\n}\\na[href] {\\n  color: seagreen;\\n}");', solution: `.shop h2 {
  color: #f0668e;
}
.list > .new {
  font-weight: 800;
}
.new.last {
  text-decoration: underline;
}
a[href] {
  color: seagreen;
}`, hint: { en: 'Properties: `color`, `font-weight`, `text-decoration`', hi: 'Ye properties lagengi: `color`, `font-weight`, `text-decoration`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.shop > h2, .shop > p\`**: outer distance \`23px 0\`
- **\`.list li:first-child\`**: letters \`#c92a5f\`
- **\`.last\`**: distance between the letters \`2px\`
- **\`a:not([href])\`**: opacity \`0.6\``, hi: `Sab likho:

- **\`.shop > h2, .shop > p\`**: bahar \`23px 0\` doori
- **\`.list li:first-child\`**: akshar \`#c92a5f\`
- **\`.last\`**: aksharon ke beech \`2px\`
- **\`a:not([href])\`**: opacity \`0.6\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Small Red Things</h2>
  <ul class="list">
    <li class="new">Pick them before nine</li>
    <li>Do not stack them</li>
    <li class="new last">Eat the ugly ones first</li>
  </ul>
  <p>
    <a href="#x">Never wash them before the photo.</a> <a>a summer story</a>
  </p>
</section>`, starter: '', test: 'return sheet(".shop > h2, .shop > p {\\n  margin: 23px 0;\\n}\\n.list li:first-child {\\n  color: #c92a5f;\\n}\\n.last {\\n  letter-spacing: 2px;\\n}\\na:not([href]) {\\n  opacity: 0.6;\\n}");', solution: `.shop > h2, .shop > p {
  margin: 23px 0;
}
.list li:first-child {
  color: #c92a5f;
}
.last {
  letter-spacing: 2px;
}
a:not([href]) {
  opacity: 0.6;
}`, hint: { en: 'Properties: `margin`, `color`, `letter-spacing`, `opacity`', hi: 'Ye properties lagengi: `margin`, `color`, `letter-spacing`, `opacity`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`h2 + .list\`**: line above \`3px solid #2459d6\`, \`22px\` air above
- **\`.list li:not(.new)\`**: letters \`gray\`
- **\`.shop p a\`**: letters \`22px\` big
- **\`[href="#x"]\`**: weight \`700\``, hi: `Sab likho:

- **\`h2 + .list\`**: upar line \`3px solid #2459d6\`, upar \`22px\` hawa
- **\`.list li:not(.new)\`**: akshar \`gray\`
- **\`.shop p a\`**: akshar \`22px\` bade
- **\`[href="#x"]\`**: motai \`700\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Kite</h2>
  <ul class="list">
    <li class="new">14</li>
    <li>2 h</li>
    <li class="new last">0</li>
  </ul>
  <p>
    <a href="#x">Start free</a> <a>a planner app</a>
  </p>
</section>`, starter: '', test: 'return sheet("h2 + .list {\\n  border-top: 3px solid #2459d6;\\n  padding-top: 22px;\\n}\\n.list li:not(.new) {\\n  color: gray;\\n}\\n.shop p a {\\n  font-size: 22px;\\n}\\n[href=\\"#x\\"] {\\n  font-weight: 700;\\n}");', solution: `h2 + .list {
  border-top: 3px solid #2459d6;
  padding-top: 22px;
}
.list li:not(.new) {
  color: gray;
}
.shop p a {
  font-size: 22px;
}
[href="#x"] {
  font-weight: 700;
}`, hint: { en: 'Properties: `border-top`, `padding-top`, `color`, `font-size`, `font-weight`', hi: 'Ye properties lagengi: `border-top`, `padding-top`, `color`, `font-size`, `font-weight`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.list .new\`**: ground \`#d9e6d2\`
- **\`.list :last-child\`**: italic
- **\`.shop h2 ~ p\`**: text on the right
- **\`.shop a\`**: letters \`#3c7a45\``, hi: `Sab likho:

- **\`.list .new\`**: zameen \`#d9e6d2\`
- **\`.list :last-child\`**: tirchhe akshar
- **\`.shop h2 ~ p\`**: text right mein
- **\`.shop a\`**: akshar \`#3c7a45\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Leaf</h2>
  <ul class="list">
    <li class="new">Search</li>
    <li>Print</li>
    <li class="new last">Yours</li>
  </ul>
  <p>
    <a href="#x">Plant the first</a> <a>an app for notes</a>
  </p>
</section>`, starter: '', test: 'return sheet(".list .new {\\n  background: #d9e6d2;\\n}\\n.list :last-child {\\n  font-style: italic;\\n}\\n.shop h2 ~ p {\\n  text-align: right;\\n}\\n.shop a {\\n  color: #3c7a45;\\n}");', solution: `.list .new {
  background: #d9e6d2;
}
.list :last-child {
  font-style: italic;
}
.shop h2 ~ p {
  text-align: right;
}
.shop a {
  color: #3c7a45;
}`, hint: { en: 'Properties: `background`, `font-style`, `text-align`, `color`', hi: 'Ye properties lagengi: `background`, `font-style`, `text-align`, `color`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.shop h2\`, \`.list > .new\`, \`.new.last\`, \`a[href]\`

The numbers and colours, not in order: \`#c92a5f\`, \`800\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.shop h2\`, \`.list > .new\`, \`.new.last\`, \`a[href]\`

Number aur rang, bina kram ke: \`#c92a5f\`, \`800\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>CALL YOUR MOTHER</h2>
  <ul class="list">
    <li class="new">Reminder one</li>
    <li>Reminder two</li>
    <li class="new last">Reminder three</li>
  </ul>
  <p>
    <a href="#x">I promise</a> <a>a funny service</a>
  </p>
</section>`, starter: '', test: 'return sheet(".shop h2 {\\n  color: #c92a5f;\\n}\\n.list > .new {\\n  font-weight: 800;\\n}\\n.new.last {\\n  text-decoration: underline;\\n}\\na[href] {\\n  color: seagreen;\\n}");', solution: `.shop h2 {
  color: #c92a5f;
}
.list > .new {
  font-weight: 800;
}
.new.last {
  text-decoration: underline;
}
a[href] {
  color: seagreen;
}`, hint: { en: 'First step: **`.shop h2`**: letters `#c92a5f`', hi: 'Pehla kadam: **`.shop h2`**: akshar `#c92a5f`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.shop > h2, .shop > p\`, \`.list li:first-child\`, \`.last\`, \`a:not([href])\`

The numbers and colours, not in order: \`#3c7a45\`, \`0.6\`, \`27px 0\`, \`2px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.shop > h2, .shop > p\`, \`.list li:first-child\`, \`.last\`, \`a:not([href])\`

Number aur rang, bina kram ke: \`#3c7a45\`, \`0.6\`, \`27px 0\`, \`2px\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>FREE TEA</h2>
  <ul class="list">
    <li class="new">Since</li>
    <li>Cups given</li>
    <li class="new last">Cups stolen</li>
  </ul>
  <p>
    <a href="#x">Sit down</a> <a>free tea in the street</a>
  </p>
</section>`, starter: '', test: 'return sheet(".shop > h2, .shop > p {\\n  margin: 27px 0;\\n}\\n.list li:first-child {\\n  color: #3c7a45;\\n}\\n.last {\\n  letter-spacing: 2px;\\n}\\na:not([href]) {\\n  opacity: 0.6;\\n}");', solution: `.shop > h2, .shop > p {
  margin: 27px 0;
}
.list li:first-child {
  color: #3c7a45;
}
.last {
  letter-spacing: 2px;
}
a:not([href]) {
  opacity: 0.6;
}`, hint: { en: 'First step: **`.shop > h2, .shop > p`**: outer distance `27px 0`', hi: 'Pehla kadam: **`.shop > h2, .shop > p`**: bahar `27px 0` doori' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`h2 + .list\`, \`.list li:not(.new)\`, \`.shop p a\`, \`[href="#x"]\`

The numbers and colours, not in order: \`21px\`, \`26px\`, \`3px solid #8ea2ff\`, \`700\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`h2 + .list\`, \`.list li:not(.new)\`, \`.shop p a\`, \`[href="#x"]\`

Number aur rang, bina kram ke: \`21px\`, \`26px\`, \`3px solid #8ea2ff\`, \`700\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Backstage</h2>
  <ul class="list">
    <li class="new">Songs</li>
    <li>Next</li>
    <li class="new last">Van</li>
  </ul>
  <p>
    <a href="#x">Bring the band</a> <a>an app for bands</a>
  </p>
</section>`, starter: '', test: 'return sheet("h2 + .list {\\n  border-top: 3px solid #8ea2ff;\\n  padding-top: 26px;\\n}\\n.list li:not(.new) {\\n  color: gray;\\n}\\n.shop p a {\\n  font-size: 21px;\\n}\\n[href=\\"#x\\"] {\\n  font-weight: 700;\\n}");', solution: `h2 + .list {
  border-top: 3px solid #8ea2ff;
  padding-top: 26px;
}
.list li:not(.new) {
  color: gray;
}
.shop p a {
  font-size: 21px;
}
[href="#x"] {
  font-weight: 700;
}`, hint: { en: 'First step: **`h2 + .list`**: line above `3px solid #8ea2ff`, `26px` air above', hi: 'Pehla kadam: **`h2 + .list`**: upar line `3px solid #8ea2ff`, upar `26px` hawa' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.list .new\`, \`.list :last-child\`, \`.shop h2 ~ p\`, \`.shop a\`

The numbers and colours, not in order: \`#24262d\`, \`#e8b04b\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.list .new\`, \`.list :last-child\`, \`.shop h2 ~ p\`, \`.shop a\`

Number aur rang, bina kram ke: \`#24262d\`, \`#e8b04b\`` }, html: `<style data-cs>
@layer base {
  .shop {
    font: 18px/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="shop">
  <h2>Night Shift</h2>
  <ul class="list">
    <li class="new">Double, no talk</li>
    <li>Long, with a biscuit</li>
    <li class="new last">Tea for the brave</li>
  </ul>
  <p>
    <a href="#x">Come by</a> <a>a night cafe</a>
  </p>
</section>`, starter: '', test: 'return sheet(".list .new {\\n  background: #24262d;\\n}\\n.list :last-child {\\n  font-style: italic;\\n}\\n.shop h2 ~ p {\\n  text-align: right;\\n}\\n.shop a {\\n  color: #e8b04b;\\n}");', solution: `.list .new {
  background: #24262d;
}
.list :last-child {
  font-style: italic;
}
.shop h2 ~ p {
  text-align: right;
}
.shop a {
  color: #e8b04b;
}`, hint: { en: 'First step: **`.list .new`**: ground `#24262d`', hi: 'Pehla kadam: **`.list .new`**: zameen `#24262d`' } } },
  ],
};
