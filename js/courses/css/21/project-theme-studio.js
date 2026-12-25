export default {
  id: 'project-theme-studio',
  title: { en: 'Project: a theme studio with everything', hi: 'Project: sabke saath theme studio' },
  blocks: [
    { en: 'The visitor pulls three sliders, the page changes at once, and the finished CSS stands ready for copying. HTML and look are here, you write the script step by step.', hi: 'Visitor teen slider kheenchta hai, page turant badalta hai, aur bani hui CSS copy ke liye taiyaar. HTML aur look yahan hain, script tum kadam-kadam likho.' },
    { exercise: { task: { en: '**Step 1.** The slider `#hue` writes its value into `--hue` of `.demo`, with every `input`.', hi: '**Step 1.** Slider `#hue` har `input` par apni value `.demo` ke `--hue` mein likhe.' }, lang: 'js', html: `<style data-cs>
@layer base {
  .studio { display: grid; gap: 14px; font: 16px system-ui; } .studio label { display: flex; justify-content: space-between; gap: 12px; } .demo { padding: var(--air, 20px); border-radius: var(--radius, 16px); background: oklch(0.95 0.04 var(--hue, 220)); color: oklch(0.3 0.08 var(--hue, 220)); } .demo button { padding: 10px 18px; border: 0; border-radius: calc(var(--radius, 16px) / 2); background: oklch(0.5 0.16 var(--hue, 220)); color: white; } pre { padding: 14px; background: #101828; color: #d7e0ff; border-radius: 12px; }
}
</style>
<div class="studio"><label>Colour <input type="range" id="hue" min="0" max="360" value="220"></label><label>Corners <input type="range" id="radius" min="0" max="40" value="16"></label><label>Air <input type="range" id="air" min="8" max="40" value="20"></label><article class="demo"><h3>Harbour morning</h3><p>Boats leave at six.</p><button>Book</button></article><pre id="code"></pre></div>`, starter: '', test: `return ck(["loose",["js:($('#hue').value = '30', $('#hue').dispatchEvent(new Event('input', { bubbles: true })), $('.demo').style.getPropertyValue('--hue').trim() === '30')","--hue of .demo should be 30 when the slider is at 30","Slider 30 par ho to .demo ka --hue 30 ho"]]);`, solution: `const demo = document.querySelector('.demo');
document.querySelector('#hue').addEventListener('input', (event) => {
  demo.style.setProperty('--hue', event.target.value);
});` } },
    { exercise: { task: { en: `**Step 2.** All three with one loop: \`[['hue', ''], ['radius', 'px'], ['air', 'px']]\` are the id (also the name of the variable) and the unit.`, hi: `**Step 2.** Teeno ek loop se: \`[['hue', ''], ['radius', 'px'], ['air', 'px']]\` id (variable ka naam bhi) aur unit hain.` }, lang: 'js', html: `<style data-cs>
@layer base {
  .studio { display: grid; gap: 14px; font: 16px system-ui; } .studio label { display: flex; justify-content: space-between; gap: 12px; } .demo { padding: var(--air, 20px); border-radius: var(--radius, 16px); background: oklch(0.95 0.04 var(--hue, 220)); color: oklch(0.3 0.08 var(--hue, 220)); } .demo button { padding: 10px 18px; border: 0; border-radius: calc(var(--radius, 16px) / 2); background: oklch(0.5 0.16 var(--hue, 220)); color: white; } pre { padding: 14px; background: #101828; color: #d7e0ff; border-radius: 12px; }
}
</style>
<div class="studio"><label>Colour <input type="range" id="hue" min="0" max="360" value="220"></label><label>Corners <input type="range" id="radius" min="0" max="40" value="16"></label><label>Air <input type="range" id="air" min="8" max="40" value="20"></label><article class="demo"><h3>Harbour morning</h3><p>Boats leave at six.</p><button>Book</button></article><pre id="code"></pre></div>`, starter: '', test: `return ck(["loose",["js:($('#radius').value = '4', $('#radius').dispatchEvent(new Event('input', { bubbles: true })), $('.demo').style.getPropertyValue('--radius').trim() === '4px')","--radius should be 4px","--radius 4px ho"],["js:($('#air').value = '33', $('#air').dispatchEvent(new Event('input', { bubbles: true })), $('.demo').style.getPropertyValue('--air').trim() === '33px')","--air should be 33px","--air 33px ho"],["js:($('#hue').value = '99', $('#hue').dispatchEvent(new Event('input', { bubbles: true })), $('.demo').style.getPropertyValue('--hue').trim() === '99')","--hue has no unit","--hue bina unit ho"]]);`, solution: `const demo = document.querySelector('.demo');
for (const [id, unit] of [['hue', ''], ['radius', 'px'], ['air', 'px']]) {
  document.querySelector('#' + id).addEventListener('input', (event) => {
    demo.style.setProperty('--' + id, event.target.value + unit);
  });
}` } },
    { exercise: { task: { en: `**Step 3.** The code to copy: a function \`show()\` that runs at the start and after every \`input\`, and writes into \`#code\`:

\`:root { --hue: 220; --radius: 16px; --air: 20px; }\` with the current values.`, hi: `**Step 3.** Copy karne ka code: function \`show()\` jo shuru mein aur har \`input\` ke baad chale, aur \`#code\` mein likhe:

\`:root { --hue: 220; --radius: 16px; --air: 20px; }\`, abhi ki values ke saath.` }, lang: 'js', html: `<style data-cs>
@layer base {
  .studio { display: grid; gap: 14px; font: 16px system-ui; } .studio label { display: flex; justify-content: space-between; gap: 12px; } .demo { padding: var(--air, 20px); border-radius: var(--radius, 16px); background: oklch(0.95 0.04 var(--hue, 220)); color: oklch(0.3 0.08 var(--hue, 220)); } .demo button { padding: 10px 18px; border: 0; border-radius: calc(var(--radius, 16px) / 2); background: oklch(0.5 0.16 var(--hue, 220)); color: white; } pre { padding: 14px; background: #101828; color: #d7e0ff; border-radius: 12px; }
}
</style>
<div class="studio"><label>Colour <input type="range" id="hue" min="0" max="360" value="220"></label><label>Corners <input type="range" id="radius" min="0" max="40" value="16"></label><label>Air <input type="range" id="air" min="8" max="40" value="20"></label><article class="demo"><h3>Harbour morning</h3><p>Boats leave at six.</p><button>Book</button></article><pre id="code"></pre></div>`, starter: '', test: `return ck(["loose",["js:$('#code').textContent.trim() === ':root { --hue: 220; --radius: 16px; --air: 20px; }'","At the start: :root { --hue: 220; --radius: 16px; --air: 20px; }","Shuru mein: :root { --hue: 220; --radius: 16px; --air: 20px; }"],["js:($('#air').value = '9', $('#air').dispatchEvent(new Event('input', { bubbles: true })), $('#code').textContent.includes('--air: 9px;'))","After moving a slider the code changes too","Slider hilne par code bhi badle"]]);`, solution: `const value = (id) => document.querySelector('#' + id).value;
function show() {
  document.querySelector('#code').textContent =
    \`:root { --hue: \${value('hue')}; --radius: \${value('radius')}px; --air: \${value('air')}px; }\`;
}
document.querySelector('.studio').addEventListener('input', show);
show();` } },
    { exercise: { task: { en: '**Step 4, on the server.** **Python:** save only good themes: `check(hue, radius)` is `True` if `hue` is from 0 to 360 and `radius` from 0 to 40.', hi: '**Step 4, server par.** **Python:** sirf achhi theme save karo: `check(hue, radius)` `True` jab `hue` 0 se 360 aur `radius` 0 se 40.' }, lang: 'python', starter: `def check(hue, radius):
    pass`, test: `assert check(220, 16) is True
assert check(0, 40) is True, "The borders belong to it."
assert check(361, 10) is False
assert check(10, -1) is False`, solution: `def check(hue, radius):
    return 0 <= hue <= 360 and 0 <= radius <= 40` } },
  ],
};
