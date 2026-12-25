export default {
  id: 'form-fields',
  title: { en: 'Fields that fit your page', hi: 'Field jo tumhare page mein jachen' },
  blocks: [
    { en: 'Browsers give fields their own font and look. First line of every form: `font: inherit`. Then air, a clear border, and a strong focus.', hi: 'Browser fields ko apna font aur look deta hai. Har form ki pehli line: `font: inherit`. Phir hawa, saaf border, tez focus.' },
    { title: { en: 'Four lines that repair every form', hi: 'Chaar lines jo har form theek karein' }, code: `input, textarea, select, button { font: inherit; }
label { display: grid; gap: 6px; margin-bottom: 16px; }
.f { padding: 12px 14px; border: 2px solid #c8d0e0; border-radius: 12px; }
.f:focus { outline: 3px solid #a9bdf5; border-color: #3a5bd9; }`, html: '<form><label>Your name <input class="f" value="Asha"></label><label>Message <textarea class="f">Please knock.</textarea></label><label>Room <select class="f"><option>Lotus</option><option>Rose</option></select></label><button>Send</button></form>' },
    { how: { en: 'The label is a small grid: the word above, the field below. In focus the border gets the main colour, and a light ring shows from far away where you are.', hi: 'Label chhota grid: shabd upar, field neeche. Focus par border mukhya rang, aur halki ring door se dikhati hai kahan ho.' } },
    { exercise: { task: { en: 'All fields: font inherit, full width counting with border (`border-box`), padding `14px`, no border, ground `#eef1f7`, corners `14px`.', hi: 'Saari fields: font inherit, poori chaudai border ginkar (`border-box`), padding `14px`, bina border, zameen `#eef1f7`, kone `14px`.' }, html: '<form><label>Your name <input class="f" value="Asha"></label><label>Message <textarea class="f">Please knock.</textarea></label><label>Room <select class="f"><option>Lotus</option><option>Rose</option></select></label><button>Send</button></form>', starter: '', test: 'return sheet(".f {\\n  font: inherit;\\n  width: 100%;\\n  box-sizing: border-box;\\n  padding: 14px;\\n  border: 0;\\n  background: #eef1f7;\\n  border-radius: 14px;\\n}");', solution: `.f {
  font: inherit;
  width: 100%;
  box-sizing: border-box;
  padding: 14px;
  border: 0;
  background: #eef1f7;
  border-radius: 14px;
}` } },
    { exercise: { task: { en: 'Only a line below, like on paper: border 0, below `2px solid black`; in focus the line is `crimson` and the outline is gone (the line is the sign now).', hi: 'Sirf neeche line, kaagaz jaisi: border 0, neeche `2px solid black`; focus par line `crimson` aur outline nahi (ab line hi nishaan hai).' }, html: '<form><label>Your name <input class="f" value="Asha"></label><label>Message <textarea class="f">Please knock.</textarea></label><label>Room <select class="f"><option>Lotus</option><option>Rose</option></select></label><button>Send</button></form>', starter: '', test: 'return sheet(".f {\\n  border: 0;\\n  border-bottom: 2px solid black;\\n}\\n.f:focus {\\n  border-bottom-color: crimson;\\n  outline: none;\\n}");', solution: `.f {
  border: 0;
  border-bottom: 2px solid black;
}
.f:focus {
  border-bottom-color: crimson;
  outline: none;
}` } },
    { exercise: { task: { en: 'The blinking line in the fields is `crimson` (`caret-color`).', hi: 'Fields ki jhapakti line `crimson` (`caret-color`).' }, html: '<form><label>Your name <input class="f" value="Asha"></label><label>Message <textarea class="f">Please knock.</textarea></label><label>Room <select class="f"><option>Lotus</option><option>Rose</option></select></label><button>Send</button></form>', starter: '', test: 'return sheet(".f {\\n  caret-color: crimson;\\n}");', solution: `.f {
  caret-color: crimson;
}` } },
    { exercise: { task: { en: 'The blinking line is a block that does not blink: `caret-shape: block`, `caret-animation: manual`.', hi: 'Jhapakti line block jaisi, bina jhapke: `caret-shape: block`, `caret-animation: manual`.' }, html: '<form><label>Your name <input class="f" value="Asha"></label><label>Message <textarea class="f">Please knock.</textarea></label><label>Room <select class="f"><option>Lotus</option><option>Rose</option></select></label><button>Send</button></form>', starter: '', test: 'return sheet(".f {\\n  caret-shape: block;\\n  caret-animation: manual;\\n}");', solution: `.f {
  caret-shape: block;
  caret-animation: manual;
}` } },
    { exercise: { task: { en: 'All three in the short form: `caret: crimson manual block`.', hi: 'Teeno chhote roop mein: `caret: crimson manual block`.' }, html: '<form><label>Your name <input class="f" value="Asha"></label><label>Message <textarea class="f">Please knock.</textarea></label><label>Room <select class="f"><option>Lotus</option><option>Rose</option></select></label><button>Send</button></form>', starter: '', test: 'return sheet(".f {\\n  caret: crimson manual block;\\n}");', solution: `.f {
  caret: crimson manual block;
}` } },
  ],
};
