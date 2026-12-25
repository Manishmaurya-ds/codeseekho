export default {
  id: 'accessible-css',
  title: { en: 'CSS for all people', hi: 'Sab logon ke liye CSS' },
  blocks: [
    { en: `One in six people sees, hears, moves or thinks differently. CSS decides a lot of it:

- **Contrast**: text 4.5 to 1, large text and signs 3 to 1.
- **Focus**: never \`outline: none\` without something better.
- **Fingers**: buttons at least 24 by 24 pixels, better 44.
- **Movement**: respect \`prefers-reduced-motion\`.
- **Colour alone** is not enough: add a sign or an underline.
- **Large letters**: the page works at 200 %, with \`rem\` instead of \`px\`.`, hi: `Har chhe mein se ek insaan alag dekhta, sunta, chalta ya sochta hai. CSS bahut kuch tay karti hai:

- **Contrast**: text 4.5:1, bada text aur nishaan 3:1.
- **Focus**: bina behtar cheez ke \`outline: none\` kabhi nahi.
- **Ungli**: button kam se kam 24 × 24 pixel, behtar 44.
- **Hilna**: \`prefers-reduced-motion\` ka khayal.
- **Sirf rang** kaafi nahi: nishaan ya underline jodo.
- **Bade akshar**: page 200 % par chale, \`px\` ki jagah \`rem\`.` },
    { exercise: { task: { en: '**Only for the voice**: `.only-voice` is there for screen readers, but invisible: `position: absolute`, `width` and `height` `1px`, `overflow: hidden`, `clip-path: inset(50%)`, `white-space: nowrap`.', hi: '**Sirf awaaz ke liye**: `.only-voice` screen reader ke liye hai par dikhe nahi: `position: absolute`, `width` aur `height` `1px`, `overflow: hidden`, `clip-path: inset(50%)`, `white-space: nowrap`.' }, html: `<style data-cs>
@layer base {
  .spin { width: 40px; height: 40px; border: 6px solid #ddd; border-top-color: crimson; border-radius: 50%; animation: turn 1s linear infinite; } @keyframes turn { to { rotate: 1turn; } }
}
</style>
<a class="skip" href="#main">Skip to the text</a><button class="icon">🔔<span class="only-voice">Messages</span></button><p class="price">Only today <a href="#x">read more</a></p><p class="error">This mail looks wrong</p><div class="spin"></div>`, starter: '', test: 'return sheet(".only-voice {\\n  position: absolute;\\n  width: 1px;\\n  height: 1px;\\n  overflow: hidden;\\n  clip-path: inset(50%);\\n  white-space: nowrap;\\n}");', solution: `.only-voice {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}` } },
    { exercise: { task: { en: '**Skip link**: `.skip` is fixed, 10 from the top and left, moved up out of sight (`translate: 0 -200%`); in focus it comes back (`translate: 0`).', hi: '**Skip link**: `.skip` fixed, upar aur left 10, upar khiska (`translate: 0 -200%`); focus par wapas (`translate: 0`).' }, html: `<style data-cs>
@layer base {
  .spin { width: 40px; height: 40px; border: 6px solid #ddd; border-top-color: crimson; border-radius: 50%; animation: turn 1s linear infinite; } @keyframes turn { to { rotate: 1turn; } }
}
</style>
<a class="skip" href="#main">Skip to the text</a><button class="icon">🔔<span class="only-voice">Messages</span></button><p class="price">Only today <a href="#x">read more</a></p><p class="error">This mail looks wrong</p><div class="spin"></div>`, starter: '', test: 'return sheet(".skip {\\n  position: fixed;\\n  top: 10px;\\n  left: 10px;\\n  translate: 0 -200%;\\n}\\n.skip:focus {\\n  translate: 0;\\n}");', solution: `.skip {
  position: fixed;
  top: 10px;
  left: 10px;
  translate: 0 -200%;
}
.skip:focus {
  translate: 0;
}` } },
    { exercise: { task: { en: 'A focus that nobody overlooks, but only for the keyboard: `:focus-visible` with `outline: 3px solid #101828`, `outline-offset: 3px`, and a white ring under it `box-shadow: 0 0 0 3px white`.', hi: 'Focus jo koi na chhoode, sirf keyboard ke liye: `:focus-visible`, `outline: 3px solid #101828`, `outline-offset: 3px`, neeche safed ring `box-shadow: 0 0 0 3px white`.' }, html: `<style data-cs>
@layer base {
  .spin { width: 40px; height: 40px; border: 6px solid #ddd; border-top-color: crimson; border-radius: 50%; animation: turn 1s linear infinite; } @keyframes turn { to { rotate: 1turn; } }
}
</style>
<a class="skip" href="#main">Skip to the text</a><button class="icon">🔔<span class="only-voice">Messages</span></button><p class="price">Only today <a href="#x">read more</a></p><p class="error">This mail looks wrong</p><div class="spin"></div>`, starter: '', test: 'return sheet(":focus-visible {\\n  outline: 3px solid #101828;\\n  outline-offset: 3px;\\n  box-shadow: 0 0 0 3px white;\\n}");', solution: `:focus-visible {
  outline: 3px solid #101828;
  outline-offset: 3px;
  box-shadow: 0 0 0 3px white;
}` } },
    { exercise: { task: { en: '`.icon` is at least `44px` wide and high.', hi: '`.icon` kam se kam `44px` chauda aur ooncha.' }, html: `<style data-cs>
@layer base {
  .spin { width: 40px; height: 40px; border: 6px solid #ddd; border-top-color: crimson; border-radius: 50%; animation: turn 1s linear infinite; } @keyframes turn { to { rotate: 1turn; } }
}
</style>
<a class="skip" href="#main">Skip to the text</a><button class="icon">🔔<span class="only-voice">Messages</span></button><p class="price">Only today <a href="#x">read more</a></p><p class="error">This mail looks wrong</p><div class="spin"></div>`, starter: '', test: 'return sheet(".icon {\\n  min-width: 44px;\\n  min-height: 44px;\\n}");', solution: `.icon {
  min-width: 44px;
  min-height: 44px;
}` } },
    { exercise: { task: { en: 'Not by colour alone: `.error` is `#b3261e` and begins with `"⚠ "`; links in texts (`p a`) keep their `underline`.', hi: 'Sirf rang se nahi: `.error` `#b3261e`, shuru `"⚠ "` se; text ke links (`p a`) par `underline`.' }, html: `<style data-cs>
@layer base {
  .spin { width: 40px; height: 40px; border: 6px solid #ddd; border-top-color: crimson; border-radius: 50%; animation: turn 1s linear infinite; } @keyframes turn { to { rotate: 1turn; } }
}
</style>
<a class="skip" href="#main">Skip to the text</a><button class="icon">🔔<span class="only-voice">Messages</span></button><p class="price">Only today <a href="#x">read more</a></p><p class="error">This mail looks wrong</p><div class="spin"></div>`, starter: '', test: 'return sheet(".error {\\n  color: #b3261e;\\n}\\n.error::before {\\n  content: \\"⚠ \\";\\n}\\np a {\\n  text-decoration: underline;\\n}");', solution: `.error {
  color: #b3261e;
}
.error::before {
  content: "⚠ ";
}
p a {
  text-decoration: underline;
}` } },
    { exercise: { task: { en: 'Who does not like movement: in `prefers-reduced-motion: reduce` everything (`*`) has `animation-duration: 0.01ms !important`, `animation-iteration-count: 1 !important`, `transition-duration: 0.01ms !important`, `scroll-behavior: auto !important`.', hi: 'Jise hilna pasand nahi: `prefers-reduced-motion: reduce` mein sab (`*`) par `animation-duration: 0.01ms !important`, `animation-iteration-count: 1 !important`, `transition-duration: 0.01ms !important`, `scroll-behavior: auto !important`.' }, html: `<style data-cs>
@layer base {
  .spin { width: 40px; height: 40px; border: 6px solid #ddd; border-top-color: crimson; border-radius: 50%; animation: turn 1s linear infinite; } @keyframes turn { to { rotate: 1turn; } }
}
</style>
<a class="skip" href="#main">Skip to the text</a><button class="icon">🔔<span class="only-voice">Messages</span></button><p class="price">Only today <a href="#x">read more</a></p><p class="error">This mail looks wrong</p><div class="spin"></div>`, starter: '', test: 'return sheet("@media (prefers-reduced-motion: reduce) {\\n  * {\\n    animation-duration: 0.01ms !important;\\n    animation-iteration-count: 1 !important;\\n    transition-duration: 0.01ms !important;\\n    scroll-behavior: auto !important;\\n  }\\n}");', solution: `@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}` } },
    { quiz: [{ q: { en: 'A designer wants light grey letters `#aaaaaa` on white. The contrast is 2.3 to 1. What do you say?', hi: 'Designer safed par halke grey akshar `#aaaaaa` chahta hai. Contrast 2.3:1. Kya bologe?' }, options: [{ en: 'Fine for long texts', hi: 'Lambe text ke liye theek' }, { en: 'Not for text: at least 4.5 to 1, for example `#767676` or darker', hi: 'Text ke liye nahi: kam se kam 4.5:1, jaise `#767676` ya gehra' }, { en: 'Only bold letters need contrast', hi: 'Sirf bold akshar ko contrast chahiye' }], answer: 1, why: { en: '`#767676` on white is just 4.5 to 1.', hi: 'Safed par `#767676` theek 4.5:1 hai.' } }, { q: { en: 'Which text is read out by screen readers?', hi: 'Kaunsa text screen reader padhta hai?' }, options: [{ en: 'With `display: none`', hi: '`display: none` wala' }, { en: 'With `visibility: hidden`', hi: '`visibility: hidden` wala' }, { en: 'With `clip-path: inset(50%)` and 1 pixel size', hi: '`clip-path: inset(50%)`, 1 pixel wala' }], answer: 2, why: { en: 'The first two are gone for everybody.', hi: 'Pehle do sabke liye gayab hain.' } }] },
  ],
};
