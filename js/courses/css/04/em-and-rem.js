export default {
  id: 'em-and-rem',
  title: { en: 'Sizes that follow the letters: em and rem', hi: 'Aksharon ke saath chalne wale size: em aur rem' },
  blocks: [
    { en: '`1em` is the letter size of the element itself. `1rem` is the letter size of the whole page (`<html>`), normally 16 pixels. If a visitor sets larger letters in the browser, everything in `rem` and `em` grows along, everything in `px` does not. So: letters in `rem`, air around letters in `em` or `rem`, thin lines in `px`.', hi: '`1em` element ke apne akshar ka size. `1rem` poore page (`<html>`) ke akshar ka size, normally 16 pixel. Visitor browser mein bade akshar kare to `rem` aur `em` wala sab badhta hai, `px` wala nahi. Isliye: akshar `rem` mein, aksharon ke aas-paas hawa `em` ya `rem` mein, patli lines `px` mein.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { font-size: 1.5rem; }
.two { padding: 1em 2em; }
.three { padding: 1rem 2rem; }
.four { border-radius: 0.5em; }
.five { letter-spacing: 0.05em; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .buy { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<main class="show">
<section>
  <code>font-size: 1.5rem</code>
  <button class="buy one">Buy now</button>
</section>
<section>
  <code>padding: 1em 2em</code>
  <button class="buy two">Buy now</button>
</section>
<section>
  <code>padding: 1rem 2rem</code>
  <button class="buy three">Buy now</button>
</section>
<section>
  <code>border-radius: 0.5em</code>
  <button class="buy four">Buy now</button>
</section>
<section>
  <code>letter-spacing: 0.05em</code>
  <button class="buy five">Buy now</button>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`font-size: 1.5rem\` | the letters are one and a half times as big as those of the page |
| \`padding: 1em 2em\` | the air grows with the letters of the button: one letter size above and below, two at the sides |
| \`padding: 1rem 2rem\` | the air follows the letters of the **page**: once above and below, twice at the sides |
| \`border-radius: 0.5em\` | the corners are round by half a letter size of the button |
| \`letter-spacing: 0.05em\` | between the letters is a twentieth of their own size |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`font-size: 1.5rem\` | akshar page ke akshar se dedh guna |
| \`padding: 1em 2em\` | hawa button ke akshar ke saath: upar-neeche ek akshar, side mein do |
| \`padding: 1rem 2rem\` | hawa **page** ke akshar ke saath: upar-neeche ek, side mein do |
| \`border-radius: 0.5em\` | kone button ke aadhe akshar jitne gol |
| \`letter-spacing: 0.05em\` | aksharon ke beech unke size ka beeswan hissa |` },
    { quiz: [{ q: { en: 'What does `padding: 1rem 2rem` do?', hi: '`padding: 1rem 2rem` kya karta hai?' }, options: [{ en: 'Between the letters is a twentieth of their own size', hi: 'Aksharon ke beech unke size ka beeswan hissa' }, { en: 'The air grows with the letters of the button: one letter size above and below, two at the sides', hi: 'Hawa button ke akshar ke saath: upar-neeche ek akshar, side mein do' }, { en: 'The corners are round by half a letter size of the button', hi: 'Kone button ke aadhe akshar jitne gol' }, { en: 'The air follows the letters of the page: once above and below, twice at the sides', hi: 'Hawa page ke akshar ke saath: upar-neeche ek, side mein do' }], answer: 3, why: { en: '`padding: 1rem 2rem`: the air follows the letters of the **page**: once above and below, twice at the sides.', hi: '`padding: 1rem 2rem`: hawa **page** ke akshar ke saath: upar-neeche ek, side mein do.' } }, { q: { en: 'Which line do you need for this: between the letters is a twentieth of their own size?', hi: 'Iske liye kaunsi line: aksharon ke beech unke size ka beeswan hissa?' }, options: ['padding: 1em 2em', 'border-radius: 0.5em', 'font-size: 1.5rem', 'letter-spacing: 0.05em'], answer: 3, why: { en: '`letter-spacing: 0.05em` is the one. Between the letters is a twentieth of their own size.', hi: '`letter-spacing: 0.05em` sahi hai. Aksharon ke beech unke size ka beeswan hissa.' } }] },
    { exercise: { task: { en: '**The join button** (`.join`): the letters are one and a half times as big as those of the page. You need `font-size`.', hi: '**Join button** (`.join`): akshar page ke akshar se dedh guna. Isme `font-size` lagega.' }, html: `<style data-cs>
@layer base {
  .join { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 99px; background: #c02358; color: white; }
}
</style>
<button class="join">Join us</button>`, starter: '', test: 'return sheet(".join {\\n  font-size: 1.5rem;\\n}");', solution: `.join {
  font-size: 1.5rem;
}` } },
    { exercise: { task: { en: '**The send button** (`.send`): the air grows with the letters of the button: one letter size above and below, two at the sides. You need `padding`.', hi: '**Send button** (`.send`): hawa button ke akshar ke saath: upar-neeche ek akshar, side mein do. Isme `padding` lagega.' }, html: `<style data-cs>
@layer base {
  .send { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 6px; background: #14764c; color: white; }
}
</style>
<button class="send">Send it</button>`, starter: '', test: 'return sheet(".send {\\n  padding: 1em 2em;\\n}");', solution: `.send {
  padding: 1em 2em;
}` } },
    { exercise: { task: { en: '**The booking button** (`.book`): the air follows the letters of the **page**: once above and below, twice at the sides. You need `padding`.', hi: '**Booking button** (`.book`): hawa **page** ke akshar ke saath: upar-neeche ek, side mein do. Isme `padding` lagega.' }, html: `<style data-cs>
@layer base {
  .book { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 16px; background: #6638d6; color: white; }
}
</style>
<button class="book">Book a seat</button>`, starter: '', test: 'return sheet(".book {\\n  padding: 1rem 2rem;\\n}");', solution: `.book {
  padding: 1rem 2rem;
}` } },
    { exercise: { task: { en: '**The play button** (`.play`): the corners are round by half a letter size of the button.', hi: '**Play button** (`.play`): kone button ke aadhe akshar jitne gol.' }, html: `<style data-cs>
@layer base {
  .play { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 99px; background: #101828; color: #ffd76a; }
}
</style>
<button class="play">Play</button>`, starter: '', test: 'return sheet(".play {\\n  border-radius: 0.5em;\\n}");', solution: `.play {
  border-radius: 0.5em;
}`, hint: { en: 'You need `border-radius`.', hi: 'Isme `border-radius` lagega.' } } },
    { exercise: { task: { en: '**The help button** (`.help`): between the letters is a twentieth of their own size.', hi: '**Help button** (`.help`): aksharon ke beech unke size ka beeswan hissa.' }, html: `<style data-cs>
@layer base {
  .help { font: 700 17px system-ui; padding: 14px 26px; border: 2px solid #a8480f; border-radius: 12px; background: white; color: #a8480f; }
}
</style>
<button class="help">Get help</button>`, starter: '', test: 'return sheet(".help {\\n  letter-spacing: 0.05em;\\n}");', solution: `.help {
  letter-spacing: 0.05em;
}`, hint: { en: 'You need `letter-spacing`.', hi: 'Isme `letter-spacing` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The buy button** (`.buy`): the air grows with the letters of the button: one letter size above and below, two at the sides.', hi: '**Khaali jagah bharo.** **Buy button** (`.buy`): hawa button ke akshar ke saath: upar-neeche ek akshar, side mein do.' }, html: `<style data-cs>
@layer base {
  .buy { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<button class="buy">Buy now</button>`, starter: `.buy {
  ___: 1em 2em;
}`, test: 'return sheet(".buy {\\n  padding: 1em 2em;\\n}");', solution: `.buy {
  padding: 1em 2em;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The join button** (`.join`): the air grows with the letters of the button: one letter size above and below, two at the sides.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Join button** (`.join`): hawa button ke akshar ke saath: upar-neeche ek akshar, side mein do.' }, html: `<style data-cs>
@layer base {
  .join { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 99px; background: #c02358; color: white; }
}
</style>
<button class="join">Join us</button>`, starter: `join {
  padding: 1em 2em;
}`, test: 'return sheet(".join {\\n  padding: 1em 2em;\\n}");', solution: `.join {
  padding: 1em 2em;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The send button (\`.send\`): the air grows with the letters of the button: one letter size above and below, two at the sides
- The booking button (\`.book\`): the letters are one and a half times as big as those of the page`, hi: `**Do ek saath.**

- Send button (\`.send\`): hawa button ke akshar ke saath: upar-neeche ek akshar, side mein do
- Booking button (\`.book\`): akshar page ke akshar se dedh guna` }, html: `<style data-cs>
@layer base {
  .send { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 6px; background: #14764c; color: white; }
  .book { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 16px; background: #6638d6; color: white; }
}
</style>
<button class="send">Send it</button>
<button class="book">Book a seat</button>`, starter: '', test: 'return sheet(".send {\\n  padding: 1em 2em;\\n}\\n.book {\\n  font-size: 1.5rem;\\n}");', solution: `.send {
  padding: 1em 2em;
}
.book {
  font-size: 1.5rem;
}` } },
    { warn: { en: '`em` adds up in nested elements: `li { font-size: 0.8em }` makes the inner list 0.8 of 0.8 of 0.8. With `rem` that cannot happen.', hi: '`em` andar-andar guna hota jaata hai: `li { font-size: 0.8em }` se andar ki list 0.8 ka 0.8 ka 0.8. `rem` mein ye nahi hota.' } },
    { exercise: { task: { en: 'All entries, on every level, should be `1.2rem` big.', hi: 'Har level ki saari entries `1.2rem`.' }, html: '<ul><li>One<ul><li>Two<ul><li>Three</li></ul></li></ul></li></ul>', starter: '', test: 'return sheet("li {\\n  font-size: 1.2rem;\\n}");', solution: `li {
  font-size: 1.2rem;
}` } },
    { quiz: [{ q: { en: 'The page has 16 pixels, a box has `font-size: 20px; padding: 2em`. How big is the padding?', hi: 'Page 16 pixel, box par `font-size: 20px; padding: 2em`. Padding kitni?' }, options: [{ en: '32 pixels', hi: '32 pixel' }, { en: '40 pixels', hi: '40 pixel' }, { en: '2 pixels', hi: '2 pixel' }], answer: 1, why: { en: '`em` looks at the box itself: 2 × 20.', hi: '`em` box ko hi dekhta hai: 2 × 20.' } }] },
  ],
};
