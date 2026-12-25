export default {
  id: 'bugs-two',
  title: { en: 'Bug clinic 2: heights and distances', hi: 'Bug clinic 2: oonchai aur doori' },
  blocks: [
    { exercise: { task: { en: '`height: 100%` does nothing, because no parent has a height. The hero should fill the screen of a phone: `min-height: 100svh`.', hi: '`height: 100%` kuch nahi karta, kyunki parent ki height nahi. Hero phone ki screen bhare: `min-height: 100svh`.' }, html: `<style data-cs>
@layer base {
  .card { background: #ffe0ea; } .float { border: 2px solid teal; } .pic { margin: 0; background: gold; width: 160px; } .hero { background: #dff1f7; }
}
</style>
<main class="screen"><section class="hero"><h1>Hello</h1></section><div class="card"><p>First</p><p>Second</p></div><div class="float"><img src="photos/cup.jpg" alt="Cup" width="90"><span>Cup</span></div><figure class="pic"><img src="photos/cat.jpg" alt="Cat" width="160"></figure><nav class="nav"><a href="#a">One</a><a href="#b">Two</a></nav></main>`, starter: `.hero {
  height: 100%;
}`, test: 'return sheet(".hero {\\n  min-height: 100svh;\\n}") && ck(["loose",["!src:/100%/","Remove height: 100%","height: 100% hatao"]]);', solution: `.hero {
  min-height: 100svh;
}` } },
    { exercise: { task: { en: 'The margin of the first `p` falls out of the card (margin collapsing). Keep it inside with `display: flow-root`.', hi: 'Pehle `p` ka margin card se bahar girta hai (margin collapse). `display: flow-root` se andar rakho.' }, html: `<style data-cs>
@layer base {
  .card { background: #ffe0ea; } .float { border: 2px solid teal; } .pic { margin: 0; background: gold; width: 160px; } .hero { background: #dff1f7; }
}
</style>
<main class="screen"><section class="hero"><h1>Hello</h1></section><div class="card"><p>First</p><p>Second</p></div><div class="float"><img src="photos/cup.jpg" alt="Cup" width="90"><span>Cup</span></div><figure class="pic"><img src="photos/cat.jpg" alt="Cat" width="160"></figure><nav class="nav"><a href="#a">One</a><a href="#b">Two</a></nav></main>`, starter: '', test: 'return sheet(".card {\\n  display: flow-root;\\n}");', solution: `.card {
  display: flow-root;
}` } },
    { exercise: { task: { en: 'The picture floats and its frame falls together to a line.', hi: 'Picture float hai aur frame ek line ban gaya.' }, html: `<style data-cs>
@layer base {
  .card { background: #ffe0ea; } .float { border: 2px solid teal; } .pic { margin: 0; background: gold; width: 160px; } .hero { background: #dff1f7; }
}
</style>
<main class="screen"><section class="hero"><h1>Hello</h1></section><div class="card"><p>First</p><p>Second</p></div><div class="float"><img src="photos/cup.jpg" alt="Cup" width="90"><span>Cup</span></div><figure class="pic"><img src="photos/cat.jpg" alt="Cat" width="160"></figure><nav class="nav"><a href="#a">One</a><a href="#b">Two</a></nav></main>`, starter: `.float img {
  float: left;
}`, test: 'return sheet(".float {\\n  display: flow-root;\\n}\\n.float img {\\n  float: left;\\n}");', solution: `.float {
  display: flow-root;
}
.float img {
  float: left;
}` } },
    { exercise: { task: { en: 'Below the cat there is a mysterious gap of a few pixels: pictures stand on the line of the text. Make it a block.', hi: 'Billi ke neeche kuch pixel ki rahasyamay jagah: picture text ki line par khadi hai. Block banao.' }, html: `<style data-cs>
@layer base {
  .card { background: #ffe0ea; } .float { border: 2px solid teal; } .pic { margin: 0; background: gold; width: 160px; } .hero { background: #dff1f7; }
}
</style>
<main class="screen"><section class="hero"><h1>Hello</h1></section><div class="card"><p>First</p><p>Second</p></div><div class="float"><img src="photos/cup.jpg" alt="Cup" width="90"><span>Cup</span></div><figure class="pic"><img src="photos/cat.jpg" alt="Cat" width="160"></figure><nav class="nav"><a href="#a">One</a><a href="#b">Two</a></nav></main>`, starter: '', test: 'return sheet(".pic img {\\n  display: block;\\n}");', solution: `.pic img {
  display: block;
}` } },
    { exercise: { task: { en: 'The gap between two inline-block links comes from the space in the HTML. Use flex with a real `gap` of `8px` instead.', hi: 'Do inline-block links ke beech jagah HTML ke space se. Uski jagah flex aur asli `gap` `8px`.' }, html: `<style data-cs>
@layer base {
  .card { background: #ffe0ea; } .float { border: 2px solid teal; } .pic { margin: 0; background: gold; width: 160px; } .hero { background: #dff1f7; }
}
</style>
<main class="screen"><section class="hero"><h1>Hello</h1></section><div class="card"><p>First</p><p>Second</p></div><div class="float"><img src="photos/cup.jpg" alt="Cup" width="90"><span>Cup</span></div><figure class="pic"><img src="photos/cat.jpg" alt="Cat" width="160"></figure><nav class="nav"><a href="#a">One</a><a href="#b">Two</a></nav></main>`, starter: `.nav a {
  display: inline-block;
}`, test: 'return sheet(".nav {\\n  display: flex;\\n  gap: 8px;\\n}");', solution: `.nav {
  display: flex;
  gap: 8px;
}` } },
    { exercise: { task: { en: 'The fixed height cuts long texts off. Let it grow: at least `120px`.', hi: 'Fixed height lamba text kaat-ti hai. Badhne do: kam se kam `120px`.' }, html: `<style data-cs>
@layer base {
  .card { background: #ffe0ea; } .float { border: 2px solid teal; } .pic { margin: 0; background: gold; width: 160px; } .hero { background: #dff1f7; }
}
</style>
<main class="screen"><section class="hero"><h1>Hello</h1></section><div class="card"><p>First</p><p>Second</p></div><div class="float"><img src="photos/cup.jpg" alt="Cup" width="90"><span>Cup</span></div><figure class="pic"><img src="photos/cat.jpg" alt="Cat" width="160"></figure><nav class="nav"><a href="#a">One</a><a href="#b">Two</a></nav></main>`, starter: `.card {
  height: 120px;
}`, test: 'return sheet(".card {\\n  min-height: 120px;\\n}") && ck(["loose",["!src:/(^|[^-])height/","min-height instead of height","height ki jagah min-height"]]);', solution: `.card {
  min-height: 120px;
}` } },
  ],
};
