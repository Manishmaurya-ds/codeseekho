export default {
  id: 'a11y-basics',
  title: { en: 'Pages for everybody: accessibility', hi: 'Sabke liye pages: accessibility' },
  blocks: [
    { en: `Many people can't use a mouse, can't see the screen or can't hear. Others only have the sun on their phone, or one free hand. An **accessible** page works for all of them. In many countries it is also required by law.

You already know most of the tools. The short list:

1. \`lang\` on \`<html>\`, a good \`<title>\`.
2. Real headings in the right order.
3. Real elements: \`<button>\` for actions, \`<a>\` for links, never a clickable \`<div>\`.
4. \`alt\` for pictures, subtitles for videos.
5. A \`<label>\` for every field.
6. Strong contrast between text and background.
7. Everything reachable with the Tab key, with a visible focus.
8. Never use only colour to say something: "the red fields are wrong".`, hi: `Bahut log mouse nahi chala sakte, screen nahi dekh sakte ya sun nahi sakte. Kisi ke phone par dhoop hai, kisi ka ek hi haath khaali. **Accessible** page sabke liye chalta hai. Kai deshon mein ye kanoon bhi hai.

Zyadatar auzaar tum jaante ho. Chhoti list:

1. \`<html>\` par \`lang\`, achha \`<title>\`.
2. Asli headings sahi order mein.
3. Asli elements: kaam ke liye \`<button>\`, link ke liye \`<a>\`, clickable \`<div>\` kabhi nahi.
4. Pictures ke liye \`alt\`, videos ke liye subtitles.
5. Har field ka \`<label>\`.
6. Text aur background mein tez contrast.
7. Tab key se sab tak pahunch, dikhne wala focus.
8. Sirf rang se kuch mat batao: "laal fields galat hain".` },
    { title: { en: 'The same button, wrong and right', hi: 'Wahi button, galat aur sahi' }, code: `<div onclick="alert('Paid')" style="background: silver; padding: 10px; width: 80px">Pay</div>
<p></p>
<button onclick="alert('Paid')">Pay</button>` },
    { how: { en: `1. The \`div\` looks like a button. But the Tab key jumps over it, Enter does nothing, and a screen reader says only "Pay".
2. The \`button\` can do all of that without any extra work. A screen reader says "Pay, button".`, hi: `1. \`div\` button jaisa dikhta hai. Par Tab key use chhod deti hai, Enter kuch nahi karta, screen reader sirf "Pay" bolta hai.
2. \`button\` ye sab bina mehnat karta hai. Screen reader "Pay, button" bolta hai.` } },
    { title: { en: 'Contrast: can you read it?', hi: 'Contrast: padh sakte ho?' }, code: `<style> p { padding: 14px; margin: 6px 0; font-size: 18px; } </style>
<p style="background: white; color: #c9c9c9">1.7 : 1 is much too weak</p>
<p style="background: white; color: #767676">4.5 : 1 is just enough</p>
<p style="background: white; color: #1c1917">17 : 1 is excellent</p>
<p style="background: #ffc14d; color: white">1.6 : 1, white on yellow never works</p>
<p style="background: #ffc14d; color: #1c1917">11 : 1, dark on yellow does</p>` },
    { how: { en: 'The rule: normal text needs a contrast of at least 4.5 : 1, big text 3 : 1. The developer tools show the number when you click on a colour.', hi: 'Niyam: normal text ko kam se kam 4.5 : 1 contrast, bade text ko 3 : 1. Developer tools rang par click karne par number dikhate hain.' } },
    { title: { en: 'A skip link', hi: 'Skip link' }, code: `<style>
  .skip { position: absolute; left: 10px; top: -60px; background: black; color: white; padding: 12px; }
  .skip:focus { top: 10px; }
</style>
<a class="skip" href="#content">Skip to the content</a>
<nav><a href="#1">Home</a> <a href="#2">News</a> <a href="#3">Sport</a> <a href="#4">Films</a></nav>
<main id="content" tabindex="-1"><h1>News of today</h1><p>Rain in the south.</p></main>` },
    { how: { en: `1. The link stands above the page and is invisible.
2. Press Tab: it slides in. Enter jumps over the menu directly to the content.
3. \`tabindex="-1"\` lets \`main\` take the focus from a link, but it is no stop for the Tab key.`, hi: `1. Link page ke upar hai aur dikhta nahi.
2. Tab dabao: andar aata hai. Enter menu chhodkar seedha content par.
3. \`tabindex="-1"\` se \`main\` link se focus le sakta hai, par Tab uspar nahi rukta.` } },
    { quiz: [{ q: { en: '? Why is a clickable `<div>` bad?', hi: 'Clickable `<div>` bura kyun hai?' }, options: [{ en: 'It is slower', hi: 'Dheema hai' }, { en: `The keyboard can't reach it and screen readers don't call it a button`, hi: 'Keyboard nahi pahunchta aur screen reader use button nahi bolta' }, { en: `It can't have a colour`, hi: 'Rang nahi ho sakta' }, { en: 'It is forbidden', hi: 'Mana hai' }], answer: 1, why: { en: '`<button>` brings all of that along.', hi: '`<button>` ye sab saath laata hai.' } }, { q: { en: '? What contrast does normal text need at least?', hi: 'Normal text ko kam se kam kitna contrast?' }, options: ['1 : 1', '2 : 1', '4.5 : 1', '21 : 1'], answer: 2, why: { en: '21 : 1 is black on white, the maximum.', hi: '21 : 1 safed par kaala hai, sabse zyada.' } }, { q: { en: '? "Fields marked red are needed." What is the problem?', hi: '"Laal fields zaroori hain." Dikkat kya hai?' }, options: [{ en: 'Red is ugly', hi: 'Laal bura lagta hai' }, { en: `People who can't see red don't get the information`, hi: 'Jinhe laal nahi dikhta unhe pata nahi chalta' }, { en: 'The text is too short', hi: 'Text chhota hai' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 1, why: { en: 'Add a sign or a word: "Name (needed)".', hi: 'Nishaan ya shabd jodo: "Name (zaroori)".' } }] },
    { exercise: { task: { en: 'Turn the clickable `div` into a real button. Keep the `onclick`.', hi: 'Clickable `div` ko asli button banao. `onclick` rakho.' }, starter: `<div onclick="alert('Saved')">Save</div>`, test: `return same("\\u003cbutton onclick=\\"alert('Saved')\\">Save\\u003c/button>");`, solution: `<button onclick="alert('Saved')">Save</button>` } },
    { exercise: { task: { en: 'The text is too pale. Make it `#333333` on the same background.', hi: 'Text bahut halka hai. Same background par `#333333` karo.' }, starter: '<p style="background: #ffffff; color: #cccccc">Exam on Monday</p>', test: 'return same("\\u003cp style=\\"background: #ffffff; color: #333333\\">Exam on Monday\\u003c/p>");', solution: '<p style="background: #ffffff; color: #333333">Exam on Monday</p>' } },
    { exercise: { task: { en: 'Repair three things: no `alt` for the chart (`Sales went up in May`), no label for the field (`Your name `, around it), no language for the page (`en`).', hi: 'Teen cheezein theek karo: chart ka `alt` (`Sales went up in May`), field ka label (`Your name `, bahar), page ki bhasha (`en`).' }, starter: `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Sales</title></head>
<body>
  <img src="pics/books.svg" width="200">
  <input name="name">
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\u003cmeta charset=\\"utf-8\\">\\u003ctitle>Sales\\u003c/title>\\u003c/head>\\n\\u003cbody>\\n  \\u003cimg src=\\"pics/books.svg\\" alt=\\"Sales went up in May\\" width=\\"200\\">\\n  \\u003clabel>Your name \\u003cinput name=\\"name\\">\\u003c/label>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>Sales</title></head>
<body>
  <img src="pics/books.svg" alt="Sales went up in May" width="200">
  <label>Your name <input name="name"></label>
</body>
</html>` } },
    { exercise: { task: { en: 'Add a skip link `Skip to the content` with the class `skip` as the first element. It goes to `main`, which gets the id `content`.', hi: 'Pehle element mein class `skip` wala skip link `Skip to the content` jodo. Woh `main` par jaaye, jise id `content` milti hai.' }, starter: `<nav><a href="a.html">A</a> <a href="b.html">B</a></nav>
<main><h1>Story</h1></main>`, test: 'return same("\\u003ca class=\\"skip\\" href=\\"#content\\">Skip to the content\\u003c/a>\\n\\u003cnav>\\u003ca href=\\"a.html\\">A\\u003c/a> \\u003ca href=\\"b.html\\">B\\u003c/a>\\u003c/nav>\\n\\u003cmain id=\\"content\\">\\u003ch1>Story\\u003c/h1>\\u003c/main>");', solution: `<a class="skip" href="#content">Skip to the content</a>
<nav><a href="a.html">A</a> <a href="b.html">B</a></nav>
<main id="content"><h1>Story</h1></main>` } },
    { exercise: { task: { en: 'Somebody removed the focus ring. Replace the rule by a good one: `button:focus-visible` with the outline `3px solid #0f62d6` and `outline-offset: 2px`.', hi: 'Kisi ne focus ring hata di. Rule ko achhe se badlo: `button:focus-visible`, outline `3px solid #0f62d6`, `outline-offset: 2px`.' }, starter: `<style>
  button:focus { outline: none; }
</style>
<button>Next</button>`, test: 'return same("\\u003cstyle>\\n  button:focus-visible { outline: 3px solid #0f62d6; outline-offset: 2px; }\\n\\u003c/style>\\n\\u003cbutton>Next\\u003c/button>") && ck([["!src:/outline\\\\s*:\\\\s*(none|0)\\\\b/","Take outline: none away.","outline: none hatao."]]);', solution: `<style>
  button:focus-visible { outline: 3px solid #0f62d6; outline-offset: 2px; }
</style>
<button>Next</button>` } },
    { exercise: { task: { en: 'Two links say only `more`. Write texts that make sense alone: `More about our trains` and `More about our buses`.', hi: 'Do links sirf `more` kehte hain. Akele samajh aane wale text likho: `More about our trains` aur `More about our buses`.' }, starter: `<p>We have trains. <a href="t.html">more</a></p>
<p>We have buses. <a href="b.html">more</a></p>`, test: 'return same("\\u003cp>We have trains. \\u003ca href=\\"t.html\\">More about our trains\\u003c/a>\\u003c/p>\\n\\u003cp>We have buses. \\u003ca href=\\"b.html\\">More about our buses\\u003c/a>\\u003c/p>");', solution: `<p>We have trains. <a href="t.html">More about our trains</a></p>
<p>We have buses. <a href="b.html">More about our buses</a></p>` } },
    { exercise: { task: { en: 'Calm down for people who get sick from movement: inside `@media (prefers-reduced-motion: reduce)` the class `.ball` has `animation: none`.', hi: 'Movement se jinhe chakkar aata hai unke liye: `@media (prefers-reduced-motion: reduce)` ke andar `.ball` ko `animation: none`.' }, starter: `<style>
  .ball { width: 40px; height: 40px; border-radius: 50%; background: tomato; animation: jump 1s infinite alternate; }
  @keyframes jump { to { transform: translateY(40px); } }
</style>
<div class="ball"></div>`, test: 'return same("\\u003cstyle>\\n  .ball { width: 40px; height: 40px; border-radius: 50%; background: tomato; animation: jump 1s infinite alternate; }\\n  @keyframes jump { to { transform: translateY(40px); } }\\n  @media (prefers-reduced-motion: reduce) {\\n    .ball { animation: none; }\\n  }\\n\\u003c/style>\\n\\u003cdiv class=\\"ball\\">\\u003c/div>");', solution: `<style>
  .ball { width: 40px; height: 40px; border-radius: 50%; background: tomato; animation: jump 1s infinite alternate; }
  @keyframes jump { to { transform: translateY(40px); } }
  @media (prefers-reduced-motion: reduce) {
    .ball { animation: none; }
  }
</style>
<div class="ball"></div>` } },
  ],
};
