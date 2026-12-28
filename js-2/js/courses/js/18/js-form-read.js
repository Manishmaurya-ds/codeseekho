export default {
  id: 'js-form-read',
  title: { en: 'Read forms: value, checked, FormData', hi: 'Forms padhna: value, checked, FormData' },
  blocks: [
    { en: `| Field | You read |
|---|---|
| text, number, date, textarea, select | \`field.value\` (always text) |
| number, date | also \`field.valueAsNumber\`, \`field.valueAsDate\` |
| checkbox | \`field.checked\` (true/false) |
| radio buttons | \`form.elements.size.value\` (the chosen one) |
| files | \`field.files\` |

The comfortable way for a whole form: \`const data = new FormData(form)\`, then \`data.get('name')\`, \`data.getAll('topping')\` (several checkboxes with the same name), or everything at once: \`Object.fromEntries(data)\`. Only fields with a \`name\` are in it.

Events: \`input\` with each change, \`change\` when the field is finished, \`submit\` for the whole form, \`reset\`.`, hi: `| Field | Padho |
|---|---|
| text, number, date, textarea, select | \`field.value\` (hamesha text) |
| number, date | \`field.valueAsNumber\`, \`field.valueAsDate\` bhi |
| checkbox | \`field.checked\` (true/false) |
| radio buttons | \`form.elements.size.value\` (chuna hua) |
| files | \`field.files\` |

Poore form ka aasaan tareeka: \`const data = new FormData(form)\`, phir \`data.get('name')\`, \`data.getAll('topping')\` (same naam ke kai checkbox), ya sab ek saath: \`Object.fromEntries(data)\`. Sirf \`name\` wale fields.

Events: \`input\` har badlaav par, \`change\` field poora hone par, \`submit\` poore form ka, \`reset\`.` },
    { title: { en: 'A whole form in one object', hi: 'Poora form ek object mein' }, code: `const form = document.querySelector('#order');
const data = new FormData(form);
console.log(data.get('name'), data.get('count'), data.getAll('extra'));
console.log(Object.fromEntries(data));
console.log(form.elements.count.valueAsNumber + 1, form.elements.fast.checked);`, html: `<style data-cs>
@layer base {
  form { display: grid; gap: 10px; max-width: 320px; padding: 18px; border-radius: 16px; background: #fff7ed; }
  input:not([type=checkbox]), select { padding: 8px; border: 1px solid #d6b98c; border-radius: 8px; font: inherit; }
  button { padding: 10px; border: 0; border-radius: 10px; background: #c2410c; color: white; font: inherit; }
}
</style>
<form id="order">
  <label>Name <input name="name" id="name" value="Dev"></label>
  <label>Pizzas <input name="count" id="count" type="number" value="2" min="1"></label>
  <label>Size <select name="size" id="size"><option value="s">Small</option><option value="m" selected>Medium</option><option value="l">Large</option></select></label>
  <fieldset><legend>Extra</legend>
    <label><input type="checkbox" name="extra" id="cheese" value="cheese"> Cheese</label>
    <label><input type="checkbox" name="extra" id="olives" value="olives" checked> Olives</label></fieldset>
  <label><input type="checkbox" name="fast" id="fast"> Express</label>
  <button>Order</button>
</form>
<p id="out">–</p>` },
    { exercise: { task: { en: '`#out` always shows the price: small 100, medium 150, large 200, times the number. It has to be right at once and after every change (`input` on the form).', hi: '`#out` hamesha price dikhaye: small 100, medium 150, large 200, guna ginti. Shuru mein aur har badlaav ke baad sahi (form par `input`).' }, html: `<style data-cs>
@layer base {
  form { display: grid; gap: 10px; max-width: 320px; padding: 18px; border-radius: 16px; background: #fff7ed; }
  input:not([type=checkbox]), select { padding: 8px; border: 1px solid #d6b98c; border-radius: 8px; font: inherit; }
  button { padding: 10px; border: 0; border-radius: 10px; background: #c2410c; color: white; font: inherit; }
}
</style>
<form id="order">
  <label>Name <input name="name" id="name" value="Dev"></label>
  <label>Pizzas <input name="count" id="count" type="number" value="2" min="1"></label>
  <label>Size <select name="size" id="size"><option value="s">Small</option><option value="m" selected>Medium</option><option value="l">Large</option></select></label>
  <fieldset><legend>Extra</legend>
    <label><input type="checkbox" name="extra" id="cheese" value="cheese"> Cheese</label>
    <label><input type="checkbox" name="extra" id="olives" value="olives" checked> Olives</label></fieldset>
  <label><input type="checkbox" name="fast" id="fast"> Express</label>
  <button>Order</button>
</form>
<p id="out">–</p>`, starter: '', solution: `const form = document.querySelector('#order');
const prices = { s: 100, m: 150, l: 200 };
function update() {
  const { size, count } = form.elements;
  document.querySelector('#out').textContent =
    prices[size.value] * Number(count.value);
}
form.addEventListener('input', update);
update();`, test: 'return jsx({"do":[["see","#out"],["type","#count","3"],["see","#out"],["pick","#size","l"],["see","#out"]]},["\\"300\\"","\\"450\\"","\\"600\\""]);' } },
    { exercise: { task: { en: 'After sending, `#out` shows `Dev: 2 x m + olives` (all chosen extras, joined with `, `; none: no plus).', hi: 'Bhejne par `#out` mein `Dev: 2 x m + olives` (saare chune extras `, ` se; koi nahi: plus nahi).' }, html: `<style data-cs>
@layer base {
  form { display: grid; gap: 10px; max-width: 320px; padding: 18px; border-radius: 16px; background: #fff7ed; }
  input:not([type=checkbox]), select { padding: 8px; border: 1px solid #d6b98c; border-radius: 8px; font: inherit; }
  button { padding: 10px; border: 0; border-radius: 10px; background: #c2410c; color: white; font: inherit; }
}
</style>
<form id="order">
  <label>Name <input name="name" id="name" value="Dev"></label>
  <label>Pizzas <input name="count" id="count" type="number" value="2" min="1"></label>
  <label>Size <select name="size" id="size"><option value="s">Small</option><option value="m" selected>Medium</option><option value="l">Large</option></select></label>
  <fieldset><legend>Extra</legend>
    <label><input type="checkbox" name="extra" id="cheese" value="cheese"> Cheese</label>
    <label><input type="checkbox" name="extra" id="olives" value="olives" checked> Olives</label></fieldset>
  <label><input type="checkbox" name="fast" id="fast"> Express</label>
  <button>Order</button>
</form>
<p id="out">–</p>`, starter: '', solution: `const form = document.querySelector('#order');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const d = new FormData(form);
  const extras = d.getAll('extra').join(', ');
  document.querySelector('#out').textContent =
    \`\${d.get('name')}: \${d.get('count')} x \${d.get('size')}\${extras ? \` + \${extras}\` : ''}\`;
});`, test: 'return jsx({"do":[["click","button"],["see","#out"],["click","#cheese"],["click","button"],["see","#out"],["click","#cheese"],["click","#olives"],["click","button"],["see","#out"]]},["\\"Dev: 2 x m + olives\\"","\\"Dev: 2 x m + cheese, olives\\"","\\"Dev: 2 x m\\""]);' } },
    { exercise: { task: { en: 'Write `formToObject(form)`: like `Object.fromEntries`, but names that appear several times become a list.', hi: '`formToObject(form)` likho: `Object.fromEntries` jaisa, par kai baar aane wale naam list banein.' }, html: `<style data-cs>
@layer base {
  form { display: grid; gap: 10px; max-width: 320px; padding: 18px; border-radius: 16px; background: #fff7ed; }
  input:not([type=checkbox]), select { padding: 8px; border: 1px solid #d6b98c; border-radius: 8px; font: inherit; }
  button { padding: 10px; border: 0; border-radius: 10px; background: #c2410c; color: white; font: inherit; }
}
</style>
<form id="order">
  <label>Name <input name="name" id="name" value="Dev"></label>
  <label>Pizzas <input name="count" id="count" type="number" value="2" min="1"></label>
  <label>Size <select name="size" id="size"><option value="s">Small</option><option value="m" selected>Medium</option><option value="l">Large</option></select></label>
  <fieldset><legend>Extra</legend>
    <label><input type="checkbox" name="extra" id="cheese" value="cheese"> Cheese</label>
    <label><input type="checkbox" name="extra" id="olives" value="olives" checked> Olives</label></fieldset>
  <label><input type="checkbox" name="fast" id="fast"> Express</label>
  <button>Order</button>
</form>
<p id="out">–</p>`, starter: '', solution: `function formToObject(form) {
  const data = new FormData(form);
  const result = {};
  for (const name of new Set(data.keys())) {
    const all = data.getAll(name);
    result[name] = all.length > 1 ? all : all[0];
  }
  return result;
}`, test: `return jsx({"do":[["x","formToObject(document.querySelector('#order'))"],["x","(() => { document.querySelector('#cheese').checked = true; return formToObject(document.querySelector('#order')).extra; })()"]]},[["{ name: \\"Dev\\", count: \\"2\\", size: \\"m\\", extra: \\"olives\\" }","{ count: \\"2\\", extra: \\"olives\\", name: \\"Dev\\", size: \\"m\\" }"],"[\\"cheese\\", \\"olives\\"]"]);` } },
    { exercise: { task: { en: 'Write `fillForm(object)`: writes the values of an object into the fields with these names (`fast` is a checkbox: true/false).', hi: '`fillForm(object)` likho: object ki values in naamon ke fields mein (`fast` checkbox: true/false).' }, html: `<style data-cs>
@layer base {
  form { display: grid; gap: 10px; max-width: 320px; padding: 18px; border-radius: 16px; background: #fff7ed; }
  input:not([type=checkbox]), select { padding: 8px; border: 1px solid #d6b98c; border-radius: 8px; font: inherit; }
  button { padding: 10px; border: 0; border-radius: 10px; background: #c2410c; color: white; font: inherit; }
}
</style>
<form id="order">
  <label>Name <input name="name" id="name" value="Dev"></label>
  <label>Pizzas <input name="count" id="count" type="number" value="2" min="1"></label>
  <label>Size <select name="size" id="size"><option value="s">Small</option><option value="m" selected>Medium</option><option value="l">Large</option></select></label>
  <fieldset><legend>Extra</legend>
    <label><input type="checkbox" name="extra" id="cheese" value="cheese"> Cheese</label>
    <label><input type="checkbox" name="extra" id="olives" value="olives" checked> Olives</label></fieldset>
  <label><input type="checkbox" name="fast" id="fast"> Express</label>
  <button>Order</button>
</form>
<p id="out">–</p>`, starter: '', solution: `function fillForm(object) {
  const { elements } = document.querySelector('#order');
  for (const [name, value] of Object.entries(object)) {
    if (elements[name].type === 'checkbox') elements[name].checked = value;
    else elements[name].value = value;
  }
}`, test: `return jsx({"do":[["x","(() => { fillForm({ name: 'Mia', size: 'l', fast: true }); return [see('#name'), see('#size'), document.querySelector('#fast').checked]; })()"]]},["[\\"Mia\\", \\"l\\", true]"]);` } },
    { quiz: [{ q: { en: 'A checkbox is not ticked. What is in `new FormData(form)`?', hi: 'Checkbox tick nahi. `new FormData(form)` mein kya?' }, options: ['`false`', `\`'off'\``, { en: 'Nothing: the name does not appear at all', hi: 'Kuch nahi: naam hi nahi aata' }], answer: 2, why: { en: 'Only ticked boxes are sent.', hi: 'Sirf tick kiye hue boxes bheje jaate hain.' } }] },
  ],
};
