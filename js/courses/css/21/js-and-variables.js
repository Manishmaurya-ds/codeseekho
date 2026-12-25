export default {
  id: 'js-and-variables',
  title: { en: 'Talk through variables: setProperty', hi: 'Variables se baat: setProperty' },
  blocks: [
    { en: `Variables are the bridge. JavaScript writes a number: \`element.style.setProperty('--x', '40px')\`. CSS uses it wherever it wants: \`translate: var(--x)\`. To read: \`getComputedStyle(element).getPropertyValue('--x')\`.`, hi: `Variables pul hain. JavaScript number likhta hai: \`element.style.setProperty('--x', '40px')\`. CSS jahan chahe use kare: \`translate: var(--x)\`. Padhna: \`getComputedStyle(element).getPropertyValue('--x')\`.` },
    { title: { en: 'A slider moves the letters', hi: 'Slider akshar badalta hai' }, code: `const slider = document.querySelector('#size');
const word = document.querySelector('.word');

slider.addEventListener('input', () => {
  word.style.setProperty('--size', slider.value + 'px');
});`, lang: 'js', html: `<style data-cs>
@layer base {
  .word { --size: 20px; font: 800 var(--size) system-ui; margin: 10px 0; } .light { --x: 50%; --y: 50%; height: 160px; display: grid; place-items: center; color: white; border-radius: 20px; background: radial-gradient(circle at var(--x) var(--y), #7f9cff, #141c33 60%); } .bars { list-style: none; padding: 0; } .bars li { margin: 6px 0; padding: 6px; background: #ffd9a0; width: calc(var(--v) * 1%); box-sizing: border-box; }
}
</style>
<input type="range" id="size" min="10" max="60" value="20"><p class="word">Boat</p><div class="light">Move here</div><ul class="bars"></ul>` },
    { how: { en: `\`input\` comes with every small movement. The value is a text such as \`'35'\`, the unit you add yourself.`, hi: `\`input\` har chhoti harkat par aata hai. Value text hai jaise \`'35'\`, unit khud jodo.` } },
    { exercise: { task: { en: '**Light under the finger.** On `pointermove` over `.light` write the place into `--x` and `--y`: `event.offsetX` and `event.offsetY`, with `px`.', hi: '**Ungli ke neeche roshni.** `.light` par `pointermove`: jagah `--x` aur `--y` mein likho: `event.offsetX`, `event.offsetY`, `px` ke saath.' }, lang: 'js', html: `<style data-cs>
@layer base {
  .word { --size: 20px; font: 800 var(--size) system-ui; margin: 10px 0; } .light { --x: 50%; --y: 50%; height: 160px; display: grid; place-items: center; color: white; border-radius: 20px; background: radial-gradient(circle at var(--x) var(--y), #7f9cff, #141c33 60%); } .bars { list-style: none; padding: 0; } .bars li { margin: 6px 0; padding: 6px; background: #ffd9a0; width: calc(var(--v) * 1%); box-sizing: border-box; }
}
</style>
<input type="range" id="size" min="10" max="60" value="20"><p class="word">Boat</p><div class="light">Move here</div><ul class="bars"></ul>`, starter: '', test: `return ck(["loose",["js:($('.light').dispatchEvent(Object.defineProperties(new PointerEvent('pointermove', { bubbles: true }), { offsetX: { value: 30 }, offsetY: { value: 44 } })), $('.light').style.getPropertyValue('--x').trim() === '30px')","--x should be offsetX with px","--x offsetX ho, px ke saath"],["js:$('.light').style.getPropertyValue('--y').trim() === '44px'","--y should be offsetY with px","--y offsetY ho, px ke saath"]]);`, solution: `const light = document.querySelector('.light');
light.addEventListener('pointermove', (event) => {
  light.style.setProperty('--x', event.offsetX + 'px');
  light.style.setProperty('--y', event.offsetY + 'px');
});` } },
    { exercise: { task: { en: `**Bars from data.** For \`[['Tea', 80], ['Coffee', 45], ['Lassi', 20]]\` make one \`li\` each in \`.bars\`, with the name as text and the number in \`--v\`. The CSS already draws the length.`, hi: `**Data se bars.** \`[['Tea', 80], ['Coffee', 45], ['Lassi', 20]]\` ke liye \`.bars\` mein ek-ek \`li\`: naam text, number \`--v\` mein. Lambai CSS pehle se banati hai.` }, lang: 'js', html: `<style data-cs>
@layer base {
  .word { --size: 20px; font: 800 var(--size) system-ui; margin: 10px 0; } .light { --x: 50%; --y: 50%; height: 160px; display: grid; place-items: center; color: white; border-radius: 20px; background: radial-gradient(circle at var(--x) var(--y), #7f9cff, #141c33 60%); } .bars { list-style: none; padding: 0; } .bars li { margin: 6px 0; padding: 6px; background: #ffd9a0; width: calc(var(--v) * 1%); box-sizing: border-box; }
}
</style>
<input type="range" id="size" min="10" max="60" value="20"><p class="word">Boat</p><div class="light">Move here</div><ul class="bars"></ul>`, starter: '', test: `return ck(["loose",["js:$$('.bars li').map((l) => l.textContent.trim()).join() === 'Tea,Coffee,Lassi'","Three li: Tea, Coffee, Lassi","Teen li: Tea, Coffee, Lassi"],["js:$$('.bars li').map((l) => l.style.getPropertyValue('--v').trim()).join() === '80,45,20'","Every li needs its number in --v","Har li ka number --v mein ho"]]);`, solution: `const data = [['Tea', 80], ['Coffee', 45], ['Lassi', 20]];
for (const [name, value] of data) {
  const li = document.createElement('li');
  li.textContent = name;
  li.style.setProperty('--v', value);
  document.querySelector('.bars').append(li);
}` } },
    { exercise: { task: { en: 'Read a value from the CSS: print (`console.log`) the variable `--size` of `.word`, without spaces around it (`trim()`).', hi: 'CSS se value padho: `.word` ka variable `--size` print karo (`console.log`), aas-paas space ke bina (`trim()`).' }, lang: 'js', expect: '20px', html: `<style data-cs>
@layer base {
  .word { --size: 20px; font: 800 var(--size) system-ui; margin: 10px 0; } .light { --x: 50%; --y: 50%; height: 160px; display: grid; place-items: center; color: white; border-radius: 20px; background: radial-gradient(circle at var(--x) var(--y), #7f9cff, #141c33 60%); } .bars { list-style: none; padding: 0; } .bars li { margin: 6px 0; padding: 6px; background: #ffd9a0; width: calc(var(--v) * 1%); box-sizing: border-box; }
}
</style>
<input type="range" id="size" min="10" max="60" value="20"><p class="word">Boat</p><div class="light">Move here</div><ul class="bars"></ul>`, starter: '', solution: `const word = document.querySelector('.word');
console.log(getComputedStyle(word).getPropertyValue('--size').trim());` } },
  ],
};
