export default {
  id: 'popover-anchor',
  title: { en: 'Menus, hints and windows without JavaScript: popover and anchors', hi: 'Bina JavaScript menu, hint aur window: popover aur anchor' },
  blocks: [
    { en: `Menus and little hint boxes needed whole libraries. Now HTML does it:

- \`popover\` on an element makes it a layer that lies above everything. A tap outside or the Esc key closes it.
- \`popovertarget="id"\` on a button opens and closes it.
- \`anchor-name: --a\` on the button and \`position-anchor: --a\` on the layer tie them together. \`position-area: bottom\` says where it stands.
- \`position-try-fallbacks: flip-block\` lets it jump above when there is no room below.

\`dialog\` is for questions that must be answered, \`popover\` for things you can ignore.`, hi: `Menu aur chhote hint box ke liye poori libraries lagti thi. Ab HTML khud karta hai:

- Element par \`popover\` use sabse upar ki parat banata hai. Bahar tap ya Esc key se band.
- Button par \`popovertarget="id"\` use kholta aur band karta hai.
- Button par \`anchor-name: --a\` aur parat par \`position-anchor: --a\` dono ko baandhte hain. \`position-area: bottom\` batata hai kahan khada ho.
- \`position-try-fallbacks: flip-block\` se neeche jagah na ho to upar chala jaata hai.

\`dialog\` un sawaalon ke liye jinka jawab zaroori hai, \`popover\` un cheezon ke liye jinhe chhod sakte ho.` },
    { title: { en: 'A menu that hangs on its button', hi: 'Button se latka menu' }, code: `<style>
  body { font-family: system-ui, sans-serif; padding: 24px; }
  #open-menu { anchor-name: --menu; padding: 12px 18px; border: 0; border-radius: 12px; background: #2b2d42; color: white; font: inherit; }
  #menu { position-anchor: --menu; position-area: bottom span-right; margin: 8px 0; padding: 8px; border: 1px solid #d5d8e3; border-radius: 14px; box-shadow: 0 16px 40px rgb(20 20 50 / 20%); opacity: 0; translate: 0 -8px; transition: 0.2s allow-discrete; }
  #menu:popover-open { opacity: 1; translate: 0 0; }
  @starting-style { #menu:popover-open { opacity: 0; translate: 0 -8px; } }
  #menu a { display: block; padding: 10px 18px; border-radius: 8px; color: inherit; text-decoration: none; }
  #menu a:hover { background: #eef0f8; }
</style>
<button id="open-menu" popovertarget="menu">My account</button>
<div id="menu" popover>
  <a href="#orders">Orders</a>
  <a href="#address">Address</a>
  <a href="#out">Log out</a>
</div>` },
    { how: { en: `1. Button and menu are tied by \`popovertarget="menu"\` and \`id="menu"\`. That is all the logic.
2. \`position-area: bottom span-right\` puts the menu below the button, starting at its left edge.
3. \`:popover-open\` is the open state. \`@starting-style\` says from where it comes, otherwise nothing could move in.
4. \`allow-discrete\` keeps the menu visible until the closing movement is over.`, hi: `1. Button aur menu \`popovertarget="menu"\` aur \`id="menu"\` se jude hain. Bas itna hi logic.
2. \`position-area: bottom span-right\` menu ko button ke neeche, uske left kinaare se rakhta hai.
3. \`:popover-open\` khuli haalat hai. \`@starting-style\` batata hai woh kahan se aata hai, warna kuch hil nahi sakta.
4. \`allow-discrete\` menu ko band hone tak dikhaata rehta hai.` } },
    { quiz: [{ q: { en: '? What closes a normal `popover`?', hi: 'Aam `popover` kaise band hota hai?' }, options: [{ en: 'Only a script', hi: 'Sirf script se' }, { en: 'Only its button', hi: 'Sirf apne button se' }, { en: 'A tap outside, the Esc key or its button', hi: 'Bahar tap, Esc key ya apna button' }, { en: 'Nothing', hi: 'Kisi se nahi' }], answer: 2, why: { en: 'With `popover="manual"` it stays until its button closes it.', hi: '`popover="manual"` ho to tab tak khula jab tak button band na kare.' } }] },
    { exercise: { task: { en: 'A hint: the button `?` (`aria-label` `Help`) opens the `div` `tip` with the text `Eight letters or more`.', hi: 'Hint: button `?` (`aria-label` `Help`) `div` `tip` ko khole, text `Eight letters or more`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton popovertarget=\\"tip\\" aria-label=\\"Help\\">?\\u003c/button>\\n\\u003cdiv id=\\"tip\\" popover>Eight letters or more\\u003c/div>");', solution: `<button popovertarget="tip" aria-label="Help">?</button>
<div id="tip" popover>Eight letters or more</div>` } },
    { exercise: { task: { en: 'A message that stays: `popover="manual"` on the `div` `news` with the paragraph `We moved to a new house.` and a button `Close` that hides it (`popovertargetaction="hide"`). Before it a button `News` that opens it.', hi: 'Message jo ruka rahe: `div` `news` par `popover="manual"`, andar paragraph `We moved to a new house.` aur button `Close` jo use chhupaye (`popovertargetaction="hide"`). Usse pehle button `News` jo khole.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton popovertarget=\\"news\\">News\\u003c/button>\\n\\u003cdiv id=\\"news\\" popover=\\"manual\\">\\n  \\u003cp>We moved to a new house.\\u003c/p>\\n  \\u003cbutton popovertarget=\\"news\\" popovertargetaction=\\"hide\\">Close\\u003c/button>\\n\\u003c/div>");', solution: `<button popovertarget="news">News</button>
<div id="news" popover="manual">
  <p>We moved to a new house.</p>
  <button popovertarget="news" popovertargetaction="hide">Close</button>
</div>` } },
    { exercise: { task: { en: 'Tie them: `#b` gets the anchor name `--b`. `#m` gets `position-anchor: --b`, `position-area: bottom`, no margin, and `position-try-fallbacks: flip-block`.', hi: 'Baandho: `#b` ka anchor naam `--b`. `#m` ko `position-anchor: --b`, `position-area: bottom`, margin 0, `position-try-fallbacks: flip-block`.' }, starter: `<button id="b" popovertarget="m">Sort</button>
<div id="m" popover>Newest first</div>`, test: 'return same("\\u003cstyle>\\n  #b { anchor-name: --b; }\\n  #m { position-anchor: --b; position-area: bottom; margin: 0; position-try-fallbacks: flip-block; }\\n\\u003c/style>\\n\\u003cbutton id=\\"b\\" popovertarget=\\"m\\">Sort\\u003c/button>\\n\\u003cdiv id=\\"m\\" popover>Newest first\\u003c/div>");', solution: `<style>
  #b { anchor-name: --b; }
  #m { position-anchor: --b; position-area: bottom; margin: 0; position-try-fallbacks: flip-block; }
</style>
<button id="b" popovertarget="m">Sort</button>
<div id="m" popover>Newest first</div>` } },
    { exercise: { task: { en: 'The dark behind a window: `dialog::backdrop` gets the background `rgb(10 10 30 / 60%)` and `backdrop-filter: blur(4px)`.', hi: 'Window ke peeche andhera: `dialog::backdrop` background `rgb(10 10 30 / 60%)`, `backdrop-filter: blur(4px)`.' }, starter: `<dialog id="d"><p>Delete the photo?</p></dialog>
<button onclick="d.showModal()">Delete</button>`, test: 'return same("\\u003cstyle>\\n  dialog::backdrop { background: rgb(10 10 30 / 60%); backdrop-filter: blur(4px); }\\n\\u003c/style>\\n\\u003cdialog id=\\"d\\">\\u003cp>Delete the photo?\\u003c/p>\\u003c/dialog>\\n\\u003cbutton onclick=\\"d.showModal()\\">Delete\\u003c/button>");', solution: `<style>
  dialog::backdrop { background: rgb(10 10 30 / 60%); backdrop-filter: blur(4px); }
</style>
<dialog id="d"><p>Delete the photo?</p></dialog>
<button onclick="d.showModal()">Delete</button>` } },
  ],
};
