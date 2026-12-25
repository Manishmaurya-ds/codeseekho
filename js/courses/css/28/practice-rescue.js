export default {
  id: 'practice-rescue',
  title: { en: 'Rescue ten broken pages', hi: 'Das toote page bachao' },
  blocks: [
    { en: 'Every page here comes from a frightened customer. The code is there, something is wrong. Find the reason first, then repair as little as possible.', hi: 'Yahan har page ek ghabraaye customer ka hai. Code hai, kuch galat hai. Pehle wajah dhoondho, phir jitna kam ho sake utna theek karo.' },
    { exercise: { task: { en: '"The menu stands below the name, not beside it." The `.top` should be a row with `16px` between, everything on one baseline.', hi: '"Menu naam ke neeche hai, bagal mein nahi." `.top` row ho, `16px` doori, sab ek baseline par.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: `.top {
  display: block;
  gap: 16px;
}`, test: 'return sheet(".top {\\n  display: flex;\\n  gap: 16px;\\n  align-items: baseline;\\n}");', solution: `.top {
  display: flex;
  gap: 16px;
  align-items: baseline;
}` } },
    { exercise: { task: { en: '"The buttons are not on one height." Cards in two equal columns, `12px` apart, each a column with `10px`; the button at the bottom.', hi: '"Button ek oonchai par nahi." Cards do barabar column, `12px` doori, har ek column `10px`; button neeche.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: `.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}`, test: 'return sheet(".cards {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  gap: 12px;\\n}\\n.card {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 10px;\\n}\\n.card button {\\n  margin-top: auto;\\n}");', solution: `.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.card button {
  margin-top: auto;
}` } },
    { exercise: { task: { en: '"The text sticks to the edge." Air of `18px` inside of each card, and round corners `14px`.', hi: '"Text kinare se chipka hai." Har card ke andar `18px` hawa, gol kone `14px`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: `.card {
  margin: 18px;
}`, test: 'return sheet(".card {\\n  padding: 18px;\\n  border-radius: 14px;\\n}");', solution: `.card {
  padding: 18px;
  border-radius: 14px;
}` } },
    { exercise: { task: { en: '"On the phone the cards are too narrow." One column, two from `600px` on; `12px` apart.', hi: '"Phone par cards bahut patle." Ek column, `600px` se do; `12px` doori.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: `.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}`, test: 'return sheet(".cards {\\n  display: grid;\\n  gap: 12px;\\n}\\n@media (min-width: 600px) {\\n  .cards {\\n    grid-template-columns: 1fr 1fr;\\n  }\\n}");', solution: `.cards {
  display: grid;
  gap: 12px;
}
@media (min-width: 600px) {
  .cards {
    grid-template-columns: 1fr 1fr;
  }
}` } },
    { exercise: { task: { en: '"Links look like normal text, nobody clicks." Links in `.top`: `#0b6b5c`, underlined, on hover `#0a3d35`.', hi: '"Links aam text jaise, koi click nahi karta." `.top` ke links: `#0b6b5c`, underline, hover par `#0a3d35`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: `.top a {
  color: inherit;
  text-decoration: none;
}`, test: 'return sheet(".top a {\\n  color: #0b6b5c;\\n  text-decoration: underline;\\n}\\n.top a:hover {\\n  color: #0a3d35;\\n}");', solution: `.top a {
  color: #0b6b5c;
  text-decoration: underline;
}
.top a:hover {
  color: #0a3d35;
}` } },
    { exercise: { task: { en: '"My mother cannot read it." Text in cards `1.125rem`, line height `1.6`, colour `#1d2b28` on the light ground; titles `1.5rem`.', hi: '"Meri maa padh nahi paati." Cards ka text `1.125rem`, line height `1.6`, rang `#1d2b28`; title `1.5rem`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: `.card p {
  font-size: 11px;
  color: #b5c4c0;
}`, test: 'return sheet(".card p {\\n  font-size: 1.125rem;\\n  line-height: 1.6;\\n  color: #1d2b28;\\n}\\n.card h3 {\\n  font-size: 1.5rem;\\n}");', solution: `.card p {
  font-size: 1.125rem;
  line-height: 1.6;
  color: #1d2b28;
}
.card h3 {
  font-size: 1.5rem;
}` } },
    { exercise: { task: { en: '"The bar should stay when I scroll." Sticky at the top, ground `white`, above everything (`z-index: 5`).', hi: '"Scroll karun to bar rahe." Upar sticky, zameen `white`, sabse upar (`z-index: 5`).' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: `.top {
  position: sticky;
  background: white;
}`, test: 'return sheet(".top {\\n  position: sticky;\\n  top: 0;\\n  background: white;\\n  z-index: 5;\\n}");', solution: `.top {
  position: sticky;
  top: 0;
  background: white;
  z-index: 5;
}` } },
    { exercise: { task: { en: '"All buttons are grey." `#0b6b5c`, `white`, no border, corners `10px`, padding `12px`, font of the page, hand as pointer.', hi: '"Saare button grey." `#0b6b5c`, `white`, bina border, kone `10px`, padding `12px`, page ka font, haath wala pointer.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: '', test: 'return sheet(".card button {\\n  background: #0b6b5c;\\n  color: white;\\n  border: 0;\\n  border-radius: 10px;\\n  padding: 12px;\\n  font: inherit;\\n  cursor: pointer;\\n}");', solution: `.card button {
  background: #0b6b5c;
  color: white;
  border: 0;
  border-radius: 10px;
  padding: 12px;
  font: inherit;
  cursor: pointer;
}` } },
    { exercise: { task: { en: '"With the keyboard I do not see where I am." Everything in focus by keyboard: `outline: 3px solid #0b6b5c`, `outline-offset: 3px`.', hi: '"Keyboard se pata nahi main kahan hun." Keyboard focus par sab: `outline: 3px solid #0b6b5c`, `outline-offset: 3px`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: `* {
  outline: none;
}`, test: 'return sheet(":focus-visible {\\n  outline: 3px solid #0b6b5c;\\n  outline-offset: 3px;\\n}") && ck(["loose",["!src:/\\\\*\\\\s*\\\\{[^}]*outline:\\\\s*none/","Remove the rule that takes all rings away","Wo rule hatao jo saari ring hataata hai"]]);', solution: `:focus-visible {
  outline: 3px solid #0b6b5c;
  outline-offset: 3px;
}` } },
    { exercise: { task: { en: '"I want to print the list for the wall." On paper: no `.top`, no buttons; the cards with a border `0.3mm solid black`, never cut.', hi: '"List deewar ke liye print karni hai." Kaagaz par: `.top` nahi, button nahi; cards par border `0.3mm solid black`, kabhi na katen.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; } .card { background: #eef6f4; } .card h3, .card p { margin: 0; }
}
</style>
<header class="top"><b>Lake Clinic</b><a href="#a">Doctors</a><a href="#b">Times</a></header><main class="cards"><article class="card"><h3>Dr Iyer</h3><p>Children, Monday to Thursday, and on Friday if it rains</p><button>Book</button></article><article class="card"><h3>Dr Paul</h3><p>Bones</p><button>Book</button></article></main>`, starter: '', test: 'return sheet("@media print {\\n  .top, .card button {\\n    display: none;\\n  }\\n  .card {\\n    border: 0.3mm solid black;\\n    break-inside: avoid;\\n  }\\n}");', solution: `@media print {
  .top, .card button {
    display: none;
  }
  .card {
    border: 0.3mm solid black;
    break-inside: avoid;
  }
}` } },
  ],
};
