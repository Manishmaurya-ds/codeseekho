export default {
  id: 'final-project',
  title: { en: 'Your master piece', hi: 'Tumhara master piece' },
  blocks: [
    { en: `You have the tools. Now build something that has not been there before: your own page. This list is what a professional checks before showing it:

1. **Phone first.** At 320 pixels nothing sticks out.
2. **Three tokens floors**: colours, distances, sizes as variables.
3. **One bold thing.** One photo, one title, one colour. The rest is quiet.
4. **Keyboard.** Tab through the page. Can you always see where you are?
5. **Dark**, **less movement**, **large letters** (200 %).
6. **Paper.** Print it once.
7. **Read your CSS aloud.** Would a stranger understand it tomorrow?

Ideas: the page of your street, a menu for your mother's kitchen, exam notes as cards, a shop for things you made, a resume that nobody forgets.`, hi: `Tumhare paas auzaar hain. Ab kuch banao jo pehle nahi tha: tumhara apna page. Dikhane se pehle professional ye jaanchta hai:

1. **Pehle phone.** 320 pixel par kuch bahar nahi.
2. **Tokens**: rang, doori, size variables mein.
3. **Ek bold cheez.** Ek photo, ek title, ek rang. Baaki shaant.
4. **Keyboard.** Tab se chalo. Hamesha dikhta hai kahan ho?
5. **Gehra**, **kam harkat**, **bade akshar** (200 %).
6. **Kaagaz.** Ek baar print karo.
7. **CSS zor se padho.** Kal koi ajnabi samjhega?

Ideas: tumhari gali ka page, maa ki rasoi ka menu, exam notes cards mein, apni banayi cheezon ki dukaan, resume jo koi na bhoole.` },
    { exercise: { task: { en: '**Your own design.** The check only asks for the seven points above, as far as a machine can: a variable that is used, a grid or flex, a media or container query, a focus style, a print rule, something soft on hover, `prefers-reduced-motion`, and nothing that sticks out.', hi: '**Tumhara apna design.** Check sirf upar ke saat points poochhta hai, jitna machine kar sakti hai: ek use hua variable, grid ya flex, media ya container query, focus style, print rule, hover par kuch naram, `prefers-reduced-motion`, aur kuch bahar na nikle.' }, html: '<header class="hero"><h1>My street</h1><p>Forty houses, one cricket pitch, no secrets.</p></header><main class="places"><article><h2>The tea stall</h2><p>Opens before the sun.</p></article><article><h2>House 12</h2><p>The mango tree belongs to everybody.</p></article><article><h2>The corner</h2><p>Every ball lands here.</p></article></main><footer>Made by me</footer>', starter: '', test: `return ck(["loose",["src:/--[\\\\w-]+\\\\s*:[^;]+;[\\\\s\\\\S]*var\\\\(\\\\s*--/","Define a variable and use it with var()","Ek variable banao aur var() se use karo"],["js:$$('body *').some((e) => /grid|flex/.test(getComputedStyle(e).display))","Use a grid or a flex row somewhere","Kahin grid ya flex use karo"],["src:/@(media|container)[^{]*width/","Ask for the width once (@media or @container)","Ek baar chaudai poochho (@media ya @container)"],["src:/:focus(-visible|-within)?\\\\b/","Give the focus a look","Focus ko look do"],["src:/@media\\\\s+print|@page/","Think of paper: @media print","Kaagaz ke liye: @media print"],["src:/:hover/","Something may change on hover","Hover par kuch badle"],["src:/transition|animation/","Let something change softly","Kuch naram badle"],["src:/prefers-reduced-motion/","Think of people who do not like movement","Jinhe hilna pasand nahi unka khayal"],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 1","Something sticks out sideways","Side mein kuch bahar nikla hai"]]);`, solution: `:root {
  --ground: #fdf6e9;
  --ink: #2b1c0e;
  --main: #b4511d;
  --air: clamp(16px, 5vw, 48px);
}
body {
  margin: 0;
  background: var(--ground);
  color: var(--ink);
  font: 1.0625rem/1.55 system-ui, sans-serif;
}
.hero {
  padding: calc(var(--air) * 2) var(--air);
  background: var(--main);
  color: white;
}
.hero h1 {
  margin: 0;
  font: 800 clamp(3rem, 14vw, 8rem)/0.95 Georgia, serif;
}
.places {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: var(--air);
  padding: var(--air);
}
.places article {
  padding: 20px;
  border-top: 4px solid var(--main);
  background: white;
  transition: translate 0.25s;
}
.places article:hover {
  translate: 0 -6px;
}
:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}
footer {
  padding: var(--air);
}
@media (min-width: 900px) {
  .hero {
    padding-block: 160px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .places article {
    transition: none;
  }
}
@media print {
  .hero {
    background: white;
    color: black;
  }
}` } },
  ],
};
