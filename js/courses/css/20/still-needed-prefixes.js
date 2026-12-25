export default {
  id: 'still-needed-prefixes',
  title: { en: 'Prefixes that you still need', hi: 'Prefix jo aaj bhi chahiye' },
  blocks: [
    { en: 'On iPhones and in Safari some things only work with `-webkit-`. Here are the ones that professionals still write in 2026, each with its reason.', hi: 'iPhone aur Safari mein kuch cheezein sirf `-webkit-` se chalti hain. Ye wo hain jo professionals 2026 mein bhi likhte hain, wajah ke saath.' },
    { exercise: { task: { en: 'On iPhones a long press on a link opens a menu. In a game this disturbs: `-webkit-touch-callout: none` for `.link`.', hi: 'iPhone par link ko der tak dabane se menu khulta hai. Game mein pareshani: `.link` par `-webkit-touch-callout: none`.' }, html: `<style data-cs>
@layer base {
  .scroll { height: 90px; overflow: auto; background: #eef2f7; }
}
</style>
<a class="link" href="#x">Hold me long</a><img class="pic" src="photos/cup.jpg" alt="Cup" width="160"><input class="pin" value="4711" inputmode="numeric" aria-label="Pin"><button class="btn">Tap</button><div class="scroll"><p>One</p><p>Two</p><p>Three</p><p>Four</p></div>`, starter: '', test: 'return sheet(".link {\\n  -webkit-touch-callout: none;\\n}");', solution: `.link {
  -webkit-touch-callout: none;
}` } },
    { exercise: { task: { en: 'The photo cannot be dragged out of the page: `-webkit-user-drag: none`, and also not marked: `-webkit-user-select: none`, `user-select: none`.', hi: 'Photo page se kheenchi na jaaye: `-webkit-user-drag: none`, select bhi nahi: `-webkit-user-select: none`, `user-select: none`.' }, html: `<style data-cs>
@layer base {
  .scroll { height: 90px; overflow: auto; background: #eef2f7; }
}
</style>
<a class="link" href="#x">Hold me long</a><img class="pic" src="photos/cup.jpg" alt="Cup" width="160"><input class="pin" value="4711" inputmode="numeric" aria-label="Pin"><button class="btn">Tap</button><div class="scroll"><p>One</p><p>Two</p><p>Three</p><p>Four</p></div>`, starter: '', test: 'return sheet(".pic {\\n  -webkit-user-drag: none;\\n  -webkit-user-select: none;\\n  user-select: none;\\n}");', solution: `.pic {
  -webkit-user-drag: none;
  -webkit-user-select: none;
  user-select: none;
}` } },
    { exercise: { task: { en: 'A number field that shows dots like a password: `-webkit-text-security: disc`. (Never for real passwords: use `type="password"`.)', hi: 'Number field jo password jaisa dots dikhaye: `-webkit-text-security: disc`. (Asli password ke liye kabhi nahi: `type="password"`.)' }, html: `<style data-cs>
@layer base {
  .scroll { height: 90px; overflow: auto; background: #eef2f7; }
}
</style>
<a class="link" href="#x">Hold me long</a><img class="pic" src="photos/cup.jpg" alt="Cup" width="160"><input class="pin" value="4711" inputmode="numeric" aria-label="Pin"><button class="btn">Tap</button><div class="scroll"><p>One</p><p>Two</p><p>Three</p><p>Four</p></div>`, starter: '', test: 'return sheet(".pin {\\n  -webkit-text-security: disc;\\n}");', solution: `.pin {
  -webkit-text-security: disc;
}` } },
    { exercise: { task: { en: 'The grey flash when tapping goes away: `-webkit-tap-highlight-color: transparent`. Give your own sign instead: `.btn:active` with `opacity: 0.7`.', hi: 'Tap par grey chamak gayab: `-webkit-tap-highlight-color: transparent`. Apna nishaan do: `.btn:active` par `opacity: 0.7`.' }, html: `<style data-cs>
@layer base {
  .scroll { height: 90px; overflow: auto; background: #eef2f7; }
}
</style>
<a class="link" href="#x">Hold me long</a><img class="pic" src="photos/cup.jpg" alt="Cup" width="160"><input class="pin" value="4711" inputmode="numeric" aria-label="Pin"><button class="btn">Tap</button><div class="scroll"><p>One</p><p>Two</p><p>Three</p><p>Four</p></div>`, starter: '', test: 'return sheet(".btn {\\n  -webkit-tap-highlight-color: transparent;\\n}\\n.btn:active {\\n  opacity: 0.7;\\n}");', solution: `.btn {
  -webkit-tap-highlight-color: transparent;
}
.btn:active {
  opacity: 0.7;
}` } },
    { exercise: { task: { en: 'A mask in single parts for older Safari: `-webkit-mask-image: linear-gradient(black, transparent)`, `-webkit-mask-repeat: no-repeat`, `-webkit-mask-size: 100% 80%`, `-webkit-mask-position: 0 0`.', hi: 'Purane Safari ke liye mask alag-alag: `-webkit-mask-image: linear-gradient(black, transparent)`, `-webkit-mask-repeat: no-repeat`, `-webkit-mask-size: 100% 80%`, `-webkit-mask-position: 0 0`.' }, html: `<style data-cs>
@layer base {
  .scroll { height: 90px; overflow: auto; background: #eef2f7; }
}
</style>
<a class="link" href="#x">Hold me long</a><img class="pic" src="photos/cup.jpg" alt="Cup" width="160"><input class="pin" value="4711" inputmode="numeric" aria-label="Pin"><button class="btn">Tap</button><div class="scroll"><p>One</p><p>Two</p><p>Three</p><p>Four</p></div>`, starter: '', test: 'return sheet(".pic {\\n  -webkit-mask-image: linear-gradient(black, transparent);\\n  -webkit-mask-repeat: no-repeat;\\n  -webkit-mask-size: 100% 80%;\\n  -webkit-mask-position: 0 0;\\n}");', solution: `.pic {
  -webkit-mask-image: linear-gradient(black, transparent);
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-size: 100% 80%;
  -webkit-mask-position: 0 0;
}` } },
    { exercise: { task: { en: 'Scrollbars for Safari: `::-webkit-scrollbar` `10px` wide, the thumb `#64748b` with corners `5px`; for all others `scrollbar-width: thin` stands in `@supports not selector(::-webkit-scrollbar)`.', hi: 'Safari ke scrollbar: `::-webkit-scrollbar` `10px` chauda, thumb `#64748b`, kone `5px`; baaki ke liye `scrollbar-width: thin`, `@supports not selector(::-webkit-scrollbar)` mein.' }, html: `<style data-cs>
@layer base {
  .scroll { height: 90px; overflow: auto; background: #eef2f7; }
}
</style>
<a class="link" href="#x">Hold me long</a><img class="pic" src="photos/cup.jpg" alt="Cup" width="160"><input class="pin" value="4711" inputmode="numeric" aria-label="Pin"><button class="btn">Tap</button><div class="scroll"><p>One</p><p>Two</p><p>Three</p><p>Four</p></div>`, starter: '', test: 'return sheet(".scroll::-webkit-scrollbar {\\n  width: 10px;\\n}\\n.scroll::-webkit-scrollbar-thumb {\\n  background: #64748b;\\n  border-radius: 5px;\\n}\\n@supports not selector(::-webkit-scrollbar) {\\n  .scroll {\\n    scrollbar-width: thin;\\n  }\\n}");', solution: `.scroll::-webkit-scrollbar {
  width: 10px;
}
.scroll::-webkit-scrollbar-thumb {
  background: #64748b;
  border-radius: 5px;
}
@supports not selector(::-webkit-scrollbar) {
  .scroll {
    scrollbar-width: thin;
  }
}` } },
    { quiz: [{ q: { en: 'You find `-webkit-border-radius: 8px` in a file. What do you do?', hi: 'File mein `-webkit-border-radius: 8px` mila. Kya karoge?' }, options: [{ en: 'Delete it: all browsers have known `border-radius` for more than ten years', hi: 'Hatao: saare browser das saal se `border-radius` jaante hain' }, { en: 'Keep it for iPhones', hi: 'iPhone ke liye rakho' }, { en: 'Write `-moz-border-radius` too', hi: '`-moz-border-radius` bhi likho' }], answer: 0, why: { en: 'Prefixes have an expiry date. Look into the support table once a year.', hi: 'Prefix ki expiry date hoti hai. Saal mein ek baar support table dekho.' } }] },
  ],
};
