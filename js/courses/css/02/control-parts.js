export default {
  id: 'control-parts',
  title: { en: 'Parts inside of fields and boxes', hi: 'Fields aur box ke andar ke hisse' },
  blocks: [
    { en: 'Boxes like `<details>`, `<select>` or a video have an inside of their own. New pseudo-elements open it for us.', hi: '`<details>`, `<select>` ya video ka apna andar hota hai. Naye pseudo-elements use hamare liye kholte hain.' },
    { exercise: { task: { en: 'The content of an open `details` (`::details-content`) gets the background `#fff7e0` and padding `10px`.', hi: 'Khule `details` ka content (`::details-content`): background `#fff7e0`, padding `10px`.' }, html: `<details open><summary>What is in the box?</summary><p>Buttons, keys, one marble.</p></details>
<select><button><selectedcontent></selectedcontent></button><option>Lotus</option><option>Rose</option></select>
<video src="media/walk.mp4" width="220" controls><track kind="captions" src="media/walk-en.vtt" default></video>
<progress max="10" value="6"></progress>
<input type="range">`, starter: '', test: 'return sheet("details::details-content {\\n  background: #fff7e0;\\n  padding: 10px;\\n}");', solution: `details::details-content {
  background: #fff7e0;
  padding: 10px;
}` } },
    { exercise: { task: { en: 'Switch on the new freely styled select: `appearance: base-select` for `select` and for its list `select::picker(select)`.', hi: 'Naya, khul ke style hone wala select chalu karo: `select` aur uski list `select::picker(select)` par `appearance: base-select`.' }, html: `<details open><summary>What is in the box?</summary><p>Buttons, keys, one marble.</p></details>
<select><button><selectedcontent></selectedcontent></button><option>Lotus</option><option>Rose</option></select>
<video src="media/walk.mp4" width="220" controls><track kind="captions" src="media/walk-en.vtt" default></video>
<progress max="10" value="6"></progress>
<input type="range">`, starter: '', test: 'return sheet("select, select::picker(select) {\\n  appearance: base-select;\\n}");', solution: `select, select::picker(select) {
  appearance: base-select;
}` } },
    { exercise: { task: { en: 'The small arrow of the select (`::picker-icon`) is `crimson`, the tick at the chosen entry (`option::checkmark`) `seagreen`.', hi: 'Select ka chhota arrow (`::picker-icon`) `crimson`, chuni entry ka tick (`option::checkmark`) `seagreen`.' }, html: `<details open><summary>What is in the box?</summary><p>Buttons, keys, one marble.</p></details>
<select><button><selectedcontent></selectedcontent></button><option>Lotus</option><option>Rose</option></select>
<video src="media/walk.mp4" width="220" controls><track kind="captions" src="media/walk-en.vtt" default></video>
<progress max="10" value="6"></progress>
<input type="range">`, starter: '', test: 'return sheet("select::picker-icon {\\n  color: crimson;\\n}\\noption::checkmark {\\n  color: seagreen;\\n}");', solution: `select::picker-icon {
  color: crimson;
}
option::checkmark {
  color: seagreen;
}` } },
    { exercise: { task: { en: 'The captions of the video (`::cue`) are `yellow` on `black`.', hi: 'Video ke captions (`::cue`) `black` par `yellow`.' }, html: `<details open><summary>What is in the box?</summary><p>Buttons, keys, one marble.</p></details>
<select><button><selectedcontent></selectedcontent></button><option>Lotus</option><option>Rose</option></select>
<video src="media/walk.mp4" width="220" controls><track kind="captions" src="media/walk-en.vtt" default></video>
<progress max="10" value="6"></progress>
<input type="range">`, starter: '', test: 'return sheet("video::cue {\\n  color: yellow;\\n  background: black;\\n}");', solution: `video::cue {
  color: yellow;
  background: black;
}` } },
    { exercise: { task: { en: 'Only the bold words in the captions (`::cue(b)`) are `aqua`.', hi: 'Captions ke sirf bold shabd (`::cue(b)`) `aqua`.' }, html: `<details open><summary>What is in the box?</summary><p>Buttons, keys, one marble.</p></details>
<select><button><selectedcontent></selectedcontent></button><option>Lotus</option><option>Rose</option></select>
<video src="media/walk.mp4" width="220" controls><track kind="captions" src="media/walk-en.vtt" default></video>
<progress max="10" value="6"></progress>
<input type="range">`, starter: '', test: 'return sheet("video::cue(b) {\\n  color: aqua;\\n}");', solution: `video::cue(b) {
  color: aqua;
}` } },
    { exercise: { task: { en: 'Old way for Chrome and Safari: the track of the slider (`::-webkit-slider-runnable-track`) is `lightgray`, its knob (`::-webkit-slider-thumb`) `teal`. First `appearance: none` for the input.', hi: 'Chrome aur Safari ka purana tareeka: slider ki patri (`::-webkit-slider-runnable-track`) `lightgray`, knob (`::-webkit-slider-thumb`) `teal`. Pehle input par `appearance: none`.' }, html: `<details open><summary>What is in the box?</summary><p>Buttons, keys, one marble.</p></details>
<select><button><selectedcontent></selectedcontent></button><option>Lotus</option><option>Rose</option></select>
<video src="media/walk.mp4" width="220" controls><track kind="captions" src="media/walk-en.vtt" default></video>
<progress max="10" value="6"></progress>
<input type="range">`, starter: '', test: 'return sheet("input[type=\\"range\\"] {\\n  appearance: none;\\n}\\ninput::-webkit-slider-runnable-track {\\n  background: lightgray;\\n}\\ninput::-webkit-slider-thumb {\\n  background: teal;\\n}");', solution: `input[type="range"] {
  appearance: none;
}
input::-webkit-slider-runnable-track {
  background: lightgray;
}
input::-webkit-slider-thumb {
  background: teal;
}` } },
    { exercise: { task: { en: 'The same for Firefox: `::-moz-range-track` in `lightgray`, `::-moz-range-thumb` in `teal`. Two rules: a browser throws away a whole rule if it does not know one selector in the list.', hi: 'Firefox ke liye wahi: `::-moz-range-track` `lightgray`, `::-moz-range-thumb` `teal`. Do alag rules: list mein ek selector na pata ho to browser poora rule phenk deta hai.' }, html: `<details open><summary>What is in the box?</summary><p>Buttons, keys, one marble.</p></details>
<select><button><selectedcontent></selectedcontent></button><option>Lotus</option><option>Rose</option></select>
<video src="media/walk.mp4" width="220" controls><track kind="captions" src="media/walk-en.vtt" default></video>
<progress max="10" value="6"></progress>
<input type="range">`, starter: '', test: 'return sheet("input::-moz-range-track {\\n  background: lightgray;\\n}\\ninput::-moz-range-thumb {\\n  background: teal;\\n}");', solution: `input::-moz-range-track {
  background: lightgray;
}
input::-moz-range-thumb {
  background: teal;
}` } },
    { exercise: { task: { en: 'The bar of `progress`: `appearance: none`, then `::-webkit-progress-bar` in `#eeeeee` and `::-webkit-progress-value` in `orange`.', hi: '`progress` ki bar: `appearance: none`, phir `::-webkit-progress-bar` `#eeeeee`, `::-webkit-progress-value` `orange`.' }, html: `<details open><summary>What is in the box?</summary><p>Buttons, keys, one marble.</p></details>
<select><button><selectedcontent></selectedcontent></button><option>Lotus</option><option>Rose</option></select>
<video src="media/walk.mp4" width="220" controls><track kind="captions" src="media/walk-en.vtt" default></video>
<progress max="10" value="6"></progress>
<input type="range">`, starter: '', test: 'return sheet("progress {\\n  appearance: none;\\n}\\nprogress::-webkit-progress-bar {\\n  background: #eeeeee;\\n}\\nprogress::-webkit-progress-value {\\n  background: orange;\\n}");', solution: `progress {
  appearance: none;
}
progress::-webkit-progress-bar {
  background: #eeeeee;
}
progress::-webkit-progress-value {
  background: orange;
}` } },
    { exercise: { task: { en: 'And for Firefox: `::-moz-progress-bar` in `orange`.', hi: 'Aur Firefox: `::-moz-progress-bar` `orange`.' }, html: `<details open><summary>What is in the box?</summary><p>Buttons, keys, one marble.</p></details>
<select><button><selectedcontent></selectedcontent></button><option>Lotus</option><option>Rose</option></select>
<video src="media/walk.mp4" width="220" controls><track kind="captions" src="media/walk-en.vtt" default></video>
<progress max="10" value="6"></progress>
<input type="range">`, starter: '', test: 'return sheet("progress::-moz-progress-bar {\\n  background: orange;\\n}");', solution: `progress::-moz-progress-bar {
  background: orange;
}` } },
  ],
};
