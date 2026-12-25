export default {
  id: 'system-colours',
  title: { en: 'Colours of the system, and high contrast', hi: 'System ke rang, aur high contrast' },
  blocks: [
    { en: 'Some people let Windows replace all colours by a few strong ones ("contrast themes"). Then your colours are gone, and that is right. You can use the names of the system: `Canvas` (ground), `CanvasText` (letters), `LinkText`, `ButtonFace`, `ButtonText`, `Field`, `FieldText`, `Highlight`, `HighlightText`, `Mark`, `GrayText`, `AccentColor`.', hi: 'Kuch log Windows mein saare rang kuch tez rangon se badal dete hain ("contrast theme"). Tab tumhare rang gayab, aur ye sahi hai. System ke naam use kar sakte ho: `Canvas` (zameen), `CanvasText` (akshar), `LinkText`, `ButtonFace`, `ButtonText`, `Field`, `FieldText`, `Highlight`, `HighlightText`, `Mark`, `GrayText`, `AccentColor`.' },
    { exercise: { task: { en: '`.box`: background `Canvas`, letters `CanvasText`, border `2px solid ButtonBorder`.', hi: '`.box`: background `Canvas`, akshar `CanvasText`, border `2px solid ButtonBorder`.' }, html: `<style data-cs>
@layer base {
  .box { padding: 16px; }
  .ring { border: 0; padding: 10px 20px; background: #1d6fd1; color: white; }
  .swatch { background: red; padding: 6px 12px; }
}
</style>
<article class="box"><h3>For everybody</h3><p>This box uses the colours of the device.</p><button class="ring">Go</button><span class="swatch">Red</span></article>`, starter: '', test: 'return sheet(".box {\\n  background: Canvas;\\n  color: CanvasText;\\n  border: 2px solid ButtonBorder;\\n}");', solution: `.box {
  background: Canvas;
  color: CanvasText;
  border: 2px solid ButtonBorder;
}` } },
    { exercise: { task: { en: 'In contrast themes backgrounds disappear, a button without a border becomes invisible. Give `.ring` a border there: `@media (forced-colors: active)` with `border: 2px solid ButtonText`.', hi: 'Contrast theme mein background gayab hote hain, bina border button dikhta nahi. Wahan `.ring` ko border do: `@media (forced-colors: active)` mein `border: 2px solid ButtonText`.' }, html: `<style data-cs>
@layer base {
  .box { padding: 16px; }
  .ring { border: 0; padding: 10px 20px; background: #1d6fd1; color: white; }
  .swatch { background: red; padding: 6px 12px; }
}
</style>
<article class="box"><h3>For everybody</h3><p>This box uses the colours of the device.</p><button class="ring">Go</button><span class="swatch">Red</span></article>`, starter: '', test: 'return sheet("@media (forced-colors: active) {\\n  .ring {\\n    border: 2px solid ButtonText;\\n  }\\n}");', solution: `@media (forced-colors: active) {
  .ring {
    border: 2px solid ButtonText;
  }
}` } },
    { exercise: { task: { en: 'A colour sample must keep its colour even there: `forced-color-adjust: none` for `.swatch`.', hi: 'Rang ka namoona wahan bhi apna rang rakhe: `.swatch` par `forced-color-adjust: none`.' }, html: `<style data-cs>
@layer base {
  .box { padding: 16px; }
  .ring { border: 0; padding: 10px 20px; background: #1d6fd1; color: white; }
  .swatch { background: red; padding: 6px 12px; }
}
</style>
<article class="box"><h3>For everybody</h3><p>This box uses the colours of the device.</p><button class="ring">Go</button><span class="swatch">Red</span></article>`, starter: '', test: 'return sheet(".swatch {\\n  forced-color-adjust: none;\\n}");', solution: `.swatch {
  forced-color-adjust: none;
}` } },
    { exercise: { task: { en: 'People who ask for more contrast (`prefers-contrast: more`) get black letters and a `3px solid black` border for `.box`.', hi: 'Jo zyada contrast maange (`prefers-contrast: more`) unhe `.box` par kaale akshar aur `3px solid black` border.' }, html: `<style data-cs>
@layer base {
  .box { padding: 16px; }
  .ring { border: 0; padding: 10px 20px; background: #1d6fd1; color: white; }
  .swatch { background: red; padding: 6px 12px; }
}
</style>
<article class="box"><h3>For everybody</h3><p>This box uses the colours of the device.</p><button class="ring">Go</button><span class="swatch">Red</span></article>`, starter: '', test: 'return sheet("@media (prefers-contrast: more) {\\n  .box {\\n    color: black;\\n    border: 3px solid black;\\n  }\\n}");', solution: `@media (prefers-contrast: more) {
  .box {
    color: black;
    border: 3px solid black;
  }
}` } },
  ],
};
