export default {
  id: 'final-1',
  title: { en: 'Test 1: words, colours, boxes', hi: 'Test 1: shabd, rang, box' },
  blocks: [
    { en: 'No help here. Thirty minutes. If you solve seven of ten, go on; otherwise repeat the chapters 1 to 9.', hi: 'Yahan madad nahi. Tees minute. Das mein se saat ho jaayen to aage; warna chapter 1 se 9 dohrao.' },
    { quiz: [{ q: { en: 'Which rule wins for `<p id="a" class="b">`?', hi: '`<p id="a" class="b">` par kaunsa rule jeetega?' }, options: ['`p.b { color: red; }`', '`#a { color: blue; }`', '`body p.b { color: green; }`'], answer: 1, why: { en: 'An id weighs more than any number of classes and tags.', hi: 'Ek id kitni bhi class aur tag se bhaari.' } }, { q: { en: 'What does `padding: 10px 20px 30px` give on the left?', hi: '`padding: 10px 20px 30px` left mein kitna deta hai?' }, options: ['10', '20', '30'], answer: 1, why: { en: 'Top 10, left and right 20, bottom 30.', hi: 'Upar 10, left-right 20, neeche 30.' } }, { q: { en: 'Which value is inherited by children?', hi: 'Kaunsi value bachche lete hain?' }, options: ['`color`', '`border`', '`padding`'], answer: 0, why: { en: 'Letters are inherited, boxes are not.', hi: 'Akshar wali cheezein inherit hoti hain, box wali nahi.' } }, { q: { en: '`hsl(0 100% 50%)` is …', hi: '`hsl(0 100% 50%)` hai …' }, options: [{ en: 'red', hi: 'laal' }, { en: 'green', hi: 'hara' }, { en: 'white', hi: 'safed' }], answer: 0, why: { en: 'Hue 0 is red, full saturation, half lightness.', hi: 'Hue 0 laal, poori saturation, aadhi lightness.' } }] },
    { exercise: { task: { en: '`.post`: at most `420px`, in the middle of the page, `28px` air inside, ground `#f3efe6`, corners `18px`, shadow `0 10px 30px rgb(0 0 0 / 12%)`.', hi: '`.post`: zyada se zyada `420px`, page ke beech, andar `28px` hawa, zameen `#f3efe6`, kone `18px`, shadow `0 10px 30px rgb(0 0 0 / 12%)`.' }, html: `<style data-cs>
@layer base {
  .post { font: 16px/1.5 system-ui; }
}
</style>
<article class="post"><h2>Night of the paper boats</h2><p class="lead">Bring a sheet of paper.</p><p>We fold them together, and at nine they go into the water.</p><a href="#more">How to fold</a></article>`, starter: '', test: 'return sheet(".post {\\n  max-width: 420px;\\n  margin: 0 auto;\\n  padding: 28px;\\n  background: #f3efe6;\\n  border-radius: 18px;\\n  box-shadow: 0 10px 30px rgb(0 0 0 / 12%);\\n}");', solution: `.post {
  max-width: 420px;
  margin: 0 auto;
  padding: 28px;
  background: #f3efe6;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgb(0 0 0 / 12%);
}` } },
    { exercise: { task: { en: 'The title: no margin, `32px`, line height `1.1`, `#7a3b12`, in Georgia.', hi: 'Title: bina margin, `32px`, line height `1.1`, `#7a3b12`, Georgia.' }, html: `<style data-cs>
@layer base {
  .post { font: 16px/1.5 system-ui; }
}
</style>
<article class="post"><h2>Night of the paper boats</h2><p class="lead">Bring a sheet of paper.</p><p>We fold them together, and at nine they go into the water.</p><a href="#more">How to fold</a></article>`, starter: '', test: 'return sheet(".post h2 {\\n  margin: 0;\\n  font-size: 32px;\\n  line-height: 1.1;\\n  color: #7a3b12;\\n  font-family: Georgia, serif;\\n}");', solution: `.post h2 {
  margin: 0;
  font-size: 32px;
  line-height: 1.1;
  color: #7a3b12;
  font-family: Georgia, serif;
}` } },
    { exercise: { task: { en: 'Only the first paragraph after the title (without using its class) is `20px` and italic.', hi: 'Title ke baad ka sirf pehla paragraph (class use kiye bina) `20px`, tirchha.' }, html: `<style data-cs>
@layer base {
  .post { font: 16px/1.5 system-ui; }
}
</style>
<article class="post"><h2>Night of the paper boats</h2><p class="lead">Bring a sheet of paper.</p><p>We fold them together, and at nine they go into the water.</p><a href="#more">How to fold</a></article>`, starter: '', test: 'return sheet("h2 + p {\\n  font-size: 20px;\\n  font-style: italic;\\n}") && ck(["loose",["!src:/\\\\.lead/","Without the class .lead","Class .lead ke bina"]]);', solution: `h2 + p {
  font-size: 20px;
  font-style: italic;
}` } },
    { exercise: { task: { en: 'The link looks like a button: padding `12px 22px` that also counts (`inline-block`), `#7a3b12`, letters `white`, no underline; with the keyboard a ring `3px solid black`.', hi: 'Link button jaisa: padding `12px 22px` jo gine bhi (`inline-block`), `#7a3b12`, akshar `white`, underline nahi; keyboard se ring `3px solid black`.' }, html: `<style data-cs>
@layer base {
  .post { font: 16px/1.5 system-ui; }
}
</style>
<article class="post"><h2>Night of the paper boats</h2><p class="lead">Bring a sheet of paper.</p><p>We fold them together, and at nine they go into the water.</p><a href="#more">How to fold</a></article>`, starter: '', test: 'return sheet(".post a {\\n  display: inline-block;\\n  padding: 12px 22px;\\n  background: #7a3b12;\\n  color: white;\\n  text-decoration: none;\\n}\\n.post a:focus-visible {\\n  outline: 3px solid black;\\n}");', solution: `.post a {
  display: inline-block;
  padding: 12px 22px;
  background: #7a3b12;
  color: white;
  text-decoration: none;
}
.post a:focus-visible {
  outline: 3px solid black;
}` } },
    { exercise: { task: { en: 'The ground of the `body` is a gradient from `#fdf6e9` at the top to `#e9d8bd` at the bottom, at least as high as the screen (`100vh`).', hi: '`body` ki zameen upar `#fdf6e9` se neeche `#e9d8bd` ka gradient, kam se kam screen jitna (`100vh`).' }, html: `<style data-cs>
@layer base {
  .post { font: 16px/1.5 system-ui; }
}
</style>
<article class="post"><h2>Night of the paper boats</h2><p class="lead">Bring a sheet of paper.</p><p>We fold them together, and at nine they go into the water.</p><a href="#more">How to fold</a></article>`, starter: '', test: 'return sheet("body {\\n  min-height: 100vh;\\n  background: linear-gradient(#fdf6e9, #e9d8bd);\\n}");', solution: `body {
  min-height: 100vh;
  background: linear-gradient(#fdf6e9, #e9d8bd);
}` } },
    { exercise: { task: { en: 'All colours of `.post` come from two variables: `--ink: #3b2412` for the letters, `--paper: #fffaf0` for the ground.', hi: '`.post` ke rang do variables se: `--ink: #3b2412` akshar, `--paper: #fffaf0` zameen.' }, html: `<style data-cs>
@layer base {
  .post { font: 16px/1.5 system-ui; }
}
</style>
<article class="post"><h2>Night of the paper boats</h2><p class="lead">Bring a sheet of paper.</p><p>We fold them together, and at nine they go into the water.</p><a href="#more">How to fold</a></article>`, starter: '', test: 'return sheet(".post {\\n  --ink: #3b2412;\\n  --paper: #fffaf0;\\n  color: var(--ink);\\n  background: var(--paper);\\n}") && ck(["loose",["src:/var\\\\(\\\\s*--ink\\\\s*\\\\)/","Use var(--ink)","var(--ink) use karo"],["src:/var\\\\(\\\\s*--paper\\\\s*\\\\)/","Use var(--paper)","var(--paper) use karo"]]);', solution: `.post {
  --ink: #3b2412;
  --paper: #fffaf0;
  color: var(--ink);
  background: var(--paper);
}` } },
  ],
};
