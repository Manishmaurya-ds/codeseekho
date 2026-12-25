export default {
  id: 'css-with-js-1',
  title: { en: 'CSS and JavaScript 1', hi: 'CSS aur JavaScript 1' },
  blocks: [
    { en: `The look is ready, and it reads variables and classes. You write the few lines of JavaScript that change them.

1. Which event? \`input\`, \`click\`, \`pointermove\`, \`scroll\` …
2. What changes: a class (\`classList\`) or a variable (\`setProperty\`)?
3. The rest is done by the CSS. Open the panel under the code and read it.`, hi: `Look taiyaar hai, aur wo variables aur classes padhta hai. Tum JavaScript ki wo chand lines likho jo unhe badalti hain.

1. Kaunsa event? \`input\`, \`click\`, \`pointermove\`, \`scroll\` …
2. Kya badalta hai: class (\`classList\`) ya variable (\`setProperty\`)?
3. Baaki CSS karti hai. Code ke neeche ka panel kholo aur padho.` },
    { h: { en: 'Colour of the page from a slider', hi: 'Slider se page ka rang' } },
    { result: 0 },
    { exercise: { task: { en: 'The slider writes its number into `--h` of the `main` element. The CSS makes all colours from it.', hi: 'Slider apna number `main` ke `--h` mein likhe. CSS usse saare rang banati hai.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  main {
    --h: 210;
    padding: 30px;
    border-radius: 24px;
    background: oklch(0.94 0.05 var(--h));
    color: oklch(0.35 0.12 var(--h));
  }
}
</style>
<main>
  <h2>Harbour</h2>
  <input type="range" id="h" max="360" value="210" aria-label="Colour">
</main>`, starter: '', test: `return ck(["loose",["js:(($('#h').value = '30', $('#h').dispatchEvent(new Event('input', { bubbles: true }))), $('main').style.getPropertyValue('--h').trim() === '30')","At 30, --h of main should be 30.","30 par main ka --h 30 ho."]]);`, solution: `const main = document.querySelector('main');
document.querySelector('#h').addEventListener('input', (event) => {
  main.style.setProperty('--h', event.target.value);
});` } },
    { h: { en: 'Before and after', hi: 'Pehle aur baad' } },
    { result: 1 },
    { exercise: { task: { en: 'The slider writes `--x` (with `%`) on `.pair`. The CSS cuts the upper photo there.', hi: 'Slider `.pair` par `--x` (`%` ke saath) likhe. CSS upar wali photo wahin kaat-ti hai.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  .pair {
    --x: 50%;
    position: relative;
    max-width: 340px;
  }
  .pair img {
    display: block;
    width: 100%;
    height: 230px;
    object-fit: cover;
    border-radius: 18px;
  }
  .pair img + img {
    position: absolute;
    inset: 0;
    filter: grayscale(1) sepia(0.6);
    clip-path: inset(0 0 0 var(--x));
  }
}
</style>
<div class="pair">
  <img src="photos/city.jpg" alt="New">
  <img src="photos/city.jpg" alt="Old">
</div>
<input type="range" id="x" value="50" aria-label="Edge">`, starter: '', test: `return ck(["loose",["js:(($('#x').value = '20', $('#x').dispatchEvent(new Event('input', { bubbles: true }))), getComputedStyle($$('.pair img')[1]).clipPath.includes('20%'))","At 20 the edge should be at 20%.","20 par kinara 20% par ho."]]);`, solution: `const pair = document.querySelector('.pair');
document.querySelector('#x').addEventListener('input', (event) => {
  pair.style.setProperty('--x', event.target.value + '%');
});` } },
    { h: { en: 'Card that leans to the mouse', hi: 'Mouse ki taraf jhukta card' } },
    { result: 2 },
    { exercise: { task: { en: 'On `pointermove` over `.card` write `--rx` and `--ry` (in `deg`). Take `event.offsetX / 260 - 0.5` times 30 for `--ry`, and `0.5 - event.offsetY / 160` times 30 for `--rx`. On `pointerleave` both are `0deg`.', hi: '`.card` par `pointermove`: `--rx` aur `--ry` (`deg` mein) likho. `--ry` ke liye `event.offsetX / 260 - 0.5` guna 30, `--rx` ke liye `0.5 - event.offsetY / 160` guna 30. `pointerleave` par dono `0deg`.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  .card {
    --rx: 0deg;
    --ry: 0deg;
    display: grid;
    place-items: center;
    width: 260px;
    height: 160px;
    border-radius: 22px;
    background: linear-gradient(135deg, #f0abfc, #6366f1);
    color: white;
    font-weight: 800;
    transform: perspective(700px) rotateX(var(--rx)) rotateY(var(--ry));
    transition: transform 0.15s;
  }
}
</style>
<div class="card">Lean in</div>`, starter: '', test: `return ck(["loose",["js:($('.card').dispatchEvent(Object.defineProperties(new PointerEvent('pointermove'), { offsetX: { value: 260 }, offsetY: { value: 0 } })), parseFloat($('.card').style.getPropertyValue('--ry')) === 15 && parseFloat($('.card').style.getPropertyValue('--rx')) === 15)","In the corner at 260, 0 both should be 15deg.","Kone 260, 0 par dono 15deg hon."],["js:($('.card').dispatchEvent(new PointerEvent('pointerleave')), parseFloat($('.card').style.getPropertyValue('--ry')) === 0 && parseFloat($('.card').style.getPropertyValue('--rx')) === 0)","When the mouse leaves, both go back to 0deg.","Mouse jaane par dono 0deg."]]);`, solution: `const card = document.querySelector('.card');
card.addEventListener('pointermove', (event) => {
  card.style.setProperty('--ry', (event.offsetX / 260 - 0.5) * 30 + 'deg');
  card.style.setProperty('--rx', (0.5 - event.offsetY / 160) * 30 + 'deg');
});
card.addEventListener('pointerleave', () => {
  card.style.setProperty('--ry', '0deg');
  card.style.setProperty('--rx', '0deg');
});` } },
    { h: { en: 'Menu that hides when you scroll down', hi: 'Neeche scroll par chhupta menu' } },
    { result: 3 },
    { exercise: { task: { en: 'On every `scroll` of `window`: if `scrollY` is larger than last time, `header` gets the class `away`; if smaller, it loses it.', hi: '`window` ke har `scroll` par: `scrollY` pichhli baar se bada ho to `header` ko class `away`; chhota ho to hatao.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  header {
    position: sticky;
    top: 0;
    padding: 16px;
    background: #0f172a;
    color: white;
    transition: translate 0.3s;
  }
  header.away {
    translate: 0 -100%;
  }
  main {
    height: 2000px;
    background: linear-gradient(#eff6ff, #c7d2fe);
  }
}
</style>
<header>Tidewater</header>
<main>
</main>`, starter: '', test: `return ck(["loose",["js:(Object.defineProperty(window, 'scrollY', { value: 300, configurable: true, writable: true }), window.dispatchEvent(new Event('scroll')), $('header').matches('.away'))","Scrolling down to 300: the class away.","300 tak neeche: class away."],["js:(window.scrollY = 120, window.dispatchEvent(new Event('scroll')), !$('header').matches('.away'))","Scrolling up to 120: no class away.","120 tak upar: class away nahi."]]);`, solution: `const header = document.querySelector('header');
let last = 0;
window.addEventListener('scroll', () => {
  header.classList.toggle('away', scrollY > last);
  last = scrollY;
});` } },
    { h: { en: 'Stars that say a number', hi: 'Number batate taare' } },
    { result: 4 },
    { exercise: { task: { en: 'A click on a star writes its `data-n` into `data-stars` of `.rate`. The CSS colours the stars.', hi: 'Taare par click uska `data-n` `.rate` ke `data-stars` mein likhe. CSS taare rangti hai.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  .rate {
    font-size: 44px;
    line-height: 1;
    color: #f5a524;
  }
  .rate span {
    cursor: pointer;
  }
  .rate[data-stars="1"] span:nth-child(n + 2), .rate[data-stars="2"] span:nth-child(n + 3), .rate[data-stars="3"] span:nth-child(n + 4), .rate[data-stars="4"] span:nth-child(n + 5), .rate[data-stars="0"] span {
    color: #d7dbe3;
  }
}
</style>
<div class="rate" data-stars="0">
  <span data-n="1">★</span>
  <span data-n="2">★</span>
  <span data-n="3">★</span>
  <span data-n="4">★</span>
  <span data-n="5">★</span>
</div>`, starter: '', test: `return ck(["loose",["js:($$('.rate span')[2].click(), $('.rate').dataset.stars === '3')","A click on the third star: data-stars is 3.","Teesre taare par click: data-stars 3."],["js:($$('.rate span')[4].click(), $('.rate').dataset.stars === '5')","A click on the fifth star: data-stars is 5.","Paanchve par click: data-stars 5."]]);`, solution: `const rate = document.querySelector('.rate');
rate.addEventListener('click', (event) => {
  if (event.target.dataset.n) rate.dataset.stars = event.target.dataset.n;
});` } },
    { h: { en: 'Message that leaves by itself', hi: 'Message jo khud jaaye' } },
    { result: 5 },
    { exercise: { task: { en: 'A click on the button puts the class `on` on `.toast`; when its animation ends (`animationend`), the class goes away again.', hi: 'Button par click `.toast` par class `on` lagaye; animation khatam (`animationend`) hone par class hate.' }, lang: 'js', html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui, sans-serif;
    color: #1d2433;
  }
  button {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    background: #2f5bea;
    color: white;
    font: 600 16px system-ui;
  }
  .toast {
    position: fixed;
    left: 50%;
    bottom: 20px;
    translate: -50% 200%;
    padding: 14px 22px;
    border-radius: 14px;
    background: #111827;
    color: white;
  }
  .toast.on {
    animation: show 2.6s;
  }
  @keyframes show {
    12%, 85% {
      translate: -50% 0;
    }
  }
}
</style>
<button id="save">Save</button>
<div class="toast" role="status">Saved</div>`, starter: '', test: `return ck(["loose",["js:($('#save').click(), $('.toast').matches('.on'))","After the click .toast has the class on.","Click ke baad .toast par class on."],["js:($('.toast').dispatchEvent(new Event('animationend')), !$('.toast').matches('.on'))","After animationend the class is gone.","animationend ke baad class nahi."]]);`, solution: `const toast = document.querySelector('.toast');
document.querySelector('#save').addEventListener('click', () => toast.classList.add('on'));
toast.addEventListener('animationend', () => toast.classList.remove('on'));` } },
  ],
};
