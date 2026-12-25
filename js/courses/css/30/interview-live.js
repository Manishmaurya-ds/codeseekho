export default {
  id: 'interview-live',
  title: { en: 'Live coding: ten small tasks', hi: 'Live coding: das chhote kaam' },
  blocks: [
    { en: 'In the interview somebody looks over your shoulder. Speak while you write: what do I want, which box, which property. Time for each: three minutes.', hi: 'Interview mein koi kandhe ke upar se dekhta hai. Likhte hue bolo: kya chahiye, kaunsa box, kaunsi property. Har ek ke liye teen minute.' },
    { exercise: { task: { en: 'Logo at the left, menu at the right, both in the middle from top to bottom.', hi: 'Logo left, menu right, dono upar-neeche se beech mein.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: `return ck(["loose",["js:(() => { const h = $('.head').getBoundingClientRect(), a = $('.logo').getBoundingClientRect(), b = $('.nav').getBoundingClientRect(); return a.left - h.left \\u003c 2 && h.right - b.right \\u003c 2 && Math.abs((a.top + a.bottom) - (b.top + b.bottom)) \\u003c 4 && b.top \\u003c a.bottom; })()","Logo at the very left, menu at the very right, on one height","Logo bilkul left, menu bilkul right, ek oonchai"]]);`, solution: `.head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}` } },
    { exercise: { task: { en: '`16px` of air between the links, without giving the last one a margin that is too much.', hi: 'Links ke beech `16px`, aakhri par faaltu margin nahi.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: `return ck(["loose",["js:(() => { const [a, b] = $$('.nav a').map((x) => x.getBoundingClientRect()); return Math.abs(b.left - a.right - 16) \\u003c 1 && Math.abs($('.nav').getBoundingClientRect().right - b.right) \\u003c 1 || Math.abs(b.left - a.right - 16) \\u003c 1; })()","Exactly 16px between the links","Links ke beech bilkul 16px"],["!src:/last-child/","You do not need :last-child with gap","gap ke saath :last-child nahi chahiye"]]);`, solution: `.nav {
  display: flex;
  gap: 16px;
}` } },
    { exercise: { task: { en: 'Cards in as many columns as fit, each at least `130px`, `12px` apart.', hi: 'Cards jitne column mein aayen, kam se kam `130px`, `12px` doori.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: 'return sheet(".grid {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));\\n  gap: 12px;\\n}");', solution: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 12px;
}` } },
    { exercise: { task: { en: 'All photos have the same shape 1 to 1, none is squeezed.', hi: 'Saari photos 1:1 shape, koi dabi nahi.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: `return ck(["loose",["js:$$('.card img').every((i) => { const r = i.getBoundingClientRect(); return Math.abs(r.width - r.height) \\u003c 1 && r.width > 40; })","Every photo should be a square","Har photo chaukor ho"],[".card img{object-fit: cover}","None may be squeezed: object-fit","Koi dabi na ho: object-fit"]]);`, solution: `.card img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}` } },
    { exercise: { task: { en: 'A card lifts by `6px` under the mouse, softly in `0.2s`, without moving its neighbours.', hi: 'Mouse par card `6px` uthe, naram `0.2s`, padosi na hilen.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: `return ck(["loose",["src:/:hover[^{]*\\\\{[^}]*(translate:\\\\s*0(px)?\\\\s+-6px|transform:\\\\s*translateY\\\\(\\\\s*-6px\\\\s*\\\\)|transform:\\\\s*translate\\\\(\\\\s*0(px)?\\\\s*,\\\\s*-6px\\\\s*\\\\))/","On hover: translate: 0 -6px","Hover par: translate: 0 -6px"],["src:/transition:\\\\s*[^;]*(translate|transform|all)?\\\\s*(0?\\\\.2s|200ms)/","The transition takes 0.2s","Transition 0.2s"],["js:!/^0s/.test(getComputedStyle($('.card')).transitionDuration)","The transition belongs to the normal .card","Transition aam .card par"]]);`, solution: `.card {
  transition: translate 0.2s;
}
.card:hover {
  translate: 0 -6px;
}` } },
    { exercise: { task: { en: 'The button `.up` stays at the bottom right of the screen, `20px` from both edges, round, `52px`.', hi: 'Button `.up` screen ke neeche right mein tika, dono kinaron se `20px`, gol, `52px`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: 'return sheet(".up {\\n  position: fixed;\\n  right: 20px;\\n  bottom: 20px;\\n  width: 52px;\\n  height: 52px;\\n  border-radius: 50%;\\n}");', solution: `.up {
  position: fixed;
  right: 20px;
  bottom: 20px;
  width: 52px;
  height: 52px;
  border-radius: 50%;
}` } },
    { exercise: { task: { en: 'The page is dark if the visitor likes it dark: ground `#121212`, letters `#eeeeee`.', hi: 'Visitor ko gehra pasand ho to page gehra: zameen `#121212`, akshar `#eeeeee`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: 'return sheet("@media (prefers-color-scheme: dark) {\\n  body {\\n    background: #121212;\\n    color: #eeeeee;\\n  }\\n}");', solution: `@media (prefers-color-scheme: dark) {
  body {
    background: #121212;
    color: #eeeeee;
  }
}` } },
    { exercise: { task: { en: 'The title of a card never takes more than one line; what is too long ends with dots.', hi: 'Card ka title kabhi ek line se zyada nahi; lamba ho to dots.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: 'return sheet(".card h3 {\\n  overflow: hidden;\\n  white-space: nowrap;\\n  text-overflow: ellipsis;\\n}");', solution: `.card h3 {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}` } },
    { exercise: { task: { en: 'Every second card has the ground `#fff3e0`, the last one additionally a border `2px solid #e07a1f`.', hi: 'Har doosra card `#fff3e0`, aakhri par border `2px solid #e07a1f` bhi.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: 'return sheet(".card:nth-child(even) {\\n  background: #fff3e0;\\n}\\n.card:last-child {\\n  border: 2px solid #e07a1f;\\n}");', solution: `.card:nth-child(even) {
  background: #fff3e0;
}
.card:last-child {
  border: 2px solid #e07a1f;
}` } },
    { exercise: { task: { en: 'The brand colour `#b4511d` in one place, used for the logo and the prices.', hi: 'Brand rang `#b4511d` ek jagah, logo aur daam mein use.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.5 system-ui; } img { max-width: 100%; }
}
</style>
<header class="head"><b class="logo">Oven</b><nav class="nav"><a href="#1">Bread</a><a href="#2">Cake</a></nav></header><main class="grid"><article class="card"><img src="photos/croissant.jpg" alt="Croissant"><h3>Croissant</h3><p>₹70</p></article><article class="card"><img src="photos/coffee.jpg" alt="Coffee"><h3>Coffee</h3><p>₹90</p></article></main><button class="up">↑</button>`, starter: '', test: 'return sheet(":root {\\n  --brand: #b4511d;\\n}\\n.logo, .card p {\\n  color: var(--brand);\\n}") && ck(["loose",["js:(SRC.match(/#b4511d/gi) || []).length === 1 && /var\\\\(/.test(SRC)","The colour should stand only once, as a variable","Rang sirf ek baar likha ho, variable mein"]]);', solution: `:root {
  --brand: #b4511d;
}
.logo, .card p {
  color: var(--brand);
}` } },
  ],
};
