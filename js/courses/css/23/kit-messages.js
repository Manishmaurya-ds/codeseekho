export default {
  id: 'kit-messages',
  title: { en: 'Messages: alert, toast, badge, tooltip', hi: 'Message: alert, toast, badge, tooltip' },
  blocks: [
    { exercise: { task: { en: '**Alerts.** `.alert`: padding `14px 16px`, corners `12px`, `border-inline-start: 5px solid`, margin `0 0 12px`. `--info`: ground `#e6effe`, letters `#174087`. `--bad`: `#fde8e6`, `#8c1d18`. The line takes the colour of the letters by itself.', hi: '**Alerts.** `.alert`: padding `14px 16px`, kone `12px`, `border-inline-start: 5px solid`, margin `0 0 12px`. `--info`: zameen `#e6effe`, akshar `#174087`. `--bad`: `#fde8e6`, `#8c1d18`. Line khud akshar ka rang leti hai.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; padding-top: 20px; } button { font: inherit; }
}
</style>
<p class="alert alert--info">The boat leaves an hour later.</p><p class="alert alert--bad">The card was refused.</p>
<div class="toast">Saved <button>Undo</button></div>
<button class="bell">🔔<span class="count">3</span></button>
<button class="tip" data-tip="Only on Sundays">Swim</button>`, starter: '', test: 'return sheet(".alert {\\n  padding: 14px 16px;\\n  border-radius: 12px;\\n  border-inline-start: 5px solid;\\n  margin: 0 0 12px;\\n}\\n.alert--info {\\n  background: #e6effe;\\n  color: #174087;\\n}\\n.alert--bad {\\n  background: #fde8e6;\\n  color: #8c1d18;\\n}");', solution: `.alert {
  padding: 14px 16px;
  border-radius: 12px;
  border-inline-start: 5px solid;
  margin: 0 0 12px;
}
.alert--info {
  background: #e6effe;
  color: #174087;
}
.alert--bad {
  background: #fde8e6;
  color: #8c1d18;
}` } },
    { exercise: { task: { en: '**Toast.** `.toast`: fixed, `20px` from the bottom, in the middle (`left: 50%`, `translate: -50%`), flex, middle, `14px` apart, padding `12px 18px`, `#161a2e`, `white`, corners `14px`. It comes from below: animation `rise 0.3s ease-out`, `from` `translate: -50% 100px`. Its button: no ground, no border, `#a9b4ff`.', hi: '**Toast.** `.toast`: fixed, neeche se `20px`, beech mein (`left: 50%`, `translate: -50%`), flex, beech, `14px` doori, padding `12px 18px`, `#161a2e`, `white`, kone `14px`. Neeche se aaye: animation `rise 0.3s ease-out`, `from` `translate: -50% 100px`. Button: bina zameen, bina border, `#a9b4ff`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; padding-top: 20px; } button { font: inherit; }
}
</style>
<p class="alert alert--info">The boat leaves an hour later.</p><p class="alert alert--bad">The card was refused.</p>
<div class="toast">Saved <button>Undo</button></div>
<button class="bell">🔔<span class="count">3</span></button>
<button class="tip" data-tip="Only on Sundays">Swim</button>`, starter: '', test: 'return sheet(".toast {\\n  position: fixed;\\n  bottom: 20px;\\n  left: 50%;\\n  translate: -50%;\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 12px 18px;\\n  background: #161a2e;\\n  color: white;\\n  border-radius: 14px;\\n  animation: rise 0.3s ease-out;\\n}\\n.toast button {\\n  background: none;\\n  border: 0;\\n  color: #a9b4ff;\\n}\\n@keyframes rise {\\n  from {\\n    translate: -50% 100px;\\n  }\\n}");', solution: `.toast {
  position: fixed;
  bottom: 20px;
  left: 50%;
  translate: -50%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 18px;
  background: #161a2e;
  color: white;
  border-radius: 14px;
  animation: rise 0.3s ease-out;
}
.toast button {
  background: none;
  border: 0;
  color: #a9b4ff;
}
@keyframes rise {
  from {
    translate: -50% 100px;
  }
}` } },
    { exercise: { task: { en: '**Badge.** `.bell` is the reference. `.count`: absolute, `-6px` from top and right, `min-width: 20px`, `height: 20px`, padding `0 5px`, `border-box`, a grid with everything in the middle, `#e02d2d`, `white`, corners `10px`, font `700 12px system-ui`.', hi: '**Badge.** `.bell` sandarbh hai. `.count`: absolute, upar aur right `-6px`, `min-width: 20px`, `height: 20px`, padding `0 5px`, `border-box`, grid, sab beech, `#e02d2d`, `white`, kone `10px`, font `700 12px system-ui`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; padding-top: 20px; } button { font: inherit; }
}
</style>
<p class="alert alert--info">The boat leaves an hour later.</p><p class="alert alert--bad">The card was refused.</p>
<div class="toast">Saved <button>Undo</button></div>
<button class="bell">🔔<span class="count">3</span></button>
<button class="tip" data-tip="Only on Sundays">Swim</button>`, starter: '', test: 'return sheet(".bell {\\n  position: relative;\\n}\\n.count {\\n  position: absolute;\\n  top: -6px;\\n  right: -6px;\\n  min-width: 20px;\\n  height: 20px;\\n  padding: 0 5px;\\n  box-sizing: border-box;\\n  display: grid;\\n  place-items: center;\\n  background: #e02d2d;\\n  color: white;\\n  border-radius: 10px;\\n  font: 700 12px system-ui;\\n}");', solution: `.bell {
  position: relative;
}
.count {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  background: #e02d2d;
  color: white;
  border-radius: 10px;
  font: 700 12px system-ui;
}` } },
    { exercise: { task: { en: '**Tooltip from an attribute.** `.tip` relative. `.tip::after`: `content: attr(data-tip)`, absolute, `bottom: calc(100% + 8px)`, `left: 50%`, `translate: -50%`, padding `6px 10px`, `#161a2e`, `white`, corners `8px`, `nowrap`, `opacity: 0`, `transition: opacity 0.2s`. On hover and `:focus-visible`: `opacity: 1`.', hi: '**Attribute se tooltip.** `.tip` relative. `.tip::after`: `content: attr(data-tip)`, absolute, `bottom: calc(100% + 8px)`, `left: 50%`, `translate: -50%`, padding `6px 10px`, `#161a2e`, `white`, kone `8px`, `nowrap`, `opacity: 0`, `transition: opacity 0.2s`. Hover aur `:focus-visible` par: `opacity: 1`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; padding-top: 20px; } button { font: inherit; }
}
</style>
<p class="alert alert--info">The boat leaves an hour later.</p><p class="alert alert--bad">The card was refused.</p>
<div class="toast">Saved <button>Undo</button></div>
<button class="bell">🔔<span class="count">3</span></button>
<button class="tip" data-tip="Only on Sundays">Swim</button>`, starter: '', test: 'return sheet(".tip {\\n  position: relative;\\n}\\n.tip::after {\\n  content: attr(data-tip);\\n  position: absolute;\\n  bottom: calc(100% + 8px);\\n  left: 50%;\\n  translate: -50%;\\n  padding: 6px 10px;\\n  background: #161a2e;\\n  color: white;\\n  border-radius: 8px;\\n  white-space: nowrap;\\n  opacity: 0;\\n  transition: opacity 0.2s;\\n}\\n.tip:hover::after, .tip:focus-visible::after {\\n  opacity: 1;\\n}");', solution: `.tip {
  position: relative;
}
.tip::after {
  content: attr(data-tip);
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  translate: -50%;
  padding: 6px 10px;
  background: #161a2e;
  color: white;
  border-radius: 8px;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.2s;
}
.tip:hover::after, .tip:focus-visible::after {
  opacity: 1;
}` } },
  ],
};
