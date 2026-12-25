export default {
  id: 'mouse-and-keyboard',
  title: { en: 'Mouse over, clicked, in focus', hi: 'Mouse upar, click, focus' },
  blocks: [
    { en: `Some things only appear while somebody does something:

- \`:hover\` the mouse is over it (phones have no mouse, so never hide something important behind it)
- \`:active\` it is being pressed
- \`:focus\` it is chosen, by click or with the Tab key
- \`:focus-visible\` it is chosen, and the browser thinks a ring helps: mostly with the keyboard
- \`:focus-within\` something **inside of** it is chosen`, hi: `Kuch cheezein tabhi hoti hain jab koi kuch kare:

- \`:hover\` mouse upar hai (phone mein mouse nahi, isliye zaroori cheez iske peeche mat chhupao)
- \`:active\` dabaya ja raha hai
- \`:focus\` chuna hua, click ya Tab key se
- \`:focus-visible\` chuna hua, aur browser ko lagta hai ring madad karegi: zyadatar keyboard se
- \`:focus-within\` uske **andar** ki koi cheez chuni hai` },
    { title: { en: 'A form that lights up while you type', hi: 'Form jo type karte waqt chamke' }, code: `.search:focus-within { background: lightyellow; }
.search button:hover { background: orange; }
.search input:focus { outline: 3px solid orange; }`, html: `<style data-cs>
@layer base {
  .search, .tile { padding: 16px; margin: 10px 0; background: #eef4ff; }
}
</style>
<form class="search"><input aria-label="Search" placeholder="Search"> <button>Go</button></form>
<article class="tile"><h3>Slow boats</h3><a href="#x">Read</a></article>` },
    { how: { en: 'Click into the field: the field gets a ring, and the whole form becomes yellow, because something inside of it has the focus.', hi: 'Field mein click karo: field ko ring, aur poora form peela, kyunki andar kisi ke paas focus hai.' } },
    { exercise: { task: { en: 'The button is `green` with `white` letters while the mouse is over it.', hi: 'Mouse upar ho to button `green`, akshar `white`.' }, html: `<style data-cs>
@layer base {
  .search, .tile { padding: 16px; margin: 10px 0; background: #eef4ff; }
}
</style>
<form class="search"><input aria-label="Search" placeholder="Search"> <button>Go</button></form>
<article class="tile"><h3>Slow boats</h3><a href="#x">Read</a></article>`, starter: '', test: 'return sheet("button:hover {\\n  background: green;\\n  color: white;\\n}");', solution: `button:hover {
  background: green;
  color: white;
}` } },
    { exercise: { task: { en: 'While it is pressed, the button is `darkgreen`.', hi: 'Dabate waqt button `darkgreen`.' }, html: `<style data-cs>
@layer base {
  .search, .tile { padding: 16px; margin: 10px 0; background: #eef4ff; }
}
</style>
<form class="search"><input aria-label="Search" placeholder="Search"> <button>Go</button></form>
<article class="tile"><h3>Slow boats</h3><a href="#x">Read</a></article>`, starter: '', test: 'return sheet("button:active {\\n  background: darkgreen;\\n}");', solution: `button:active {
  background: darkgreen;
}` } },
    { exercise: { task: { en: 'The field in focus gets `outline: 3px solid royalblue`.', hi: 'Focus wali field ko `outline: 3px solid royalblue`.' }, html: `<style data-cs>
@layer base {
  .search, .tile { padding: 16px; margin: 10px 0; background: #eef4ff; }
}
</style>
<form class="search"><input aria-label="Search" placeholder="Search"> <button>Go</button></form>
<article class="tile"><h3>Slow boats</h3><a href="#x">Read</a></article>`, starter: '', test: 'return sheet("input:focus {\\n  outline: 3px solid royalblue;\\n}");', solution: `input:focus {
  outline: 3px solid royalblue;
}` } },
    { exercise: { task: { en: 'Everything that is reached with the keyboard (`:focus-visible`) gets `outline: 3px dashed crimson` and `outline-offset: 4px`.', hi: 'Keyboard se pahunchi har cheez (`:focus-visible`) ko `outline: 3px dashed crimson` aur `outline-offset: 4px`.' }, html: `<style data-cs>
@layer base {
  .search, .tile { padding: 16px; margin: 10px 0; background: #eef4ff; }
}
</style>
<form class="search"><input aria-label="Search" placeholder="Search"> <button>Go</button></form>
<article class="tile"><h3>Slow boats</h3><a href="#x">Read</a></article>`, starter: '', test: 'return sheet(":focus-visible {\\n  outline: 3px dashed crimson;\\n  outline-offset: 4px;\\n}");', solution: `:focus-visible {
  outline: 3px dashed crimson;
  outline-offset: 4px;
}` } },
    { exercise: { task: { en: 'If something inside of `.tile` has the focus, the tile gets the background `lavender`.', hi: '`.tile` ke andar kisi ko focus ho to tile ka background `lavender`.' }, html: `<style data-cs>
@layer base {
  .search, .tile { padding: 16px; margin: 10px 0; background: #eef4ff; }
}
</style>
<form class="search"><input aria-label="Search" placeholder="Search"> <button>Go</button></form>
<article class="tile"><h3>Slow boats</h3><a href="#x">Read</a></article>`, starter: '', test: 'return sheet(".tile:focus-within {\\n  background: lavender;\\n}");', solution: `.tile:focus-within {
  background: lavender;
}` } },
    { exercise: { task: { en: 'When the mouse is over the **tile**, the link inside of it is underlined twice: `text-decoration: underline double`.', hi: 'Mouse **tile** par ho to andar ka link do line wala: `text-decoration: underline double`.' }, html: `<style data-cs>
@layer base {
  .search, .tile { padding: 16px; margin: 10px 0; background: #eef4ff; }
}
</style>
<form class="search"><input aria-label="Search" placeholder="Search"> <button>Go</button></form>
<article class="tile"><h3>Slow boats</h3><a href="#x">Read</a></article>`, starter: '', test: 'return sheet(".tile:hover a {\\n  text-decoration: underline double;\\n}");', solution: `.tile:hover a {
  text-decoration: underline double;
}` } },
    { warn: { en: 'Never write `outline: none` without giving another sign for the focus. People who use the keyboard would be lost on your page.', hi: '`outline: none` kabhi mat likho bina focus ka doosra nishaan diye. Keyboard wale log tumhare page par kho jaayenge.' } },
  ],
};
