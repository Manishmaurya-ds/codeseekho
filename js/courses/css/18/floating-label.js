export default {
  id: 'floating-label',
  title: { en: 'Four fields from famous websites', hi: 'Mashhoor websites ki chaar fields' },
  blocks: [
    { en: 'All of them work with `:placeholder-shown`, `:has()` and `:focus-within`, without a script.', hi: 'Sab `:placeholder-shown`, `:has()`, `:focus-within` se, bina script.' },
    { exercise: { task: { en: '**The word that moves up**: the `label` lies absolute, 14 from the left, 16 from the top, in `gray`, everything changes in `0.2s`. When the field is in focus or has text (`input:focus + label`, `input:not(:placeholder-shown) + label`), it stands at `top: 5px` and is `12px` big.', hi: '**Upar jaane wala shabd**: `label` absolute, left 14, upar 16, `gray`, sab `0.2s` mein. Field focus mein ya bhari ho (`input:focus + label`, `input:not(:placeholder-shown) + label`) to `top: 5px`, `12px`.' }, html: `<style data-cs>
@layer base {
  input, button { font: 17px system-ui; } .field { position: relative; margin: 16px 0; } .field input { padding: 22px 14px 8px; border: 2px solid #c8d0e0; border-radius: 12px; }
}
</style>
<div class="field"><input id="m" type="email" placeholder=" "><label for="m">Your mail</label></div>
<label class="searchbox"><span>🔍</span><input type="search" placeholder="Search"></label>
<form class="join"><input type="email" required placeholder="Mail"><button>Join</button></form>
<label class="drop">Drop a photo here <input type="file"></label>`, starter: '', test: 'return sheet(".field label {\\n  position: absolute;\\n  left: 14px;\\n  top: 16px;\\n  color: gray;\\n  transition: all 0.2s;\\n}\\n.field input:focus + label, .field input:not(:placeholder-shown) + label {\\n  top: 5px;\\n  font-size: 12px;\\n}");', solution: `.field label {
  position: absolute;
  left: 14px;
  top: 16px;
  color: gray;
  transition: all 0.2s;
}
.field input:focus + label, .field input:not(:placeholder-shown) + label {
  top: 5px;
  font-size: 12px;
}` } },
    { exercise: { task: { en: '**Search box with a lens**: `.searchbox` is inline flex, middle, `8px` apart, padding `10px 18px`, ground `#eef1f7`, corners `99px`; its field has no border, no outline and a see-through ground; with focus inside, the box gets `outline: 3px solid #a9bdf5`.', hi: '**Lens wala search**: `.searchbox` inline flex, beech, `8px` doori, padding `10px 18px`, zameen `#eef1f7`, kone `99px`; field bina border, bina outline, paardarshi; andar focus ho to box ko `outline: 3px solid #a9bdf5`.' }, html: `<style data-cs>
@layer base {
  input, button { font: 17px system-ui; } .field { position: relative; margin: 16px 0; } .field input { padding: 22px 14px 8px; border: 2px solid #c8d0e0; border-radius: 12px; }
}
</style>
<div class="field"><input id="m" type="email" placeholder=" "><label for="m">Your mail</label></div>
<label class="searchbox"><span>🔍</span><input type="search" placeholder="Search"></label>
<form class="join"><input type="email" required placeholder="Mail"><button>Join</button></form>
<label class="drop">Drop a photo here <input type="file"></label>`, starter: '', test: 'return sheet(".searchbox {\\n  display: inline-flex;\\n  align-items: center;\\n  gap: 8px;\\n  padding: 10px 18px;\\n  background: #eef1f7;\\n  border-radius: 99px;\\n}\\n.searchbox input {\\n  border: 0;\\n  outline: 0;\\n  background: transparent;\\n}\\n.searchbox:focus-within {\\n  outline: 3px solid #a9bdf5;\\n}");', solution: `.searchbox {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: #eef1f7;
  border-radius: 99px;
}
.searchbox input {
  border: 0;
  outline: 0;
  background: transparent;
}
.searchbox:focus-within {
  outline: 3px solid #a9bdf5;
}` } },
    { exercise: { task: { en: '**A button that wakes up**: as long as the mail in `.join` is wrong (`.join:has(:invalid) button`), it has `opacity: 0.4` and `pointer-events: none`.', hi: '**Jaagne wala button**: jab tak `.join` ka mail galat (`.join:has(:invalid) button`): `opacity: 0.4`, `pointer-events: none`.' }, html: `<style data-cs>
@layer base {
  input, button { font: 17px system-ui; } .field { position: relative; margin: 16px 0; } .field input { padding: 22px 14px 8px; border: 2px solid #c8d0e0; border-radius: 12px; }
}
</style>
<div class="field"><input id="m" type="email" placeholder=" "><label for="m">Your mail</label></div>
<label class="searchbox"><span>🔍</span><input type="search" placeholder="Search"></label>
<form class="join"><input type="email" required placeholder="Mail"><button>Join</button></form>
<label class="drop">Drop a photo here <input type="file"></label>`, starter: '', test: 'return sheet(".join:has(:invalid) button {\\n  opacity: 0.4;\\n  pointer-events: none;\\n}");', solution: `.join:has(:invalid) button {
  opacity: 0.4;
  pointer-events: none;
}` } },
    { exercise: { task: { en: '**Drop zone**: `.drop` is a grid, middle, padding `40px`, border `3px dashed #a9bdf5`, corners `20px`; the file field itself is invisible (`opacity: 0`, `width: 1px`).', hi: '**Drop zone**: `.drop` grid, beech, padding `40px`, border `3px dashed #a9bdf5`, kone `20px`; file field khud gayab (`opacity: 0`, `width: 1px`).' }, html: `<style data-cs>
@layer base {
  input, button { font: 17px system-ui; } .field { position: relative; margin: 16px 0; } .field input { padding: 22px 14px 8px; border: 2px solid #c8d0e0; border-radius: 12px; }
}
</style>
<div class="field"><input id="m" type="email" placeholder=" "><label for="m">Your mail</label></div>
<label class="searchbox"><span>🔍</span><input type="search" placeholder="Search"></label>
<form class="join"><input type="email" required placeholder="Mail"><button>Join</button></form>
<label class="drop">Drop a photo here <input type="file"></label>`, starter: '', test: 'return sheet(".drop {\\n  display: grid;\\n  place-items: center;\\n  padding: 40px;\\n  border: 3px dashed #a9bdf5;\\n  border-radius: 20px;\\n}\\n.drop input {\\n  opacity: 0;\\n  width: 1px;\\n}");', solution: `.drop {
  display: grid;
  place-items: center;
  padding: 40px;
  border: 3px dashed #a9bdf5;
  border-radius: 20px;
}
.drop input {
  opacity: 0;
  width: 1px;
}` } },
  ],
};
