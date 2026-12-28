export default {
  id: 'js-into-page',
  title: { en: 'How JavaScript gets into a page', hi: 'JavaScript page mein kaise aata hai' },
  blocks: [
    { en: `There are three places for JavaScript in a website:

1. In a file of its own: \`<script src="app.js" defer></script>\`. **The normal way.** \`defer\` means: load it now, run it when the page is ready.
2. Between the tags: \`<script> … </script>\`. Good for small things and for learning.
3. In an attribute: \`<button onclick="alert('Hi')">\`. You see it in old pages. It mixes everything together, so we don't use it for real work.

**The order matters.** The browser reads the page from top to bottom. A script that looks for a button must run **after** the button exists. That is why scripts stand at the end of \`<body>\`, or in the \`<head>\` with \`defer\`.`, hi: `Website mein JavaScript ki teen jagah hain:

1. Apni file mein: \`<script src="app.js" defer></script>\`. **Normal tareeka.** \`defer\` matlab: abhi load karo, page ready hone par chalao.
2. Tags ke beech: \`<script> … </script>\`. Chhoti cheezon aur seekhne ke liye achha.
3. Attribute mein: \`<button onclick="alert('Hi')">\`. Purane pages mein dikhta hai. Sab mix ho jaata hai, isliye asli kaam mein nahi.

**Order zaroori hai.** Browser page ko upar se neeche padhta hai. Button dhoondhne wala script button ban-ne ke **baad** chale. Isliye scripts \`<body>\` ke ant mein hote hain, ya \`<head>\` mein \`defer\` ke saath.` },
    { title: { en: 'A page that reacts', hi: 'Page jo jawab deta hai' }, code: `<!DOCTYPE html>
<html lang="en">
<body>
  <p id="text">Nothing happened yet.</p>
  <button id="go">Press me</button>

  <script>
    const button = document.querySelector('#go');
    const text = document.querySelector('#text');

    button.addEventListener('click', () => {
      text.textContent = 'You pressed the button!';
    });
  </script>
</body>
</html>`, lang: 'html' },
    { how: { en: `Press the button. Don't worry if you don't understand each word yet, everything will be explained step by step. The idea is: find the element, listen for a click, change the text.`, hi: 'Button dabao. Har shabd abhi samajh na aaye toh chinta nahi, sab step by step aayega. Idea ye hai: element dhoondho, click suno, text badlo.' } },
    { en: `In the exercises of this course there is often a ready page. You see its HTML in the panel above the editor, and you only write the JavaScript. \`document.querySelector('#title')\` finds the element with \`id="title"\`, and \`.textContent = '…'\` writes a new text into it.`, hi: `Is course ke exercises mein aksar page ready hota hai. Uska HTML editor ke upar panel mein dikhta hai, tum sirf JavaScript likhte ho. \`document.querySelector('#title')\` \`id="title"\` wala element dhoondhta hai, aur \`.textContent = '…'\` usme naya text likhta hai.` },
    { title: { en: 'Change a ready page', hi: 'Ready page ko badlo' }, code: `document.querySelector('#title').textContent = 'New title';`, html: `<h1 id="title">Old title</h1>
<p id="info">Old text</p>` },
    { exercise: { task: { en: 'Write `Chai Corner` into the heading (`#title`) and `Open until 10 pm` into the paragraph (`#info`).', hi: 'Heading (`#title`) mein `Chai Corner` aur paragraph (`#info`) mein `Open until 10 pm` likho.' }, html: `<h1 id="title">Old title</h1>
<p id="info">Old text</p>`, starter: '', solution: `document.querySelector('#title').textContent = 'Chai Corner';
document.querySelector('#info').textContent = 'Open until 10 pm';`, test: 'return jsx({"do":[["see","#title"],["see","#info"]]},["\\"Chai Corner\\"","\\"Open until 10 pm\\""]);' } },
    { exercise: { task: { en: 'Calculate `35 * 12` and write the result with a template string into `#info`: `12 cups cost 420`.', hi: '`35 * 12` calculate karo aur template string se `#info` mein likho: `12 cups cost 420`.' }, html: `<h1 id="title">Old title</h1>
<p id="info">Old text</p>`, starter: '', solution: `const total = 35 * 12;
document.querySelector('#info').textContent = \`12 cups cost \${total}\`;`, test: 'return jsx({"do":[["see","#info"]]},["\\"12 cups cost 420\\""]);' } },
    { quiz: [{ q: { en: 'What does `defer` do in `<script src="app.js" defer>`?', hi: '`<script src="app.js" defer>` mein `defer` kya karta hai?' }, options: [{ en: 'The script runs twice', hi: 'Script do baar chalta hai' }, { en: 'The script runs when the whole page has been read', hi: 'Poora page padhne ke baad script chalta hai' }, { en: 'The script is only for phones', hi: 'Script sirf phone ke liye' }], answer: 1, why: { en: 'So the elements exist already, and the page appears sooner.', hi: 'Isse elements pehle se hote hain, aur page jaldi dikhta hai.' } }, { q: { en: 'A script in the head without `defer` cannot find the button. Why?', hi: 'Head mein bina `defer` ka script button nahi dhoondh paata. Kyun?' }, options: [{ en: 'At this moment the button has not been read yet', hi: 'Us waqt button abhi padha hi nahi gaya' }, { en: 'Buttons cannot be found', hi: 'Buttons mil nahi sakte' }, { en: 'The head is only for CSS', hi: 'Head sirf CSS ke liye' }], answer: 0, why: { en: 'The browser goes from top to bottom. The body comes later.', hi: 'Browser upar se neeche jaata hai. Body baad mein aati hai.' } }] },
  ],
};
