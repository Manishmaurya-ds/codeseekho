export default {
  id: 'all-events',
  title: { en: 'The big table of events', hi: 'Events ki badi table' },
  blocks: [
    { en: `An **event** is something that happens on the page. HTML can answer in the tag (\`onclick="…"\`) or in a script (\`addEventListener('click', …)\`). In the script the name has no \`on\`.

| Group | Events |
|---|---|
| Mouse | \`click\`, \`dblclick\`, \`mousedown\`, \`mouseup\`, \`mousemove\`, \`mouseover\`, \`mouseout\`, \`mouseenter\`, \`mouseleave\`, \`wheel\`, \`contextmenu\` (right click) |
| Finger, pen and mouse together | \`pointerdown\`, \`pointermove\`, \`pointerup\`, \`pointercancel\` |
| Only fingers | \`touchstart\`, \`touchmove\`, \`touchend\` |
| Keys | \`keydown\`, \`keyup\` |
| Forms | \`input\` (every letter), \`change\` (when finished), \`focus\`, \`blur\`, \`select\`, \`submit\`, \`reset\`, \`invalid\` |
| Clipboard | \`copy\`, \`cut\`, \`paste\` |
| Drag and drop | \`dragstart\`, \`drag\`, \`dragenter\`, \`dragover\`, \`dragleave\`, \`drop\`, \`dragend\` |
| Sound and film | \`play\`, \`pause\`, \`ended\`, \`timeupdate\`, \`volumechange\`, \`canplay\`, \`loadedmetadata\`, \`waiting\`, \`ratechange\`, \`seeking\` |
| The window | \`load\`, \`DOMContentLoaded\`, \`resize\`, \`scroll\`, \`beforeunload\`, \`pagehide\`, \`pageshow\`, \`online\`, \`offline\`, \`hashchange\`, \`popstate\`, \`storage\`, \`message\`, \`error\` |
| Printing | \`beforeprint\`, \`afterprint\` |
| Other | \`toggle\` (\`details\`, popover), \`close\` and \`cancel\` (\`dialog\`), \`transitionend\`, \`animationend\`, \`fullscreenchange\` |

Do not use \`unload\`: browsers are switching it off, and phones never fired it reliably. Take \`pagehide\`.`, hi: `**Event** yaani page par kuch hua. HTML tag mein jawab de sakta hai (\`onclick="…"\`) ya script mein (\`addEventListener('click', …)\`). Script mein naam ke aage \`on\` nahi hota.

| Group | Events |
|---|---|
| Mouse | \`click\`, \`dblclick\`, \`mousedown\`, \`mouseup\`, \`mousemove\`, \`mouseover\`, \`mouseout\`, \`mouseenter\`, \`mouseleave\`, \`wheel\`, \`contextmenu\` (right click) |
| Ungli, pen aur mouse saath | \`pointerdown\`, \`pointermove\`, \`pointerup\`, \`pointercancel\` |
| Sirf ungli | \`touchstart\`, \`touchmove\`, \`touchend\` |
| Keys | \`keydown\`, \`keyup\` |
| Forms | \`input\` (har akshar), \`change\` (khatam hone par), \`focus\`, \`blur\`, \`select\`, \`submit\`, \`reset\`, \`invalid\` |
| Clipboard | \`copy\`, \`cut\`, \`paste\` |
| Drag and drop | \`dragstart\`, \`drag\`, \`dragenter\`, \`dragover\`, \`dragleave\`, \`drop\`, \`dragend\` |
| Awaaz aur film | \`play\`, \`pause\`, \`ended\`, \`timeupdate\`, \`volumechange\`, \`canplay\`, \`loadedmetadata\`, \`waiting\`, \`ratechange\`, \`seeking\` |
| Window | \`load\`, \`DOMContentLoaded\`, \`resize\`, \`scroll\`, \`beforeunload\`, \`pagehide\`, \`pageshow\`, \`online\`, \`offline\`, \`hashchange\`, \`popstate\`, \`storage\`, \`message\`, \`error\` |
| Print | \`beforeprint\`, \`afterprint\` |
| Baaki | \`toggle\` (\`details\`, popover), \`close\` aur \`cancel\` (\`dialog\`), \`transitionend\`, \`animationend\`, \`fullscreenchange\` |

\`unload\` mat lo: browsers ise band kar rahe hain, aur phone par ye kabhi pakka nahi chala. \`pagehide\` lo.` },
    { title: { en: 'Watch the events live', hi: 'Events ko live dekho' }, code: `<style>
  #box { padding: 40px 20px; border-radius: 16px; background: #1b2a49; color: white; text-align: center; touch-action: none; user-select: none; }
  #list { height: 150px; overflow: auto; font: 14px/1.6 monospace; }
</style>
<div id="box" tabindex="0">Click me, touch me, scroll over me, press a key</div>
<pre id="list"></pre>
<script>
  const names = ['click', 'dblclick', 'pointerdown', 'pointerup', 'mouseenter', 'mouseleave', 'wheel', 'contextmenu', 'keydown', 'focus', 'blur'];
  for (const name of names) {
    box.addEventListener(name, (e) => {
      list.textContent = name + (e.key ? ' ' + e.key : '') + '\\n' + list.textContent.slice(0, 600);
    });
  }
</script>` },
    { how: { en: `1. \`tabindex="0"\` lets the box take the focus, otherwise it would never get key events.
2. The loop gives the box eleven listeners, one for each name in the list.
3. Every listener writes its name on top of the list. For keys, \`e.key\` says which key it was.
4. One tap fires several events: \`pointerdown\`, \`pointerup\`, \`click\`. Try it.`, hi: `1. \`tabindex="0"\` se box ko focus mil sakta hai, warna key events kabhi nahi aate.
2. Loop box ko gyarah listener deta hai, list ke har naam ke liye ek.
3. Har listener apna naam list ke upar likhta hai. Keys mein \`e.key\` batata hai kaunsi key thi.
4. Ek tap se kai events aate hain: \`pointerdown\`, \`pointerup\`, \`click\`. Karke dekho.` } },
    { h: { en: 'Three useful extras', hi: 'Teen kaam ki baatein' } },
    { en: `- \`{ once: true }\` as the third value: the listener works one time and then disappears.
- \`event.preventDefault()\` stops what the browser would do by itself: following a link, sending a form, showing the right-click menu.
- \`removeEventListener('click', fn)\` takes a listener away. It needs the same function, so the function must have a name.`, hi: `- Teesri value \`{ once: true }\`: listener ek baar chalta hai, phir gayab.
- \`event.preventDefault()\` browser ka apna kaam rokta hai: link kholna, form bhejna, right-click menu dikhana.
- \`removeEventListener('click', fn)\` listener hataata hai. Use wahi function chahiye, isliye function ka naam hona zaroori hai.` },
    { quiz: [{ q: { en: '? What is the name of the event for a right click?', hi: 'Right click ke event ka naam?' }, options: ['`rightclick`', '`contextmenu`', '`dblclick`', '`menu`'], answer: 1, why: { en: 'The browser opens its context menu, therefore the name.', hi: 'Browser context menu kholta hai, isliye ye naam.' } }, { q: { en: '? Which event fires after every single letter in a field?', hi: 'Field mein har ek akshar ke baad kaunsa event aata hai?' }, options: ['`change`', '`blur`', '`input`', '`submit`'], answer: 2, why: { en: '`change` waits until you leave the field.', hi: '`change` field chhodne tak rukta hai.' } }, { q: { en: '? What does `{ once: true }` do?', hi: '`{ once: true }` kya karta hai?' }, options: [{ en: 'Runs the function at once', hi: 'Function turant chalata hai' }, { en: 'Removes the listener after its first run', hi: 'Pehli baar chalne ke baad listener hata deta hai' }, { en: 'Allows only one listener per page', hi: 'Page par ek hi listener chalne deta hai' }, { en: 'Runs it once every second', hi: 'Har second ek baar chalata hai' }], answer: 1, why: { en: 'Good for "click to start".', hi: '"Shuru karne ke liye click" mein kaam aata hai.' } }, { q: { en: '? The internet connection is gone. Which event does the window get?', hi: 'Internet chala gaya. Window ko kaunsa event milta hai?' }, options: ['`error`', '`pagehide`', '`offline`', '`storage`'], answer: 2, why: { en: 'When it is back, `online` follows.', hi: 'Wapas aane par `online` aata hai.' } }] },
    { exercise: { task: { en: 'No right-click menu on the picture `photos/ring.jpg` (`Gold ring`): add `oncontextmenu="return false"`. (It keeps nobody from saving the picture, it only makes it less easy.)', hi: 'Picture `photos/ring.jpg` (`Gold ring`) par right-click menu nahi: `oncontextmenu="return false"` lagao. (Isse koi picture save karne se nahi rukta, bas thoda mushkil hota hai.)' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"photos/ring.jpg\\" alt=\\"Gold ring\\" oncontextmenu=\\"return false\\">");', solution: '<img src="photos/ring.jpg" alt="Gold ring" oncontextmenu="return false">' } },
    { exercise: { task: { en: '`mousemove`: when the mouse moves over `#pad`, `#out` shows the place as `x, y` (`event.clientX` and `event.clientY`).', hi: '`mousemove`: `#pad` par mouse chale to `#out` jagah `x, y` dikhaye (`event.clientX` aur `event.clientY`).' }, starter: `<div id="pad" style="height: 150px; background: #dce6ff">Move here</div>
<p id="out"></p>
<script>

</script>`, test: `return ck([["js:($('#pad').dispatchEvent(new MouseEvent('mousemove', { clientX: 12, clientY: 34, bubbles: true })), /^12\\\\s*,\\\\s*34$/.test($('#out').textContent.trim()))","At the place 12, 34 the paragraph should say: 12, 34","Jagah 12, 34 par paragraph mein 12, 34 likha ho"]]);`, solution: `<div id="pad" style="height: 150px; background: #dce6ff">Move here</div>
<p id="out"></p>
<script>
  pad.addEventListener('mousemove', (event) => {
    out.textContent = event.clientX + ', ' + event.clientY;
  });
</script>` } },
    { exercise: { task: { en: '`wheel`: turning the wheel over `#n` counts. Down (`event.deltaY > 0`) adds 1, up takes 1 away. Stop the page from scrolling with `preventDefault()`.', hi: '`wheel`: `#n` par wheel ghumane se ginti. Neeche (`event.deltaY > 0`) 1 jodo, upar 1 ghatao. `preventDefault()` se page ko scroll hone se roko.' }, starter: `<p id="n" style="font-size: 60px">0</p>
<script>

</script>`, test: `return ck([["js:(() => { const a = Number($('#n').textContent); $('#n').dispatchEvent(new WheelEvent('wheel', { deltaY: 50, bubbles: true, cancelable: true })); return Number($('#n').textContent) === a + 1; })()","Turning down should add 1.","Neeche ghumane par 1 judna chahiye."],["js:(() => { const a = Number($('#n').textContent); $('#n').dispatchEvent(new WheelEvent('wheel', { deltaY: -50, bubbles: true, cancelable: true })); return Number($('#n').textContent) === a - 1; })()","Turning up should take 1 away.","Upar ghumane par 1 ghatna chahiye."],["js:(() => { const e = new WheelEvent('wheel', { deltaY: 50, bubbles: true, cancelable: true }); $('#n').dispatchEvent(e); return e.defaultPrevented; })()","Call event.preventDefault() so that the page stays still.","event.preventDefault() lagao taaki page na hile."]]);`, solution: `<p id="n" style="font-size: 60px">0</p>
<script>
  n.addEventListener('wheel', (event) => {
    event.preventDefault();
    n.textContent = Number(n.textContent) + (event.deltaY > 0 ? 1 : -1);
  });
</script>` } },
    { exercise: { task: { en: '`copy`: when somebody copies from the page, `#note` says `Copied!`. Listen on `document`.', hi: '`copy`: page se copy karne par `#note` mein `Copied!` aaye. `document` par suno.' }, starter: `<p>Coupon: DIWALI20</p>
<p id="note"></p>
<script>

</script>`, test: `return ck([["js:($('p').dispatchEvent(new Event('copy', { bubbles: true })), $('#note').textContent.trim() === 'Copied!')","After copying there should be: Copied!","Copy karne ke baad Copied! aana chahiye"]]);`, solution: `<p>Coupon: DIWALI20</p>
<p id="note"></p>
<script>
  document.addEventListener('copy', () => {
    note.textContent = 'Copied!';
  });
</script>` } },
    { exercise: { task: { en: '`paste`: people paste a card number with spaces. After pasting into `#card`, take all spaces away. (Wait with `setTimeout(…, 0)` until the text is in the field.)', hi: '`paste`: log spaces ke saath number paste karte hain. `#card` mein paste ke baad saare space hatao. (`setTimeout(…, 0)` se ruko jab tak text field mein aa jaaye.)' }, starter: `<input id="card" aria-label="Customer number">
<script>

</script>`, test: `return ck([["src:/['\\"]paste['\\"]|onpaste/","Listen for the event paste.","paste event suno."],["src:/setTimeout/","Wait with setTimeout until the text has arrived.","setTimeout se ruko jab tak text aa jaaye."],["src:/replace(All)?\\\\(|split\\\\(/","Take the spaces away, for example with replaceAll(' ', '').","Space hatao, jaise replaceAll(' ', '') se."]]);`, solution: `<input id="card" aria-label="Customer number">
<script>
  card.addEventListener('paste', () => {
    setTimeout(() => { card.value = card.value.replaceAll(' ', ''); }, 0);
  });
</script>` } },
    { exercise: { task: { en: '`toggle`: when the `details` opens, the `summary` says `Less`. When it closes, it says `More`.', hi: '`toggle`: `details` khule to `summary` mein `Less`, band ho to `More`.' }, starter: `<details id="d">
  <summary>More</summary>
  <p>Open from 9 to 6.</p>
</details>
<script>

</script>`, test: `return ck([["js:($('#d').open = true, $('#d').dispatchEvent(new Event('toggle')), $('summary').textContent.trim() === 'Less')","Opened, the summary should say Less.","Khulne par summary mein Less ho."],["js:($('#d').open = false, $('#d').dispatchEvent(new Event('toggle')), $('summary').textContent.trim() === 'More')","Closed, the summary should say More.","Band hone par summary mein More ho."]]);`, solution: `<details id="d">
  <summary>More</summary>
  <p>Open from 9 to 6.</p>
</details>
<script>
  d.addEventListener('toggle', () => {
    d.querySelector('summary').textContent = d.open ? 'Less' : 'More';
  });
</script>` } },
    { exercise: { task: { en: '`online` and `offline`: `#net` says `No connection` when the internet goes and `Connected` when it is back.', hi: '`online` aur `offline`: internet jaaye to `#net` mein `No connection`, wapas aaye to `Connected`.' }, starter: `<p id="net">Connected</p>
<script>

</script>`, test: `return ck([["js:(window.dispatchEvent(new Event('offline')), $('#net').textContent.trim() === 'No connection')","After offline: No connection","offline ke baad: No connection"],["js:(window.dispatchEvent(new Event('online')), $('#net').textContent.trim() === 'Connected')","After online: Connected","online ke baad: Connected"]]);`, solution: `<p id="net">Connected</p>
<script>
  window.addEventListener('offline', () => { net.textContent = 'No connection'; });
  window.addEventListener('online', () => { net.textContent = 'Connected'; });
</script>` } },
    { exercise: { task: { en: '`beforeunload`: an unsaved text must not get lost. When `#text` is not empty, call `event.preventDefault()`, and the browser asks before the page is left.', hi: '`beforeunload`: bina save kiya text kho na jaaye. `#text` khaali na ho to `event.preventDefault()` karo, tab browser page chhodne se pehle poochhta hai.' }, starter: `<textarea id="text" aria-label="Your story"></textarea>
<script>

</script>`, test: `return ck([["js:(() => { $('#text').value = 'Hi'; const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; })()","With a text in the field the browser should ask.","Field mein text ho to browser ko poochhna chahiye."],["js:(() => { $('#text').value = ''; const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); return !e.defaultPrevented; })()","With an empty field nobody should be asked.","Field khaali ho to kuch mat poochho."]]);`, solution: `<textarea id="text" aria-label="Your story"></textarea>
<script>
  window.addEventListener('beforeunload', (event) => {
    if (text.value) event.preventDefault();
  });
</script>` } },
    { exercise: { task: { en: '`afterprint`: when the print window has closed, `#thanks` becomes visible (its `hidden` goes away).', hi: '`afterprint`: print window band hone ke baad `#thanks` dikhne lage (uska `hidden` hat jaaye).' }, starter: `<button onclick="print()">Print</button>
<p id="thanks" hidden>Your PDF is ready.</p>
<script>

</script>`, test: `return ck([["js:$('#thanks').hidden","At the start the line must be hidden.","Shuru mein line chhupi ho."],["js:(window.dispatchEvent(new Event('afterprint')), !$('#thanks').hidden)","After printing the line should appear.","Print ke baad line dikhni chahiye."]]);`, solution: `<button onclick="print()">Print</button>
<p id="thanks" hidden>Your PDF is ready.</p>
<script>
  window.addEventListener('afterprint', () => { thanks.hidden = false; });
</script>` } },
    { exercise: { task: { en: '`volumechange`: `#v` shows the volume of the player in percent, for example `50%`.', hi: '`volumechange`: `#v` player ka volume percent mein dikhaye, jaise `50%`.' }, starter: `<audio id="a" controls src="media/tune.mp3"></audio>
<p id="v">100%</p>
<script>

</script>`, test: `return ck([["js:($('#a').volume = 0.3, $('#a').dispatchEvent(new Event('volumechange')), /^30\\\\s?%$/.test($('#v').textContent.trim()))","With the volume 0.3 there should be 30%","Volume 0.3 par 30% aana chahiye"]]);`, solution: `<audio id="a" controls src="media/tune.mp3"></audio>
<p id="v">100%</p>
<script>
  a.addEventListener('volumechange', () => {
    v.textContent = Math.round(a.volume * 100) + '%';
  });
</script>` } },
    { exercise: { task: { en: '`invalid`: when the form is sent without a name, `#hint` appears. Use the attribute `oninvalid` on the field: `hint.hidden = false`.', hi: '`invalid`: naam ke bina form bhejne par `#hint` dikhe. Field par attribute `oninvalid` lagao: `hint.hidden = false`.' }, starter: `<form>
  <input name="name" aria-label="Name" required>
  <button>Send</button>
</form>
<p id="hint" hidden>Please tell us your name.</p>`, test: `return ck([["js:($('form').checkValidity(), !$('#hint').hidden)","When the empty field is checked, the hint should appear.","Khaali field check hone par hint dikhna chahiye."]]);`, solution: `<form>
  <input name="name" aria-label="Name" required oninvalid="hint.hidden = false">
  <button>Send</button>
</form>
<p id="hint" hidden>Please tell us your name.</p>` } },
    { exercise: { task: { en: '`{ once: true }`: the first click on `#gift` changes its text to `10% off!`. Later clicks do nothing. Count the runs in `runs`.', hi: '`{ once: true }`: `#gift` par pehla click text ko `10% off!` kare. Baad ke click kuch na karein. `runs` mein ginti rakho.' }, starter: `<button id="gift">Open the gift</button>
<script>
  let runs = 0;

</script>`, test: `return ck([["js:($('#gift').click(), $('#gift').click(), $('#gift').textContent.trim() === '10% off!')","The first click should write 10% off!","Pehla click 10% off! likhe"],["js:runs === 1","Two clicks, but the function may run only once.","Do click, par function ek hi baar chale."]]);`, solution: `<button id="gift">Open the gift</button>
<script>
  let runs = 0;
  gift.addEventListener('click', () => {
    runs++;
    gift.textContent = '10% off!';
  }, { once: true });
</script>` } },
    { exercise: { task: { en: '`removeEventListener`: `#plus` counts clicks. When the number reaches 3, take the listener away.', hi: '`removeEventListener`: `#plus` click ginta hai. Number 3 hone par listener hata do.' }, starter: `<button id="plus">0</button>
<script>

</script>`, test: `return ck([["js:($('#plus').click(), $('#plus').click(), $('#plus').textContent.trim() === '2')","After two clicks there should be 2.","Do click ke baad 2 ho."],["js:($('#plus').click(), $('#plus').click(), $('#plus').click(), $('#plus').textContent.trim() === '3')","It should stop at 3.","3 par rukna chahiye."]]);`, solution: `<button id="plus">0</button>
<script>
  function count() {
    plus.textContent = Number(plus.textContent) + 1;
    if (plus.textContent === '3') plus.removeEventListener('click', count);
  }
  plus.addEventListener('click', count);
</script>` } },
    { exercise: { task: { en: 'One listener for a whole list: a click on any `li` in `#menu` writes its text into `#pick`. Listen on `#menu` and use `event.target`.', hi: 'Poori list ke liye ek listener: `#menu` ke kisi bhi `li` par click uska text `#pick` mein likhe. `#menu` par suno, `event.target` lo.' }, starter: `<ul id="menu"><li>Dosa</li><li>Idli</li><li>Vada</li></ul>
<p id="pick"></p>
<script>

</script>`, test: `return ck([["js:($$('#menu li')[1].click(), $('#pick').textContent.trim() === 'Idli')","A click on Idli should write Idli.","Idli par click se Idli likha jaaye."],["js:(() => { const li = document.createElement('li'); li.textContent = 'Upma'; $('#menu').append(li); li.click(); return $('#pick').textContent.trim() === 'Upma'; })()","It should also work for a new li: listen on #menu.","Naye li par bhi chalna chahiye: #menu par suno."]]);`, solution: `<ul id="menu"><li>Dosa</li><li>Idli</li><li>Vada</li></ul>
<p id="pick"></p>
<script>
  menu.addEventListener('click', (event) => {
    if (event.target.matches('li')) pick.textContent = event.target.textContent;
  });
</script>` } },
  ],
};
