export default {
  id: 'js-hc-who',
  title: { en: 'Who does what?', hi: 'Kaun kya karta hai?' },
  blocks: [
    { en: `The three languages share the work:

| | Job | Example |
|---|---|---|
| **HTML** | what is there | a button, a list, a form |
| **CSS** | how it looks, also \`:hover\`, animations, dark mode | a green, round button |
| **JavaScript** | what happens, and data | the button saves something |

First ask: can HTML or CSS do it alone? \`<details>\`, \`<dialog>\`, \`popover\`, \`required\`, \`:has()\`, \`scroll-snap\`, \`position: sticky\`, \`@media\`, \`@starting-style\` need no program. It is faster and never breaks. JavaScript is for the rest.

The connection between them are **classes**, **data attributes** and **CSS variables**.`, hi: `Teen languages kaam baant leti hain:

| | Kaam | Example |
|---|---|---|
| **HTML** | kya hai | button, list, form |
| **CSS** | kaisa dikhta, \`:hover\`, animations, dark mode bhi | hara gol button |
| **JavaScript** | kya hota hai, aur data | button kuch save karta hai |

Pehle poocho: kya HTML ya CSS akela kar sakta hai? \`<details>\`, \`<dialog>\`, \`popover\`, \`required\`, \`:has()\`, \`scroll-snap\`, \`position: sticky\`, \`@media\`, \`@starting-style\` ko program nahi chahiye. Tez aur kabhi tootta nahi. JavaScript baaki ke liye.

Unke beech ka rishta: **classes**, **data attributes** aur **CSS variables**.` },
    { title: { en: 'One attribute, one variable', hi: 'Ek attribute, ek variable' }, code: `const card = document.querySelector('.card');
card.querySelector('button').addEventListener('click', () => {
  card.dataset.state = card.dataset.state === 'open' ? 'closed' : 'open';
});
document.querySelector('#hue').addEventListener('input', (e) => {
  card.style.setProperty('--hue', e.target.value);
});
console.log(getComputedStyle(card).getPropertyValue('--hue'));`, html: `<style data-cs>
@layer base {
  .card { --hue: 210; width: 260px; padding: 18px; border-radius: 16px; background: hsl(var(--hue) 60% 94%); color: hsl(var(--hue) 50% 22%); font-size: var(--size, 16px); }
  .card button { border: 0; border-radius: 9px; padding: 8px 14px; background: hsl(var(--hue) 60% 40%); color: white; }
  .card[data-state="closed"] .more { display: none; } input { display: block; width: 260px; margin-top: 14px; }
}
</style>
<div class="card" data-state="closed"><h3>Order 118</h3><p class="more">2 lamps, 1 mug</p><button>Details</button></div><input type="range" id="hue" min="0" max="360" value="210"><input type="range" id="size" min="12" max="40" value="16">` },
    { exercise: { task: { en: 'The button switches `data-state` between `open` and `closed`; its text is `Less` when open and `Details` when closed.', hi: 'Button `data-state` ko `open` aur `closed` ke beech switch kare; text khula ho toh `Less`, band ho toh `Details`.' }, html: `<style data-cs>
@layer base {
  .card { --hue: 210; width: 260px; padding: 18px; border-radius: 16px; background: hsl(var(--hue) 60% 94%); color: hsl(var(--hue) 50% 22%); font-size: var(--size, 16px); }
  .card button { border: 0; border-radius: 9px; padding: 8px 14px; background: hsl(var(--hue) 60% 40%); color: white; }
  .card[data-state="closed"] .more { display: none; } input { display: block; width: 260px; margin-top: 14px; }
}
</style>
<div class="card" data-state="closed"><h3>Order 118</h3><p class="more">2 lamps, 1 mug</p><button>Details</button></div><input type="range" id="hue" min="0" max="360" value="210"><input type="range" id="size" min="12" max="40" value="16">`, starter: '', solution: `const card = document.querySelector('.card');
const button = card.querySelector('button');
button.addEventListener('click', () => {
  const open = card.dataset.state !== 'open';
  card.dataset.state = open ? 'open' : 'closed';
  button.textContent = open ? 'Less' : 'Details';
});`, test: `return jsx({"do":[["click",".card button"],["x","[document.querySelector('.card').dataset.state, see('.card button'), getComputedStyle(document.querySelector('.more')).display]"],["click",".card button"],["x","[document.querySelector('.card').dataset.state, see('.card button'), getComputedStyle(document.querySelector('.more')).display]"]]},["[\\"open\\", \\"Less\\", \\"block\\"]","[\\"closed\\", \\"Details\\", \\"none\\"]"]);` } },
    { exercise: { task: { en: 'The slider `#size` sets the CSS variable `--size` of the card (with `px`).', hi: 'Slider `#size` card ka CSS variable `--size` set kare (`px` ke saath).' }, html: `<style data-cs>
@layer base {
  .card { --hue: 210; width: 260px; padding: 18px; border-radius: 16px; background: hsl(var(--hue) 60% 94%); color: hsl(var(--hue) 50% 22%); font-size: var(--size, 16px); }
  .card button { border: 0; border-radius: 9px; padding: 8px 14px; background: hsl(var(--hue) 60% 40%); color: white; }
  .card[data-state="closed"] .more { display: none; } input { display: block; width: 260px; margin-top: 14px; }
}
</style>
<div class="card" data-state="closed"><h3>Order 118</h3><p class="more">2 lamps, 1 mug</p><button>Details</button></div><input type="range" id="hue" min="0" max="360" value="210"><input type="range" id="size" min="12" max="40" value="16">`, starter: '', solution: `const card = document.querySelector('.card');
document.querySelector('#size').addEventListener('input', (e) => {
  card.style.setProperty('--size', \`\${e.target.value}px\`);
});`, test: `return jsx({"do":[["input","#size","30"],["x","getComputedStyle(document.querySelector('.card')).fontSize"]]},["\\"30px\\""]);` } },
    { quiz: [{ q: { en: 'A box should grow when the mouse is on it. What do you use?', hi: 'Mouse aane par box bada ho. Kya use karoge?' }, options: ['CSS: `.box:hover { scale: 1.05 }`', { en: 'JavaScript with `pointerenter`', hi: 'JavaScript `pointerenter` ke saath' }, { en: 'Both', hi: 'Dono' }], answer: 0, why: { en: 'The simplest tool that does the job.', hi: 'Sabse simple tool jo kaam kare.' } }] },
  ],
};
