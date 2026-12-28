export default {
  id: 'js-pj-ui-5',
  title: { en: 'Interface parts: moving', hi: 'Interface ke hisse: hilna' },
  blocks: [
    { h: { en: 'Bottom sheet', hi: 'Bottom sheet' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `toggle(open)`: `#sheet` gets the class `on` and `aria-hidden="false"`, `#shade` is visible (or the opposite). `#open` opens; a click on `#shade` and `Escape` close.', hi: '**Step 1.** `toggle(open)`: `#sheet` ko class `on` aur `aria-hidden="false"`, `#shade` dikhe (ya ulta). `#open` khole; `#shade` par click aur `Escape` band karein.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  body { min-height: 300px; overflow: hidden; } #open { padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); } #shade { position: fixed; inset: 0; background: #0007; } #sheet { position: fixed; left: 0; right: 0; bottom: 0; height: 200px; padding: 12px 22px; border-radius: 24px 24px 0 0; background: var(--card); transform: translateY(110%); transition: transform .3s; touch-action: none; } #sheet.on { transform: none; } #grip { display: block; width: 46px; height: 5px; margin: 0 auto 10px; border-radius: 9px; background: var(--line); }
}
</style>
<button id="open">Show filters</button><div id="shade" hidden></div><section id="sheet" aria-hidden="true"><i id="grip"></i><h3>Filters</h3><p>Pull me down to close.</p></section>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function toggle(open) {
  $('#sheet').classList.toggle('on', open);
  $('#sheet').setAttribute('aria-hidden', String(!open));
  $('#shade').hidden = !open;
}
$('#open').addEventListener('click', () => toggle(true));
$('#shade').addEventListener('click', () => toggle(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') toggle(false);
});`, test: `return jsx({"do":[["click","#open"],["x","[document.querySelector('#sheet').className, document.querySelector('#sheet').getAttribute('aria-hidden'), document.querySelector('#shade').hidden]"],["click","#shade"],["x","[document.querySelector('#sheet').className, document.querySelector('#shade').hidden]"]]},["[\\"on\\", \\"false\\", false]","[\\"\\", true]"]);` } },
    { exercise: { task: { en: '**Step 2.** Pulling the sheet down follows the finger (`transform: translateY(…px)`, never upwards). Letting go after more than 80 px closes it, otherwise it jumps back (inline `transform` is empty again).', hi: '**Step 2.** Sheet ko neeche kheenchna ungli ke saath chale (`transform: translateY(…px)`, upar nahi). 80 px se zyada par chhodo toh band, warna wapas (inline `transform` phir khaali).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  body { min-height: 300px; overflow: hidden; } #open { padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); } #shade { position: fixed; inset: 0; background: #0007; } #sheet { position: fixed; left: 0; right: 0; bottom: 0; height: 200px; padding: 12px 22px; border-radius: 24px 24px 0 0; background: var(--card); transform: translateY(110%); transition: transform .3s; touch-action: none; } #sheet.on { transform: none; } #grip { display: block; width: 46px; height: 5px; margin: 0 auto 10px; border-radius: 9px; background: var(--line); }
}
</style>
<button id="open">Show filters</button><div id="shade" hidden></div><section id="sheet" aria-hidden="true"><i id="grip"></i><h3>Filters</h3><p>Pull me down to close.</p></section>`, starter: `const $ = (selector) => document.querySelector(selector);

function toggle(open) {
  $('#sheet').classList.toggle('on', open);
  $('#sheet').setAttribute('aria-hidden', String(!open));
  $('#shade').hidden = !open;
}
$('#open').addEventListener('click', () => toggle(true));
$('#shade').addEventListener('click', () => toggle(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') toggle(false);
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function toggle(open) {
  $('#sheet').classList.toggle('on', open);
  $('#sheet').setAttribute('aria-hidden', String(!open));
  $('#shade').hidden = !open;
}
$('#open').addEventListener('click', () => toggle(true));
$('#shade').addEventListener('click', () => toggle(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') toggle(false);
});

let from = null;
let way = 0;
$('#sheet').addEventListener('pointerdown', (event) => {
  from = event.clientY;
  way = 0;
});
document.addEventListener('pointermove', (event) => {
  if (from === null) return;
  way = Math.max(0, event.clientY - from);
  $('#sheet').style.transform = \`translateY(\${way}px)\`;
});
document.addEventListener('pointerup', () => {
  if (from === null) return;
  from = null;
  $('#sheet').style.transform = '';
  if (way > 80) toggle(false);
});`, test: `return jsx({"do":[["click","#open"],["drag","#sheet","0,40"],["x","[document.querySelector('#sheet').className, document.querySelector('#sheet').style.transform]"],["drag","#sheet","0,120"],["x","[document.querySelector('#sheet').className, document.querySelector('#shade').hidden]"]]},["[\\"on\\", \\"\\"]","[\\"\\", true]"]);` } },
  ],
};
