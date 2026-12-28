export default {
  id: 'js-ev-default',
  title: { en: 'Prevent what the browser does by itself', hi: 'Browser jo khud karta hai use roko' },
  blocks: [
    { en: `Some events have a built-in action: a click on a link leaves the page, a form is sent and the page loads again, a right click opens the menu, the space key scrolls. \`event.preventDefault()\` stops this action, and you do something else.

The most important place is the form: \`form.addEventListener('submit', (event) => { event.preventDefault(); … })\`. Listen to \`submit\` of the form, not to \`click\` of the button: so the Enter key works, too.`, hi: `Kuch events ka built-in kaam hai: link par click page chhodta hai, form bheja jaata hai aur page reload, right click menu, space scroll. \`event.preventDefault()\` ye rokta hai, aur tum kuch aur karte ho.

Sabse zaroori jagah form: \`form.addEventListener('submit', (event) => { event.preventDefault(); … })\`. Form ka \`submit\` suno, button ka \`click\` nahi: tab Enter bhi chalta hai.` },
    { title: { en: 'Stay here', hi: 'Yahin raho' }, code: `document.querySelector('#link').addEventListener('click', (event) => {
  event.preventDefault();
  console.log('We stay. The address was', event.currentTarget.href);
});
document.querySelector('#link').click();`, html: `<style data-cs>
@layer base {
  form { display: flex; gap: 8px; margin: 14px 0; } input { padding: 10px; border: 1px solid #b7c0cf; border-radius: 10px; font: inherit; }
  button { padding: 10px 16px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; }
}
</style>
<a id="link" href="https://example.org/">Leave the page</a>
<form id="f"><input name="city" id="city" placeholder="City"><button>Search</button></form>
<p id="out">–</p>` },
    { exercise: { task: { en: 'When the form is sent (button or Enter), the page must not load again; `#out` shows `Searching: Pune`.', hi: 'Form bhejne par (button ya Enter) page reload na ho; `#out` mein `Searching: Pune`.' }, html: `<style data-cs>
@layer base {
  form { display: flex; gap: 8px; margin: 14px 0; } input { padding: 10px; border: 1px solid #b7c0cf; border-radius: 10px; font: inherit; }
  button { padding: 10px 16px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; }
}
</style>
<a id="link" href="https://example.org/">Leave the page</a>
<form id="f"><input name="city" id="city" placeholder="City"><button>Search</button></form>
<p id="out">–</p>`, starter: '', solution: `document.querySelector('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#out').textContent =
    \`Searching: \${document.querySelector('#city').value}\`;
});`, test: 'return jsx({"do":[["type","#city","Pune"],["key","#city","Enter"],["see","#out"],["type","#city","Goa"],["click","#f button"],["see","#out"]],"src":[["/submit/","Listen to submit of the form","Form ka submit suno"]]},["\\"Searching: Pune\\"","\\"Searching: Goa\\""]);' } },
    { exercise: { task: { en: 'The link must not leave the page. Instead `#out` shows its address.', hi: 'Link page na chhode. `#out` mein uska address dikhe.' }, html: `<style data-cs>
@layer base {
  form { display: flex; gap: 8px; margin: 14px 0; } input { padding: 10px; border: 1px solid #b7c0cf; border-radius: 10px; font: inherit; }
  button { padding: 10px 16px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; }
}
</style>
<a id="link" href="https://example.org/">Leave the page</a>
<form id="f"><input name="city" id="city" placeholder="City"><button>Search</button></form>
<p id="out">–</p>`, starter: '', solution: `document.querySelector('#link').addEventListener('click', (event) => {
  event.preventDefault();
  document.querySelector('#out').textContent = event.currentTarget.href;
});`, test: 'return jsx({"do":[["click","#link"],["see","#out"]]},["\\"https://example.org/\\""]);' } },
    { quiz: [{ q: { en: 'Why listen to `submit` and not to `click` of the button?', hi: 'Button ke `click` ki jagah `submit` kyun?' }, options: [{ en: 'Sending with the Enter key works, too', hi: 'Enter se bhejna bhi chalta hai' }, { en: 'It is shorter', hi: 'Chhota hai' }, { en: 'click does not exist for buttons', hi: 'Buttons par click hota hi nahi' }], answer: 0, why: { en: 'And the browser checks `required` and `type="email"` before it.', hi: 'Aur browser usse pehle `required` aur `type="email"` jaanchta hai.' } }] },
  ],
};
