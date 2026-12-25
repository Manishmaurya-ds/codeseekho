export default {
  id: 'who-does-what',
  title: { en: 'Who does what?', hi: 'Kaun kya karta hai?' },
  blocks: [
    { en: `A page is a team: HTML says what is there, CSS how it looks, JavaScript what happens. The best rule of all: **JavaScript changes a class or a variable, CSS does the rest.** Then the looks stay in one place.

This chapter needs a little JavaScript and Python. Every line is explained. If it feels too early, do the CSS projects first and come back.`, hi: `Page ek team hai: HTML batata hai kya hai, CSS kaisa dikhta hai, JavaScript kya hota hai. Sabse achha niyam: **JavaScript class ya variable badle, baaki CSS kare.** Tab look ek hi jagah rehta hai.

Is chapter mein thoda JavaScript aur Python hai. Har line samjhayi gayi hai. Jaldi lage to pehle CSS projects karo, phir wapas aao.` },
    { title: { en: 'A click changes one class', hi: 'Click ek class badalta hai' }, code: `const card = document.querySelector('.card');
const button = document.querySelector('#more');

button.addEventListener('click', () => {
  card.classList.toggle('open');
});`, lang: 'js', html: `<style data-cs>
@layer base {
  .card { padding: 20px; background: #eef4ff; border-radius: 16px; } .card p { display: none; } .card.open p { display: block; } .card.open { background: #dcf5ea; }
}
</style>
<div class="card"><h3>Rain at four</h3><p>Take the umbrella.</p><button id="more">More</button></div>` },
    { how: { en: `1. \`querySelector\` finds an element with a CSS selector. You know them all already.
2. \`addEventListener('click', …)\` waits for the click.
3. \`classList.toggle('open')\` puts the class on, and takes it away at the next click.
4. What \`open\` looks like stands in the CSS of the page (open the panel under the code).`, hi: `1. \`querySelector\` CSS selector se element dhoondhta hai. Selectors tum jaante ho.
2. \`addEventListener('click', …)\` click ka intezaar karta hai.
3. \`classList.toggle('open')\` class lagata hai, agle click par hataata hai.
4. \`open\` kaisa dikhta hai, wo page ki CSS mein hai (code ke neeche panel kholo).` } },
    { exercise: { task: { en: 'A click on `#more` should give the class `open`, a second click should change nothing: `classList.add`.', hi: '`#more` par click class `open` de, doosra click kuch na badle: `classList.add`.' }, lang: 'js', html: `<style data-cs>
@layer base {
  .card { padding: 20px; background: #eef4ff; border-radius: 16px; } .card p { display: none; } .card.open p { display: block; } .card.open { background: #dcf5ea; }
}
</style>
<div class="card"><h3>Rain at four</h3><p>Take the umbrella.</p><button id="more">More</button></div>`, starter: '', test: `return ck(["loose",["js:($('#more').click(), $('.card').matches('.open'))","After a click the card needs the class open","Click ke baad card par class open ho"],["js:($('#more').click(), $('.card').matches('.open'))","A second click should not take it away","Doosra click use na hataye"]]);`, solution: `document.querySelector('#more').addEventListener('click', () => {
  document.querySelector('.card').classList.add('open');
});` } },
    { exercise: { task: { en: `Close it when the visitor presses Escape: listen for \`keydown\` on \`document\`; if \`event.key\` is \`'Escape'\`, remove \`open\`. Start with the open card: add the class in the first line.`, hi: `Escape dabane par band: \`document\` par \`keydown\` suno; \`event.key\` \`'Escape'\` ho to \`open\` hatao. Khule card se shuru: pehli line mein class lagao.` }, lang: 'js', html: `<style data-cs>
@layer base {
  .card { padding: 20px; background: #eef4ff; border-radius: 16px; } .card p { display: none; } .card.open p { display: block; } .card.open { background: #dcf5ea; }
}
</style>
<div class="card"><h3>Rain at four</h3><p>Take the umbrella.</p><button id="more">More</button></div>`, starter: '', test: `return ck(["loose",["js:$('.card').matches('.open')","At the start the card is open","Shuru mein card khula ho"],["js:(document.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' })), $('.card').matches('.open'))","Other keys change nothing","Doosri keys kuch na badlen"],["js:(document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })), !$('.card').matches('.open'))","Escape takes the class away","Escape class hataaye"]]);`, solution: `const card = document.querySelector('.card');
card.classList.add('open');
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') card.classList.remove('open');
});` } },
    { quiz: [{ q: { en: `Why not write \`card.style.background = 'green'\` in the script?`, hi: `Script mein \`card.style.background = 'green'\` kyun nahi?` }, options: [{ en: 'It does not work', hi: 'Chalta nahi' }, { en: 'The colour then hides in the script: dark mode and later changes do not find it', hi: 'Rang script mein chhup jaata hai: dark mode aur baad ke badlav use nahi dhoondh paate' }, { en: 'It is slower to type', hi: 'Likhne mein der' }], answer: 1, why: { en: 'It works, but looks belong into the CSS.', hi: 'Chalta hai, par look CSS mein hona chahiye.' } }] },
  ],
};
