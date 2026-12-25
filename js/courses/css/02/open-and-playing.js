export default {
  id: 'open-and-playing',
  title: { en: 'Open, on top, playing', hi: 'Khula, sabse upar, chalta hua' },
  blocks: [
    { en: 'Boxes that open, windows on top of the page and players have states of their own.', hi: 'Khulne wale box, page ke upar ki window aur player ki apni haalatein hoti hain.' },
    { exercise: { task: { en: 'Open `details` get the background `lightcyan` (`details[open]` or the newer `details:open`).', hi: 'Khule `details` ka background `lightcyan` (`details[open]` ya naya `details:open`).' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: `return ck(["loose",["js:getComputedStyle($$('details')[0]).backgroundColor === 'rgb(224, 255, 255)' && getComputedStyle($$('details')[1]).backgroundColor !== 'rgb(224, 255, 255)'","Only the open box should be lightcyan","Sirf khula box lightcyan ho"]]);`, solution: `details:open {
  background: lightcyan;
}` } },
    { exercise: { task: { en: 'The popover, while it is open (`:popover-open`), has `border: 2px solid teal`.', hi: 'Popover jab khula ho (`:popover-open`): `border: 2px solid teal`.' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: 'return sheet("#tip:popover-open {\\n  border: 2px solid teal;\\n}");', solution: `#tip:popover-open {
  border: 2px solid teal;
}` } },
    { exercise: { task: { en: 'A `dialog` opened with `showModal()` is `:modal`: give it `border-radius: 24px`.', hi: '`showModal()` se khula `dialog` `:modal` hai: use `border-radius: 24px`.' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: 'return sheet("dialog:modal {\\n  border-radius: 24px;\\n}");', solution: `dialog:modal {
  border-radius: 24px;
}` } },
    { exercise: { task: { en: 'The page behind it is its `::backdrop`: `background: rgb(0 0 0 / 60%)`.', hi: 'Uske peeche ka page `::backdrop` hai: `background: rgb(0 0 0 / 60%)`.' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: 'return sheet("dialog::backdrop {\\n  background: rgb(0 0 0 / 60%);\\n}");', solution: `dialog::backdrop {
  background: rgb(0 0 0 / 60%);
}` } },
    { exercise: { task: { en: 'While the video plays (`:playing`), it gets `outline: 4px solid seagreen`; while it is paused (`:paused`), `opacity: 0.7`.', hi: 'Video chalte waqt (`:playing`) `outline: 4px solid seagreen`; ruka ho (`:paused`) to `opacity: 0.7`.' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: 'return sheet("video:playing {\\n  outline: 4px solid seagreen;\\n}\\nvideo:paused {\\n  opacity: 0.7;\\n}");', solution: `video:playing {
  outline: 4px solid seagreen;
}
video:paused {
  opacity: 0.7;
}` } },
    { exercise: { task: { en: 'A player without sound (`:muted`) gets `border: 3px dashed gray`.', hi: 'Bina awaaz ka player (`:muted`): `border: 3px dashed gray`.' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: 'return sheet("video:muted {\\n  border: 3px dashed gray;\\n}");', solution: `video:muted {
  border: 3px dashed gray;
}` } },
    { exercise: { task: { en: 'An element that fills the whole screen (`:fullscreen`) gets `background: black`.', hi: 'Jo element poori screen bhare (`:fullscreen`) uska `background: black`.' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: 'return sheet(":fullscreen {\\n  background: black;\\n}");', solution: `:fullscreen {
  background: black;
}` } },
    { exercise: { task: { en: 'A video in its own small window (`:picture-in-picture`) is almost invisible on the page: `opacity: 0.2`.', hi: 'Apni chhoti window wala video (`:picture-in-picture`) page par lagbhag gayab: `opacity: 0.2`.' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: 'return sheet("video:picture-in-picture {\\n  opacity: 0.2;\\n}");', solution: `video:picture-in-picture {
  opacity: 0.2;
}` } },
    { en: `| State | True while |
|---|---|
| \`:seeking\` | the player jumps to another place |
| \`:buffering\` | it plays, but waits for data |
| \`:stalled\` | it waits and no data comes at all |
| \`:volume-locked\` | the page may not change the volume (iPhone) |`, hi: `| State | Kab sach |
|---|---|
| \`:seeking\` | player doosri jagah jump kar raha hai |
| \`:buffering\` | chal raha hai par data ka intezaar |
| \`:stalled\` | intezaar, aur data aa hi nahi raha |
| \`:volume-locked\` | page volume nahi badal sakta (iPhone) |` },
    { exercise: { task: { en: 'While the player waits for data, it is grey: one rule for `video:buffering` and `video:stalled` with `filter: grayscale(1)`.', hi: 'Data ke intezaar mein player grey: `video:buffering` aur `video:stalled` ke liye ek rule, `filter: grayscale(1)`.' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: 'return sheet("video:buffering, video:stalled {\\n  filter: grayscale(1);\\n}");', solution: `video:buffering, video:stalled {
  filter: grayscale(1);
}` } },
    { exercise: { task: { en: 'While it jumps (`:seeking`), the mouse shows waiting: `cursor: wait`.', hi: 'Jump ke waqt (`:seeking`) mouse intezaar dikhaye: `cursor: wait`.' }, html: `<details open><summary>Way</summary><p>Behind the station.</p></details>
<details><summary>Price</summary><p>Ask the cat.</p></details>
<button popovertarget="tip">Tip</button><div id="tip" popover>Come before nine.</div>
<dialog><p>Really leave?</p></dialog>
<video src="media/walk.mp4" width="200" muted controls></video>`, starter: '', test: 'return sheet("video:seeking {\\n  cursor: wait;\\n}");', solution: `video:seeking {
  cursor: wait;
}` } },
  ],
};
