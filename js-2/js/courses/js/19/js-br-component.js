export default {
  id: 'js-br-component',
  title: { en: 'Web components: your own HTML tags', hi: 'Web components: apne HTML tags' },
  blocks: [
    { en: `You can invent tags that work in every framework and without any:

\`\`\`
class UserBadge extends HTMLElement {
  connectedCallback() {
    this.textContent = \`★ \${this.getAttribute('name')}\`;
  }
}
customElements.define('user-badge', UserBadge);
\`\`\`

- The name must contain a hyphen: \`user-badge\`
- \`connectedCallback()\`: it was put into the page; \`disconnectedCallback()\`: it was removed (stop timers!)
- \`static observedAttributes = ['name']\` and \`attributeChangedCallback(name, old, now)\`: react to changes
- **Shadow DOM**: \`this.attachShadow({ mode: 'open' })\`: its own small tree. Styles of the page stay outside, its styles stay inside. \`<slot>\` shows the content between the tags.
- \`:host\` in its CSS is the element itself; CSS variables go through`, hi: `Tum apne tags bana sakte ho jo har framework mein aur bina uske chalein:

\`\`\`
class UserBadge extends HTMLElement {
  connectedCallback() {
    this.textContent = \`★ \${this.getAttribute('name')}\`;
  }
}
customElements.define('user-badge', UserBadge);
\`\`\`

- Naam mein hyphen zaroori: \`user-badge\`
- \`connectedCallback()\`: page mein daala gaya; \`disconnectedCallback()\`: hataya gaya (timers roko!)
- \`static observedAttributes = ['name']\` aur \`attributeChangedCallback(name, old, now)\`: badlaav par
- **Shadow DOM**: \`this.attachShadow({ mode: 'open' })\`: apna chhota tree. Page ke styles bahar, uske andar. \`<slot>\` tags ke beech ka content dikhata hai.
- Uske CSS mein \`:host\` element khud; CSS variables andar jaate hain` },
    { title: { en: 'A card with a shadow', hi: 'Shadow wala card' }, code: `class UserCard extends HTMLElement {
  connectedCallback() {
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = \`
      <style>
        :host { display: block; max-width: 280px; padding: 18px; border-radius: 16px; background: #1e1b4b; color: #e0e7ff; }
        b { font-size: 20px; } small { color: #a5b4fc; }
      </style>
      <b></b><br><small></small><p><slot></slot></p>\`;
    root.querySelector('b').textContent = this.getAttribute('name');
    root.querySelector('small').textContent = this.getAttribute('job');
  }
}
customElements.define('user-card', UserCard);`, html: `<star-rating value="3"></star-rating>
<user-card name="Asha Rao" job="Designer">Loves tea and trains.</user-card>
<p id="info"></p>` },
    { exercise: { task: { en: 'Define `<star-rating value="3">`: its text is always five signs, for example `★★★☆☆`, also when the attribute changes later.', hi: '`<star-rating value="3">` banao: text hamesha paanch signs, jaise `★★★☆☆`, attribute baad mein badle tab bhi.' }, html: `<star-rating value="3"></star-rating>
<user-card name="Asha Rao" job="Designer">Loves tea and trains.</user-card>
<p id="info"></p>`, starter: '', solution: `class StarRating extends HTMLElement {
  static observedAttributes = ['value'];
  attributeChangedCallback() {
    const n = Number(this.getAttribute('value'));
    this.textContent = '★'.repeat(n) + '☆'.repeat(5 - n);
  }
}
customElements.define('star-rating', StarRating);`, test: `return jsx({"do":[["see","star-rating"],["x","(() => { document.querySelector('star-rating').setAttribute('value', '5'); return see('star-rating'); })()"],["x","(() => { const s = document.createElement('star-rating'); s.setAttribute('value', '1'); return s.textContent; })()"]]},["\\"★★★☆☆\\"","\\"★★★★★\\"","\\"★☆☆☆☆\\""]);` } },
    { exercise: { task: { en: 'Define `<count-button>`: a real button inside that shows how often it was clicked (`Clicked: 0`), and sends an event `count` with `detail` = the number that rises to the page.', hi: '`<count-button>` banao: andar asli button jo clicks dikhaye (`Clicked: 0`), aur event `count` bheje, `detail` = number, jo page tak upar jaaye.' }, html: `<star-rating value="3"></star-rating>
<user-card name="Asha Rao" job="Designer">Loves tea and trains.</user-card>
<p id="info"></p>`, starter: '', solution: `class CountButton extends HTMLElement {
  #n = 0;
  connectedCallback() {
    const button = document.createElement('button');
    button.textContent = 'Clicked: 0';
    button.addEventListener('click', () => {
      button.textContent = \`Clicked: \${++this.#n}\`;
      this.dispatchEvent(
        new CustomEvent('count', { detail: this.#n, bubbles: true }),
      );
    });
    this.replaceChildren(button);
  }
}
customElements.define('count-button', CountButton);`, test: `return jsx({"do":[["x","(() => { window.__counts = []; document.addEventListener('count', (e) => window.__counts.push(e.detail)); document.body.append(document.createElement('count-button')); return see('count-button'); })()"],["click","count-button button"],["click","count-button button"],["x","[see('count-button'), window.__counts]"]]},["\\"Clicked: 0\\"","[\\"Clicked: 2\\", [1, 2]]"]);` } },
    { exercise: { task: { en: 'Define `<live-clock>` that counts seconds from 0 in its text with `setInterval` every 20 ms (a fast clock), and **stops** when it is removed. Store the timer in `this.timer` and set it to `null` when it stops.', hi: '`<live-clock>` banao jo text mein 0 se gine, `setInterval` har 20 ms (tez ghadi), aur hataye jaane par **ruke**. Timer `this.timer` mein, rukne par `null`.' }, html: `<star-rating value="3"></star-rating>
<user-card name="Asha Rao" job="Designer">Loves tea and trains.</user-card>
<p id="info"></p>`, starter: '', solution: `class LiveClock extends HTMLElement {
  connectedCallback() {
    let n = 0;
    this.textContent = n;
    this.timer = setInterval(() => {
      this.textContent = ++n;
    }, 20);
  }
  disconnectedCallback() {
    clearInterval(this.timer);
    this.timer = null;
  }
}
customElements.define('live-clock', LiveClock);`, test: `return jsx({"do":[["x","(() => { window.__c = document.createElement('live-clock'); document.body.append(window.__c); return window.__c.textContent; })()"],["wait","200"],["x","Number(window.__c.textContent) >= 2"],["x","(() => { window.__c.remove(); window.__t = window.__c.textContent; return window.__c.timer === null; })()"],["wait","100"],["x","window.__c.textContent === window.__t"]]},["\\"0\\"","true","true","true"]);` } },
    { quiz: [{ q: { en: 'Which name is allowed for your own element?', hi: 'Apne element ka kaunsa naam chalega?' }, options: ['`<card>`', '`<my-card>`', '`<MyCard>`'], answer: 1, why: { en: 'The hyphen makes sure that it never collides with future HTML tags.', hi: 'Hyphen se future ke HTML tags se takraav nahi.' } }] },
  ],
};
