export default {
  id: 'menus-that-open',
  title: { en: 'Menus that open: details, popover, dialog', hi: 'Khulne wale menu: details, popover, dialog' },
  blocks: [
    { en: 'Three HTML elements open and close by themselves, CSS makes them beautiful.', hi: 'Teen HTML element khud khulte-band hote hain, CSS unhe sundar banata hai.' },
    { exercise: { task: { en: '`.faq`: the little triangle is gone (`summary` with `list-style: none`), instead a `+` behind it (`summary::after`, `content: " +"`), and open a `−` (`content: " −"`).', hi: '`.faq`: chhota trikon nahi (`summary` par `list-style: none`), peeche `+` (`summary::after`, `content: " +"`), khula ho to `−` (`content: " −"`).' }, html: `<details class="faq"><summary>When do you open?</summary><p>At nine, except when it rains.</p></details>
<button popovertarget="more">Menu</button><nav id="more" popover><a href="#a">Rooms</a><a href="#b">Food</a></nav>
<dialog open class="ask"><h3>Really leave?</h3><button>Stay</button></dialog>`, starter: '', test: 'return sheet(".faq summary {\\n  list-style: none;\\n}\\n.faq summary::after {\\n  content: \\" +\\";\\n}\\n.faq[open] summary::after {\\n  content: \\" −\\";\\n}");', solution: `.faq summary {
  list-style: none;
}
.faq summary::after {
  content: " +";
}
.faq[open] summary::after {
  content: " −";
}` } },
    { exercise: { task: { en: 'The answer unfolds softly: `:root` with `interpolate-size: allow-keywords`; `.faq::details-content` with `height: 0`, `overflow: clip`, `transition: height 0.4s, content-visibility 0.4s allow-discrete`; open `height: auto`.', hi: 'Jawab naram khule: `:root` par `interpolate-size: allow-keywords`; `.faq::details-content` par `height: 0`, `overflow: clip`, `transition: height 0.4s, content-visibility 0.4s allow-discrete`; khula `height: auto`.' }, html: `<details class="faq"><summary>When do you open?</summary><p>At nine, except when it rains.</p></details>
<button popovertarget="more">Menu</button><nav id="more" popover><a href="#a">Rooms</a><a href="#b">Food</a></nav>
<dialog open class="ask"><h3>Really leave?</h3><button>Stay</button></dialog>`, starter: '', test: 'return sheet(":root {\\n  interpolate-size: allow-keywords;\\n}\\n.faq::details-content {\\n  height: 0;\\n  overflow: clip;\\n  transition: height 0.4s, content-visibility 0.4s allow-discrete;\\n}\\n.faq[open]::details-content {\\n  height: auto;\\n}");', solution: `:root {
  interpolate-size: allow-keywords;
}
.faq::details-content {
  height: 0;
  overflow: clip;
  transition: height 0.4s, content-visibility 0.4s allow-discrete;
}
.faq[open]::details-content {
  height: auto;
}` } },
    { exercise: { task: { en: 'The menu as a drawer from the left: `#more` with `inset: 0 auto 0 0`, `height: 100%`, `width: 260px`, no border, ground `#1b2440`.', hi: 'Menu left se daraaz: `#more` par `inset: 0 auto 0 0`, `height: 100%`, `width: 260px`, bina border, zameen `#1b2440`.' }, html: `<details class="faq"><summary>When do you open?</summary><p>At nine, except when it rains.</p></details>
<button popovertarget="more">Menu</button><nav id="more" popover><a href="#a">Rooms</a><a href="#b">Food</a></nav>
<dialog open class="ask"><h3>Really leave?</h3><button>Stay</button></dialog>`, starter: '', test: 'return sheet("#more {\\n  inset: 0 auto 0 0;\\n  height: 100%;\\n  width: 260px;\\n  border: 0;\\n  background: #1b2440;\\n}");', solution: `#more {
  inset: 0 auto 0 0;
  height: 100%;
  width: 260px;
  border: 0;
  background: #1b2440;
}` } },
    { exercise: { task: { en: '`.ask`: no border, corners `24px`, padding `28px`, shadow `0 30px 80px rgb(0 0 0 / 35%)`. Behind it (`::backdrop`) `rgb(10 15 30 / 60%)` with `backdrop-filter: blur(4px)`.', hi: '`.ask`: bina border, kone `24px`, padding `28px`, shadow `0 30px 80px rgb(0 0 0 / 35%)`. Peeche (`::backdrop`) `rgb(10 15 30 / 60%)`, `backdrop-filter: blur(4px)`.' }, html: `<details class="faq"><summary>When do you open?</summary><p>At nine, except when it rains.</p></details>
<button popovertarget="more">Menu</button><nav id="more" popover><a href="#a">Rooms</a><a href="#b">Food</a></nav>
<dialog open class="ask"><h3>Really leave?</h3><button>Stay</button></dialog>`, starter: '', test: 'return sheet(".ask {\\n  border: 0;\\n  border-radius: 24px;\\n  padding: 28px;\\n  box-shadow: 0 30px 80px rgb(0 0 0 / 35%);\\n}\\n.ask::backdrop {\\n  background: rgb(10 15 30 / 60%);\\n  backdrop-filter: blur(4px);\\n}");', solution: `.ask {
  border: 0;
  border-radius: 24px;
  padding: 28px;
  box-shadow: 0 30px 80px rgb(0 0 0 / 35%);
}
.ask::backdrop {
  background: rgb(10 15 30 / 60%);
  backdrop-filter: blur(4px);
}` } },
    { exercise: { task: { en: 'While a dialog is open, the page behind should not scroll: `html:has(dialog[open])` with `overflow: hidden`.', hi: 'Dialog khula ho to peeche page scroll na ho: `html:has(dialog[open])` par `overflow: hidden`.' }, html: `<details class="faq"><summary>When do you open?</summary><p>At nine, except when it rains.</p></details>
<button popovertarget="more">Menu</button><nav id="more" popover><a href="#a">Rooms</a><a href="#b">Food</a></nav>
<dialog open class="ask"><h3>Really leave?</h3><button>Stay</button></dialog>`, starter: '', test: 'return sheet("html:has(dialog[open]) {\\n  overflow: hidden;\\n}");', solution: `html:has(dialog[open]) {
  overflow: hidden;
}` } },
    { exercise: { task: { en: 'Hints that open by hovering (`interestfor` in the HTML) wait half a second, and stay a bit longer: `interest-delay-start: 0.5s`, `interest-delay-end: 1s` for `button`.', hi: 'Hover se khulne wale hint (HTML mein `interestfor`) aadha second ruken, thoda zyada rahen: `button` par `interest-delay-start: 0.5s`, `interest-delay-end: 1s`.' }, html: `<details class="faq"><summary>When do you open?</summary><p>At nine, except when it rains.</p></details>
<button popovertarget="more">Menu</button><nav id="more" popover><a href="#a">Rooms</a><a href="#b">Food</a></nav>
<dialog open class="ask"><h3>Really leave?</h3><button>Stay</button></dialog>`, starter: '', test: 'return sheet("button {\\n  interest-delay-start: 0.5s;\\n  interest-delay-end: 1s;\\n}");', solution: `button {
  interest-delay-start: 0.5s;
  interest-delay-end: 1s;
}` } },
    { exercise: { task: { en: 'The same in one line: `interest-delay: 0.3s 0.8s`.', hi: 'Wahi ek line mein: `interest-delay: 0.3s 0.8s`.' }, html: `<details class="faq"><summary>When do you open?</summary><p>At nine, except when it rains.</p></details>
<button popovertarget="more">Menu</button><nav id="more" popover><a href="#a">Rooms</a><a href="#b">Food</a></nav>
<dialog open class="ask"><h3>Really leave?</h3><button>Stay</button></dialog>`, starter: '', test: 'return sheet("button {\\n  interest-delay: 0.3s 0.8s;\\n}");', solution: `button {
  interest-delay: 0.3s 0.8s;
}` } },
  ],
};
