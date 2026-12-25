export default {
  id: 'own-checkboxes',
  title: { en: 'Checkboxes, switches, stars', hi: 'Checkbox, switch, taare' },
  blocks: [
    { en: '`appearance: none` takes the look of the browser away; what remains is an empty box that you paint yourself. `accent-color` is the easy way if only the colour should change.', hi: '`appearance: none` browser ka look hata deta hai; bachta hai khaali box jise khud rango. Sirf rang badalna ho to `accent-color` aasaan hai.' },
    { title: { en: 'A switch from a checkbox', hi: 'Checkbox se switch' }, code: `.switch {
  appearance: none;
  position: relative;
  width: 58px; height: 32px;
  border-radius: 16px;
  background: #c4cbd8;
  transition: background 0.3s;
}
.switch::before {
  content: "";
  position: absolute; left: 4px; top: 4px;
  width: 24px; height: 24px;
  border-radius: 50%;
  background: white;
  transition: translate 0.3s;
}
.switch:checked { background: seagreen; }
.switch:checked::before { translate: 26px 0; }`, html: `<style data-cs>
@layer base {
  .row { display: flex; align-items: center; gap: 10px; margin: 12px 0; font: 18px system-ui; }
}
</style>
<label class="row"><input type="checkbox" class="box" checked> Paper bag</label>
<label class="row"><input type="checkbox" class="switch"> Dark mode</label>
<label class="row"><input type="radio" name="r" class="dot" checked> Small</label>` },
    { how: { en: 'The box is the rail, `::before` is the knob. `:checked` paints the rail and pushes the knob. It is still a real checkbox: Tab and Space work.', hi: 'Box patri hai, `::before` knob. `:checked` patri rangta aur knob khiskata hai. Ab bhi asli checkbox: Tab aur Space chalte hain.' } },
    { exercise: { task: { en: 'The simplest way: all checkboxes and radios are `28px` by `28px` and `crimson` (`accent-color`): use `input`.', hi: 'Sabse aasaan: saare checkbox aur radio `28px` × `28px`, `crimson` (`accent-color`): `input` use karo.' }, html: `<style data-cs>
@layer base {
  .row { display: flex; align-items: center; gap: 10px; margin: 12px 0; font: 18px system-ui; }
}
</style>
<label class="row"><input type="checkbox" class="box" checked> Paper bag</label>
<label class="row"><input type="checkbox" class="switch"> Dark mode</label>
<label class="row"><input type="radio" name="r" class="dot" checked> Small</label>`, starter: '', test: 'return sheet("input {\\n  width: 28px;\\n  height: 28px;\\n  accent-color: crimson;\\n}");', solution: `input {
  width: 28px;
  height: 28px;
  accent-color: crimson;
}` } },
    { exercise: { task: { en: '`.box`: no browser look, `28px` by `28px`, border `3px solid navy`, corners `8px`; ticked it is `navy` with a white tick: `.box:checked::before` with `content: "✓"` in `white`.', hi: '`.box`: browser look nahi, `28px` × `28px`, border `3px solid navy`, kone `8px`; tick hone par `navy`, safed tick: `.box:checked::before`, `content: "✓"`, `white`.' }, html: `<style data-cs>
@layer base {
  .row { display: flex; align-items: center; gap: 10px; margin: 12px 0; font: 18px system-ui; }
}
</style>
<label class="row"><input type="checkbox" class="box" checked> Paper bag</label>
<label class="row"><input type="checkbox" class="switch"> Dark mode</label>
<label class="row"><input type="radio" name="r" class="dot" checked> Small</label>`, starter: '', test: 'return sheet(".box {\\n  appearance: none;\\n  width: 28px;\\n  height: 28px;\\n  border: 3px solid navy;\\n  border-radius: 8px;\\n}\\n.box:checked {\\n  background: navy;\\n}\\n.box:checked::before {\\n  content: \\"✓\\";\\n  color: white;\\n}");', solution: `.box {
  appearance: none;
  width: 28px;
  height: 28px;
  border: 3px solid navy;
  border-radius: 8px;
}
.box:checked {
  background: navy;
}
.box:checked::before {
  content: "✓";
  color: white;
}` } },
    { exercise: { task: { en: '`.dot`: no browser look, `28px` by `28px`, round, border `3px solid teal`; chosen it shows a dot: ground `radial-gradient(teal 45%, transparent 50%)`.', hi: '`.dot`: browser look nahi, `28px` × `28px`, gol, border `3px solid teal`; chuna ho to dot: zameen `radial-gradient(teal 45%, transparent 50%)`.' }, html: `<style data-cs>
@layer base {
  .row { display: flex; align-items: center; gap: 10px; margin: 12px 0; font: 18px system-ui; }
}
</style>
<label class="row"><input type="checkbox" class="box" checked> Paper bag</label>
<label class="row"><input type="checkbox" class="switch"> Dark mode</label>
<label class="row"><input type="radio" name="r" class="dot" checked> Small</label>`, starter: '', test: 'return sheet(".dot {\\n  appearance: none;\\n  width: 28px;\\n  height: 28px;\\n  border: 3px solid teal;\\n  border-radius: 50%;\\n}\\n.dot:checked {\\n  background: radial-gradient(teal 45%, transparent 50%);\\n}");', solution: `.dot {
  appearance: none;
  width: 28px;
  height: 28px;
  border: 3px solid teal;
  border-radius: 50%;
}
.dot:checked {
  background: radial-gradient(teal 45%, transparent 50%);
}` } },
  ],
};
