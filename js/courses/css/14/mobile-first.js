export default {
  id: 'mobile-first',
  title: { en: 'Phone first', hi: 'Pehle phone' },
  blocks: [
    { en: `More than half of all people see your page on a phone. So write it for the phone first: one column, large letters, big buttons. That needs almost no CSS. Then add rules for larger screens with \`@media (min-width: …)\`: "if there are at least 700 pixels, then also …".

Without this line in the HTML head the phone pretends to be a computer and shows everything tiny: \`<meta name="viewport" content="width=device-width, initial-scale=1">\`.`, hi: `Aadhe se zyada log tumhara page phone par dekhte hain. Isliye pehle phone ke liye likho: ek column, bade akshar, bade button. Iske liye CSS lagbhag nahi chahiye. Phir badi screen ke rules \`@media (min-width: …)\` se: "agar kam se kam 700 pixel hain to ye bhi …".

HTML head mein ye line na ho to phone khud ko computer samajhta hai aur sab chhota dikhata hai: \`<meta name="viewport" content="width=device-width, initial-scale=1">\`.` },
    { title: { en: 'One column, then two, then three', hi: 'Ek column, phir do, phir teen' }, code: `.page { display: grid; gap: 12px; }

@media (min-width: 600px) {
  .page { grid-template-columns: 1fr 1fr; }
}

@media (min-width: 900px) {
  .page { grid-template-columns: repeat(3, 1fr); }
}`, html: `<style data-cs>
@layer base {
  .photo img { width: 100%; display: block; } section { background: #e3f2f7; } .text, .more { padding: 16px; }
}
</style>
<main class="page"><section class="text"><h1>Tide School</h1><p>First everybody swims.</p></section><section class="photo"><img src="photos/sea.jpg" alt="Sea"></section><section class="more"><h2>Boats</h2><p>You hold the rope yourself.</p></section></main>` },
    { how: { en: `1. The first rule holds for everybody.
2. From 600 pixels there are two columns, from 900 three.
3. Open the preview in full size (the button at its corner) and make the window narrow and wide.`, hi: `1. Pehla rule sabke liye.
2. 600 pixel se do column, 900 se teen.
3. Preview poora kholo (kone ka button) aur window patli-chaudi karo.` } },
    { exercise: { task: { en: 'From `700px` on, `.page` has the columns `2fr 1fr`; before that it is only a grid.', hi: '`700px` se `.page` ke column `2fr 1fr`; usse pehle sirf grid.' }, html: `<style data-cs>
@layer base {
  .photo img { width: 100%; display: block; } section { background: #e3f2f7; } .text, .more { padding: 16px; }
}
</style>
<main class="page"><section class="text"><h1>Tide School</h1><p>First everybody swims.</p></section><section class="photo"><img src="photos/sea.jpg" alt="Sea"></section><section class="more"><h2>Boats</h2><p>You hold the rope yourself.</p></section></main>`, starter: '', test: 'return sheet(".page {\\n  display: grid;\\n}\\n@media (min-width: 700px) {\\n  .page {\\n    grid-template-columns: 2fr 1fr;\\n  }\\n}");', solution: `.page {
  display: grid;
}
@media (min-width: 700px) {
  .page {
    grid-template-columns: 2fr 1fr;
  }
}` } },
    { exercise: { task: { en: 'The `h1` is `28px`, from `600px` on `44px`, from `1000px` on `64px`.', hi: '`h1` `28px`, `600px` se `44px`, `1000px` se `64px`.' }, html: `<style data-cs>
@layer base {
  .photo img { width: 100%; display: block; } section { background: #e3f2f7; } .text, .more { padding: 16px; }
}
</style>
<main class="page"><section class="text"><h1>Tide School</h1><p>First everybody swims.</p></section><section class="photo"><img src="photos/sea.jpg" alt="Sea"></section><section class="more"><h2>Boats</h2><p>You hold the rope yourself.</p></section></main>`, starter: '', test: 'return sheet("h1 {\\n  font-size: 28px;\\n}\\n@media (min-width: 600px) {\\n  h1 {\\n    font-size: 44px;\\n  }\\n}\\n@media (min-width: 1000px) {\\n  h1 {\\n    font-size: 64px;\\n  }\\n}");', solution: `h1 {
  font-size: 28px;
}
@media (min-width: 600px) {
  h1 {
    font-size: 44px;
  }
}
@media (min-width: 1000px) {
  h1 {
    font-size: 64px;
  }
}` } },
    { exercise: { task: { en: 'Only on **narrow** screens, up to `599px`: `.more` is not there.', hi: 'Sirf **patli** screen par, `599px` tak: `.more` nahi.' }, html: `<style data-cs>
@layer base {
  .photo img { width: 100%; display: block; } section { background: #e3f2f7; } .text, .more { padding: 16px; }
}
</style>
<main class="page"><section class="text"><h1>Tide School</h1><p>First everybody swims.</p></section><section class="photo"><img src="photos/sea.jpg" alt="Sea"></section><section class="more"><h2>Boats</h2><p>You hold the rope yourself.</p></section></main>`, starter: '', test: 'return sheet("@media (max-width: 599px) {\\n  .more {\\n    display: none;\\n  }\\n}");', solution: `@media (max-width: 599px) {
  .more {
    display: none;
  }
}` } },
    { quiz: [{ q: { en: 'You write for the phone first. Which question do you need for larger screens?', hi: 'Pehle phone ke liye likhte ho. Badi screen ke liye kaunsa sawaal?' }, options: ['`min-width`', '`max-width`', '`width`'], answer: 0, why: { en: '"At least 700 pixels" adds rules for everything larger.', hi: '"Kam se kam 700 pixel" usse badi har screen ke rules jodta hai.' } }] },
    { tip: { en: 'Do not think in devices ("iPhone", "iPad"), there are thousands. Make the window slowly wider, and where it begins to look bad, there you set the next `min-width`.', hi: 'Device mat socho ("iPhone", "iPad"), hazaaron hain. Window dheere chaudi karo, jahan kharab lage wahin agla `min-width`.' } },
  ],
};
