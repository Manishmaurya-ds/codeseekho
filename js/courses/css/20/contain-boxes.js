export default {
  id: 'contain-boxes',
  title: { en: 'Boxes that keep to themselves: contain', hi: 'Apne kaam se kaam: contain' },
  blocks: [
    { en: 'With `contain` you promise the browser: what happens in this box stays in this box. Then it need not check the whole page after every small change.', hi: '`contain` se browser ko waada: is box ki baat isi box mein. Phir har chhote badlav par poora page nahi dekhna padta.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { contain: layout; }
.two { contain: paint; }
.three { contain: content; }
.four { contain: style; }
.five { contain: size; height: 260px; }
.six { contain: strict; height: 270px; }
.seven { contain: inline-size; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .card { width: 240px; background: #fff7ec; color: #4a2508; }
  .card img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .card :is(h3, p) { margin: 14px 18px; }
}
</style>
<main class="show">
<section>
  <code>contain: layout</code>
  <article class="card one">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <h3>Morning cup</h3>
    <p>₹350</p>
  </article>
</section>
<section>
  <code>contain: paint</code>
  <article class="card two">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <h3>Morning cup</h3>
    <p>₹350</p>
  </article>
</section>
<section>
  <code>contain: content</code>
  <article class="card three">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <h3>Morning cup</h3>
    <p>₹350</p>
  </article>
</section>
<section>
  <code>contain: style</code>
  <article class="card four">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <h3>Morning cup</h3>
    <p>₹350</p>
  </article>
</section>
<section>
  <code>contain: size; height: 260px</code>
  <article class="card five">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <h3>Morning cup</h3>
    <p>₹350</p>
  </article>
</section>
<section>
  <code>contain: strict; height: 270px</code>
  <article class="card six">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <h3>Morning cup</h3>
    <p>₹350</p>
  </article>
</section>
<section>
  <code>contain: inline-size</code>
  <article class="card seven">
    <img src="photos/cup.jpg" alt="Cup of tea">
    <h3>Morning cup</h3>
    <p>₹350</p>
  </article>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`contain: layout\` | nothing inside can push things outside |
| \`contain: paint\` | nothing is painted outside of the edge |
| \`contain: content\` | layout, paint and style together: the usual choice |
| \`contain: style\` | counters inside do not reach the outside |
| \`contain: size; height: 260px\` | the size does not ask the children: you give the height of 260 pixels |
| \`contain: strict; height: 270px\` | everything at once: size, layout, paint, style; height 270 pixels |
| \`contain: inline-size\` | only the width does not ask the children |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`contain: layout\` | andar ka kuch bahar ko dhakka nahi deta |
| \`contain: paint\` | kinare ke bahar kuch paint nahi hota |
| \`contain: content\` | layout, paint aur style saath: aam chunaav |
| \`contain: style\` | andar ki counters bahar nahi jaati |
| \`contain: size; height: 260px\` | size bachchon se nahi poochhta: 260 pixel height tum do |
| \`contain: strict; height: 270px\` | sab ek saath: size, layout, paint, style; height 270 pixel |
| \`contain: inline-size\` | sirf chaudai bachchon se nahi poochhti |` },
    { quiz: [{ q: { en: 'What does `contain: paint` do?', hi: '`contain: paint` kya karta hai?' }, options: [{ en: 'Counters inside do not reach the outside', hi: 'Andar ki counters bahar nahi jaati' }, { en: 'The size does not ask the children: you give the height of 260 pixels', hi: 'Size bachchon se nahi poochhta: 260 pixel height tum do' }, { en: 'Nothing is painted outside of the edge', hi: 'Kinare ke bahar kuch paint nahi hota' }, { en: 'Layout, paint and style together: the usual choice', hi: 'Layout, paint aur style saath: aam chunaav' }], answer: 2, why: { en: '`contain: paint`: nothing is painted outside of the edge.', hi: '`contain: paint`: kinare ke bahar kuch paint nahi hota.' } }, { q: { en: 'Which line do you need for this: layout, paint and style together: the usual choice?', hi: 'Iske liye kaunsi line: layout, paint aur style saath: aam chunaav?' }, options: ['contain: size; height: 260px', 'contain: strict; height: 270px', 'contain: content', 'contain: style'], answer: 2, why: { en: '`contain: content` is the one. Layout, paint and style together: the usual choice.', hi: '`contain: content` sahi hai. Layout, paint aur style saath: aam chunaav.' } }] },
    { exercise: { task: { en: '**The card of the room** (`.room`): nothing inside can push things outside. You need `contain`.', hi: '**Kamre ka card** (`.room`): andar ka kuch bahar ko dhakka nahi deta. Isme `contain` lagega.' }, html: `<style data-cs>
@layer base {
  .room { width: 250px; background: #e9f3f8; color: #0b3c4d; }
  .room img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .room :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="room">
  <img src="photos/room.jpg" alt="Hotel room">
  <h3>Room with sea</h3>
  <p>₹4,200 a night</p>
</article>`, starter: '', test: 'return sheet(".room {\\n  contain: layout;\\n}");', solution: `.room {
  contain: layout;
}` } },
    { exercise: { task: { en: '**The card of the trip** (`.trip`): nothing is painted outside of the edge. You need `contain`.', hi: '**Trip ka card** (`.trip`): kinare ke bahar kuch paint nahi hota. Isme `contain` lagega.' }, html: `<style data-cs>
@layer base {
  .trip { width: 250px; background: #1c2733; color: #eaf1f7; }
  .trip img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .trip :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="trip">
  <img src="photos/peaks.jpg" alt="Snowy mountains">
  <h3>Two passes</h3>
  <p>Seven days</p>
</article>`, starter: '', test: 'return sheet(".trip {\\n  contain: paint;\\n}");', solution: `.trip {
  contain: paint;
}` } },
    { exercise: { task: { en: '**The card of the course** (`.lesson`): layout, paint and style together: the usual choice. You need `contain`.', hi: '**Course ka card** (`.lesson`): layout, paint aur style saath: aam chunaav. Isme `contain` lagega.' }, html: `<style data-cs>
@layer base {
  .lesson { width: 240px; background: #f1ecfd; color: #2f1b5c; }
  .lesson img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .lesson :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="lesson">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <h3>First song</h3>
  <p>Free on Friday</p>
</article>`, starter: '', test: 'return sheet(".lesson {\\n  contain: content;\\n}");', solution: `.lesson {
  contain: content;
}` } },
    { exercise: { task: { en: '**The product card** (`.card`): counters inside do not reach the outside. You need `contain`.', hi: '**Product card** (`.card`): andar ki counters bahar nahi jaati. Isme `contain` lagega.' }, html: `<style data-cs>
@layer base {
  .card { width: 240px; background: #fff7ec; color: #4a2508; }
  .card img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .card :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="card">
  <img src="photos/cup.jpg" alt="Cup of tea">
  <h3>Morning cup</h3>
  <p>₹350</p>
</article>`, starter: '', test: 'return sheet(".card {\\n  contain: style;\\n}");', solution: `.card {
  contain: style;
}` } },
    { exercise: { task: { en: '**The card of the room** (`.room`): the size does not ask the children: you give the height of 260 pixels.', hi: '**Kamre ka card** (`.room`): size bachchon se nahi poochhta: 260 pixel height tum do.' }, html: `<style data-cs>
@layer base {
  .room { width: 250px; background: #e9f3f8; color: #0b3c4d; }
  .room img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .room :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="room">
  <img src="photos/room.jpg" alt="Hotel room">
  <h3>Room with sea</h3>
  <p>₹4,200 a night</p>
</article>`, starter: '', test: 'return sheet(".room {\\n  contain: size;\\n  height: 260px;\\n}");', solution: `.room {
  contain: size;
  height: 260px;
}`, hint: { en: 'You need `contain`, `height`.', hi: 'Isme `contain`, `height` lagega.' } } },
    { exercise: { task: { en: '**The card of the trip** (`.trip`): everything at once: size, layout, paint, style; height 270 pixels.', hi: '**Trip ka card** (`.trip`): sab ek saath: size, layout, paint, style; height 270 pixel.' }, html: `<style data-cs>
@layer base {
  .trip { width: 250px; background: #1c2733; color: #eaf1f7; }
  .trip img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .trip :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="trip">
  <img src="photos/peaks.jpg" alt="Snowy mountains">
  <h3>Two passes</h3>
  <p>Seven days</p>
</article>`, starter: '', test: 'return sheet(".trip {\\n  contain: strict;\\n  height: 270px;\\n}");', solution: `.trip {
  contain: strict;
  height: 270px;
}`, hint: { en: 'You need `contain`, `height`.', hi: 'Isme `contain`, `height` lagega.' } } },
    { exercise: { task: { en: '**The card of the course** (`.lesson`): only the width does not ask the children.', hi: '**Course ka card** (`.lesson`): sirf chaudai bachchon se nahi poochhti.' }, html: `<style data-cs>
@layer base {
  .lesson { width: 240px; background: #f1ecfd; color: #2f1b5c; }
  .lesson img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .lesson :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="lesson">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <h3>First song</h3>
  <p>Free on Friday</p>
</article>`, starter: '', test: 'return sheet(".lesson {\\n  contain: inline-size;\\n}");', solution: `.lesson {
  contain: inline-size;
}`, hint: { en: 'You need `contain`.', hi: 'Isme `contain` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The product card** (`.card`): everything at once: size, layout, paint, style; height 270 pixels.', hi: '**Khaali jagah bharo.** **Product card** (`.card`): sab ek saath: size, layout, paint, style; height 270 pixel.' }, html: `<style data-cs>
@layer base {
  .card { width: 240px; background: #fff7ec; color: #4a2508; }
  .card img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .card :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="card">
  <img src="photos/cup.jpg" alt="Cup of tea">
  <h3>Morning cup</h3>
  <p>₹350</p>
</article>`, starter: `.card {
  contain: strict;
  height: ___;
}`, test: 'return sheet(".card {\\n  contain: strict;\\n  height: 270px;\\n}");', solution: `.card {
  contain: strict;
  height: 270px;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The card of the trip** (`.trip`): the size does not ask the children: you give the height of 260 pixels.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Trip ka card** (`.trip`): size bachchon se nahi poochhta: 260 pixel height tum do.' }, html: `<style data-cs>
@layer base {
  .trip { width: 250px; background: #1c2733; color: #eaf1f7; }
  .trip img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .trip :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="trip">
  <img src="photos/peaks.jpg" alt="Snowy mountains">
  <h3>Two passes</h3>
  <p>Seven days</p>
</article>`, starter: `.trip {
  contain: size;
  height 260px;
}`, test: 'return sheet(".trip {\\n  contain: size;\\n  height: 260px;\\n}");', solution: `.trip {
  contain: size;
  height: 260px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The card of the course (\`.lesson\`): counters inside do not reach the outside
- The product card (\`.card\`): the size does not ask the children: you give the height of 260 pixels`, hi: `**Do ek saath.**

- Course ka card (\`.lesson\`): andar ki counters bahar nahi jaati
- Product card (\`.card\`): size bachchon se nahi poochhta: 260 pixel height tum do` }, html: `<style data-cs>
@layer base {
  .lesson { width: 240px; background: #f1ecfd; color: #2f1b5c; }
  .lesson img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .lesson :is(h3, p) { margin: 14px 18px; }
  .card { width: 240px; background: #fff7ec; color: #4a2508; }
  .card img { display: block; width: 100%; height: 150px; object-fit: cover; }
  .card :is(h3, p) { margin: 14px 18px; }
}
</style>
<article class="lesson">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <h3>First song</h3>
  <p>Free on Friday</p>
</article>
<article class="card">
  <img src="photos/cup.jpg" alt="Cup of tea">
  <h3>Morning cup</h3>
  <p>₹350</p>
</article>`, starter: '', test: 'return sheet(".lesson {\\n  contain: style;\\n}\\n.card {\\n  contain: size;\\n  height: 260px;\\n}");', solution: `.lesson {
  contain: style;
}
.card {
  contain: size;
  height: 260px;
}` } },
  ],
};
